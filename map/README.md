# OzBot map style test (Phase 1, workstream 2)

A standalone 3D prototype of a Civilization 6-style top-down map of Australia. It touches no existing game code. Its job is to settle the **look** of the hub map before Phase 2, and to give you sliders to tune that look yourself.

## Run it

- **Double-click `index.html`.** It runs in Chrome, Edge or Firefox with no server and no install, because everything loads as plain scripts.
- **Controls:** drag to pan, use the wheel to zoom (it zooms toward the cursor), right-drag to rotate and tilt. WASD or the arrow keys pan, Q/E rotate, R/F tilt, +/- zoom, Home shows the whole map, T runs the clock, H hides the panels. Click a sub-game marker or its label to fly in.
- **Mac and trackpads (no right-click needed):** two-finger scroll pans and pinching zooms. Shift-drag (or Ctrl, Option or Cmd-drag) rotates and tilts, and so does Shift + two-finger scroll. In Safari a two-finger twist turns the map. Touch screens get one-finger pan and two-finger pinch, twist and tilt. The buttons at the bottom left rotate, tilt, zoom, face north and go home; hold a button to keep going. Camera → `trackpadPan` switches the trackpad scroll back to zooming.
- **Settings:** every style value lives in **`settings.js`**. The panel on the right is the same file as live sliders. When you like a look, click **Download settings.js** and put the new file in place of the old one. It is saved as a "Custom" option and loads first.
- The **"Go to"** menu jumps to set views: whole map, east coast, Sydney, Melbourne, Uluru, Pilbara, Snowy Mountains, the Reef, Tasmania, Barossa and the Top End.

URL options (useful for screenshots): `?preset=B`, `?view=uluru`, `?t=16.5` (hour), `?m=7` (month), `?ui=0` (no HUD), `?gui=0` (no slider panel).

## Option D: Vassalia Tabletop

Option D is modelled on the Vassalia board, which Will shared as the target look. I took the values from the game's own `themes.js` and `world3d.js` where they carry over: biome colours, land muting, sea colours, fog, lights, camera angle, fonts and interface colours.

- **Raised land carved into territories.** The territories are the real ABS Statistical Areas Level 3 (SA3, 2021). Each capital city's areas are merged into one territory (Greater Sydney, Greater Melbourne and so on), which gives about 170 territories, each labelled when zoomed in (big outback ones show from further out). Terrain → `regionSource` switches to the coarser SA4 split (50 territories) or to generated territories built around towns. Dark earthen grooves with a light bevelled lip run between territories, and wider ones mark the state lines. The coast is a tabletop slab edge.
- **Painted ground.** Colours are muted the way Vassalia mutes them (84% colour, 90% brightness), with golden grass grain and green swales.
- **The country is dressed** with red-roofed hamlets and farmsteads, faceted grey stone peaks on the high ground, and pale country roads between towns.
- **The sea** uses Vassalia's Aegean blues, with caustics in the shallows, glitter and cream foam.
- **The look and feel:** grey-teal haze, a warm afternoon sun with a cool fill light, and a steeper camera.
- **The interface** uses cream name plaques, the Cinzel and Alegreya Sans fonts, and burgundy-and-gold panels.

`screenshots/vassalia-vs-D.png` puts three Vassalia views next to the closest D views. All the new effects are sliders too: Terrain → regions, grooves and coast cliff; Rocks → peaks; Cities → hamlets and roofs; Borders → roads; Ocean → caustics and glitter. You can therefore add any of them to options A to C.

### Look (round 3)
- **Scrolling zooms** with a mouse wheel and a trackpad (Camera → `trackpadPan` turns two-finger scroll back into panning).
- **Soft border lines:** territories are thin, even-width darkenings of the ground and states a fine brown line with a faint halo (Terrain → `lineStyle`: "soft", or "carved" for the old Vassalia grooves).
- **Gentler palette** (less saturated, lighter) and **terrain texture that scales with zoom:** relief shading exaggerated more the further out you are, crag and banded-rock texture on rugged ground, and a broad mottle (Terrain → `reliefShade`, `reliefFar`, `rockTexture`, `mottle`).
- **Ocean:** six travelling swells that fade before they alias, a sun and moon glitter path, sky reflection, lapping shoreline foam, reef shimmer, drifting deep currents, a faint shelf contour, and no hard edge where the data ends (Ocean panel).
- **Lakes and outback** (new panel): fresh lakes with shimmer, salt pans with pink patches, dunes and spinifex, desert oaks, termite mounds, Kimberley boabs, mesas, camels, emus and roos, bores and billabongs. About 30 more hero landmarks (Kings Canyon, Karijini, Katherine Gorge, Wilpena Pound, Devils Marbles, the Pinnacles, Coober Pedy, the Big Things, the Whitsundays and more) plus 32 rock-country clusters that stay readable at full zoom-out.

### Round 4: bush, flora, farms, vineyards, cities, topography
- **Topography:** stronger elevation (18x in D), procedural ridges and gullies on rugged ground (Terrain → `detailHeight`), crinkled micro-relief in the shading sized to the zoom (`bump`), smaller stylised peaks so the land itself shows.
- **Bush:** continuous canopy (five-crown clumps close in, wide tufts at mid zoom that grow with distance), with clearings around towns, farms and wine regions (Trees → `canopy`, `tufts`).
- **Colourful flora on the real calendar:** jacarandas (Oct–Dec), flame trees, poinciana and frangipani, wattle (Jul–Sep), bottlebrush and grevillea, Sturt's desert pea, WA wildflower carpets (Aug–Oct) and autumn colour in the cool south (new "flora" panel; `showMonth` previews a month).
- **Farms:** farm tiles of four paddocks on the crop calendar (ploughed, green, canola yellow, gold, stubble), fences, windbreaks, dams, homesteads, silos, sheep and cattle (Pastures & stations → `farmTiles`).
- **Vineyards:** 23 wine regions. SA has the big ones: the Barossa, Eden and Clare valleys, McLaren Vale, the Adelaide Hills, Coonawarra, Langhorne Creek and the Riverland. Elsewhere: the Hunter, the Yarra and Margaret River. Vine rows change with the season, and there are wineries and stone sheds (new "vineyards" panel).
- **Cities:** about 655 towers from 12 tower types with rooftop detail and window bands, mid-rise rings, cranes, signature buildings (Sydney Tower, Crown, Eureka, Australia 108, Q1, Story Bridge, Elizabeth Quay), stadiums, ports, about 5,300 suburban blocks (houses, Queenslanders, terraces, flats, schools, parks, shopping centres, warehouses, street trees), and country towns with main streets, pubs, churches and silos (Cities panel).

### Round 5: rivers, coast, shipping and wildlife (water agent)
- **Rivers read as water:** 60 main rivers from Natural Earth (Murray, Darling, Barwon, Murrumbidgee, Lachlan, Macquarie, Burdekin, both Fitzroys, Ord, Victoria, Daly, Swan, Derwent, Tamar, Yarra, Hawkesbury, Brisbane, Clarence, Snowy, Hunter and more) are one flowing ribbon: ripples drift downstream, the sun glints on them, the banks are shallow and pale, and they widen downstream and as you zoom out. Each sits in a gently carved valley with a green band of river flats, lined with river red gums. There are weirs and locks on the Murray (Locks 1 to 11, Torrumbarry, Yarrawonga, the Goolwa barrages), paddle-steamer wharves, and paddle steamers and houseboats at Echuca, Mannum, Mildura, Swan Hill and Renmark. River mouths flare and fade into the sea. Harbours, estuaries and lagoons that the 6 km grid cannot hold are drawn as water too: Port Jackson, Broken Bay, Pittwater, Botany Bay, the Derwent and Tamar estuaries, the Swan estuary, Peel Inlet, the Coorong, the Gippsland Lakes and Lake Macquarie. The old thin river lines (Borders → `rivers`) still work.
- **Coastline:** beaches with wet sand at the waterline, banded sea cliffs (the Great Ocean Road, the Bunda Cliffs, Tasmania, Royal NP, Kalbarri and the Zuytdorp Cliffs), rock platforms at the foot of the cliffs, mangrove fringes and clumps across the tropical north with muddy green water offshore, and about 120 small islands from Natural Earth (the Whitsundays, the Kimberley and Bass Strait). There are 41 real lighthouses (Cape Otway, Point Hicks, Cape Leeuwin, Macquarie, Montague Island, Cape Naturaliste, Cape Bruny, Smoky Cape, the red-striped Hornby ...), 32 surf clubs with red-and-yellow flags, 20 jetties (Busselton Jetty is 6 km at toy scale and has the observatory at the end), 20 marinas and 12 seal colonies.
- **Reef:** about 2,800 individual reef patches. They follow the real outer Great Barrier Reef from Torres Strait to Lady Elliot Island, with ribbon reefs in the north, the Pompey and Swain complexes, the Capricorn-Bunker group, Ningaloo, the Abrolhos, the Rowley Shoals, Scott and Ashmore reefs and the Coral Sea atolls. Each patch has a lagoon, a coral flat and surf breaking on its windward crest. There are 65 coral cays (Heron, Lady Elliot, Green Island, Michaelmas, Raine ...). The ocean's turquoise reef shallows now come from this layer, so the old inshore noise patches are gone.
- **Shipping:** bulk carriers queue at anchor off Port Hedland (26), Newcastle (22), Hay Point, Dampier, Gladstone and others. Container ships, tankers and bulkers run on 14 coastal lanes and keep to starboard. Ferries run on Sydney Harbour (Manly, Parramatta, Cockatoo), the Brisbane River (CityCats), Perth, Hobart (MONA), Rottnest, Kangaroo Island, Magnetic Island, the Whitsundays, Bruny, Sorrento-Queenscliff, Stradbroke and Fraser Island. The Spirit of Tasmania sails between Geelong and Devonport. Trawlers work off 19 fishing ports and yachts cruise in 17 spots (32 in the Whitsundays). From Boxing Day the Sydney-Hobart fleet strings down the coast (`?m=12.85`, or Rivers, coast & shipping → `sydneyHobartPreview`). Vessels grow a little with zoom, small craft fade by about 650 km and the big ships stay as specks out to about 2,800 km.
- **Wildlife:** from June to November humpback whales migrate along the east and west coasts (northbound until mid-August, then southbound, with calves). They spout, roll, show their flukes and breach now and then. There are dolphin pods off the beaches, turtles over the reef, and little penguins waddling up the beach at Phillip Island at dusk (18:00 to 22:00). On land: kangaroo mobs on the eastern and southern grasslands (the outback panel keeps the desert roos), emus, koalas in manna gums, saltwater crocodiles on Top End river banks, pelicans on the Coorong, lakes and river mouths, and brolgas on the tropical floodplains.
- **Settings:** two new panels, "Rivers, coast & shipping" (`water`) and "Wildlife" (`wildlife`), each with a slider for everything.
- **Draw calls:** river ribbon 1, reef patches 1 to 2, prop tiles in view (usually 2 to 5), and 1 for every ship, boat and animal that moves (a three.js BatchedMesh). The data is built by `tools/build_water.py` into `data/ozwater.js`.
- **Fix:** the ocean now samples its data texture at texel centres. Before, the shore foam could drift up to half a grid cell (about 3 km) from the land near the grid edges, for example at Sydney and Brisbane.

### Ornaments
- **Hero icons that grow as you zoom out,** so they read on the whole-continent view: skyline tokens for the capitals (they take over as the real CBD towers fade), Uluru, the Bungle Bungles, a reef cay and board-game mountain tiles on the highest ground of ten named ranges. Second-tier icons (Kata Tjuta, Twelve Apostles, Parliament House, Wave Rock, the Super Pit, Port Hedland) shrink away beyond about 2,500 km. Close-up only: the Opera House and Bridge, Snowy Hydro, summit flags on Kosciuszko and Cradle Mountain, the Daintree, the Big Banana, Byron lighthouse and the Three Sisters. All icons are one mesh and one draw call. Settings: Landmarks, Cities → `heroSkyline`, Rocks → `ranges...`.
- **Mountain ranges:** extra ridge-aware peaks along real crests (Rocks → `ridgePeaks`).
- **Pastures and cattle stations:** fenced paddocks with hay bales, sheep and cattle in the farm belts; outback stations with homestead, shed, windmill, tank, yards and cattle (new "Pastures & stations" panel).
- **Roads, rail and traffic:** real highways and main railway lines from Natural Earth (dashed centre lines, sleepers and rails close up). Named routes carry moving traffic: the Indian Pacific, the Ghan, freight, coal, suburban trains and 3-loco Pilbara ore trains; cars, trucks, B-doubles and outback road trains, all driving on the left. Headlights and lit coach windows at night. Vehicles grow a little with zoom and fade out at continent zoom ("Roads, rail & traffic" panel). Built by `tools/build_transport.py` into `data/oztransport.js`.
- **Crops and irrigation (crops agent):** about 70 real farming districts. Cotton on the Darling Downs, Namoi and Gwydir. Sugarcane from Mackay to the Tweed, with crushing mills and cane trains on tramlines. Riverina rice, plus extra grain blocks with harvesters across the wheat belt. Horticulture: citrus, stone fruit, apples, bananas, mangoes, avocados, nuts and market gardens. Also centre pivots, dairy herds, and Tasmanian poppies and hops with oast houses. Fields change with the month: planting, flowering, harvest fronts and flooded rice bays. They stay out of towns, wine regions, lakes and the sea. The fields are one merged mesh drawn in the shader; buildings, machines, herds and trains are instanced kits. The new "Crops & irrigation" panel holds the settings (`crops.*`). Code: `src/crops.js`, `src/cropshader.js`, `src/cropkit.js`.

**Where D still differs from Vassalia:**
- **Number tokens, army shields, castles and markets are not drawn.** They belong to Vassalia's game rules.
- **The outback territories are still big.** That is how the ABS draws them, even at SA3 level. Council areas (LGAs) would split them further, but no council boundary file could be downloaded from the build machine.
- **The outback looks emptier than Anatolia.** That is because Australia is far bigger and much of it is empty.

## The three visual options (A to C)

| | A: Sunlit Atlas | B: Painted Outback | C: Tabletop Low-Poly |
|---|---|---|---|
| Feel | Warm and saturated, closest to Civ 6 | Muted pastel, like watercolour | Faceted board game with punchy relief |
| Terrain | Smooth shading, 28x elevation | Softer, 20x elevation | Flat-shaded facets, 42x elevation |
| Colour zones | Crisp, with paddock patchwork | Very soft, strong state colours | Hard edges, bold paddocks |
| Light | Mid-morning | Midday, flat, high ambient | Late afternoon, long shadows |
| Ocean | Clear turquoise shelf, gentle waves | Pale, calm | Deep blue, glossy |

The screenshots are in `screenshots/`. `compare-A-B-C.png` shows the same five views (whole map, east coast ranges, Sydney close-up, Uluru, Snowy Mountains in July) side by side. Extras for option A: night with city lights, Tasmania, the Top End in the wet and dry seasons, the Pilbara, Melbourne, and two UI shots with the slider panel and a selected sub-game site.

**Before option D existed, my recommendation was A as the base, with C's flat shading as a toggle you can try.** A reads well at every zoom level. B gets washed out at continent scale. C looks great close up but gets busy over the whole map.

## What's in it

- **Real geography.** The coastline and state outlines come from Natural Earth 1:10m. Elevation and seabed depth come from the AWS Terrain Tiles (SRTM, GMTED2010 and ETOPO1), resampled to a 0.06° grid (about 6 km). The Great Dividing Range, the Snowy Mountains, the MacDonnell and Hamersley Ranges, Tasmania's highlands and the continental shelf are all real data, gently exaggerated.
- **Soft colour zones:** red desert, scrub, farmland, bush, tropical north, alpine, coast, urban, salt lakes and fresh lakes. The zones come from a *stylised* wetness model (distance from wet or dry coastlines, a monsoon reach in the north, a boost on high ground), tuned so it resembles Australia's rainfall belts. It is not rainfall data. Zone edges are softened with noise. Farmland gets a per-pixel paddock patchwork, and the desert gets dune streaks. There are no image textures anywhere.
- **Seasons** follow the month: the snow line drops in winter, wheat-belt paddocks turn green in winter and spring and gold in summer, and the tropical north is lush in the wet season and olive in the dry. The **sun position is astronomically correct** for 27°S by month and hour. At night the cities light up, building windows glow and the map goes to moonlight.
- **Props:** about 90,000 low-poly instanced gum trees, tropical trees and shrubs, plus about 9,000 rocks. They are placed by colour zone, with clumping so they form forests. There are skyscraper CBDs for Sydney, Melbourne and Brisbane, smaller ones for the other capitals, and street-grid suburbs and towns for the 81 places in the data set. Landmarks are Uluru, Kata Tjuta, Opera House sails, the Harbour Bridge and the Twelve Apostles.
- **Five sub-game markers,** taken from the data workstream's `subgame-sites.geojson`. Each is a floating hex token with a pulsing ring and a clickable label. Clicking one flies the camera in and opens a placeholder panel.
- **Level of detail:** trees, rocks and buildings shrink away with camera distance, and far-away chunks are skipped completely. Labels change with zoom: state names show far out, then capitals, then cities, then towns. Paddock and dune detail fade out at distance so they don't shimmer. Borders and markers grow with distance so they stay readable.
- **Stylised ocean:** a shader colours the water by real seabed depth, with Great Barrier Reef patches, smooth animated swells, sun glints, crisp shoreline foam and a surf band.

## Tech choice (for the audit)

- **three.js r180 (WebGL 2), plain JavaScript, bundled with esbuild.** I chose it because iteration is fast, screenshots are easy, and it can be shared as a link. The source is in `src/`, and `npm install && npm run build` rebuilds `dist/app.js`.
- **If the main game ends up in Unity or Godot,** everything that matters carries over unchanged: the data grid (`data/ozdata.js`, built by `tools/build_data.py`), the colour-zone rules, the palette and settings values, and the Meshy model list below. Only the rendering code would need porting. The audit should weigh this against the stacks the three existing games use.
- **Performance:** a typical frame is 0.8 to 2.2 million triangles and 20 to 55 draw calls, with one shadow-casting light. That should be comfortable on a mid-range PC GPU. **I could not measure real frame rates here.** The build machine only has software rendering, which manages about 10 fps. The fps counter at the bottom right is the real test on your PC. If it is slow, lower Performance → `maxPixelRatio`, switch off shadows, or reduce Trees → `maxCount`.

## Files

```
index.html          page + HUD
settings.js         ALL style values + the three options (edit this)
data/ozdata.js      generated geography grid (do not edit; rebuild with tools/)
dist/app.js         bundled app
src/                source: terrain, ocean, props, cities, markers, camera, sky, UI
tools/build_data.py builds data/ozdata.js from the public sources
tools/fetch_sources.sh re-downloads sources and rebuilds
screenshots/        option comparison + extras
```

## Sources and licences

- Natural Earth 1:10m Admin-1 States/Provinces v5. Public domain. https://www.naturalearthdata.com/ (via github.com/nvkelso/natural-earth-vector)
- AWS Terrain Tiles (Mapzen "terrarium" format, zoom 5), built from SRTM, GMTED2010 and ETOPO1. Open data. https://registry.opendata.aws/terrain-tiles/ . Attribution required for the underlying sources: see https://github.com/tilezen/joerd/blob/master/docs/attribution.md
- ABS ASGS Edition 3 (2021) SA3 boundaries, CC BY 4.0 (© Australian Bureau of Statistics). Simplified GeoJSON copy from github.com/ben-gy/au-mortality (public/data/sa3.geojson, fetched there from geo.abs.gov.au). Baked by `tools/build_regions.py ... --sa3` into `data/ozregions-sa3.js`.
- Natural Earth 1:10m Roads and Railroads v5, public domain (via github.com/nvkelso/natural-earth-vector). Route waypoints are town coordinates.
- ABS ASGS Edition 3 (2021) SA4 boundaries, CC BY 4.0 (© Australian Bureau of Statistics). I used a simplified GeoJSON copy from github.com/sglkc/ardd-data-warehouse because abs.gov.au is not reachable from the build machine. `tools/build_regions.py` bakes it into `data/ozregions.js`.
- Places, sub-game sites, landmarks, lakes, rivers and internal state borders come from the project's `reference-data/geo` folder (built by the data workstream from Natural Earth 10m).
- Natural Earth 1:10m Physical Vectors v5: rivers_lake_centerlines, rivers_australia, minor_islands and reefs. Public domain (via github.com/nvkelso/natural-earth-vector). The Australian subset is in `data/sources/au_water_ne10m.geojson`, and `tools/build_water.py` bakes it into `data/ozwater.js`. The outer Great Barrier Reef line, the reef groups, Ningaloo, the lighthouses, jetties, ports, ferry routes, shipping lanes and migration corridors are hand-placed from public maps, and the individual reef patches between them are generated.
- three.js (MIT), lil-gui (MIT), esbuild (MIT).

## Rough edges

- **Salt lakes and small lakes are blocky** at close zoom, because they follow the 6 km grid.

- **Traffic is toy-like:** rail is single track, so opposing trains pass through each other; vehicles turn round at route ends by shrinking away; Natural Earth has no rail past Katherine, so the Ghan stops there.
- **The Snowy and Victorian Alps are crowded with peaks** in option D. Lower Rocks → `ridgePeaks` or `peakScale` if it is too much.
- **The Opera House and Bridge sit a few km from the CBD,** because the 6 km grid has no harbour.

- **The colour zones are a stylised model, not real vegetation or rainfall data.** The Nullarbor is drawn as desert rather than treeless plain. Western Victoria and the Riverina farm belts are approximate. The data workstream's `au-physical-regions.geojson` could drive named zones later.
- **The terrain is one 400,000-vertex mesh at about 6 km resolution.** Coastlines are smooth but not crisp at the closest zoom. For close-up sub-game zooms, Phase 2 would want a finer local tile.
- **All models are placeholders:** gum trees, Uluru, the Opera House sails and the bridge are built from primitives in code.
- **Labels are plain HTML** and are not hidden behind mountains.
- **Neighbouring land is not drawn:** the bits of PNG and Timor inside the grid show as sea, and the map stops at the grid edge, where fog hides it.
- **Night is moody but quite dark.** You can tune it with `nightDarkness` and `ambient`.

## Meshy model list (placeholders to replace)

1. Gum tree: eucalyptus with a pale trunk and an open canopy, in 3 variants (river red gum, snow gum, mallee). Low-poly, under 300 triangles.
2. Tropical tree: pandanus or broadleaf for the Top End and Cape York, in 2 variants.
3. Saltbush or spinifex clump: a low dome shrub.
4. Desert boulder set (5 rocks) and an alpine granite set (5 rocks).
5. Uluru: hero landmark with gullies and its flat top, about 3.6:1.9:0.35 proportion.
6. Kata Tjuta: dome cluster.
7. Sydney Opera House and Harbour Bridge: stylised, game-scale.
8. Twelve Apostles: limestone stacks.
9. Skyscraper kit: 6 towers (glass, sandstone, concrete) plus a residential block kit with terracotta and Colorbond roofs.
10. Sub-game site tokens: farm (silo and windmill), ski lodge or chairlift, restaurant or pub, mine headframe or haul truck, winery barrel or vines.
11. Optional extras: Parliament House Canberra, Big Banana-style kitsch, a lighthouse, cattle station homestead, port cranes (Port Hedland), wind farm.

## Questions for you

1. Which visual option should be the base, or which mix (for example A with C's faceted terrain)?
2. How strong should the elevation be? Real Australia is very flat, so even 28x reads as gentle.
3. Should state borders be bold Civ-style bands (like B) or subtle lines?
4. Do you want neighbouring land (PNG, Indonesia, New Zealand) as greyed-out context, or ocean only?

### Fixes (after round 5)
- **Barkly Tableland and the central-west Queensland downs** are now open Mitchell grass country: gold-grey grassland with only scattered trees (Colour zones → `grassDowns`).
- **Sydney Harbour** (and the other drawn estuaries) stay clear of city buildings, so the harbour now shows between the CBD and North Sydney.
- **Trees beside crop fields and in farm country** are drawn at about half size (Trees → `nearCropScale`).
- **Clouds** fade out completely below 320 km camera distance; their shadows stay (Weather → `hideBelowKm`).
