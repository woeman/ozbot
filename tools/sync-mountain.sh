#!/usr/bin/env bash
# Refresh the hub's copy of Mountainside from a checkout of woeman/Mountainside (default: ../mountainside).
#   tools/sync-mountain.sh [folder]          vendor/ms-linked.js (the company's rules, which the hub runs every month)
#                                            and vendor/ms-geo.js (Jindabyne's terrain, 6.7 MB; rewritten only if it changed)
#   tools/sync-mountain.sh [folder] --page   also mountain/: the playable game as one 22 MB file, for a hub opened from disk
#   tools/sync-mountain.sh [folder] --web    also mountain/: the playable game as a page plus data files, for a hub served
#                                            from a web address (the playable link cannot hold one file that big)
# Without mountain/ the hub opens the game from its public page, if Mountainside has one.
# mountain/ is not committed; the playable zip includes it.
set -euo pipefail
SRC="$(cd "${1:-$(dirname "$0")/../../mountainside}" && pwd)/v2"
cd "$(dirname "$0")/.."
HUB="$PWD"
( cd "$SRC" && [ -d node_modules ] || npm install --no-audit --no-fund --ignore-scripts )
( cd "$SRC" && node tools/build-linked.mjs )
cp "$SRC/dist/ms-linked.js" vendor/ms-linked.js
cmp -s "$SRC/dist/ms-geo.js" vendor/ms-geo.js || cp "$SRC/dist/ms-geo.js" vendor/ms-geo.js
if [ "${2:-}" = "--page" ]; then
  rm -rf mountain && mkdir -p mountain
  ( cd "$SRC" && node tools/build.mjs )
  cp "$SRC/dist/index.html" mountain/index.html
  echo 'window.OZ_MOUNTAIN_URL = "mountain/index.html";' > mountain/present.js
  echo "Mountainside copied to mountain/ (single file)."
elif [ "${2:-}" = "--web" ]; then
  rm -rf mountain
  ( cd "$SRC" && node tools/build-web.mjs --out "$HUB/mountain" )
  echo 'window.OZ_MOUNTAIN_URL = "mountain/index.html";' > mountain/present.js
  echo "Mountainside copied to mountain/ (web build, $(find mountain -type f | wc -l) files)."
fi
echo "Mountainside synced from $SRC. Now: npm run build && npm test"
