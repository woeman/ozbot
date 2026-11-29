#!/usr/bin/env bash
# Refresh the hub's copy of Kurrajong Downs from a checkout of woeman/kurrajong-downs (default: ../kurrajong-downs).
#   tools/sync-farm.sh [folder]          vendor/kd-linked.mjs: the farm's rules, which the hub runs every month
#   tools/sync-farm.sh [folder] --page   also farm/: the playable farm page, for a hub that must work offline
# Without farm/ the hub opens the farm from its public page, https://woeman.github.io/kurrajong-downs/.
# farm/ is not committed (the page carries about 30 MB of art); the playable zip includes it.
set -euo pipefail
SRC="$(cd "${1:-$(dirname "$0")/../../kurrajong-downs}" && pwd)"
cd "$(dirname "$0")/.."
( cd "$SRC" && [ -d node_modules ] || npm install --no-audit --no-fund )
( cd "$SRC" && node tools/build-linked.mjs --out "$PWD/dist/kd-linked.mjs" )
cp "$SRC/dist/kd-linked.mjs" vendor/kd-linked.mjs
if [ "${2:-}" = "--page" ]; then
  ( cd "$SRC" && node tools/build-standalone.mjs )
  mkdir -p farm
  cp "$SRC/dist/Kurrajong Downs.html" farm/index.html
  echo 'window.OZ_FARM_URL = "farm/index.html";' > farm/present.js
  echo "Farm page copied to farm/."
fi
echo "Farm synced from $SRC. Now: npm run build && npm test"
