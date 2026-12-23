# Shared by kyoto.py and kobe.py: a Japanese city subway's published timetables (one train at a time,
# its time at every station) written out as GTFS.
import datetime
import json
import os
import urllib.request

HOLIDAYS = 'https://holidays-jp.github.io/api/v1/date.json'
UA = {'User-Agent': 'Mozilla/5.0 (compatible; timetable-fetch)'}


def get(url, data=None):
    head = dict(UA, **({'Content-Type': 'application/x-www-form-urlencoded'} if data else {}))
    with urllib.request.urlopen(urllib.request.Request(url, data=data, headers=head), timeout=120) as r:
        return r.read()


def calls_of(cells):
    """[(station, 'h:mm')] in running order → [(station, seconds)]; times past midnight stay on the same day"""
    out, last = [], -1
    for name, cell in cells:
        h, m = cell.strip().split(':')
        t = (int(h) + (24 if int(h) < 3 else 0)) * 3600 + int(m) * 60
        while t < last:
            t += 86400
        last = t
        out.append((name, t))
    return out


def write_gtfs(out, agency, routes, stations, other, trips, changes=()):
    """agency: (id, name, url); routes: [(id, name, English name, colour)];
    stations: {name: [English name, lat, lon]}; other: {sign beyond the line: English name};
    trips: [(service 'weekday' | 'holiday', route id, sign, [(station, seconds)])];
    changes: [(station, seconds to change lines there)]"""
    os.makedirs(out, exist_ok=True)

    def write(name, head, lines):
        with open(os.path.join(out, name), 'w', encoding='utf-8', newline='') as f:
            f.write(','.join(head) + '\n')
            for l in lines:
                f.write(','.join(str(x) for x in l) + '\n')

    def hms(s):
        return f'{s // 3600:02d}:{s % 3600 // 60:02d}:{s % 60:02d}'

    today = datetime.date.today()
    start, stop = today - datetime.timedelta(days=7), today + datetime.timedelta(days=400)
    d = lambda x: x.strftime('%Y%m%d')
    write('agency.txt', ['agency_id', 'agency_name', 'agency_url', 'agency_timezone', 'agency_lang'],
          [[agency[0], agency[1], agency[2], 'Asia/Tokyo', 'ja']])
    write('routes.txt', ['route_id', 'agency_id', 'route_short_name', 'route_long_name', 'route_type', 'route_color'],
          [[r[0], agency[0], r[1], '', 1, r[3]] for r in routes])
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
          [[n, n, v[1], v[2]] for n, v in stations.items()])
    english = {**other, **{n: v[0] for n, v in stations.items()}}
    tr = [['stops', 'stop_name', 'en', v[0], n, ''] for n, v in stations.items()]
    tr += [['trips', 'trip_headsign', 'en', english[s], '', s] for s in sorted({t[2] for t in trips})]
    tr += [['routes', 'route_short_name', 'en', r[2], r[0], ''] for r in routes]
    write('translations.txt', ['table_name', 'field_name', 'language', 'translation', 'record_id', 'field_value'], tr)
    write('transfers.txt', ['from_stop_id', 'to_stop_id', 'transfer_type', 'min_transfer_time'],
          [[s, s, 2, t] for s, t in changes])
    write('trips.txt', ['route_id', 'service_id', 'trip_id', 'trip_headsign'],
          [[r, s, f'{s}-{i}', sign] for i, (s, r, sign, _) in enumerate(trips)])
    write('stop_times.txt', ['trip_id', 'arrival_time', 'departure_time', 'stop_id', 'stop_sequence'],
          [[f'{s}-{i}', hms(t), hms(t), st, k + 1] for i, (s, _, _, calls) in enumerate(trips) for k, (st, t) in enumerate(calls)])
