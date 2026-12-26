// Mountainside (the Jindabyne property developer) inside the hub. Its rules live in the Mountainside repo; the hub
// loads them as vendor/ms-linked.js with Jindabyne's terrain in vendor/ms-geo.js (see tools/sync-mountain.sh).
// This file does three things with them: hands the company the month's economy, lets a manager run it when nobody
// is playing, and passes its monthly business report to the shared economy. Pure and DOM-free, like hub/game.js.
//
// Unlike the farm's rules, the engine is big (6.7 MB of terrain) and takes about three seconds to start, so it is
// loaded after the map is on screen and handed in with attach(). Until then the months that pass are kept in a
// short backlog and replayed when it arrives, so the company never falls out of step with the calendar.
//
// Insurance stays inside Mountainside. The hub is told three totals: the share of homes with no insurance, and
// insured and uninsured disaster losses for the month.
export const MOUNTAIN_SITE = "mountainside";
export const MOUNTAIN_SAVE_VERSION = 1;
const BACKLOG_MAX = 36;

/** The few numbers the shared economy keeps from a monthly report. */
function slim(rep) {
  const out = { activity: rep.activity, output: rep.output.value, jobs: rep.jobs.staff + rep.jobs.construction, spending: rep.spending.local, cash: rep.finance.cash, debt: rep.finance.debt, completions: rep.completions, insurance: rep.insurance };
  if (rep.headline) out.headline = rep.headline;
  return out;
}

export class Mountain {
  /** seed: the hub's seed. save: what serialize() returned, or nothing for a new game. */
  /** shift: whole years to add to the hub's dates. Mountainside's own calendar starts in 2027, so a game set earlier
   *  (a scenario) runs the company that many years ahead and every date is moved across at this boundary. */
  constructor(seed, save, shift = 0) {
    this.seed = seed; this.api = null; this.ctx = null;
    this.shift = save && save.shift != null ? save.shift : Math.max(0, Math.round(shift) || 0);
    this.S = null;      // the company, ready to run (needs the engine)
    this.raw = null;    // the company as plain saved data, not yet woken up
    this.backlog = [];  // snapshots of months that passed while the engine was not loaded
    this.generation = 0; this.mode = "auto"; this.played = null; this.report = null;
    if (save) {
      if (save.v > MOUNTAIN_SAVE_VERSION) throw new Error("This save has a newer Mountainside than this version of the hub.");
      this.raw = save.state || null; this.backlog = save.backlog || []; this.generation = save.generation || 0; this.report = save.report || null;
    }
  }
  get ready() { return !!this.api; }
  get open() { return !!(this.S || this.raw); }
  _date() { const s = this.S || this.raw; return s ? this.api.nextDate(s) : null; }
  _live() { if (!this.S && this.raw) { this.S = this.api.loadCompany(this.ctx, this.raw); this.raw = null; } return this.S; }
  /** A hub date on Mountainside's calendar, and back. */
  ahead(date) { return this.shift ? `${+date.slice(0, 4) + this.shift}${date.slice(4)}` : date; }
  home(date) { return this.shift && date ? `${+date.slice(0, 4) - this.shift}${date.slice(4)}` : date; }
  _read(snap) { return this.api.readEconomy(this.shift ? { ...snap, date: this.ahead(snap.date) } : snap); }
  /** The economy the game page needs for the month on the board. */
  economyFor(snap) { return this._read(snap); }

  /** The engine has loaded. `snap` is the hub's snapshot for Jindabyne this month. Catches up on any backlog. */
  attach(api, ctx, snap) {
    this.api = api; this.ctx = ctx;
    try { for (const old of this.backlog.splice(0)) { if (!this.open) this.ensure(old); this._auto(old); } }
    catch (e) { this._reopen(snap); return; }
    this.ensure(snap);
  }
  /** Make sure there is a company and that it is in the month on the board. */
  ensure(snap) {
    if (!this.api) return;
    if (!this.open) { this.S = this.api.openCompany(this.ctx, { seed: this.seed + 104729 * this.generation, economy: this._read(snap) }); return; }
    if (this.mode !== "player" && this._date() !== this.ahead(snap.date)) { this._reopen(snap); return; } // a save from another calendar: start again rather than guess
    // Show this month's rates on the Jindabyne panel now, not after the month has run (the month step sets the same
    // two numbers again from the economy it is handed, so the books are unchanged).
    if (this.mode !== "player" && this.api.previewEconomy) this.api.previewEconomy(this._live(), this._read(snap));
  }
  _reopen(snap) { this.generation++; this.S = this.raw = null; this.report = null; this.backlog = []; this.ensure(snap); }
  _auto(snap) {
    const E = this._read(snap), S = this._live();
    if (this.api.nextDate(S) !== E.date) throw new Error(`Mountainside is at ${this.api.nextDate(S)} but the map is at ${E.date}.`);
    this.report = this.api.stepMonth(S, this.ctx, E, { autopilot: true });
    if (this.shift && this.report) this.report = { ...this.report, date: this.home(this.report.date) };
    return slim(this.report);
  }

  /** Play the month on the board with the manager in charge. Returns what to tell the economy, or null. */
  autoMonth(snap) {
    if (!this.api) { this.backlog.push(snap); if (this.backlog.length > BACKLOG_MAX) { this.backlog = []; this.raw = null; } return null; }
    this.ensure(snap);
    return this._auto(snap);
  }
  /** The month the player just finished in Jindabyne. */
  playedMonth(snap) {
    const p = this.played; this.played = null;
    if (!p || p.date !== snap.date) return null;
    this.report = p;
    return slim(p);
  }
  /** Take the company as the player left it. `expect` is the month it must be in. */
  adopt(state, expect) {
    const at = this.home(this.api.nextDate(state));
    if (at !== expect) throw new Error(`Mountainside came back at ${at}, but the map expected ${expect}.`);
    this.raw = state; this.S = null;
  }
  /** Plain figures for the Jindabyne panel, or null while there is nothing to show. */
  status() { if (!this.api || !this.open) return this.report ? this.report.status : null; return this.api.describe(this.S || this.raw); }
  /** The company as plain data, to hand to the game page. */
  state() { return this.S ? this.api.pack(this.S) : this.raw; }
  serialize() {
    const report = this.report ? { ...this.report, status: undefined } : null;
    return { v: MOUNTAIN_SAVE_VERSION, generation: this.generation, state: this.state(), backlog: this.backlog, report, ...(this.shift ? { shift: this.shift } : {}) };
  }
}
