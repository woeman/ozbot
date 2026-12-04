# The map inside the hub

`map/` is a copy of the map prototype (map option D, Vassalia Tabletop) built in its own project thread.
The hub does not edit it. To bring in a newer map, run `tools/sync-map.sh [folder]`, then build and test.

What the hub relies on, and nothing else:

- The page elements the map code writes to: `#c`, `#labels`, `#site`, `#date`, `#fps`, `#toast`, `#loading`,
  `#preset`, `#presetBtns`, `#nav` and `#help` (all present in the hub's `index.html`; compare with
  `map/prototype-index.html` after a sync in case the map needs a new one).
- The classic scripts loaded before the bundle: `data/ozdata.js`, `ozregions.js`, `ozregions-sa3.js`,
  `oztransport.js`, `ozwater.js` (round 5), `settings.js`.
- `window.OZ_HUB = true`, which stops the map drawing its own site panel.
- `window.oz`: `S`, `G`, `markers`, `selectSite`, `setView`, `recolour()`, `ready`. (Round 4 also exposes `cities`,
  `floraStats()` and `triBreak()`; the hub does not use them.)
- The `oz:site` window event when a marker is chosen.
- `SITE_STYLE` exported from `src/markers.js`, and state name labels with class `lbl-state`.

`hub/pre.js` replaces the prototype's five site positions with OzBot's (the vineyard is at Renmark).

## Local edits (keep these after a sync)

The map is the one copy the hub does edit, in two places, for the OzBot camera controls (the same on every map in
the game, see `hub/nav/oz-nav.js`). Re-apply them if a sync brings the old versions back:

- `src/camera.js` `update()`: WASD move; J/L turn (with Q/E and the left/right arrows); I tilts toward the horizon and
  K looks straight down (with F/R and the up/down arrows). The arrows no longer move the map.
- Draw-cost changes for smooth play on laptops: see the notes marked `OzBot perf` in `src/`.

### Polish round (weather patterns, seasons, detail textures): keep after a sync

The map prototype thread is finished, so the hub now edits `map/` directly. Every edit is marked `// --- polish ---`
(or `/* polish */`). A future sync from the prototype must keep them, or re-apply them:

- `src/weather.js`: `setPatterns(p)`, `patAt()`, `sampleAt()`, the second climate texture `uWClim2` (heat haze, soaked
  ground, frost, snow), the pattern lines in `_climate()`, the `patCyclone` switch, `uStormSize`. The hub's weather
  driver (`hub/weather/`) calls `oz.weather.setPatterns()`; without it the engine's droughts and floods stop moving the map.
- `src/terrain.js`: the season cross-fade (`aColB`, `uSeasonMix`, `updateColours(S, month, fade)`), the season tints and
  pattern tints in `updateColours`, the `aTex` attribute, and the detail texture block in the shader.
- `src/detail.js` (new), `textures/oztextures.js` (new, built by `tools/build_textures.py` from Will's photo textures).
- `src/main.js`: `terrain.wx`, the fading `colours()`, the eased `shownMonth` in the frame loop, the detail texture
  switch, and the hooks `oz.setQuality()`, `oz.detailReady()`, `oz.snapSeason()`, `oz.viewCentre()`, `oz.textureMB()`.
- `settings.js`: `quality.detailTextures`, `terrain.detailTextures`, `lighting.seasonTint`, `weather.stormSize`,
  `weather.heatHaze`, `weather.frost`. `src/ranges.js`: their slider ranges.
- `tools/perf.cjs` and `tools/shots.cjs` (new): draw-cost probe and screenshots.
