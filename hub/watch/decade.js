// Ten careful years. The whole economy runs, January 2027 to January 2037, with random events on and both seats held by
// a steady hand (game.js). Nothing is planned: each month the camera reads the news and flies to whatever matters most,
// and wanders when nothing does. Which world it is changes from one showing to the next.
import { Play, CANBERRA, rateMoved } from "./game.js";
import { Flight, pose } from "./camera.js";
import { hourFor } from "./director.js";

const WORLDS = [16, 10, 24, 7, 6];        // worlds with a good mix of weather, booms and trouble
const MONTH = 4.4, STORY = 9;             // seconds a month lasts on average, and how long the clock waits on a big story
const DUSK = 0.45;                        // how often a city is shown with its lights coming on
const LENSES = ["unemployment", "rain", "gsp", "housing", "unemployment"];
const LENS_CAP = { unemployment: "Unemployment, state by state", rain: "Rain against normal", gsp: "Growth by state", housing: "Home prices by state" };

// Somewhere worth a look when the news is quiet: [caption, lon, lat, dist, yaw, pitch, best months]
const SPOTS = [
  ["Sydney", 151.2, -33.86, 74, -70, 21], ["Melbourne", 144.96, -37.83, 76, 40, 22], ["Brisbane", 153.03, -27.47, 70, 60, 22], ["Perth", 115.84, -31.96, 74, -100, 21],
  ["Adelaide", 138.6, -34.93, 74, -50, 23], ["Canberra", 149.13, -35.3, 80, -10, 27], ["Gold Coast", 153.45, -28.02, 72, 76, 21],
  ["Kurrajong Downs", 151.26, -27.3, 84, 10, 27], ["Bullwaddy Station", 135.95, -18.95, 110, -20, 26], ["Mountainside, Jindabyne", 148.55, -36.45, 170, 10, 34, [6, 7, 8, 9]],
  ["Pilbara iron ore", 118.55, -20.6, 100, 16, 25], ["The Riverland", 140.7, -34.2, 78, -70, 26], ["The Barossa", 138.95, -34.52, 74, 14, 25],
  ["Uluru", 131.03, -25.35, 100, 60, 20], ["The Reef", 146.15, -16.75, 110, 10, 30], ["The Whitsundays", 148.95, -20.25, 120, 4, 29],
  ["The Great Ocean Road", 143.2, -38.7, 100, -66, 26], ["The Bungle Bungles", 128.42, -17.5, 90, -20, 25, [5, 6, 7, 8, 9]], ["The wheatbelt", 117.9, -32.0, 130, 60, 27, [8, 9, 10, 11]],
  ["Kakadu in the wet", 132.6, -12.9, 420, 10, 32, [12, 1, 2, 3]], ["Kalgoorlie", 121.5, -30.78, 80, 20, 25], ["Hobart", 147.4, -42.93, 84, 24, 24, [12, 1, 2, 3]],
];
const cap1 = (s) => s[0].toUpperCase() + s.slice(1);

/** How much a news item is worth a look, and where from. */
function story(n, g) {
  const rec = n.key && g.shocks.active.find((r) => r.key === n.key), here = rec && rec.lon != null && rec.state !== "national";
  const r = rec ? rec.radiusKm || 80 : 80, dist = Math.max(170, Math.min(1150, r * 2.7));
  if (n.kind === "shock" && rec) {
    const w = n.tier === "severe" ? 100 : n.tier === "major" ? (n.tone === "good" ? 72 : 84) : n.lon != null ? 24 : 0;
    const long = here && rec.place ? `${rec.title}, ${rec.place.replace(/^the /, "")}` : rec.title;
    const text = rec.name ? `Cyclone ${rec.name}` : long.length < 46 ? long : rec.title;
    return { w, text, lon: here ? rec.lon : null, lat: rec.lat, dist, id: rec.id + (here ? rec.placeId : "") };
  }
  if (n.kind === "economy") return { w: 70, text: n.headline, id: "economy" };
  if (n.kind === "treasury" && n.response && n.major && here) return { w: 52, text: "Canberra sends help", lon: (rec.lon + CANBERRA.lon) / 2, lat: (rec.lat + CANBERRA.lat) / 2, dist: Math.max(700, Math.hypot(rec.lon - CANBERRA.lon, rec.lat - CANBERRA.lat) * 190), id: "help" };
  if (n.kind === "treasury" && n.major) return { w: 48, text: /budget/i.test(n.headline) ? `The ${n.date ? n.date.slice(0, 4) + " " : ""}Budget` : "Canberra acts", id: "budget" };
  if (rateMoved(n)) return { w: 46, text: `Cash rate ${n.to < n.from ? "down" : "up"} to ${n.to.toFixed(2)}%`, id: "rate" };
  return { w: 0 };
}

const S = { play: null, flight: null, t: 0, held: 0, m: 0, next: 0, recent: new Map(), spots: [], hour: null, way: 1, dusk: false, arrows: null };
const CITIES = new Set(["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast", "Hobart"]);

function fly(d, to, o = {}) {
  const from = S.p || pose([134, -28, 4200, 0, 58]), hop = Math.hypot(to.x - from.x, to.z - from.z);
  S.flight = new Flight(from, to, o.T || Math.max(3.4, Math.min(6, 3 + hop / 800)), { turn: o.turn ?? (Math.random() < 0.5 ? -1.1 : 1.1), push: 0.004 });
  S.t = 0; S.dusk = false;
}
const wide = (d) => fly(d, pose([137.5 + Math.random() * 3, -29.5, 3300, (Math.random() - 0.5) * 24, 47]), { turn: 0.5 });
function goTo(d, s) {
  if (s.lon == null) { if (s.id === "rate" || s.id === "budget") wide(d); else wander(d, true); }   // national news without arrows is told over somewhere real
  else fly(d, pose([s.lon, s.lat, s.dist, (S.p ? S.p.yaw * 57.3 : 0) * 0.4 + (Math.random() - 0.5) * 70, s.dist > 600 ? 38 : 30]));
}
function wander(d, quiet = false) {
  const month = S.play.month, last = S.last || [0, 134, -28];
  const ok = SPOTS.filter((s) => !S.spots.includes(s[0]) && (!s[6] || s[6].includes(month)));
  // a near-ish neighbour, so the wandering reads as a journey
  const pick = ok.sort((a, b) => Math.hypot(a[1] - last[1], a[2] - last[2]) - Math.hypot(b[1] - last[1], b[2] - last[2]))[Math.floor(Math.random() ** 1.5 * Math.min(6, ok.length))];
  S.spots.push(pick[0]); if (S.spots.length > 14) S.spots.shift();
  S.last = pick; fly(d, pose(pick.slice(1, 6))); S.dusk = CITIES.has(pick[0]) && Math.random() < DUSK; if (!quiet) d.caption(pick[0], 5);
}

/** Play a month and follow its biggest story. Returns true when the clock should wait on it. */
function month(d) {
  const g = S.play.g, news = S.play.step(false), now = g.snap.month;
  S.arrows = news;
  if (d.lensId && d.lensId !== "off") return false;
  let best = { w: 0 };
  for (const n of news) {
    const s = story(n, g); if (!s.w) continue;
    const seen = S.recent.get(s.id); if (seen != null && now - seen < 20) s.w *= 0.45;
    if (s.w > best.w) best = s;
  }
  if (best.w > 20 && (S.held > 6.5 || best.w > 80 && S.held > 4) && best.w > (S.held > 10 ? 20 : 40)) {
    S.recent.set(best.id, now); S.held = 0; goTo(d, best); d.caption(cap1(best.text), 5.5); return best.lon != null && best.w > 34;
  } else if (S.held > 11) { S.held = 0; wander(d); }
  return false;
}

/** The light drifts between morning and late afternoon and back; over a city it sometimes runs on until the windows light up. */
function light(d, dt) {
  const m = d.month, am = hourFor(m, 16, true), pm = hourFor(m, S.dusk ? -7 : 7, false);
  if (S.hour === null) S.hour = am;
  if (S.dusk) S.way = 1; else if (S.hour <= am) S.way = 1; else if (S.hour >= pm) S.way = -1;
  const late = S.hour - hourFor(m, 7, false), rate = S.dusk ? 0.75 : late > 0.3 ? 1.6 : 0.24;
  S.hour = Math.min(pm > S.hour ? pm : 24, Math.max(am, S.hour + S.way * rate * dt));
  d.S.lighting.timeOfDay = S.hour; d.exposeNow();
}

const chapter = (i) => {
  const y = 2027 + i * 2, last = i === 4, seconds = 24 * MONTH + (last ? 12 : 0);
  return {
    title: `${y} and ${y + 1}`, seconds,
    start(d) {
      if (!S.play || i === 0 || d.game !== S.play.g) { S.play = new Play(d, { seed: S.seed || (S.seed = WORLDS[Math.floor(Math.random() * WORLDS.length)]) }); S.recent.clear(); }
      if (i) S.play.skipTo(`${y}-01`); else S.play.board();
      Object.assign(S, { m: 0, next: MONTH, held: 4, p: null, hour: null, way: 1, lensed: false, done: false, arrows: null });
      S.p = pose([134 + i, -28, 4600 - i * 150, (i - 2) * 6, 60]);
      fly(d, pose([[151.2, -33.86, 90, -50, 23], [115.84, -31.96, 90, -90, 22], [144.96, -37.83, 90, 30, 23], [153.03, -27.47, 86, 66, 23], [138.6, -34.93, 90, -50, 24]][i]), { T: 9 });
      d.caption(String(y), 5);
    },
    update(d, dt, t) {
      if (dt > 0) {
        S.t += dt; S.held += dt; light(d, dt);
        const end = seconds - (last ? 14 : 1);
        if (S.m < 24 && t >= S.next && !S.done) {
          S.m++; const wait = month(d), left = (end - t) / Math.max(1, 24 - S.m);
          S.next = t + (wait && left > 2.6 ? STORY : Math.max(1.6, Math.min(5, left)));
        }
        if (S.arrows && S.t > S.flight.T * 0.55) { S.play.arrows(S.arrows); S.arrows = null; }      // sent once the camera is there to see them
        const lensStart = seconds * 0.52;
        if (!S.lensed && t > lensStart && t < lensStart + 9) { S.lensed = true; S.held = 0; fly(d, pose([134.3, -28, 4500, 0, 62]), { turn: 0.15, T: 5 }); d.setLens(LENSES[i]); d.caption(LENS_CAP[LENSES[i]], 9); S.hour = Math.min(S.hour ?? 12, 14.5); }
        if (S.lensed && d.lensId && d.lensId !== "off" && t > lensStart + 11) { d.setLens("off"); S.held = 20; }
        if (last && !S.done && t > seconds - 14) {
          S.done = true; const n = S.play.g.snap.national;
          fly(d, pose([134.4, -27.6, 5200, 0, 61]), { T: 9, turn: 0 });
          d.caption(`Ten years on: unemployment ${n.unemployment.toFixed(1)}%, inflation ${n.cpi.toFixed(1)}%`, 13);
        }
      }
      const p = S.flight.at(S.t, S.o || (S.o = {})); S.p = { ...p };
      d.look(p, dt, S.flight.at(S.t + 1.6, S.o2 || (S.o2 = {})));
    },
  };
};

export default { id: "decade", title: "Ten careful years", chapters: [0, 1, 2, 3, 4].map(chapter) };
