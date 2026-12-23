# Kobe Municipal Subway as GTFS, made from the timetables the Kobe Municipal Transportation Bureau publishes
# (CSV, one train a column with its time at every station; CC BY 2.1 JP, on the bureau's open data page).
#   python kobe.py <out dir>
# Station places and English names: kobe-stations.json, from OpenStreetMap (ODbL).
import csv
import io
import json
import os
import re
import sys
import urllib.parse

from jpcity import calls_of, get, write_gtfs

PAGE = 'https://kotsu.city.kobe.lg.jp/company/overview/open-data/subway-opendata/'
here = os.path.dirname(os.path.abspath(__file__))
STATIONS = json.load(open(os.path.join(here, 'kobe-stations.json'), encoding='utf-8'))
# The Hokushin Line (Shin-Kobe – Tanigami) is run as one with the Seishin-Yamate Line, in the same timetables
ROUTES = [
    ('seishin', '西神・山手線', 'Seishin-Yamate Line', '00AE8E'),
    ('kaigan', '海岸線', 'Kaigan Line', '267DCE'),
]
# File names: open_<line>_<w weekday | h Saturday, Sunday and holidays>_<east | west>_r<the timetable's date, in Reiwa years>.csv
FILE = re.compile(r'href="([^"]*/open_(seishin|kaigan)_([wh])_(east|west)_r(\d{6})\.csv)"')
SERVICE = {'w': 'weekday', 'h': 'holiday'}

newest = {}
for m in FILE.finditer(get(PAGE).decode('utf-8', 'replace')):
    key = m.group(2, 3, 4)
    if key not in newest or m.group(5) > newest[key][0]:
        newest[key] = (m.group(5), urllib.parse.urljoin(PAGE, m.group(1)))
if len(newest) != 8:
    raise SystemExit(f'found {len(newest)} timetable files, not 8: the page has changed')

trips = []
for (line, day, _), (_, url) in sorted(newest.items()):
    rows = list(csv.reader(io.StringIO(get(url).decode('cp932'))))
    if rows[0][0].strip() != '始発駅' or rows[1][0].strip() != '行先駅':
        raise SystemExit(f'{url}: unexpected layout')
    names = [r[0].strip() for r in rows[2:]]
    if any(n not in STATIONS for n in names):
        raise SystemExit(f'{url}: unknown stations {[n for n in names if n not in STATIONS]}')
    for j in range(1, max(len(r) for r in rows)):
        cell = lambda r: r[j].strip() if j < len(r) else ''
        cells = [(n, cell(r)) for n, r in zip(names, rows[2:]) if re.fullmatch(r'\d{1,2}:\d\d', cell(r))]
        if len(cells) >= 2:
            trips.append((SERVICE[day], line, cell(rows[1]), calls_of(cells)))

if len(trips) < 800:
    raise SystemExit(f'only {len(trips)} trips: the files have changed')
unnamed = {t[2] for t in trips} - set(STATIONS)
if unnamed:
    raise SystemExit(f'signs without a station: {unnamed}')

write_gtfs(sys.argv[1], ('kobe', '神戸市交通局', 'https://kotsu.city.kobe.lg.jp/'), ROUTES, STATIONS, {}, trips,
           # Shin-Nagata, the one station of both lines: its Kaigan Line platforms are a walk away
           [('新長田', 300)])
print('kobe trips', len(trips), {k: sum(1 for t in trips if t[0] == k) for k in SERVICE.values()}, sorted(v[0] for v in newest.values()))
