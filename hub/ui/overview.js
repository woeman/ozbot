// "State of the Nation": one screen with everything at a glance. The national scorecard with traffic lights and
// sparklines, the goal, both seats, every business, the shocks under way, the headlines and the season.
// Built only when it is opened and again when a month passes while it is open; the map stops drawing under it.
import { h, put, clear, dateLabel, srcLabel, outputWords } from "./dom.js";
import { scorecard, seatGoals } from "../goal.js";
import { bigEvents, eventClock, eventPlace } from "./shocks-ui.js";
import { SITES, RBA_STANCES, TREASURER_STYLES } from "../game.js";
import { SITE_VIEW } from "../pre.js";
import { money } from "../farm/screen.js";
import { OzUI } from "../theme/oz-ui.js";

const SPARK_MONTHS = 36;
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const meter = (value, status) => h("div", { class: "oz-meter", "data-status": status || "ok" }, h("i", { style: `width:${Math.round(Math.max(0, Math.min(1, value)) * 100)}%` }));
const lamp = (status) => h("i", { class: "lamp " + status, "aria-hidden": "true" });

/**
 * hooks: game() the HubGame, oz the map, observing() bool,
 * go: { site(id), play(id), event(e), drawer(seat), chart(key), news() } each called after the overview has closed.
 */
export function createOverview(root, { game, oz, observing, go, frameOpen }) {
  let open = false, raf = 0;

  // ---------------------------------------------------------------- the pieces
  function goalCard(g) {
    const s = g.goal();
    return h("section", { class: "ov-card ov-goal" },
      h("h3", { text: s.mode === "campaign" ? "The campaign" : s.mode === "scenario" ? "The scenario" : "The sandbox" }),
      h("div", { class: "gt", text: s.term ? s.term.title : s.title }),
      meter(s.value, s.status),
      h("div", { class: "gl" }, h("span", { text: s.label }), (s.mode === "campaign" || s.mode === "scenario") && !s.over ? h("span", { text: `${s.total - s.monthsLeft} of ${s.total} months played` }) : s.best ? h("span", { text: `Longest run ${s.best}` }) : null),
      h("p", { class: "gn", text: s.note }),
      h("div", { class: "ov-targets" }, s.targets.map((t) => h("div", { class: "ov-target" },
        h("div", { class: "k" }, lamp(t.ok ? "ok" : "warn"), t.label), h("div", { class: "v", text: t.value.replace(" of GDP", "") }), h("div", { class: "t", text: `${cap(t.word)}. Target ${t.target}.` })))));
  }
  /** The polls in one card: the vote, the seats, the next election and the unhappiest voters (hub/politics.js). */
  function politicsCard(g) {
    if (!g.poll) return null;
    const v = g.poll(), low = [...v.groups].sort((a, b) => a.mood - b.mood)[0], high = [...v.groups].sort((a, b) => b.mood - a.mood)[0];
    const words = { landslide: "a landslide", majority: "a majority", minority: "a hung parliament", out: "defeat" }[v.verdict];
    return h("section", { class: "ov-card ov-politics" },
      h("div", { class: "pv" }, h("h3", { text: "Politics" }), h("div", { class: "gt", text: `${v.gov.short} ${v.tpp.toFixed(1)} · ${v.opp.short} ${v.oppTpp.toFixed(1)}` })),
      h("div", { class: "pm" }, meter(Math.max(0, Math.min(1, (v.tpp - 44) / 12)), v.verdict === "out" ? "bad" : v.verdict === "minority" ? "warn" : "ok"),
        h("div", { class: "gl" }, h("span", { text: `About ${v.seats.gov} of 150 seats today: ${words}` }), v.next ? h("span", { text: v.monthsToElection === 0 ? "Election this month" : `Election in ${v.monthsToElection} ${v.monthsToElection === 1 ? "month" : "months"}` }) : null)),
      h("p", { class: "gn", text: [low.gripe && low.mood < 50 ? `Unhappiest: ${low.label.toLowerCase()} (${low.gripe}).` : "", high.cheer && high.mood > 52 ? `Happiest: ${high.label.toLowerCase()} (${high.cheer}).` : ""].filter(Boolean).join(" ") || "No group of voters feels strongly either way." }),
      h("button", { id: "ovPolitics", onclick: () => close(() => go.politics && go.politics()) }, "Voters and elections"));
  }
  function seatsCard(g) {
    const s = g.snap, sg = seatGoals(g.history, s, g.goalInfo), gate = g.gate();
    const one = (id, x, mode, auto) => h("div", { class: "ov-seat" },
      h("div", { class: "w" }, lamp(x.ok ? "ok" : "warn"), x.who, h("span", { class: "m" + (mode === "player" ? " you" : ""), text: mode === "player" ? `You are ${x.seat}` : `Autopilot · ${auto}` })),
      h("button", { class: gate && gate.seat === id ? "primary" : "", onclick: () => close(() => go.drawer(id)) }, gate && gate.seat === id ? "Decide" : "Open"),
      h("div", { class: "g", text: x.goal + "." }),
      h("div", { class: "n", text: `${x.now}. ${x.record}.` }),
      meter(x.value, x.ok ? "ok" : "warn"));
    return h("section", { class: "ov-card ov-seats" }, h("h3", { text: "The two seats" }),
      one("rba", sg.rba, s.seats.rba, RBA_STANCES[s.seats.rbaStance].label),
      one("treasurer", sg.treasurer, s.seats.treasurer, TREASURER_STYLES[s.seats.treasurerStyle].label));
  }
  /** The season and the weather. Another module may provide window.ozWeatherSummary() -> { season, headline, regions: [...] }. */
  function weatherCard(g) {
    const s = g.snap, month = +s.date.slice(5), sea = OzUI.season(month);
    let w = null;
    try { w = typeof window.ozWeatherSummary === "function" ? window.ozWeatherSummary() : null; } catch (e) { w = null; }
    let name = sea.name, icon = sea.icon, headline, rows = [];
    if (w && typeof w === "object") {
      if (typeof w.season === "string") name = cap(w.season); else if (w.season && w.season.name) { name = w.season.name; icon = w.season.icon || icon; }
      headline = w.headline || "";
      for (const r of (Array.isArray(w.regions) ? w.regions : []).slice(0, 6)) {   // six rows and the hint keep this card no taller than its neighbours
        if (typeof r === "string") rows.push([r, ""]);
        else if (r) rows.push([`${r.icon ? r.icon + " " : ""}${r.name || r.region || r.state || r.label || ""}`, (r.name ? r.label : "") || r.text || r.summary || r.headline || r.condition || r.weather || "", r]);
      }
    } else {
      const o = g.outlook(), bits = [];
      bits.push(o.enso ? `${cap(o.ensoLabel)} is under way` : "No El Niño or La Niña");
      if (o.fire === "high" || o.fire === "extreme") bits.push(`fire danger is ${o.fire}`);
      headline = bits.join("; ") + ".";
      for (const d of o.droughts.slice(0, 2)) rows.push([`🏜 ${d.place || d.state || "Drought"}`, cap(d.stage === "watch" ? "drought watch" : d.stage)]);
      const states = Object.entries(s.states).map(([code, st]) => [code, st.weather.rainfallAnomaly]);
      const wet = states.filter(([, a]) => a > 0.25).map(([c]) => c), dry = states.filter(([, a]) => a < -0.25).map(([c]) => c);
      rows.push(["🌧 Wetter than usual", wet.length ? wet.join(", ") : "Nowhere"]);
      rows.push(["☀ Drier than usual", dry.length ? dry.join(", ") : "Nowhere"]);
      if (typeof o.water === "number") rows.push(["💧 Water storages", `${Math.round(o.water)}% full`]);
    }
    return h("section", { class: "ov-card ov-weather" }, h("h3", { text: "Season and weather" }),
      h("div", { class: "big-season" }, h("span", { class: "ic", "aria-hidden": "true" }, icon), name),
      headline ? h("p", { class: "wh", text: headline }) : null,
      // a region that says where it is can be flown to (go.region is the hub's fly hook)
      rows.length ? h("ul", null, rows.map(([a, b, r]) => (r && go.region && Number.isFinite(r.lon) && Number.isFinite(r.lat)
        ? h("li", null, h("button", { class: "ov-region", title: (r.note ? r.note + ". " : "") + "Click to fly the map there.", onclick: () => close(() => go.region(r)) }, h("span", { text: a }), h("span", { text: b })))
        : h("li", null, h("span", { text: a }), h("span", { text: b }))))) : null,
      rows.some((x) => x[2] && Number.isFinite(x[2].lon)) && go.region ? h("div", { class: "ov-hint", text: "Click a region to fly the map there." }) : null);
  }
  function scoreCard(g) {
    return h("section", { class: "ov-card ov-score" }, h("h3", { text: "The national scorecard" }),
      h("div", { class: "ov-tiles" }, scorecard(g.snap).map((x) => {
        const c = h("canvas", { "aria-hidden": "true" }); c._spark = x;
        return h("button", { class: "ov-tile " + x.status, title: `${x.label}: ${x.value}. ${x.word}. Click for the full chart.`, onclick: () => close(() => go.chart(x.key)) },
          h("span", { class: "k" }, x.status === "info" ? null : lamp(x.status), x.label), h("span", { class: "v", text: x.value }), h("span", { class: "w", text: x.word }), h("span", { class: "t", text: x.target }), c);
      })));
  }
  function businesses(g) {
    const linked = (id, v, opts) => {
      const d = v.status, you = v.mode === "player";
      let st = "ok", word = opts.good, fig = "", health = null;
      if (!d) { st = "info"; word = v.failedToLoad ? "Its books could not be opened" : "Opening the books…"; }
      else {
        const own = d.equityRatio != null ? d.equityRatio : d.gearing != null ? 1 - d.gearing : null;
        health = own;
        if (v.failed) { st = "bad"; word = "In receivership"; }
        else if (v.waiting) { st = "info"; word = "Its year starts in March"; }
        else if (d.cash < 0) { st = "warn"; word = "Overdrawn at the bank"; }
        else if (own != null && own < 0.4) { st = "warn"; word = "Heavily in debt"; }
        else if (d.drought) { st = "warn"; word = "Drought declared"; }
        else if (opts.word) word = opts.word(d);
        fig = `Cash ${money(d.cash)} · worth ${money(d.netWorth)}` + (own != null ? ` · ${Math.round(own * 100)}% owned` : "");
      }
      return { id, st, word, fig, health, run: you ? "You" : "Manager", runTip: you ? "You are running this business" : "Its manager runs it and reports every month. Play to take over.", you, play: opts.canPlay(v) ? opts.play : null };
    };
    const standIn = (id) => {
      const m = g.manager(id);
      if (!m) return { id, st: "info", word: "Steady", fig: "The first report comes next month.", health: 0.7, run: "Stand-in", runTip: "A stand-in manager runs this business until its own game is connected" };
      return { id, st: m.health >= 55 ? "ok" : m.health >= 30 ? "warn" : "bad", word: m.status, fig: `Output ${outputWords(m.activity).toLowerCase()} · health ${Math.round(m.health)}/100` + (m.why && m.why.length ? ` · ${m.why[0]}` : ""), health: m.health / 100, run: "Stand-in", runTip: "A stand-in manager runs this business until its own game is connected" };
    };
    const mv = g.mountainView();
    return [
      linked("kurrajong", g.farmView(), { good: "Trading", word: (d) => (d.inGround && d.inGround.length ? `Growing ${d.inGround.map((c) => c.crop.toLowerCase()).join(", ")}` : "Trading"), canPlay: (v) => !v.failed, play: "Play" }),
      linked("station", g.stationView(), { good: "Trading", word: (d) => (d.stock && d.stock.head ? `${Math.round(d.stock.head).toLocaleString("en-AU")} head on the run` : "Trading"), canPlay: (v) => !v.failed, play: "Play" }),
      !mv.status && mv.failedToLoad ? standIn("mountainside") : linked("mountainside", mv, { good: "Building", word: (d) => (d.projects ? `${d.projects.length} ${d.projects.length === 1 ? "project" : "projects"} under way` : "Trading"), canPlay: (v) => v.ready, play: "Play" }),
      standIn("restaurants"), standIn("mine"), standIn("vineyard"),
    ];
  }
  function bizCard(g) {
    return h("section", { class: "ov-card ov-biz" }, h("h3", { text: "The businesses" }),
      h("div", { class: "ov-bizgrid" }, businesses(g).map((b) => {
        const site = SITES[b.id], view = SITE_VIEW[b.id];
        return h("div", { class: "ov-b", title: b.fig },
          h("div", { class: "top" }, h("span", { class: "ic", "aria-hidden": "true" }, view.icon), h("div", null, h("div", { class: "nm", text: site.title }), h("div", { class: "tw", text: `${site.town}, ${site.state} · ${view.what}` })),
            h("span", { class: "run" + (b.you ? " you" : ""), title: b.runTip, text: b.run })),
          b.health != null ? meter(b.health, b.st === "info" ? "ok" : b.st) : null,
          h("div", { class: "fig", text: b.fig }),
          h("div", { class: "ft" }, h("div", { class: "st" }, lamp(b.st), h("span", { text: b.word })),
            h("span", { class: "row", style: "gap:5px;flex-wrap:nowrap" },
              b.play ? h("button", { title: `Sit down and run ${site.title} yourself`, onclick: () => close(() => go.play(b.id)) }, b.play) : null,
              h("button", { class: "primary", title: `Fly to ${site.town} on the map`, onclick: () => close(() => go.site(b.id)) }, "Go there"))));
      })));
  }
  function worldCard(g) {
    // the same order as the rail under the seats: the worst first, and whatever does not fit is counted, never dropped silently
    const all = g.events().filter((e) => e.stage !== "recovery"), big = bigEvents(all), ev = big.slice(0, 5), rest = all.length - ev.length;
    const news = g.news(0).filter((n) => n.major || n.kind === "shock" || n.kind === "economy").slice(-5).reverse();
    return h("section", { class: "ov-card ov-world" },
      h("h3", { text: "Events under way" }),
      ev.length ? ev.map((e) => h("button", { class: "ov-shock " + (e.tone || ""), title: "Show on the map and explain", onclick: () => close(() => go.event(e)) },
        h("span", { "aria-hidden": "true" }, e.icon), h("span", null, h("b", { text: e.title }), " ", h("small", { text: eventPlace(e) })), h("small", { text: eventClock(e).replace(/ mo$/, " mo left") })))
        : all.length ? null : h("p", { class: "dim small", style: "margin:0", text: "A quiet country. Nothing out of the ordinary is under way." }),
      rest > 0 ? h("p", { class: "dim small", style: "margin:2px 0 0", text: `and ${rest} ${ev.length ? "more" : "smaller"} ${rest === 1 ? "event" : "events"} around the country. Click one on the map to read about it.` }) : null,
      h("h3", { text: "Recent headlines" }),
      news.length ? h("ul", { class: "ov-list ov-news" }, news.map((n) => h("li", null, h("span", { class: "when", text: `${dateLabel(n.date)} · ${srcLabel(n.source)}` }), (n.icon ? n.icon + " " : "") + n.headline)))
        : h("p", { class: "dim small", style: "margin:0", text: "No news yet. Press Play." }),
      h("div", { class: "row", style: "margin-top:auto;padding-top:8px" }, h("button", { onclick: () => close(() => go.news()) }, "All the news")));
  }

  // ---------------------------------------------------------------- sparklines (drawn once per render, after layout)
  function sparks() {
    const g = game(); if (!g || !open) return;
    const rows = g.history.slice(-SPARK_MONTHS), css = getComputedStyle(document.documentElement);
    const col = { ok: css.getPropertyValue("--ok").trim(), warn: css.getPropertyValue("--warn").trim(), bad: css.getPropertyValue("--alarm").trim(), info: css.getPropertyValue("--gold").trim() };
    const dpr = Math.min(2, (window.devicePixelRatio || 1) * (parseFloat(css.getPropertyValue("--z")) || 1));
    for (const c of root.querySelectorAll(".ov-tile canvas")) {
      const x = c._spark, W = c.clientWidth, H = c.clientHeight; if (!W || !H) continue;
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      const k = c.getContext("2d"); k.scale(dpr, dpr);
      const a = rows.map((r) => r[x.key] * (x.scale || 1)).filter(Number.isFinite);
      if (a.length < 2) { k.fillStyle = "rgba(244,234,210,.4)"; k.font = '11px "Alegreya Sans", sans-serif'; k.fillText("History builds as months pass", 2, H - 6); continue; }
      let lo = Math.min(...a), hi = Math.max(...a);
      if (x.band) { lo = Math.min(lo, x.band[0]); hi = Math.max(hi, x.band[1]); }
      if (hi - lo < 0.5) { const m = (hi + lo) / 2; lo = m - 0.25; hi = m + 0.25; }
      const X = (i) => 2 + (i / (a.length - 1)) * (W - 7), Y = (v) => 3 + (1 - (v - lo) / (hi - lo)) * (H - 6);
      if (x.band) { k.fillStyle = "rgba(214,178,98,.22)"; k.fillRect(0, Y(x.band[1]), W, Y(x.band[0]) - Y(x.band[1])); }
      k.strokeStyle = "rgba(244,234,210,.85)"; k.lineWidth = 1.6; k.lineJoin = "round"; k.beginPath();
      a.forEach((v, i) => (i ? k.lineTo(X(i), Y(v)) : k.moveTo(X(i), Y(v)))); k.stroke();
      k.fillStyle = col[x.status] || col.info; k.beginPath(); k.arc(X(a.length - 1), Y(a[a.length - 1]), 3, 0, Math.PI * 2); k.fill();
    }
  }

  // ---------------------------------------------------------------- lifecycle
  function render() {
    const g = game(); if (!g) return;
    const s = g.snap, gs = g.goal(), sea = OzUI.season(+s.date.slice(5));
    const keep = root.querySelector(".ov-body"), scroll = keep ? keep.scrollTop : 0;
    const body = h("div", { class: "ov-body" }, h("div", { class: "ov-grid" }, goalCard(g), seatsCard(g), weatherCard(g), scoreCard(g), politicsCard(g), bizCard(g), worldCard(g)));
    put(clear(root),
      h("header", { class: "ov-head" },
        h("div", null, h("div", { class: "k", text: "State of the Nation" }), h("h1", { text: g.dateLabel }),
          h("div", { class: "s", text: `${sea.name} · ${s.financialYear} financial year · ${gs.mode === "campaign" ? (gs.over ? "the election has been held" : `campaign, election in ${gs.monthsLeft} ${gs.monthsLeft === 1 ? "month" : "months"}`) : gs.mode === "scenario" ? (gs.over ? "scenario finished" : `scenario, ${gs.monthsLeft} ${gs.monthsLeft === 1 ? "month" : "months"} to go`) : "sandbox"}${observing() ? " · observing" : ""}` })),
        h("button", { class: "ov-close", id: "overviewClose", title: "Back to the map (O or Esc)", onclick: () => close() }, "Back to the map")),
      body);
    body.scrollTop = scroll;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(sparks);
  }
  function show() {
    if (open || !game()) return;
    open = true; root.hidden = false; render();
    if (oz) oz.paused = true;                        // the map does no work while it is covered
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();   // Space keeps meaning "click under the pointer"
  }
  function close(then) {
    if (!open) { if (then) then(); return; }
    open = false; root.hidden = true; cancelAnimationFrame(raf); clear(root);
    if (oz && !frameOpen()) oz.paused = false;
    if (then) then();
  }
  let resizeT = 0;
  window.addEventListener("resize", () => { if (!open) return; clearTimeout(resizeT); resizeT = setTimeout(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sparks); }, 150); });
  return { open: show, close, toggle: () => (open ? close() : show()), refresh: () => { if (open) render(); }, get isOpen() { return open; } };
}
