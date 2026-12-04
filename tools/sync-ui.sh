#!/usr/bin/env bash
# Copy the shared look, radio and goal banner (hub/theme/oz-ui.js) into the three business games, like sync-nav.sh.
#   tools/sync-ui.sh [kurrajong-downs] [nt-station] [Mountainside]
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=hub/theme/oz-ui.js
cp "$SRC" "${1:-../kurrajong-downs}/js/oz-ui.js"
cp "$SRC" "${2:-../nt-station}/js/oz-ui.js"
cp "$SRC" "${3:-../mountainside}/v2/src/oz-ui.js"
echo "oz-ui.js copied to the farm, the station and Mountainside."
