#!/usr/bin/env bash
# Refresh the hub's copy of Bullwaddy Station from a checkout of woeman/nt-station (default: ../nt-station).
#   tools/sync-station.sh [folder]          vendor/station-linked.mjs: the station's rules, which the hub runs every month
#   tools/sync-station.sh [folder] --page   also station/: the playable station as one file, for a hub opened from disk
#   tools/sync-station.sh [folder] --web    also station/: the playable station as a small page plus art files, for a hub
#                                           served from a web address (the playable link cannot frame other sites)
# Without station/ the hub opens the station from its public page, https://woeman.github.io/nt-station/.
# station/ is not committed; the playable zip includes it.
set -euo pipefail
SRC="$(cd "${1:-$(dirname "$0")/../../nt-station}" && pwd)"
cd "$(dirname "$0")/.."
( cd "$SRC" && [ -d node_modules ] || npm install --no-audit --no-fund )
( cd "$SRC" && node tools/build-linked.mjs --out "$PWD/dist/station-linked.mjs" )
cp "$SRC/dist/station-linked.mjs" vendor/station-linked.mjs
if [ "${2:-}" = "--page" ]; then
  mkdir -p station
  ( cd "$SRC" && node tools/build-standalone.mjs )
  cp "$SRC/dist/Bullwaddy Station.html" station/index.html
  echo 'window.OZ_STATION_URL = "station/index.html";' > station/present.js
  echo "Station page copied to station/ (single file)."
elif [ "${2:-}" = "--web" ]; then
  ( cd "$SRC" && node tools/build-web.mjs --out "$PWD/_station_web" )
  mkdir -p station && cp -R "$SRC/_station_web/." station/
  echo 'window.OZ_STATION_URL = "station/index.html";' > station/present.js
  echo "Station page copied to station/ (web build, $(find station -type f | wc -l) files)."
fi
echo "Station synced from $SRC. Now: npm run build && npm test"
