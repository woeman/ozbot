// The hub's game state: the shared economy plus the rules of the two seats. Pure and DOM-free, so it
// runs under node for tests. The screen (hub/ui/) only reads from here and calls these methods.
import { SharedEconomy, SITES, RBA_STANCES, TREASURER_STYLES, MONTH_NAMES } from "../vendor/ozbot-economy.mjs";
import { Farm, FARM_SITE, farmEconomy } from "./farm/farm.js";
import { Mountain, MOUNTAIN_SITE } from "./mountain/mountain.js";
import { Station, STATION_SITE, stationEconomy } from "./station/station.js";

import { ShockEngine, DIFFICULTY, PROGRAMS } from "./shocks/engine.js";
import { Managers } from "./shocks/managers.js";
import { commentary } from "./observe/commentary.js";
import { goalState, GOAL } from "./goal.js";
import { Politics, campaignGoal, firstElection, POL } from "./politics.js";   // politics and endings
import { openSave } from "./save/pack.js";
import { TICKERS, newMarket, stepMarket, valuesOf, tickPath, jumpDayFor, pathSeed } from "./markets.js";
import { ScenarioRun } from "./scenarios/run.js";
import { SCENARIO_BY_ID } from "./scenarios/index.js";

export const SAVE_VERSION = 1;
export { SITES, RBA_STANCES, TREASURER_STYLES, MONTH_NAMES, DIFFICULTY, PROGRAMS };

/**
 * The Treasurer's levers on the hub. `key` is the engine's policy key; the hub shows `scale * value`
 * with `unit`. Spending and payments are changes from today's settings, as a share of GDP.
 */
export const LEVERS = [
  { key: "purchasesAdj", label: "Government spending", hint: "Roads, hospitals, defence, services", unit: "% of GDP", scale: 100, min: -0.03, max: 0.04, step: 0.001, base: 0, signed: true,
    effect: "More: more jobs and faster growth, more pressure on prices, a bigger deficit. Less: the reverse." },
  { key: "transfersAdj", label: "Payments to households", hint: "Pensions, benefits, cost-of-living payments", unit: "% of GDP", scale: 100, min: -0.02, max: 0.03, step: 0.001, base: 0, signed: true,
    effect: "More: households spend more, so more jobs and more pressure on prices, and a bigger deficit. Less: the reverse." },
  { key: "companyTax", label: "Company tax rate", hint: "Tax on business profits", unit: "%", scale: 100, min: 0.2, max: 0.4, step: 0.005, base: 0.3,
    effect: "Lower: firms keep more, invest and hire more, and the deficit grows. Higher: the reverse." },
  { key: "gst", label: "GST", hint: "Tax on most goods and services. The money goes to the states.", unit: "%", scale: 100, min: 0.05, max: 0.15, step: 0.005, base: 0.1,
    effect: "Lower: prices drop once and households spend more. Higher: prices jump once and spending slows." },
];
const LEVER = Object.fromEntries(LEVERS.map((l) => [l.key, l]));

/** The old test-event ids (before the shock roller). triggerEvent() still takes them. */
const LEGACY_EVENT = { floods: "flood", bushfires: "bushfire", global_financial_crisis: "gfc" };
export const TEST_EVENTS = [
  { id: "drought", label: "Drought", supply: true },
  { id: "floods", label: "Floods", supply: true },
  { id: "cyclone", label: "Cyclone", supply: true },
  { id: "bushfires", label: "Bushfires", supply: true },
  { id: "china_property_slump", label: "Chinese property slump" },
  { id: "commodity_supercycle", label: "Commodity boom" },
  { id: "global_financial_crisis", label: "Global financial crisis" },
  { id: "oil_shock", label: "Oil price shock", supply: true },
  { id: "housing_frenzy", label: "Housing frenzy" },
  { id: "tourism_surge", label: "Tourism surge" },
];

const round = (x, step) => Math.round(x / step) * step;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

export class HubGame {
  /**
   * opts: { seed, seats: { rba, treasurer }, rbaStance, treasurerStyle, difficulty, events (false = no random events), mode ("campaign" or "sandbox"),
   *   scenario (an id from hub/scenarios/: the game opens in that scenario's year with its numbers, and mode is "scenario"),
   *   economy ({ start, init, params } passed to the shared economy) } or { save }; either with mountainEngine: { api, ctx }
   */
  constructor(opts = {}) {
    // ---- scenarios (hub/scenarios/): a scenario brings its own opening numbers and a scripted world
    const scenarioDef = opts.save ? SCENARIO_BY_ID[opts.save.scenario && opts.save.scenario.id] : opts.scenario ? SCENARIO_BY_ID[opts.scenario] : null;
    if (opts.scenario && !opts.save && !scenarioDef) throw new Error("Unknown scenario: " + opts.scenario);
    if (scenarioDef && !opts.save) opts = { ...opts, ...ScenarioRun.gameOptions(scenarioDef) };
    if (opts.save) {
      if (opts.save.v !== SAVE_VERSION) throw new Error("This save is from a different version of the hub.");
      this.eco = SharedEconomy.deserialize(opts.save.eco);
      this.budgetDone = opts.save.budgetDone || null;
      this.seed = opts.save.seed;
      this.snap = this.eco.snapshot();
      this.market = opts.save.market || null;
    } else {
      this.seed = opts.seed ?? 2027;
      this.eco = new SharedEconomy({ seed: this.seed, seats: opts.seats, rbaStance: opts.rbaStance, treasurerStyle: opts.treasurerStyle, ...(opts.economy || {}) });
      this.budgetDone = null;
      this.snap = this.eco.advanceMonth(); // January 2027 is on the board when the game opens
    }
    if (!this.market) { this.market = newMarket(this.snap); this.market.values = valuesOf(this.snap, this.market); }
    this.lastNews = [];
    // The goal (hub/goal.js): campaign (to the 2030 election) or sandbox, counted from `start`. Optional in a save;
    // a save from before it existed is a campaign from January 2027. `seen` = the election result has been shown.
    const gl = (opts.save && opts.save.goal) || {};
    const mode = opts.save ? gl.mode : opts.mode;
    this.goalInfo = { mode: mode === "sandbox" ? "sandbox" : mode === "scenario" && scenarioDef ? "scenario" : "campaign", start: gl.start || (opts.save ? GOAL.start : this.snap.date), seen: !!gl.seen };
    // Shocks (milestone 5): the roller, the stand-in managers for the unconnected businesses, and the
    // explainer's memory. A save from before milestone 5 has none of them and starts them fresh.
    const sv = opts.save || {};
    this.shocks = new ShockEngine(this.seed, sv.shocks, { difficulty: opts.difficulty, on: opts.events !== false });
    this.managers = new Managers(sv.managers);
    this.notes = sv.notes || {};
    // Kurrajong Downs. A save from before the farm was connected has none, and gets a fresh one.
    this.farm = new Farm(this.seed, opts.save && opts.save.farm);
    this.farm.ensure(this._farmEconomy());
    // Mountainside. Its engine is loaded separately (hub/mountain/load.js) and may arrive after the game starts.
    this.mountain = new Mountain(this.seed, opts.save && opts.save.mountain, 2027 - +this.snap.date.slice(0, 4));
    this.mountainFailed = false;
    if (opts.mountainEngine) this.attachMountain(opts.mountainEngine);
    // Bullwaddy Station, the same way.
    this.station = new Station(this.seed, opts.save && opts.save.station);
    this.station.ensure(this._stationEconomy());
    // Politics (hub/politics.js): voters, the polls, elections and endings. A save from before it existed starts it
    // fresh, with the next election the first one still ahead.
    this.politics = new Politics(this.seed, sv.politics, { start: this.goalInfo.start, style: this.snap.seats.treasurerStyle });
    if (!sv.politics) { const P = this.politics.s; let guard = 0; while (P.next <= this.snap.date && guard++ < 40) { P.next = `${+P.next.slice(0, 4) + POL.termMonths / 12}-05`; P.term += 1; } if (opts.save && P.term > 1) P.terms = 1; }
    // ---- scenarios: the run keeps the script's place and the tests' record. A save of a scenario this version
    // does not know carries on as a sandbox.
    this.scenario = scenarioDef ? new ScenarioRun(scenarioDef, opts.save ? opts.save.scenario : null) : null;
    if (this.scenario && !opts.save) { this.scenario.open(this); this._refresh(); }
    if (!this.scenario && this.goalInfo.mode === "scenario") this.goalInfo.mode = "sandbox";
  }

  // ------------------------------------------------------------------ reading
  get seats() { return this.snap.seats; }
  get history() { return this.eco.history; }
  get month() { return this.snap.month; }
  /** "January 2027" */
  get dateLabel() { return `${this.snap.calendar.monthName} ${this.snap.calendar.year}`; }
  news(sinceMonth = 0) { return this.eco.newsSince(sinceMonth); }
  site(id) { return this.eco.snapshot(id); }
  /** The change in a headline number over the last month, or 0. */
  delta(key) {
    const h = this.history; if (h.length < 2) return 0;
    const a = h[h.length - 1][key], b = h[h.length - 2][key];
    return typeof a === "number" && typeof b === "number" ? a - b : 0;
  }
  /** Where the game stands against its goal (hub/goal.js). */
  goal() {
    const sg = this.scenarioGoal(); if (sg) return sg;   // a scenario owns the goal (hub/scenarios/)
    const base = goalState(this.history, this.goalInfo);
    return base.mode === "campaign" ? campaignGoal(base, this.politics.view(this)) : base;
  }
  /** The polls, the voters, the parties and the election record (hub/politics.js). */
  poll() { return this.politics.view(this); }
  /** The Budget's standing settings as voters see them: what is planned for 1 July if anything is, less temporary disaster measures. */
  _planned() {
    const pk = this.packages(), out = {};
    for (const l of this.fiscal()) out[l.key] = l.pending != null ? l.pending : l.current - (pk[l.key] || 0);
    return out;
  }
  /** Budget night, once a player Treasurer has delivered: { date, lines, reaction, seen } or null. */
  budgetNight() { return this.politics.s.budget; }
  /** A scenario's own goal, in the same shape (hub/scenarios/run.js), or null when no scenario is being played. */
  scenarioGoal() { return this.scenario ? this.scenario.goal(this) : null; }
  /** A scenario's result so far: { id, title, over, result, status, grade, score, summary, headline, tests, lines, real, lesson }, or null. */
  scenarioResult() { return this.scenario ? this.scenario.result(this) : null; }
  /** Months until the next of each calendar event, for the "coming up" line. */
  comingUp() {
    const out = [], cal = this.snap.calendar;
    if (cal.rbaMeetingIn != null) out.push({ kind: "rba", inMonths: cal.rbaMeetingIn, label: "Reserve Bank meets" });
    const m = +this.snap.date.slice(5); // 1..12, this month
    const until = (target) => ((target - m + 12) % 12) || 12;
    out.push({ kind: "budget", inMonths: until(5), label: "Budget" });
    out.push({ kind: "myefo", inMonths: until(12), label: "Mid-year update" });
    return out.sort((a, b) => a.inMonths - b.inMonths);
  }

  // ------------------------------------------------------------------ seats
  setSeat(seat, mode) { this.eco.setSeat(seat, mode); if (mode === "auto") this.shocks.resolveAuto(this.eco); this._refresh(); }
  setRbaStance(s) { this.eco.setRbaStance(s); this._refresh(); }
  setTreasurerStyle(s) { this.eco.setTreasurerStyle(s); this._refresh(); }

  /**
   * What has to be decided before the clock can move. A human Governor decides before every meeting;
   * a human Treasurer brings down a Budget each May. Returns null when the month can run.
   */
  gate() {
    const next = this.snap.calendar.next, seats = this.snap.seats;
    // a shock has landed and a seat you hold has a response card to play
    for (const seat of ["treasurer", "rba"]) {
      if (seats[seat] !== "player") continue;
      const p = this.shocks.pendingFor(seat)[0];
      if (p) return { seat, date: next.date, shock: p.key, title: p.rec.title };
    }
    if (seats.rba === "player" && next.rbaMeeting && seats.pendingCash === null) return { seat: "rba", date: next.date };
    if (seats.treasurer === "player" && next.budget && this.budgetDone !== next.date) return { seat: "treasurer", date: next.date };
    return null;
  }

  // ------------------------------------------------------------------ Reserve Bank
  rbaAdvice() { return this.eco.rbaAdvice(); }
  /** In a scenario: what the Reserve Bank really set at the meeting ahead, { rate, date }, or null (hub/scenarios/). */
  rbaHistory() { return this.scenario && !this.scenario.over ? this.scenario.realRate(this) : null; }
  /** The Governor's decision for the next meeting. Rates move in steps of 5 basis points, 0.10% to 15%. */
  decideRate(rate) {
    const r = clamp(round(rate, 0.05), 0.1, 15);
    this.eco.setCashRate(+r.toFixed(2));
    this._refresh();
    return +r.toFixed(2);
  }
  clearRateDecision() { // back to "undecided": easiest through the seat switch, which clears it
    this.eco.setSeat("rba", "auto"); this.eco.setSeat("rba", "player"); this._refresh();
  }

  // ------------------------------------------------------------------ Treasurer
  /** Today's setting of every lever, with anything waiting for 1 July. */
  fiscal() {
    const pol = this.eco.sim.policy, pending = this.snap.budget.pendingBudget || {};
    const now = this.eco.ms.fiscal || {};
    return LEVERS.map((l) => {
      const current = typeof now[l.key] === "number" ? now[l.key] : pol[l.key];
      return { ...l, current, pending: typeof pending[l.key] === "number" ? pending[l.key] : null };
    });
  }
  /** Nominal GDP in $ billion a year, for turning a share of GDP into dollars. */
  gdp() { return this.eco.ms.shown.nominalGDP || 2900; }
  /** Temporary disaster and emergency measures still running inside the spending and payments settings, as shares of GDP. */
  packages() {
    const list = (this.shocks.s && this.shocks.s.packages) || [];
    return { purchasesAdj: list.reduce((a, p) => a + (p.pa || 0), 0), transfersAdj: list.reduce((a, p) => a + (p.ta || 0), 0), count: list.length };
  }
  /**
   * The Treasurer acts. changes: { leverKey: newValue } in engine units. when: "now" or "budget".
   * Returns the list of plain-English measures, which is also what goes to the news.
   */
  decideFiscal(changes, when = "now", title = null) {
    const cur = Object.fromEntries(this.fiscal().map((l) => [l.key, l.current]));
    const clean = {}, lines = [];
    for (const [k, v] of Object.entries(changes)) {
      const l = LEVER[k]; if (!l) throw new Error("Unknown lever: " + k);
      const nv = +clamp(round(v, l.step), l.min, l.max).toFixed(5);
      if (Math.abs(nv - cur[k]) < l.step / 2) continue;
      clean[k] = nv;
      lines.push(describeChange(l, cur[k], nv));
    }
    const isBudget = when === "budget" && this.snap.calendar.next.budget && this.budgetDone !== this.snap.calendar.next.date;
    if (when === "budget") this.budgetDone = this.snap.calendar.next.budget ? this.snap.calendar.next.date : this.budgetDone;
    if (!lines.length) { this._refresh(); if (isBudget) this._budgetNight([], null); return []; }
    const head = title || (when === "budget" ? "Budget" : "Treasurer acts");
    const before = this._planned();
    this.eco.setFiscal(clean, { effective: when, note: `${head}: ${lines.join("; ")}.` });
    this._refresh();
    const reaction = this.politics.fiscalMove(this, before, { ...before, ...clean }, "player");   // voters react on the night, not on 1 July
    if (isBudget) this._budgetNight(lines, reaction, before, { ...before, ...clean });
    return lines;
  }
  /** "No change" Budget: the Treasurer has looked and is leaving settings alone. */
  passBudget() { if (this.snap.calendar.next.budget && this.budgetDone !== this.snap.calendar.next.date) { this.budgetDone = this.snap.calendar.next.date; this._budgetNight([], null); } }
  _budgetNight(lines, reaction, from = null, to = null) {
    this.politics.s.budget = { date: this.snap.calendar.next.date, lines, reaction, from, to, tppBefore: this.politics.s.tpp, seen: false };
  }

  // ------------------------------------------------------------------ world
  /** Fire a shock by hand (the Sandbox console, class demos, tests). tier and placeId are optional. */
  triggerEvent(id, tier = null, placeId = null) {
    const rec = this.shocks.fire(this.eco, LEGACY_EVENT[id] || id, tier, placeId);
    this._refresh();
    return rec;
  }
  /** Response cards waiting on a seat you hold: [{ key, seat, rec, why, chain, cards, advice }]. */
  decisions(seat) {
    const gdp = this.eco.ms.shown.nominalGDP || 2900;
    return this.shocks.pendingFor(seat).map((p) => {
      const scale = p.rec.tier === "severe" ? 1.5 : 1;
      // an emergency cut the floor would swallow is not offered (at 0.10% there is nothing left to cut)
      const cash = this.eco.ms.cash, floor = this.eco.sim.p.elb ?? 0.1, room = (c) => !(c.cash < 0) || cash + c.cash >= floor - 0.001;
      const cards = p.cards.filter(room).map((c) => ({ ...c, months: c.budget?.months ?? 0, costBn: c.budget ? ((c.budget.pa || 0) + (c.budget.ta || 0)) * scale * gdp : 0 }));
      const advised = this.shocks.aiChoice(this.eco, p, p.rec);
      const note = cards.length < p.cards.length ? `The cash rate is ${cash.toFixed(2)}% and cannot go below ${floor.toFixed(2)}%, so ${cards.some((c) => c.cash < 0) ? "the larger emergency cuts are" : "an emergency cut is"} not on offer.` : null;
      const real = this.scenario && !this.scenario.over ? this.scenario.realCard(p.rec.id, seat) : null;
      return { ...p, cards, note, real: real && cards.some((c) => c.id === real) ? real : null, advice: cards.some((c) => c.id === advised) ? advised : (cards.find((c) => c.id === "hold") || cards[0]).id };
    });
  }
  /** Play a response card. */
  respond(key, seat, cardId) { const r = this.shocks.respond(this.eco, key, seat, cardId, "player"); this._refresh(); return r; }
  setProgram(id, on) { this.shocks.setProgram(this.eco, id, on); this._refresh(); }
  /** Shocks under way, newest first, for the events list: { key, title, icon, tone, tier, place, stage, monthsLeft, lon, lat, resp }. */
  events() {
    const m = this.snap.month;
    return this.shocks.active.map((r) => ({ key: r.key, id: r.id, title: r.title, icon: r.icon, tone: r.tone, tier: r.tier, place: r.place, state: r.state, lon: r.lon, lat: r.lat,
      stage: this.shocks.stageOf(r, m), monthsLeft: Math.max(0, r.startM + r.months - m), ongoing: !!r.openEnded, startM: r.startM, resp: r.resp, sites: r.sites })).reverse();
  }
  /** What the map should draw this month (hub/fx/). */
  visuals() { return this.shocks.visuals(this.snap.month); }
  outlook() { return this.shocks.outlook(this.eco); }
  /** The stand-in manager's view of a business that is not connected yet, or null. */
  manager(id) { return this.managers.view(id); }

  // ------------------------------------------------------------------ clock
  /** Advance one month. Returns { blocked } when a seat still owes a decision, else { snap, news }. */
  step() {
    const g = this.gate();
    if (g) return { blocked: g };
    if (this.farm.mode === "player" && !this.farm.played) return { blocked: { seat: "farm", date: this.snap.date } };
    if (this.mountain.mode === "player" && !this.mountain.played) return { blocked: { seat: "mountain", date: this.snap.date } };
    if (this.station.mode === "player" && !this.station.played) return { blocked: { seat: "station", date: this.snap.date } };
    const from = this.snap.month;
    const pendingBefore = this.snap.budget.pendingBudget ? Object.fromEntries(this.fiscal().map((l) => [l.key, l.current])) : null;
    this._farmMonth(); // the farm plays the month on the board and reports before the economy moves on
    this._mountainMonth(); // and so does the developer at Jindabyne
    this._stationMonth(); // and the station on the Barkly
    if (this.scenario) this.scenario.before(this);   // the scenario's script for the month about to be played
    this.eco.liveExportEvents = this.shocks.on;   // "events off" also quietens the live-export trade's own trouble
    this.shocks.month(this.eco); // the world rolls its dice for the month about to be played
    this.managers.month(this.eco, this.shocks); // and the stand-in managers of the unconnected businesses react and report
    const plannedBefore = this.snap.seats.treasurer === "player" ? null : this._planned();
    this.snap = this.eco.advanceMonth();
    // politics: an autopilot Treasurer's Budget is judged like a player's, then voters, polls and any election
    if (plannedBefore && !(pendingBefore && !this.snap.budget.pendingBudget)) this.politics.fiscalMove(this, plannedBefore, this._planned(), "auto");
    for (const n of this.politics.month(this)) this.eco._news(n, this.snap.month);
    this.farm.ensure(this._farmEconomy());
    this.mountain.ensure(this._mountainSnap());
    this.station.ensure(this._stationEconomy());
    this.market = stepMarket(this.market, this.snap, this.seed);
    this.lastNews = this.eco.newsSince(from + 1);
    // Budget measures held for 1 July have just started: keep what changed, for the explainer and the advisers
    if (pendingBefore && !this.snap.budget.pendingBudget) this.notes._budgetStart = { m: this.snap.month, from: pendingBefore };
    for (const n of commentary(this)) this.eco._news(n, this.snap.month); // the explainer's lines join the same log
    if (this.scenario) this.scenario.after(this);    // the scenario's history lines, and its finish
    this.lastNews = this.eco.newsSince(from + 1);
    return { snap: this.snap, news: this.lastNews };
  }

  // ------------------------------------------------------------------ markets
  /**
   * The market strip for the month just played: each ticker's month-end value, last month's, and the
   * daily path between them (see hub/markets.js for what is modelled and what is illustration).
   */
  markets() {
    const m = this.market, jumpDay = jumpDayFor(this.lastNews);
    return TICKERS.map((t) => {
      const to = m.values[t.key], from = m.prev ? m.prev[t.key] : to;
      return { ...t, from, to, path: tickPath(from, to, { vol: t.vol, abs: t.abs, seed: pathSeed(this.seed, t.key, this.snap.month), jumpDay }) };
    });
  }

  // ------------------------------------------------------------------ Kurrajong Downs
  _farmEconomy() { return farmEconomy(this.eco, this.snap); }
  _farmMonth() {
    const E = this._farmEconomy(), f = this.farm;
    const out = f.mode === "player" ? f.playedMonth(E) : f.autoMonth(E);
    // The farm keeps its own district declaration on its own rainfall. When it lifts while the Bureau still has the
    // wider region on watch or in drought, the farm's headline says so, so the two stories do not contradict each other.
    const dry = out && /^The drought breaks at /.test(out.headline || "") && this.shocks.droughtAt(FARM_SITE);
    if (dry) out.headline = `Rain on its own paddocks lifts the drought declaration at ${SITES[FARM_SITE].title}, though ${dry.place} around it ${dry.stage === "watch" ? "are still on drought watch" : "are still in drought"}`;
    if (out) this.eco.submitReport(FARM_SITE, out);
  }
  /** What the farm panel shows: its position now, last month's report, and whether it can be played. */
  farmView() {
    const f = this.farm, E = this._farmEconomy();
    return { status: f.status(), report: f.report, failed: f.failed, waiting: f.waiting(E), mode: f.mode, generation: f.generation };
  }
  /** The player sits down at the farm. Returns the farm to hand to the game page. */
  farmOpen() { this.farm.mode = "player"; this.farm.played = null; return this.farm.serialize().state; }
  /** The player gets up. The manager takes over again from next month. */
  farmClose() { this.farm.mode = "auto"; this.farm.played = null; }
  /** The player pressed "Finish the month" on the farm. Says yes with the month's economy, or why not yet. */
  farmMonthRequest() {
    const f = this.farm, E = this._farmEconomy(), g = this.gate();
    if (f.failed) return { ok: false, reason: "The farm is in the receivers' hands. New owners take over next March." };
    if (f.waiting(E)) return { ok: false, reason: `The farm's first month is March. The clock on the map is still at ${this.dateLabel}, so run it forward first.` };
    // A month that waits on a map decision still tells the farm the economy on the board, so its gauges match the bar.
    if (g && g.shock) return { ok: false, economy: E, reason: `${g.title} needs a decision from you as ${g.seat === "rba" ? "Governor" : "Treasurer"}. Go back to the map and choose your response first.` };
    if (g) return { ok: false, economy: E, reason: g.seat === "rba" ? "The Reserve Bank Board meets next. Go back to the map and set the cash rate first." : "It is Budget time. Go back to the map and deliver the Budget first." };
    return { ok: true, economy: E };
  }
  /** The farm page changed something mid-month (an order, a sale). Keep the latest copy. */
  farmState(state) { this.farm.adopt(state, this.farm.game.nextDate); }
  /** The farm page finished the month. The whole country moves on a month with it. */
  farmMonthDone(state, report) {
    const E = this._farmEconomy();
    if (!report || report.date !== E.date) throw new Error(`The farm reported ${report && report.date}, but the map is at ${E.date}.`);
    const [y, m] = E.date.split("-").map(Number), next = m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, "0")}`;
    this.farm.adopt(state, next);
    this.farm.played = report;
    return this.step();
  }

  // ------------------------------------------------------------------ Mountainside
  _mountainSnap() { return this.eco.snapshot(MOUNTAIN_SITE); }
  _mountainMonth() {
    const snap = this._mountainSnap(), m = this.mountain;
    const out = m.mode === "player" ? m.playedMonth(snap) : m.autoMonth(snap);
    if (out) this.eco.submitReport(MOUNTAIN_SITE, out);
  }
  /** The engine has loaded (see hub/mountain/load.js). Months that passed without it are caught up. */
  attachMountain(engine) { this.mountain.attach(engine.api, engine.ctx, this._mountainSnap()); }
  /** What the Jindabyne panel shows: the company's position now, last month's report, and whether it can be played. */
  mountainView() {
    const m = this.mountain;
    return { status: m.status(), report: m.report, ready: m.ready && m.open, mode: m.mode, generation: m.generation, failedToLoad: this.mountainFailed };
  }
  /** The player sits down in Jindabyne. Returns the company to hand to the game page. */
  mountainOpen() { this.mountain.mode = "player"; this.mountain.played = null; return this.mountain.state(); }
  /** The player gets up. The manager takes over again, from the day the player left. */
  mountainClose() { this.mountain.mode = "auto"; this.mountain.played = null; }
  /** The game page has reached the end of a month. Says yes with the month's economy, or why not yet. */
  mountainMonthRequest() {
    const g = this.gate();
    if (g) return { ok: false, reason: g.seat === "rba" ? "The Reserve Bank Board meets next. Go back to the map and set the cash rate first." : "It is Budget time. Go back to the map and deliver the Budget first." };
    return { ok: true, economy: this.mountain.economyFor(this._mountainSnap()) };
  }
  /** The player is leaving part-way through a month. Keep the company as it stands. */
  mountainState(state) { this.mountain.adopt(state, this.snap.date); }
  /** The game page finished the month. The whole country moves on a month with it. */
  mountainMonthDone(state, report) {
    const date = this.snap.date;
    if (report && this.mountain.shift) report = { ...report, date: this.mountain.home(report.date) };   // back from Mountainside's calendar
    if (!report || report.date !== date) throw new Error(`Mountainside reported ${report && report.date}, but the map is at ${date}.`);
    const [y, m] = date.split("-").map(Number), next = m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, "0")}`;
    this.mountain.adopt(state, next);
    this.mountain.played = report;
    return this.step();
  }

  // ------------------------------------------------------------------ Bullwaddy Station
  _stationEconomy() { return stationEconomy(this.eco, this.snap); }
  _stationMonth() {
    const E = this._stationEconomy(), s = this.station;
    const out = s.mode === "player" ? s.playedMonth(E) : s.autoMonth(E);
    if (out) this.eco.submitReport(STATION_SITE, out);
  }
  /** What the station panel shows: its position now, last month's report, and whether it can be played. */
  stationView() {
    const s = this.station, E = this._stationEconomy();
    return { status: s.status(), report: s.report, failed: s.failed, waiting: s.waiting(E), mode: s.mode, generation: s.generation };
  }
  /** The player sits down at the station. Returns the station to hand to the game page. */
  stationOpen() { this.station.mode = "player"; this.station.played = null; return this.station.serialize().state; }
  /** The player gets up. The manager takes over again from next month. */
  stationClose() { this.station.mode = "auto"; this.station.played = null; }
  /** The player pressed "Finish the month" on the station. Says yes with the month's economy, or why not yet. */
  stationMonthRequest() {
    const s = this.station, E = this._stationEconomy(), g = this.gate();
    if (s.failed) return { ok: false, reason: "The station is in the receivers' hands. New owners take over next March." };
    if (s.waiting(E)) return { ok: false, reason: `The station's first month is March. The clock on the map is still at ${this.dateLabel}, so run it forward first.` };
    if (g) return { ok: false, reason: g.seat === "rba" ? "The Reserve Bank Board meets next. Go back to the map and set the cash rate first." : "It is Budget time. Go back to the map and deliver the Budget first." };
    return { ok: true, economy: E };
  }
  /** The station page changed something mid-month (a muster plan, a sale). Keep the latest copy. */
  stationState(state) { this.station.adopt(state, this.station.game.nextDate); }
  /** The station page finished the month. The whole country moves on a month with it. */
  stationMonthDone(state, report) {
    const E = this._stationEconomy();
    if (!report || report.date !== E.date) throw new Error(`The station reported ${report && report.date}, but the map is at ${E.date}.`);
    const [y, m] = E.date.split("-").map(Number), next = m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, "0")}`;
    this.station.adopt(state, next);
    this.station.played = report;
    return this.step();
  }

  // ------------------------------------------------------------------ saves
  serialize() { return { v: SAVE_VERSION, seed: this.seed, savedAt: this.snap.date, budgetDone: this.budgetDone, market: this.market, eco: this.eco.serialize(), farm: this.farm.serialize(), mountain: this.mountain.serialize(), station: this.station.serialize(), shocks: this.shocks.serialize(), managers: this.managers.serialize(), notes: this.notes, goal: { ...this.goalInfo }, politics: this.politics.serialize(), ...(this.scenario ? { scenario: this.scenario.serialize() } : {}) }; }
  /** `save` is what serialize() returned, or the packed form of it (hub/save/pack.js). */
  static load(save, opts = {}) { return new HubGame({ ...opts, save: openSave(save) }); }

  _refresh() { this.snap = this.eco.snapshot(); }
}

export function describeChange(l, from, to) {
  const d = (to - from) * l.scale;
  if (l.signed) {
    const dir = d > 0 ? "up" : "down";
    return `${l.label.toLowerCase()} ${dir} ${Math.abs(d).toFixed(1)}% of GDP`;
  }
  return `${l.label} ${d > 0 ? "raised" : "cut"} from ${(from * l.scale).toFixed(1)}% to ${(to * l.scale).toFixed(1)}%`;
}
