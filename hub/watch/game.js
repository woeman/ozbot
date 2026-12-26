// The game being played. A real HubGame (the same economy, shocks and rules a player has), with both seats held by the
// watch: a cautious Governor and Treasurer who follow staff advice. It lives in memory and is never saved.
import { HubGame } from "../game.js";

export const CANBERRA = { lon: 149.13, lat: -35.31 }, MARTIN_PLACE = { lon: 151.21, lat: -33.87 };
const CAPITALS = [[151.21, -33.87], [144.96, -37.81], [153.02, -27.47], [115.86, -31.95], [138.6, -34.93], [147.33, -42.88], [130.84, -12.46], [149.13, -35.31]].map(([lon, lat]) => ({ lon, lat }));
const SITE_AT = { kurrajong: { lon: 151.26, lat: -27.18 }, station: { lon: 135.9, lat: -18.9 }, mountainside: { lon: 148.62, lat: -36.42 }, restaurants: { lon: 143.98, lat: -38.54 }, mine: { lon: 117.79, lat: -22.69 }, vineyard: { lon: 140.75, lat: -34.17 } };   // as hub/pre.js
const COLOUR = { money: "#ffd76a", cut: "#7fe3f7", rise: "#ff9d86", bad: "#ff6248", good: "#a8ee9c", trade: "#f0c46a" };
const where = (p) => (p === "capitals" ? CAPITALS : p === "sites" ? Object.values(SITE_AT) : Array.isArray(p) ? p : [p]);

export class Play {
  constructor(d, opts = {}) {
    this.d = d;
    this.g = new HubGame({ mode: "sandbox", seats: { rba: "player", treasurer: "player" }, ...opts });
    d.game = this.g; d.weather.preview(null); this.board();
  }
  get month() { return +this.g.snap.date.slice(5); }
  get year() { return +this.g.snap.date.slice(0, 4); }
  /** Put the month on the map: season, weather, ground colours and events. */
  board() {
    const { d, g } = this;
    d.setMonth(this.month);
    if (d.lens.id !== "off") d.lens.update(g.snap); else d.oz.recolour();
    d.fx.sync(g.visuals());
  }
  /** Answer whatever the two seats owe, the careful way: Treasury and Bank staff advice, and steady Budgets. */
  decide() {
    const g = this.g, made = [];
    for (let i = 0, gate; (gate = g.gate()) && i < 12; i++) {
      if (gate.shock) { const c = g.decisions(gate.seat).find((x) => x.key === gate.shock); g.respond(gate.shock, gate.seat, c.advice); made.push({ seat: gate.seat, title: gate.title }); }
      else if (gate.seat === "rba") g.decideRate(g.rbaAdvice().rate);
      else this.budget();
    }
    return made;
  }
  /** Lean gently against the economy: a little help in a slump, a little restraint in a boom, otherwise leave it alone. */
  budget() {
    const g = this.g, n = g.snap.national, gap = n.unemployment - 4.8 - (n.cpi - 2.5) * 0.35;
    const lean = Math.max(-0.006, Math.min(0.01, gap * 0.005));
    if (Math.abs(lean) < 0.0015) { g.passBudget(); return; }
    g.decideFiscal({ purchasesAdj: lean, transfersAdj: lean * 0.5 }, "budget");
    if (g.gate() && !g.gate().shock) g.passBudget();
  }
  /** One month. Returns its news, with the arrows sent across the map at once unless `send` is false. */
  step(send = true) {
    this.decide();
    const r = this.g.step(); if (r.blocked) { this.decide(); return []; }
    this.board(); if (send) this.arrows(r.news);
    return r.news;
  }
  /** Run on to a month (YYYY-MM) with nobody watching. */
  skipTo(date) { while (this.g.snap.date < date) { this.decide(); if (this.g.step().blocked) this.decide(); } this.board(); }
  flow(f, colour, ms = 6500) { this.d.fx.flow({ from: f.from, to: where(f.to), colour: colour || COLOUR[f.kind === "rate" ? "cut" : f.kind || "money"] || COLOUR.bad, kind: f.kind || "money", label: "", ms }); }
  arrows(news) {
    const recs = Object.fromEntries(this.g.shocks.active.map((r) => [r.key, r])); let n = 0;
    for (const x of news) {
      if (n >= 3) break;
      if (x.flow) { this.flow(x.flow, x.kind === "rba" ? COLOUR.cut : null); n++; }
      else if (rateMoved(x)) { this.flow({ from: MARTIN_PLACE, to: "capitals", kind: "rate" }, x.to < x.from ? COLOUR.cut : COLOUR.rise); n++; }
      else if (x.kind === "treasury" && x.major) { this.flow({ from: CANBERRA, to: "capitals", kind: "money" }); n++; }
      else if (x.kind === "shock" && recs[x.key]) {
        const r = recs[x.key], good = r.tone === "good";
        if (r.flowFrom && r.lon != null) { this.flow({ from: r.flowFrom, to: r.sites.length ? r.sites.map((id) => SITE_AT[id]) : [r], kind: good ? "trade" : "shock" }, good ? COLOUR.good : COLOUR.bad); n++; }
        else if (r.lon != null && x.tier !== "minor") this.d.fx.pulse({ lon: r.lon, lat: r.lat, colour: good ? COLOUR.good : COLOUR.bad, radiusKm: r.radiusKm * 1.4 });
      }
    }
  }
}
export const rateMoved = (n) => n.kind === "rba" && typeof n.from === "number" && Math.abs(n.to - n.from) > 0.001;
