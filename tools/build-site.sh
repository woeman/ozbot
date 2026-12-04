#!/usr/bin/env bash
# Builds the whole game as one website in _site/: the hub, plus the three playable businesses beside it
# (farm/, mountain/, station/), each built fresh from its own repository. GitHub Pages serves this folder
# (see .github/workflows/pages.yml), so one link opens everything and every frame is on the same site.
#   tools/build-site.sh [kurrajong-downs folder] [Mountainside folder] [nt-station folder]
# Defaults are ../kurrajong-downs, ../Mountainside and ../nt-station. Each needs `npm install` (done here if missing).
# Only the playable pages are built from those repositories. The rules the hub runs each month stay the
# committed copies in vendor/, so the live game is exactly what main was tested with.
set -euo pipefail
cd "$(dirname "$0")/.."
HUB="$PWD"
KD="$(cd "${1:-../kurrajong-downs}" && pwd)"
MS="$(cd "${2:-../Mountainside}" && pwd)/v2"
NT="$(cd "${3:-../nt-station}" && pwd)"
OUT="$HUB/_site"

[ -f dist/hub.js ] || npm run build
rm -rf "$OUT" && mkdir -p "$OUT"
# The hub itself: the page and what it loads. Tests, tools and node_modules stay out.
cp index.html "$OUT/"
cp -r dist map vendor hub "$OUT/"
touch "$OUT/.nojekyll"

for d in "$KD" "$MS" "$NT"; do ( cd "$d" && { [ -d node_modules ] || npm install --no-audit --no-fund; } ); done

( cd "$KD" && node tools/build-web.mjs --out "$OUT/farm" )
echo 'window.OZ_FARM_URL = "farm/index.html";' > "$OUT/farm/present.js"

( cd "$MS" && node tools/build-web.mjs --out "$OUT/mountain" )
echo 'window.OZ_MOUNTAIN_URL = "mountain/index.html";' > "$OUT/mountain/present.js"

( cd "$NT" && node tools/build-web.mjs --out "$OUT/station" )
echo 'window.OZ_STATION_URL = "station/index.html";' > "$OUT/station/present.js"

echo "Site built in _site/: $(find "$OUT" -type f | wc -l) files, $(du -sh "$OUT" | cut -f1)."
