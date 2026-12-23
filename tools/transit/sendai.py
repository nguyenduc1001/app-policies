# Sendai City Subway as GTFS, made from the timetables the Transportation Bureau, City of Sendai publishes
# (CSV, one train a row with its time at every station; CC BY 4.0, on the city's open data page).
#   python sendai.py <out dir>
# Station places and English names: sendai-stations.json, from OpenStreetMap (ODbL).
import datetime
import json
import os
import re
import sys
import urllib.request

PAGE = 'https://www.city.sendai.jp/joho-kikaku/shise/security/kokai/opendata_example.html'
SITE = 'https://www.city.sendai.jp'
HOLIDAYS = 'https://holidays-jp.github.io/api/v1/date.json'
UA = {'User-Agent': 'Mozilla/5.0 (compatible; timetable-fetch)'}
here = os.path.dirname(os.path.abspath(__file__))
out = sys.argv[1]
os.makedirs(out, exist_ok=True)


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120) as r:
        return r.read()


STATIONS = json.load(open(os.path.join(here, 'sendai-stations.json'), encoding='utf-8'))
ROUTES = [
    ('namboku', '南北線', 'Namboku Line', 'N', '009944'),
    ('tozai', '東西線', 'Tozai Line', 'T', '00A0E9'),
]
# File names: <line>_<w weekday | h Saturday, Sunday and holidays>_<direction>_<date it starts>.csv
FILE = re.compile(r'/joho-kikaku/shise/security/kokai/documents/(namboku|tozai)_([wh])_(\w+?)_(\d{8})\.csv')
SERVICE = {'w': 'weekday', 'h': 'holiday'}

# The newest file of each line, timetable and direction (a new timetable comes as a new date in the name)
newest = {}
for m in FILE.finditer(get(PAGE).decode('utf-8', 'replace')):
    key = m.group(1, 2, 3)
    if key not in newest or m.group(4) > newest[key][0]:
        newest[key] = (m.group(4), m.group(0))
if len(newest) != 8:
    raise SystemExit(f'found {len(newest)} timetable files, not 8: the page has changed')


def seconds(text):
    h, m = text.strip().split(':')
    return int(h) * 3600 + int(m) * 60


trips = []
for (line, day, _), (_, path) in sorted(newest.items()):
    rows = [r.split(',') for r in get(SITE + path).decode('cp932').splitlines() if r.strip()]
    head = [x.strip() for x in rows[0]]
    if head[:2] != ['行先', '始発'] or any(n not in STATIONS for n in head[2:]):
        raise SystemExit(f'{path}: unexpected header {head}')
    for r in rows[1:]:
        calls, last = [], -1
        for name, cell in zip(head[2:], r[2:]):
            if not cell.strip():
                continue
            t = seconds(cell)
            # After midnight: the same service day
            while t < last:
                t += 86400
            last = t
            calls.append((name, t))
        # The table runs one way; the train goes the other when its sign is the first column
        if calls and r[0].strip() == calls[0][0]:
            calls.reverse()
        if len(calls) >= 2:
            trips.append((SERVICE[day], line, r[0].strip(), calls))

if len(trips) < 800:
    raise SystemExit(f'only {len(trips)} trips: the files have changed')


def hms(s):
    return f'{s // 3600:02d}:{s % 3600 // 60:02d}:{s % 60:02d}'


def write(name, head, lines):
    with open(os.path.join(out, name), 'w', encoding='utf-8', newline='') as f:
        f.write(','.join(head) + '\n')
        for l in lines:
            f.write(','.join(str(x) for x in l) + '\n')


today = datetime.date.today()
start, stop = today - datetime.timedelta(days=7), today + datetime.timedelta(days=400)
d = lambda x: x.strftime('%Y%m%d')
write('agency.txt', ['agency_id', 'agency_name', 'agency_url', 'agency_timezone', 'agency_lang'],
      [['sendai', '仙台市交通局', 'https://www.kotsu.city.sendai.jp/', 'Asia/Tokyo', 'ja']])
write('routes.txt', ['route_id', 'agency_id', 'route_short_name', 'route_long_name', 'route_type', 'route_color'],
      [[r[0], 'sendai', r[1], '', 1, r[4]] for r in ROUTES])
write('calendar.txt', ['service_id', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'start_date', 'end_date'],
      [['weekday', 1, 1, 1, 1, 1, 0, 0, d(start), d(stop)], ['holiday', 0, 0, 0, 0, 0, 1, 1, d(start), d(stop)]])
# National holidays on a weekday run the Saturday and holiday timetable
extra = []
try:
    for day in json.loads(get(HOLIDAYS)):
        x = datetime.date.fromisoformat(day)
        if start <= x <= stop and x.weekday() < 5:
            extra += [['weekday', d(x), 2], ['holiday', d(x), 1]]
except Exception as e:
    print('no holidays:', e)
write('calendar_dates.txt', ['service_id', 'date', 'exception_type'], extra)
write('stops.txt', ['stop_id', 'stop_name', 'stop_lat', 'stop_lon'],
      [[n, n, v[1], v[2]] for n, v in STATIONS.items()])
tr = [['stops', 'stop_name', 'en', v[0], n, ''] for n, v in STATIONS.items()]
tr += [['trips', 'trip_headsign', 'en', STATIONS[s][0], '', s] for s in sorted({t[2] for t in trips})]
tr += [['routes', 'route_short_name', 'en', r[2], r[0], ''] for r in ROUTES]
write('translations.txt', ['table_name', 'field_name', 'language', 'translation', 'record_id', 'field_value'], tr)
# Sendai is the one station of both lines: the Tozai platforms lie far deeper (B4), about five minutes' walk
write('transfers.txt', ['from_stop_id', 'to_stop_id', 'transfer_type', 'min_transfer_time'], [['仙台', '仙台', 2, 300]])
write('trips.txt', ['route_id', 'service_id', 'trip_id', 'trip_headsign'],
      [[r, s, f'{s}-{i}', sign] for i, (s, r, sign, _) in enumerate(trips)])
write('stop_times.txt', ['trip_id', 'arrival_time', 'departure_time', 'stop_id', 'stop_sequence'],
      [[f'{s}-{i}', hms(t), hms(t), st, k + 1] for i, (s, _, _, calls) in enumerate(trips) for k, (st, t) in enumerate(calls)])
print('sendai trips', len(trips), {k: sum(1 for t in trips if t[0] == k) for k in SERVICE.values()}, sorted(v[0] for v in newest.values())[-1])
