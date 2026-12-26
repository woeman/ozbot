// Runs a watch style: one chapter after another, each driven by the map's own frame loop (so a paused map is a paused
// show and a slow computer plays slower rather than skipping). Holds the fade, the caption, the light and the season.
import { NeutralToneMapping } from "three";
import { sunVector } from "../../map/src/sky.js";
import { createFx } from "../fx/index.js";
import { startWeather } from "../weather/index.js";
import { Lens } from "../ui/lens.js";
import { Path, Rig, smooth, lerp } from "./camera.js";

const EXPOSURE = 1.36;
const FADE = 0.9;                 // seconds each way between places
export const elevation = (m, h) => Math.asin(Math.max(-1, Math.min(1, sunVector(m, h).y))) * 180 / Math.PI;
/** The hour at which the sun is `deg` above the horizon in that month, before or after noon. */
export function hourFor(month, deg, morning = false) {
  let lo = morning ? 0 : 12, hi = morning ? 12 : 24;
  for (let i = 0; i < 22; i++) { const mid = (lo + hi) / 2; if ((elevation(month, mid) > deg) === morning) hi = mid; else lo = mid; }
  return (lo + hi) / 2;
}

export class Director {
  constructor(oz, o) {
    Object.assign(this, o, { oz, S: oz.S, i: o.first, t: 0, hold: 0, dark: 1, darkTo: 1, state: "idle", paused: false, game: null, capT: 1e9, capFor: 0, frames: 0 });
    this.rig = new Rig(oz);
    // highest quality, and only while this page is open: the hub's own settings are not touched
    oz.setQuality("high");
    this.S.lighting.autoTime = false; this.S.lighting.exposure = EXPOSURE;
    // a richer picture than the working map needs: cleaner colour, a bluer day and a warmer dusk
    oz.renderer.toneMapping = NeutralToneMapping;
    this.S.palette.fog = "#8fc3e6"; this.S.lighting.goldenHour = 1.8; this.S.lighting.sunIntensity = 3.3;
    this.S.camera.minDistKm = 30;
    this.S.weather.hideBelowKm = 1200; this.S.weather.cloudParting = 1;      // clouds are for the high shots; they clear before the camera comes down through them
    this.markers(false);
    this.fx = createFx(oz);
    this.lens = new Lens(oz);
    this.weather = startWeather(oz, () => this.game);
    this.labels = document.getElementById("labels");
    // The map's loop puts its own copy of the month back at the end of each frame, so ours is written just after that.
    const paint = oz.labels.update;
    oz.labels.update = (...a) => {
      if (this.month) this.S.lighting.month = this.month;
      if (this.snapNext) { this.snapNext = false; oz.snapSeason(); }
      return paint.apply(oz.labels, a);
    };
    oz.camera.update = (dt) => { try { this.tick(dt); } catch (e) { oz.camera.update = () => {}; this.onError && this.onError(e); } };
  }
  start() { this.oz.paused = false; this.enter(this.i); }
  pause(on) { if (this.state === "ended") return; this.paused = !!on; this.oz.paused = this.paused; }
  markers(on) { for (const it of this.oz.markers.items) it.group.visible = !!on; }

  // ---------------------------------------------------------------- chapters
  enter(i) {
    this.i = i; this.t = 0; this.chapter = this.style.chapters[i]; this.state = "play"; this.dark = 1; this.darkTo = 0; this.rate = 1 / FADE;
    this.markers(false); this.setLens("off"); this.fx.clear();
    this.chapter.start(this);
    this.settle(5); this.announce = this.chapter.title;
  }
  /** Hold time still behind the black for a few frames, so a change of season or place is finished before it is seen. */
  settle(frames) { this.hold = Math.max(this.hold, frames); this.snapped = true; }
  tick(dt) {
    this.frames++;
    if (this.onTick) this.onTick();
    if (this.state !== "play") { this.rig.place(this.o || (this.o = {}), dt); return; }
    if (this.hold > 0) {
      this.chapter.update(this, 0, this.t);
      this.hold--; if (this.hold === 2) this.snapNext = true;
      if (this.hold === 0) {
        if (!this.told) { this.told = true; this.onReady(); }
        if (this.announce) { this.onChapter(this.announce); this.announce = null; }
      }
      this.show(0); return;
    }
    this.snapped = false; this.t += dt;
    const last = this.i === this.style.chapters.length - 1, T = this.chapter.seconds;
    if (!last && this.t > T - FADE) this.fade(true);
    this.chapter.update(this, dt, Math.min(this.t, T));
    this.show(dt);
    if (this.t >= T) {
      if (last) { this.state = "ended"; this.cap.style.opacity = 0; this.onEnded(); this.rest(); }
      else this.enter(this.i + 1);
    }
  }
  /** The end: hold the last picture and let the graphics card rest (one frame is drawn again if the window changes size). */
  rest() {
    requestAnimationFrame(() => { this.oz.paused = true; });
    window.addEventListener("resize", () => { this.oz.paused = false; requestAnimationFrame(() => requestAnimationFrame(() => { this.oz.paused = true; })); });
  }

  // ---------------------------------------------------------------- picture
  fade(toBlack) { this.darkTo = toBlack ? 1 : 0; }
  show(dt) {
    const step = dt / FADE;
    this.dark = this.dark < this.darkTo ? Math.min(this.darkTo, this.dark + step) : Math.max(this.darkTo, this.dark - step);
    this.shade.style.opacity = smooth(this.dark).toFixed(3);
    this.capT += dt;
    this.cap.style.opacity = (smooth((this.capT - 0.2) / 0.9) * (1 - smooth((this.capT - this.capFor + 0.9) / 0.9)) * (1 - this.dark)).toFixed(3);
  }
  caption(text, seconds = 5) { if (!text) { this.capT = 1e9; return; } this.cap.textContent = text; this.capT = -0.9; this.capFor = seconds; }
  look(p, dt, ahead) { this.o = p; this.rig.place(p, dt, ahead, this.snapped); }
  setLens(id) {
    if (id === (this.lensId || "off")) return;
    this.lensId = id;
    if (this.game) this.lens.set(id, this.game.snap);
    this.labels.classList.toggle("on", id !== "off");
  }

  // ---------------------------------------------------------------- light, season and weather
  sun(month, deg, morning) { this.S.lighting.timeOfDay = hourFor(month, deg, morning); this.expose(deg); }
  /** Set the exposure for whatever hour is showing. */
  exposeNow() { this.expose(elevation(this.month, this.S.lighting.timeOfDay)); }
  /** Set the exposure by the sun: stopped down a little at midday, opened up after dark (more so from high up) so city lights, fires and the land can be seen. */
  expose(deg) {
    const high = this.o ? smooth((this.o.ld - 6.9) / 1.2) : 0;
    this.S.lighting.exposure = EXPOSURE - 0.22 * smooth((deg - 24) / 26) + (0.75 + 0.7 * high) * smooth((1 - deg) / 7);
  }
  /** A month with its usual weather (no game running), plus any extra weather given as shocks. */
  setMonth(m) { this.month = this.S.lighting.month = m; }
  season(month, { enso = 0, shocks = [] } = {}) {
    this.game = null; this.weather.preview({ month, enso, zones: null, shocks }); this.setMonth(month);
  }
}

/**
 * A chapter made of planned shots. A shot: { k: poses, s: seconds, m: month, sun: [from, to] degrees, am: morning, cap, enso, shocks, fx, on(d), tick(d, dt, u, t), join: true (no fade) }.
 */
export function film(title, shots) {
  let at = 0;
  for (const s of shots) { s.path = new Path(s.k); s.t0 = at; at += s.s; }
  let cur = -1;
  const enter = (d, i) => {
    const s = shots[i]; cur = i;
    if (s.m) { d.season(s.m, { enso: s.enso, shocks: s.shocks || s.fx }); }
    if (s.fx || s.m) d.fx.sync(s.fx || []);      // a shot in a running game keeps its events
    if (s.on) s.on(d);
    if (s.cap) d.caption(s.cap, s.capFor || 5.5);
    if (!s.join) { d.fade(false); d.settle(5); }
  };
  return {
    title, seconds: at, shots,
    start(d) { cur = -1; enter(d, 0); },
    update(d, dt, t) {
      let i = Math.max(0, cur); while (i < shots.length - 1 && t >= shots[i + 1].t0) i++;
      if (i !== cur) enter(d, i);
      const s = shots[i], w = Math.min(s.s, t - s.t0), next = shots[i + 1];
      let u = w / s.s;
      if (s.stop) u = u < 0.5 ? u * 1.25 : 0.625 + 0.375 * (1 - (1 - (u - 0.5) * 2) ** (1.25 / 0.75));      // glide to rest
      if (next && !next.join && w > s.s - FADE) d.fade(true);
      if (s.tick) s.tick(d, dt, u, w);
      if (s.sun) { const m = d.month, [a, b = a] = s.sun; d.sun(m, lerp(a, b, u), s.am); }
      d.look(s.path.at(u, d.p0 || (d.p0 = {})), dt, s.path.at(Math.min(1, u + 2 / s.s), d.p1 || (d.p1 = {})));
    },
  };
}
