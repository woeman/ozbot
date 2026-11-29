// Kurrajong Downs inside the hub. The farm's own rules live in the kurrajong-downs repo; the hub loads
// them as vendor/kd-linked.mjs (the simulation with no screen) and does three things with them here:
// hands the farm the month's economy, lets a manager run it when nobody is playing, and passes its
// monthly business report to the shared economy. Pure and DOM-free, like hub/game.js.
import { openFarm, loadFarm, stepFarm, readEconomy, canOpen, describe } from "../../vendor/kd-linked.mjs";

export const FARM_SITE = "kurrajong";
export const FARM_SAVE_VERSION = 1;

/** The farm's view of the month on the board. `hubSnap` is the hub snapshot, for the full commodity table. */
export function farmEconomy(eco, hubSnap) {
  return readEconomy(eco.snapshot(FARM_SITE), { commodity: hubSnap.commodity });
}
/** The few numbers the shared economy keeps from a farm report. */
function slim(rep, extraHeadline) {
  const out = { activity: rep.activity, output: rep.output.value, jobs: rep.jobs.staff + rep.jobs.casual, spending: rep.spending.local + rep.spending.wages, cash: rep.finance.cash, debt: rep.finance.debt };
  const headline = rep.headline || extraHeadline; if (headline) out.headline = headline;
  return out;
}

export class Farm {
  /** seed: the hub's seed. save: what serialize() returned, or nothing for a new game. */
  constructor(seed, save) {
    this.seed = seed; this.game = null; this.generation = 0; this.mode = "auto"; this.played = null; this.note = null;
    if (save && save.state) {
      if (save.v > FARM_SAVE_VERSION) throw new Error("This save has a newer farm than this version of the hub.");
      this.generation = save.generation || 0;
      try { this.game = loadFarm(save.state); }
      catch (e) {
        // A farm saved while it was still a sheep farm cannot be carried over. A new one opens in its place.
        if (!/Darling Downs/.test(String(e && e.message))) throw e;
        this.generation += 1; this.note = "The farm has moved to cattle and cropping on the Darling Downs, so it starts again.";
      }
    }
  }
  get report() { return this.game ? this.game.S.link.last : null; }
  get failed() { return !!(this.game && this.game.S.over); }
  /** True until the clock reaches the farm's first month. */
  waiting(E) { return !!this.game && !this.failed && this.game.nextDate !== E.date; }

  /** Make sure there is a farm to look at. A failed farm is taken over by new owners the next March. */
  ensure(E) {
    if (this.game && !this.failed) return;
    if (!this.game) {
      // The farm's year starts in March. Open its books ahead of time so it can be visited from day one.
      const y = E.m <= 2 ? E.y : E.y + 1;
      this.game = openFarm({ seed: this.seed, economy: { ...E, date: `${y}-03`, y, m: 2 } });
    } else if (canOpen(E)) {
      this.generation++; this.note = "New owners take on Kurrajong Downs";
      this.game = openFarm({ seed: this.seed + 7919 * this.generation, economy: E });
    }
  }

  /** Play the month on the board with the manager in charge. Returns what to tell the economy, or null. */
  autoMonth(E) {
    this.ensure(E);
    if (this.failed || this.waiting(E)) return null;
    return this._out(stepFarm(this.game, E, { autopilot: true }));
  }
  /** The month the player just finished on the farm. */
  playedMonth(E) {
    const p = this.played; this.played = null;
    if (!p || p.date !== E.date) return null;
    return this._out(p);
  }
  _out(rep) { const note = this.note; this.note = null; return slim(rep, note); }

  /** Take the farm as the player left it. `expect` is the month it must be about to play. */
  adopt(state, expect) {
    const g = loadFarm(state);
    if (g.nextDate !== expect) throw new Error(`The farm came back at ${g.nextDate}, but the map expected ${expect}.`);
    this.game = g;
  }
  status() { return this.game ? describe(this.game) : null; }
  serialize() { return { v: FARM_SAVE_VERSION, generation: this.generation, state: this.game ? structuredClone(this.game.S) : null }; }
}
