// Weather patterns: turns the month, the Pacific (El Niño / La Niña), the engine's regional weather and the
// shocks under way into NAMED regional regimes that a player can read at a glance and that the map can draw.
//
// Pure: no DOM, no three.js, no economy import. Node-tested in tests/weather.test.mjs.
//
//   weatherPatterns({ month, enso, zones, shocks }) ->
//     { month, season: { key, name, icon }, enso, ensoLabel, headline,
//       regions: [{ id, name, regime, label, icon, note, intensity, lon, lat }],   // one per region, what it is doing now
//       cells:   [{ lon, lat, rLon, rLat, cloud, clear, storm, dust, haze, wet, dry, frost, snow }],   // for the map
//       offshoreCyclone }                                                           // may the map show its cyclone at sea
//   summarise(p)             -> { month, season, headline, regions: [{ name, regime, icon, note }] }   (window.ozWeatherSummary)
//   ambienceAt(p, lon, lat)  -> { kind: "rain" | "storm" | "fire" | null, level 0..1 }
//
// Inputs (all optional but `month`):
//   month   1..12 (fractions allowed: 1.5 is mid January)
//   enso    +1 El Niño, 0 neutral, -1 La Niña (the Bureau's declared phase in hub/shocks/engine.js)
//   zones   the economy's weather zones (eco.ms.weather.zones): { id: { rainfallAnomaly -1..1, soilMoisture 0..1,
//           fireDanger 0..1, heat -1..1, cycloneRisk 0..1, snowDepth 0..1.2 } }. Missing zones fall back to the climate.
//   shocks  what the shock engine is drawing (HubGame.visuals()): [{ type, lon, lat, radiusKm, intensity, stage, label }]

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/** 0..1 seasonal wave that peaks at month `peak` (1 = January) and is 0 six months later. */
const wave = (m, peak) => 0.5 + 0.5 * Math.cos(((m - peak) / 12) * 2 * Math.PI);
/** 1 inside a window of months centred on `mid` and `half` months each side, soft edges. Wraps the year. */
const win = (m, mid, half, soft = 0.6) => { let d = Math.abs(((m - mid + 18) % 12) - 6); return 1 - smooth(half - soft, half + soft, d); };

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const SEASONS = {
  summer: { key: "summer", name: "Summer", icon: "☀️" },
  autumn: { key: "autumn", name: "Autumn", icon: "🍂" },
  winter: { key: "winter", name: "Winter", icon: "❄️" },
  spring: { key: "spring", name: "Spring", icon: "🌼" },
};
/** The southern season for a month, plus the Top End's own two seasons as `tropics`. */
export function seasonOf(month) {
  const m = ((Math.floor(month) - 1) % 12 + 12) % 12 + 1;
  const s = m === 12 || m <= 2 ? SEASONS.summer : m <= 5 ? SEASONS.autumn : m <= 8 ? SEASONS.winter : SEASONS.spring;
  const tropics = m >= 11 || m <= 4 ? { key: "wet", name: "the Wet", icon: "🌧️" } : { key: "dry", name: "the Dry", icon: "🌤️" };
  return { ...s, monthName: MONTHS[m - 1], tropics };
}
export const ENSO_LABEL = { "-1": "La Niña", 0: "neutral", 1: "El Niño" };

// What each regime is called, its badge, what it means for the economy, and what it does to the map
// (cloud + / clear x, storm towers and rain shafts, dust, heat haze, wet ground, dry ground, frost, snow), at intensity 1.
export const REGIMES = {
  monsoon:   { label: "Monsoon", icon: "🌧️", rank: 6, fx: { cloud: 0.5, storm: 0.8, wet: 0.6 }, note: "Monsoon rain: rivers up, roads cut, stations stop mustering, pastures recover" },
  cyclone:   { label: "Cyclone season", icon: "🌀", rank: 7, fx: { cloud: 0.3, storm: 0.45, wet: 0.3 }, note: "Cyclone season: ore ports, cane and reef tourism are exposed" },
  buildup:   { label: "The build-up", icon: "⛈️", rank: 4, fx: { cloud: 0.22, storm: 0.6, haze: 0.2 }, note: "Hot, humid build-up: afternoon storms before the monsoon breaks" },
  dry:       { label: "Dry season", icon: "🌤️", rank: 2, fx: { clear: 0.7, dry: 0.35 }, note: "Dry season: mustering, live export and tourism in full swing" },
  coldfront: { label: "Cold fronts", icon: "🌬️", rank: 4, fx: { cloud: 0.28, storm: 0.12, wet: 0.25 }, note: "Cold fronts off the Southern Ocean: winter rain that makes the grain crop" },
  snow:      { label: "Snow season", icon: "❄️", rank: 5, fx: { cloud: 0.25, snow: 1 }, note: "Snow season in the Alps: the resorts' busiest months" },
  thaw:      { label: "Spring thaw", icon: "💧", rank: 2, fx: { snow: 0.3, wet: 0.3 }, note: "Snowmelt fills the Snowy scheme and the Murray's dams" },
  frost:     { label: "Frost risk", icon: "🥶", rank: 5, fx: { frost: 1, clear: 0.45 }, note: "Clear cold nights: a late frost can strip a flowering wheat crop" },
  heatwave:  { label: "Heatwave", icon: "🥵", rank: 6, fx: { haze: 0.9, clear: 0.5, dry: 0.35 }, note: "Heatwave: power demand peaks, outdoor work stops, stock and crops suffer" },
  firewx:    { label: "Fire weather", icon: "🔥", rank: 7, fx: { haze: 0.5, clear: 0.35, dry: 0.45 }, note: "Hot, dry and windy: total fire bans, and one spark from a bushfire" },
  drought:   { label: "Drought", icon: "🏜️", rank: 8, fx: { clear: 0.7, dust: 0.75, dry: 1, haze: 0.2 }, note: "Drought: crops fail, stock are sold off, water allocations are cut" },
  flood:     { label: "Flood rains", icon: "🌊", rank: 8, fx: { cloud: 0.6, storm: 0.65, wet: 1 }, note: "Flooding rain: roads and rail cut, crops lost, but dams and soils fill" },
  dust:      { label: "Dust storms", icon: "🌪️", rank: 5, fx: { dust: 0.85, dry: 0.3 }, note: "Dust storms: topsoil is lifting off bare, dry country" },
  storms:    { label: "Storm season", icon: "⛈️", rank: 4, fx: { cloud: 0.2, storm: 0.55, wet: 0.15 }, note: "Summer storms: good soaking rain, with a risk of hail" },
  showers:   { label: "Showers", icon: "🌦️", rank: 2, fx: { cloud: 0.25, wet: 0.2 }, note: "Showery and mild: steady growing weather" },
  desertrain: { label: "Rain in the desert", icon: "🌈", rank: 5, fx: { cloud: 0.35, storm: 0.3, wet: 0.7 }, note: "Rain in the desert: the Channel Country floods and the inland turns green" },
  fire:      { label: "Bushfire", icon: "🔥", rank: 9, fx: { haze: 0.8, dry: 0.5, clear: 0.2 }, note: "Bushfire burning: smoke, road closures and losses on the ground" },
  fine:      { label: "Fine", icon: "⛅", rank: 1, fx: {}, note: "Settled weather" },
};

// The regions a player would name, each tied to one of the economy's weather zones.
// kind: tropics | arid | east | south | alps | downs. rLon / rLat are half-sizes in degrees.
export const REGIONS = [
  { id: "topEnd", at: "in the Top End",    name: "Top End",                  zone: "topEnd",    kind: "tropics", coast: true,  lon: 132.5, lat: -13.8, rLon: 4.2, rLat: 3.0 },
  { id: "kimberley", at: "in the Kimberley", name: "Kimberley",                zone: "topEnd",    kind: "tropics", coast: true,  lon: 126.0, lat: -16.8, rLon: 4.0, rLat: 2.8 },
  { id: "gulf", at: "in the Gulf Country",      name: "Gulf Country and Barkly",  zone: "barkly",    kind: "tropics", coast: false, lon: 138.5, lat: -18.6, rLon: 4.5, rLat: 3.0 },
  { id: "farNorth", at: "in Far North Queensland",  name: "Far North Queensland",     zone: "qldCoast",  kind: "tropics", coast: true,  lon: 144.6, lat: -15.6, rLon: 2.6, rLat: 4.2 },
  { id: "pilbara", at: "in the Pilbara",   name: "Pilbara",                  zone: "pilbara",   kind: "arid",    coast: true,  lon: 118.6, lat: -22.0, rLon: 4.2, rLat: 2.6, tropicEdge: true },
  { id: "centre", at: "in the Red Centre",    name: "Red Centre",               zone: "centre",    kind: "arid",    coast: false, lon: 133.0, lat: -25.0, rLon: 6.0, rLat: 4.0 },
  { id: "channel", at: "in the Channel Country",   name: "Channel Country",          zone: "centre",    kind: "arid",    coast: false, lon: 140.6, lat: -27.2, rLon: 4.0, rLat: 3.6 },
  { id: "nullarbor", at: "on the Nullarbor", name: "Nullarbor and Goldfields", zone: "centre",    kind: "arid",    coast: false, lon: 126.0, lat: -30.2, rLon: 5.0, rLat: 2.6 },
  { id: "qldCoast", at: "on the Queensland coast",  name: "Queensland coast",         zone: "qldCoast",  kind: "east",    coast: true,  lon: 150.6, lat: -23.4, rLon: 2.6, rLat: 4.0, tropicEdge: true },
  { id: "downs", at: "on the Darling Downs",     name: "Darling Downs",            zone: "qldInland", kind: "downs",   coast: false, lon: 150.8, lat: -27.4, rLon: 2.2, rLat: 1.8 },
  { id: "nswCoast", at: "on the New South Wales coast",  name: "New South Wales coast",    zone: "nswCoast",  kind: "east",    coast: true,  lon: 151.3, lat: -32.6, rLon: 1.9, rLat: 3.3 },
  { id: "murray", at: "in the Riverina",    name: "Riverina and the Murray",  zone: "riverland", kind: "south",   coast: false, lon: 144.6, lat: -34.6, rLon: 4.2, rLat: 2.2, frost: true },
  { id: "alps", at: "in the Alps",      name: "Australian Alps",          zone: "alpine",    kind: "alps",    coast: false, lon: 148.3, lat: -36.5, rLon: 1.4, rLat: 1.2 },
  { id: "victoria", at: "in Victoria",  name: "Victoria",                 zone: "vicCoast",  kind: "south",   coast: true,  lon: 144.6, lat: -37.6, rLon: 3.2, rLat: 1.3 },
  { id: "adelaide", at: "around Adelaide",  name: "Adelaide and the Riverland", zone: "riverland", kind: "south", coast: true,  lon: 139.2, lat: -34.5, rLon: 2.2, rLat: 1.9 },
  { id: "swWA", at: "in the south-west",      name: "South-west WA",            zone: "swWA",      kind: "south",   coast: true,  lon: 117.0, lat: -32.8, rLon: 2.5, rLat: 2.7 },
  { id: "tasmania", at: "in Tasmania",  name: "Tasmania",                 zone: "tas",       kind: "south",   coast: true,  lon: 146.5, lat: -42.0, rLon: 1.9, rLat: 1.6, cold: true },
];

// A shock on the map becomes weather on the map: fx type -> regime (and the regime's map effects).
const SHOCK_REGIME = { fire: "fire", megafire: "fire", flood: "flood", cyclone: "cyclone", drought: "drought", hail: "storms", frost: "frost", snow: "snow" };
const SHOCK_FX = {
  fire: { haze: 0.85, dry: 0.5 }, megafire: { haze: 1, dry: 0.7, clear: 0.2 }, flood: { cloud: 0.65, storm: 0.7, wet: 1 },
  cyclone: { cloud: 0.5, storm: 0.6, wet: 0.7 }, drought: { clear: 0.75, dust: 0.8, dry: 1, haze: 0.2 },
  hail: { cloud: 0.4, storm: 1, wet: 0.3 }, frost: { frost: 1, clear: 0.5 }, snow: { snow: 1, cloud: 0.3 },
};
const KM_PER_DEG = 111;

/** The economy's numbers for a zone, or the climate's best guess when the game has not supplied them. */
function zoneOf(zones, R, m, enso) {
  const z = (zones && zones[R.zone]) || null;
  const summer = wave(m, 1.3), wetN = win(m, 1.5, 2.6, 0.9);
  const dRain = -0.4 * enso, dHeat = 0.3 * enso + 0.15 * (summer - 0.5);
  const fireClim = R.kind === "tropics" ? 0.5 * win(m, 9, 1.6) : R.kind === "arid" ? 0.15 * summer : win(m, 1.3, 1.6) * (0.5 + 0.3 * enso);
  const cycClim = R.coast && (R.kind === "tropics" || R.tropicEdge) ? wetN * (0.42 - 0.2 * enso) * (m <= 3.99 || m >= 12 ? 1 : 0.7) : 0;
  const snowClim = R.kind === "alps" ? win(m, 7.75, 1.9, 0.8) * (0.85 - 0.15 * enso) : 0;
  return {
    rain: z ? z.rainfallAnomaly ?? 0 : dRain,
    soil: z ? z.soilMoisture ?? 0.5 : clamp(0.5 + 0.3 * dRain, 0, 1),
    fire: z ? z.fireDanger ?? 0 : clamp(fireClim, 0, 1),
    heat: z ? z.heat ?? 0 : dHeat,
    cyc: z ? z.cycloneRisk ?? 0 : clamp(cycClim, 0, 1),
    snow: z ? z.snowDepth ?? 0 : snowClim,
    known: !!z,
  };
}

/** The regime of one region: { regime, intensity (0..1), note (optional override) }. */
function regimeFor(R, m, enso, z) {
  const wetN = win(m, 1.5, 2.1, 0.7);          // December to March
  const build = win(m, 10.9, 0.9, 0.5);        // October, November
  const dryN = win(m, 7, 2.4, 0.7);            // May to September
  const winter = win(m, 7, 1.6, 0.6);          // June to August
  const summer = win(m, 1, 1.6, 0.6);          // December to February
  const spring = win(m, 10, 1.6, 0.6);         // September to November
  const pick = (regime, intensity, note) => ({ regime, intensity: clamp(intensity, 0.15, 1), note });
  const nino = enso > 0, nina = enso < 0;

  // the two overrides that matter most to the economy, wherever they fall
  const droughty = z.soil < 0.24 || (nino && z.rain < -0.42 && z.soil < 0.4);
  const flooding = z.rain > 0.55 && (nina || z.soil > 0.72);
  if (R.kind !== "arid" && droughty && !(R.kind === "tropics" && wetN > 0.5 && z.rain > -0.2))
    return pick("drought", 0.55 + (0.3 - z.soil) * 1.5 + 0.2 * enso, nino ? "El Niño drought: crops fail, stock are sold off, water allocations are cut" : undefined);
  if (flooding && R.kind !== "arid" && !(R.kind === "tropics" && dryN > 0.5))
    return pick("flood", 0.5 + z.rain * 0.5, nina ? "La Niña flooding: roads and rail cut, crops lost, but dams and soils fill" : undefined);

  if (R.kind === "tropics") {
    if (wetN > 0.5) {
      if (R.coast && z.cyc > 0.5) return pick("cyclone", 0.5 + z.cyc * 0.5);
      return pick("monsoon", 0.65 + 0.35 * z.rain - 0.15 * enso, nino ? "A weak, late monsoon: thin pasture on the northern stations" : nina ? "A big La Niña wet: flooding rivers and a long green season" : undefined);
    }
    if (build > 0.5) return pick("buildup", 0.7 + 0.2 * z.heat);
    if (dryN > 0.5) return pick("dry", 0.8, z.fire > 0.6 ? "Late dry season: savanna fires and the last of the mustering" : undefined);
    return pick("showers", 0.5, "The wet is easing: the country is green and the roads are reopening");
  }
  if (R.kind === "arid") {
    if (R.tropicEdge && wetN > 0.5 && z.cyc > 0.3) return pick("cyclone", 0.5 + z.cyc * 0.5, "Cyclone season off the Pilbara: iron ore ports close when one comes near");
    if (nina && z.rain > 0.3 && (summer > 0.3 || win(m, 3, 1.2) > 0.5)) return pick("desertrain", 0.5 + z.rain * 0.5);
    if (summer > 0.5 && (z.heat > 0.25 || nino)) return pick("heatwave", 0.6 + 0.3 * z.heat + 0.15 * enso);
    if ((spring > 0.5 || summer > 0.5) && (nino || z.soil < 0.36 || z.rain < -0.45)) return pick("dust", 0.55 + 0.3 * enso + (0.4 - z.soil), nino ? "El Niño dust storms: topsoil lifting off the dry inland" : undefined);
    if (summer > 0.5) return pick("heatwave", 0.45, "Summer in the desert: days in the forties, work starts before dawn");
    return pick("fine", 0.3, winter > 0.5 ? "Clear desert winter: warm days, freezing nights, peak tourist season at the Rock" : "Clear skies over the inland");
  }
  if (R.kind === "alps") {
    if (win(m, 7.75, 1.9, 0.5) > 0.5) return pick("snow", z.snow, z.snow < 0.45 ? "A thin snow season: fewer skiers and lean takings in Jindabyne" : z.snow > 0.9 ? "A bumper snow season: the resorts and Jindabyne are full" : undefined);
    if (win(m, 10.4, 0.8) > 0.5) return pick("thaw", 0.6);
    if (summer > 0.4 && z.fire > 0.55) return pick("firewx", z.fire);
    if (summer > 0.5 && z.heat > 0.45) return pick("heatwave", 0.5 + 0.4 * z.heat);
    return pick("fine", 0.3, summer > 0.5 ? "High-country summer: wildflowers, walkers and cattle on the high plains" : "Cool and settled in the high country");
  }
  if (R.kind === "downs") {
    if (win(m, 9, 1.1, 0.5) > 0.5 && z.rain < 0.35) return pick("frost", 0.55 + 0.25 * enso - 0.3 * z.rain, "Spring frosts on the Darling Downs: a late frost can strip a flowering wheat crop");
    if (summer > 0.4 && z.fire > 0.7) return pick("firewx", z.fire);
    if (summer > 0.5 && z.heat > 0.5) return pick("heatwave", 0.5 + 0.4 * z.heat);
    if (win(m, 1, 2.6, 0.6) > 0.5) return pick("storms", 0.6 + 0.3 * z.rain, "Summer storm season on the Downs: planting rain for sorghum and cotton, with hail about");
    if (winter > 0.5) return pick("fine", 0.4, "Crisp, clear winter days on the Downs: the wheat and barley are growing");
    return pick("fine", 0.3, "Mild autumn days: the summer crop is coming off");
  }
  if (R.kind === "east") {
    if (R.tropicEdge && wetN > 0.5 && z.cyc > 0.5) return pick("cyclone", 0.5 + z.cyc * 0.5);
    if (summer > 0.4 && z.fire > 0.6) return pick("firewx", z.fire);
    if (summer > 0.5 && z.heat > 0.5) return pick("heatwave", 0.5 + 0.4 * z.heat);
    if (win(m, 1.2, 2.4, 0.6) > 0.5) return pick("storms", 0.55 + 0.35 * z.rain);
    if (winter > 0.5) return pick("fine", 0.3, "A dry, sunny winter on the coast");
    if (spring > 0.5 && z.fire > 0.5) return pick("firewx", z.fire, "An early, windy spring: the fire season is starting");
    return pick("showers", 0.4);
  }
  // the southern winter-rain country
  if (winter > 0.5 || (R.cold && win(m, 7, 2.6) > 0.5)) {
    if (R.frost && z.rain < -0.35) return pick("frost", 0.6, "Clear, frosty winter days: the crop is waiting on rain");
    return pick("coldfront", 0.65 + 0.3 * z.rain - 0.1 * enso, nino ? "Weak cold fronts: the winter rain is missing the grain belt" : undefined);
  }
  if (summer > 0.4 || win(m, 2.5, 1, 0.5) > 0.5) {
    if (z.fire > 0.6) return pick("firewx", z.fire);
    if (z.heat > 0.45) return pick("heatwave", 0.5 + 0.4 * z.heat);
    return pick("fine", 0.35, "A warm, dry southern summer: pastures have browned off and harvest is done");
  }
  if (spring > 0.5) {
    if (R.frost && z.rain < 0 && win(m, 9.4, 1) > 0.5) return pick("frost", 0.5 - 0.4 * z.rain);
    return pick("showers", 0.5 + 0.3 * z.rain, "Spring showers: canola in flower and the grain crop filling");
  }
  return pick("showers", 0.35, "Autumn break: the first rains bring on sowing");
}

const inside = (R, lon, lat, k = 1) => ((lon - R.lon) / (R.rLon * k)) ** 2 + ((lat - R.lat) / (R.rLat * k)) ** 2 <= 1;
const STAGE_K = { warning: 0.45, active: 1, recovery: 0.4 };

export function weatherPatterns(input = {}) {
  const month = clamp(+input.month || 1, 1, 12.999), enso = Math.sign(input.enso || 0), zones = input.zones || null;
  const shocks = (input.shocks || []).filter((s) => s && s.lon != null && s.lat != null && SHOCK_REGIME[s.type]);
  const season = seasonOf(month);
  const regions = [], cells = [];
  for (const R of REGIONS) {
    const z = zoneOf(zones, R, month, enso);
    let r = regimeFor(R, month, enso, z), from = "climate";
    // a shock under way in the region is the weather there
    let best = null;
    for (const s of shocks) if (s.stage !== "recovery" && inside(R, s.lon, s.lat, 1.15) && (!best || (s.intensity || 0) > (best.intensity || 0))) best = s;
    if (best) {
      const rg = SHOCK_REGIME[best.type], near = 1 - 0.4 * Math.min(1, ((best.lon - R.lon) / R.rLon) ** 2 + ((best.lat - R.lat) / R.rLat) ** 2);
      const k = (STAGE_K[best.stage] ?? 1) * near;
      if (REGIMES[rg].rank >= REGIMES[r.regime].rank || best.stage === "active") {
        r = { regime: rg, intensity: clamp((best.intensity ?? 0.7) * (0.5 + 0.5 * k), 0.2, 1), note: shockNote(best, REGIMES[rg]) };
        from = "shock";
      }
    }
    const def = REGIMES[r.regime];
    regions.push({ id: R.id, name: R.name, regime: r.regime, label: def.label, icon: def.icon, note: r.note || def.note, intensity: +r.intensity.toFixed(2), lon: R.lon, lat: R.lat, from });
    if (from === "climate") cells.push(cell(R.lon, R.lat, R.rLon, R.rLat, def.fx, r.intensity));
    else cells.push(cell(R.lon, R.lat, R.rLon, R.rLat, def.fx, r.intensity * 0.5));   // the shock's own cell (below) carries the rest
  }
  // every drawn shock also moves the weather where it is, whether or not a named region holds it
  let cycloneShock = false;
  for (const s of shocks) {
    const k = (STAGE_K[s.stage] ?? 1) * clamp(s.intensity ?? 0.7, 0.2, 1);
    const rKm = Math.max(120, (s.radiusKm || 200) * 1.25);
    const rLat = rKm / KM_PER_DEG, rLon = rKm / (KM_PER_DEG * Math.cos((s.lat * Math.PI) / 180));
    cells.push({ ...cell(s.lon, s.lat, rLon, rLat, SHOCK_FX[s.type], k), shock: s.type });
    if (s.type === "cyclone" && s.stage !== "recovery") cycloneShock = true;
  }
  // the map's own cyclone out at sea: only in a real cyclone season, and never beside a cyclone the engine is running
  const risk = Math.max(0, ...REGIONS.filter((R) => R.coast).map((R) => zoneOf(zones, R, month, enso).cyc));
  const offshoreCyclone = !cycloneShock && risk > 0.3;
  const out = { month, monthName: season.monthName, season: { key: season.key, name: season.name, icon: season.icon }, tropics: season.tropics, enso, ensoLabel: ENSO_LABEL[enso], regions, cells, offshoreCyclone };
  out.headline = headline(out);
  return out;
}
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
function shockNote(s, def) {
  const name = s.label || def.label, body = def.note.split(": ").slice(1).join(": ") || lower(def.note);   // "Cyclone Ilsa: ore ports ...", not "Drought: drought: ..."
  return s.stage === "warning" ? `${name} warning: ${body}` : `${name}: ${body}`;
}
function cell(lon, lat, rLon, rLat, fx, k) {
  const c = { lon, lat, rLon, rLat, cloud: 0, clear: 0, storm: 0, dust: 0, haze: 0, wet: 0, dry: 0, frost: 0, snow: 0 };
  for (const key of Object.keys(fx || {})) c[key] = +(fx[key] * k).toFixed(3);
  return c;
}

const GROUP = [
  ["across the north", ["topEnd", "kimberley", "gulf", "farNorth"]], ["across the inland", ["centre", "channel", "nullarbor", "pilbara"]],
  ["in the south-east", ["victoria", "nswCoast", "alps", "murray", "adelaide", "tasmania"]], ["across the south", ["victoria", "adelaide", "swWA", "tasmania", "murray"]],
  ["on the east coast", ["qldCoast", "nswCoast", "downs"]], ["in Queensland", ["qldCoast", "downs", "farNorth"]],
];
const PHRASE = {
  monsoon: "monsoon rain", cyclone: "cyclone watch", buildup: "storms building", dry: "dry season", coldfront: "cold fronts", snow: "snow", thaw: "the thaw",
  frost: "frost", heatwave: "a heatwave", firewx: "fire weather", drought: "drought", flood: "flooding", dust: "dust storms", storms: "storms",
  showers: "showers", desertrain: "rain", fire: "bushfire", fine: "fine",
};
/** One line a player can read in a second: the season, the Pacific, and the two things most worth knowing. */
function headline(p) {
  const AT = Object.fromEntries(REGIONS.map((R) => [R.id, R.at]));
  const notable = p.regions.filter((r) => REGIMES[r.regime].rank >= 4).sort((a, b) => REGIMES[b.regime].rank - REGIMES[a.regime].rank || b.intensity - a.intensity);
  const parts = [], usedRegime = new Set(), usedRegion = new Set();
  for (const r of notable) {
    if (parts.length >= 2 || usedRegime.has(r.regime) || usedRegion.has(r.id)) continue;
    const same = notable.filter((q) => q.regime === r.regime).map((q) => q.id);
    let where = AT[r.id];
    if (same.length >= 2) {
      const count = (ids) => same.filter((id) => ids.includes(id)).length;
      const g = GROUP.filter(([, ids]) => count(ids) >= 2).sort((a, b) => count(b[1]) - count(a[1]))[0];
      if (g) { where = g[0]; g[1].forEach((id) => usedRegion.add(id)); }
    }
    usedRegime.add(r.regime); usedRegion.add(r.id);
    parts.push(`${PHRASE[r.regime]} ${where}`);
  }
  const lead = p.enso ? `${p.ensoLabel} ${p.season.name.toLowerCase()}` : p.season.name;
  if (!parts.length) return `${lead}: settled weather across the country`;
  return `${lead}: ${parts.join(", ")}`;
}

/** The shape the hub's badge reads (window.ozWeatherSummary). */
export function summarise(p) {
  return {
    month: p.month, season: p.season, headline: p.headline, enso: p.ensoLabel, tropics: p.tropics,
    regions: p.regions.map((r) => { const R = REGIONS.find((x) => x.id === r.id); return { id: r.id, name: r.name, regime: r.regime, label: r.label, icon: r.icon, note: r.note, ...(R ? { lon: R.lon, lat: R.lat, rLon: R.rLon, rLat: R.rLat } : {}) }; }),
  };
}

/** Strength of each map effect at a point (the sum of the cells that cover it, soft-edged, capped at 1). */
export function fieldAt(p, lon, lat) {
  const f = { cloud: 0, clear: 0, storm: 0, dust: 0, haze: 0, wet: 0, dry: 0, frost: 0, snow: 0 };
  for (const c of p.cells) {
    const d = Math.hypot((lon - c.lon) / c.rLon, (lat - c.lat) / c.rLat);
    const w = 1 - smooth(0.55, 1.25, d);
    if (w <= 0) continue;
    for (const k of Object.keys(f)) f[k] = Math.max(f[k], c[k] * w);
  }
  return f;
}
/** The sound bed for a view centred on (lon, lat): fire near a bushfire, storm or rain under wet weather. */
export function ambienceAt(p, lon, lat, shocks = []) {
  for (const s of shocks) {
    if ((s.type !== "fire" && s.type !== "megafire") || s.stage !== "active") continue;
    const dKm = Math.hypot((lon - s.lon) * KM_PER_DEG * Math.cos((lat * Math.PI) / 180), (lat - s.lat) * KM_PER_DEG), r = Math.max(150, (s.radiusKm || 100) * 2);
    if (dKm < r) return { kind: "fire", level: +clamp((1 - dKm / r) * 0.6 + 0.4 * (s.intensity ?? 0.7), 0.2, 1).toFixed(2) };
  }
  const f = fieldAt(p, lon, lat);
  if (f.storm > 0.42) return { kind: "storm", level: +clamp(f.storm, 0.2, 1).toFixed(2) };
  if (f.wet > 0.18 && f.cloud > 0.12) return { kind: "rain", level: +clamp(0.3 + f.wet * 0.7, 0.2, 1).toFixed(2) };
  return { kind: null, level: 0 };
}
