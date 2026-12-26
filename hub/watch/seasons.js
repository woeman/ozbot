// Time-lapse: one place at a time, the camera barely moving, while the months or the hours pour through it. The map's own
// calendar does the work: crops planted and cut, snow down and gone, the wet season and the dry, the lights at night.
import { film } from "./director.js";
import { lerp } from "./camera.js";
import { lights } from "./roadtrip.js";

/** Run the calendar from month `a` to month `b` (13 is the next January) across the shot. */
const year = (a, b, enso = 0) => (d, dt, u) => {
  const x = lerp(a, b, Math.min(1, Math.max(0, (u - 0.06) / 0.88))), m = ((x - 1) % 12) + 1;
  if (dt === 0) { d.lapse = null; }
  d.setMonth(m);
  const step = Math.round(x);
  if (d.lapse !== step) { d.lapse = step; d.season(((step - 1) % 12) + 1, { enso }); d.setMonth(m); }
};

export default {
  id: "seasons", title: "A year in a minute",
  chapters: [
    film("A year on the land", [
      { cap: "Darling Downs, January to December", s: 38, m: 1, sun: [24, 24], tick: year(1, 13), k: [[151.32, -27.42, 96, -14, 32], [151.2, -27.38, 80, 6, 30], [151.15, -27.36, 84, 26, 31]] },
      { cap: "The western wheatbelt", s: 30, m: 5, sun: [22, 18], tick: year(5, 13), k: [[118.3, -31.9, 150, 40, 32], [117.9, -31.8, 120, 58, 30], [117.6, -31.7, 128, 74, 31]] },
    ]),
    film("Snow comes and goes", [
      { cap: "The Alps, April to November", s: 36, m: 4, sun: [24, 20], am: true, tick: year(4, 11), k: [[148.6, -36.7, 230, 26, 38], [148.4, -36.5, 180, 10, 36], [148.25, -36.35, 200, -10, 37]] },
      { cap: "Barossa vines, spring to autumn", s: 32, m: 9, sun: [22, 14], tick: year(9, 17), k: [[139.05, -34.62, 74, -20, 28], [138.97, -34.54, 58, 2, 25], [138.93, -34.5, 62, 24, 26]] },
    ]),
    film("Sunrise to midnight", [
      { cap: "Sydney", s: 44, m: 11, am: true, k: [[151.12, -33.9, 84, -56, 23], [151.2, -33.87, 60, -74, 20], [151.22, -33.86, 58, -96, 20]],
        tick: (d, dt, u) => { const h = lerp(5.0, 22.6, u); d.S.lighting.timeOfDay = h; d.exposeNow(); } },
      { cap: "Melbourne after dark", s: 26, m: 6, sun: [1, -9], k: [[145.15, -37.95, 100, 70, 24], [144.99, -37.84, 64, 92, 20], [144.95, -37.8, 60, 116, 21]] },
    ]),
    film("The wet and the dry", [
      { cap: "The Top End, September to June", s: 40, m: 9, sun: [30, 26], tick: year(9, 18, -1), k: [[131.8, -14.6, 1250, 6, 46], [132.2, -14.0, 1000, 0, 42], [132.8, -13.6, 900, -10, 40]] },
      { cap: "Kakadu", s: 20, m: 11, sun: [22, 14], tick: year(11, 15, -1), k: [[132.0, -12.3, 260, 40, 32], [132.4, -12.7, 180, 22, 29], [132.6, -13.0, 170, 2, 29]] },
    ]),
    film("The whole country breathing", [
      { cap: "Australia, one year", s: 36, m: 1, sun: [36, 34], tick: year(1, 13), k: [[134.2, -27.6, 5300, -7, 64], [134.4, -27.8, 4800, 0, 60], [134.6, -28, 5000, 7, 61]] },
      { join: true, tick: lights(0.72, 0.95), s: 22, m: 1, sun: [34, -10], stop: true, k: [[134.6, -28, 5000, 7, 61], [134.4, -27.8, 4700, 9, 60], [134.3, -27.8, 4600, 10, 60]] },
    ]),
  ],
};
