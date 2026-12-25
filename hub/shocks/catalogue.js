// The shocks, as data (shocks catalogue v1.1). A new shock is content here, not code in the roller.
//
// Each shock:
//   id, title, cat (seasonal | rare | bio | economic | good), tone (bad | good | mixed), fx (map effect), icon
//   places      where it can land. A place: { id, name, state, zone (weather zone), lon, lat, sites: [site ids it touches], urban }
//   p(ctx, place)        chance of one starting at that place this month (before difficulty and pacing)
//   tiers(ctx, place)    weights for minor / major / severe
//   tier.<name>          { months, radiusKm, engine: { id, mag } (an engine event) or custom: { shape, effects },
//                          commodity: [[item, pct, months]], supply (a supply shock the Bank may look through) }
//                        Only tiers with `engine` or `custom` move the national economy (the catalogue's tier
//                        rule: minor events stay local).
//   sites       { siteId: change in that business's activity while a major event is active } (x0.35 minor, x1.6 severe)
//   headlines   per tier; {place} {name} {state} are filled in
//   why         the first-year economics idea, in a sentence or two (the ticker's "why")
//   chain       cause -> effect steps for the Observe explainer
//   beats       follow-up news: { after (months), headline, why, tier (minimum) }
//   treasury, rba   response cards offered for a major or severe event, cheapest first (see responses.js)
//
// Rates are starting calibrations (cal), tuned with tools/calibrate-shocks.mjs against section 8 of the catalogue.

const P = (id, name, state, zone, lon, lat, extra = {}) => ({ id, name, state, zone, lon, lat, sites: [], ...extra });
const NATIONAL = [{ id: "national", name: "Australia", state: "national", zone: null, lon: 134.5, lat: -25.5, sites: [] }];

export const PLACES = {
  fire: [
    P("blueMountains", "the Blue Mountains", "NSW", "nswCoast", 150.31, -33.71, { w: 1.2 }),
    P("southCoast", "the New South Wales South Coast", "NSW", "nswCoast", 150.05, -35.95, { w: 1 }),
    P("snowy", "the Snowy Mountains", "NSW", "alpine", 148.55, -36.35, { sites: ["mountainside"], w: 1 }),
    P("canberra", "the ranges west of Canberra", "ACT", "alpine", 148.92, -35.52, { w: 0.6 }),
    P("otways", "the Otways", "VIC", "vicCoast", 143.75, -38.62, { sites: ["restaurants"], w: 1 }),
    P("gippsland", "East Gippsland", "VIC", "vicCoast", 148.45, -37.45, { w: 1.1 }),
    P("adelaideHills", "the Adelaide Hills", "SA", "riverland", 138.85, -34.95, { sites: ["vineyard"], w: 0.9 }),
    P("perthHills", "the Perth Hills", "WA", "swWA", 116.25, -32.0, { w: 0.9 }),
    P("huon", "southern Tasmania", "TAS", "tas", 146.85, -42.95, { w: 0.6 }),
    P("downs", "the Darling Downs", "QLD", "qldInland", 151.0, -27.45, { sites: ["kurrajong"], w: 0.7 }),
    P("kakadu", "the Top End", "NT", "topEnd", 132.6, -13.2, { w: 0.5, remote: true }),
  ],
  flood: [
    P("lismore", "the Northern Rivers", "NSW", "nswCoast", 153.28, -28.81, { w: 1.2 }),
    P("brisbane", "Brisbane and Ipswich", "QLD", "qldCoast", 152.95, -27.52, { w: 1.1, urban: true }),
    P("townsville", "Townsville", "QLD", "qldCoast", 146.8, -19.3, { w: 0.9 }),
    P("hawkesbury", "the Hawkesbury–Nepean valley", "NSW", "nswCoast", 150.75, -33.6, { w: 0.9, urban: true }),
    P("condamine", "the Condamine", "QLD", "qldInland", 151.2, -27.25, { sites: ["kurrajong"], w: 0.8 }),
    P("murray", "the Murray in the Riverland", "SA", "riverland", 140.72, -34.2, { sites: ["vineyard"], w: 0.5, winter: true }),
    P("goulburn", "the Goulburn Valley", "VIC", "vicCoast", 145.4, -36.38, { w: 0.6, winter: true }),
    P("fitzroy", "the Fitzroy Valley", "WA", "topEnd", 125.57, -18.19, { w: 0.5, remote: true }),
    P("katherine", "Katherine", "NT", "topEnd", 132.27, -14.47, { w: 0.4, remote: true }),
  ],
  cyclone: [
    P("hedland", "Port Hedland", "WA", "pilbara", 118.6, -20.31, { sites: ["mine"], w: 1.1, heading: 150, ore: true }),
    P("karratha", "Karratha and Dampier", "WA", "pilbara", 116.85, -20.74, { sites: ["mine"], w: 0.9, heading: 160, ore: true }),
    P("broome", "Broome", "WA", "pilbara", 122.23, -17.96, { w: 0.6, heading: 140 }),
    P("darwin", "Darwin", "NT", "topEnd", 130.84, -12.46, { w: 0.7, heading: 200, urban: true }),
    P("cairns", "Cairns", "QLD", "qldCoast", 145.77, -16.92, { w: 1, heading: 235 }),
    P("whitsundays", "Mackay and the Whitsundays", "QLD", "qldCoast", 149.19, -21.14, { w: 1, heading: 225, coal: true }),
  ],
  hail: [
    P("sydney", "Sydney", "NSW", "nswCoast", 151.0, -33.85, { urban: true, w: 1 }),
    P("brisbaneCity", "Brisbane", "QLD", "qldCoast", 153.02, -27.47, { urban: true, w: 1 }),
    P("melbourne", "Melbourne", "VIC", "vicCoast", 144.96, -37.81, { urban: true, w: 0.9 }),
    P("adelaide", "Adelaide", "SA", "riverland", 138.6, -34.93, { urban: true, w: 0.7 }),
    P("canberraCity", "Canberra", "ACT", "alpine", 149.13, -35.28, { urban: true, w: 0.6 }),
    P("riverlandVines", "the Riverland vineyards", "SA", "riverland", 140.75, -34.17, { sites: ["vineyard"], w: 0.8 }),
    P("downsCrops", "the Darling Downs", "QLD", "qldInland", 151.26, -27.18, { sites: ["kurrajong"], w: 0.8 }),
  ],
  drought: [
    P("qldInland", "the Darling Downs and inland Queensland", "QLD", "qldInland", 149.3, -26.6, { sites: ["kurrajong"], r: 420 }),
    P("nswInland", "inland New South Wales", "NSW", "nswCoast", 146.8, -32.6, { r: 430 }),
    P("murrayBasin", "the Riverland and the Mallee", "SA", "riverland", 141.2, -34.6, { sites: ["vineyard"], r: 300 }),
    P("wheatbelt", "the Western Australian wheatbelt", "WA", "swWA", 117.8, -31.4, { r: 300 }),
  ],
  quake: [
    P("newcastle", "Newcastle", "NSW", "nswCoast", 151.78, -32.93, { urban: true, w: 1 }),
    P("adelaideQ", "Adelaide", "SA", "riverland", 138.6, -34.93, { urban: true, w: 1 }),
    P("meckering", "the wheatbelt east of Perth", "WA", "swWA", 117.0, -31.63, { w: 1.5, remote: true }),
    P("tennant", "Tennant Creek", "NT", "centre", 134.19, -19.65, { w: 1.5, remote: true }),
    P("woodsPoint", "the Victorian high country", "VIC", "vicCoast", 146.25, -37.5, { w: 1.2, remote: true }),
    P("snowyQ", "the Snowy Mountains", "NSW", "alpine", 148.62, -36.42, { sites: ["mountainside"], w: 0.6, remote: true }),
  ],
  mice: [
    P("riverina", "the Riverina and the Central West", "NSW", "nswCoast", 147.4, -33.6),
    P("downsMice", "the Darling Downs", "QLD", "qldInland", 150.9, -27.4, { sites: ["kurrajong"] }),
    P("mallee", "the Mallee", "VIC", "riverland", 142.3, -35.4, { sites: ["vineyard"] }),
  ],
  locusts: [
    P("bourke", "western New South Wales", "NSW", "nswCoast", 146.0, -30.5, { heading: 150 }),
    P("channel", "the Channel Country", "QLD", "qldInland", 143.5, -26.0, { heading: 120, sites: ["kurrajong"] }),
    P("flinders", "the north of South Australia", "SA", "riverland", 138.8, -32.2, { heading: 135, sites: ["vineyard"] }),
  ],
  ports: [
    P("botany", "Port Botany", "NSW", null, 151.24, -33.99, { urban: true }),
    P("melbPort", "the Port of Melbourne", "VIC", null, 144.9, -37.85, { urban: true }),
    P("brisPort", "the Port of Brisbane", "QLD", null, 153.17, -27.38, { urban: true }),
    P("fremantle", "Fremantle", "WA", null, 115.74, -32.05, { urban: true }),
  ],
  grid: [
    P("sa", "South Australia", "SA", "riverland", 138.6, -34.93, { w: 1.3 }),
    P("vic", "Victoria", "VIC", "vicCoast", 144.96, -37.81, { w: 1, sites: ["restaurants"] }),
    P("nsw", "New South Wales", "NSW", "nswCoast", 151.2, -33.87, { w: 1 }),
    P("qld", "south-east Queensland", "QLD", "qldCoast", 153.02, -27.47, { w: 1 }),
  ],
  heat: [
    P("seHeat", "the south-east", "VIC", "vicCoast", 144.0, -36.0, { sites: ["restaurants", "vineyard"], r: 500 }),
    P("nswHeat", "New South Wales", "NSW", "nswCoast", 148.5, -32.5, { r: 450 }),
    P("waHeat", "the Pilbara", "WA", "pilbara", 118.5, -22.0, { sites: ["mine"], r: 400 }),
  ],
  fmd: [P("roma", "the Roma saleyards", "QLD", "qldInland", 148.79, -26.57, { sites: ["kurrajong"] }), P("wagga", "the Wagga Wagga saleyards", "NSW", "nswCoast", 147.37, -35.12), P("gippslandDairy", "a Gippsland dairy district", "VIC", "vicCoast", 146.3, -38.2)],
  cities: [P("sydneyC", "Sydney", "NSW", null, 151.21, -33.87, { urban: true }), P("melbourneC", "Melbourne", "VIC", null, 144.96, -37.81, { urban: true })],
  pilbara: [P("pilbaraOre", "the Pilbara", "WA", "pilbara", 118.2, -22.3, { sites: ["mine"] })],
  wine: [P("renmark", "the Riverland", "SA", "riverland", 140.75, -34.17, { sites: ["vineyard"] })],
  snow: [P("jindabyne", "the Snowy Mountains", "NSW", "alpine", 148.42, -36.42, { sites: ["mountainside"] })],
  frost: [P("renmarkFrost", "the Riverland", "SA", "riverland", 140.75, -34.17, { sites: ["vineyard"] }), P("downsFrost", "the Darling Downs", "QLD", "qldInland", 151.26, -27.18, { sites: ["kurrajong"] })],
  grain: [P("grainBelt", "the eastern grain belt", "NSW", "nswCoast", 148.6, -31.4, { r: 480, sites: ["kurrajong"] })],
};

// Cyclone names in the Bureau's style, all invented (the catalogue: never a real name for an in-game event).
export const CYCLONE_NAMES = ["Marlo", "Tessa", "Odin", "Wirra", "Callan", "Niamh", "Banjo", "Kirra", "Elroy", "Sunny", "Darcy", "Mirri", "Otis", "Pia", "Rafferty", "Senna", "Tully", "Vance", "Yindi", "Zali"];

const ensoMult = (ctx, nino, nina) => (ctx.enso > 0 ? nino : ctx.enso < 0 ? nina : 1);
const inMonths = (ctx, list) => list.includes(ctx.month);

export const SHOCKS = [
  // ------------------------------------------------------------------ seasonal core
  {
    id: "bushfire", title: "Bushfire", cat: "seasonal", tone: "bad", fx: "fire", icon: "🔥", places: PLACES.fire,
    // fire weather (season x dryness x heat) from the weather layer, times the fuel that has built up there
    p: (ctx, pl) => 0.085 * (pl.w || 1) * Math.pow(ctx.zone(pl.zone).fire, 1.6) * (0.5 + ctx.fuel(pl.id)) * ensoMult(ctx, 1.25, 0.8),
    tiers: (ctx, pl) => {
      const z = ctx.zone(pl.zone), hot = z.fire * (0.5 + ctx.fuel(pl.id)), guard = ctx.programs.has("hazardReduce") ? 0.65 : 1, res = 1 - ctx.resilience(pl.id);
      return pl.remote ? { minor: 1 } : { minor: 0.72, major: 0.26 * hot * guard * res * 1.5, severe: 0 };
    },
    tier: {
      minor: { months: 1, radiusKm: 35 },
      major: { months: 2, radiusKm: 80, engine: { id: "bushfires", mag: 0.55 }, supply: true },
    },
    sites: { mountainside: -0.5, restaurants: -0.55, vineyard: -0.3, kurrajong: -0.1 },
    headlines: {
      minor: ["Grass and scrub fires burn near {place}; roads closed", "Fire crews hold a blaze on the edge of {place}"],
      major: ["Emergency warning for {place} as fire jumps containment lines", "Towns evacuated as bushfire tears through {place}", "Homes lost in {place}; the summer trade is gone"],
    },
    why: "A bushfire is a local supply shock: it destroys buildings and empties a region in its busiest season. The nation barely notices it in GDP, but for the region it is the whole economy.",
    chain: ["Hot, dry weather and heavy fuel", "Fire closes roads and towns", "Visitors stay away for the season", "Local firms lose their busiest months", "Rebuilding lifts building work later"],
    beats: [
      { after: 1, tier: "major", headline: "Cafes and motels in {place} sit empty in peak season as smoke lingers", why: "Tourism is spending that can go somewhere else. Visitors who cancel do not come back later in the year; they holiday elsewhere." },
      { after: 4, tier: "major", headline: "Builders pour into {place} as the rebuild begins", why: "Rebuilding counts as new production, so measured GDP rises. The community is still poorer than before the fire: GDP measures activity, not wealth." },
    ],
    treasury: ["none", "drfa", "payments", "rebuildBetter"], rba: [],
  },
  {
    id: "flood", title: "Flood", cat: "seasonal", tone: "bad", fx: "flood", icon: "🌊", places: PLACES.flood,
    p: (ctx, pl) => {
      const z = ctx.zone(pl.zone), season = pl.winter ? inMonths(ctx, [6, 7, 8, 9, 10]) : pl.zone === "topEnd" ? inMonths(ctx, [12, 1, 2, 3]) : inMonths(ctx, [12, 1, 2, 3]) ? 1 : inMonths(ctx, [4, 5, 11]) ? 0.4 : 0.12;
      return 0.075 * (pl.w || 1) * (season === true ? 1 : +season) * Math.pow(Math.max(0, z.rain + 0.15), 1.5) * (0.35 + 1.1 * z.soil);
    },
    tiers: (ctx, pl) => {
      const z = ctx.zone(pl.zone), wet = z.soil * Math.max(0.2, z.rain), res = 1 - ctx.resilience(pl.id);
      return pl.remote ? { minor: 0.85, major: 0.15 } : { minor: 0.7, major: 0.5 * wet * res + 0.05, severe: 0 };
    },
    tier: {
      minor: { months: 1, radiusKm: 40 },
      major: { months: 2, radiusKm: 90, engine: { id: "floods", mag: 0.55 }, supply: true },
    },
    sites: { kurrajong: -0.35, vineyard: -0.4, restaurants: -0.1, mine: -0.05 },
    headlines: {
      minor: ["Roads cut and paddocks under water around {place}", "Minor flooding at {place} after days of rain"],
      major: ["Thousands evacuate as the river peaks at {place}", "{place} under water: highway and rail cut for weeks", "Flood emergency in {place}; crops and stock lost"],
    },
    why: "A flood cuts output now, then the rebuild adds to it. Measured GDP can end up higher than before, yet the region has lost homes, roads and stock. Spending to replace what was destroyed is not a gain.",
    chain: ["Saturated ground and heavy rain", "Rivers break their banks", "Farms, roads and rail are cut", "Fruit and vegetable prices jump", "Rebuilding lifts construction for a year or more"],
    beats: [
      { after: 1, tier: "major", headline: "Fruit and vegetable prices jump after crops are flattened", why: "Less produce reaches the shops while people want to buy as much as before, so the price rises. That is a fall in supply." },
      { after: 5, tier: "major", headline: "Rebuild spending lifts growth in {state}, but are we any richer?", why: "The \"broken window\" argument: replacing what was lost shows up as activity, but the money could have built something new instead." },
    ],
    treasury: ["none", "drfa", "payments", "rebuildBetter"], rba: [],
  },
  {
    id: "cyclone", title: "Tropical cyclone", cat: "seasonal", tone: "bad", fx: "cyclone", icon: "🌀", places: PLACES.cyclone, named: true,
    p: (ctx, pl) => 0.21 * (pl.w || 1) * ctx.zone(pl.zone).cyc,
    tiers: () => ({ minor: 0.62, major: 0.33, severe: 0.05 }),
    tier: {
      minor: { months: 1, radiusKm: 150 },
      major: { months: 1, radiusKm: 220, engine: { id: "cyclone", mag: 0.6 }, supply: true },
      severe: { months: 2, radiusKm: 280, engine: { id: "cyclone", mag: 1.25 }, supply: true },
    },
    commodityAt: (pl, tier) => (tier === "minor" ? [] : pl.ore ? [["ironOre", tier === "severe" ? 8 : 4, 2]] : pl.coal ? [["coal", tier === "severe" ? 10 : 5, 3]] : []),
    sites: { mine: -0.45, kurrajong: -0.05 },
    headlines: {
      minor: ["Cyclone {name} crosses the coast near {place} as a category 2", "{place} battens down as Cyclone {name} passes"],
      major: ["Severe Tropical Cyclone {name} hits {place}: port shut, ships sent to sea", "Category 4 Cyclone {name} crosses at {place}"],
      severe: ["Category 5 Cyclone {name} devastates {place}", "{place} in ruins after Cyclone {name}, the strongest in decades"],
    },
    why: "When a cyclone shuts the Pilbara ports, the world loses part of its iron ore supply for a while, so the price rises. Australia sells less ore but at a better price, which softens the blow.",
    whyAt: (pl) => (pl.ore ? null : "A cyclone destroys homes, crops and roads in a few hours. Output falls first, then rises above normal while everything is rebuilt. The rebuilding counts as growth, though the region is no richer than before the storm."),
    chainAt: (pl) => (pl.ore ? null : ["Warm seas in the northern wet season", "Homes, crops and roads are wrecked", "Local output and tourism stop", "Insurance and disaster money arrive", "A rebuilding boom lifts local jobs"]),
    chain: ["Warm seas in the northern wet season", "Ports close and ships are sent to sea", "Exports stop for days or weeks", "World prices rise on the lost supply", "Shipments catch up once the port reopens"],
    beats: [
      { after: 1, tier: "major", ore: true, headline: "Iron ore jumps as Pilbara shipments stall", why: "Australia supplies more than half the world's seaborne iron ore. When supply from the dominant seller falls, the world price rises." },
      // What follows depends on where it crossed: bananas and cane are far north Queensland, cane and coal are Mackay, and the Kimberley and the Top End grow neither.
      { after: 1, tier: "major", places: ["cairns"], headline: "Banana and sugar prices climb after Cyclone {name}", why: "More than nine in ten Australian bananas grow in far north Queensland, around Tully and Innisfail, so one storm there can move the price in every supermarket." },
      { after: 1, tier: "major", places: ["whitsundays"], headline: "Cane growers around Mackay count the cost of Cyclone {name}", why: "Mackay is one of Australia's biggest sugar districts. Flattened cane means a smaller crush for the mills, and the coal ports nearby lose days of shipping." },
      { after: 1, tier: "major", places: ["broome", "darwin"], headline: "Roads and the port stay shut for weeks after Cyclone {name}", why: "In the remote north one highway and one port carry almost everything. Until they reopen, food and fuel cost more and visitors stay away." },
    ],
    treasury: ["none", "drfa", "payments", "rebuildBetter"], rba: [],
  },
  {
    id: "hail", title: "Hailstorm", cat: "seasonal", tone: "bad", fx: "hail", icon: "🌩", places: PLACES.hail,
    p: (ctx, pl) => 0.024 * (pl.w || 1) * (inMonths(ctx, [10, 11, 12]) ? 1 : inMonths(ctx, [1, 2]) ? 0.45 : 0),
    tiers: (ctx, pl) => (pl.urban ? { minor: 0.72, major: 0.25, severe: 0.03 } : { minor: 0.8, major: 0.2 }),
    tier: {
      minor: { months: 1, radiusKm: 25 },
      major: { months: 2, radiusKm: 40, custom: { shape: "temporary", effects: { cost: 0.05, confC: -0.002, sectors: { CON: 0.012 } } } },
      severe: { months: 3, radiusKm: 55, custom: { shape: "temporary", effects: { cost: 0.1, confC: -0.005, sectors: { CON: 0.025 } } } },
    },
    sites: { vineyard: -0.55, kurrajong: -0.3 },
    headlines: {
      minor: ["Hail dents cars and strips gardens across {place}"],
      major: ["Tennis-ball hail smashes {place}; roofers booked out for months", "Hailstorm shreds crops and roofs in {place}"],
      severe: ["Catastrophic hailstorm batters {place}: tens of thousands of claims"],
    },
    why: "Hail destroys wealth (cars, roofs, a crop) but barely moves GDP, because GDP counts what is produced, not what is owned. People are clearly worse off while the growth figures hardly change.",
    chain: ["A violent spring storm", "Roofs, cars and crops are damaged", "Tradies are booked out on repairs", "Building costs rise for everyone else"],
    beats: [{ after: 1, tier: "major", headline: "Roofers booked out until autumn after the {place} storm", why: "Repair work pulls tradespeople away from new building. With no more tradies than before, the price of their time goes up." }],
    treasury: ["none", "drfa"], rba: [],
  },
  {
    id: "heatwave", title: "Heatwave", cat: "seasonal", tone: "bad", fx: "drought", icon: "🌡", places: PLACES.heat,
    p: (ctx, pl) => 0.07 * (inMonths(ctx, [12, 1, 2]) ? 1 : inMonths(ctx, [11, 3]) ? 0.35 : 0) * Math.max(0, 0.35 + ctx.zone(pl.zone).heat),
    tiers: () => ({ minor: 1 }),
    tier: { minor: { months: 1, radiusKm: 380 } },
    sites: { restaurants: -0.12, vineyard: -0.12, mine: -0.06 },
    headlines: { minor: ["A week above 40 degrees across {place}", "Heatwave bakes {place}; outdoor work stops at midday"] },
    why: "Extreme heat cuts the hours people can safely work outside and pushes electricity demand to its limit, which is when grids fail.",
    chain: ["A run of very hot days", "Outdoor work stops, air conditioners run flat out", "Electricity demand hits record highs", "The grid is at risk"],
    treasury: [], rba: [],
  },
  {
    id: "frost", title: "Spring frost", cat: "seasonal", tone: "bad", fx: "frost", icon: "❄", places: PLACES.frost,
    p: (ctx, pl) => 0.05 * (pl.zone === "qldInland" ? (inMonths(ctx, [6, 7, 8]) ? 1 : 0) : inMonths(ctx, [9, 10]) ? 1 : 0) * Math.max(0, 0.6 - ctx.zone(pl.zone).heat),
    tiers: () => ({ minor: 1 }),
    tier: { minor: { months: 1, radiusKm: 70 } },
    sites: { vineyard: -0.45, kurrajong: -0.2 },
    headlines: { minor: ["A black frost burns young shoots across {place}", "One freezing night costs {place} growers part of the crop"] },
    why: "One cold night can take a year's income from a grower. Farm income is far more variable than wages, which is why farmers hold more savings and insurance than most households.",
    chain: ["A clear, still, freezing night", "Young shoots and flowering crops are burnt", "This year's harvest is smaller"],
    treasury: [], rba: [],
  },

  // ------------------------------------------------------------------ rare and severe
  {
    id: "megafire", title: "Megafire season", cat: "rare", tone: "bad", fx: "megafire", icon: "🔥", places: [P("southEast", "the south-east", "NSW", "nswCoast", 149.3, -36.4, { sites: ["mountainside", "restaurants", "vineyard"], r: 330 })],
    // builds when El Nino, a positive Indian Ocean Dipole, drought and heavy fuel line up (up to about 10% a year)
    p: (ctx) => {
      if (!inMonths(ctx, [11, 12, 1])) return 0;
      const dry = 1 - (ctx.zone("nswCoast").soil + ctx.zone("vicCoast").soil + ctx.zone("alpine").soil) / 3;
      const k = (ctx.enso > 0 ? 2.2 : ctx.enso < 0 ? 0.3 : 1) * (ctx.iod > 0 ? 1.6 : 1) * (0.4 + 1.6 * dry * dry) * (0.5 + ctx.fuel("blueMountains")) * (ctx.programs.has("hazardReduce") ? 0.7 : 1);
      return 0.008 * k;
    },
    tiers: () => ({ severe: 1 }),
    tier: { severe: { months: 3, radiusKm: 330, engine: { id: "bushfires", mag: 1.4 }, custom: { shape: "hump", effects: { confC: -0.012, servicesX: -0.05, cost: 0.12 } }, supply: true } },
    sites: { mountainside: -0.5, restaurants: -0.45, vineyard: -0.3 },
    headlines: { severe: ["Fires burn from the Queensland border to Gippsland: a summer like no other", "State of disaster as megafires join up across the south-east"] },
    why: "This is a compounding shock. Drought, heat and fuel built it over two years, and the damage to confidence and tourism spreads well beyond the burnt ground. Automatic stabilisers (lower tax, more welfare) start working at once; a recovery fund is a choice.",
    chain: ["El Niño, a dry winter and heavy fuel", "Fires join up across three states", "Smoke shuts cities; tourists cancel nationwide", "Confidence falls far from the fires", "A long, expensive recovery"],
    warn: { months: 3, headline: "Fire chiefs warn of a dangerous summer: record dry, heavy fuel across the south-east", why: "The conditions for a megafire build slowly and in plain sight. Prevention is cheapest now, before the season starts." },
    beats: [
      { after: 1, headline: "Smoke blankets Sydney, Canberra and Melbourne; outdoor work stops", why: "Smoke cuts productivity far from the flames. That is a supply shock for the cities as well as the bush." },
      { after: 2, headline: "Overseas visitors cancel Australian holidays after the fire coverage", why: "Tourism is an export. When visitors cancel, exports fall, just as if a mine had shut." },
      { after: 6, headline: "Insurers lift premiums across fire-prone regions", why: "Insurers price risk. After a disaster shows the risk is higher than thought, everyone in similar country pays more." },
    ],
    treasury: ["drfa", "payments", "recoveryAgency", "levy"], rba: ["lookThrough", "hold", "cut25"],
  },
  {
    id: "centuryFlood", title: "Once-in-a-century flood", cat: "rare", tone: "bad", fx: "flood", icon: "🌊",
    places: [P("seq", "south-east Queensland and the Northern Rivers", "QLD", "qldCoast", 152.9, -27.9, { sites: ["kurrajong"], r: 230, coal: true }), P("murrayDarling", "the Murray–Darling", "SA", "riverland", 142.6, -34.2, { sites: ["vineyard"], r: 300, winter: true })],
    p: (ctx, pl) => {
      const z = ctx.zone(pl.zone), season = pl.winter ? inMonths(ctx, [8, 9, 10, 11]) : inMonths(ctx, [1, 2, 3]);
      if (!season) return 0;
      return 0.0045 * (ctx.enso < 0 ? (ctx.ensoRun > 12 ? 3 : 1.8) : ctx.enso > 0 ? 0.4 : 1) * (0.3 + 1.5 * z.soil) * Math.max(0.3, 0.6 + z.rain);
    },
    tiers: () => ({ severe: 1 }),
    tier: { severe: { months: 3, radiusKm: 260, engine: { id: "floods", mag: 1.4 }, custom: { shape: "hump", effects: { confC: -0.006, housing: -0.01 } }, supply: true } },
    commodityAt: (pl) => (pl.coal ? [["coal", 12, 5]] : [["wineBulk", 6, 12]]),
    sites: { kurrajong: -0.6, vineyard: -0.6, restaurants: -0.05 },
    headlines: { severe: ["Record flood: {place} goes under", "A one-in-a-hundred-year flood swallows towns across {place}"] },
    why: "A \"one in a hundred year\" flood has a 1% chance every year, so it can strike two years running. Paying for the recovery is a choice between a levy now (tax) and borrowing (tax later).",
    chain: ["A second La Niña summer on saturated ground", "Record river heights", "Mines, farms and suburbs flood", "Coal exports stop; food prices jump", "A rebuild that takes years"],
    beats: [
      { after: 1, headline: "Coal pits flooded: export prices spike", why: "Australia is a price-setter in steel-making coal, so lost Queensland supply lifts the world price.", coal: true },
      { after: 3, headline: "House prices in flooded suburbs fall as buyers stay away", why: "A flood reveals risk. Once buyers price it in, the fall in value can be permanent." },
      { after: 8, headline: "Rebuild pushes building costs higher across the east coast", why: "The rebuild competes with ordinary building for the same tradies and materials." },
    ],
    treasury: ["drfa", "payments", "recoveryAgency", "levy"], rba: ["lookThrough", "hold", "cut25"],
  },
  {
    id: "earthquake", title: "Earthquake", cat: "rare", tone: "bad", fx: "quake", icon: "⚡", places: PLACES.quake,
    p: (ctx, pl) => 0.00035 * (pl.w || 1),
    tiers: (ctx, pl) => (pl.urban ? { major: 0.7, severe: 0.3 } : { minor: 1 }),
    tier: {
      minor: { months: 1, radiusKm: 120 },
      major: { months: 3, radiusKm: 90, custom: { shape: "temporary", effects: { confC: -0.006, sectors: { CON: 0.02 }, cost: 0.05 } } },
      severe: { months: 5, radiusKm: 120, custom: { shape: "temporary", effects: { confC: -0.012, sectors: { CON: 0.04 }, cost: 0.1, prod: -0.0003 } } },
    },
    sites: { mountainside: -0.2 },
    headlines: {
      minor: ["Magnitude 6 earthquake shakes {place}; little damage in empty country"],
      major: ["Earthquake strikes {place}: buildings down in the city centre"],
      severe: ["{place} earthquake: the costliest in Australian history"],
    },
    why: "Where a disaster hits matters more than how big it is. A strong quake in empty country costs almost nothing; a moderate one under a city costs billions.",
    chain: ["A fault slips without warning", "Old brick buildings fail", "The city centre closes for weeks", "A long rebuild, to a tougher code"],
    treasury: ["none", "drfa", "payments", "rebuildBetter"], rba: [],
  },
  {
    id: "mice", title: "Mouse plague", cat: "rare", tone: "bad", fx: "mice", icon: "🐭", places: PLACES.mice,
    // follows a good season: grain left in the paddocks feeds the build-up
    p: (ctx, pl) => (inMonths(ctx, [3, 4, 5]) ? 0.018 * (ctx.goodSeason(pl.zone) ? 3.2 : 0.35) : 0),
    tiers: () => ({ minor: 0.55, major: 0.45 }),
    tier: {
      minor: { months: 3, radiusKm: 120 },
      major: { months: 5, radiusKm: 220, custom: { shape: "hump", effects: { sectors: { AGR: -0.035 }, cost: 0.05, confB: -0.002 } }, supply: true },
    },
    sites: { kurrajong: -0.25, vineyard: -0.05, restaurants: -0.05 },
    headlines: { minor: ["Mouse numbers explode across {place} after the bumper harvest"], major: ["Mouse plague: millions of mice overrun farms, shops and hospitals in {place}"] },
    why: "Good times can set up bad ones: a bumper harvest leaves grain in the paddocks, and the mice breed on it. Baiting is a public good, because one farmer's bait protects the neighbours too.",
    chain: ["A bumper harvest leaves grain on the ground", "Mice breed through a mild winter", "Crops, stored grain and wiring are eaten", "Farm costs rise; some crops are resown"],
    treasury: ["none", "baitSubsidy", "strongBait"], rba: [],
  },
  {
    id: "locusts", title: "Locust plague", cat: "rare", tone: "bad", fx: "locusts", icon: "🦗", places: PLACES.locusts,
    p: (ctx, pl) => (inMonths(ctx, [10, 11, 12]) ? 0.015 * (ctx.zone(pl.zone).soil > 0.7 ? 2.8 : 0.4) : 0),
    tiers: () => ({ minor: 0.6, major: 0.4 }),
    tier: {
      minor: { months: 2, radiusKm: 150 },
      major: { months: 4, radiusKm: 260, custom: { shape: "hump", effects: { sectors: { AGR: -0.04 }, cost: 0.04 } }, supply: true },
    },
    sites: { kurrajong: -0.25, vineyard: -0.1 },
    headlines: { minor: ["Locust bands hatch across {place} after the wet spring"], major: ["Locust swarms darken the sky over {place} and move south-east"] },
    why: "Locust numbers grow exponentially, so the cost of acting doubles with each generation. Early, coordinated spraying is far cheaper than a late response.",
    chain: ["A wet inland spring", "Locust bands hatch and take wing", "Swarms strip pasture and young crops", "Each generation is many times larger"],
    treasury: ["none", "locustSpray"], rba: [],
  },

  // ------------------------------------------------------------------ biological
  {
    id: "fmd", title: "Foot-and-mouth disease", cat: "bio", tone: "bad", fx: "disease", icon: "🐄", places: PLACES.fmd,
    p: (ctx) => (0.0004 / 3) * (ctx.meters.fmdNearby > 0 ? 4 : 1) * (ctx.programs.has("biosecurity") ? 0.5 : 1),
    tiers: () => ({ severe: 1 }),
    tier: { severe: { months: 15, radiusKm: 260, custom: { shape: "hump", effects: { sectors: { AGR: -0.22 }, worldDemand: -0.006, confB: -0.03, confC: -0.008, supplyLoss: 0.003, regions: { QLD: -0.008, NSW: -0.004, VIC: -0.003 } } } } },
    commodityAt: () => [["beef", -38, 14], ["lamb", -28, 14], ["wool", -15, 10]],
    sites: { kurrajong: -0.7, restaurants: 0.05 },
    headlines: { severe: ["Foot-and-mouth confirmed at {place}: export markets slam shut", "Australia loses its disease-free status after an outbreak at {place}"] },
    why: "When export markets close, meat meant for overseas is sold at home instead, so the price in Australian shops falls. Farmers lose twice: fewer sales and a lower price. It shows how much a small open economy depends on trade.",
    chain: ["An infected animal reaches a saleyard", "Trading partners ban Australian meat overnight", "Export meat floods the home market", "Beef and lamb prices collapse", "Farm incomes and regional jobs fall"],
    warn: { meter: "fmdNearby", headline: "Foot-and-mouth outbreak spreads through a near neighbour's cattle herds", why: "The risk of the disease arriving has jumped. Border biosecurity is cheap next to an outbreak." },
    beats: [
      { after: 1, headline: "Beef at half price in the supermarkets as export meat is sold at home", why: "A fall in export demand shifts supply onto the home market. Shoppers gain; farmers lose far more." },
      { after: 3, headline: "Abattoirs stand down thousands as the kill slows", why: "Regional unemployment rises fastest where one industry dominates." },
      { after: 12, headline: "Trading partners begin to reopen to Australian beef", why: "Markets reopen only once the country can prove it is free of the disease, which is why ending the outbreak fast matters more than doing it cheaply." },
    ],
    treasury: ["fmdCheap", "fmdVaccinate", "fmdStampOut"], rba: ["lookThrough", "hold"],
  },
  {
    id: "pandemic", title: "Pandemic", cat: "bio", tone: "bad", fx: "disease", icon: "🦠", places: PLACES.cities,
    p: () => 0.0125 / 12 / 2,
    tiers: () => ({ severe: 1 }),
    tier: { severe: { months: 15, radiusKm: 200, engine: { id: "pandemic", mag: 0.8 } } },
    sites: { restaurants: -0.75, mountainside: -0.3, vineyard: -0.3, mine: -0.08, kurrajong: -0.1 },
    headlines: { severe: ["Pandemic declared: first cases in {place}, borders to close", "A new virus reaches {place}; lockdowns begin"] },
    why: "A pandemic is a demand shock and a supply shock at once: people stop spending and firms cannot produce. Fiscal and monetary policy have to work together, and the bill comes later as debt and inflation.",
    chain: ["A new virus arrives by air", "Borders close; cities lock down", "Spending and production both collapse", "Government and Reserve Bank step in", "Stimulus and jammed supply chains lift inflation later"],
    beats: [
      { after: 1, headline: "Restaurants, airlines and universities empty as borders close", why: "Services that need people in a room are hit first. Tourism and education are exports, so exports fall too." },
      { after: 4, headline: "Farmers and cafes cannot find staff with backpackers gone", why: "With the border shut, the supply of labour falls. Fewer workers chasing the same jobs pushes wages up in those industries." },
      { after: 10, headline: "Prices climb as spending returns faster than supply", why: "Demand recovers quickly when stimulus is still flowing; factories and shipping take longer. Too much money chasing too few goods." },
      { after: 14, headline: "Tree-changers and cheap money send regional house prices soaring", why: "Very low interest rates raise what buyers can borrow, and that flows into prices." },
    ],
    treasury: ["targetedSupport", "wageSubsidy"], rba: ["cut100", "cut50", "liquidity", "hold"],
  },
  {
    id: "flu", title: "Bad flu season", cat: "bio", tone: "bad", fx: "disease", icon: "🤧", places: PLACES.cities,
    p: (ctx) => (inMonths(ctx, [6, 7, 8]) ? 0.016 : 0),
    tiers: () => ({ minor: 1 }),
    tier: { minor: { months: 2, radiusKm: 120 } },
    sites: { restaurants: -0.08 },
    headlines: { minor: ["Hospitals stretched as a severe flu season sweeps {place}"] },
    why: "Sick days are lost output. A bad flu season trims hours worked without showing up as unemployment.",
    chain: ["A severe winter flu strain", "Workers stay home sick", "Hours worked dip for a few weeks"],
    treasury: [], rba: [],
  },

  // ------------------------------------------------------------------ economic
  {
    id: "tradeBan", title: "China trade restrictions", cat: "economic", tone: "bad", fx: "port", icon: "🚫", places: PLACES.wine, flowFrom: { lon: 121, lat: -8.5 },
    // builds on the hidden diplomatic tension meter, with a small random chance on top
    p: (ctx) => 0.012 * Math.max(0, ctx.meters.tension - 0.45) * 6 + 0.0012,
    tiers: (ctx) => ({ major: 0.75, severe: ctx.meters.tension > 0.85 ? 0.5 : 0.1 }),
    tier: {
      major: { months: 24, radiusKm: 90, engine: { id: "export_bans", mag: 0.8 } },
      severe: { months: 30, radiusKm: 90, engine: { id: "export_bans", mag: 1.2 }, custom: { shape: "pulse", effects: { commodityDemand: -0.03, confB: -0.01 } } },
    },
    commodityAt: (pl, tier) => [["wineBulk", tier === "severe" ? -35 : -26, 24], ["barley", tier === "severe" ? -28 : -20, 18], ["beef", -6, 12], ["cotton", -10, 12]],
    sites: { vineyard: -0.5, kurrajong: -0.12, restaurants: 0.04 },
    headlines: { major: ["Beijing slaps tariffs of up to 200% on Australian wine and barley", "China blocks Australian wine, barley and beef as relations sour"], severe: ["China widens trade bans to coal, cotton and timber"] },
    why: "Trade bans hurt far less in total than the headlines suggest, because most goods find another buyer. But the pain is concentrated: a Riverland grape grower can lose a third of the price overnight. Iron ore is spared because China has no other supplier that big.",
    chain: ["Diplomatic tension rises", "Tariffs shut wine and barley out of China", "Growers scramble for other buyers", "Prices fall where the crop cannot be redirected", "Iron ore keeps flowing: there is no substitute"],
    warn: { meterAbove: ["tension", 0.6], headline: "Relations with Beijing sour; exporters fear they will be the target", why: "Australia sells about a third of its exports to one customer. That concentration is a risk the game tracks as diplomatic tension." },
    beats: [
      { after: 2, headline: "Riverland growers leave grapes on the vine as buyers vanish", why: "Wine grapes cannot be stored or quickly sold elsewhere, so the grower takes the whole price fall. Supply is fixed in the short run." },
      { after: 6, headline: "Barley finds new buyers in the Middle East and South-East Asia", why: "Trade diversion: a bulk grain can be shipped to another market within months, at a small discount." },
      { after: 12, headline: "Iron ore exports to China hit a record despite the dispute", why: "China has no alternative supplier at this scale, so the product that matters most is never targeted." },
    ],
    treasury: ["none", "diversify", "industryAssist", "diplomacy"], rba: [],
  },
  {
    id: "gfc", title: "Global financial crisis", cat: "economic", tone: "bad", fx: "disease", icon: "📉", places: PLACES.cities, flowFrom: { lon: 158, lat: -12 },
    p: (ctx) => (0.013 / 12) * (0.4 + 2.2 * ctx.meters.leverage),
    tiers: () => ({ severe: 1 }),
    tier: { severe: { months: 21, radiusKm: 160, engine: { id: "global_financial_crisis", mag: 1 } } },
    sites: { mountainside: -0.6, restaurants: -0.3, mine: -0.3, vineyard: -0.15, kurrajong: -0.08 },
    headlines: { severe: ["A Wall Street giant collapses: world credit markets freeze", "Global financial crisis: banks stop lending to each other"] },
    why: "A crisis that starts in someone else's banks reaches Australia through three channels: exports, the cost of borrowing, and confidence. The floating dollar falls and absorbs part of the shock; the Budget's automatic stabilisers absorb more.",
    chain: ["Banks overseas fail", "World credit freezes; commodity prices dive", "The dollar falls, cushioning exporters", "Confidence and house prices drop", "Rate cuts and stimulus hold demand up"],
    warn: { meterAbove: ["leverage", 0.72], headline: "Global regulators warn that debt and asset prices are at dangerous highs", why: "Financial crises follow long booms in debt. The game tracks world leverage as a hidden meter; this is the warning light." },
    beats: [
      { after: 1, headline: "The dollar plunges as investors flee to safety", why: "A floating exchange rate is a shock absorber: a lower dollar makes exports cheaper and brings in more Australian dollars for every tonne sold." },
      { after: 3, headline: "Tax revenue collapses; the Budget slides into deficit by itself", why: "Automatic stabilisers: with no decision by anyone, tax takes fall and welfare payments rise in a downturn, which supports spending." },
      { after: 9, headline: "China's stimulus lifts iron ore off the floor", why: "Australia's recovery in 2009 owed as much to Chinese demand and the lower dollar as to policy at home." },
    ],
    treasury: ["cashPayments", "shovelReady", "bigStimulus"], rba: ["cut100", "cut50", "liquidity", "hold"],
  },
  {
    id: "commodityCrash", title: "Commodity price crash", cat: "economic", tone: "bad", fx: "port", icon: "⛏", places: PLACES.pilbara,
    // more likely after a long boom has brought on new mines (the capacity meter)
    p: (ctx) => (0.06 / 12) * (0.5 + 2.4 * ctx.meters.capacity),
    tiers: () => ({ major: 0.6, severe: 0.4 }),
    tier: { major: { months: 18, radiusKm: 240, engine: { id: "commodity_collapse", mag: 0.7 } }, severe: { months: 24, radiusKm: 240, engine: { id: "commodity_collapse", mag: 1.15 } } },
    sites: { mine: -0.4, vineyard: 0.06, kurrajong: 0.05, restaurants: 0.03 },
    headlines: { major: ["Iron ore slides as new mines flood the market"], severe: ["Iron ore crashes below US$50 a tonne; the mining boom is over"] },
    why: "Australia's income depends on the prices of what it sells (the terms of trade). When they fall the dollar falls too, which hurts the mining states and helps farmers, winemakers and tourism. One region's pain is another's gain.",
    chain: ["A long boom brings on new mines everywhere", "Supply outruns demand; prices crash", "Mining profits, royalties and company tax fall", "The dollar drops", "Farm, wine and tourism exporters gain"],
    beats: [
      { after: 2, headline: "Company tax and royalties fall: a hole opens in the Budget", why: "Mining profits are a large share of company tax. A Budget that spent the boom's windfall is exposed when prices fall." },
      { after: 5, headline: "The lower dollar brings tourists back and lifts farm prices", why: "A falling dollar raises the Australian-dollar price of every export. This is the two-speed economy in reverse." },
      { after: 9, headline: "Perth house prices fall as mining jobs go", why: "Workers leave the mining states when the jobs do, so housing demand there falls." },
    ],
    treasury: ["none", "regionalAdjust"], rba: ["lookThrough", "hold", "cut25"],
  },
  {
    id: "bankCollapse", title: "Bank collapse", cat: "economic", tone: "bad", fx: "blackout", icon: "🏦", places: PLACES.cities,
    p: (ctx) => (0.006 / 12) * (ctx.ind.fsi > 45 || ctx.isActive("gfc") ? 6 : 1) * (1 + 1.5 * Math.max(0, ctx.meters.moralHazard)),
    tiers: (ctx) => ({ major: 0.88, severe: ctx.ind.fsi > 45 ? 0.5 : 0.12 }),
    tier: {
      major: { months: 9, radiusKm: 60, custom: { shape: "hump", effects: { spread: 0.9, confB: -0.03, confC: -0.02, housing: -0.03 } } },
      severe: { months: 12, radiusKm: 80, custom: { shape: "hump", effects: { spread: 1.8, confB: -0.06, confC: -0.045, housing: -0.06 } } },
    },
    sites: { mountainside: -0.5, restaurants: -0.12, vineyard: -0.1, kurrajong: -0.08 },
    headlines: { major: ["A regional lender collapses: queues form outside branches in {place}"], severe: ["One of the big banks is in trouble: a run begins in {place}"] },
    why: "A bank is sound only while its depositors believe it is. If everyone asks for their money at once, even a healthy bank fails. Deposit guarantees and a lender of last resort exist to stop that panic; the cost is that banks may take more risk.",
    chain: ["Bad loans come to light", "Depositors queue to withdraw", "Other banks stop lending", "Credit dries up for firms and home buyers", "Confidence and house prices fall"],
    treasury: ["letFail", "depositGuarantee", "bailout"], rba: ["liquidity", "cut50", "hold"],
  },
  {
    id: "portStrike", title: "Port strike", cat: "economic", tone: "bad", fx: "port", icon: "⚓", places: PLACES.ports,
    p: (ctx) => (0.085 / 12 / 4) * (1 + 2.5 * Math.max(0, ctx.meters.wageSqueeze)),
    tiers: () => ({ minor: 0.82, major: 0.18 }),
    tier: { minor: { months: 1, radiusKm: 40 }, major: { months: 2, radiusKm: 60, engine: { id: "strikes", mag: 0.8 }, supply: true } },
    sites: { vineyard: -0.3, restaurants: -0.06, mountainside: -0.08, kurrajong: -0.06 },
    headlines: { minor: ["Rolling stoppages slow containers at {place}"], major: ["Wharfies walk off at {place}: ships queue off the coast"] },
    why: "When wages lag behind prices for long enough, workers push back. A port strike raises costs for everyone who imports, which is cost-push inflation. Bulk ports for iron ore and coal are separate and keep running.",
    chain: ["Wages have lagged behind prices", "Dock workers strike for a pay rise", "Containers pile up; imports are delayed", "Shop prices rise; exporters miss sailings"],
    treasury: ["none", "mediate", "intervene"], rba: [],
  },
  {
    id: "gridFailure", title: "Grid failure", cat: "economic", tone: "bad", fx: "blackout", icon: "💡", places: PLACES.grid,
    p: (ctx, pl) => (0.035 / 12) * (pl.w || 1) * (ctx.isActiveAt("heatwave", pl.state) ? 12 : inMonths(ctx, [12, 1, 2]) ? 1.6 : 0.8) * (ctx.programs.has("gridInvest") ? 0.5 : 1),
    tiers: () => ({ minor: 0.6, major: 0.4 }),
    tier: { minor: { months: 1, radiusKm: 120 }, major: { months: 2, radiusKm: 260, engine: { id: "heatwave_grid", mag: 0.8 }, supply: true } },
    sites: { restaurants: -0.3, vineyard: -0.15, mountainside: -0.05 },
    headlines: { minor: ["Rolling blackouts across {place} as demand outruns supply"], major: ["Statewide blackout: {place} goes dark after transmission towers fail"] },
    why: "Electricity is an input to almost everything, so an energy shock raises costs across the whole economy. A price cap lowers bills today and discourages the investment that would prevent the next shortage.",
    chain: ["Extreme demand or a failed transmission line", "The state goes dark", "Factories, shops and cold rooms stop", "Wholesale power prices spike", "Bills rise for the year ahead"],
    treasury: ["none", "energyRebate", "gridInvest"], rba: [],
  },
  {
    id: "cyber", title: "Cyber attack", cat: "economic", tone: "bad", fx: "blackout", icon: "💻", places: [...PLACES.ports.slice(0, 2), ...PLACES.cities, ...PLACES.pilbara],
    p: (ctx) => (0.32 / 12 / 5) * (ctx.programs.has("cyberStandards") ? 0.5 : 1),
    tiers: () => ({ minor: 0.82, major: 0.18 }),
    tier: { minor: { months: 1, radiusKm: 50 }, major: { months: 1, radiusKm: 90, engine: { id: "cyber_attack", mag: 0.8 } } },
    sites: { mine: -0.3, restaurants: -0.1 }, minorLocal: true,
    headlines: { minor: ["Millions of customer records stolen in a data breach", "A health insurer admits hackers took its customers' files", "A big retailer's loyalty database is for sale on the dark web", "Telco outage traced to a ransomware attack"], major: ["Cyber attack shuts systems at {place}: payments and terminals down for days"] },
    why: "Modern economies run on shared networks, so one breach can stop thousands of firms at once. That is systemic risk, and why security rules are set for everyone and not left to each firm.",
    chain: ["Attackers breach a critical system", "Terminals, payments or autonomous trucks stop", "Firms that depend on them stop too", "Confidence in online services dips"],
    treasury: ["none", "cyberResponse", "cyberStandards"], rba: [],
  },

  // ------------------------------------------------------------------ good news (the counterweight)
  {
    id: "bumperHarvest", title: "Bumper harvest", cat: "good", tone: "good", fx: "boom", icon: "🌾", places: PLACES.grain,
    p: (ctx, pl) => (ctx.month === 11 ? 0.42 * (ctx.goodSeason(pl.zone) && ctx.goodSeason("qldInland") ? 1 : ctx.goodSeason(pl.zone) || ctx.goodSeason("qldInland") ? 0.45 : 0.04) : 0),
    tiers: () => ({ major: 1 }),
    tier: { major: { months: 9, radiusKm: 420, custom: { shape: "hump", effects: { sectors: { AGR: 0.14 }, cost: -0.3, confB: 0.008, confC: 0.004, worldDemand: 0.004 } }, supply: true } },
    commodityAt: () => [["wheat", -6, 9], ["barley", -6, 9]],
    sites: { kurrajong: 0.25, restaurants: 0.03 },
    headlines: { major: ["Record winter crop: headers run day and night across {place}", "A harvest for the ages fills silos from Queensland to Victoria"] },
    why: "A positive supply shock: more is produced at lower cost, so growth rises while food prices fall. It is the mirror image of a drought.",
    chain: ["Good rain at the right time", "A record crop", "Farm incomes and exports rise", "Food prices ease"],
    treasury: [], rba: [],
  },
  {
    id: "droughtBreaks", title: "Drought-breaking rain", cat: "good", tone: "good", fx: "boom", icon: "🌧", places: PLACES.drought, scripted: true,
    p: () => 0, tiers: () => ({ major: 1 }),
    tier: { major: { months: 9, radiusKm: 380, custom: { shape: "hump", effects: { sectors: { AGR: 0.08 }, confB: 0.01, confC: 0.008, cost: -0.1 } }, supply: true } },
    commodityAt: () => [["beef", 12, 18], ["lamb", 8, 12]],
    sites: { kurrajong: 0.2, vineyard: 0.1 },
    headlines: { major: ["The drought breaks: dams fill and creeks run across {place}"] },
    why: "After a drought, farmers hold on to their breeding stock to rebuild herds, so fewer animals are sold and meat prices rise. The supply response takes years because a cow takes years to raise.",
    chain: ["Soaking rain at last", "Pasture and dams recover", "Farmers keep stock to rebuild herds", "Beef and lamb prices rise as supply tightens"],
    treasury: [], rba: [],
  },
  {
    id: "recordSnow", title: "Record snow season", cat: "good", tone: "good", fx: "snow", icon: "⛷", places: PLACES.snow,
    p: (ctx, pl) => (ctx.month === 7 ? (ctx.zone(pl.zone).snow > 1.0 ? 0.8 : 0) : 0),
    tiers: () => ({ major: 1 }),
    tier: { major: { months: 3, radiusKm: 90, custom: { shape: "temporary", effects: { servicesX: 0.006, confC: 0.002, regions: { NSW: 0.002 }, sectors: { ACC: 0.02 } } } } },
    sites: { mountainside: 0.4 },
    headlines: { major: ["Two metres of snow: the best season in the Snowy Mountains in twenty years"] },
    why: "A regional boom: visitors bring spending from elsewhere, which is income for the town. Local prices, wages and land values rise with it.",
    chain: ["Cold fronts deliver deep snow", "Visitors pour into Jindabyne", "Beds, lifts and tables sell out", "Local wages and land prices rise"],
    treasury: [], rba: [],
  },
  {
    id: "poorSnow", title: "Poor snow season", cat: "seasonal", tone: "bad", fx: "drought", icon: "🎿", places: PLACES.snow,
    p: (ctx, pl) => (ctx.month === 7 ? (ctx.zone(pl.zone).snow < 0.27 ? 0.8 : 0) : 0),
    tiers: () => ({ minor: 1 }),
    tier: { minor: { months: 3, radiusKm: 80 } },
    sites: { mountainside: -0.35 },
    headlines: { minor: ["Bare slopes in July: a poor snow season empties the Snowy Mountains"] },
    why: "A town built on one season is exposed to one risk. Firms there earn most of the year's income in ten weeks, so a bad winter is a bad year.",
    chain: ["A warm, dry winter", "Little natural snow", "Visitors cancel", "Seasonal jobs and takings fall"],
    treasury: [], rba: [],
  },
  {
    id: "greatVintage", title: "Outstanding vintage", cat: "good", tone: "good", fx: "boom", icon: "🍇", places: PLACES.wine,
    p: (ctx, pl) => (ctx.month === 3 ? 0.16 * (ctx.zone(pl.zone).soil > 0.35 && ctx.zone(pl.zone).soil < 0.8 ? 1.6 : 0.5) : 0),
    tiers: () => ({ minor: 1 }),
    tier: { minor: { months: 4, radiusKm: 80 } },
    commodityAt: () => [["wineBulk", 5, 10]],
    sites: { vineyard: 0.35 },
    headlines: { minor: ["An outstanding vintage in {place}: winemakers report the best fruit in years", "Ideal ripening weather gives {place} a standout vintage", "Winemakers in {place} toast an exceptional vintage"] },
    why: "Quality is a way out of a price war. A grower who cannot compete on volume can earn more per bottle from a better product.",
    chain: ["A mild, dry ripening season", "Exceptional fruit", "Premium wine sells at a higher price"],
    treasury: [], rba: [],
  },
  {
    id: "exportDeal", title: "Trade restrictions lifted", cat: "good", tone: "good", fx: "boom", icon: "🤝", places: PLACES.wine, scripted: true, flowFrom: { lon: 121, lat: -8.5 },
    p: () => 0, tiers: () => ({ major: 1 }),
    tier: { major: { months: 12, radiusKm: 90, custom: { shape: "hump", effects: { sectors: { AGR: 0.05 }, confB: 0.008, worldDemand: 0.004 } } } },
    commodityAt: () => [["wineBulk", 14, 24], ["barley", 8, 12]],
    sites: { vineyard: 0.35, kurrajong: 0.06 },
    headlines: { major: ["Beijing lifts tariffs on Australian wine and barley"] },
    why: "The gains from trade, in reverse of a ban: a bigger market means a better price for the seller.",
    chain: ["Relations thaw", "Tariffs are removed", "Exporters return to their largest market", "Prices recover"],
    treasury: [], rba: [],
  },
];

export const SHOCK_BY_ID = Object.fromEntries(SHOCKS.map((s) => [s.id, s]));

/**
 * The drought ladder (catalogue 2.2). Drought is not rolled: it develops from the weather layer's soil
 * moisture and is declared, deepened and broken by it, so the map, the farm and the economy agree.
 */
export const DROUGHT = {
  id: "drought", title: "Drought", cat: "seasonal", tone: "bad", fx: "drought", icon: "☀", places: PLACES.drought,
  stages: ["none", "watch", "drought", "severe drought"],
  tier: {
    major: { radiusScale: 1, engine: { id: "drought", mag: 0.5 }, supply: true, months: 12 },
    severe: { radiusScale: 1.15, engine: { id: "drought", mag: 0.6 }, supply: true, months: 12 },   // a deepening adds to the first event
  },
  sites: { kurrajong: -0.45, vineyard: -0.4, restaurants: -0.05, mountainside: -0.05 },
  commodity: { major: [["wheat", 6, 9], ["barley", 6, 9], ["beef", -10, 6]], severe: [["wheat", 9, 9], ["barley", 9, 9], ["beef", -8, 6], ["lamb", -6, 6]] },
  headlines: {
    watch: ["Drought watch for {place} after another failed season"],
    major: ["Drought declared across {place}", "{place} in drought: crops fail and dams run dry"],
    severe: ["The drought deepens: {place} is trucking in water and selling its herds"],
  },
  why: "A drought is a supply shock: less is produced, so growth falls and food prices rise together. The Reserve Bank usually looks through it, because higher interest rates cannot make it rain.",
  chain: ["El Niño and failed rains", "Crops fail; pasture dies", "Farmers sell stock, so meat is cheap at first", "Grain and food prices rise", "The herd rebuild later sends beef prices up"],
  beats: [
    { after: 2, tier: "major", headline: "Cattle prices crash as the dry forces a mass sell-off", why: "Farmers who cannot feed their stock all sell at once. A surge in supply drives the price down, just when they need the money most." },
    { after: 5, tier: "major", headline: "Bread, milk and vegetable prices climb as the drought bites", why: "Less food produced with the same number of mouths to feed: supply falls, so prices rise. This is inflation the Reserve Bank cannot fix." },
    { after: 8, tier: "severe", headline: "Murray–Darling water allocations slashed; water trades at record prices", why: "Water is bought and sold. In a drought its price rises until it goes to the crops that earn the most per megalitre." },
  ],
  treasury: ["none", "farmSupport", "freightSubsidy", "droughtFund"], rba: [],
};

/**
 * The engine's other events (catalogue 0.3: "kept in the roll at engine probability / 3 a month").
 * tone balances the mix; place puts an effect on the map; meter wires the event into a hidden meter.
 */
const SYD = { lon: 151.21, lat: -33.87 }, PIL = { lon: 118.2, lat: -22.3 }, NTH = { lon: 121, lat: -8.5 }, GLAD = { lon: 151.25, lat: -23.85 }, KAL = { lon: 121.47, lat: -30.75 }, MEL = { lon: 144.96, lat: -37.81 }, CNS = { lon: 145.77, lat: -16.92 }, ADL = { lon: 138.6, lat: -34.93 };
export const ENGINE_OTHERS = {
  global_recession: { tone: "bad", rate: 0.7, mag: 0.75, meter: { leverage: -0.2 } }, us_slowdown: { tone: "bad" },
  china_stimulus: { tone: "good", place: PIL, from: NTH }, china_property_slump: { tone: "bad", rate: 0.7, place: PIL, from: NTH, meter: { capacity: 0.15 } },
  commodity_supercycle: { tone: "good", place: PIL, meter: { capacity: 0.5 } }, trade_war: { tone: "bad", meter: { tension: 0.25 } },
  asia_boom: { tone: "good", from: NTH }, india_trade_deal: { tone: "good", from: { lon: 108, lat: -14 } },
  eurozone_crisis: { tone: "bad", meter: { leverage: 0.1 } }, emerging_crisis: { tone: "bad", meter: { leverage: 0.1 } },
  world_rates_up: { tone: "bad" }, world_inflation: { tone: "bad", mag: 0.6 }, oil_shock: { tone: "bad", mag: 0.45 }, energy_crisis: { tone: "bad", rate: 0.4, mag: 0.3 },
  shipping_disruption: { tone: "bad" }, supply_chain_fragmentation: { tone: "bad" },
  lng_boom: { tone: "good", place: GLAD, item: { lng: 25 } }, lithium_boom: { tone: "good", place: PIL, item: { lithium: 40 } }, gold_rally: { tone: "good", place: KAL, item: { gold: 25 } },
  iron_ore_supply: { tone: "bad", place: PIL, meter: { capacity: 0.3 } }, insurance_retreat: { tone: "bad" },
  confidence_collapse: { tone: "bad" }, business_optimism: { tone: "good", place: SYD }, wealth_boom: { tone: "good", place: SYD, meter: { leverage: 0.12 } },
  share_crash: { tone: "bad", place: SYD, meter: { leverage: 0.08 } }, student_exodus: { tone: "bad", place: MEL }, tourism_surge: { tone: "good", place: CNS },
  construction_insolvency: { tone: "bad" }, skills_shortage: { tone: "bad" }, political_scandal: { tone: "bad", place: { lon: 149.13, lat: -35.28 } },
  productivity_slowdown: { tone: "bad" }, infrastructure_bottleneck: { tone: "bad" }, housing_frenzy: { tone: "mixed", place: SYD, meter: { leverage: 0.1 } },
  housing_sentiment_turn: { tone: "bad" }, migration_surge: { tone: "good" }, baby_boom: { tone: "good" },
  ai_revolution: { tone: "good", rate: 0.45, place: SYD }, automation_breakthrough: { tone: "good", rate: 0.45, place: PIL }, renewable_breakthrough: { tone: "good", place: ADL }, manufacturing_renaissance: { tone: "good", place: MEL },
};

export const TIER_SCALE = { minor: 0.35, major: 1, severe: 1.6 };
export const DIFFICULTY = {
  gentle: { label: "Gentle", mult: 0.5, breather: 6, note: "Half as many big events" },
  standard: { label: "Standard", mult: 1, breather: 3, note: "The catalogue's rates" },
  brutal: { label: "Brutal", mult: 1.5, breather: 0, note: "Half as many again, and no breathing space" },
};
