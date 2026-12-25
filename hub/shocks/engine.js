// The shock roller, the pacing director and the response cards (Phase 2, milestone 5).
//
// One roller for the whole game (design rule 3: the engine's own random events stay off). Each month,
// before the economy advances, month(eco):
//   1. reads the weather layer (ENSO, the Indian Ocean Dipole, soil moisture, fire weather) and keeps its
//      own slow state: fuel load by place, the drought ladder, and hidden meters (diplomatic tension,
//      world leverage, new mine capacity, the real-wage squeeze)
//   2. rolls every shock in the catalogue, lets the pacing director thin them, and starts the survivors:
//      an engine event or custom event through SharedEconomy.injectShock(), item-specific commodity moves,
//      a news item with the "why", and a record the map draws from
//   3. plays follow-up news ("beats") for shocks under way, and warnings for ones that are building
//   4. answers response cards for any seat on autopilot, and leaves the player's waiting (the hub's gate)
//
// Deterministic in (seed, month, decisions). All state is plain data: serialize() / new ShockEngine(seed, save).
// Pure and DOM-free. It reaches into SharedEconomy in four places the module has no public call for yet,
// all marked "(reach)": news items, a direct engine event for relief, fiscal packages while the Treasurer
// is on autopilot, and an emergency cash-rate move between meetings.
import { ENGINE_EVENTS, ENGINE_EVENT_BY_ID, SITES } from "../../vendor/ozbot-economy.mjs";
import { SHOCKS, SHOCK_BY_ID, DROUGHT, ENGINE_OTHERS, CYCLONE_NAMES, TIER_SCALE, DIFFICULTY } from "./catalogue.js";
import { TREASURY_CARDS, RBA_CARDS, PROGRAMS, card as cardOf } from "./responses.js";
import { u, pick, weighted, between } from "./rng.js";

export { DIFFICULTY, PROGRAMS, TREASURY_CARDS, RBA_CARDS, SHOCKS, DROUGHT };
export const SHOCKS_VERSION = 1;

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const MAPPED = new Set(["bushfires", "drought", "floods", "cyclone", "heatwave_grid", "pandemic", "global_financial_crisis", "commodity_collapse", "export_bans", "strikes", "cyber_attack"]);
const CANBERRA = { lon: 149.13, lat: -35.31 }, MARTIN_PLACE = { lon: 151.21, lat: -33.87 };
const CAPITALS = [{ lon: 151.21, lat: -33.87 }, { lon: 144.96, lat: -37.81 }, { lon: 153.02, lat: -27.47 }, { lon: 115.86, lat: -31.95 }, { lon: 138.6, lat: -34.93 }, { lon: 147.33, lat: -42.88 }, { lon: 130.84, lat: -12.46 }, { lon: 149.13, lat: -35.31 }];
const ENSO_NAME = { "-1": "La Niña", 0: "neutral", 1: "El Niño" };

/**
 * Balance knobs (cal), set by the December 2026 balance pass with tools/balance.mjs.
 *   others         how often the engine's "world" events fire, against the engine's own odds. At 1 a game saw
 *                  about twelve a decade and two recessions a decade (Australia had one in 33 years); 0.35 gives
 *                  about four a decade.
 *   good, bad      multipliers on good-news and bad-news rates. good was 1.6 to offset the weight of bad
 *                  events; with the oversized events cut down (ENGINE_OTHERS.mag) it is no longer needed.
 *   othersBadMag, othersGoodMag   size of world events.
 *   skip           calibration only: catalogue ids to leave out.
 */
export const TUNE = { good: 1, bad: 0.85, others: 0.35, othersBad: 0.6, othersBadMag: 0.7, othersGoodMag: 1, drought: 1, catalogue: 1, respond: 1 };

const fill = (text, rec) => text.replace(/\{place\}/g, rec.place).replace(/\{name\}/g, rec.name || "").replace(/\{state\}/g, STATE_NAME[rec.state] || "the country").replace(/\{title\}/g, theTitle(rec.title))
  .replace(/\b([Tt]he) the\b/g, "$1").replace(/^[a-z]/, (c) => c.toUpperCase()).replace(/(\. )the /g, (m0, a) => a + "The ");
/** "the flood", "Cyclone Marlo", "the China trade restrictions" */
export const theTitle = (t) => (/^Cyclone /.test(t) ? t : "the " + (/^China/.test(t) ? t : t[0].toLowerCase() + t.slice(1)));
const STATE_NAME = { NSW: "New South Wales", VIC: "Victoria", QLD: "Queensland", WA: "Western Australia", SA: "South Australia", TAS: "Tasmania", NT: "the Northern Territory", ACT: "the ACT" };
const lower = (t) => (/^(China|Cyclone)/.test(t) ? t : t[0].toLowerCase() + t.slice(1));
const cap = (t) => t[0].toUpperCase() + t.slice(1);

/** A place that is two places ("Karratha and Dampier") takes a plural verb. */
const PLURAL = { is: "are", was: "were", has: "have", battens: "batten" };
export function agree(text, rec) {
  const place = rec && rec.place;
  if (!place || !/ and /.test(place)) return text;
  const at = text.toLowerCase().indexOf(place.toLowerCase());
  if (at < 0) return text;
  const rest = text.slice(at + place.length);
  return text.slice(0, at + place.length) + rest.replace(/^ (is|was|has|battens)\b/, (m0, v) => " " + PLURAL[v]);
}
/**
 * Where a "world" event's news comes from. The engine's list mixes events abroad with ones at home (a ministerial
 * scandal, a skills shortage, a share-market fall), and a home event filed under "World" reads as wrong.
 */
const ABROAD = new Set(["global_recession", "us_slowdown", "china_stimulus", "china_property_slump", "commodity_supercycle", "trade_war", "asia_boom", "india_trade_deal", "eurozone_crisis", "emerging_crisis",
  "world_rates_up", "world_inflation", "oil_shock", "energy_crisis", "shipping_disruption", "supply_chain_fragmentation", "lng_boom", "lithium_boom", "gold_rally", "iron_ore_supply", "ai_revolution"]);
export function worldSource(ev) {
  return ABROAD.has(ev.id) ? "World" : ev.id === "political_scandal" ? "Canberra" : ev.id === "share_crash" ? "Markets" : "Economy";
}

export class ShockEngine {
  /** opts: { difficulty: gentle | standard | brutal, on: false to start with random events off } */
  constructor(seed, save = null, opts = {}) {
    this.seed = seed >>> 0;
    this.s = save && save.v === SHOCKS_VERSION ? structuredClone(save) : {
      v: SHOCKS_VERSION, on: opts.on !== false, difficulty: opts.difficulty || "standard",
      meters: { tension: 0.3, leverage: 0.35, capacity: 0.1, wageSqueeze: 0, moralHazard: 0, fmdNearby: 0 },
      fuel: {}, resilience: {}, soil: {}, drought: {}, enso: { phase: 0, run: 0 },
      active: [], pending: [], packages: [], programs: [], warned: {}, breatherUntil: -1, n: 0, names: 0, counts: {},
    };
  }
  serialize() { return structuredClone(this.s); }
  get on() { return this.s.on; }
  set on(v) { this.s.on = !!v; }
  get difficulty() { return this.s.difficulty; }
  set difficulty(d) { if (DIFFICULTY[d]) this.s.difficulty = d; }
  get active() { return this.s.active; }
  get programs() { return this.s.programs; }

  // ------------------------------------------------------------------ the month
  /** Call once a month, before eco.advanceMonth(). Returns the records started this month. */
  month(eco) {
    const s = this.s, m = eco.month + 1, cal = eco.nextCalendar, ctx = this._ctx(eco, m, cal);
    const started = [];
    this._climate(eco, ctx);
    this._meters(eco, ctx);
    this._expire(eco, m);
    this._retire(eco, m);
    this._beats(eco, m);
    this._droughts(eco, ctx, started);
    if (s.on) { if (TUNE.catalogue) this._roll(eco, ctx, started); if (TUNE.others) this._others(eco, ctx, started); }
    this._warnings(eco, ctx);
    this.resolveAuto(eco);
    return started;
  }

  _ctx(eco, m, cal) {
    const s = this.s, w = eco.ms.weather, self = this;
    const zone = (id) => {
      const z = (id && w.zones[id]) || {};
      return { rain: z.rainfallAnomaly || 0, soil: z.soilMoisture ?? 0.5, fire: z.fireDanger || 0, heat: z.heat || 0, cyc: z.cycloneRisk || 0, snow: z.snowDepth || 0 };
    };
    return {
      m, month: cal.month, year: cal.year, seed: this.seed, enso: s.enso.phase, iod: w.iod, ensoRun: s.enso.run, zone,
      fuel: (placeId) => s.fuel[placeId] ?? 0.5, resilience: (placeId) => s.resilience[placeId] || 0,
      goodSeason: (z) => { const h = s.soil[z] || []; return h.length >= 6 && h.reduce((a, b) => a + b, 0) / h.length > 0.6; },
      ind: eco.ms.shown, meters: s.meters, programs: new Set(s.programs),
      isActive: (id) => s.active.some((r) => r.id === id && m < r.startM + r.months),
      isActiveAt: (id, state) => s.active.some((r) => r.id === id && (r.state === state || r.state === "national") && m < r.startM + r.months),
      mult: DIFFICULTY[s.difficulty].mult,
    };
  }

  _climate(eco, ctx) {
    const s = this.s, w0 = eco.ms.weather;
    // The Bureau's declaration, with hysteresis: an event is declared when the index is clearly past the
    // threshold and stays declared until it has clearly gone, so the phase does not flicker month to month.
    const idx = w0.ensoIdx, was = s.enso.phase;
    const phase = was === 0 ? (idx > 0.62 ? 1 : idx < -0.62 ? -1 : 0) : (was > 0 ? idx > 0.22 : idx < -0.22) || s.enso.run < 4 ? was : 0;
    const w = { enso: phase };
    if (w.enso !== s.enso.phase) {
      const from = s.enso.phase; s.enso = { phase: w.enso, run: 0 };
      if (ctx.m > 1) {
        const hl = w.enso > 0 ? "Bureau declares El Niño: a drier, hotter year ahead for the east" : w.enso < 0 ? "Bureau declares La Niña: a wet year ahead, with more floods and cyclones" : `${ENSO_NAME[from]} is over, the Bureau says: the Pacific is back to neutral`;
        const why = w.enso > 0 ? "El Niño roughly doubles the odds of drought and lifts fire danger in the south-east. Farmers, fire services and the Budget can all see it coming." : w.enso < 0 ? "La Niña doubles the odds of big floods on the east coast and brings more cyclones. It also fills dams and sets up good harvests." : "Disaster odds return to normal. Fuel that grew in the wet years is still there for the next dry one.";
        this._news(eco, { kind: "climate", source: "Bureau of Meteorology", headline: hl, why, major: w.enso !== 0, icon: w.enso > 0 ? "☀" : w.enso < 0 ? "🌧" : "🌤" }, ctx.m);
      }
    } else s.enso.run++;
    ctx.enso = s.enso.phase; ctx.ensoRun = s.enso.run;
    for (const [id, z] of Object.entries(w0.zones)) { const h = (s.soil[id] = s.soil[id] || []); h.push(+z.soilMoisture.toFixed(3)); if (h.length > 9) h.shift(); }
    // fuel grows every month, faster in wet ones; a fire burns it off (see _start)
    for (const def of SHOCKS) if (def.id === "bushfire") for (const pl of def.places) {
      const rain = ctx.zone(pl.zone).rain;
      s.fuel[pl.id] = clamp((s.fuel[pl.id] ?? 0.5) + 0.006 + 0.012 * Math.max(0, rain), 0, 1);
    }
    for (const k of Object.keys(s.resilience)) s.resilience[k] = Math.max(0, s.resilience[k] - 0.002);   // fades over about 15 years
  }

  _meters(eco, ctx) {
    const M = this.s.meters, ind = ctx.ind, r = (key) => u(this.seed, "meter:" + key, ctx.m) - 0.5;
    M.tension = clamp(M.tension + 0.03 * (0.3 - M.tension) + 0.13 * r("tension"), 0, 1);
    const froth = clamp((ind.dwellingPriceYoY ?? 0) / 12, -0.6, 1.2) + clamp((ind.creditGrowth ?? 5) - 6, -3, 6) / 8;
    M.leverage = clamp(M.leverage + 0.02 * (0.35 - M.leverage) + 0.012 * froth + 0.05 * r("leverage"), 0, 1);
    const cp = (eco.ms.shownEnv.commodityPrice || 1);
    M.capacity = clamp(M.capacity * 0.985 + 0.02 * Math.max(0, cp - 1.12), 0, 1);
    M.wageSqueeze = clamp(0.92 * M.wageSqueeze + 0.08 * clamp(((ind.cpi ?? 2.5) - (ind.wageGrowth ?? 3)) / 2, -1, 1), -1, 1);
    M.moralHazard = clamp(M.moralHazard * 0.992, -0.5, 1);
    if (M.fmdNearby > 0) M.fmdNearby--;
    else if (this.s.on && u(this.seed, "fmdNearby", ctx.m) < 0.05 / 12) M.fmdNearby = 18;
  }

  // ------------------------------------------------------------------ rolling
  _roll(eco, ctx, started) {
    const s = this.s;
    for (const def of SHOCKS) {
      if (def.scripted) continue;
      if (TUNE.skip && TUNE.skip.includes(def.id)) continue;   // calibration only
      for (const pl of def.places) {
        if (s.active.some((r) => r.id === def.id && r.placeId === pl.id && ctx.m < r.startM + r.months + 2)) continue;
        const tone = def.tone === "good" ? TUNE.good : TUNE.bad;
        let p = def.p(ctx, pl) * tone;
        if (!(p > 0)) continue;
        if (u(this.seed, `roll:${def.id}:${pl.id}`, ctx.m) >= Math.min(0.9, p)) continue;
        const weights = { ...def.tiers(ctx, pl) };
        // difficulty scales the big tiers, not how often something happens at all
        if (weights.minor) { if (weights.major) weights.major *= ctx.mult; if (weights.severe) weights.severe *= ctx.mult; }
        else if (ctx.mult < 1 && u(this.seed, `gentle:${def.id}:${pl.id}`, ctx.m) > ctx.mult && def.tone !== "good") continue;
        let tier = weighted(weights, this.seed, `tier:${def.id}:${pl.id}`, ctx.m);
        tier = this._pace(def, tier, ctx.m);
        if (!tier || !def.tier[tier]) continue;
        started.push(this._start(eco, def, pl, tier, ctx.m));
      }
    }
  }

  /** The pacing director: one severe event at a time, two major, and a breather after a severe one. */
  _pace(def, tier, m) {
    if (def.tone === "good" || tier === "minor") return tier;
    const s = this.s, live = s.active.filter((r) => r.tone === "bad" && m < r.startM + r.months);
    const severe = live.filter((r) => r.tier === "severe").length, major = live.filter((r) => r.tier === "major").length;
    const down = () => (def.tier.minor ? "minor" : null);
    if (tier === "severe") {
      if (severe >= 1 || m < s.breatherUntil) return def.tier.major && major < 2 && m >= s.breatherUntil ? "major" : down();
      return tier;
    }
    if (major >= 2 || (m < s.breatherUntil && DIFFICULTY[s.difficulty].breather > 0)) return down();
    return tier;
  }

  _others(eco, ctx, started) {
    const s = this.s, liveBad = s.active.filter((r) => r.engineOther && r.tone === "bad" && ctx.m < r.startM + r.months).length;
    for (const ev of ENGINE_EVENTS) {
      const o = ENGINE_OTHERS[ev.id];
      if (!o || MAPPED.has(ev.id) || (TUNE.only && !TUNE.only.includes(ev.cat) && !TUNE.only.includes(ev.id)) || (TUNE.tone && o.tone !== TUNE.tone)) continue;
      if (s.active.some((r) => r.id === ev.id && ctx.m < r.startM + r.months + 6)) continue;
      const tone = (o.rate ?? 1) * (o.tone === "good" ? TUNE.good : o.tone === "bad" ? TUNE.othersBad * (ctx.mult < 1 ? 0.75 : ctx.mult > 1 ? 1.2 : 1) : 1);
      if (u(this.seed, "other:" + ev.id, ctx.m) >= (ev.prob / 3) * tone * TUNE.others) continue;
      if (o.tone === "bad" && (liveBad >= 3 || ctx.m < s.breatherUntil)) continue;
      const mag = +(between(ev.mag[0], ev.mag[1], this.seed, "omag:" + ev.id, ctx.m) * (o.mag ?? 1) * (o.tone === "bad" ? TUNE.othersBadMag * (ctx.mult > 1 ? 1.2 : 1) : o.tone === "good" ? TUNE.othersGoodMag : 1)).toFixed(2);
      const months = 3 * Math.round(between(ev.dur[0], ev.dur[1], this.seed, "odur:" + ev.id, ctx.m));
      started.push(this._startOther(eco, ev, o, mag, months, ctx.m));
    }
  }

  // ------------------------------------------------------------------ starting a shock
  _rec(def, pl, tier, m, T) {
    const s = this.s;
    const rec = {
      key: `${def.id}:${++s.n}`, id: def.id, title: def.title, cat: def.cat, tone: def.tone, tier, fx: def.fx, icon: def.icon,
      placeId: pl.id, place: pl.name, state: pl.state, lon: pl.lon, lat: pl.lat, radiusKm: T.radiusKm || pl.r || 80, heading: pl.heading ?? null,
      startM: m, months: T.months, sites: this._sitesOf(def, pl, tier), beats: [], resp: {},
    };
    if (def.named) { rec.name = CYCLONE_NAMES[s.names++ % CYCLONE_NAMES.length]; rec.title = `Cyclone ${rec.name}`; }
    if (pl.ore) rec.ore = true; if (pl.coal) rec.coal = true;
    if (def.flowFrom) rec.flowFrom = def.flowFrom;
    return rec;
  }
  _sitesOf(def, pl, tier) {
    if (def.minorLocal && tier === "minor") return [];
    const all = Object.keys(def.sites || {});
    if (pl.sites && pl.sites.length) return all.filter((id) => pl.sites.includes(id));
    return ["economic", "bio"].includes(def.cat) || pl.state === "national" ? all : [];
  }

  _start(eco, def, pl, tier, m, { quiet = false } = {}) {
    const s = this.s, T = def.tier[tier], rec = this._rec(def, pl, tier, m, T);
    const headline = agree(fill(pick(def.headlines[tier] || def.headlines.major || [def.title], this.seed, "hl:" + rec.key, m), rec), rec);
    const why = whyOf(def, pl), meta = { key: rec.key, icon: def.icon, tone: def.tone, tier, chain: chainOf(def, pl), lon: rec.lon, lat: rec.lat, shock: def.id };
    const region = rec.sites.length === 1 ? rec.sites[0] : pl.state || "national";
    if (T.engine || T.custom) {
      const first = T.engine ? { id: T.engine.id, mag: T.engine.mag } : { id: "oz_" + def.id, custom: { title: def.title, shape: T.custom.shape, effects: T.custom.effects, dur: [1, 2], mag: [1, 1] }, mag: 1 };
      eco.injectShock({ ...first, months: T.months, title: rec.title, region, severity: tier, supply: !!T.supply, headline, why });
      Object.assign(eco.ms.news[eco.ms.news.length - 1], meta, { source: sourceOf(def, pl) });   // (reach) tag the item for the map and the explainer
      if (T.engine && T.custom) this._engineEvent(eco, "oz_" + def.id + "_extra", { title: def.title, shape: T.custom.shape, effects: T.custom.effects }, 1, T.months);
    } else {
      this._news(eco, { kind: "shock", source: sourceOf(def, pl), id: def.id, region, headline, why, major: false, ...meta }, m);
    }
    for (const [item, pct, months] of (def.commodityAt ? def.commodityAt(pl, tier) : [])) eco.commodityShock(item, pct, months);
    // consequences for the roller's own state
    if (def.id === "bushfire" || def.id === "megafire") { for (const k of def.id === "megafire" ? ["blueMountains", "southCoast", "snowy", "canberra", "gippsland"] : [pl.id]) s.fuel[k] = (s.fuel[k] ?? 0.5) * (tier === "minor" ? 0.75 : 0.25); }
    if (def.id === "gfc") s.meters.leverage = 0.05;
    if (def.id === "commodityCrash") s.meters.capacity = 0;
    if (def.id === "tradeBan") s.meters.tension = Math.max(s.meters.tension, 0.7);
    if (def.id === "fmd") s.meters.fmdNearby = 0;
    if (tier === "severe" && def.tone === "bad") s.breatherUntil = m + T.months + DIFFICULTY[s.difficulty].breather;
    s.counts[def.id + ":" + tier] = (s.counts[def.id + ":" + tier] || 0) + 1;
    s.active.push(rec);
    if (tier !== "minor" && !quiet) this._ask(def, rec, m);
    return rec;
  }

  _startOther(eco, ev, o, mag, months, m) {
    const s = this.s;
    const rec = { key: `${ev.id}:${++s.n}`, id: ev.id, title: ev.title, cat: "world", tone: o.tone, tier: mag > 1 ? "severe" : "major", fx: o.place ? (o.tone === "good" ? "boom" : "disease") : null, icon: o.tone === "good" ? "📈" : o.tone === "bad" ? "📉" : "🏠",
      placeId: null, place: "Australia", state: "national", lon: o.place?.lon ?? null, lat: o.place?.lat ?? null, radiusKm: 140, heading: null, startM: m, months, sites: [], beats: [], resp: {}, engineOther: true };
    if (o.from) rec.flowFrom = o.from;
    eco.injectShock({ id: ev.id, mag, months, severity: rec.tier, supply: !!ev.effects.cost && !ev.effects.confC });
    // a boom named after one commodity moves that commodity's own price, not only the basket (item: % at full size)
    for (const [item, pct] of Object.entries(o.item || {})) eco.commodityShock(item, pct * Math.min(1.5, mag), months);
    const chain = chainFor(ev);
    Object.assign(eco.ms.news[eco.ms.news.length - 1], { key: rec.key, icon: rec.icon, tone: o.tone, tier: rec.tier, chain, lon: rec.lon, lat: rec.lat, shock: ev.id, source: worldSource(ev) });   // (reach)
    if (!eco.ms.news[eco.ms.news.length - 1].why) eco.ms.news[eco.ms.news.length - 1].why = whyFor(ev);
    for (const [k, v] of Object.entries(o.meter || {})) s.meters[k] = clamp(s.meters[k] + v, 0, 1);
    s.counts["other:" + o.tone] = (s.counts["other:" + o.tone] || 0) + 1;
    s.active.push(rec);
    return rec;
  }

  // ------------------------------------------------------------------ drought ladder
  /** The drought district a business sits in, if the Bureau has it on watch or in drought: { place, stage } or null. */
  droughtAt(siteId) {
    for (const pl of DROUGHT.places) { const d = this.s.drought[pl.id]; if (d && d.stage > 0 && (pl.sites || []).includes(siteId)) return { place: pl.name, stage: DROUGHT.stages[d.stage] }; }
    return null;
  }
  _droughts(eco, ctx, started) {
    const s = this.s, w = eco.ms.weather;
    for (const pl of DROUGHT.places) {
      const d = (s.drought[pl.id] = s.drought[pl.id] || { stage: 0, since: 0, key: null, low: 0 });
      const h = s.soil[pl.zone] || [], mean = h.length ? h.slice(-6).reduce((a, b) => a + b, 0) / Math.min(6, h.length) : 0.5, now = ctx.zone(pl.zone).soil;
      const guard = ctx.programs.has("droughtFund") ? 0.8 : 1;
      if (d.stage === 0 && h.length >= 6 && mean < 0.16) { d.stage = 1; d.since = ctx.m; this._news(eco, { kind: "climate", source: "Bureau of Meteorology", headline: fill(DROUGHT.headlines.watch[0], { place: pl.name, title: "drought", state: pl.state }), why: "Two dry seasons in a row. If the next rains fail too, a drought will be declared.", icon: "☀", tone: "bad", lon: pl.lon, lat: pl.lat }, ctx.m); }
      else if (d.stage === 1 && mean < 0.065 && ctx.m - d.since >= 3 && s.on && TUNE.drought) {
        if (this._pace(DROUGHT, "major", ctx.m) === "major") { d.stage = 2; d.since = ctx.m; const rec = this._startDrought(eco, pl, "major", ctx.m, guard); d.key = rec.key; started.push(rec); }
      } else if (d.stage === 2 && mean < 0.012 && ctx.m - d.since >= 9) {
        d.stage = 3; d.since = ctx.m; const rec = this._startDrought(eco, pl, "severe", ctx.m, guard, d.key); started.push(rec);
      }
      if (d.stage > 0 && (now > 0.42 || mean > 0.34)) {
        const was = d.stage, key = d.key; d.stage = 0; d.key = null; d.since = ctx.m;
        const rec = s.active.find((r) => r.key === key);
        if (rec) rec.months = Math.max(1, ctx.m - rec.startM);          // the drought on the map ends with the rain
        if (was >= 2) started.push(this._start(eco, SHOCK_BY_ID.droughtBreaks, pl, "major", ctx.m, { quiet: true }));
      } else if (d.stage >= 2) {
        const rec = s.active.find((r) => r.key === d.key);
        // still dry: the drought goes on. Past its first term nobody knows when it ends, so the screen says "ongoing", not a countdown.
        if (rec && ctx.m - rec.startM + 2 > rec.months) { rec.months = ctx.m - rec.startM + 2; rec.openEnded = true; }
      }
      void w;
    }
  }
  _startDrought(eco, pl, tier, m, guard, existingKey = null) {
    const s = this.s, T = DROUGHT.tier[tier];
    let rec = existingKey && s.active.find((r) => r.key === existingKey);
    if (rec) { rec.tier = "severe"; rec.title = "Severe drought"; rec.radiusKm = (pl.r || 300) * T.radiusScale; rec.deepenedM = m; }
    else { rec = this._rec(DROUGHT, pl, tier, m, { months: T.months, radiusKm: (pl.r || 300) * T.radiusScale }); s.active.push(rec); }
    const headline = agree(fill(pick(DROUGHT.headlines[tier], this.seed, "hl:" + rec.key + tier, m), rec), rec);
    eco.injectShock({ id: "drought", mag: +(T.engine.mag * guard).toFixed(2), months: T.months, title: rec.title, region: rec.sites.length === 1 ? rec.sites[0] : pl.state, severity: tier, supply: true, headline, why: DROUGHT.why });
    Object.assign(eco.ms.news[eco.ms.news.length - 1], { key: rec.key, icon: DROUGHT.icon, tone: "bad", tier, chain: DROUGHT.chain, lon: rec.lon, lat: rec.lat, shock: "drought", source: "Bureau of Meteorology" });   // (reach)
    this._engineEvent(eco, "oz_drought_loss", { title: "Drought", shape: "hump", effects: { supplyLoss: tier === "severe" ? 0.004 : 0.0025 } }, guard, T.months);
    for (const [item, pct, months] of DROUGHT.commodity[tier]) eco.commodityShock(item, pct, months);
    s.counts["drought:" + tier] = (s.counts["drought:" + tier] || 0) + 1;
    if (tier === "severe") s.breatherUntil = Math.max(s.breatherUntil, m + DIFFICULTY[s.difficulty].breather);
    this._ask(DROUGHT, rec, m);
    return rec;
  }

  // ------------------------------------------------------------------ upkeep
  _retire(eco, m) {
    const s = this.s;
    for (const r of s.active) {
      // a trade ban ends with the restrictions being lifted: good news for the same places
      if (r.id === "tradeBan" && !r.lifted && m >= r.startM + r.months) { r.lifted = true; s.meters.tension = Math.min(s.meters.tension, 0.3); this._start(eco, SHOCK_BY_ID.exportDeal, SHOCK_BY_ID.exportDeal.places[0], "major", m, { quiet: true }); }
    }
    s.active = s.active.filter((r) => m < r.startM + r.months + recovery(r));
    s.pending = s.pending.filter((p) => s.active.some((r) => r.key === p.key));
  }

  _beats(eco, m) {
    const said = new Set();
    for (const r of this.s.active) {
      const def = defOf(r); if (!def || !def.beats) continue;
      def.beats.forEach((b, i) => {
        if (r.beats.includes(i) || m - r.startM < b.after) return;
        if (m - r.startM > b.after + 2) { r.beats.push(i); return; }       // missed its moment (a loaded save, a short event)
        if (b.tier && TIER_SCALE[r.tier] < TIER_SCALE[b.tier]) return;
        if ("ore" in b && !!r.ore !== b.ore) return;
        if (b.coal && !r.coal) return;
        if (b.places && !b.places.includes(r.placeId)) return;
        r.beats.push(i);
        if (said.has(b.headline)) return;                                  // two droughts at once tell the story once
        said.add(b.headline);
        this._news(eco, { kind: "effect", source: r.state === "national" ? "Economy" : STATE_NAME[r.state] ? cap(STATE_NAME[r.state]) : "Economy", headline: fill(b.headline, r), why: b.why, key: r.key, icon: r.icon, tone: r.tone, lon: r.lon, lat: r.lat, shock: r.id, after: r.title }, m);
      });
    }
  }

  _warnings(eco, ctx) {
    const s = this.s; if (!s.on) return;
    for (const def of SHOCKS) {
      const wdef = def.warn; if (!wdef) continue;
      let hot = false;
      if (wdef.meter) hot = s.meters[wdef.meter] > 0;
      else if (wdef.meterAbove) hot = s.meters[wdef.meterAbove[0]] > wdef.meterAbove[1];
      else if (def.id === "megafire") hot = ctx.month >= 8 && ctx.month <= 10 && def.p({ ...ctx, month: 12 }, def.places[0]) * 3 > 0.045;
      const last = s.warned[def.id] ?? -99;
      if (hot && ctx.m - last > 18 && !ctx.isActive(def.id)) {
        s.warned[def.id] = ctx.m;
        const pl = def.places[0];
        this._news(eco, { kind: "warning", source: def.id === "megafire" ? "Fire services" : def.id === "gfc" ? "World" : "Canberra", headline: wdef.headline, why: wdef.why, major: true, icon: "⚠", tone: "bad", shock: def.id, lon: pl.lon, lat: pl.lat, warning: true }, ctx.m);
        // an autopilot Treasurer who is not cautious buys the matching insurance when the warning comes
        const prog = { megafire: "hazardReduce", fmd: "biosecurity" }[def.id];
        if (prog && eco.ms.seats.treasurer === "auto" && eco.ms.treasurerStyle !== "cautious" && !s.programs.includes(prog)) this.setProgram(eco, prog, true, "auto");
      }
    }
  }

  // ------------------------------------------------------------------ response cards
  _ask(def, rec, m) {
    for (const seat of ["treasurer", "rba"]) {
      const options = seat === "treasurer" ? def.treasury : def.rba;
      if (options && options.length) this.s.pending.push({ key: rec.key, seat, options: options.slice(), askedM: m });
    }
  }
  /** Decisions waiting on a seat ('treasurer' | 'rba'), each with its shock record and the cards on offer. */
  pendingFor(seat) {
    return this.s.pending.filter((p) => p.seat === seat).map((p) => {
      const rec = this.s.active.find((r) => r.key === p.key), def = rec && defOf(rec);
      const pl = def && (def.places || []).find((x) => x.id === rec.placeId);
      return { ...p, rec, why: def && whyOf(def, pl), chain: def && chainOf(def, pl), cards: p.options.map((id) => ({ id, ...cardOf(seat, id) })) };
    }).filter((p) => p.rec);
  }
  /** Answer the cards of every seat that is on autopilot. Called each month and when a seat is handed over. */
  resolveAuto(eco) {
    for (const p of this.s.pending.slice()) {
      if (eco.ms.seats[p.seat] !== "auto") continue;
      const rec = this.s.active.find((r) => r.key === p.key); if (!rec) continue;
      this.respond(eco, p.key, p.seat, TUNE.respond ? this.aiChoice(eco, p, rec) : p.options.includes("none") ? "none" : p.options.includes("hold") ? "hold" : p.options[0], "auto");
    }
  }
  /** What the autopilot would play (also the "staff advice" shown to a human). */
  aiChoice(eco, p, rec) {
    const def = defOf(rec);
    if (p.seat === "treasurer") {
      const real = p.options.filter((id) => id !== "none"), style = eco.ms.treasurerStyle;
      if (def.ai && def.ai[style]) return def.ai[style];
      if (!real.length) return "none";
      const debt = eco.ms.shown.debtGDP ?? 35;
      if (style === "cautious" || debt > 75) return real[0];
      if (style === "bigSpender") return real[real.length - 1];
      return real[Math.min(1, real.length - 1)];
    }
    for (const id of p.options) {
      const c = RBA_CARDS[id];
      if (c.cash && c.cash < 0 && eco.ms.cash + c.cash < eco.sim.p.elb + 0.15) continue;   // no room left to cut
      if (id === "lookThrough" && (eco.ms.shown.inflationExpectations ?? 2.5) > 3) return p.options.includes("hold") ? "hold" : id; // expectations are slipping: say nothing soothing
      return id;
    }
    return p.options[p.options.length - 1];
  }

  /** A seat plays a card. by: 'player' | 'auto'. */
  respond(eco, key, seat, cardId, by = "player") {
    const s = this.s, i = s.pending.findIndex((p) => p.key === key && p.seat === seat);
    if (i < 0) throw new Error("No decision is waiting for that event.");
    if (!s.pending[i].options.includes(cardId)) throw new Error("That response is not on offer for this event.");
    const rec = s.active.find((r) => r.key === key), c = cardOf(seat, cardId), m = eco.month + 1;
    s.pending.splice(i, 1);
    rec.resp[seat] = cardId;
    const scale = rec.tier === "severe" ? 1.5 : 1;
    let costBn = 0;
    if (c.budget) {
      const pa = (c.budget.pa || 0) * scale, ta = (c.budget.ta || 0) * scale;
      this._package(eco, pa, ta, m + c.budget.months, c.label);
      costBn = (pa + ta) * (eco.ms.shown.nominalGDP || 2900);
    }
    if (c.relief) this._engineEvent(eco, "oz_relief_" + cardId, { title: c.label, shape: "hump", effects: c.relief.effects }, scale, c.relief.months);
    for (const [item, pct, months] of c.commodity || []) eco.commodityShock(item, pct, months);
    if (c.program && !s.programs.includes(c.program)) { s.programs.push(c.program); s.programs.sort(); eco.setProgram(c.program, true); }
    for (const [k, v] of Object.entries(c.meter || {})) s.meters[k] = clamp(s.meters[k] + v, k === "moralHazard" || k === "wageSqueeze" ? -1 : 0, 1);
    if (c.resilience) s.resilience[rec.placeId] = Math.min(0.6, (s.resilience[rec.placeId] || 0) + c.resilience);
    if (c.shorten) rec.months = Math.max(1, Math.round((m - rec.startM) + Math.max(0, rec.startM + rec.months - m) * (1 - c.shorten)));
    // a cut can run into the floor: the headline says what the rate actually did, never a cut that did not happen
    const cashBefore = eco.ms.cash; let headline = fill(c.headline, rec);
    if (c.cash) {
      this._emergencyRate(eco, c.cash, m);
      const moved = eco.ms.cash - cashBefore;
      if (Math.abs(moved - c.cash) > 0.001) headline = Math.abs(moved) < 0.001 ? `Reserve Bank has no room left to cut: the cash rate is already at its floor of ${eco.ms.cash.toFixed(2)}%` : `Reserve Bank cuts the cash rate to its floor of ${eco.ms.cash.toFixed(2)}% at an emergency meeting`;
    }
    const who = seat === "treasurer" ? (by === "auto" ? "The autopilot Treasurer's call. " : "Your call as Treasurer. ") : by === "auto" ? "The autopilot Board's call. " : "Your call as Governor. ";
    const cost = costBn > 0.05 ? ` Cost: about $${costBn < 10 ? costBn.toFixed(1) : Math.round(costBn)}bn a year for ${c.budget.months} months.` : costBn < -0.05 ? ` It raises about $${Math.abs(costBn).toFixed(1)}bn.` : "";
    const quiet = cardId === "none" || cardId === "hold";
    this._news(eco, {
      kind: seat === "treasurer" ? "treasury" : "rba", source: seat === "treasurer" ? "Canberra" : "Reserve Bank", headline, why: who + c.tradeoff + cost,
      major: !quiet, key: rec.key, icon: seat === "treasurer" ? "🏛" : "🏦", response: cardId, after: rec.title, shock: rec.id,
      flow: quiet ? null : { from: seat === "treasurer" ? CANBERRA : MARTIN_PLACE, to: rec.state === "national" || seat === "rba" ? CAPITALS : [{ lon: rec.lon, lat: rec.lat }], kind: seat === "treasurer" ? "money" : "rate", label: c.label },
      lon: rec.lon, lat: rec.lat,
    }, m);
    return { card: c, costBn };
  }

  /** Switch a standing programme on or off (prevention). Its cost is ordinary spending while it runs. */
  setProgram(eco, id, on, by = "player") {
    const s = this.s, P = PROGRAMS[id]; if (!P) throw new Error("Unknown programme: " + id);
    const has = s.programs.includes(id); if (has === !!on) return;
    if (on) s.programs.push(id); else s.programs = s.programs.filter((x) => x !== id);
    s.programs.sort(); eco.setProgram(id, !!on);
    if (P.cost) this._fiscal(eco, on ? P.cost : -P.cost, 0);
    this._news(eco, { kind: "treasury", source: "Canberra", headline: on ? `Government funds ${lower(P.label)}` : `Funding ends for ${lower(P.label)}`, why: (by === "auto" ? "The autopilot Treasurer's call. " : "") + (on ? `${P.effect} ${P.tradeoff}` : "The saving helps the Budget. The risk it covered is back to where it was."), icon: "🏛", flow: on ? { from: CANBERRA, to: CAPITALS.slice(0, 5), kind: "money", label: P.label } : null }, eco.month + 1);
  }

  // ------------------------------------------------------------------ the console (Sandbox, tests, class demos)
  /** Everything the console can fire: [{ id, title, cat, tone, icon, tiers: [...], places: [{id, name}] }]. */
  consoleList() {
    const list = [...SHOCKS.filter((d) => !["droughtBreaks", "exportDeal"].includes(d.id)).map((d) => ({ id: d.id, title: d.title, cat: d.cat, tone: d.tone, icon: d.icon, tiers: Object.keys(d.tier), places: d.places.map((p) => ({ id: p.id, name: p.name })) })),
      { id: "drought", title: "Drought", cat: "seasonal", tone: "bad", icon: DROUGHT.icon, tiers: ["major", "severe"], places: DROUGHT.places.map((p) => ({ id: p.id, name: p.name })) }];
    for (const ev of ENGINE_EVENTS) if (ENGINE_OTHERS[ev.id] && !MAPPED.has(ev.id)) list.push({ id: ev.id, title: ev.title, cat: "world", tone: ENGINE_OTHERS[ev.id].tone, icon: ENGINE_OTHERS[ev.id].tone === "good" ? "📈" : ENGINE_OTHERS[ev.id].tone === "bad" ? "📉" : "🏠", tiers: ["major"], places: [] });
    return list;
  }
  /** Fire a shock by hand, ignoring odds and pacing. It starts in the month about to be played. */
  fire(eco, id, tier = null, placeId = null) {
    const m = eco.month + 1;
    if (id === "drought") {
      const pl = DROUGHT.places.find((p) => p.id === placeId) || DROUGHT.places[0], z = eco.ms.weather.zones[pl.zone];
      z.soilMoisture = Math.min(z.soilMoisture, tier === "severe" ? 0.03 : 0.08);                  // (reach) the weather layer agrees with the event
      this.s.soil[pl.zone] = Array(6).fill(z.soilMoisture);
      const d = (this.s.drought[pl.id] = { stage: 2, since: m, key: null, low: 0 });
      const rec = this._startDrought(eco, pl, "major", m, 1); d.key = rec.key;
      if (tier === "severe") { d.stage = 3; this._startDrought(eco, pl, "severe", m, 1, rec.key); }
      this.resolveAuto(eco);
      return rec;
    }
    const def = SHOCK_BY_ID[id];
    let rec;
    if (def) {
      const pl = def.places.find((p) => p.id === placeId) || def.places[Math.floor(u(this.seed, "fire:" + id, m) * def.places.length)];
      const t = def.tier[tier] ? tier : def.tier.major ? "major" : Object.keys(def.tier)[0];
      rec = this._start(eco, def, pl, t, m);
    } else {
      const ev = ENGINE_EVENT_BY_ID[id], o = ENGINE_OTHERS[id];
      if (!ev || !o) throw new Error("Unknown event: " + id);
      rec = this._startOther(eco, ev, o, o.mag ?? 1, 3 * Math.round((ev.dur[0] + ev.dur[1]) / 2), m);
    }
    this.resolveAuto(eco);
    return rec;
  }

  // ------------------------------------------------------------------ what the hub shows
  stageOf(rec, m) { return m < rec.startM ? "warning" : m < rec.startM + rec.months ? "active" : "recovery"; }
  /** The effects the map should be drawing in month m (see hub/fx/). */
  visuals(m) {
    const out = [];
    for (const r of this.s.active) {
      if (!r.fx || r.lon == null) continue;
      const stage = this.stageOf(r, m), age = m - r.startM;
      let intensity = clamp(TIER_SCALE[r.tier] / 1.6, 0.25, 1);
      if (stage === "recovery") intensity *= clamp(1 - (m - r.startM - r.months) / recovery(r), 0.15, 1);
      // a cyclone tracks inland along its heading and weakens; locusts drift
      let lon = r.lon, lat = r.lat;
      if (r.heading != null && age > 0) { const d = (r.fx === "cyclone" ? 2.2 : 1.2) * Math.min(age, 3), a = (r.heading * Math.PI) / 180; lon += d * Math.sin(a); lat += d * Math.cos(a); }
      out.push({ key: r.key, type: r.fx, lon, lat, radiusKm: r.radiusKm, intensity, stage, heading: r.heading ?? undefined, label: r.name ? `Cyclone ${r.name}` : r.title });
    }
    for (const [id, d] of Object.entries(this.s.drought)) if (d.stage === 1) { const pl = DROUGHT.places.find((p) => p.id === id); out.push({ key: "watch:" + id, type: "drought", lon: pl.lon, lat: pl.lat, radiusKm: pl.r || 300, intensity: 0.3, stage: "warning", label: "Drought watch" }); }
    return out.slice(0, 12);
  }
  /** How much a business is knocked about this month by the shocks under way: a change in its activity. */
  siteImpact(siteId, m) {
    let x = 0; const why = [];
    for (const r of this.s.active) {
      if (!r.sites.includes(siteId) || m < r.startM) continue;
      const def = defOf(r), base = (def.sites || {})[siteId] || 0; if (!base) continue;
      const rec = recovery(r), fade = m < r.startM + r.months ? 1 : clamp(1 - (m - r.startM - r.months + 1) / (rec + 1), 0, 1) * 0.5;
      x += base * TIER_SCALE[r.tier] * fade;
      if (fade > 0.2) why.push({ key: r.key, title: r.title, tone: r.tone, tier: r.tier });
    }
    return { activity: clamp(x, -1, 0.6), why };
  }
  /** The plain-English weather and risk outlook for the hub. */
  outlook(eco) {
    const w = eco.ms.weather, s = this.s, z = w.zones;
    const fire = Math.max(z.nswCoast.fireDanger, z.vicCoast.fireDanger, z.alpine.fireDanger);
    return {
      enso: s.enso.phase, ensoLabel: ENSO_NAME[s.enso.phase], ensoMonths: s.enso.run,
      fire: fire > 0.75 ? "extreme" : fire > 0.45 ? "high" : fire > 0.15 ? "moderate" : "low",
      droughts: Object.entries(s.drought).filter(([, d]) => d.stage > 0).map(([id, d]) => ({ place: DROUGHT.places.find((p) => p.id === id).name, stage: DROUGHT.stages[d.stage] })),
      water: Math.round(w.waterAllocation.murray),
    };
  }

  // ------------------------------------------------------------------ plumbing into the economy
  _news(eco, n, m) { eco._news(n, m); }                                                    // (reach)
  _engineEvent(eco, id, custom, mag, months) {                                              // (reach) an engine event with no news of its own
    const cal = eco.nextCalendar, inst = { t: cal.t, id, mag, dur: Math.max(1, Math.round(months / 3)), w0: (3 - cal.k) / 3, custom: structuredClone(custom) };
    eco.sim.injectEvent(inst);
    eco.ms.seenNews[inst.t + ":" + id] = 1;
  }
  _fiscal(eco, dpa, dta) {                                                                  // (reach) works whoever holds the seat
    const pol = eco.sim.policy, f = eco.ms.fiscal;
    const pa = (typeof f.purchasesAdj === "number" ? f.purchasesAdj : pol.purchasesAdj) || 0, ta = (typeof f.transfersAdj === "number" ? f.transfersAdj : pol.transfersAdj) || 0;
    if (dpa) f.purchasesAdj = +clamp(pa + dpa, -0.03, 0.04).toFixed(5);
    if (dta) f.transfersAdj = +clamp(ta + dta, -0.02, 0.03).toFixed(5);
  }
  _package(eco, pa, ta, untilM, label) { this._fiscal(eco, pa, ta); this.s.packages.push({ pa, ta, untilM, label }); }
  _expire(eco, m) {
    const s = this.s, due = s.packages.filter((p) => m >= p.untilM); if (!due.length) return;
    s.packages = s.packages.filter((p) => m < p.untilM);
    const pol = eco.sim.policy, f = eco.ms.fiscal;
    for (const p of due) {
      // withdraw only what is still there: a Budget may already have wound the package back
      const pa = (typeof f.purchasesAdj === "number" ? f.purchasesAdj : pol.purchasesAdj) || 0, ta = (typeof f.transfersAdj === "number" ? f.transfersAdj : pol.transfersAdj) || 0;
      this._fiscal(eco, p.pa > 0 ? -Math.min(p.pa, Math.max(0, pa)) : -p.pa, p.ta > 0 ? -Math.min(p.ta, Math.max(0, ta)) : -p.ta);
    }
    const big = due.filter((p) => Math.abs(p.pa) + Math.abs(p.ta) >= 0.004);
    if (big.length) this._news(eco, { kind: "treasury", source: "Canberra", headline: `${big[0].label} ends as planned`, why: "Temporary measures are withdrawn when their time is up, so a crisis does not leave a permanent hole in the Budget.", icon: "🏛" }, m);
  }
  _emergencyRate(eco, change, m) {                                                          // (reach) a decision between scheduled meetings
    const ms = eco.ms, before = ms.cash, rate = +clamp(before + change, eco.sim.p.elb, 18).toFixed(2);
    ms.cash = rate; ms.rba.lastChangeM = m;
    ms.rba.decisions = [...ms.rba.decisions.slice(-47), { m, date: eco.nextCalendar.date, from: before, to: rate, advice: rate, by: ms.seats.rba, emergency: true }];
  }
}

const recovery = (r) => (r.tier === "minor" ? 1 : Math.min(6, Math.max(2, r.months)));
const defOf = (rec) => (rec.id === "drought" ? DROUGHT : SHOCK_BY_ID[rec.id] || null);
function sourceOf(def, pl) {
  if (def.id === "tradeBan" || def.id === "gfc") return "World";
  if (def.cat === "economic" && (def.places.length < 3 || def.id === "cyber")) return "Economy";
  if (def.cat === "good" && pl.state === "national") return "Economy";
  return STATE_NAME[pl.state] ? cap(STATE_NAME[pl.state]) : "Australia";
}

// Cause -> effect steps for the engine's own events, built from their effect keys, so every event in the
// game can be explained the same way.
const EFFECT_WORDS = [
  ["worldDemand", "World demand for Australian exports rises", "World demand for Australian exports falls"],
  ["commodityPrice", "Commodity prices rise, so national income rises", "Commodity prices fall, so national income falls"],
  ["commodityDemand", "China buys more iron ore and coal", "China buys less iron ore and coal"],
  ["energy", "Energy costs rise for every firm", "Energy costs fall for every firm"],
  ["cost", "Costs rise, pushing prices up", "Costs fall, easing prices"],
  ["servicesX", "More tourists and students arrive", "Fewer tourists and students arrive"],
  ["confC", "Households feel richer and spend more", "Households cut back spending"],
  ["confB", "Firms invest and hire", "Firms delay investment and hiring"],
  ["spread", "Borrowing costs rise at any cash rate", "Borrowing gets cheaper at any cash rate"],
  ["housing", "Housing demand rises", "Housing demand falls"],
  ["prod", "Productivity rises: more output from the same work", "Productivity falls: less output from the same work"],
  ["migration", "More migrants add workers and customers", "Fewer migrants: fewer workers and customers"],
  ["worldRate", "World interest rates rise; the dollar comes under pressure", "World interest rates fall"],
  ["worldInfl", "Import prices rise", "Import prices fall"],
];
const whyOf = (def, pl) => (pl && def.whyAt && def.whyAt(pl)) || def.why;
const chainOf = (def, pl) => (pl && def.chainAt && def.chainAt(pl)) || def.chain;
function chainFor(ev) {
  const out = [ev.title];
  for (const [k, up, down] of EFFECT_WORDS) { const v = ev.effects[k]; if (v) out.push(v > 0 ? up : down); if (out.length >= 5) break; }
  return out;
}
function whyFor(ev) {
  const c = chainFor(ev).slice(1, 3);
  return c.length ? c.join(". ") + "." : "";
}
export { chainFor, CANBERRA, MARTIN_PLACE, CAPITALS, ENSO_NAME };

/** Site ids the stand-in managers can run. */
export const STANDIN_SITES = Object.keys(SITES).filter((id) => id !== "kurrajong");
