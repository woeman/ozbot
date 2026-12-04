// Weather patterns (hub/weather/patterns.js): the named regional regimes, how the Pacific and the engine's shocks move
// them, and the summary the hub badge reads.
import test from "node:test";
import assert from "node:assert/strict";
import { weatherPatterns, summarise, seasonOf, fieldAt, ambienceAt, REGIONS, REGIMES } from "../hub/weather/patterns.js";
import { HubGame } from "../hub/game.js";

const reg = (p, id) => p.regions.find((r) => r.id === id);
const [DALBY_LON, DALBY_LAT] = [151.26, -27.18];

test("seasons: southern seasons and the Top End's wet and dry", () => {
  assert.equal(seasonOf(1).key, "summer"); assert.equal(seasonOf(4).key, "autumn");
  assert.equal(seasonOf(7).key, "winter"); assert.equal(seasonOf(10).key, "spring"); assert.equal(seasonOf(12).key, "summer");
  assert.equal(seasonOf(1).tropics.key, "wet"); assert.equal(seasonOf(7).tropics.key, "dry");
  assert.equal(seasonOf(7.9).monthName, "July");
});

test("the calendar: monsoon and cyclone season up north in summer, dry season in winter", () => {
  const jan = weatherPatterns({ month: 1 }), jul = weatherPatterns({ month: 7 }), oct = weatherPatterns({ month: 10.6 });
  assert.ok(["monsoon", "cyclone"].includes(reg(jan, "topEnd").regime));
  assert.ok(jan.regions.some((r) => r.regime === "cyclone"), "somewhere on the northern coast is on cyclone watch");
  assert.equal(reg(jan, "gulf").regime, "monsoon");
  assert.equal(reg(jul, "topEnd").regime, "dry"); assert.equal(reg(jul, "kimberley").regime, "dry");
  assert.equal(reg(oct, "topEnd").regime, "buildup");
  assert.ok(jan.offshoreCyclone); assert.ok(!jul.offshoreCyclone);
});

test("the calendar: cold fronts and alpine snow in winter, frost on the Downs in spring, storms there in summer", () => {
  const jul = weatherPatterns({ month: 7 }), sep = weatherPatterns({ month: 9 }), jan = weatherPatterns({ month: 1 });
  for (const id of ["victoria", "swWA", "tasmania", "adelaide"]) assert.equal(reg(jul, id).regime, "coldfront", id);
  assert.equal(reg(jul, "alps").regime, "snow");
  for (const m of [6, 7, 8, 9]) assert.equal(reg(weatherPatterns({ month: m }), "alps").regime, "snow", "month " + m);
  for (const m of [11, 12, 1, 2, 3, 4]) assert.notEqual(reg(weatherPatterns({ month: m }), "alps").regime, "snow", "month " + m);
  assert.equal(reg(sep, "downs").regime, "frost"); assert.match(reg(sep, "downs").note, /frost/i);
  assert.equal(reg(jan, "downs").regime, "storms");
  assert.ok(fieldAt(jul, 148.3, -36.5).snow > 0.5, "the map gets snow on the Alps");
  assert.ok(fieldAt(jan, 148.3, -36.5).snow === 0);
});

test("El Niño: heatwaves, fire weather, dust and drought; La Niña: floods and rain in the desert", () => {
  const nino = weatherPatterns({ month: 1, enso: 1 }), nina = weatherPatterns({ month: 1.5, enso: -1 }), base = weatherPatterns({ month: 1 });
  assert.equal(nino.ensoLabel, "El Niño"); assert.match(nino.headline, /El Niño summer/);
  assert.ok(["firewx", "heatwave"].includes(reg(nino, "victoria").regime));
  assert.ok(["heatwave", "dust"].includes(reg(nino, "centre").regime));
  assert.ok(reg(nino, "topEnd").intensity < reg(base, "topEnd").intensity || reg(nino, "topEnd").regime !== reg(base, "topEnd").regime, "a weaker monsoon");
  assert.ok(fieldAt(weatherPatterns({ month: 11, enso: 1 }), 133, -25).dust > 0.3, "El Niño spring: dust over the inland");
  assert.equal(reg(nina, "centre").regime, "desertrain");
  // the engine's own numbers win over the climate: a parched zone is a drought, a sodden one floods
  const zones = { qldInland: { rainfallAnomaly: -0.7, soilMoisture: 0.08, fireDanger: 0.2, heat: 0.4 }, nswCoast: { rainfallAnomaly: 0.8, soilMoisture: 0.9, fireDanger: 0, heat: -0.2 } };
  const p = weatherPatterns({ month: 3, enso: 0, zones });
  assert.equal(reg(p, "downs").regime, "drought"); assert.equal(reg(p, "nswCoast").regime, "flood");
  assert.ok(fieldAt(p, DALBY_LON, DALBY_LAT).dry > 0.6); assert.ok(fieldAt(p, 151.3, -32.6).wet > 0.6);
});

test("the known gap: an injected shock moves the map's weather where it is", () => {
  const calm = weatherPatterns({ month: 5 });
  const before = fieldAt(calm, DALBY_LON, DALBY_LAT);
  const drought = weatherPatterns({ month: 5, shocks: [{ type: "drought", lon: 151.0, lat: -27.4, radiusKm: 300, intensity: 0.9, stage: "active", label: "Drought on the Downs" }] });
  const f = fieldAt(drought, DALBY_LON, DALBY_LAT);
  assert.ok(f.dry > before.dry + 0.4 && f.dust > 0.4 && f.clear > 0.4, JSON.stringify(f));
  assert.equal(reg(drought, "downs").regime, "drought"); assert.match(reg(drought, "downs").note, /Drought on the Downs/);
  const flood = weatherPatterns({ month: 5, shocks: [{ type: "flood", lon: 153.28, lat: -28.81, radiusKm: 120, intensity: 0.8, stage: "active", label: "Northern Rivers flood" }] });
  const g = fieldAt(flood, 153.28, -28.81);
  assert.ok(g.wet > 0.6 && g.storm > 0.4 && g.cloud > 0.4, JSON.stringify(g));
  assert.equal(ambienceAt(flood, 153.28, -28.81).kind, "storm");
  // a shock outside every named region still gets its own cell
  const far = weatherPatterns({ month: 5, shocks: [{ type: "drought", lon: 121.5, lat: -26, radiusKm: 250, intensity: 1, stage: "active" }] });
  assert.ok(fieldAt(far, 121.5, -26).dry > 0.8);
  // warnings are weaker than the real thing, and a cyclone the engine runs replaces the decorative one at sea
  const warn = weatherPatterns({ month: 5, shocks: [{ type: "drought", lon: 151.0, lat: -27.4, radiusKm: 300, intensity: 0.9, stage: "warning" }] });
  assert.ok(fieldAt(warn, 151.0, -27.4).dry < f.dry);
  assert.equal(weatherPatterns({ month: 1, shocks: [{ type: "cyclone", lon: 118.6, lat: -20.3, radiusKm: 300, intensity: 1, stage: "active", label: "Cyclone Ilsa" }] }).offshoreCyclone, false);
});

test("ambience: fire near an active bushfire, nothing in fine weather", () => {
  const fire = [{ type: "fire", lon: 150.31, lat: -33.71, radiusKm: 60, intensity: 0.8, stage: "active" }];
  const p = weatherPatterns({ month: 1, shocks: fire });
  assert.equal(ambienceAt(p, 150.4, -33.8, fire).kind, "fire");
  assert.equal(ambienceAt(p, 116, -32, fire).kind, null, "Perth cannot hear it");
  assert.equal(ambienceAt(weatherPatterns({ month: 7 }), 133, -25).kind, null);
  assert.ok(["storm", "rain"].includes(ambienceAt(weatherPatterns({ month: 1.5 }), 132.5, -13.8).kind), "the monsoon is audible");
});

test("summary: the shape the hub badge reads, for every month and phase", () => {
  for (let m = 1; m <= 12; m++) for (const enso of [-1, 0, 1]) {
    const p = weatherPatterns({ month: m, enso }), s = summarise(p);
    assert.equal(s.month, m); assert.ok(s.season.key && s.season.name && s.season.icon);
    assert.ok(typeof s.headline === "string" && s.headline.length > 8 && s.headline.length < 140, s.headline);
    assert.equal(s.regions.length, REGIONS.length);
    for (const r of s.regions) { assert.ok(r.name && r.icon && r.note, JSON.stringify(r)); assert.ok(REGIMES[r.regime], r.regime); }
    for (const r of s.regions) assert.ok(r.label && r.lon > 110 && r.lon < 156 && r.lat < -9 && r.lat > -45 && r.rLon > 0 && r.rLat > 0, "a region says where it is, so the hub can fly there: " + JSON.stringify(r));
    for (const c of p.cells) for (const k of ["cloud", "clear", "storm", "dust", "haze", "wet", "dry", "frost", "snow"]) assert.ok(c[k] >= 0 && c[k] <= 1, k + " " + c[k]);
  }
  assert.match(weatherPatterns({ month: 7 }).headline, /^Winter: /);
});

test("wired to the real game: the engine's zones, ENSO phase and shocks feed straight in", () => {
  const g = new HubGame({ seed: 11 });
  for (let i = 0; i < 8; i++) { const r = g.step(); if (r.blocked) break; }
  const month = +g.snap.date.slice(5);
  const before = weatherPatterns({ month, enso: g.shocks.s.enso.phase, zones: g.eco.ms.weather.zones, shocks: g.visuals() });
  assert.equal(before.regions.length, REGIONS.length);
  g.triggerEvent("drought");
  assert.ok(g.visuals().some((v) => v.type === "drought" && v.stage === "warning"), "the engine warns of the drought this month");
  const vis = g.shocks.visuals(g.snap.month + 1);            // next month it is under way
  assert.ok(vis.some((v) => v.type === "drought" && v.stage === "active"), "the engine draws the drought");
  const after = weatherPatterns({ month, enso: g.shocks.s.enso.phase, zones: g.eco.ms.weather.zones, shocks: vis });
  const d = vis.find((v) => v.type === "drought");
  assert.ok(fieldAt(after, d.lon, d.lat).dry > 0.5, "and the weather layer now shows it");
  assert.ok(after.regions.some((r) => r.regime === "drought"));
});
