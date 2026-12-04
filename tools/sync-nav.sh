#!/usr/bin/env bash
# Copy the shared camera controls (hub/nav/oz-nav.js) into the three business games, so every map in OzBot moves the
# same way. Run from the ozbot folder with the other repositories beside it (or pass their folders), then commit each.
#   tools/sync-nav.sh [kurrajong-downs] [nt-station] [Mountainside]
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=hub/nav/oz-nav.js
cp "$SRC" "${1:-../kurrajong-downs}/js/oz-nav.js"
cp "$SRC" "${2:-../nt-station}/js/oz-nav.js"
cp "$SRC" "${3:-../Mountainside}/v2/src/render/oz-nav.js"
echo "oz-nav.js copied to the farm, the station and Mountainside."
