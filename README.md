# App policies

Public pages for Nearly-Đ, Renewly-Đ, Medication Notebook PHR and HomeTaste Japan, served by GitHub Pages:

- `nearly/privacy/`, `nearly/terms/`, `nearly/live.html` (the page behind Nearly-Đ location links)
- `renewly/privacy/`, `renewly/terms/`
- `phr/privacy/`, `phr/terms/`
- `hometaste/privacy/`, `hometaste/delete-data/`

The apps' code lives in their own private repositories; `renewly/privacy/` is copied from `renewly-d/store/privacy-policy.html`, `phr/privacy/` from `phr-medicine-notebook/public/privacy/`, and `nearly/live.html` from `nearly-d/web/live.html`. Change them there and copy them here.

## transit

`transit/kanto-1.bin` is the timetable Nearly-Đ's route finder reads, rebuilt every Monday by `.github/workflows/transit.yml` (`tools/transit/update.sh`). Sources: Kantō rail from [Mini Tokyo 3D](https://github.com/nagix/mini-tokyo-3d) (MIT, © Akihiko Kusanagi) as GTFS by [Mikołaj Kuranowski](https://github.com/MKuranowski/TokyoGTFS); Toei Bus from the [Public Transportation Open Data Center](https://www.odpt.org/) (CC BY 4.0); station exits © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors (ODbL).

The other areas (`transit/<id>-1.bin`) are packed from the operators' GTFS files listed, with their licenses, in `tools/transit/regions.json`, and renewed every week by `tools/transit/regions.mjs`. Fukuoka has no GTFS: `tools/transit/fukuoka.py` makes it from the Fukuoka City Transportation Bureau's timetables (Excel, CC BY, on the city's open data portal [BODIK](https://data.bodik.jp/)), with station places from OpenStreetMap (`tools/transit/fukuoka-stations.json`). Nagoya likewise: `tools/transit/nagoya.py` joins the Transportation Bureau City of Nagoya's station timetables (Excel, CC BY 4.0, on BODIK) into trains, with station places from OpenStreetMap (`tools/transit/nagoya-stations.json`). Sendai: `tools/transit/sendai.py` reads the Transportation Bureau, City of Sendai's timetables (CSV, CC BY 4.0, on the [city's open data page](https://www.city.sendai.jp/joho-kikaku/shise/security/kokai/opendata_example.html)), with station places from OpenStreetMap (`tools/transit/sendai-stations.json`). Toyama, Kumamoto and Kochi (trams and local railways) come straight from the operators' GTFS-JP files on the [GTFS data repository](https://gtfs-data.jp/) (CC0 1.0, CC BY 2.1 JP, CC BY 4.0); where a Japanese feed has no English names, `pack.mjs` writes them in Hepburn romaji from the feed's readings (ja-Hrkt). `transit/index.json` is the list the app reads.
