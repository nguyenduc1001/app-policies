# Kyoto Municipal Subway as GTFS, made from the timetables the Kyoto City Transportation Bureau publishes
# (CSV, one train a row with its time at every station; CC BY 4.0, on the city's open data portal).
#   python kyoto.py <out dir>
# Station places and English names: kyoto-stations.json, from OpenStreetMap (ODbL).
import csv
import html
import io
import json
import os
import re
import sys
import urllib.parse

from jpcity import calls_of, get, write_gtfs

PORTAL = 'https://data.city.kyoto.lg.jp'
here = os.path.dirname(os.path.abspath(__file__))
STATIONS = json.load(open(os.path.join(here, 'kyoto-stations.json'), encoding='utf-8'))
ROUTES = [
    ('karasuma', '烏丸線', 'Karasuma Line', '3CB371'),
    ('tozai', '東西線', 'Tozai Line', 'FF4500'),
]
LINE = {'烏丸線': 'karasuma', '東西線': 'tozai'}
# Through trains run on, Karasuma onto Kintetsu and Tozai onto Keihan: the timetables show a few of those stations,
# left out here (most of their trains are not in them); the signs keep them
OTHER = {'近鉄奈良': 'Kintetsu-Nara', '新田辺': 'Shin-Tanabe', 'びわ湖浜大津': 'Biwako-hamaotsu', '四宮': 'Shinomiya'}

# Every timetable on the portal, newest first; each of the 8 files (line, days, direction) from the newest that has it
found = get(PORTAL + '/search.php?' + urllib.parse.urlencode({'searchMethod': 1, 'keyword': '京都市営地下鉄時刻表'})).decode('utf-8', 'replace')
sets = sorted({i for i, t in re.findall(r"dataset/(\d{5})/?['\"][^>]*>(.*?)</a>", found, re.S) if '京都市営地下鉄時刻表' in t}, reverse=True)
files = {}  # (line, 'weekday' | 'holiday', '上り' | '下り') → (dataset, resource id, file name)
for dataset in sets:
    page = get(f'{PORTAL}/dataset/{dataset}/').decode('utf-8', 'replace')
    for rid, name, file in re.findall(r"href='../../resource/\?id=(\d+)'[^>]*>(.*?)</a>.*?name='upload_file' type='hidden' value='([^']*)'", page, re.S):
        name = html.unescape(name)
        line = next((v for k, v in LINE.items() if k in name), None)
        days = 'holiday' if '土曜' in name or '休日' in name else 'weekday' if '平日' in name else None
        way = '上り' if '上り' in name else '下り' if '下り' in name else None
        if line and days and way:
            files.setdefault((line, days, way), (dataset, rid, file))
    if len(files) == 8:
        break
if len(files) != 8:
    raise SystemExit(f'found {len(files)} timetable files, not 8: the portal has changed')

trips = []
for (line, days, _), (_, rid, file) in sorted(files.items()):
    body = get(f'{PORTAL}/resource/?id={rid}', urllib.parse.urlencode({'upload_file': file, 'upload_url': '', 'download': 'このデータをダウンロード'}).encode())
    rows = list(csv.reader(io.StringIO(body.decode('utf-8-sig'))))
    at = next(i for i, r in enumerate(rows) if r and r[0].startswith('行先'))
    head = [x.strip() for x in rows[at]]
    unknown = [n for n in head[2:] if n not in STATIONS and n not in OTHER]
    if head[1] != '始発' or unknown:
        raise SystemExit(f'{file}: unexpected header {head}')
    for r in rows[at + 1:]:
        if not r or not r[0].strip():
            continue
        cells = [(n, c) for n, c in zip(head[2:], r[2:]) if n in STATIONS and re.fullmatch(r'\d{1,2}:\d\d', c.strip())]
        if len(cells) >= 2:
            trips.append((days, line, r[0].strip(), calls_of(cells)))

if len(trips) < 1000:
    raise SystemExit(f'only {len(trips)} trips: the files have changed')
unnamed = {t[2] for t in trips} - set(STATIONS) - set(OTHER)
if unnamed:
    raise SystemExit(f'signs without an English name: {unnamed}')

write_gtfs(sys.argv[1], ('kyoto', '京都市交通局', 'https://www.city.kyoto.lg.jp/kotsu/'), ROUTES, STATIONS, OTHER, trips,
           # Karasuma Oike, the one station of both lines: the Tozai platforms lie a floor below
           [('烏丸御池', 180)])
print('kyoto trips', len(trips), {k: sum(1 for t in trips if t[0] == k) for k in ('weekday', 'holiday')}, sorted({v[0] for v in files.values()}))
