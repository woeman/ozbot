// The shared radio (hub/theme/oz-ui.js) with a stand-in for the browser's Audio: the weather bed belongs to the radio
// (off means silent), and duck() eases the volume instead of stepping it.
import test from "node:test";
import assert from "node:assert/strict";

class FakeAudio {
  constructor() { this.paused = true; this.volume = 1; this.src = ""; this.muted = false; this.loop = false; }
  addEventListener() {}
  play() { this.paused = false; return Promise.resolve(); }
  pause() { this.paused = true; }
}
globalThis.Audio = FakeAudio;
globalThis.addEventListener = () => {}; globalThis.removeEventListener = () => {};
globalThis.document = { baseURI: "http://localhost/" };
const store = {}; globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); } };
const { OzUI } = await import("../hub/theme/oz-ui.js");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const mk = () => {
  const r = new OzUI.Radio();
  r.configure({ stations: [{ id: "a", name: "A", tracks: [{ title: "t", src: "a.mp3" }] }] });
  r.setAmbienceSources({ rain: "rain.mp3", storm: "storm.mp3" });
  r.wake();
  return r;
};

test("the weather bed stops when the radio is switched off and comes back when it is switched on", () => {
  const r = mk();
  r.ambience("rain", 0.8);
  assert.equal(r.amb.el.paused, false, "rain plays under the music");
  r.toggle(false);
  assert.equal(r.el.paused, true); assert.equal(r.amb.el.paused, true, "radio off: no rain either");
  r.ambience("storm", 1);
  assert.equal(r.amb.el.paused, true, "still off while the weather changes");
  r.toggle(true);
  assert.equal(r.amb.el.paused, false, "radio on again: the bed returns");
  assert.match(r.amb.el.src, /storm\.mp3$/);
  r.ambience(null);
  assert.equal(r.amb.el.paused, true);
});

test("duck() eases the music down over about 400 ms and back up, with no step", async () => {
  const r = mk();
  r.setVolume(0.8);
  assert.equal(r.el.volume, 0.8);
  r.duck(true);
  assert.equal(r.el.volume, 0.8, "no jump on the call itself");
  await sleep(180);
  assert.ok(r.el.volume < 0.78 && r.el.volume > 0.22, "part of the way down: " + r.el.volume);
  await sleep(330);
  assert.ok(Math.abs(r.el.volume - 0.2) < 1e-6, "settled at a quarter: " + r.el.volume);
  r.duck(false);
  await sleep(120); const mid = r.el.volume;
  assert.ok(mid > 0.2 && mid < 0.8, "easing back: " + mid);
  r.duck(true, 0);                                   // ms = 0 keeps the old step for anyone who wants it
  assert.ok(Math.abs(r.el.volume - 0.2) < 1e-6);
  r.duck(false); r.setVolume(0.5);                   // moving the slider wins over a fade in progress
  assert.equal(r.el.volume, 0.5);
  await sleep(60); assert.equal(r.el.volume, 0.5);
});
