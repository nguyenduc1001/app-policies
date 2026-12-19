// Packs timetables (GTFS) into one small file the app reads offline: every trip of a region, the
// stations and poles, walking links between them, and what each line and train type is called.
//
//   node --max-old-space-size=4096 tools/transit/pack.mjs <rail dir> <bus dir> <out file> [exits.json]
//
// Sources: Kantō rail, mkuran.pl/gtfs/tokyo (Mini Tokyo 3D, MIT); Toei Bus, ODPT (public data license).
// The format is read by src/lib/transit/data.ts in nearly-d: change both together, and raise VERSION.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const VERSION = 1;
const [railDir, busDir, outFile, exitFile] = process.argv.slice(2);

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
const stops = []; // { station, line, lat, lon, code }
const lines = []; // { name, code, color, kind, agency }
const types = []; // { name, paid }
const services = []; // { days, from, to, add, remove }
const trips = []; // { service, stops, arr, dep, joints: [position], segs: [[line, type, head]] }

const KIND = { rail: 0, subway: 1, tram: 2, bus: 3 };

function readServices(dir) {
  const map = new Map();
  for (const r of rows(dir, 'calendar.txt')) {
    const days = [r.monday, r.tuesday, r.wednesday, r.thursday, r.friday, r.saturday, r.sunday].reduce((m, v, i) => m | (+v << i), 0);
    map.set(r.service_id, services.length);
    services.push({ id: r.service_id, days, from: +r.start_date, to: +r.end_date, add: [], remove: [] });
  }
  for (const r of rows(dir, 'calendar_dates.txt')) {
    if (!map.has(r.service_id)) { map.set(r.service_id, services.length); services.push({ id: r.service_id, days: 0, from: 0, to: 0, add: [], remove: [] }); }
    services[map.get(r.service_id)][r.exception_type === '1' ? 'add' : 'remove'].push(+r.date);
  }
  return map;
}

// ---------- rail ----------

function rail(dir) {
  const serviceOf = readServices(dir);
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

rail(railDir);
if (busDir && busDir !== '-') bus(busDir);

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
  stopList.push(...p.stops);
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
    footMin.push(Math.min(30, base + extra + Math.round((d * 1.25) / 70)));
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
  region: 'kanto',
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
put('tripSegs', Uint16Array, tripSegs);
put('footTo', Uint16Array, footTo);
put('tripService', Uint8Array, tripService);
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
