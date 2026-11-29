#!/usr/bin/env bash
# Re-download the public source data and rebuild data/ozdata.js
set -euo pipefail
OUT="${1:-./_sources}"
mkdir -p "$OUT/tiles"
curl -sL -o "$OUT/adm1.geojson" https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson
python3 -c "
import json,sys
d=json.load(open('$OUT/adm1.geojson'))
json.dump({'type':'FeatureCollection','features':[f for f in d['features'] if f['properties'].get('adm0_a3')=='AUS']},open('$OUT/aus.geojson','w'))"
for x in 25 26 27 28 29; do for y in 16 17 18 19 20; do
  curl -s -o "$OUT/tiles/t_${x}_${y}.png" "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/5/$x/$y.png"
done; done
# needs: pip install numpy pillow scipy ; OZ_REF points at the project's reference-data/geo folder
python3 tools/build_data.py "$OUT" data/ozdata.js
