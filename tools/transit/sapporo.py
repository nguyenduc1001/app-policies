# Sapporo City Subway as GTFS, made from the station timetables the Sapporo City Transportation Bureau publishes
# (a page a station, its departures each way; CC BY 4.0, in the city's open data catalogue as 時刻表（地下鉄・市電）).
# The departures of next stations are joined into trains, as in nagoya.py.
#   python sapporo.py <out dir>
# Station places and English names: sapporo-stations.json, from OpenStreetMap (ODbL).
import html
import json
import os
import re
import statistics
import sys
import time
import urllib.parse

from jpcity import get, write_gtfs

INDEX = 'https://www.city.sapporo.jp/st/s110/113189.html'
here = os.path.dirname(os.path.abspath(__file__))
STATIONS = json.load(open(os.path.join(here, 'sapporo-stations.json'), encoding='utf-8'))
ROUTES = [
    ('N', '南北線', 'Namboku Line', '008800'),
    ('T', '東西線', 'Tozai Line', 'FF8C00'),
    ('H', '東豊線', 'Toho Line', '009FE8'),
]
LINE = {'南北線': 'N', '東西線': 'T', '東豊線': 'H'}
DAYS = {'平日': 'weekday', '土曜日・日曜日・祝日': 'holiday'}


def text(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()


# ---- every station's page: its departures each way ----
index = get(INDEX).decode('utf-8', 'replace')
pages = list(dict.fromkeys(re.findall(r'href="(/st/s110/9\d{4}\.html)"', index)))
if len(pages) < 49:
    raise SystemExit(f'found {len(pages)} station pages, not 49: the index has changed')
order = {}  # line → [station, in code order]
deps = {}  # (line, toward, service) → {station: [(minute, sign)]}
for p in pages:
    page = get(urllib.parse.urljoin(INDEX, p)).decode('utf-8', 'replace')
    time.sleep(0.2)
    head = re.search(r'<h1>\s*(南北線|東西線|東豊線)(.+?)駅時刻表（([NTH])(\d\d)）\s*</h1>', page)
    if not head or head.group(2) not in STATIONS:
        raise SystemExit(f'{p}: unexpected page')
    line, station, number = LINE[head.group(1)], head.group(2), int(head.group(4))
    order.setdefault(line, {})[number] = station
    body = page[head.end():page.find('このページについてのお問い合わせ')]
    notes = {m: d.removesuffix('行き').strip() for m, d in re.findall(r'(※\d+)\s*([^<\s]+行き)', html.unescape(body))}
    toward = service = None
    for tag, inner in re.findall(r'<(h2|h3|tr)\b[^>]*>(.*?)</\1>', body, re.S):
        if tag == 'h2':
            toward = text(inner).removesuffix('方面')
        elif tag == 'h3':
            service = DAYS.get(text(inner))
        else:
            hour = re.search(r'(\d+)時', inner)
            cells = re.findall(r'<td\b[^>]*>(.*?)</td>', inner, re.S)
            if not hour or not cells or not toward or not service:
                continue
            h = int(hour.group(1))
            for tok in text(cells[0]).split():
                m = re.fullmatch(r'(\d\d)(※\d+)?', tok)
                if not m:
                    raise SystemExit(f'{p}: unexpected time {tok}')
                sign = notes.get(m.group(2), '') if m.group(2) else ''
                if m.group(2) and not sign:
                    raise SystemExit(f'{p}: mark {m.group(2)} without a note')
                deps.setdefault((line, toward, service), {}).setdefault(station, []).append(((h + 24 if h < 4 else h) * 60 + int(m.group(1)), sign))
order = {line: [by[k] for k in sorted(by)] for line, by in order.items()}

# ---- joining departures into trains ----
trips = []
gaps = {}  # (from, to) → minutes seen
chains = []
for (line, toward, service), by in deps.items():
    stations = order[line] if toward == order[line][-1] else order[line][::-1]
    if toward != stations[-1]:
        raise SystemExit(f'{line}: unknown direction {toward}')
    nodes = {(s, i): v for s, times in by.items() for i, v in enumerate(sorted(times))}
    succ, ends = {}, {}
    for k, s in enumerate(stations[:-1]):
        nxt = stations[k + 1]
        free = sorted((t, sign, i) for (c, i), (t, sign) in nodes.items() if c == nxt)
        used = set()
        for i, (t, sign) in sorted(((i, v) for (c, i), v in nodes.items() if c == s), key=lambda x: x[1]):
            if sign == nxt:
                ends[(s, i)] = nxt
                continue
            for t2, s2, j in free:
                if j in used or s2 != sign or t2 < t + 1:
                    continue
                if t2 > t + 6:
                    break
                used.add(j)
                succ[(s, i)] = (nxt, j)
                gaps.setdefault((s, nxt), []).append(t2 - t)
                break
            else:
                ends[(s, i)] = nxt
    has_pred = set(succ.values())
    for start in sorted(n for n in nodes if n not in has_pred):
        chain = [start]
        while chain[-1] in succ:
            chain.append(succ[chain[-1]])
        chains.append((service, line, nodes[start][1] or toward, [(c, nodes[(c, i)][0]) for c, i in chain], ends.get(chain[-1])))

typical = round(statistics.median([x for v in gaps.values() for x in v]))
for service, line, sign, calls, end in chains:
    if end:
        # Into the last station: the time of the same hop the other way, where no train leaves to be joined
        gap = gaps.get((calls[-1][0], end)) or gaps.get((end, calls[-1][0])) or [typical]
        calls.append((end, calls[-1][1] + round(statistics.median(gap))))
    if len(calls) >= 2:
        trips.append((service, line, sign, [(s, t * 60) for s, t in calls]))

if len(trips) < 1500:
    raise SystemExit(f'only {len(trips)} trips: the pages have changed')
short = [t for t in trips if len(t[3]) < 4]
if len(short) > len(trips) // 50:
    raise SystemExit(f'{len(short)} trips of under four stations: the joining has failed')

write_gtfs(sys.argv[1], ('sapporo', '札幌市交通局', 'https://www.city.sapporo.jp/st/'), ROUTES, STATIONS, {}, trips,
           # Odori and Sapporo, stations of two or three lines: a few minutes' walk between their platforms
           [('大通', 300), ('さっぽろ', 300)])
print('sapporo trips', len(trips), {k: sum(1 for t in trips if t[0] == k) for k in DAYS.values()}, 'short', len(short))
