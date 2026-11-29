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
      density: 1.0,         // multiplier
      maxCount: 90000,
      scale: 1.0,
      fadeStartKm: 450,     // trees shrink away between start and end camera distance
      fadeEndKm: 900,
      clumping: 0.7,        // 0 = even scatter, 1 = forest clumps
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
    },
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
    },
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
    quality: { maxPixelRatio: 1.5, shadowMapSize: 2048, antialias: true },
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
      terrain: { elevationExaggeration: 14, landLift: 1.2, coastCliff: true, regions: true, regionSource: "sa3", regionSpacingKm: 330,
                 grooveKm: 9, grooveDepth: 0.5, grooveDark: 0.35, stateWash: 0, borderTint: 0.12, borderBandKm: 14, roughness: 0.95,
                 reliefShade: 0.85, reliefFar: 7, rockTexture: 0.8, mottle: 0.14,
                 lineStyle: "soft", territoryLinePx: 1.8, territoryLineDark: 0.28, stateLinePx: 3.0, stateLineAlpha: 0.85, stateLineHalo: 0.08 },
      borders: { width: 1.2, opacity: 0, rivers: true, riverWidth: 1.8, roads: true, roadWidth: 1.1 },
      trees: { density: 1.25, scale: 1.35, clumping: 0.85, fadeStartKm: 750, fadeEndKm: 1500 },
      rocks: { density: 0.8, peaks: 150, peakMinM: 620, peakSpacingKm: 38, peakScale: 1.25,
               /* landmarks agent */ ridgePeaks: 750, ridgeMinM: 280, ridgeProminenceM: 130, ridgeSpacingKm: 16, ridgeScale: 1.1, rangeIcons: true, rangeIconScale: 1.0 },
      cities: { roofs: true, hamlets: 4200, scale: 1.2, metroTowers: 40, brisbaneTowers: 26, capitalTowers: 10, suburbs: 300,
                fadeStartKm: 1100, fadeEndKm: 2000, roofColours: ["#b4532d", "#9a4426", "#c46a4a", "#55606b", "#8a5a3a"],
                /* landmarks agent */ heroSkyline: { enabled: true, capitals: true, size: 1.0, growth: 1.0 } },
      /* landmarks agent */ landmarks: { showNewLandmarks: true, showReef: true, heroIcons: true, heroScale: 1.0, heroGrowth: 1.0, farFadeKm: 2600, showCanyons: true, showOutbackLandmarks: true, showBigThings: true, showCoastLandmarks: true, showRockClusters: true, rockClusters: 32, rockClusterSize: 1.0 },
      /* landmarks agent */ outback: { lakes: true, lakeShimmer: 1.0, saltPink: 0.8, animals: true, billabongs: 500, dunes: 1100, termites: 1500, boabs: 700, mesas: 130, camels: 100, bores: 340, scale: 1.0, growth: 0.6, fadeScale: 1.0 },
      /* landmarks agent */ rural: { pastures: true, paddocks: 1500, stations: true, stationCount: 180, stationSpacingKm: 50, scale: 1.0, animalScale: 1.0, fadeStartKm: 280, fadeEndKm: 520 },
      ocean: { waveStrength: 0.55, shine: 0.9, caustics: 1, glitter: 1, foamWidthKm: 8, depthFalloffM: 1400, reefs: 0.5,
               /* ocean agent */ foamLines: 0.8, whitecaps: 0.35, currents: 0.6, reflection: 0.7, reefShimmer: 0.6, shelfLine: 0.45, moonPath: 1.0, edgeFadeKm: 450 },
      lighting: { timeOfDay: 14.8, month: 3, sunIntensity: 2.6, ambient: 1.0, sunWarmth: 0.55, exposure: 1.05, fogTint: 1, fogDensity: 0.55, fill: 0.35 },
      camera: { tiltNearDeg: 42, tiltFarDeg: 64, fovDeg: 34 },
      // --- transport agent ---
      transport: { highwayColour: "#958d7d", highwayLine: "#efe3c0", highwayShoulder: "#d6c9a8", railColour: "#2c2a28", ballastColour: "#8a7a64", sleeperColour: "#4a3a28", highwayOpacity: 0.8 },
      // --- end transport agent ---
      ui: {
        panel: "rgba(74, 20, 26, 0.92)", edge: "rgba(201, 166, 91, 0.6)", accent: "#c9a65b", ink: "#f6ead0",
        displayFont: "\"Cinzel\", Georgia, serif", bodyFont: "\"Alegreya Sans\", \"Segoe UI\", sans-serif", labelStyle: "pills",
      },
    },
  },
};
