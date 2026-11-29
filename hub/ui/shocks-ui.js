// The screen side of milestone 5: response cards, the events rail, the shock console, Observe mode's
// explainer and scrolling ticker, and the wiring from the news to the map effects (hub/fx/).
// hub/ui/ui.js owns the page; this module is handed a few of its functions and returns pieces for it to place.
import { h, put, clear, dateLabel, pct } from "./dom.js";
import { DIFFICULTY, PROGRAMS, SITES } from "../game.js";
import { SITE_VIEW } from "../pre.js";
import { toXZ } from "../../map/src/geo.js";

const COLOUR = { money: "#f0cf6e", cut: "#86d6e6", rise: "#f0a48f", bad: "#ea6a52", good: "#a6dba0", trade: "#d9b56a" };
const CAPITALS = [[151.21, -33.87], [144.96, -37.81], [153.02, -27.47], [115.86, -31.95], [138.6, -34.93], [147.33, -42.88], [130.84, -12.46], [149.13, -35.31]].map(([lon, lat]) => ({ lon, lat }));
const SITE_POINTS = Object.values(SITE_VIEW).map((v) => ({ lon: v.lon, lat: v.lat }));
const CAT_LABEL = { seasonal: "Seasons and weather", rare: "Rare and severe", bio: "Biological", economic: "Economic", good: "Good news", world: "World events" };
const TIER_LABEL = { minor: "Minor", major: "Major", severe: "Severe" };
const READ_MS = 5200;                       // how long Observe mode holds a story on screen

// How much a news item deserves the explainer card (0 = never featured).
function weight(n) {
  if (n.kind === "shock") return n.tier === "severe" ? 100 : n.tier === "major" ? (n.tone === "good" ? 70 : 85) : 22;
  if (n.kind === "warning") return 80;
  if (n.kind === "economy") return 75;
  if (n.kind === "treasury") return n.response ? 66 : n.major ? 60 : 20;
  if (n.kind === "rba") return n.response ? 68 : n.major ? 64 : 0;
  if (n.kind === "climate") return n.major ? 58 : 30;
  if (n.kind === "effect") return 55;
  if (n.kind === "explain") return 50;
  if (n.kind === "subgame") return 26;
  if (n.kind === "calendar") return 18;
  return 0;
}

export function createShockUi({ st, game, oz, toast, renderAll, setPlaying, openSide, fx }) {
  const $ = (id) => document.getElementById(id);
  const root = { explain: $("explain"), decision: $("decision"), flowTags: null };
  const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ex = { queue: [], i: 0, timer: null, hidden: false, home: null };
  Object.assign(st, { observe: false, follow: true, console: false, deciding: false });

  // ------------------------------------------------------------------ map effects
  const point = (p) => (p === "capitals" ? CAPITALS : p === "sites" ? SITE_POINTS : Array.isArray(p) ? p : [p]);
  function flow(f, colour, ms) {
    if (!fx || !f) return;
    try { fx.flow({ from: f.from, to: point(f.to), colour: colour || COLOUR[f.kind === "rate" ? "cut" : f.kind === "money" ? "money" : f.kind === "trade" ? "trade" : "bad"], kind: f.kind || "money", label: f.label || "", ms: ms || 5200 }); } catch (e) { console.warn("fx.flow", e); }
  }
  function syncMap() { if (fx) { try { fx.sync(game().visuals()); } catch (e) { console.warn("fx.sync", e); } } }
  function mapNews(news) {
    if (!fx) return;
    const recs = Object.fromEntries(game().shocks.active.map((r) => [r.key, r]));
    let flows = 0;
    for (const n of news) {
      if (flows >= 4) break;
      if (n.flow) { flow(n.flow, n.kind === "rba" ? (n.response && /cut/.test(n.response) ? COLOUR.cut : COLOUR.rise) : null); flows++; }
      else if (n.kind === "rba" && typeof n.from === "number" && Math.abs(n.to - n.from) > 0.001) { flow({ from: { lon: 151.21, lat: -33.87 }, to: "capitals", kind: "rate", label: `Cash rate ${n.to.toFixed(2)}%` }, n.to < n.from ? COLOUR.cut : COLOUR.rise); flows++; }
      else if (n.kind === "treasury" && n.major && !n.response) { flow({ from: { lon: 149.13, lat: -35.31 }, to: "capitals", kind: "money", label: /Budget/.test(n.headline) ? "Budget" : "Treasury" }); flows++; }
      else if (n.kind === "shock" && n.key && recs[n.key]) {
        const r = recs[n.key];
        if (r.flowFrom && r.lon != null) { flow({ from: r.flowFrom, to: r.sites.length ? r.sites.map((id) => SITE_VIEW[id]).filter(Boolean) : [{ lon: r.lon, lat: r.lat }], kind: r.tone === "good" ? "trade" : "shock", label: r.title }, r.tone === "good" ? COLOUR.good : COLOUR.bad); flows++; }
        else if (r.lon != null && n.tier !== "minor") { try { fx.pulse({ lon: r.lon, lat: r.lat, colour: r.tone === "good" ? COLOUR.good : COLOUR.bad, radiusKm: r.radiusKm * 1.4 }); } catch (e) { /* cosmetic */ } }
      }
    }
  }
  function lookAt(lon, lat, dist = 900) {
    if (lon == null) return;
    if (!ex.home) ex.home = { x: oz.camera.goal.x, z: oz.camera.goal.z, dist: oz.camera.goalDist };
    const [x, z] = toXZ(lon, lat); oz.camera.flyTo(x, z, dist);
  }
  function lookHome() { const [x, z] = toXZ(134.2, -27.6); oz.camera.flyTo(x, z, 4200); ex.home = null; }

  // ------------------------------------------------------------------ the explainer card
  function feature(news) {
    const picks = news.map((n) => ({ n, w: weight(n) })).filter((x) => x.w >= (st.observe ? 18 : 55)).sort((a, b) => b.w - a.w).slice(0, st.observe ? 3 : 2).map((x) => x.n);
    if (!picks.length) { if (st.observe && ex.queue.length && !st.playing) return; if (st.observe) { ex.queue = []; renderExplain(); } return; }
    ex.queue = picks; ex.i = 0; ex.hidden = false;
    showItem();
  }
  function showItem() {
    clearTimeout(ex.timer);
    renderExplain();
    const n = ex.queue[ex.i]; if (!n) return;
    if (st.observe && st.follow && st.playing) { if (n.lon != null) lookAt(n.lon, n.lat, n.tier === "severe" ? 1500 : 1100); else if (ex.home) lookHome(); }
    if (st.playing && ex.i < ex.queue.length - 1) ex.timer = setTimeout(() => { ex.i++; showItem(); }, st.observe ? READ_MS : 2600);
  }
  /** Observe mode waits for the stories to be read before the next month. */
  function readingMs() { return st.observe && ex.queue.length ? ex.queue.length * READ_MS + 400 : 0; }
  function chainRow(chain) {
    if (!chain || !chain.length) return null;
    const kids = [];
    chain.forEach((c, i) => { if (i) kids.push(h("span", { class: "arrow", "aria-hidden": "true" }, "→")); kids.push(h("span", { class: "step", style: calm ? "" : `animation-delay:${i * 0.35}s` }, c)); });
    return h("div", { class: "chain", role: "list", "aria-label": "Cause and effect" }, kids);
  }
  function renderExplain() {
    const n = ex.queue[ex.i];
    root.explain.hidden = !n || ex.hidden || st.deciding;
    if (root.explain.hidden) return;
    const more = ex.queue.length > 1;
    put(clear(root.explain),
      h("div", { class: "ex-top" },
        h("span", { class: "ex-icon", "aria-hidden": "true" }, n.icon || "📰"),
        h("span", { class: "ex-src", text: `${n.source} · ${dateLabel(n.date)}` + (n.after ? ` · after ${n.after}` : "") }),
        more ? h("span", { class: "ex-n", text: `${ex.i + 1} of ${ex.queue.length}` }) : null,
        more ? h("button", { class: "x", title: "Previous", onclick: () => { ex.i = (ex.i + ex.queue.length - 1) % ex.queue.length; showItem(); } }, "‹") : null,
        more ? h("button", { class: "x", title: "Next", onclick: () => { ex.i = (ex.i + 1) % ex.queue.length; showItem(); } }, "›") : null,
        n.lon != null ? h("button", { class: "ex-map", title: "Show on the map", onclick: () => lookAt(n.lon, n.lat, 800) }, "Show on map") : null,
        h("button", { class: "x", "aria-label": "Close", onclick: () => { ex.hidden = true; renderExplain(); } }, "×")),
      h("div", { class: "ex-hl " + (n.tone || ""), text: n.headline }),
      n.why ? h("div", { class: "ex-why" }, h("b", null, "Why: "), n.why) : null,
      chainRow(n.chain));
  }

  // ------------------------------------------------------------------ response cards
  /** If a seat the player holds has a card to play, show it. Returns true when one is showing. */
  function ask() {
    const g = game().gate();
    if (!g || !g.shock) { st.deciding = false; root.decision.hidden = true; renderExplain(); return false; }
    const d = game().decisions(g.seat).find((x) => x.key === g.shock), r = d.rec, sn = game().snap;
    st.deciding = true;
    const seatName = g.seat === "treasurer" ? "Treasurer" : "Governor";
    const facts = g.seat === "treasurer"
      ? `Budget ${sn.budget.budgetGDP < 0 ? "deficit" : "surplus"} ${pct(Math.abs(sn.budget.budgetGDP))} of GDP · debt ${pct(sn.budget.debtGDP, 0)} of GDP`
      : `Cash rate ${pct(sn.national.cash, 2)} · inflation ${pct(sn.national.cpi)} · unemployment ${pct(sn.national.unemployment)}`;
    put(clear(root.decision), h("div", { class: "card", role: "dialog", "aria-label": `${r.title}: your response as ${seatName}` },
      h("div", { class: "dc-head" },
        h("span", { class: "dc-icon", "aria-hidden": "true" }, r.icon),
        h("div", null, h("h2", { text: `${r.title}: ${r.place}` }), h("div", { class: "dim small", text: `${TIER_LABEL[r.tier]} event · your response as ${seatName} · ${facts}` })),
        h("button", { class: "dc-look", title: "Hide this card and look at the map. Press Decide to bring it back.", onclick: () => { st.deciding = false; root.decision.hidden = true; lookAt(r.lon, r.lat, 700); } }, "Look at the map")),
      h("p", { class: "dc-why", text: d.why }),
      chainRow(d.chain),
      h("div", { class: "dc-cards" }, d.cards.map((c) => h("button", { class: "dc-card" + (c.id === d.advice ? " advised" : ""), onclick: () => choose(d, g.seat, c) },
        h("span", { class: "t", text: c.label }),
        c.id === d.advice ? h("span", { class: "tag", text: g.seat === "treasurer" ? "Treasury advice" : "Staff advice" }) : null,
        h("span", { class: "s", text: c.blurb }),
        h("span", { class: "cost", text: c.costBn > 0.05 ? `About $${c.costBn < 10 ? c.costBn.toFixed(1) : Math.round(c.costBn)}bn a year for ${c.months} months` : c.costBn < -0.05 ? `Raises about $${Math.abs(c.costBn).toFixed(1)}bn` : c.cash ? `Cash rate to ${pct(Math.max(0.1, sn.national.cash + c.cash), 2)} today` : "No cost to the Budget" }),
        h("span", { class: "trade", text: c.tradeoff }))))));
    root.decision.hidden = false; root.explain.hidden = true;
    lookAt(r.lon, r.lat, 1100);
    root.decision.querySelector(".dc-card.advised, .dc-card")?.focus();
    return true;
  }
  function choose(d, seat, c) {
    const resume = st.resumeAfterDecision;
    game().respond(d.key, seat, c.id);
    const latest = game().news(game().month + 1).filter((n) => n.key === d.key && n.response);
    mapNews(latest);
    toast(c.id === "none" || c.id === "hold" ? `${c.label}.` : `${c.label}: decided.`);
    st.deciding = false; root.decision.hidden = true;
    if (!ask()) { renderAll(); if (resume) { st.resumeAfterDecision = false; setPlaying(true); } }
    else renderAll();
  }

  // ------------------------------------------------------------------ the events rail (under the seats)
  function rail() {
    if (!game()) return null;
    const ev = game().events(), big = ev.filter((e) => (e.tier !== "minor" || e.tone === "good") && e.stage !== "recovery").slice(0, 6), small = ev.filter((e) => e.tier === "minor" && e.tone !== "good" && e.stage === "active").length;
    const o = game().outlook(), bits = [];
    if (o.enso) bits.push(o.ensoLabel);
    if (o.fire === "high" || o.fire === "extreme") bits.push(`fire danger ${o.fire}`);
    for (const d of o.droughts.slice(0, 2)) bits.push(d.stage === "watch" ? "drought watch" : d.stage);
    if (!big.length && !small && !bits.length) return null;
    return h("div", { class: "rail" },
      bits.length ? h("div", { class: "rail-out", title: "The Bureau's outlook. El Niño means drier and hotter in the east; La Niña wetter." }, "☁ " + [...new Set(bits)].join(" · ")) : null,
      big.map((e) => h("button", { class: "rail-ev " + e.tone + (st.side?.type === "event" && st.side.key === e.key ? " sel" : ""), title: "Show on the map and explain", onclick: () => { lookAt(e.lon, e.lat, 800); openSide({ type: "event", key: e.key }); } },
        h("span", { class: "i", "aria-hidden": "true" }, e.icon), h("span", { class: "t", text: e.title }), h("span", { class: "p", text: e.state === "national" ? "National" : e.place }),
        h("span", { class: "m", text: e.stage === "warning" ? "starting" : e.monthsLeft > 0 ? `${e.monthsLeft} mo` : "easing" }))),
      small ? h("div", { class: "rail-more dim small", text: `and ${small} smaller ${small === 1 ? "event" : "events"} around the country` }) : null);
  }
  /** The side panel for one event: what it is, why it matters, what has been done, what followed. */
  function eventPanel(key, head) {
    const e = game().events().find((x) => x.key === key), items = game().news(0).filter((n) => n.key === key);
    if (!e) return [head("Event"), h("p", { class: "dim", text: "That event is over." }), items.length ? h("ul", { class: "log" }, items.reverse().map(logItem)) : null];
    const first = items.find((n) => n.kind === "shock") || items[0] || {};
    const resp = Object.entries(e.resp || {});
    return [
      head(`${e.icon} ${e.title}`),
      h("p", { class: "dim", text: `${e.state === "national" ? "National" : e.place}. ${TIER_LABEL[e.tier]} event, ${e.stage === "active" ? `${e.monthsLeft} more ${e.monthsLeft === 1 ? "month" : "months"} expected` : e.stage === "warning" ? "about to begin" : "now easing"}.` }),
      first.why ? [h("h3", { text: "Why it matters" }), h("p", { text: first.why })] : null,
      first.chain ? [h("h3", { text: "Cause and effect" }), chainRow(first.chain)] : null,
      e.sites.length ? [h("h3", { text: "Businesses in its path" }), h("p", { text: e.sites.map((id) => SITES[id].title).join(", ") + "." })] : null,
      resp.length ? [h("h3", { text: "The response" }), h("ul", { class: "log" }, items.filter((n) => n.response).map(logItem))] : null,
      h("h3", { text: "As it happened" }), h("ul", { class: "log" }, items.filter((n) => !n.response).reverse().map(logItem)),
    ];
  }
  const logItem = (x) => h("li", null, h("div", { class: "when", text: `${dateLabel(x.date)} · ${x.source}` }), h("div", { class: "hl", text: (x.icon ? x.icon + " " : "") + x.headline }), x.why ? h("div", { class: "why", text: x.why }) : null);

  // ------------------------------------------------------------------ the shock console
  function consolePanel() {
    $("events")?.remove();
    if (!st.console) return;
    const g = game(), list = g.shocks.consoleList(), cats = ["seasonal", "rare", "bio", "economic", "good", "world"];
    const fire = (it, tier) => { const rec = g.triggerEvent(it.id, tier); st.console = false; consolePanel(); syncMap(); toast(`${rec.title} begins next month${rec.state !== "national" && rec.place ? " in " + rec.place : ""}.`); if (!ask()) renderAll(); };
    put(document.body, h("div", { id: "events", class: "hub" },
      h("div", { class: "head" }, h("h2", { text: "Events" }), h("button", { class: "x", "aria-label": "Close", onclick: () => { st.console = false; consolePanel(); } }, "×")),
      h("div", { class: "row" }, h("span", { class: "small", text: "Random events" }),
        h("div", { class: "seg" }, h("button", { class: g.shocks.on ? "on" : "", onclick: () => { g.shocks.on = true; consolePanel(); } }, "On"), h("button", { class: g.shocks.on ? "" : "on", onclick: () => { g.shocks.on = false; consolePanel(); } }, "Off"))),
      h("div", { class: "row" }, h("span", { class: "small", text: "How rough" }),
        h("div", { class: "seg" }, Object.entries(DIFFICULTY).map(([k, v]) => h("button", { class: g.shocks.difficulty === k ? "on" : "", title: v.note, onclick: () => { g.shocks.difficulty = k; consolePanel(); } }, v.label)))),
      h("p", { class: "dim small", text: "Or set one off yourself. It starts next month. Good for testing an idea, or a class demonstration." }),
      h("div", { class: "ev-list" }, cats.map((c) => [h("h3", { text: CAT_LABEL[c] }), list.filter((it) => it.cat === c).map((it) => h("div", { class: "ev-row" },
        h("button", { class: "ev-go", onclick: () => fire(it, it.tiers.includes("major") ? "major" : it.tiers[0]) }, h("span", { "aria-hidden": "true" }, it.icon + " "), it.title),
        it.tiers.length > 1 ? it.tiers.map((t) => h("button", { class: "ev-tier", title: `${TIER_LABEL[t]} ${it.title.toLowerCase()}`, onclick: () => fire(it, t) }, TIER_LABEL[t][0] + TIER_LABEL[t].slice(1, 3))) : null))]))));
  }

  // ------------------------------------------------------------------ pieces for the drawers and the site panel
  function programmes() {
    const g = game(), on = new Set(g.shocks.programs);
    return [h("h3", { text: "Insurance against disasters" }),
      h("p", { class: "dim small", text: "Standing programmes. Each costs a little every year and makes one kind of disaster rarer or milder." }),
      Object.entries(PROGRAMS).map(([id, P]) => h("label", { class: "prog" },
        h("input", { type: "checkbox", checked: on.has(id), onchange: (e) => { g.setProgram(id, e.target.checked); toast(e.target.checked ? `${P.label}: funded.` : `${P.label}: funding ended.`); mapNews(g.news(g.month + 1).slice(-1)); renderAll(); } }),
        h("span", null, h("b", null, P.label), h("span", { class: "dim small" }, ` ${P.cost ? `About $${(P.cost * 2900).toFixed(1)}bn a year.` : "No cost to the Budget."} ${P.effect}`))))];
  }
  function managerBlock(id) {
    const mg = game().manager(id); if (!mg) return null;
    return [h("h3", { text: "The manager's report" }),
      h("div", { class: "kv" },
        h("span", { text: "Trading" }), h("span", { class: "v", text: mg.status }),
        h("span", { text: "Output against a normal month" }), h("span", { class: "v", text: (mg.activity >= 0 ? "+" : "−") + Math.abs(Math.round(mg.activity * 100)) + "%" }),
        h("span", { text: "Financial health" }), h("span", { class: "v", text: `${Math.round(mg.health)} out of 100` })),
      mg.why.length ? h("p", { class: "dim small", text: "Affected by: " + mg.why.join(", ") + "." }) : null,
      h("p", { class: "dim small", text: "A stand-in manager runs this business until its own game is connected." })];
  }

  // ------------------------------------------------------------------ ticker
  /** The bottom bar's news line: in Observe mode a scrolling tape of the last dozen items. */
  function tickerContent(last) {
    if (!st.observe) return null;
    const items = game().news(0).filter((n) => weight(n) >= 18).slice(-12).reverse();
    if (!items.length) return null;
    const line = () => items.map((n) => h("span", { class: "tk" }, h("span", { class: "src", text: n.source }), (n.icon ? n.icon + " " : "") + n.headline));
    void last;
    return h("span", { class: "tape" + (calm ? " calm" : ""), style: `animation-duration:${Math.max(40, items.length * 9)}s` }, line(), calm ? null : line());
  }

  // ------------------------------------------------------------------ lifecycle
  function afterMonth(r) {
    syncMap();
    mapNews(r.news);
    feature(r.news);
  }
  function reset() { clearTimeout(ex.timer); ex.queue = []; ex.i = 0; ex.home = null; st.deciding = false; st.console = false; root.decision.hidden = true; root.explain.hidden = true; if (fx) { try { fx.clear(); } catch (e) { /* nothing drawn yet */ } } syncMap(); consolePanel(); }
  function setObserve(on) {
    st.observe = !!on; document.body.classList.toggle("observe", st.observe);
    if (on) { const g = game(); g.setSeat("rba", "auto"); g.setSeat("treasurer", "auto"); if (g.farm.mode === "player") g.farmClose(); feature(g.lastNews.length ? g.lastNews : g.news(0).slice(-6)); }
    else { clearTimeout(ex.timer); }
  }
  function onPause() { clearTimeout(ex.timer); }
  function escape() { if (st.console) { st.console = false; consolePanel(); return true; } if (!root.explain.hidden) { ex.hidden = true; renderExplain(); return true; } return false; }

  return { afterMonth, reset, ask, rail, eventPanel, consolePanel, programmes, managerBlock, tickerContent, readingMs, setObserve, onPause, escape, syncMap, renderExplain, lookAt, lookHome, ex };
}
