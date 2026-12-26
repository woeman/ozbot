// The storm chaser: one rough year, January to December. Every disaster is set off with the game's own event console
// (hub/shocks/), the months are real months of the game, and the seats answer as they would in play.
import { film } from "./director.js";
import { Play } from "./game.js";

/** Begin a chapter: a quiet world brought up to a month, with one event about to land. */
const world = (date, id, tier, place, seed = 11) => (d) => {
  const p = (d.play = new Play(d, { seed, events: false }));
  p.skipTo(date);
  if (id) { p.g.triggerEvent(id, tier, place); p.board(); }
};
/** Let months go by at these seconds into the shot. */
const months = (...at) => { let n = 0, last = 0; return (d, dt, u, t) => { if (t < last) n = 0; last = t; while (n < at.length && t >= at[n]) { n++; d.play.step(); } }; };

export default {
  id: "disasters", title: "Storm chaser",
  chapters: [
    film("Fire season", [
      { cap: "January. A total fire ban in the south-east", s: 26, sun: [20, 8], on: world("2027-01", "megafire", "severe", "southEast"), tick: months(5), k: [[146.5, -34.2, 1500, -30, 46], [148.6, -36.0, 820, -14, 36], [149.3, -36.5, 460, 10, 27]] },
      { s: 24, sun: [7, 1.5], tick: months(9), k: [[150.4, -37.3, 330, 40, 26], [149.7, -36.7, 240, 14, 23], [149.1, -36.3, 220, -20, 22]] },
      { cap: "Night on the fire front", s: 24, sun: [-4, -9], k: [[148.7, -36.0, 250, -70, 27], [149.3, -36.5, 190, -96, 24], [149.9, -36.9, 210, -120, 25]] },
      { cap: "Canberra sends help", s: 22, sun: [18, 12], am: true, tick: months(2, 8, 14), k: [[149.3, -36.3, 700, -10, 38], [149.2, -35.9, 1050, 6, 42]] },
    ]),
    film("Cyclone", [
      { cap: "February. Something is turning in the Coral Sea", s: 28, sun: [34, 20], on: world("2027-01", "cyclone", "severe", "cairns"), tick: months(7), k: [[149.5, -14.0, 2300, 24, 50], [147.4, -15.6, 1250, 36, 40], [146.4, -16.6, 760, 50, 32]] },
      { s: 24, sun: [18, 8], k: [[147.2, -15.9, 520, 74, 27], [146.2, -16.7, 380, 60, 23], [145.7, -17.1, 330, 40, 23]] },
      { cap: "Landfall", s: 24, sun: [8, 2], tick: months(12), k: [[145.4, -16.6, 260, -40, 25], [145.6, -17.0, 200, -64, 22], [145.4, -17.6, 240, -92, 24]] },
      { cap: "The morning after", s: 20, sun: [8, 18], am: true, tick: months(2, 9), k: [[145.95, -16.8, 170, 60, 30], [145.8, -16.9, 110, 40, 26], [145.7, -17.1, 130, 14, 28]] },
    ]),
    film("The big wet", [
      { cap: "March. The rivers are still rising", s: 26, sun: [36, 24], on: world("2027-02", "centuryFlood", "severe", "seq"), tick: months(4), k: [[151.6, -26.4, 1000, 30, 42], [152.4, -27.1, 520, 16, 34], [152.8, -27.4, 280, -4, 28]] },
      { s: 24, sun: [18, 9], k: [[153.2, -27.6, 170, 60, 27], [153.0, -27.5, 104, 36, 23], [152.8, -27.5, 96, 8, 23]] },
      { cap: "South, the Murray–Darling", s: 24, sun: [20, 12], on: (d) => { d.play.g.triggerEvent("centuryFlood", "severe", "murrayDarling"); d.play.step(); }, k: [[146.4, -30.5, 820, -20, 38], [144.6, -32.6, 520, -36, 31], [143.0, -34.0, 420, -54, 29]] },
      { cap: "The water goes down slowly", s: 20, sun: [12, 5], tick: months(3, 8, 13), k: [[153.1, -28.6, 260, 40, 30], [153.3, -28.85, 150, 22, 26], [153.35, -28.9, 140, 0, 27]] },
    ]),
    film("Good year for snow", [
      { cap: "July. Record snow in the Alps", s: 26, sun: [14, 22], am: true, on: world("2027-06", "recordSnow", null, "jindabyne"), tick: months(2), k: [[147.4, -37.0, 460, -40, 36], [148.1, -36.6, 250, -20, 32], [148.35, -36.45, 170, 6, 32]] },
      { s: 20, sun: [12, 5], tick: months(4, 12), k: [[148.6, -36.6, 230, 60, 33], [148.4, -36.4, 160, 40, 30], [148.2, -36.2, 190, 16, 31]] },
    ]),
    film("The big dry", [
      { cap: "Drought, inland New South Wales", s: 24, sun: [18, 10], on: world("2027-09", "drought", "severe", "nswInland"), tick: months(3, 12), k: [[143.6, -29.6, 980, 20, 40], [145.6, -31.4, 560, 4, 32], [146.6, -32.4, 300, -14, 27]] },
      { cap: "Then the locusts", s: 24, sun: [16, 7], on: (d) => { d.play.g.triggerEvent("locusts", "major", "bourke"); d.play.step(); }, k: [[146.8, -30.8, 330, 40, 30], [146.1, -30.2, 190, 20, 25], [145.7, -29.8, 170, -8, 25]] },
      { cap: "Rain", s: 28, sun: [22, 12], on: (d) => { const g = d.play.g; g.shocks.fire(g.eco, "droughtBreaks", null, "nswInland"); d.play.step(); }, tick: months(8, 16), k: [[147.6, -33.4, 420, 30, 32], [146.8, -32.6, 640, 14, 36], [145.6, -31.4, 1100, 0, 42]] },
    ]),
    film("Hail over the city", [
      { cap: "November. Severe hail over Sydney", s: 24, sun: [30, 18], on: world("2027-10", "hail", "severe", "sydney"), tick: months(3), k: [[150.2, -34.2, 420, -40, 34], [150.8, -33.95, 250, -54, 27], [151.1, -33.86, 170, -66, 24]] },
      { s: 22, sun: [14, 6], k: [[151.5, -33.95, 150, 50, 25], [151.28, -33.87, 96, 66, 21], [151.2, -33.85, 80, 88, 21]] },
      { cap: "Blackout in Adelaide", s: 24, sun: [-3, -8], on: (d) => { d.play.g.triggerEvent("gridFailure", "major", "sa"); d.play.step(); }, k: [[138.2, -35.3, 190, -30, 30], [138.55, -34.98, 110, -56, 24], [138.62, -34.9, 90, -84, 23]] },
      { cap: "The country mends", s: 34, sun: [16, 3], stop: true, on: (d) => { const g = d.play.g; g.triggerEvent("bumperHarvest"); d.play.step(); }, tick: months(6, 13, 20), k: [[148.6, -35.6, 420, 20, 32], [147, -33.5, 1700, 10, 46], [134.4, -27.4, 5400, 0, 60]] },
    ]),
  ],
};
