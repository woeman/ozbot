#!/usr/bin/env bash
# Refresh the hub's copy of Kurrajong Downs from a checkout of woeman/kurrajong-downs (default: ../kurrajong-downs).
#   tools/sync-farm.sh [folder]          vendor/kd-linked.mjs: the farm's rules, which the hub runs every month
#   tools/sync-farm.sh [folder] --page   also farm/: the playable farm as one file, for a hub opened from disk
#   tools/sync-farm.sh [folder] --web    also farm/: the playable farm as a small page plus art files, for a hub
#                                        served from a web address (the playable link cannot frame other sites)
# Without farm/ the hub opens the farm from its public page, https://woeman.github.io/kurrajong-downs/.
# farm/ is not committed (the page carries about 30 MB of art); the playable zip includes it.
set -euo pipefail
SRC="$(cd "${1:-$(dirname "$0")/../../kurrajong-downs}" && pwd)"
cd "$(dirname "$0")/.."
( cd "$SRC" && [ -d node_modules ] || npm install --no-audit --no-fund )
( cd "$SRC" && node tools/build-linked.mjs --out "$PWD/dist/kd-linked.mjs" )
cp "$SRC/dist/kd-linked.mjs" vendor/kd-linked.mjs
if [ "${2:-}" = "--page" ]; then
  # One 30 MB file that runs from disk: for a downloaded hub opened by double-click.
  rm -rf farm && mkdir -p farm
  ( cd "$SRC" && node tools/build-standalone.mjs )
  cp "$SRC/dist/Kurrajong Downs.html" farm/index.html
  ( cd "$SRC" && git checkout -- "dist/Kurrajong Downs.html" 2>/dev/null || true ) # leave the farm repo's committed copy alone
  echo 'window.OZ_FARM_URL = "farm/index.html";' > farm/present.js
  echo "Farm page copied to farm/ (single file)."
elif [ "${2:-}" = "--web" ]; then
  # A small page with art as separate files: for a hub served from a web address, such as the playable link.
  rm -rf farm
  ( cd "$SRC" && node tools/build-web.mjs --out "$PWD/_farm_web" )
  mv "$SRC/_farm_web" farm
  echo 'window.OZ_FARM_URL = "farm/index.html";' > farm/present.js
  echo "Farm page copied to farm/ (web build, $(find farm -type f | wc -l) files)."
fi
echo "Farm synced from $SRC. Now: npm run build && npm test"
