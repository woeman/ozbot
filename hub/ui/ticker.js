// The market strip: a row of tickers under the top bar that trade through the month, a day at a time.
// Values and paths come from game.markets(); this file only animates and draws them.
import { h, put, clear } from "./dom.js";

const SPARK = 63; // about three months of trading days
const MINUS = "−";
const fmt = (v, t) => (v < 0 ? MINUS : "") + Math.abs(v).toLocaleString("en-AU", { minimumFractionDigits: t.dp, maximumFractionDigits: t.dp }) + (t.unit || "");

export class MarketStrip {
  constructor(root) {
    this.root = root; this.cells = {}; this.timer = null; this.idle = null;
    this.calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  /** Start again from a game (new game or a load): no animation, values as they stand. */
  reset(game) {
    clearInterval(this.timer); clearInterval(this.idle);
    clear(this.root); this.cells = {};
    put(this.root, h("div", { class: "mk-tag", title: "Month-end values are the economy's own. The daily moves between them, and the share index, are illustrative." }, "Markets"));
    for (const t of game.markets()) {
      const val = h("span", { class: "mk-v", text: fmt(t.to, t) }), chg = h("span", { class: "mk-c" }), spark = h("canvas", { class: "mk-s", width: 96, height: 32, "aria-hidden": "true" });
      const cell = h("div", { class: "mk", title: t.title }, h("span", { class: "mk-k", text: t.label }), val, chg, spark);
      put(this.root, cell);
      this.cells[t.key] = { t, cell, val, chg, spark, hist: [t.from, t.to], shown: t.to, open: t.from };
      this._paint(this.cells[t.key], t.to, 0);
    }
    this._idle();
  }
  /** Play the month just simulated: walk each ticker along its daily path over `ms` milliseconds. */
  play(game, ms) {
    clearInterval(this.timer); clearInterval(this.idle);
    const list = game.markets(), n = list[0].path.length;
    for (const t of list) { const c = this.cells[t.key]; if (c) { c.open = t.from; c.t = t; } }
    const step = (i) => { for (const t of list) { const c = this.cells[t.key]; if (c) this._tick(c, t.path[i]); } };
    if (this.calm || ms < 150) { for (let i = 0; i < n; i++) step(i); this._idle(); return; }
    let i = 0;
    this.timer = setInterval(() => { step(i++); if (i >= n) { clearInterval(this.timer); this._idle(); } }, Math.max(16, (ms * 0.9) / n));
  }
  // between months the last price flickers a little, as a quiet market does, and settles back
  _idle() {
    clearInterval(this.idle);
    if (this.calm) return;
    this.idle = setInterval(() => {
      const keys = Object.keys(this.cells), c = this.cells[keys[Math.floor(Math.random() * keys.length)]];
      const end = c.hist[c.hist.length - 1], wob = (c.t.abs ? c.t.vol * 10 : c.t.vol * Math.abs(end)) * 0.25 * (Math.random() * 2 - 1);
      this._paint(c, c.shown === end ? end + wob : end, c.shown === end ? wob : end - c.shown, false);
    }, 700);
  }
  _tick(c, v) {
    const d = v - c.shown;
    c.hist.push(v); if (c.hist.length > SPARK) c.hist.shift();
    this._paint(c, v, d, true);
  }
  _paint(c, v, d, redraw = true) {
    c.shown = v;
    c.val.textContent = fmt(v, c.t);
    const mo = c.t.abs ? v - c.open : (v / c.open - 1) * 100;
    const flat = Math.abs(mo) < (c.t.abs ? 0.005 : 0.05);
    c.chg.textContent = flat ? "–" : (mo > 0 ? "▲" : "▼") + Math.abs(mo).toFixed(c.t.abs ? 2 : 1) + (c.t.abs ? "" : "%");
    c.chg.className = "mk-c " + (flat ? "" : mo > 0 ? "up" : "down");
    if (d && !this.calm) {
      c.cell.classList.remove("flash-up", "flash-down"); void c.cell.offsetWidth; // restart the flash
      c.cell.classList.add(d > 0 ? "flash-up" : "flash-down");
    }
    if (redraw) this._spark(c);
  }
  _spark(c) {
    const g = c.spark.getContext("2d"), W = c.spark.width, H = c.spark.height, a = c.hist;
    g.clearRect(0, 0, W, H);
    if (a.length < 2) return;
    let lo = Math.min(...a), hi = Math.max(...a); if (hi - lo < 1e-9) { hi += 1; lo -= 1; }
    const X = (i) => 2 + (i / (a.length - 1)) * (W - 6), Y = (v) => 3 + (1 - (v - lo) / (hi - lo)) * (H - 6);
    const css = getComputedStyle(document.documentElement);
    g.strokeStyle = (a[a.length - 1] >= a[0] ? css.getPropertyValue("--good") : css.getPropertyValue("--bad")).trim() || "#fff";
    g.lineWidth = 2; g.lineJoin = "round"; g.beginPath();
    a.forEach((v, i) => (i ? g.lineTo(X(i), Y(v)) : g.moveTo(X(i), Y(v)))); g.stroke();
    g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(X(a.length - 1), Y(a[a.length - 1]), 2.5, 0, Math.PI * 2); g.fill();
  }
}
