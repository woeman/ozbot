// Bullwaddy Station inside the hub. The station's own rules live in the nt-station repo; the hub loads
// them as vendor/station-linked.mjs (the simulation with no screen) and does three things with them here:
// hands the station the month's economy, lets a manager run it when nobody is playing, and passes its
// monthly business report to the shared economy. Pure and DOM-free, like hub/game.js.
import { openStation, loadStation, stepStation, readEconomy, canOpen, describe } from "../../vendor/station-linked.mjs";

export const STATION_SITE = "station";
export const STATION_SAVE_VERSION = 1;

/** The station's view of the month on the board: Barkly weather, the beef price and the Darwin boats. */
export function stationEconomy(eco, hubSnap) {
  return readEconomy(eco.snapshot(STATION_SITE), { commodity: hubSnap.commodity });
}
/** The few numbers the shared economy keeps from a station report. */
function slim(rep, extraHeadline) {
  const out = { activity: rep.activity, output: rep.output.value, jobs: rep.jobs.staff + rep.jobs.casual, spending: rep.spending.local + rep.spending.wages, cash: rep.finance.cash, debt: rep.finance.debt };
  const headline = rep.headline || extraHeadline; if (headline) out.headline = headline;
  return out;
}

export class Station {
  /** seed: the hub's seed. save: what serialize() returned, or nothing for a new game. */
  constructor(seed, save) {
    this.seed = seed + 104729; // its own run of luck, apart from the farm's
    this.game = null; this.generation = 0; this.mode = "auto"; this.played = null; this.note = null;
    if (save && save.state) {
      if (save.v > STATION_SAVE_VERSION) throw new Error("This save has a newer station than this version of the hub.");
      this.generation = save.generation || 0;
      this.game = loadStation(save.state);
    }
  }
  get report() { return this.game ? this.game.S.link.last : null; }
  get failed() { return !!(this.game && this.game.S.over); }
  /** True until the clock reaches the station's first month. */
  waiting(E) { return !!this.game && !this.failed && this.game.nextDate !== E.date; }

  /** Make sure there is a station to look at. A failed station is taken over by new owners the next March. */
  ensure(E) {
    if (this.game && !this.failed) return;
    if (!this.game) {
      // The station year starts in March, as the wet ends. Open its books ahead of time so it can be visited from day one.
      const y = E.m <= 2 ? E.y : E.y + 1;
      this.game = openStation({ seed: this.seed, economy: { ...E, date: `${y}-03`, y, m: 2 } });
    } else if (canOpen(E)) {
      this.generation++; this.note = "New owners take on Bullwaddy Station";
      this.game = openStation({ seed: this.seed + 7919 * this.generation, economy: E });
    }
  }

  /** Play the month on the board with the manager in charge. Returns what to tell the economy, or null. */
  autoMonth(E) {
    this.ensure(E);
    if (this.failed || this.waiting(E)) return null;
    return this._out(stepStation(this.game, E, { autopilot: true }));
  }
  /** The month the player just finished on the station. */
  playedMonth(E) {
    const p = this.played; this.played = null;
    if (!p || p.date !== E.date) return null;
    return this._out(p);
  }
  _out(rep) { const note = this.note; this.note = null; return slim(rep, note); }

  /** Take the station as the player left it. `expect` is the month it must be about to play. */
  adopt(state, expect) {
    const g = loadStation(state);
    if (g.nextDate !== expect) throw new Error(`The station came back at ${g.nextDate}, but the map expected ${expect}.`);
    this.game = g;
  }
  status() { return this.game ? describe(this.game) : null; }
  serialize() { return { v: STATION_SAVE_VERSION, generation: this.generation, state: this.game ? structuredClone(this.game.S) : null }; }
}
