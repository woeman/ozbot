/*  OzBot map style settings
    ------------------------------------------------------------------
    Every style value for the map lives in this one file.
    - `defaults` is the full list of knobs.
    - `presets` are the visual options (A, B, C). Each one only lists what it changes from `defaults`.
    - `startPreset` picks which option loads first.

    You can tune everything live with the on-screen sliders (press H to hide/show the panel).
    When you like a look, click "Copy settings" or "Download settings.js" in the panel and paste
    the values back in here. Colours are normal hex codes. Distances are in kilometres.
*/
window.OZ_SETTINGS = {
  startPreset: "D",

  defaults: {
    palette: {
      desert:      "#c8643a",   // red centre
      scrub:       "#b8995a",   // mulga / saltbush / spinifex country
      farmland:    "#c9b25c",   // wheat-sheep belt (summer gold)
      farmlandWet: "#8fb05a",   // same paddocks in winter/spring
      farmlandAlt: "#a98d4c",   // alternate paddock colour for the patchwork
      bush:        "#5f8a47",   // eucalypt forest and woodland
      tropical:    "#3f8f4a",   // tropical north, wet season
      tropicalDry: "#9a9a52",   // tropical north, dry season
      alpine:      "#7b8a6c",   // high country
      snow:        "#f2f4f7",
      coast:       "#e6d6a2",   // beaches and dunes
      urban:       "#9c958c",
      saltLake:    "#efe7d8",
      freshLake:   "#4f9fc4",
      river:       "#4a94c0",
      oceanShallow:"#4fd1c9",
      oceanMid:    "#2a8fc0",
      oceanDeep:   "#123f78",
      reef:        "#7ff0e0",
      foam:        "#ffffff",
      border:      "#fff3d6",
      earth:       "#4a3a28",   // carved grooves and slab edges (option D)
      road:        "#e6d7ae",
      fog:         "#bfd8ef",   // haze colour, used as much as lighting.fogTint says
      hemiSky:     "#cfe6ff",
      hemiGround:  "#8a6a4a",
      stateColours: { WA: "#e0a030", NT: "#d0603a", SA: "#c94f7c", QLD: "#9b3f8f",
                      NSW: "#3f7fd0", VIC: "#2f4fa0", TAS: "#3fa07a", ACT: "#e0e0e0" },
    },
    biomes: {
      desertMaxRain: 0.27,     // below this "wetness" = red desert (0..1 scale)
      scrubMaxRain:  0.47,     // desert..this = scrub
      bushMinRain:   0.73,     // above this = forest (bush / tropical)
      tropicLatitude: -19.0,   // north of this the mid band becomes tropical savanna
      alpineStartM:  1050,     // metres; above this = alpine
      coastWidthKm:  8,        // sand strip width
      softness:      0.05,     // how soft the colour zone edges are
      grassDowns:    1,        // open Mitchell grass downs on the Barkly Tableland and central-west QLD (0 = off)
      zoneNoise:     0.07,     // wobble on zone edges so they are not smooth contours
      colourVariation: 0.06,   // small brightness speckle
      patchwork:     0.6,      // farm paddock contrast (0 = none)
      patchSizeKm:   7,        // paddock size
      landSat:       1.0,      // colour kept on land (1 = as painted)
      landDim:       1.0,      // brightness kept on land
      grain:         0.0,      // painted-ground grain and green swales
      duneStreaks:   0.6,      // sand-dune streaks in the desert
    },
    terrain: {
      elevationExaggeration: 28,   // 1 = real. Real Australia is very flat at map scale.
      landLift: 0.35,              // km. minimum land height above the sea
      seabedScale: 0.6,            // how deep the seabed is drawn
      flatShading: false,          // faceted low-poly look
      roughness: 0.95,
      stateWash: 0.06,             // whole-state tint
      borderTint: 0.40,            // tint band along state borders
      borderBandKm: 45,
      coastCliff: false,           // tabletop slab edge at the coast
      regions: false,              // split states into province-style territories
      reliefShade: 0,              // extra hill shading from the slope (0 = off), so ranges and canyons read
      reliefFar: 0,                // how much more the slope is exaggerated for shading when zoomed right out
      rockTexture: 0,              // crag / banded-rock texture on rugged ground, sized to stay visible at every zoom
      mottle: 0,                   // broad colour mottling so big flat areas are not one flat colour
      detailTextures: 1.0,         // --- polish --- strength of the close-zoom photo detail (needs quality.detailTextures)
      detailHeight: 0,             // km of procedural ridges and gullies added on top of the real elevation (mostly on rugged ground)
      bump: 0,                     // crinkled micro relief in the shading, sized to the zoom
      lineStyle: "carved",         // "soft" = thin clean lines, "carved" = Vassalia-style dark grooves
      territoryLinePx: 1.6,        // soft style: territory line width (screen pixels, roughly)
      territoryLineDark: 0.22,     // soft style: how much territory lines darken the ground
      stateLinePx: 2.4,            // soft style: state line width
      stateLineAlpha: 0.75,        // soft style: state line strength (colour = palette.stateLine)
      stateLineHalo: 0.06,         // soft style: faint shadow either side of state lines
      regionSource: "sa3",         // "sa3" = real ABS SA3 areas (~170), "abs" = ABS SA4 regions (50), "towns" = generated around towns; capitals merged
      regionSpacingKm: 330,        // size of filler territories in the empty outback
      grooveKm: 0,                 // width of the carved grooves between territories (0 = none)
      grooveDepth: 0.9,            // km
      grooveDark: 0.85,
    },
    borders: { width: 3.5, opacity: 0.9, rivers: true, riverWidth: 1.6, riverMaxRank: 9, roads: false, roadWidth: 1.1 },
    trees: {
      nearCropScale: 0.5,   // trees beside crop fields and in farm country are drawn this much smaller
      density: 1.0,         // multiplier
      maxCount: 90000,
      scale: 1.0,
      fadeStartKm: 450,     // trees shrink away between start and end camera distance
      fadeEndKm: 900,
      clumping: 0.7,        // 0 = even scatter, 1 = forest clumps
      // --- flora agent --- dense forest canopy (LODs on top of the single trees above)
      canopy: 1.0,              // canopy clumps (five crowns each) through the forests, close in (0 = off)
      canopyMax: 70000,
      canopyFadeStartKm: 330,   // clumps shrink away between these camera distances
      canopyFadeEndKm: 650,
      tufts: 1.0,               // wide low canopy tufts that take over at mid zoom (0 = off)
      tuftMax: 14000,
      tuftFadeInKm: 420,        // tufts grow in from this distance ...
      tuftFadeOutKm: 4500,      // ... and shrink away past this one
      tuftGrowth: 1.5,          // how much tufts grow with distance, so forests still read zoomed right out
      farThin: 0.3,             // far chunks of trees / canopy draw only this share of their trees (saves triangles)
      // --- end flora agent ---
    },
    rocks: { density: 1.0, scale: 1.0, colour: "#a5583a", peaks: 0, peakMinM: 650, peakSpacingKm: 40, peakScale: 1.0, peakColour: "#8e877c",
             // --- landmarks agent ---
             ridgePeaks: 0,          // extra smaller peaks along real ridgelines (0 = off)
             ridgeMinM: 300,         // metres; ridge peaks only above this
             ridgeProminenceM: 120,  // metres a crest must stand above its surroundings
             ridgeSpacingKm: 14,
             ridgeScale: 1.0,
             rangeIcons: true,       // big board-game mountain tiles over the named ranges, shown when zoomed out
             rangeIconScale: 1.0,
             // --- end landmarks agent ---
    },
    cities: {
      scale: 1.0,
      metroTowers: 70,      // Sydney / Melbourne
      brisbaneTowers: 45,
      capitalTowers: 18,    // Perth, Adelaide, Hobart, Darwin, Canberra
      suburbs: 420,         // low blocks per metropolis
      towerHeightKm: 6,
      townHouses: 10,
      windowGlow: 1.0,
      fadeStartKm: 900,
      fadeEndKm: 1700,
      roofs: false,         // suburbs as little pitched-roof houses instead of blocks
      hamlets: 0,           // farm hamlets scattered through settled country
      roofColours: ["#c46a4a", "#d9d2c4", "#8a8f96", "#b5785a", "#e2dccf"],
      // --- landmarks agent --- a skyline token per capital that takes over from the CBD when zoomed out and grows with distance
      heroSkyline: { enabled: true, capitals: true, size: 1.0, growth: 1.0 },
      // --- cities agent --- building kit, suburbs, towns (see src/cities.js / src/citykit.js)
      cityTowers: 10,       // towers for the regional cities (Gold Coast x3, Newcastle, Wollongong, Geelong, Townsville, Cairns)
      midrises: 1.0,        // sandstone / brick / apartment mid-rises around each CBD, per tower
      cranes: 6,            // construction cranes per metropolis
      signatures: true,     // Sydney Tower, Crown, Eureka, Australia 108, Q1, Story Bridge, Elizabeth Quay
      stadiums: true,       // MCG, SCG, Gabba, Optus, Adelaide Oval
      ports: true,          // wharves, gantry cranes, containers and tanks at the big ports
      blockKm: 1.25,        // suburban street-block size (before scale)
      lotFill: 0.9,         // share of house lots that are built on
      blockPads: true,      // raised lawn / paving pads per block, so streets read between them
      lawnColour: "#a9ad80",
      pavingColour: "#c4bba6",
      terraces: 0.4,        // inner-suburb terrace rows (fewer in QLD)
      apartments: 0.25,     // inner-suburb walk-up flats
      queenslanders: 0.6,   // share of QLD / NT houses that are Queenslanders on stilts
      civic: 1.0,           // schools + ovals, shopping centres, churches, sports grounds
      parks: 1.0,
      industry: 1.0,        // warehouses near railways and ports
      streetTrees: 0.5,
      jacarandas: 1.0,      // purple jacarandas / red flame trees among the street trees
      townBlocks: 10,       // house blocks per country town (cities get 4x)
      mainStreets: true,    // country main street: shops with awnings, corner pub, church, clock tower, water tower
      silos: 1.0,           // wheatbelt grain silos at towns and hamlets
      houseFade: 0.7,       // suburban houses fade at this share of the city fade distance (randomised down to 60% of it)
      townFade: 0.85,
      midFade: 0.85,        // mid-rises, civic buildings, industry
      detailFade: 0.6,      // street trees, cranes, ponds
      windowBands: 1.0,     // day-time window rows on walls
      roadClearKm: 0.35,    // keep blocks this far off highways, railways and rivers
      wallColours: ["#ece2c8", "#f2efe6", "#b8664a", "#9a5a44", "#e8d8a8", "#c9c4b8", "#d9a88a", "#efe1c4"],
      qldWallColours: ["#f4f1ea", "#efe7cf", "#e9e2b8", "#cfe0d0", "#d6e2e8", "#f2e6d8", "#ffffff", "#e8dcc0"],
      qldRoofColours: ["#8a9096", "#a83a2e", "#4f6b4f", "#b9bec2", "#7a8a7a", "#9a4a3a", "#c9ccc8", "#5a6a78"],
      terraceColours: ["#d9b38c", "#c98d6a", "#e6d4b8", "#a8644a", "#efe4cc", "#c7b299", "#b9775a", "#ddc9a6"],
      terraceRoofColours: ["#5a6068", "#6d737a", "#9a4426", "#4a5058", "#7a6a5a", "#8a5a3a", "#646a70", "#b4532d"],
      // --- end cities agent ---
    },
    landmarks: { uluruScale: 3.0, showOperaHouse: true, showTwelveApostles: true,
                 // --- landmarks agent ---
                 showNewLandmarks: true, // Parliament House, Wave Rock, Bungle Bungles, Super Pit, Port Hedland, Snowy Hydro, summit flags, Daintree, Big Banana, Byron light, Three Sisters
                 showReef: true,         // coral clusters on the Great Barrier Reef
                 heroIcons: true,        // landmarks grow with camera distance so they read on the whole map
                 heroScale: 1.0,         // how much they grow when zoomed out (1 = as designed)
                 heroGrowth: 1.0,        // caps the growth (0 = always life-size)
                 farFadeKm: 2600,        // smaller landmarks shrink away past about this distance; the big ones stay
                 showCanyons: true,      // Kings Canyon, Karijini, Katherine Gorge, Wilpena Pound, Carnarvon, Kalbarri, MacDonnell gaps, Blue Mtns
                 showOutbackLandmarks: true, // Devils Marbles, Pinnacles, Mt Conner, Chambers Pillar, Coober Pedy, Mt Augustus, Bunda Cliffs, pubs, roadhouses
                 showBigThings: true,    // Big Merino, Big Prawn, Big Pineapple
                 showCoastLandmarks: true, // Kakadu, Glass House Mtns, K'gari, Whitsundays, Wineglass Bay, Hanging Rock, Blue Lake, Grampians, Mt Buller
                 showRockClusters: true, // hero-scaled mesa / butte / granite tor / jump-up clusters across the desert, visible fully zoomed out
                 rockClusters: 32,       // how many (the important ones first; the rest drop out first when zooming out)
                 rockClusterSize: 1.0,   // size multiplier for the rock clusters
                 // --- end landmarks agent ---
    },
    // --- landmarks agent ---
    rural: {
      pastures: true,         // fenced paddocks with sheep, cattle and hay bales in the farm belt
      paddocks: 1300,         // fenced paddock pairs
      stations: true,         // outback cattle stations: homestead, shed, windmill, tank, yard and a herd
      stationCount: 160,
      stationSpacingKm: 55,
      scale: 1.0,
      animalScale: 1.0,
      fadeStartKm: 260,       // they shrink away between start and end camera distance
      fadeEndKm: 520,
      // --- flora agent --- farm tiles: four paddocks each on the crop calendar (stubble, ploughed, green, canola, gold),
      // fences, windbreaks, dams, homesteads and sheds, sheep and cattle, hay bales
      farmTiles: 7000,
      farmScale: 1.2,
      farmFadeStartKm: 380,
      farmFadeEndKm: 760,
      farmThin: 0.35,         // far chunks draw only this share of their farm tiles
      // --- end flora agent ---
    },
    // --- flora agent --- flowering and seasonal colour (follows lighting.month)
    flora: {
      enabled: true,
      followSeason: true,     // off = always show the month below
      showMonth: 10,
      jacarandas: 2600,       // purple, Oct-Dec: Brisbane, Grafton, Toowoomba, Sydney suburbs ...
      flameTrees: 500,        // Illawarra flame trees, red, Nov-Dec
      tropicalFlowers: 900,   // poinciana (red, Nov-Feb) and frangipani in the tropical towns
      autumnTrees: 1600,      // deciduous gold / red in Bright, Mt Macedon, Hobart, Canberra, Orange ... (Mar-May)
      wattle: 6000,           // golden wattle, Jul-Sep, all through the settled bush
      bottlebrush: 5000,      // bottlebrush and grevillea shrubs, red, Sep-Jan
      desertPea: 2200,        // Sturt's desert pea patches in the arid zone, Jul-Oct
      wildflowers: 6000,      // WA Mid West everlasting carpets (and the south-west, Flinders), Aug-Oct
      scale: 1.0,
      carpetScale: 1.0,
      carpetGrowth: 1.0,      // ground carpets grow a little with distance so they still read at mid zoom
      carpetFade: 0.8,        // carpets fade at this share of the flora fade distances
      fadeStartKm: 500,
      fadeEndKm: 1000,
    },
    vineyards: {
      enabled: true,
      density: 1.0,           // share of each wine region planted
      riverland: true,        // the Riverland (Renmark, Berri, Loxton, Waikerie ...)
      otherStates: true,      // Hunter, Yarra, Margaret River, Sunraysia, Riverina, Rutherglen, Mudgee, Tamar
      wineries: 1.0,          // cellar doors and stone sheds between the blocks
      scale: 1.0,
      fadeStartKm: 650,
      fadeEndKm: 1200,
    },
    // --- end flora agent ---
    // --- crops agent --- real growing districts on their own survey grids; every field follows the month
    crops: {
      enabled: true,
      cotton: true,           // Darling Downs, Border Rivers, Gwydir, Namoi, Macquarie, Murrumbidgee, St George, Emerald ...
      cane: true,             // Mossman to Bundaberg and the NSW Northern Rivers, with mills and cane trains
      rice: true,             // Riverina: Leeton, Griffith, Coleambally, Murray Valley
      horticulture: true,     // citrus, apples, pears, cherries, almonds, mangoes, macadamias, avocados, bananas, pineapples, tea ...
      pivots: true,           // centre-pivot districts (Lockyer, Gingin, Pinnaroo, Mount Gambier)
      dairy: true,            // Gippsland, Western District, northern Victoria, with herds and rotary dairies
      tasmania: true,         // poppies, potatoes, hops and oast houses, Huon apples, Circular Head dairy
      density: 1.0,           // share of each district planted
      scale: 1.0,             // survey grid / field size
      grainBlocks: 9000,      // extra broadacre paddock blocks across the grain belts (read from far away)
      grainBlockScale: 1.0,
      caneHeight: 0.14,       // standing cane height (km, board scale)
      treeHeight: 1.0,        // orchard hedge height multiplier
      rowDetail: 1.0,         // strength of drill rows, beds and wheel tracks
      waterShine: 1.0,        // flooded rice bays, ring tanks and channels
      pivotSpin: 1.0,         // centre-pivot arm speed
      channels: true,         // irrigation supply channels
      machinery: true,        // pickers, round modules, headers and chaser bins, straw bales (in their months)
      buildings: 1.0,         // mills, gins, oast houses, dairies, packing sheds, grain receival sites
      buildingScale: 1.0,
      caneTrains: 24,
      trainSpeed: 1.0,
      trainScale: 3.2,        // board-game scale: real cane trains would be invisible
      shadows: true,          // standing cane and orchard rows cast shadows
      buildingFadeStartKm: 260,
      buildingFadeEndKm: 400,
      machineFadeStartKm: 130,
      machineFadeEndKm: 230,
      trainFadeStartKm: 260,
      trainFadeEndKm: 420,
    },
    // --- end crops agent ---
    // round 2: lakes and the dressed outback
    outback: {
      lakes: true,            // lake surfaces: fresh water with a shimmer, salt pans as white crust
      lakeShimmer: 1.0,
      saltPink: 0.5,          // pink tinge on the salt crust
      billabongs: 450,        // billabongs along rivers (plus a third as many outback waterholes)
      animals: true,          // kangaroos, emus (and camels below) in the kits
      dunes: 1000,            // red dune fields with spinifex, desert oaks and roos
      termites: 1600,         // termite mound clusters in the north, with wallabies and emus
      boabs: 650,             // Kimberley boab trees
      mesas: 260,             // mesas and buttes (grow a little with zoom)
      camels: 90,
      bores: 300,             // old windmills and bores, with a mob of roos and emus
      scale: 1.0,
      growth: 1.0,            // how much the big ornaments grow when zoomed out
      fadeScale: 1.0,         // multiplies every fade distance
    },
    // --- end landmarks agent ---
    markers: { scale: 1.0, pulse: 1.0, showLabels: true },
    // --- transport agent --- highways, railways and animated traffic (data: Natural Earth 10m, public domain)
    transport: {
      highways: true, highwayWidth: 1.0, highwayOpacity: 0.85,
      highwayColour: "#9b968c", highwayLine: "#f4ecd6", highwayShoulder: "#cfc6b2",
      hideTracksNearHighways: true, // drop generated country tracks that duplicate a real highway
      rail: true, railWidth: 0.55, railOpacity: 0.85,
      minorFade: 0.8,               // branch lines / secondary highways fade by this much when zoomed out
      railColour: "#3b2f25", ballastColour: "#8c8174", sleeperColour: "#4a3626",
      highwayMinZoom: 0.65,         // width floor (x width) when zoomed right in
      railMinZoom: 0.5,
      detailStartKm: 180,           // centre lines, shoulders and sleepers fade in below this camera distance
      detailEndKm: 420,
      trainsOn: true, trains: 40, trainSpeed: 1.0, trainScale: 1.0, trainLength: 1.0,
      carsOn: true, cars: 900, carSpeed: 1.0, carScale: 1.4,
      cityTraffic: 0.35,            // share of road vehicles that shuttle within ~110 km of the capitals
      suburbanTrains: 16,           // short commuter trains on the city ends of the main lines
      zoomRefKm: 150,               // vehicles are true model size below this camera distance ...
      zoomScale: 0.75,              // ... and grow by (dist / zoomRefKm) ^ zoomScale beyond it
      speedZoom: 0.8,               // same idea for speed, so traffic still visibly moves when zoomed out
      fadeStartKm: 2600,            // vehicles shrink away between these camera distances
      fadeEndKm: 4200,
      headlights: 1.0,              // headlight / tail-light glow at night
    },
    // --- end transport agent ---
    ocean: {
      waveStrength: 0.5,
      waveSpeed: 1.0,
      foamWidthKm: 10,
      shine: 0.7,
      depthFalloffM: 1800,
      reefs: 0.8,
      caustics: 0,          // light web in the shallows
      glitter: 0,           // twinkles on the ripples
      // --- ocean agent ---
      foamLines: 0.6,       // lines of foam lapping in towards the shore
      whitecaps: 0.3,       // faint whitecaps on offshore swell crests (mid zoom only)
      currents: 0.5,        // slow drifting tonal variation in deep water
      reflection: 0.6,      // Fresnel sky reflection (sunset haze near the horizon)
      reefShimmer: 0.5,     // rippling light and surf rims on the Great Barrier Reef
      shelfLine: 0.4,       // faint drawn contour along the continental shelf break
      moonPath: 0.8,        // moonlight path on the water at night
      edgeFadeKm: 400,      // fade shelf colours to open ocean before the edge of the data grid
      // --- end ocean agent ---
    },
    // --- water agent ---
    water: {
      rivers: true,                 // main rivers as flowing water (Murray, Darling, Murrumbidgee, Burdekin, Ord ...)
      riverWidth: 1.0,              // river width multiplier
      riverGrowth: 0.85,            // rivers widen as you zoom out (0 = fixed width)
      riverFlow: 1.0,               // speed of the drifting ripples
      riverGlints: 1.0,             // sun glints on the ripples
      riverOpacity: 0.95,
      riverColour: "#5d9fa6",       // clear coastal rivers
      murkyColour: "#7f977f",       // Murray-Darling olive-green
      tropicalColour: "#5f9a90",    // northern rivers
      bankColour: "#a8b48a",        // shallows at the banks
      estuaries: true,              // harbours, estuaries and coastal lagoons the 6 km grid cannot hold (Port Jackson, Coorong ...)
      valleys: 1.0,                 // how deep the river valleys are carved (rebuilds heights)
      riparian: 0.6,                // green band of river flats along the main rivers
      riparianColour: "#6f8a55",
      redGums: 1.0,                 // river red gums along the banks (density)
      weirs: true,                  // weirs, locks and paddle-steamer wharves
      coastDetail: true,            // beaches, cliffs and mangroves on the land side; rock platforms and turbid water at sea
      beaches: 1.0,
      beachKm: 0.8,                 // beach width at close zoom (grows with distance)
      sandColour: "#efe2bc",
      wetSandColour: "#c9b48a",
      cliffs: 1.0,                  // banded sea cliffs (Great Ocean Road, Nullarbor, Tasmania, Royal NP ...)
      cliffColour: "#9c7d5e",
      rockPlatforms: 0.8,           // flat rock shelves at the foot of the cliffs
      platformColour: "#a89a84",
      mangroves: 1.0,               // dark mangrove fringe + clumps in the tropical north
      mangroveColour: "#4d6a45",
      turbidWater: 0.5,             // muddy green water off the mangrove coasts
      turbidColour: "#7f9a7a",
      reefLayer: true,              // the real outer Great Barrier Reef line, reef complexes, Ningaloo, NW shelf atolls
      reefPatches: 0.9,             // opacity of the individual reef patches
      reefHalo: 1.0,                // pale turquoise shallows around the reefs (ocean shader)
      reefSurf: 1.0,                // surf breaking on the reef crests
      reefLagoonColour: "#6fc2b5", reefFlatColour: "#7f8a6a", reefCoralColour: "#8a6a5e",
      cays: true,                   // coral cays (Heron, Lady Elliot, Green Island ...)
      islands: true,                // small islands from Natural Earth (Whitsundays, Kimberley, Bass Strait ...)
      lighthouses: true,            // Cape Otway, Point Hicks, Cape Leeuwin, Macquarie, Montague Island and 35 more
      surfClubs: true,              // surf life saving clubs and red-and-yellow flags (Bondi, Gold Coast ...)
      jetties: true,                // Busselton Jetty, St Kilda Pier, Glenelg and more
      marinas: true,
      seals: true,                  // seal colonies (Phillip Island, Seal Bay ...)
      propScale: 1.0,               // size of all the riverside / coastal props
      propFadeKm: 520,              // props shrink away by this camera distance
      propFadeMul: 1.0,
      vessels: true,                // ships and boats
      ships: 1.0,                   // number of bulk carriers, container ships and tankers (lanes + anchorages)
      boats: 1.0,                   // number of trawlers, yachts, houseboats
      ferries: true,                // Sydney ferries, CityCats, Spirit of Tasmania ...
      paddleSteamers: true,         // Murray paddle steamers and houseboats
      sydneyHobart: true,           // the Sydney-Hobart fleet on the water from Boxing Day (see lighting.month)
      sydneyHobartPreview: false,   // show the fleet mid-race whatever the date
      vesselScale: 1.0,
      vesselZoomRefKm: 70,          // vessels keep their size up to this camera distance ...
      vesselZoomScale: 0.62,        // ... and grow by (dist / ref) ^ this beyond it
      vesselSpeed: 1.0,
      shipFadeKm: 2800,             // big ships stay as specks out to here
      boatFadeKm: 650,              // small craft fade out by here
    },
    wildlife: {
      enabled: true,
      whales: 1.0,                  // humpbacks migrating along the east and west coasts
      whaleMonths: true,            // only June - November (north until August, south after); off = all year
      whaleSpeed: 1.0,
      breaches: 1.0,                // whales breaching (0 = never)
      dolphins: 1.0,
      turtles: 1.0,
      penguins: 1.0,                // little penguins at Phillip Island and friends, at dusk
      seals: 1.0,
      kangaroos: 1.0,               // mobs on the eastern / southern grasslands (the outback panel has the desert roos)
      emus: 1.0,
      koalas: 1.0,                  // koalas in manna gums (close zoom)
      crocodiles: 1.0,              // salties on Top End river banks
      pelicans: 1.0,                // Coorong, lakes and river mouths
      brolgas: 1.0,                 // tropical floodplains
      scale: 1.0,
      growth: 0.5,                  // grow with zoom
      fadeKm: 420,                  // land animals shrink away by here
      marineFadeKm: 1500,           // whales by here
    },
    // --- end water agent ---
    lighting: {
      timeOfDay: 10.5,      // hours 0-24
      month: 3,             // 1 = January (summer), 7 = July (winter). Can be fractional.
      autoTime: false,      // run the clock
      hoursPerSecond: 1.0,
      monthsPerMinute: 2.0,
      sunIntensity: 3.0,
      ambient: 1.1,
      sunWarmth: 0.5,
      exposure: 1.0,
      shadows: true,
      fogDensity: 0.6,
      nightDarkness: 0.75,
      fogTint: 0,           // 0 = haze from the ocean colour, 1 = palette.fog
      fill: 0,              // cool fill light from the far side
      seasonTint: 1.0,      // --- polish --- how strongly the ground paint follows the season (green wet season, golden dry, browned summer pastures, autumn colour, frost, canola)
      // --- weather agent ---
      skyDome: true,        // gradient sky (horizon haze to zenith, sunset band, stars) that shows when the camera tilts
      goldenHour: 1.0,      // warm amber sun, peach sky light and haze for the hour after sunrise / before sunset
      blueHour: 1.0,        // deep blue twilight just before sunrise / after sunset
      skyGlow: 1.0,         // sun glow and sunset band in the sky dome
      stars: 0.8,           // stars in the night sky
      // --- end weather agent ---
    },
    // --- weather agent --- clouds, weather events, wind, birds
    weather: {
      enabled: true,        // master switch for everything in this panel
      windFromDeg: 260,     // where the wind comes from (270 = westerly, pushing clouds east); clouds, rain, dust and snow follow it
      windSpeed: 1.0,       // drift speed (stylised: scaled with the zoom so it reads at every distance)
      clouds: true,
      cloudCover: 1.0,      // multiplies the climate's cloud cover (0 = clear skies, 2 = overcast)
      cloudSize: 1.0,
      cloudGrowth: 1.0,     // how much clouds grow as you zoom out, so they still read on the whole-continent view
      cloudHeightKm: 45,    // cloud base height (map km, elevation is exaggerated)
      cloudOpacity: 1.0,    // 1 = solid puffs (they shrink away instead of fading, so overlaps never show)
      cloudParting: 0.7,    // clouds part around the centre of the screen so they never hide what you look at
      hideBelowKm: 320,     // clouds fade out entirely below this camera distance (0 = never); their shadows stay
      closeFade: 1.0,       // clouds near the camera fade out and thin as you zoom in
      cloudShadows: 0.5,    // cloud shadows on land and sea (drift with the clouds)
      storms: 1.0,          // tropical wet-season build-ups and east-coast summer storms (towers, anvils, dark bases)
      lightning: 1.0,       // brief flashes inside storm cells (rate-limited)
      rainShafts: 1.0,      // translucent rain curtains under storm cells
      fronts: 1.0,          // winter cold-front cloud bands sweeping across the south
      cyclone: true,        // a tropical cyclone offshore (Coral Sea / Pilbara coast) in the wet season
      cycloneSize: 1.0,
      seaFog: 0.8,          // morning low cloud and sea fog on the coasts (more in the cool months)
      valleyMist: 0.7,      // morning mist pooled in wet hill-country valleys
      dust: 0.7,            // dust haze and billowing dust over the dry interior (spring and summer afternoons)
      dustDevils: 10,       // willy-willies in the desert, close zoom only
      snowfall: 1.0,        // falling snow over the Alps and Tasmanian highlands in winter, close zoom only
      birds: 1.0,           // flocks gliding at mid / close zoom (V formations and loose murmurations)
      eagle: true,          // a wedge-tailed eagle circling over the outback
      bushfireSmoke: false, // summer bushfire smoke plumes drifting downwind
      smokePlumes: 4,
      // --- polish --- weather patterns (the hub feeds named regimes and shocks in: see hub/weather/)
      stormSize: 0.5,       // how much a storm cell swells into a tower (was a fixed 0.25)
      heatHaze: 1.0,        // pale shimmering haze over country in a heatwave or fire weather
      frost: 1.0,           // frost on the ground under a frost regime (strongest in the morning)
    },
    // --- end weather agent ---
    camera: {
      minDistKm: 60,
      maxDistKm: 7500,
      tiltNearDeg: 38,      // camera angle above the horizon when zoomed in
      tiltFarDeg: 72,       // ... and when zoomed out
      fovDeg: 35,
      panSpeed: 1.0,
      zoomSpeed: 1.0,
      smoothing: 0.18,
      edgeScroll: false,
      trackpadPan: false,   // off = scrolling always zooms (mouse wheel and trackpad); on = two-finger scroll pans, pinch zooms
      trackpadRotate: true, // Safari: two-finger twist on a trackpad rotates the map
    },
    labels: { states: true, regions: true, cities: true, stateFadeKm: 700, cityFadeKm: 1300 },
    // --- polish --- detailTextures: close-zoom photo detail on the ground (one 5 MB texture array, loaded on demand; off on Low:
    // window.oz.setQuality("low" | "medium" | "high")). The map also drops it by itself if frames stay slow.
    quality: { maxPixelRatio: 1.5, shadowMapSize: 2048, antialias: true, detailTextures: true },
    ui: {
      panel: "rgba(18, 28, 44, 0.78)", edge: "rgba(255, 236, 200, 0.25)", accent: "#f2b632", ink: "#fff8ea",
      displayFont: "Georgia, serif", bodyFont: "\"Segoe UI\", system-ui, sans-serif", labelStyle: "plain",
    },
  },

  presets: {
    /* Option A: "Sunlit Atlas" - warm, saturated, Civ-like board with crisp golden light */
    A: {
      label: "A - Sunlit Atlas",
    },

    /* Option B: "Painted Outback" - muted, pastel, watercolour feel, softer light, stronger state colours */
    B: {
      label: "B - Painted Outback",
      palette: {
        desert: "#d98a62", scrub: "#cdb68a", farmland: "#dcc98c", farmlandWet: "#a9c08a", farmlandAlt: "#c4ad7a",
        bush: "#86a77a", tropical: "#6fa883", tropicalDry: "#b8b483", alpine: "#9aa596", coast: "#efe3c0",
        oceanShallow: "#9fdfd8", oceanMid: "#6fb3cf", oceanDeep: "#3f6f9f", reef: "#c8f5ec", border: "#ffffff",
      },
      biomes: { softness: 0.09, zoneNoise: 0.05, colourVariation: 0.03, patchwork: 0.3 },
      terrain: { elevationExaggeration: 20, stateWash: 0.14, borderTint: 0.55, borderBandKm: 70, roughness: 1.0 },
      borders: { width: 5, opacity: 0.95 },
      trees: { density: 0.8, scale: 1.1 },
      ocean: { waveStrength: 0.25, shine: 0.35, foamWidthKm: 14 },
      lighting: { timeOfDay: 12.5, sunIntensity: 2.2, ambient: 1.6, sunWarmth: 0.2, exposure: 1.05, fogDensity: 0.9 },
    },

    /* Option C: "Tabletop Low-Poly" - faceted terrain, punchier relief, bold colours, late-afternoon light */
    C: {
      label: "C - Tabletop Low-Poly",
      palette: {
        desert: "#d4552b", scrub: "#c79a45", farmland: "#e0bb3e", farmlandWet: "#7fbf3f", farmlandAlt: "#b98a2e",
        bush: "#3f8a3a", tropical: "#1f9a52", tropicalDry: "#a3a83a", alpine: "#6f8a6a", coast: "#f2dc9a",
        oceanShallow: "#38d6d0", oceanMid: "#1d86d0", oceanDeep: "#0b2f6b", border: "#ffe08a",
      },
      biomes: { softness: 0.025, zoneNoise: 0.09, colourVariation: 0.09, patchwork: 0.9, patchSizeKm: 9, duneStreaks: 0.9 },
      terrain: { elevationExaggeration: 42, flatShading: true, borderTint: 0.3, roughness: 0.85 },
      trees: { density: 1.2, scale: 1.25, clumping: 0.85 },
      rocks: { density: 1.4, scale: 1.3 },
      cities: { scale: 1.2, towerHeightKm: 7.5 },
      ocean: { waveStrength: 0.8, shine: 1.0 },
      lighting: { timeOfDay: 16.3, month: 4, sunIntensity: 3.4, ambient: 0.9, sunWarmth: 0.9, exposure: 1.0 },
    },

    /* Option D: "Vassalia Tabletop" - matches the Vassalia board: raised land carved into territories by dark grooves,
       muted golden ground with grain and swales, red-roofed hamlets, grey stone peaks, country roads, Aegean sea,
       cream name plaques and the burgundy-and-gold interface. */
    D: {
      label: "D - Vassalia Tabletop",
      palette: {
        desert: "#cf9f74", scrub: "#c3b07c", farmland: "#d3c590", farmlandWet: "#a8b47c", farmlandAlt: "#c6b585",
        bush: "#809b66", tropical: "#789c6c", tropicalDry: "#aaa878", alpine: "#8c9576", coast: "#ede1c0", urban: "#d0c7ae",
        saltLake: "#f1ebdc", freshLake: "#5d9fa6", river: "#5d9fa6",
        oceanShallow: "#62b3ad", oceanMid: "#2f7f8f", oceanDeep: "#16405f", reef: "#8fd6c4", foam: "#f6ead0",
        border: "#6a5a48", earth: "#7a6a55", road: "#ebe0c2", fog: "#a9bab8", hemiSky: "#e6eef1", hemiGround: "#6d5d47", stateLine: "#6b4e3c", rockFace: "#9a6448",
        stateColours: { WA: "#c9a65b", NT: "#b5532d", SA: "#8f2a3a", QLD: "#7a1f2a", NSW: "#2f7f8f", VIC: "#23406b", TAS: "#1f5a3a", ACT: "#e8d9b8" },
      },
      biomes: { landSat: 0.82, landDim: 0.95, grain: 0.06, patchwork: 0.45, patchSizeKm: 4, softness: 0.08, zoneNoise: 0.07, duneStreaks: 0.35, colourVariation: 0.03 },
      terrain: { elevationExaggeration: 18, landLift: 1.2, coastCliff: true, regions: true, regionSource: "sa3", regionSpacingKm: 330,
                 grooveKm: 9, grooveDepth: 0.5, grooveDark: 0.35, stateWash: 0, borderTint: 0.12, borderBandKm: 14, roughness: 0.95,
                 reliefShade: 0.85, reliefFar: 7, rockTexture: 0.8, mottle: 0.14, detailHeight: 2.2, bump: 0.8,
                 lineStyle: "soft", territoryLinePx: 1.8, territoryLineDark: 0.28, stateLinePx: 3.0, stateLineAlpha: 0.85, stateLineHalo: 0.08 },
      borders: { width: 1.2, opacity: 0, rivers: true, riverWidth: 1.8, roads: true, roadWidth: 1.1 },
      trees: { density: 1.25, scale: 1.35, clumping: 0.85, fadeStartKm: 750, fadeEndKm: 1500,
               /* flora agent */ canopy: 1.0, canopyMax: 75000, canopyFadeStartKm: 340, canopyFadeEndKm: 680, tufts: 1.0, tuftMax: 15000, tuftFadeInKm: 430, tuftFadeOutKm: 4600, tuftGrowth: 1.5 },
      rocks: { density: 0.8, peaks: 150, peakMinM: 620, peakSpacingKm: 38, peakScale: 0.7,
               /* landmarks agent */ ridgePeaks: 750, ridgeMinM: 280, ridgeProminenceM: 130, ridgeSpacingKm: 16, ridgeScale: 0.6, rangeIcons: true, rangeIconScale: 1.0 },
      cities: { hamlets: 4200, scale: 1.2,
                /* cities agent */ metroTowers: 150, brisbaneTowers: 85, capitalTowers: 45, cityTowers: 12, suburbs: 1300, midrises: 1.0, cranes: 7, townBlocks: 14,
                houseFade: 0.7, townFade: 0.85, midFade: 0.85, detailFade: 0.6, windowBands: 1.0, streetTrees: 0.55, jacarandas: 1.0, lawnColour: "#a9ad80", pavingColour: "#c4bba6",
                fadeStartKm: 1100, fadeEndKm: 2000, roofColours: ["#b4532d", "#9a4426", "#c46a4a", "#55606b", "#8a5a3a"],
                /* landmarks agent */ heroSkyline: { enabled: true, capitals: true, size: 1.0, growth: 1.0 } },
      /* landmarks agent */ landmarks: { showNewLandmarks: true, showReef: true, heroIcons: true, heroScale: 1.0, heroGrowth: 1.0, farFadeKm: 2600, showCanyons: true, showOutbackLandmarks: true, showBigThings: true, showCoastLandmarks: true, showRockClusters: true, rockClusters: 32, rockClusterSize: 1.0 },
      /* landmarks agent */ outback: { lakes: true, lakeShimmer: 1.0, saltPink: 0.8, animals: true, billabongs: 500, dunes: 1100, termites: 1500, boabs: 700, mesas: 130, camels: 100, bores: 340, scale: 1.0, growth: 0.6, fadeScale: 1.0 },
      /* landmarks agent */ rural: { pastures: true, paddocks: 1500, stations: true, stationCount: 180, stationSpacingKm: 50, scale: 1.0, animalScale: 1.0, fadeStartKm: 280, fadeEndKm: 520,
                                    /* flora agent */ farmTiles: 12000, farmScale: 1.2, farmFadeStartKm: 400, farmFadeEndKm: 800 },
      /* flora agent */ flora: { enabled: true, followSeason: true, showMonth: 10, jacarandas: 2800, flameTrees: 500, tropicalFlowers: 900, autumnTrees: 1700, wattle: 6000, bottlebrush: 5000, desertPea: 2200, wildflowers: 6500, scale: 1.0, carpetScale: 1.0, carpetGrowth: 0.6, carpetFade: 0.8, fadeStartKm: 520, fadeEndKm: 1050 },
      /* crops agent */ crops: { enabled: true, density: 1.2, scale: 1.0, grainBlocks: 11000, caneHeight: 0.15, waterShine: 1.1, caneTrains: 60, buildings: 1.0, buildingFadeStartKm: 260, buildingFadeEndKm: 400, machineFadeStartKm: 130, machineFadeEndKm: 230 },
      /* flora agent */ vineyards: { enabled: true, density: 1.4, riverland: true, otherStates: true, wineries: 1.0, scale: 1.0, fadeStartKm: 650, fadeEndKm: 1200 },
      ocean: { waveStrength: 0.55, shine: 0.9, caustics: 1, glitter: 1, foamWidthKm: 8, depthFalloffM: 1400, reefs: 0.5,
               /* ocean agent */ foamLines: 0.8, whitecaps: 0.35, currents: 0.6, reflection: 0.7, reefShimmer: 0.6, shelfLine: 0.45, moonPath: 1.0, edgeFadeKm: 450 },
      lighting: { timeOfDay: 14.8, month: 3, sunIntensity: 2.6, ambient: 1.0, sunWarmth: 0.55, exposure: 1.05, fogTint: 1, fogDensity: 0.55, fill: 0.35,
                  /* weather agent */ skyDome: true, goldenHour: 1.0, blueHour: 1.0, skyGlow: 1.0, stars: 0.8 },
      /* weather agent */ weather: { enabled: true, windFromDeg: 260, windSpeed: 1.0, cloudCover: 0.5, cloudSize: 0.75, cloudGrowth: 0.6, cloudOpacity: 1.0, cloudParting: 0.85,
                                    cloudShadows: 0.45, storms: 1.0, lightning: 1.0, rainShafts: 1.0, fronts: 1.0, cyclone: true, seaFog: 0.8, valleyMist: 0.7, dust: 0.6, dustDevils: 10, snowfall: 1.0, birds: 1.0, eagle: true, bushfireSmoke: false },
      camera: { tiltNearDeg: 42, tiltFarDeg: 64, fovDeg: 34 },
      // --- transport agent ---
      transport: { highwayColour: "#958d7d", highwayLine: "#efe3c0", highwayShoulder: "#d6c9a8", railColour: "#2c2a28", ballastColour: "#8a7a64", sleeperColour: "#4a3a28", highwayOpacity: 0.8 },
      // --- end transport agent ---
      // --- water agent --- softened to the Vassalia palette
      water: { riverColour: "#5a979c", murkyColour: "#6f9283", tropicalColour: "#5a958c", bankColour: "#a9b68e", redGums: 0.5, riparianColour: "#7a9462", riparian: 0.55,
               sandColour: "#efe3c3", wetSandColour: "#cdbb94", cliffColour: "#a08466", platformColour: "#ab9f8a", mangroveColour: "#5a7350", turbidColour: "#86a088",
               reefLagoonColour: "#78c4b6", reefFlatColour: "#8a9272", reefCoralColour: "#937468", reefHalo: 0.75 },
      wildlife: { scale: 1.0, growth: 0.5 },
      // --- end water agent ---
      // --- end transport agent ---
      ui: {
        panel: "rgba(74, 20, 26, 0.92)", edge: "rgba(201, 166, 91, 0.6)", accent: "#c9a65b", ink: "#f6ead0",
        displayFont: "\"Cinzel\", Georgia, serif", bodyFont: "\"Alegreya Sans\", \"Segoe UI\", sans-serif", labelStyle: "pills",
      },
    },
  },
};
