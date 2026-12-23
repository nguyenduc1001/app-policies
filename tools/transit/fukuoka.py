# Fukuoka City Subway as GTFS, made from the timetables the Fukuoka City Transportation Bureau publishes
# (Excel, every train at every station; CC BY, listed on the city's open data portal BODIK).
#   python fukuoka.py <out dir>        (needs: pip install xlrd openpyxl)
# Station places and English names: fukuoka-stations.json, from OpenStreetMap (ODbL).
import datetime
import json
import os
import sys
import urllib.request

import openpyxl
import xlrd

BASE = 'https://subway.city.fukuoka.lg.jp/subway/about/data/'
FILES = {'kuko': 'kukohakozaki_timetable.xls', 'nanakuma': 'nanakuma_timetable.xlsx'}
HOLIDAYS = 'https://holidays-jp.github.io/api/v1/date.json'
UA = {'User-Agent': 'Mozilla/5.0 (compatible; timetable-fetch)'}
here = os.path.dirname(os.path.abspath(__file__))
out = sys.argv[1]
os.makedirs(out, exist_ok=True)


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120) as r:
        return r.read()


STATIONS = json.load(open(os.path.join(here, 'fukuoka-stations.json'), encoding='utf-8'))
HAKOZAKI = {'貝塚', '箱崎九大前', '箱崎宮前', '馬出九大病院前', '千代県庁口', '呉服町'}
# Where the through trains of the JR Chikuhi Line come from or go to
OTHER = {'筑前前原': 'Chikuzen-Maebaru', '西唐津': 'Nishi-Karatsu', '唐津': 'Karatsu', '筑前深江': 'Chikuzen-Fukae'}
ROUTES = [
    ('kuko', '空港線', 'Airport Line', 'K', 'F37021'),
    ('hakozaki', '箱崎線', 'Hakozaki Line', 'H', '1E6FB8'),
    ('kh', '箱崎線・空港線', 'Hakozaki & Airport Line', 'H', '1E6FB8'),
    ('nanakuma', '七隈線', 'Nanakuma Line', 'N', '00A497'),
]
SERVICE = {'平日': 'weekday', '土曜': 'saturday', '休日': 'holiday'}


def name_of(raw):
    return str(raw or '').replace('(福岡県)', '').replace('（福岡県）', '').strip()


def seconds(v):
    """A cell's time, or None: a day fraction (xls), a time or a span (xlsx)"""
    if v in ('', None):
        return None
    if isinstance(v, (int, float)):
        return round(v * 86400)
    if isinstance(v, datetime.timedelta):
        return round(v.total_seconds())
    if isinstance(v, datetime.time):
        return v.hour * 3600 + v.minute * 60 + v.second
    if isinstance(v, datetime.datetime):
        return v.hour * 3600 + v.minute * 60 + v.second
    return None


def sheets():
    """(file, sheet name, rows) for each sheet of both files"""
    for key, file in FILES.items():
        data = get(BASE + file)
        if file.endswith('.xls'):
            book = xlrd.open_workbook(file_contents=data)
            for s in book.sheets():
                yield key, s.name, [s.row_values(r) for r in range(s.nrows)]
        else:
            path = os.path.join(out, '_' + file)
            open(path, 'wb').write(data)
            book = openpyxl.load_workbook(path, read_only=True, data_only=True)
            for s in book.worksheets:
                yield key, s.title, [list(r) for r in s.iter_rows(values_only=True)]
            book.close()
            os.remove(path)


trips = []
for key, title, rows in sheets():
    service = next((v for k, v in SERVICE.items() if k in title), None)
    if not service:
        continue
    # A sheet holds two blocks of trains, each under its own 始発 / 行先 / 乗り入れ rows
    heads = [i for i, r in enumerate(rows) if r and str(r[0]).strip() == '始発']
    for b, h in enumerate(heads):
        end = heads[b + 1] if b + 1 < len(heads) else len(rows)
        body = [r for r in rows[h + 3:end] if r and name_of(r[0]) in STATIONS]
        width = max(len(r) for r in rows[h:end])
        for c in range(2, width):
            sign = name_of(rows[h + 1][c] if c < len(rows[h + 1]) else '')
            calls = []
            last = -1
            for r in body:
                t = seconds(r[c] if c < len(r) else None)
                if t is None:
                    continue
                # After midnight: the same service day
                while t < last - 6 * 3600 or (not calls and t < 3 * 3600):
                    t += 86400
                last = t
                st = name_of(r[0])
                if calls and calls[-1][0] == st:
                    calls[-1][2] = max(calls[-1][2], t)
                else:
                    calls.append([st, t, t])
            if len(calls) < 2 or not sign:
                continue
            names = {x[0] for x in calls}
            if key == 'nanakuma':
                route = 'nanakuma'
            elif names & HAKOZAKI:
                route = 'hakozaki' if names <= HAKOZAKI | {'中洲川端'} else 'kh'
            else:
                route = 'kuko'
            trips.append((service, route, sign, calls))

if len(trips) < 500:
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
      [['fukuoka', '福岡市交通局', 'https://subway.city.fukuoka.lg.jp/', 'Asia/Tokyo', 'ja']])
write('routes.txt', ['route_id', 'agency_id', 'route_short_name', 'route_long_name', 'route_type', 'route_color'],
      [[r[0], 'fukuoka', r[1], '', 1, r[4]] for r in ROUTES])
write('calendar.txt', ['service_id', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'start_date', 'end_date'],
      [['weekday', 1, 1, 1, 1, 1, 0, 0, d(start), d(stop)], ['saturday', 0, 0, 0, 0, 0, 1, 0, d(start), d(stop)], ['holiday', 0, 0, 0, 0, 0, 0, 1, d(start), d(stop)]])
# National holidays run the holiday timetable; without the list, only Sundays do
extra = []
try:
    for day in json.loads(get(HOLIDAYS)):
        x = datetime.date.fromisoformat(day)
        if start <= x <= stop and x.weekday() != 6:
            extra += [['saturday' if x.weekday() == 5 else 'weekday', d(x), 2], ['holiday', d(x), 1]]
except Exception as e:
    print('no holidays:', e)
write('calendar_dates.txt', ['service_id', 'date', 'exception_type'], extra)
write('stops.txt', ['stop_id', 'stop_name', 'stop_lat', 'stop_lon'],
      [[n, n, v[1], v[2]] for n, v in STATIONS.items()])
tr = [['stops', 'stop_name', 'en', v[0], n, ''] for n, v in STATIONS.items()]
signs = {t[2] for t in trips}
tr += [['trips', 'trip_headsign', 'en', STATIONS.get(s, [OTHER.get(s, '')])[0], '', s] for s in sorted(signs) if STATIONS.get(s, [OTHER.get(s)])[0]]
tr += [['routes', 'route_short_name', 'en', r[2], r[0], ''] for r in ROUTES]
write('translations.txt', ['table_name', 'field_name', 'language', 'translation', 'record_id', 'field_value'], tr)
write('trips.txt', ['route_id', 'service_id', 'trip_id', 'trip_headsign'],
      [[r, s, f'{s}-{i}', sign] for i, (s, r, sign, _) in enumerate(trips)])
write('stop_times.txt', ['trip_id', 'arrival_time', 'departure_time', 'stop_id', 'stop_sequence'],
      [[f'{s}-{i}', hms(a), hms(b), st, k + 1] for i, (s, _, _, calls) in enumerate(trips) for k, (st, a, b) in enumerate(calls)])
print('fukuoka trips', len(trips), {k: sum(1 for t in trips if t[0] == k) for k in SERVICE.values()})
