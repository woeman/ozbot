#!/usr/bin/env bash
# Refresh map/ from a newer copy of the map prototype (default: the shared project folder).
# The hub only uses the map's public hooks (see map/SYNC.md), so this needs no patching.
set -euo pipefail
SRC="${1:-/mnt/project-files/map-style-test}"
cd "$(dirname "$0")/.."
rm -rf map/src map/tools
cp -r "$SRC/src" "$SRC/tools" map/
mkdir -p map/data
cp "$SRC"/data/*.js map/data/
cp "$SRC/settings.js" map/settings.js
cp "$SRC/README.md" map/README.md
cp "$SRC/index.html" map/prototype-index.html
echo "Map synced from $SRC. Check map/SYNC.md, then: npm run build && npm test && npm run test:browser"
