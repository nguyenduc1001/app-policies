#!/bin/bash
# Fetches the sources and rebuilds the timetables in transit/: run every week by .github/workflows/transit.yml
set -euo pipefail
cd "$(dirname "$0")/../.."
kanto() {
  set -e
  W=$(mktemp -d)
  curl -fsSL --retry 3 -o "$W/rail.zip" https://mkuran.pl/gtfs/tokyo/rail.zip
  curl -fsSL --retry 3 -o "$W/bus.zip" https://api-public.odpt.org/api/v4/files/Toei/data/ToeiBus-GTFS.zip
  mkdir "$W/rail" "$W/bus"
  unzip -qo "$W/rail.zip" -d "$W/rail"
  unzip -qo "$W/bus.zip" -d "$W/bus"
  # Station exits change slowly; without them the rest still works
  curl -fsS -m 180 --data-urlencode 'data=[out:json][timeout:150];node["railway"="subway_entrance"]["ref"](35.2,138.9,36.4,140.6);out;' https://overpass-api.de/api/interpreter -o "$W/exits.json" || rm -f "$W/exits.json"
  [ -s "$W/exits.json" ] || cp tools/transit/exits.json "$W/exits.json"
  node --max-old-space-size=5000 tools/transit/pack.mjs "$W/rail" "$W/bus" "$W/kanto.bin" "$W/exits.json"
  # A source that came back half empty must not replace a good timetable
  [ "$(stat -c %s "$W/kanto.bin")" -gt 600000 ]
  cp "$W/kanto.bin" transit/kanto-1.bin
}
# In a shell of its own, so that a source that is down does not keep the other regions from being renewed
(kanto) & wait $! || echo "::warning::kanto: not renewed"
# Areas named on the command line are renewed now, whatever their age
node tools/transit/regions.mjs "$@"
