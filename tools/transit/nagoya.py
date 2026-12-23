# Nagoya City Subway as GTFS, made from the city's "pocket timetables" (Excel, one per station and
# direction: the minutes of every departure, a mark for trains that end early; CC BY 4.0, on the city's
# open data portal BODIK). The trains themselves are not in them: a departure is joined to the next
# station's one with the same destination a little later, in order (trains do not overtake here).
#   python nagoya.py <out dir>        (needs: pip install openpyxl)
# Station places and English names: nagoya-stations.json, from OpenStreetMap (ODbL).
import datetime
import io
import json
import os
import re
import statistics
import sys
import unicodedata
import urllib.request
import zipfile

import openpyxl

DATASET = 'https://data.bodik.jp/api/3/action/package_show?id=e4b42f45-e415-4a48-9ff3-20faeb7c3400'
HOLIDAYS = 'https://holidays-jp.github.io/api/v1/date.json'
UA = {'User-Agent': 'Mozilla/5.0 (compatible; timetable-fetch)'}
here = os.path.dirname(os.path.abspath(__file__))
out = sys.argv[1]
os.makedirs(out, exist_ok=True)
STATIONS = json.load(open(os.path.join(here, 'nagoya-stations.json'), encoding='utf-8'))

# Line: its file in the dataset, names, colour. Meijo and Meiko are one network: they meet at Kanayama.
LINES = {
    'H': ('higashiyamaline', '東山線', 'Higashiyama Line', 'E8A300'),
    'M': ('meijoline', '名城線', 'Meijo Line', '7B4A9E'),
    'E': ('meikoline', '名港線', 'Meiko Line', '7B4A9E'),
    'T': ('tsurumailine', '鶴舞線', 'Tsurumai Line', '0078BF'),
    'S': ('sakuradoriline', '桜通線', 'Sakura-dori Line', 'D7262E'),
    'K': ('kamiidaline', '上飯田線', 'Kamiiida Line', 'E0719A'),
}
ROUTES = [
    ('H', '東山線', 'Higashiyama Line', 'E8A300'),
    ('M', '名城線', 'Meijo Line', '7B4A9E'),
    ('E', '名港線', 'Meiko Line', '7B4A9E'),
    ('ME', '名城線・名港線', 'Meijo & Meiko Line', '7B4A9E'),
    ('T', '鶴舞線', 'Tsurumai Line', '0078BF'),
    ('S', '桜通線', 'Sakura-dori Line', 'D7262E'),
    ('K', '上飯田線', 'Kamiiida Line', 'E0719A'),
]
LOOP = {'up': ('右回り', 'Clockwise'), 'down': ('左回り', 'Counterclockwise')}
# Beyond the subway (Meitetsu through trains): names for the signs
OTHER = {'豊田市': 'Toyotashi', '犬山': 'Inuyama', '岩倉': 'Iwakura', '扶桑': 'Fuso', '小牧': 'Komaki'}


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=180) as r:
        return r.read()


def latest_files():
    """The newest zip of each line in the dataset"""
    res = json.loads(get(DATASET))['result']['resources']
    best = {}
    for r in res:
        for code, (key, *_) in LINES.items():
            if key in r['url'].lower():
                stamp = r['url'].rsplit('/', 1)[-1][:8]
                if code not in best or stamp > best[code][0]:
                    best[code] = (stamp, r['url'])
    return {c: u for c, (_, u) in best.items()}


def file_name(info):
    raw = info.filename if info.flag_bits & 0x800 else info.filename.encode('cp437').decode('cp932', errors='replace')
    return unicodedata.normalize('NFKC', raw)


def departures(ws):
    """{'weekday'|'weekend': [(minute of the day, mark)]} of one sheet"""
    rows = list(ws.iter_rows(values_only=True))
    got = {}
    for service, hour_col in (('weekday', 1), ('weekend', 49)):
        hour = None
        times = []
        for r in rows[3:]:
            if len(r) <= hour_col:
                continue
            if r[1] == '備考':
                break
            h = r[hour_col]
            if isinstance(h, (int, float)):
                hour = int(h)
            if hour is None:
                continue
            for c in range(hour_col + 3, min(hour_col + 48, len(r)), 3):
                m = r[c]
                if m is None or not str(m).strip().isdigit():
                    continue
                mark = str(r[c - 1]).strip() if r[c - 1] else ''
                times.append(((hour + 24 if hour < 4 else hour) * 60 + int(str(m).strip()), mark))
        got[service] = sorted(times)
    return got


def legend(ws):
    """mark → destination name ('' for none: the line's end, or the loop)"""
    marks = {}
    for r in ws.iter_rows(values_only=True):
        if len(r) > 1 and r[1] == '備考':
            for cell in r[2:]:
                for mark, dest in re.findall(r'(\S+)…(\S+)', str(cell or '')):
                    dest = dest.removesuffix('行')
                    marks['' if mark == '無印' else mark] = '' if '回り' in dest else dest
    return marks


# ---- reading every station's sheets ----
deps = {}   # (code, dir) → {service: [(t, dest)]}
all_marks = {}  # (line, mark) → destination, from every sheet's legend: a sheet may use a mark its own legend leaves out
names = {}  # code → station name
for line, url in latest_files().items():
    z = zipfile.ZipFile(io.BytesIO(get(url)))
    for info in z.infolist():
        if not info.filename.endswith('.xlsx'):
            continue
        code = re.search(r'([A-Z])(\d\d)', file_name(info))
        code = f'{code.group(1)}{code.group(2)}'
        if code == 'E01':
            continue  # Kanayama: the same sheets as M01
        wb = openpyxl.load_workbook(io.BytesIO(z.read(info)), data_only=True)
        for ws in wb.worksheets:
            head = next(ws.iter_rows(min_row=1, max_row=1, values_only=True))
            title = str(head[11] if len(head) > 11 and head[11] else '')
            names[code] = title.split('駅')[0].strip() or names.get(code, '')
            direction = 'up' if ws.title == '上り' else 'down'
            marks = legend(ws)
            for k, v in marks.items():
                all_marks.setdefault((code[0], k), v)
            for service, times in departures(ws).items():
                deps.setdefault((code, direction), {})[service] = [(t, marks.get(mark, mark)) for t, mark in times]
# Marks the legend does not spell out: "*岩" is "岩" with a footnote star, "浄" is the one station named so (浄心)


def resolve(d, line):
    if not d or d in STATIONS or d in OTHER:
        return d
    bare = d.lstrip('*＊')
    if (line, bare) in all_marks:
        return all_marks[(line, bare)]
    if bare in STATIONS or bare in OTHER:
        return bare
    like = [n for n in STATIONS if n.startswith(bare)]
    return like[0] if len(like) == 1 else d


for (code, _), by in deps.items():
    for service, times in by.items():
        by[service] = [(t, resolve(d, code[0])) for t, d in times]
names['E01'] = names.get('M01', '金山')
missing = [n for n in names.values() if n not in STATIONS]
if missing:
    raise SystemExit(f'stations without a place: {missing}')
code_of = {n: c for c, n in names.items()}


def nxt(code, direction, dest):
    """The next station of a train, or None at the end of its line"""
    line, k = code[0], int(code[1:])
    if line == 'M':
        if direction == 'up':
            return f'M{k % 28 + 1:02d}'
        if k == 1 and dest == '名古屋港':
            return 'E02'
        return f'M{(k - 2) % 28 + 1:02d}'
    if line == 'E':
        if direction == 'up':
            return 'M01' if k == 2 else f'E{k - 1:02d}'
        return f'E{k + 1:02d}' if k < 7 else None
    # Down: the codes go up
    k = k + 1 if direction == 'down' else k - 1
    c = f'{line}{k:02d}'
    return c if c in names else None


# ---- joining departures into trains ----
trips = []
for service in ('weekday', 'weekend'):
    for direction in ('up', 'down'):
        nodes = {}  # (code, i) → (t, dest)
        for (code, d), by in deps.items():
            if d == direction:
                for i, (t, dest) in enumerate(by.get(service, [])):
                    nodes[(code, i)] = (t, dest)
        incoming = {}  # code → [(t, dest, from node)]
        ends = {}  # node → station it ends at (arriving), for trains that end at the next one
        for node, (t, dest) in nodes.items():
            n = nxt(node[0], direction, dest)
            if n is None:
                continue
            if dest and names.get(n) == dest:
                ends[node] = n
                continue
            incoming.setdefault(n, []).append((t, dest, node))
        succ = {}
        gaps = {}  # (from code, to code) → minutes seen
        for n, arriving in incoming.items():
            free = sorted((t, dest, i) for (c, i), (t, dest) in nodes.items() if c == n)
            used = set()
            for t, dest, node in sorted(arriving):
                for t2, d2, i in free:
                    if i in used or d2 != dest or t2 < t + 1:
                        continue
                    if t2 > t + 7:
                        break
                    used.add(i)
                    succ[node] = (n, i)
                    gaps.setdefault((node[0], n), []).append(t2 - t)
                    break
        gap = {k: statistics.median(v) for k, v in gaps.items()}
        typical = round(statistics.median([x for v in gaps.values() for x in v] or [2]))
        # Trains that go no further: at the end of the line (whose sheet lists no departures that way),
        # or ending at a junction (Kanayama) without a mark for it
        for n, arriving in incoming.items():
            for t, dest, node in arriving:
                if node not in succ:
                    ends[node] = n
        has_pred = set(succ.values())
        for start in sorted(n for n in nodes if n not in has_pred):
            chain = [start]
            while chain[-1] in succ:
                chain.append(succ[chain[-1]])
            calls = [[c, nodes[(c, i)][0]] for c, i in chain]
            last = chain[-1]
            if last in ends:
                calls.append([ends[last], calls[-1][1] + round(gap.get((last[0], ends[last]), typical))])
            dest = nodes[start][1]
            trips.append((service, direction, dest, calls))

# A train going round the loop all day becomes pieces of at most 27 stations, one starting every
# seven: any ride of half the loop or less is inside one of them.
SPAN, CUT = 27, {'M01', 'M08', 'M15', 'M22'}
pieces = []
for service, direction, dest, calls in trips:
    if len(calls) <= SPAN:
        pieces.append((service, direction, dest, calls))
        continue
    starts = [0] + [i for i, (c, _) in enumerate(calls) if i and c in CUT]
    end = 0
    for i in starts:
        piece = calls[i:i + SPAN]
        if len(piece) < 2 or i + len(piece) <= end:
            continue
        end = i + len(piece)
        pieces.append((service, direction, dest, piece))

final = []
for service, direction, dest, calls in pieces:
    if len(calls) < 2:
        continue
    letters = {c[0] for c, _ in calls}
    if letters <= {'M', 'E'}:
        route = 'ME' if 'E' in letters and any(c[0] == 'M' and c != 'M01' for c, _ in calls) else 'E' if 'E' in letters else 'M'
    else:
        route = calls[0][0][0]
    loop = route in ('M', 'ME') and not dest
    sign = LOOP[direction][0] if loop else (dest or names[calls[-1][0]])
    final.append((service, route, sign, [(names[c], t) for c, t in calls]))

if len(final) < 3000:
    raise SystemExit(f'only {len(final)} trips: the files have changed')


def hms(m):
    return f'{m // 60:02d}:{m % 60:02d}:00'


def write(name, head, lines):
    with open(os.path.join(out, name), 'w', encoding='utf-8', newline='') as f:
        f.write(','.join(head) + '\n')
        for l in lines:
            f.write(','.join(str(x) for x in l) + '\n')


today = datetime.date.today()
start, stop = today - datetime.timedelta(days=7), today + datetime.timedelta(days=400)
d = lambda x: x.strftime('%Y%m%d')
write('agency.txt', ['agency_id', 'agency_name', 'agency_url', 'agency_timezone', 'agency_lang'],
      [['nagoya', '名古屋市交通局', 'https://www.kotsu.city.nagoya.jp/', 'Asia/Tokyo', 'ja']])
write('routes.txt', ['route_id', 'agency_id', 'route_short_name', 'route_long_name', 'route_type', 'route_color'],
      [[r[0], 'nagoya', r[1], '', 1, r[3]] for r in ROUTES])
write('calendar.txt', ['service_id', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'start_date', 'end_date'],
      [['weekday', 1, 1, 1, 1, 1, 0, 0, d(start), d(stop)], ['weekend', 0, 0, 0, 0, 0, 1, 1, d(start), d(stop)]])
extra = []
try:
    for day in json.loads(get(HOLIDAYS)):
        x = datetime.date.fromisoformat(day)
        if start <= x <= stop and x.weekday() < 5:
            extra += [['weekday', d(x), 2], ['weekend', d(x), 1]]
except Exception as e:
    print('no holidays:', e)
write('calendar_dates.txt', ['service_id', 'date', 'exception_type'], extra)
used = sorted({n for *_, calls in final for n, _ in calls})
write('stops.txt', ['stop_id', 'stop_name', 'stop_lat', 'stop_lon'], [[n, n, STATIONS[n][1], STATIONS[n][2]] for n in used])
tr = [['stops', 'stop_name', 'en', STATIONS[n][0], n, ''] for n in used]
for s in sorted({t[2] for t in final}):
    en = next((v[1] for v in LOOP.values() if v[0] == s), None) or STATIONS.get(s, [OTHER.get(s)])[0]
    if en:
        tr.append(['trips', 'trip_headsign', 'en', en, '', s])
tr += [['routes', 'route_short_name', 'en', r[2], r[0], ''] for r in ROUTES]
write('translations.txt', ['table_name', 'field_name', 'language', 'translation', 'record_id', 'field_value'], tr)
write('trips.txt', ['route_id', 'service_id', 'trip_id', 'trip_headsign'], [[r, s, f'{s}-{i}', sign] for i, (s, r, sign, _) in enumerate(final)])
write('stop_times.txt', ['trip_id', 'arrival_time', 'departure_time', 'stop_id', 'stop_sequence'],
      [[f'{s}-{i}', hms(t), hms(t), n, k + 1] for i, (s, _, _, calls) in enumerate(final) for k, (n, t) in enumerate(calls)])
print('nagoya trips', len(final), {s: sum(1 for t in final if t[0] == s) for s in ('weekday', 'weekend')},
      {r[0]: sum(1 for t in final if t[1] == r[0]) for r in ROUTES})
