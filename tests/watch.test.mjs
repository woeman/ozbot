// Watch me play (hub/watch/): the steady hand can always keep the clock moving, and the camera's curves hit their marks.
import test from "node:test";
import assert from "node:assert/strict";
import { Play } from "../hub/watch/game.js";
import { Path, Flight, pose } from "../hub/watch/camera.js";

/** Just enough of the director for a game to be played without a screen. */
const fake = () => { const seen = { flows: 0 }; return { seen, setMonth(m) { this.month = m; }, lens: { id: "off" }, oz: { recolour() {} }, fx: { sync() {}, flow() { seen.flows++; }, pulse() {} }, weather: { preview() {} } }; };

test("ten years run without a decision left waiting", () => {
  for (const seed of [16, 10, 24, 7, 6]) {
    const d = fake(), p = new Play(d, { seed });
    for (let i = 0; i < 120; i++) { const was = p.g.month; p.step(); assert.equal(p.g.month, was + 1, `seed ${seed} stuck at ${p.g.snap.date}`); }
    assert.equal(p.g.snap.date, "2037-01");
    assert.ok(d.seen.flows > 20, "policy arrows were drawn");
    const n = p.g.snap.national;
    assert.ok(n.unemployment > 3 && n.unemployment < 8 && n.cpi < 7, "a careful run stays in one piece");
  }
});

test("events set off by the storm chaser are the game's own", () => {
  const p = new Play(fake(), { seed: 11, events: false });
  p.skipTo("2027-02"); assert.equal(p.g.snap.date, "2027-02");
  p.g.triggerEvent("cyclone", "severe", "cairns");
  assert.equal(p.g.visuals()[0].stage, "warning"); p.step(); assert.equal(p.g.visuals()[0].stage, "active");
});

test("camera paths pass through their poses and flights land where they were sent", () => {
  const keys = [[151, -33, 200, 0, 30], [150, -34, 100, 40, 25, 2], [149, -35, 300, 80, 40]], path = new Path(keys);
  for (const [u, k] of [[0, 0], [1 / 3, 1], [1, 2]]) { const a = path.at(u), b = pose(keys[k]); for (const q of ["x", "z", "ld", "yaw", "pitch"]) assert.ok(Math.abs(a[q] - b[q]) < 1e-6, q); }
  const f = new Flight(pose(keys[0]), pose([116, -32, 90, 200, 25]), 6, { turn: 0 }), end = f.at(6), to = pose([116, -32, 90, 200, 25]);
  assert.ok(Math.hypot(end.x - to.x, end.z - to.z) < 1e-6);
  assert.ok(f.at(3).ld > Math.log(900), "a long hop goes up and over");
});

test("every style plays through on the real director, chapter by chapter", async () => {
  const { Director } = await import("../hub/watch/director.js");
  for (const id of ["roadtrip", "disasters", "decade", "seasons"]) {
    const style = (await import(`../hub/watch/${id}.js`)).default, d = Object.create(Director.prototype), poses = [];
    const S = { lighting: {}, transport: {}, weather: {}, camera: {} };
    Object.assign(d, { S, dark: 0, snapped: false, hold: 0, month: 1, cap: { style: {} }, labels: { classList: { toggle() {} } }, lens: { id: "off", set(x) { this.id = x; }, update() {} },
      oz: { S, recolour() {}, snapSeason() {} }, fx: { sync() {}, flow() {}, pulse() {}, clear() {} }, weather: { preview() {} }, rig: { place(p) { poses.push({ ...p }); } } });
    assert.ok(style.chapters.length >= 5, id);
    for (const c of style.chapters) {
      c.start(d); c.update(d, 0, 0);
      for (let t = 0; t <= c.seconds; t += 0.1) c.update(d, 0.1, t);
      assert.ok(c.title && c.seconds > 30 && c.seconds < 130, `${id}: ${c.title}`);
    }
    for (const p of poses) { assert.ok(Object.values(p).every(Number.isFinite), id); const km = Math.exp(p.ld); assert.ok(km > 30 && km < 7500, `${id}: ${km} km`); }
    assert.ok(S.lighting.exposure > 0.9 && Number.isFinite(S.lighting.timeOfDay), id);
  }
});
