// Packs timetables (GTFS) into one small file the app reads offline: every trip of a region, the
// stations and poles, walking links between them, and what each line and train type is called.
//
//   node --max-old-space-size=4096 tools/transit/pack.mjs <rail dir> <bus dir> <out file> [exits.json]     (Kantō)
//   node --max-old-space-size=6000 tools/transit/pack.mjs --region <id> <dir with one folder per feed> <out file>
//
// Every region but Kantō is plain GTFS, described in regions.json (which the app reads as well, as transit/index.json).
// Sources: Kantō rail, mkuran.pl/gtfs/tokyo (Mini Tokyo 3D, MIT); Toei Bus, ODPT (public data license).
// The format is read by src/lib/transit/data.ts in nearly-d: change both together, and raise VERSION.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const VERSION = 1;
const generic = process.argv[2] === '--region';
const regions = JSON.parse(fs.readFileSync(new URL('./regions.json', import.meta.url)));
const region = generic ? regions.find((x) => x.id === process.argv[3]) : null;
if (generic && !region) throw new Error(`no region ${process.argv[3]}`);
const [railDir, busDir, outFile, exitFile] = generic ? [process.argv[4], '-', process.argv[5]] : process.argv.slice(2);

// Japan's holidays: for feeds that leave them out ("holidays": true in regions.json) and those that have run out
const holidays = new Set();
if (region?.country === 'jp') {
  try {
    const res = await fetch('https://holidays-jp.github.io/api/v1/date.json', { signal: AbortSignal.timeout(30_000) });
    for (const day of Object.keys(await res.json())) holidays.add(+day.replaceAll('-', ''));
  } catch (e) {
    console.warn('no holidays:', e.message);
  }
}

// ---------- reading ----------

/** One CSV line, with quotes */
function split(line) {
  if (!line.includes('"')) return line.split(',');
  const out = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c === '"' && line[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { out.push(cell); cell = ''; }
    else cell += c;
  }
  out.push(cell);
  return out;
}

function* rows(dir, file) {
  if (generic && !fs.existsSync(path.join(dir, file))) return;
  const buffer = fs.readFileSync(path.join(dir, file));
  let start = buffer[0] === 0xef ? 3 : 0;
  let head = null;
  while (start < buffer.length) {
    let end = buffer.indexOf(10, start);
    if (end < 0) end = buffer.length;
    const line = buffer.toString('utf8', start, buffer[end - 1] === 13 ? end - 1 : end);
    start = end + 1;
    if (!line) continue;
    const cells = split(line);
    if (!head) { head = cells; continue; }
    const row = {};
    for (let i = 0; i < head.length; i++) row[head[i]] = cells[i] ?? '';
    yield row;
  }
}

/** Minutes since midnight; 25:10 is past midnight of the same service day */
const minutes = (s) => { const [h, m] = s.split(':'); return +h * 60 + +m; };

const strings = new Map();
const table = [];
/** A name in the app's languages, kept once: [ja, en, ko, zh, kana], empty ones cut from the end */
function text(ja, en = '', ko = '', zh = '', kana = '') {
  const value = [ja, en === ja ? '' : en, ko, zh, kana === ja ? '' : kana];
  while (value.length > 1 && !value.at(-1)) value.pop();
  const key = value.join('\t');
  if (!strings.has(key)) { strings.set(key, table.length); table.push(value.length === 1 ? value[0] : value); }
  return strings.get(key);
}

/** "渋谷 Shibuya" → ['渋谷', 'Shibuya'] */
function twoNames(s) {
  const at = s.search(/ [\x20-\x7eÀ-ɏ'’–]+$/);
  return at > 0 ? [s.slice(0, at), s.slice(at + 1)] : [s, ''];
}

const stations = []; // { name, lat, lon, kind }
const stationOfId = new Map(); // a feed's stop id -> station
const changeMin = new Map(); // station -> minutes to change lines inside it, when the feed says
const stops = []; // { station, line, lat, lon, code }
const lines = []; // { name, code, color, kind, agency }
const types = []; // { name, paid }
const services = []; // { days, from, to, add, remove }
const trips = []; // { service, stops, arr, dep, joints: [position], segs: [[line, type, head]] }

const KIND = { rail: 0, subway: 1, tram: 2, bus: 3 };

function readServices(dir, like = {}) {
  const map = new Map();
  for (const r of rows(dir, 'calendar.txt')) {
    const days = [r.monday, r.tuesday, r.wednesday, r.thursday, r.friday, r.saturday, r.sunday].reduce((m, v, i) => m | (+v << i), 0);
    map.set(r.service_id, services.length);
    services.push({ id: r.service_id, days, from: +r.start_date, to: +r.end_date, add: [], remove: [] });
  }
  const special = new Set();
  for (const r of rows(dir, 'calendar_dates.txt')) {
    if (!map.has(r.service_id)) { map.set(r.service_id, services.length); services.push({ id: r.service_id, days: 0, from: 0, to: 0, add: [], remove: [] }); }
    services[map.get(r.service_id)][r.exception_type === '1' ? 'add' : 'remove'].push(+r.date);
    special.add(+r.date);
  }
  // A day that runs as another kind of day (the new year), unless the feed itself sets it apart
  for (const [n, w] of likeDays(like)) {
    if (special.has(n)) continue;
    const bit = (day) => 1 << ((day + 6) % 7); // days: Monday is the lowest bit
    for (const i of map.values()) {
      const s = services[i];
      const inside = n >= s.from && n <= s.to;
      const usual = inside && (s.days & bit(new Date(dateOf(n)).getUTCDay())) !== 0;
      const wanted = inside && (s.days & bit(w)) !== 0;
      if (wanted && !usual) s.add.push(n);
      if (usual && !wanted) s.remove.push(n);
    }
  }
  return map;
}

const WEEK = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
/** regions.json's "like": { "2026-12-30": "sunday" } → [[20261230, 0]] */
function likeDays(like) {
  return Object.entries(like ?? {}).map(([day, as]) => {
    if (!WEEK.includes(as) || !/^\d{4}-?\d\d-?\d\d$/.test(day)) throw new Error(`like: ${day} → ${as}`);
    return [+day.replaceAll('-', ''), WEEK.indexOf(as)];
  });
}

// ---------- rail ----------

function rail(dir) {
  // The new year and the like, from regions.json (the bus feed sets its own)
  const serviceOf = readServices(dir, regions.find((x) => x.id === 'kanto')?.rail?.like);
  const translated = new Map(); // stop id → { en, ko, zh, kana }
  const headWords = new Map();
  for (const r of rows(dir, 'translations.txt')) {
    if (r.table_name !== 'stops' || r.field_name !== 'stop_name') continue;
    const t = translated.get(r.record_id) ?? {};
    t[r.language] = r.translation;
    translated.set(r.record_id, t);
  }
  const named = (id, raw) => {
    const t = translated.get(id) ?? {};
    const [ja, en] = twoNames(raw);
    return text(t.ja ?? ja, t.en ?? en, t.ko ?? '', t['zh-Hans'] ?? '', t['ja-Hrkt'] ?? '');
  };
  const lineOf = new Map();
  for (const r of rows(dir, 'routes.txt')) {
    const [ja, en] = twoNames(r.route_long_name || r.route_short_name);
    lineOf.set(r.route_id, lines.length);
    lines.push({ name: text(ja, en), code: r.route_short_name, color: r.route_color, kind: r.route_type === '1' ? KIND.subway : r.route_type === '0' || r.route_type === '12' ? KIND.tram : KIND.rail });
  }
  const all = [...rows(dir, 'stops.txt')];
  const stationOf = new Map();
  for (const r of all) {
    if (r.parent_station) continue;
    stationOf.set(r.stop_id, stations.length);
    stations.push({ name: named(r.stop_id, r.stop_name), lat: +r.stop_lat, lon: +r.stop_lon, kind: 0 });
  }
  const stopOf = new Map();
  for (const r of all) {
    if (r.location_type === '1') continue;
    stopOf.set(r.stop_id, stops.length);
    stops.push({ station: stationOf.get(r.parent_station || r.stop_id), line: lineOf.get(r.stop_id.slice(0, r.stop_id.lastIndexOf('.'))) ?? 0, lat: +r.stop_lat, lon: +r.stop_lon, code: r.stop_code });
  }

  const typeOf = new Map();
  const raw = new Map(); // trip id → { service, line, type, head, stops, arr, dep }
  for (const r of rows(dir, 'trips.txt')) {
    const m = /^\(([^)]*)\) ?(.*)$/.exec(r.trip_headsign);
    // "内回り Inner Loop" alone: a train round the Yamanote Line, with no destination
    const loop = !m && r.trip_headsign.includes('回り');
    const [typeJa, typeEn] = twoNames(m ? m[1] : loop ? r.trip_headsign : '');
    const paid = typeJa.startsWith('有料');
    const key = typeJa;
    if (!typeOf.has(key)) { typeOf.set(key, types.length); types.push({ name: text(typeJa.replace('有料', ''), typeEn.replace('Toll ', '')), paid: paid ? 1 : 0 }); }
    const head = m ? m[2] : loop ? '' : r.trip_headsign;
    if (!headWords.has(head)) headWords.set(head, text(...twoNames(head)));
    raw.set(r.trip_id, { id: r.trip_id, service: r.service_id, line: lineOf.get(r.route_id), type: typeOf.get(key), head: headWords.get(head), stops: [], arr: [], dep: [] });
  }
  for (const r of rows(dir, 'stop_times.txt')) {
    const t = raw.get(r.trip_id);
    t.stops.push(stopOf.get(r.stop_id));
    t.arr.push(minutes(r.arrival_time));
    t.dep.push(minutes(r.departure_time));
  }

  // Through trains: the same train goes on under another trip. They become one trip, so that nobody is told to change.
  const next = new Map();
  const hasPrevious = new Set();
  for (const r of rows(dir, 'transfers.txt')) {
    const a = raw.get(r.from_trip_id);
    const b = raw.get(r.to_trip_id);
    if (r.transfer_type !== '4' || !a || !b || !a.stops.length || !b.stops.length || b.dep[0] < a.arr.at(-1)) continue;
    if (!next.has(a)) next.set(a, []);
    next.get(a).push(b);
    hasPrevious.add(b);
  }
  const narrow = (a, b) => (a === b ? a : a === 'SaturdayHoliday' && (b === 'Saturday' || b === 'Holiday') ? b : b === 'SaturdayHoliday' && (a === 'Saturday' || a === 'Holiday') ? a : null);
  let merged = 0;
  const emitted = new Set();
  const emit = (chain, service, cut) => {
    const t = { service: serviceOf.get(service), stops: [], arr: [], dep: [], joints: [], segs: [] };
    chain.forEach((part, i) => {
      if (i < chain.length - 1 || !cut) emitted.add(part);
      const n = i === chain.length - 1 && cut ? cut : part.stops.length;
      if (i) t.joints.push(t.stops.length);
      for (let k = 0; k < n; k++) { t.stops.push(part.stops[k]); t.arr.push(part.arr[k]); t.dep.push(part.dep[k]); }
      t.segs.push([part.line, part.type, part.head]);
    });
    if (chain.length > 1) merged++;
    trips.push(t);
  };
  const queue = [...raw.values()].filter((t) => t.stops.length > 1 && !hasPrevious.has(t));
  const started = new Set(queue);
  const start = (t) => { if (!started.has(t)) { started.add(t); queue.push(t); } };
  const grow = (chain, service, seen) => {
    const after = next.get(chain.at(-1)) ?? [];
    let went = false;
    for (const b of after) {
      const s = narrow(service, b.service);
      if (!s) { start(b); continue; }
      went = true;
      // A train going round and round (Yamanote): a little of the next round, then that round on its own
      const again = b.stops.slice(1).findIndex((x) => seen.has(x));
      if (again >= 0 || chain.length >= 5) {
        start(b);
        emit([...chain, b], s, Math.min(b.stops.length, 16));
      } else grow([...chain, b], s, new Set([...seen, ...b.stops]));
    }
    if (!went) emit(chain, service, 0);
  };
  for (let i = 0; i < queue.length; i++) grow([queue[i]], queue[i].service, new Set(queue[i].stops));
  // Trains linked in a closed ring have no first one, and some links lead to a day the first train does not run
  const left = [...raw.values()].filter((t) => t.stops.length > 1 && !emitted.has(t));
  for (const t of left) if (!emitted.has(t)) grow([t], t.service, new Set(t.stops));
  console.log('rail trips', raw.size, '→', trips.length, 'through', merged, 'added', left.length);
}

// ---------- buses ----------

function bus(dir) {
  const serviceOf = readServices(dir);
  const words = new Map();
  for (const r of rows(dir, 'translations.txt')) {
    if (r.table_name !== 'stops' || r.field_name !== 'stop_name') continue;
    const t = words.get(r.record_id) ?? {};
    t[r.language] = r.translation;
    words.set(r.record_id, t);
  }
  const all = [...rows(dir, 'stops.txt')];
  const byName = new Map();
  const stationOf = new Map();
  for (const r of all) {
    if (r.location_type !== '1') continue;
    const w = words.get(r.stop_id) ?? words.get(`${r.stop_id}-01`) ?? {};
    stationOf.set(r.stop_id, stations.length);
    byName.set(r.stop_name, text(r.stop_name, w.en ?? '', '', '', w['ja-Hrkt'] ?? ''));
    stations.push({ name: byName.get(r.stop_name), lat: +r.stop_lat, lon: +r.stop_lon, kind: 1 });
  }
  const type = types.length;
  types.push({ name: text(''), paid: 0 });
  const lineOf = new Map();
  const narrowDigits = (s) => s.normalize('NFKC').replace(/\(.*\)/, '');
  for (const r of rows(dir, 'routes.txt')) {
    lineOf.set(r.route_id, lines.length);
    const name = narrowDigits(r.route_short_name || r.route_long_name);
    lines.push({ name: text(name), code: name, color: r.route_color, kind: KIND.bus });
  }
  const stopOf = new Map();
  for (const r of all) {
    if (r.location_type === '1') continue;
    stopOf.set(r.stop_id, stops.length);
    stops.push({ station: stationOf.get(r.parent_station) ?? 0, line: 0xffff, lat: +r.stop_lat, lon: +r.stop_lon, code: r.platform_code });
  }
  const raw = new Map();
  for (const r of rows(dir, 'trips.txt')) {
    raw.set(r.trip_id, { service: serviceOf.get(r.service_id), stops: [], arr: [], dep: [], joints: [], segs: [[lineOf.get(r.route_id), type, byName.get(r.trip_headsign) ?? text(r.trip_headsign)]] });
  }
  for (const r of rows(dir, 'stop_times.txt')) {
    const t = raw.get(r.trip_id);
    t.stops.push(stopOf.get(r.stop_id));
    t.arr.push(minutes(r.arrival_time));
    t.dep.push(minutes(r.departure_time));
  }
  let n = 0;
  for (const t of raw.values()) if (t.stops.length > 1) { trips.push(t); n++; }
  console.log('bus trips', n);
}

// ---------- any other region: plain GTFS ----------

/** The kind of a route_type, the extended ones included; undefined = not for this app (taxis, school runs) */
function kindOf(type) {
  const t = +type;
  if (t === 0 || (t >= 900 && t < 1000) || t === 5 || t === 6 || t === 7 || (t >= 1300 && t < 1500)) return KIND.tram;
  if (t === 1 || t === 12 || (t >= 400 && t < 700)) return KIND.subway;
  if (t === 2 || t === 4 || (t >= 100 && t < 200) || t === 1000 || t === 1200) return KIND.rail;
  if (t === 3 || t === 11 || (t >= 200 && t < 300) || (t >= 700 && t < 900 && t !== 712 && t !== 715)) return KIND.bus;
}

const DAY = 86_400_000;
const dateOf = (n) => Date.UTC(Math.floor(n / 10000), (Math.floor(n / 100) % 100) - 1, n % 100);
const numberOf = (ms) => { const d = new Date(ms); return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate(); };
/** Six weeks are looked at day by day; after that a service goes on as in a usual week (the file is renewed long before) */
const WINDOW = 42;

function usualServices(dir, f = {}) {
  const today = Math.floor(Date.now() / DAY) * DAY;
  const cal = new Map(); // service → { week (from Sunday), from, to, on, off }
  const entry = (id) => { if (!cal.has(id)) cal.set(id, { week: [], from: 0, to: 0, on: new Set(), off: new Set() }); return cal.get(id); };
  for (const r of rows(dir, 'calendar.txt')) {
    Object.assign(entry(r.service_id), { week: WEEK.map((w) => r[w] === '1'), from: +r.start_date, to: +r.end_date });
  }
  const special = new Set(); // days the feed itself sets apart
  for (const r of rows(dir, 'calendar_dates.txt')) {
    entry(r.service_id)[r.exception_type === '1' ? 'on' : 'off'].add(+r.date);
    special.add(+r.date);
  }
  const runsAt = (c, at) => {
    const n = numberOf(at);
    return c.on.has(n) || (!c.off.has(n) && !!c.week[new Date(at).getUTCDay()] && n >= c.from && n <= c.to);
  };
  // The last day any train runs: a feed that was not renewed in time goes on after it as in its usual weeks
  let last = 0;
  for (const c of cal.values()) {
    if (c.week.includes(true)) last = Math.max(last, dateOf(c.to));
    for (const n of c.on) last = Math.max(last, dateOf(n));
  }
  const like = new Map(likeDays(f.like));
  const holiday = (n) => region?.country === 'jp' && holidays.has(n);
  const covered = new Map();
  const runsAny = (at) => { if (!covered.has(at)) covered.set(at, [...cal.values()].some((c) => runsAt(c, at))); return covered.get(at); };
  /** The day whose trains run on this one: itself, or the nearest usual day of the kind it runs as */
  const source = (at) => {
    const n = numberOf(at);
    let w = new Date(at).getUTCDay();
    if (like.has(n) && !special.has(n)) w = like.get(n);
    // Holidays run as Sundays where the feed leaves them out ("holidays": true), and once it has run out
    else if (holiday(n) && w !== 0 && ((f.holidays && !special.has(n)) || at > last)) w = 0;
    else if (at <= last) return at;
    const near = [];
    for (let k = 1; k <= 56; k++) for (const d of [at - k * DAY, at + k * DAY]) if (d <= last && new Date(d).getUTCDay() === w) near.push(d);
    const usual = (d) => { const m = numberOf(d); return !special.has(m) && !like.has(m) && !holiday(m) && runsAny(d); };
    return near.find(usual) ?? near.find(runsAny) ?? at;
  };
  const runs = new Map(); // service → Uint8Array of the days ahead
  for (const id of cal.keys()) runs.set(id, new Uint8Array(WINDOW));
  for (let i = 0; i < WINDOW; i++) {
    const at = source(today + i * DAY);
    for (const [id, c] of cal) if (runsAt(c, at)) runs.get(id)[i] = 1;
  }
  const of = new Map();
  for (const [id, on] of runs) {
    if (!on.includes(1)) continue;
    const key = on.join('');
    if (!known.has(key)) {
      let days = 0;
      const add = [];
      const remove = [];
      for (let w = 0; w < 7; w++) { // from Monday
        const its = [];
        for (let i = 0; i < WINDOW; i++) if ((new Date(today + i * DAY).getUTCDay() + 6) % 7 === w) its.push(i);
        const usual = its.filter((i) => on[i]).length * 2 > its.length;
        if (usual) days |= 1 << w;
        for (const i of its) if (!!on[i] !== usual) (usual ? remove : add).push(numberOf(today + i * DAY));
      }
      known.set(key, services.length);
      services.push({ id: key, days, from: numberOf(today - 2 * DAY), to: numberOf(today + 200 * DAY), add, remove });
    }
    of.set(id, known.get(key));
  }
  return of;
}
const known = new Map();

const meter = (a, b) => Math.hypot((a.lat - b.lat) * 111_195, (a.lon - b.lon) * 111_195 * Math.cos((a.lat * Math.PI) / 180));
/** Stations by name, over all feeds of the region: poles without a parent join one of the same name near by */
const byName = new Map();
function station(nameLocal, nameEn, lat, lon) {
  const key = nameLocal.toLowerCase();
  for (const i of byName.get(key) ?? []) if (meter(stations[i], { lat, lon }) < 350) return i;
  if (!byName.has(key)) byName.set(key, []);
  byName.get(key).push(stations.length);
  stations.push({ name: text(nameLocal, nameEn), lat, lon, kind: 1 });
  return stations.length - 1;
}

/** Hepburn romaji for a hiragana or katakana reading: "とやまえきまえ" → "Toyamaekimae" (Japanese feeds without English names) */
const KANA = (() => {
  const rows = 'あ a い i う u え e お o か ka き ki く ku け ke こ ko さ sa し shi す su せ se そ so た ta ち chi つ tsu て te と to な na に ni ぬ nu ね ne の no は ha ひ hi ふ fu へ he ほ ho ま ma み mi む mu め me も mo や ya ゆ yu よ yo ら ra り ri る ru れ re ろ ro わ wa を o ん n が ga ぎ gi ぐ gu げ ge ご go ざ za じ ji ず zu ぜ ze ぞ zo だ da ぢ ji づ zu で de ど do ば ba び bi ぶ bu べ be ぼ bo ぱ pa ぴ pi ぷ pu ぺ pe ぽ po ゔ vu ぁ a ぃ i ぅ u ぇ e ぉ o'.split(' ');
  const m = new Map();
  for (let i = 0; i < rows.length; i += 2) m.set(rows[i], rows[i + 1]);
  return m;
})();
function romaji(reading) {
  const h = reading.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/\s+/g, ' ');
  let out = '';
  for (let i = 0; i < h.length; i++) {
    const c = h[i];
    const small = { ゃ: 'a', ゅ: 'u', ょ: 'o' }[h[i + 1]];
    let r = KANA.get(c);
    if (r && small && r.endsWith('i')) {
      r = /^(shi|chi|ji)$/.test(r) ? r.slice(0, -1) + small : r.slice(0, -1) + 'y' + small;
      i++;
    }
    if (c === 'っ') { const next = KANA.get(h[i + 1]) ?? ''; out += next.startsWith('ch') ? 't' : next[0] ?? ''; continue; }
    if (c === 'ー') continue;
    if (c === 'ん' && /^[aiueoy]/.test(KANA.get(h[i + 1]) ?? '')) r = "n'";
    out += r ?? c;
  }
  // Long vowels as station signs write them: "じょうほくちょう" → "Johokucho"
  return out.replace(/ou/g, 'o').replace(/uu/g, 'u').replace(/oo/g, 'o').replace(/(^|[\s\-(])(\p{L})/gu, (_, a, b) => a + b.toUpperCase());
}

function feed(dir, f) {
  const serviceOf = usualServices(dir, f);
  const english = new Map();
  for (const r of rows(dir, 'translations.txt')) {
    // GTFS-JP version 1 names the column "lang"
    const lang = r.language ?? r.lang;
    if (lang !== 'en' && !lang?.startsWith('en-')) continue;
    if (r.field_name && r.field_name !== 'stop_name' && r.field_name !== 'trip_headsign') continue;
    english.set(r.record_id || r.field_value || r.trans_id, r.translation);
  }
  // Readings, for English names where a Japanese feed has none
  const reading = new Map();
  if (region.country === 'jp') for (const r of rows(dir, 'translations.txt')) if ((r.language ?? r.lang) === 'ja-Hrkt' && (!r.field_name || r.field_name === 'stop_name' || r.field_name === 'trip_headsign')) reading.set(r.record_id || r.field_value || r.trans_id, r.translation);
  // A name given to one platform (record_id "10_01") serves its station too, found by name
  if (region.country === 'jp') {
    const nameOf = new Map();
    for (const r of rows(dir, 'stops.txt')) nameOf.set(r.stop_id, r.stop_name);
    for (const map of [english, reading]) for (const [id, value] of [...map]) { const n = nameOf.get(id); if (n && !map.has(n)) map.set(n, value); }
  }
  const change = (name, pairs) => (pairs ?? []).reduce((n, [from, to]) => n.replace(new RegExp(from, 'i'), to).trim(), name);
  const clean = (name) => {
    let n = name.replace(/\s+/g, ' ').trim();
    // "BERRI-UQAM": names in capitals only
    if (f.title && n === n.toUpperCase()) n = n.toLowerCase().replace(/(^|[\s\-/(.])(\p{L})/gu, (_, a, b) => a + b.toUpperCase());
    n = change(n, region.clean);
    return n || name;
  };
  /** "สยาม;Siam" and the like: [local, English] */
  const both = (id, raw) => {
    const kana = reading.get(id) ?? reading.get(raw);
    let en = english.get(id) ?? english.get(raw) ?? (kana ? romaji(kana) : undefined);
    if (!en && region.country === 'jp') {
      // A sign the feed left untranslated: "岩瀬浜（富山駅 経由）" by its station's name, "ごめん" by its sound
      const base = raw.replace(/\s*[（(].*$/, '').trim();
      // "高知駅" for the stop "高知駅前"
      const near = english.has(base) || reading.has(base) ? base : `${base}前`;
      const baseKana = reading.get(near);
      en = english.get(near) ?? (baseKana ? romaji(baseKana) : /^[\u3041-\u30ff\s]+$/.test(base) ? romaji(base) : undefined);
    }
    const two = raw.split(/\s*;\s*/);
    return two.length === 2 ? [clean(two[0]), clean(two[1])] : [clean(raw), en ? clean(en) : ''];
  };

  /** A train's sign, [local, English]: a rule may give both, "四日市;Yokkaichi" */
  const signOf = (raw) => {
    const [local, en] = both(raw, raw);
    const own = change(local, f.signs);
    return own.includes(';') && !local.includes(';') ? own.split(';').map((x) => x.trim()) : [own, change(en, f.signs)];
  };

  /** English line names, where the feed has them */
  const lineEn = new Map();
  for (const r of rows(dir, 'translations.txt')) if (r.table_name === 'routes' && r.language === 'en' && r.record_id) lineEn.set(r.record_id, r.translation);
  const agency = new Map();
  for (const r of rows(dir, 'agency.txt')) agency.set(r.agency_id ?? '', r.agency_name);
  const lineOf = new Map();
  const same = new Map();
  /** Routes with a fare of their own */
  const fee = new Set();
  for (const r of rows(dir, 'routes.txt')) {
    let kind = kindOf(r.route_type);
    // Some feeds call an elevated railway a tram
    if (kind !== undefined && f.as?.[kind]) kind = KIND[f.as[kind]];
    if (kind === undefined || !f.kinds.includes(['rail', 'subway', 'tram', 'bus'][kind])) continue;
    if (f.skip && new RegExp(f.skip, 'i').test(`${r.route_short_name} ${r.route_long_name} ${agency.get(r.agency_id ?? '') ?? ''}`)) continue;
    const short = (r.route_short_name ?? '').split(';').at(-1).trim();
    const long = (r.route_long_name ?? '').split(';').at(-1).trim();
    const prefix = f.prefix?.[['rail', 'subway', 'tram', 'bus'][kind]] ?? '';
    let name = kind === KIND.bus ? short || long : !short ? long : long && long !== short && long.length <= 26 && !long.includes(short) && f.long !== false ? `${short} ${long}` : short;
    if (prefix && !name.toLowerCase().startsWith(prefix.trim().toLowerCase())) name = prefix + name;
    name = change(name, f.lines);
    // A rule may give the English name too: "富山港線;Toyamako Line"
    const [ownName, ownEn] = name.split(';');
    name = ownName;
    const color = f.color ?? (/^[0-9a-f]{6}$/i.test(r.route_color ?? '') && !/^f{6}$/i.test(r.route_color) ? r.route_color.toUpperCase() : ({ 0: 'C2410C', 1: '2563EB', 2: '15803D', 3: '64748B' })[kind]);
    const key = `${kind}|${name}|${r.agency_id ?? ''}|${color}`;
    if (!same.has(key)) { same.set(key, lines.length); lines.push({ name: text(name, ownEn ?? lineEn.get(r.route_id) ?? ''), code: short || name.slice(0, 6), color, kind }); }
    lineOf.set(r.route_id, same.get(key));
    if (f.paid === true || (f.paid && new RegExp(f.paid, 'i').test(`${r.route_short_name} ${r.route_long_name} ${agency.get(r.agency_id ?? '') ?? ''}`))) fee.add(r.route_id);
  }

  const type = types.length;
  types.push({ name: text(''), paid: 0 }, { name: text(''), paid: 1 });
  const raw = new Map();
  for (const r of rows(dir, 'trips.txt')) {
    const line = lineOf.get(r.route_id);
    const service = serviceOf.get(r.service_id);
    if (line === undefined || service === undefined) continue;
    raw.set(r.trip_id, { line, service, type: type + (fee.has(r.route_id) ? 1 : 0), sign: r.trip_headsign ?? '', calls: [] });
  }
  for (const r of rows(dir, 'stop_times.txt')) {
    const t = raw.get(r.trip_id);
    if (!t || !(r.departure_time || r.arrival_time)) continue;
    if (r.pickup_type === '1' && r.drop_off_type === '1') continue;
    t.calls.push([+r.stop_sequence, r.stop_id, minutes(r.arrival_time || r.departure_time), minutes(r.departure_time || r.arrival_time)]);
  }
  const places = new Map();
  for (const r of rows(dir, 'stops.txt')) places.set(r.stop_id, r);
  const stopOf = new Map();
  const stopAt = (id, line) => {
    const bus = lines[line].kind === KIND.bus;
    const known = `${id}|${bus ? '' : line}`;
    let s = stopOf.get(known);
    if (s !== undefined) return s;
    const r = places.get(id);
    if (!r || (f.drop && new RegExp(f.drop, 'i').test(r.stop_name))) return -1;
    const top = (r.parent_station && places.get(r.parent_station)) || r;
    // "Hbf" for what its platforms call "Stuttgart Hbf"
    const [own, its] = [r.stop_name, top.stop_name].map((n) => n.replace('Hauptbahnhof', 'Hbf'));
    const whole = own.length > its.length && own.endsWith(its);
    const at = station(...(whole ? both(id, r.stop_name) : both(top.stop_id, top.stop_name || r.stop_name)), +top.stop_lat || +r.stop_lat, +top.stop_lon || +r.stop_lon);
    stationOfId.set(top.stop_id, at);
    if (!bus) stations[at].kind = 0;
    // Trains: one stop for a line at a station, not one for each platform
    const key = bus ? known : `${at}/${line}`;
    s = stopOf.get(key);
    if (s !== undefined) { stopOf.set(known, s); return s; }
    s = stops.length;
    stopOf.set(known, s);
    stops.push({ station: at, line: bus ? 0xffff : line, lat: +r.stop_lat, lon: +r.stop_lon, code: bus ? (r.platform_code ?? '').slice(0, 6) : '' });
    stopOf.set(key, s);
    return s;
  };
  const often = new Map();
  for (const r of rows(dir, 'frequencies.txt')) {
    if (!often.has(r.trip_id)) often.set(r.trip_id, []);
    often.get(r.trip_id).push([minutes(r.start_time), minutes(r.end_time), Math.max(1, +r.headway_secs / 60)]);
  }
  const seen = new Set();
  let n = 0;
  let dropped = 0;
  for (const [id, t] of raw) {
    t.calls.sort((a, b) => a[0] - b[0]);
    const out = { service: t.service, stops: [], arr: [], dep: [], joints: [], segs: [] };
    let clock = 0;
    for (const [, stop, arr, dep] of t.calls) {
      const s = stopAt(stop, t.line);
      if (s < 0 || s === out.stops.at(-1)) continue;
      out.stops.push(s);
      out.arr.push(Math.max(clock, arr));
      out.dep.push((clock = Math.max(clock, arr, dep)));
    }
    raw.set(id, null);
    if (out.stops.length < 2) continue;
    if (out.arr.some((a, i) => i && a - out.dep[i - 1] > 255) || out.dep.some((d, i) => d - out.arr[i] > 255)) { dropped++; continue; }
    const last = stations[stops[out.stops.at(-1)].station];
    // Codes that mean something to the railway only: the last stop says where it goes
    const sign = t.sign && !(f.codes && new RegExp(f.codes).test(t.sign)) ? signOf(t.sign) : null;
    out.segs.push([t.line, t.type, sign ? text(...sign) : last.name]);
    const runs = often.get(id);
    const starts = runs ? runs.flatMap(([from, to, gap]) => Array.from({ length: Math.ceil((to - from) / gap) }, (_, i) => Math.round(from + i * gap))) : [out.dep[0]];
    for (const at of starts) {
      const by = at - out.dep[0];
      const trip = by ? { ...out, arr: out.arr.map((x) => x + by), dep: out.dep.map((x) => x + by) } : out;
      // The same run listed twice (each operator's own copy)
      const key = `${trip.service}|${t.line}|${at}|${trip.arr.at(-1)}|${trip.stops.join(',')}`;
      if (seen.has(key)) continue;
      seen.add(key);
      trips.push(trip);
      n++;
    }
  }
  // transfers.txt: from_stop_id = to_stop_id with min_transfer_time = how long changing lines there takes
  // (Japan only: the feeds elsewhere list transfers per platform, which the walks between stops already cover)
  if (region.country === 'jp') for (const r of rows(dir, 'transfers.txt')) {
    const at = stationOfId.get(r.from_stop_id);
    if (r.from_stop_id === r.to_stop_id && r.min_transfer_time && at !== undefined) changeMin.set(at, Math.ceil(+r.min_transfer_time / 60));
  }
  console.log(f.id, 'trips', n, 'dropped', dropped);
}

if (generic) for (const f of region.feeds) feed(path.join(railDir, f.id), f);
else {
  rail(railDir);
  if (busDir && busDir !== '-') bus(busDir);
}

// ---------- patterns: trips that call at the same stops of the same lines ----------

const patterns = new Map();
for (const t of trips) {
  const key = `${t.stops.join(',')}|${t.joints.join(',')}|${t.segs.map((s) => s[0]).join(',')}`;
  if (!patterns.has(key)) patterns.set(key, { stops: t.stops, joints: t.joints, trips: [], profiles: new Map() });
  patterns.get(key).trips.push(t);
}

const patStops = []; // offsets
const stopList = [];
const jointOff = [];
const jointList = [];
const patTrips = [];
const patProf = []; // where the pattern's first profile starts in `prof`
const tripStart = [];
const tripProf = [];
const tripService = [];
const tripSegs = [];
const prof = []; // run and dwell minutes, two bytes a stop
const segIndex = new Map();
const segs = [];
for (const p of patterns.values()) {
  patStops.push(stopList.length);
  for (const x of p.stops) stopList.push(x);
  jointOff.push(jointList.length);
  jointList.push(...p.joints);
  patTrips.push(tripStart.length);
  patProf.push(prof.length);
  p.trips.sort((a, b) => a.dep[0] - b.dep[0]);
  for (const t of p.trips) {
    const run = [];
    for (let i = 0; i < t.stops.length; i++) {
      run.push(i ? Math.max(0, t.arr[i] - t.dep[i - 1]) : 0, Math.max(0, i ? t.dep[i] - t.arr[i] : 0));
      if (run.at(-1) > 255 || run.at(-2) > 255) throw new Error('gap over 255 minutes');
    }
    const key = run.join(',');
    if (!p.profiles.has(key)) { p.profiles.set(key, p.profiles.size); prof.push(...run); }
    const s = JSON.stringify(t.segs);
    if (!segIndex.has(s)) { segIndex.set(s, segs.length); segs.push(t.segs.flat()); }
    tripStart.push(t.dep[0]);
    tripProf.push(p.profiles.get(key));
    tripService.push(t.service);
    tripSegs.push(segIndex.get(s));
  }
}
patStops.push(stopList.length);
jointOff.push(jointList.length);
patTrips.push(tripStart.length);
patProf.push(prof.length);

// ---------- walking between stops ----------

const R = Math.PI / 180;
const meters = (a, b) => Math.hypot((a.lat - b.lat) * 111_195, (a.lon - b.lon) * 111_195 * Math.cos(a.lat * R));
const isBus = (s) => s.line === 0xffff;
const CELL = 0.006;
const grid = new Map();
stops.forEach((s, i) => {
  const key = `${Math.floor(s.lat / CELL)},${Math.floor(s.lon / CELL)}`;
  if (!grid.has(key)) grid.set(key, []);
  grid.get(key).push(i);
});
const sameStation = new Map();
stops.forEach((s, i) => { if (!sameStation.has(s.station)) sameStation.set(s.station, []); sameStation.get(s.station).push(i); });
const used = new Set(stopList);
// Changing inside a station with many lines takes longer than its coordinates tell
const linesAt = new Map();
for (const i of used) if (!isBus(stops[i])) linesAt.set(stops[i].station, (linesAt.get(stops[i].station) ?? 0) + 1);
const footOff = [];
const footTo = [];
const footMin = [];
stops.forEach((s, i) => {
  footOff.push(footTo.length);
  if (!used.has(i)) return;
  const near = new Set(sameStation.get(s.station));
  const y = Math.floor(s.lat / CELL);
  const x = Math.floor(s.lon / CELL);
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) for (const j of grid.get(`${y + dy},${x + dx}`) ?? []) near.add(j);
  for (const j of near) {
    if (!used.has(j)) continue;
    const o = stops[j];
    const d = meters(s, o);
    const buses = isBus(s) + isBus(o);
    if (o.station !== s.station && d > [520, 350, 220][buses]) continue;
    // Streets are about a quarter longer than the straight line; 70 m a minute, plus stairs, gates and finding the way
    const base = i === j ? 2 : buses === 2 ? 1 : 2;
    const size = linesAt.get(s.station) ?? 0;
    const extra = o.station !== s.station ? (buses < 2 ? 1 : 0) : i !== j && !buses ? (size >= 7 ? 2 : size >= 4 ? 1 : 0) : 0;
    footTo.push(j);
    const own = o.station === s.station && i !== j ? changeMin.get(s.station) ?? 0 : 0;
    footMin.push(Math.min(30, Math.max(own, base + extra + Math.round((d * 1.25) / 70))));
  }
});
footOff.push(footTo.length);

// ---------- exits (OpenStreetMap: railway=subway_entrance with a number) ----------

const exits = []; // [station, number, lat, lon]
if (exitFile) {
  const rail = stations.map((s, i) => ({ ...s, i })).filter((s) => s.kind === 0);
  const around = new Map();
  stops.forEach((s) => { if (!isBus(s) && s.station !== undefined) { if (!around.has(s.station)) around.set(s.station, []); around.get(s.station).push(s); } });
  for (const e of JSON.parse(fs.readFileSync(exitFile, 'utf8')).elements) {
    const ref = (e.tags?.ref ?? '').trim();
    if (!ref || ref.length > 6) continue;
    let best = null;
    let least = 450;
    for (const s of rail) {
      if (Math.abs(s.lat - e.lat) > 0.006) continue;
      for (const p of around.get(s.i) ?? []) { const d = meters(p, e); if (d < least) { least = d; best = s.i; } }
    }
    if (best !== null) exits.push([best, ref, Math.round(e.lat * 1e5), Math.round(e.lon * 1e5)]);
  }
}

// ---------- writing ----------

const head = {
  version: VERSION,
  made: new Date().toISOString().slice(0, 10),
  region: region?.id ?? 'kanto',
  country: region?.country ?? 'jp',
  strings: table,
  lines: lines.map((l) => [l.name, l.code, l.color, l.kind]),
  types: types.map((t) => [t.name, t.paid]),
  services: services.map((s) => [s.days, s.from, s.to, s.add, s.remove]),
  segs,
  codes: stops.map((s) => s.code),
  exits,
  arrays: [],
};
const chunks = [];
const put = (name, Type, values) => {
  const a = Type.from(values);
  for (let i = 0; i < a.length; i++) if (a[i] !== values[i]) throw new Error(`${name}[${i}] = ${values[i]} does not fit`);
  head.arrays.push([name, Type.name, a.length]);
  chunks.push(Buffer.from(a.buffer, a.byteOffset, a.byteLength));
};
const e5 = (v) => Math.round(v * 1e5);
put('stationName', Uint32Array, stations.map((s) => s.name));
put('stationLat', Int32Array, stations.map((s) => e5(s.lat)));
put('stationLon', Int32Array, stations.map((s) => e5(s.lon)));
put('stopLat', Int32Array, stops.map((s) => e5(s.lat)));
put('stopLon', Int32Array, stops.map((s) => e5(s.lon)));
put('patStops', Uint32Array, patStops);
put('jointOff', Uint32Array, jointOff);
put('patTrips', Uint32Array, patTrips);
put('patProf', Uint32Array, patProf);
put('footOff', Uint32Array, footOff);
put('stationKind', Uint8Array, stations.map((s) => s.kind));
put('stopStation', Uint16Array, stops.map((s) => s.station));
put('stopLine', Uint16Array, stops.map((s) => s.line));
put('stopList', Uint16Array, stopList);
put('jointList', Uint16Array, jointList);
put('tripStart', Uint16Array, tripStart);
put('tripProf', Uint16Array, tripProf);
put('tripSegs', segs.length > 65535 ? Uint32Array : Uint16Array, tripSegs);
put('footTo', Uint16Array, footTo);
put('tripService', services.length > 255 ? Uint16Array : Uint8Array, tripService);
put('prof', Uint8Array, prof);
put('footMin', Uint8Array, footMin);

const pad = (b, n) => Buffer.concat([b, Buffer.alloc((n - (b.length % n)) % n)]);
let json = Buffer.from(JSON.stringify(head));
json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 32)]);
const start = Buffer.alloc(8);
start.write('NTT1', 0, 'latin1');
start.writeUInt32LE(json.length, 4);
const body = Buffer.concat([start, json, ...chunks.map((c) => pad(c, 4))]);
const packed = zlib.gzipSync(body, { level: 9 });
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, packed);
console.log({ stations: stations.length, stops: stops.length, lines: lines.length, types: types.length, patterns: patterns.size, trips: tripStart.length, stopList: stopList.length, prof: prof.length, foot: footTo.length, segs: segs.length, exits: exits.length, strings: table.length, raw: body.length, gz: packed.length });
