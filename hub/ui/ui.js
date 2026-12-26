// The hub screen: top indicators, the two seats, the drawers, the clock and the news. It reads the
// game (hub/game.js) and the map's public hooks (window.oz), and owns no economics of its own.
import { HubGame, RBA_STANCES, TREASURER_STYLES, DIFFICULTY, SITES } from "../game.js";
import { SITE_VIEW } from "../pre.js";
import { toXZ } from "../../map/src/geo.js";
import { h, put, clear, num, pct, signed, cents, dateLabel, monthAfter, inMonths, srcLabel } from "./dom.js";
import { drawChart } from "./chart.js";
import { Lens, LENSES } from "./lens.js";
import { packageOf, packageLine, packageWarning, watchList, dollars } from "../budget.js";
import { glossLine } from "../glossary.js";
import { farmPanel, createFarmScreen } from "../farm/screen.js";
import { mountainPanel, createMountainScreen } from "../mountain/screen.js";
import { loadMountainEngine } from "../mountain/load.js";
import { stationPanel, createStationScreen } from "../station/screen.js";
import { MarketStrip } from "./ticker.js";
import { createShockUi } from "./shocks-ui.js";
import { createFx } from "../fx/index.js";
import { runDemo } from "../fx/demo.js";
import { OzUI } from "../theme/oz-ui.js";
import { GOAL, scorecard } from "../goal.js";
import { createGoalBar, mountRadio } from "./chrome.js";
import { createPoliticsUi } from "./politics-ui.js";   // politics and endings
import { createScenarioUi, scenarioSeats } from "./scenario-ui.js";
import { SCENARIO_BY_ID } from "../scenarios/index.js";
import { createOverview } from "./overview.js";
import { createSaveStore } from "../save/store.js";
import { sealSave } from "../save/pack.js";

const SPEEDS = [{ label: "1×", ms: 3000 }, { label: "2×", ms: 1200 }, { label: "4×", ms: 400 }];

// Headline numbers on the top bar. `chart` names the history series behind each one.
const INDICATORS = [
  { key: "cash", label: "Cash rate", get: (s) => s.national.cash, show: (v) => pct(v, 2), d: 2, title: "Reserve Bank cash rate", minSpan: 1 },
  { key: "cpi", label: "Inflation", get: (s) => s.national.cpi, show: (v) => pct(v), title: "Inflation over the year (CPI), with the 2 to 3% target", band: [2, 3], minSpan: 2 },
  { key: "unemployment", label: "Unemployment", get: (s) => s.national.unemployment, show: (v) => pct(v), title: "Unemployment rate", minSpan: 1 },
  { key: "gdpGrowth", label: "Growth", get: (s) => s.national.gdpGrowth, show: (v) => pct(v), title: "Real GDP growth over the year", minSpan: 2 },
  { key: "wageGrowth", label: "Wages", get: (s) => s.national.wageGrowth, show: (v) => pct(v), title: "Wage growth over the year", minor: true, minSpan: 2 },
  { key: "mortgageRate", label: "Mortgage rate", get: (s) => s.national.mortgageRate, show: (v) => pct(v, 2), d: 2, title: "Variable mortgage rate", minor: true, minSpan: 1 },
  { key: "dwellingPrices", label: "House prices", get: (s) => s.national.dwellingPriceYoY, show: (v) => signed(v, 1, "%"), title: "Dwelling price index (start of 2027 is about 100)", noDelta: true, minor: true, minSpan: 10 },
  { key: "aud", label: "Dollar", get: (s) => s.national.aud, show: (v) => cents(v), title: "Australian dollar in US cents", scale: 100, d: 1, minSpan: 5 },
  { key: "budgetGDP", label: "Budget", get: (s) => s.budget.budgetGDP, show: (v) => pct(v), title: "Budget balance, % of GDP (below zero is a deficit)", minSpan: 2 },
  { key: "debtGDP", label: "Govt debt", get: (s) => s.budget.debtGDP, show: (v) => pct(v, 0), title: "Commonwealth gross debt, % of GDP", d: 0, minSpan: 5 },
];
const IND = Object.fromEntries(INDICATORS.map((i) => [i.key, i]));

export function startHub(oz) {
  const $ = (id) => document.getElementById(id);
  const el = { top: $("topbar"), seats: $("seats"), drawer: $("drawer"), side: $("side"), bottom: $("bottombar"), welcome: $("welcome"), toast: $("hubToast"), goal: $("goal"), overview: $("overview"), election: $("election"), decision: $("decision") };
  OzUI.theme();
  const st = { game: null, playing: false, speed: 0, timer: null, drawer: null, side: null, lens: "off", menu: false, draftRate: null, draftFiscal: {}, dragging: false, lastNews: null };
  const lens = new Lens(oz);
  const strip = new MarketStrip($("markets"));
  const fx = createFx(oz);
  const sx = createShockUi({ st, game: () => st.game, oz, toast, renderAll: () => renderAll(), setPlaying: (on) => setPlaying(on), openSide: (v) => openSide(v), fx });
  const setup = { difficulty: "standard", events: true, mode: "campaign" };
  const anyFrame = () => farm.isOpen || mountain.isOpen || station.isOpen;
  const goalBar = createGoalBar(el.goal, { game: () => st.game, observing: () => !!st.observe });
  // State of the Nation (hub/ui/overview.js). Each "go" runs after the overview has closed.
  const flyTo = (id) => { const it = oz.markers.items.find((i) => i.site.id === id); if (it) oz.selectSite(it.site); else openSide({ type: "site", id }); };
  // fly the map to a weather region ({ lon, lat, rLon, rLat } from window.ozWeatherSummary), framed to its size
  const flyRegion = (r) => { if (r && Number.isFinite(r.lon) && Number.isFinite(r.lat)) sx.lookAt(r.lon, r.lat, Math.round(Math.max(650, Math.min(2400, Math.max(r.rLon || 3, r.rLat || 3) * 380)))); };
  const overview = createOverview(el.overview, {
    game: () => st.game, oz, observing: () => !!st.observe, frameOpen: () => anyFrame(),
    go: {
      site: flyTo,
      play: (id) => { flyTo(id); (id === "kurrajong" ? farm : id === "station" ? station : mountain).open(); },
      event: (e) => { sx.lookAt(e.lon, e.lat, 1500); openSide({ type: "event", key: e.key }); },
      drawer: (seat) => openDrawer(seat), chart: (key) => openSide({ type: "chart", key }), news: () => openSide({ type: "news" }),
      region: (r) => flyRegion(r), politics: () => openSide({ type: "politics" }),
    },
  });
  // Politics and endings (hub/ui/politics-ui.js): Budget night, election night and the report card share the #election overlay.
  const pui = createPoliticsUi({ root: el.election, game: () => st.game, observing: () => !!st.observe, toast: (m) => toast(m),
    on: {
      close: () => { syncDuck(); autosave(); renderAll(); const go = st.resumeAfterCard; st.resumeAfterCard = false; if (go && !gate()) setPlaying(true); },
      newGame: () => showWelcome(true),
      // carry on after an ending: the same world, as a sandbox from today
      playOn: () => { const g = st.game; g.politics.playOn(); g.goalInfo.mode = "sandbox"; g.goalInfo.start = g.snap.date; toast("Playing on as a sandbox. Elections are still held, but nothing ends the game.", 6000); },
    } });
  /** Show any card politics owes (Budget night, election night, an ending's report card). live: false just after a load. */
  function politicsCheck(live) {
    if (!st.game) return;
    if (!live) { pui.close(); pui.check(false); syncDuck(); return; }
    if (anyFrame() || pui.isOpen()) return;
    const resume = st.playing;
    if (!pui.check(true)) return;
    st.playing = false; clearTimeout(st.timer); st.resumeAfterCard = resume;
    if (overview.isOpen) overview.close();
    syncDuck(); renderBottom();
  }
  // Scenarios (hub/ui/scenario-ui.js): the picker and briefing on the welcome card, and the ending in the #election overlay.
  const scui = createScenarioUi({ root: el.election, game: () => st.game, toast: (m, ms) => toast(m, ms),
    on: {
      start: (id, o) => startScenario(id, o),
      close: () => { syncDuck(); autosave(); renderAll(); },
      welcome: () => { setup.mode = "scenario"; setup.scenario = null; showWelcome(true); },
      report: () => { pui.report.show({ reason: "scenario" }); syncDuck(); },
    } });
  /** A scenario's ending is shown once, in the month it finishes. live: false just after a load. */
  function scenarioCheck(live) {
    if (!st.game || !st.game.scenario) return;
    if (live && (anyFrame() || pui.isOpen())) return;
    if (!scui.check(live)) return;
    st.playing = false; clearTimeout(st.timer);
    if (overview.isOpen) overview.close();
    syncDuck(); renderBottom();
  }
  // The radio ducks under anything that needs thought: a response card, election night, a rates or Budget decision.
  const radio = mountRadio(h("div", { id: "radioHost" }));
  function syncDuck() {
    const g = st.game && gate();
    radio.duck(!el.decision.hidden || !el.election.hidden || !!(g && !g.shock && st.drawer === g.seat));
  }
  new MutationObserver(syncDuck).observe(el.decision, { attributes: true, attributeFilter: ["hidden"] });

  // ------------------------------------------------------------------ helpers
  function toast(msg, ms = 3200) { el.toast.textContent = msg; el.toast.style.opacity = 1; clearTimeout(toast.t); toast.t = setTimeout(() => (el.toast.style.opacity = 0), ms); }
  const snap = () => st.game.snap;
  const gate = () => st.game.gate();
  // The autosave (hub/save/store.js). Nothing is written until the last autosave has been read, so a slow read cannot be overwritten.
  // Nor is the stand-in game behind the welcome card ever written: only a game someone started, resumed or loaded.
  const store = createSaveStore();
  function saveResult(r) {
    if (r && r.ok) { st.saveFailed = false; return; }
    if (!st.saveFailed) toast("This browser would not store the autosave. Use Save to file in the menu to keep your game.", 7000);
    st.saveFailed = true;
  }
  function autosave() {
    if (!st.game || !st.booted || st.placeholder) return;
    let save; try { save = st.game.serialize(); } catch (e) { console.warn(e); return; }
    store.write(save).then(saveResult, (e) => { console.warn(e); saveResult(null); });
  }
  /** The page is closing or going into the background for good: the write must be on its way before this returns. */
  function autosaveClosing() {
    if (!st.game || !st.booted || st.placeholder) return;
    const mark = st.game.seed + ":" + snap().date, t = Date.now();
    if (st.closingMark === mark && t - st.closingAt < 1000) return;   // pagehide and beforeunload both fire: once is enough
    st.closingMark = mark; st.closingAt = t;
    try { store.writeClosing(st.game.serialize()); } catch (e) { /* nothing more can be done as the page goes */ }
  }

  // ------------------------------------------------------------------ clock
  function setPlaying(on) {
    st.playing = on; clearTimeout(st.timer);
    if (on) st.timer = setTimeout(tick, SPEEDS[st.speed].ms);
    else { sx.onPause(); if (st.game) autosave(); }
    renderBottom();
  }
  function tick() {
    const ok = stepOnce();
    if (ok && st.playing) st.timer = setTimeout(tick, Math.max(SPEEDS[st.speed].ms, sx.readingMs()));   // Observe mode leaves time to read
  }
  /** Advance a month if no seat owes a decision; otherwise stop and open that seat. */
  function stepOnce() {
    const r = st.game.step();
    if (r.blocked) {
      st.playing = false; clearTimeout(st.timer);
      if (overview.isOpen) overview.close();
      if (r.blocked.shock) { sx.ask(); renderAll(); return false; }
      if (r.blocked.seat === "station") { toast("You are running Bullwaddy Station. Finish the month on the station, or come back to the map first."); renderAll(); return false; }
      if (r.blocked.seat === "farm") { toast("You are running Kurrajong Downs. Finish the month on the farm, or come back to the map first."); renderAll(); return false; }
      if (r.blocked.seat === "mountain") { toast("You are running Mountainside. Let the month finish in Jindabyne, or come back to the map first."); renderAll(); return false; }
      openDrawer(r.blocked.seat);
      toast(r.blocked.seat === "rba" ? "The Reserve Bank Board is meeting. The Governor's decision is needed." : "It is Budget time. The Treasurer's decision is needed.");
      renderAll();
      return false;
    }
    afterStep(r);
    // stop at once if the next month needs a decision, so the player is asked before, not after, a pause
    const g = gate();
    if (g && overview.isOpen) overview.close();   // a decision is asked on the map, not behind the overview
    if (g && g.shock) { if (st.playing) { st.resumeAfterDecision = true; st.playing = false; clearTimeout(st.timer); } sx.ask(); }
    else if (g && st.playing) { st.playing = false; clearTimeout(st.timer); openDrawer(g.seat); }
    renderAll();
    return true;
  }
  /** What the screen does once a month has been played, whether from the clock here or from the farm. */
  function afterStep(r) {
    if (r.news.length) st.lastNews = r.news.filter((n) => n.major).pop() || r.news[r.news.length - 1];
    if (snap().seats.pendingCash === null) st.draftRate = null;
    onMonth();
    sx.afterMonth(r);
    strip.play(st.game, st.playing ? SPEEDS[st.speed].ms : 1400);
    if (snap().monthInQuarter === 2 || farm.isOpen || station.isOpen) autosave();
    politicsCheck(true);
    scenarioCheck(true);
  }
  const farm = createFarmScreen({
    game: () => st.game, toast,
    afterMonth: (r) => { if (r.blocked) return; afterStep(r); renderAll(); },
    changed: () => { fx.setPaused(farm.isOpen); if (farm.isOpen) setPlaying(false); else { autosave(); renderAll(); politicsCheck(true); scenarioCheck(true); } },
  });
  const mountain = createMountainScreen({
    game: () => st.game, toast,
    afterMonth: (r) => { if (r.blocked) return; afterStep(r); renderAll(); },
    changed: () => { fx.setPaused(mountain.isOpen); if (mountain.isOpen) setPlaying(false); else { autosave(); renderAll(); politicsCheck(true); scenarioCheck(true); } },
  });
  const station = createStationScreen({
    game: () => st.game, toast,
    afterMonth: (r) => { if (r.blocked) return; afterStep(r); renderAll(); },
    changed: () => { fx.setPaused(station.isOpen); if (station.isOpen) setPlaying(false); else { autosave(); renderAll(); politicsCheck(true); scenarioCheck(true); } },
  });
  function onMonth() {
    const s = snap();
    oz.S.lighting.autoTime = false;
    oz.S.lighting.month = +s.date.slice(5);
    if (st.lens === "off") oz.recolour(); else lens.update(s); // seasons change the paint either way
  }

  // ------------------------------------------------------------------ top bar
  // The bar's frame is built once (the radio lives in it and must not be torn down); each render refills the date and the numbers.
  const top = {
    date: h("div", { class: "date" }), sub: h("div", { class: "sub" }), inds: h("div", { id: "inds" }),
    menu: h("button", { id: "menuBtn", "aria-expanded": "false", onclick: () => { st.menu = !st.menu; renderMenu(); } }, "Menu"),
    overview: h("button", { id: "overviewBtn", title: "State of the Nation: the whole country at a glance (O)", onclick: () => overview.toggle() }, h("span", null, "Overview"), h("small", null, "State of the Nation")),
  };
  // season + weather chip with the date (it takes the old "Summer · financial year" line's place, so the bar is no
  // wider): the season, and the most newsworthy weather in the country right now.
  // Hover (or focus) lists the top three regions; a click flies the map to the first, or to the one you pick.
  top.wx = h("div", { id: "wx" });
  let wxKey = "";
  function renderWx() {
    if (!st.game) return;
    const s = snap(), season = OzUI.season(+s.date.slice(5));
    let w = null; try { w = typeof window.ozWeatherSummary === "function" ? window.ozWeatherSummary() : null; } catch (e) { w = null; }
    const regs = w && Array.isArray(w.regions) ? w.regions.filter((r) => r && r.name).slice(0, 3) : [], lead = regs[0];
    const key = season.key + s.financialYear + "|" + (w ? w.headline : "") + "|" + regs.map((r) => r.id + r.regime).join(",");
    if (key === wxKey) return; wxKey = key;
    const label = lead ? `${season.name}. ${lead.label} ${lead.name ? "· " + lead.name : ""}. ${regs.length > 1 ? "Also: " + regs.slice(1).map((r) => `${r.label}, ${r.name}`).join("; ") + "." : ""}` : season.name;
    put(clear(top.wx),
      h("button", { id: "wxChip", "aria-label": label + (lead ? " Click to fly there." : ""), onclick: (e) => { e.currentTarget.blur(); if (lead) flyRegion(lead); else overview.open(); } },
        h("span", { class: "si", "aria-hidden": "true" }, season.icon), h("span", { class: "sn", text: season.name }),
        lead ? [h("i", { class: "sep", "aria-hidden": "true" }), h("span", { class: "wi", "aria-hidden": "true" }, lead.icon), h("span", { class: "wl", text: lead.label })] : null),
      regs.length ? h("div", { id: "wxTip", role: "tooltip" },
        h("div", { class: "k", text: `${season.name} · ${s.financialYear} financial year` }),
        w.headline ? h("p", { text: w.headline }) : null,
        regs.map((r) => h("button", { title: (r.note ? r.note + ". " : "") + "Click to fly there.", onclick: (e) => { e.currentTarget.blur(); flyRegion(r); } },
          h("span", { class: "wi", "aria-hidden": "true" }, r.icon), h("span", { class: "rn", text: r.name }), h("span", { class: "rl", text: r.label }))),
        h("div", { class: "hint", text: "Click a region to fly there. Overview has the full list." })) : null);
  }
  window.addEventListener("oz:weather", () => { try { renderWx(); } catch (e) { /* the chip is cosmetic */ } });
  put(clear(el.top), h("div", { id: "brand" }, top.date, top.sub, top.wx), top.inds, h("div", { id: "tools" }, top.overview, radio.host, top.menu));
  function renderTop() {
    const s = snap();
    const season = OzUI.season(+s.date.slice(5));
    const lamps = Object.fromEntries(scorecard(s).map((x) => [x.key, x.status]));
    top.date.textContent = st.game.dateLabel;
    top.sub.textContent = `${season.icon} ${season.name} · ${s.financialYear} financial year`;   // shown only until the chip has something to say
    renderWx(); el.top.classList.toggle("has-wx", !!top.wx.firstChild);
    top.menu.setAttribute("aria-expanded", st.menu ? "true" : "false");
    put(clear(top.inds), INDICATORS.map((I) => {
      const v = I.get(s), d = I.noDelta ? 0 : st.game.delta(I.key) * (I.scale || 1), dp = I.d ?? 1;
      const moved = Math.abs(d) >= 0.5 * Math.pow(10, -dp), light = lamps[I.key] && lamps[I.key] !== "info" ? lamps[I.key] : null;
      return h("button", { "data-k": I.key, class: "ind" + (I.minor ? " minor" : "") + (st.side?.type === "chart" && st.side.key === I.key ? " sel" : ""), title: I.title + ". Click for the chart.", onclick: () => openSide({ type: "chart", key: I.key }) },
        h("span", { class: "k" }, light ? h("i", { class: "lamp " + light, "aria-hidden": "true" }) : null, I.label),
        h("span", { class: "v" }, I.show(v), moved ? h("span", { class: "d", text: (d > 0 ? "▲" : "▼") + Math.abs(d).toFixed(dp) }) : null));
    }), pui.chip(st.side?.type === "politics", () => (st.side?.type === "politics" ? closeSide() : openSide({ type: "politics" }))));
    renderMenu();
  }
  function renderMenu() {
    document.getElementById("menu")?.remove();
    if (!st.menu) return;
    const item = (label, fn) => h("button", { onclick: () => { st.menu = false; renderMenu(); fn(); } }, label);
    put(document.body, h("div", { id: "menu", class: "hub" },
      item("New game", () => showWelcome(true)),
      item("State of the Nation", () => overview.open()),
      item("Politics and the polls", () => openSide({ type: "politics" })),
      st.game.scenario ? item("Scenario result", () => { setPlaying(false); scui.show(); syncDuck(); }) : null,
      item("Report card", () => { setPlaying(false); pui.report.show(); syncDuck(); }),
      item("Save to a file", saveFile),
      item("Load from a file", loadFile),
      item(st.observe ? "Leave Observe mode" : "Observe mode", () => { sx.setObserve(!st.observe); renderAll(); if (st.observe) setPlaying(true); }),
      item("Show the map effects", () => { setPlaying(false); runDemo(fx, oz, "all"); toast("A tour of every map effect. Start a new month to clear it.", 6000); }),
      item(document.body.classList.contains("show-style") ? "Hide map style sliders" : "Map style sliders", () => document.body.classList.toggle("show-style")),
      item(document.body.classList.contains("show-fps") ? "Hide frame rate" : "Show frame rate", () => document.body.classList.toggle("show-fps")),
      item("How to move the map", () => { const hp = document.getElementById("help"); hp.style.display = hp.style.display === "none" ? "" : "none"; })));
  }

  // ------------------------------------------------------------------ seat cards (left)
  function renderSeats() {
    const s = snap(), g = gate(), adv = s.calendar.rbaMeetingIn;
    const seat = (id, who, mode, lines) => h("button", { class: "seat" + (g?.seat === id ? " wait" : "") + (st.drawer === id ? " open" : ""), onclick: () => (st.drawer === id ? closeDrawer() : openDrawer(id)) },
      h("div", { class: "who", text: who }),
      h("span", { class: "mode" + (mode === "player" ? " you" : ""), text: mode === "player" ? "You" : "Autopilot" }),
      lines.map((t) => h("div", { class: "line", text: t })));
    const pend = s.seats.pendingCash;
    put(clear(el.seats), 
      seat("rba", "Reserve Bank", s.seats.rba, [
        `Cash rate ${pct(s.national.cash, 2)}. The Board meets ${inMonths(adv)}.`,
        g?.shock && g.seat === "rba" ? `Your response is needed: ${g.title}.` : s.seats.rba === "player" ? (pend === null ? (g?.seat === "rba" ? "Your decision is needed." : "No decision lodged yet.") : `Your decision: ${pct(pend, 2)}.`) : `${RBA_STANCES[s.seats.rbaStance].label} Board.`,
      ]),
      seat("treasurer", "Treasury", s.seats.treasurer, [
        `Budget ${balanceWords(s.budget.budgetGDP)}. Debt ${pct(s.budget.debtGDP, 0)} of GDP.`,
        g?.shock && g.seat === "treasurer" ? `Your response is needed: ${g.title}.` : s.seats.treasurer === "player" ? (g?.seat === "treasurer" ? "Your Budget is needed." : s.budget.pendingBudget ? "Budget measures start on 1 July." : "Next Budget: May. Emergency measures any time.") : `${TREASURER_STYLES[s.seats.treasurerStyle].label} Treasurer.`,
      ]),
      sx.rail());
  }
  const balanceWords = (b) => (Math.abs(b) < 0.05 ? "in balance" : `${b < 0 ? "deficit" : "surplus"} ${pct(Math.abs(b))} of GDP`);

  // ------------------------------------------------------------------ drawers
  function openDrawer(id) { st.drawer = id; renderSeats(); renderDrawer(); syncDuck(); }
  function closeDrawer() { st.drawer = null; renderSeats(); renderDrawer(); syncDuck(); }
  function renderDrawer() {
    el.drawer.hidden = !st.drawer;
    if (!st.drawer) return;
    put(clear(el.drawer), st.drawer === "rba" ? rbaPanel() : treasuryPanel());
  }
  const head = (title, onClose) => h("div", { class: "head" }, h("h2", { text: title }), h("button", { class: "x", "aria-label": "Close", onclick: onClose }, "×"));
  const seatSwitch = (seat, mode, youLabel) => h("div", { class: "seg", role: "group", "aria-label": "Who holds this seat" },
    h("button", { class: mode === "auto" ? "on" : "", onclick: () => { st.game.setSeat(seat, "auto"); renderAll(); } }, "Autopilot"),
    h("button", { class: mode === "player" ? "on" : "", onclick: () => { st.game.setSeat(seat, "player"); if (st.observe) sx.setObserve(false); renderAll(); } }, youLabel));
  const newsList = (kind, n = 5) => {
    const items = st.game.news(0).filter((x) => x.kind === kind).slice(-n).reverse();
    return items.length ? h("ul", { class: "log" }, items.map(newsItem)) : h("p", { class: "dim small", text: "Nothing yet." });
  };
  const newsItem = (x) => h("li", { title: glossLine(`${x.headline} ${x.why || ""}`) || null }, h("div", { class: "when", text: `${dateLabel(x.date)} · ${srcLabel(x.source)}` }), h("div", { class: "hl", text: x.headline }), x.why ? h("div", { class: "why", text: x.why }) : null);

  function rbaPanel() {
    const s = snap(), g = gate(), mode = s.seats.rba, adv = st.game.rbaAdvice(), cash = s.national.cash;
    const meeting = monthAfter(s.date, adv.meetingIn);
    const out = [head("Reserve Bank of Australia", closeDrawer), seatSwitch("rba", mode, "You are Governor"),
      h("h3", { text: "Cash rate" }), h("div", { class: "big", text: pct(cash, 2) }),
      h("div", { class: "kv", style: "margin-top:10px" },
        h("span", { text: "Inflation (target 2 to 3%)" }), h("span", { class: "v", text: pct(s.national.cpi) }),
        h("span", { text: "Underlying inflation" }), h("span", { class: "v", text: pct(s.national.underlying) }),
        h("span", { text: "Unemployment" }), h("span", { class: "v", text: pct(s.national.unemployment) }),
        h("span", { text: "Growth over the year" }), h("span", { class: "v", text: pct(s.national.gdpGrowth) }),
        h("span", { text: "Next Board meeting" }), h("span", { class: "v", text: `${meeting} (${inMonths(adv.meetingIn)})` }))];
    if (mode === "auto") {
      out.push(h("h3", { text: "The autopilot Board" }),
        h("div", { class: "row" }, h("label", { for: "stance", text: "Leaning" }),
          h("select", { id: "stance", onchange: (e) => { st.game.setRbaStance(e.target.value); renderAll(); } },
            Object.entries(RBA_STANCES).map(([k, v]) => h("option", { value: k, selected: k === s.seats.rbaStance }, v.label)))),
        h("p", { class: "dim small", text: `A ${RBA_STANCES[s.seats.rbaStance].label.toLowerCase()} Board ${RBA_STANCES[s.seats.rbaStance].note}.` }),
        h("div", { class: "advice" }, h("div", { text: `Likely in ${meeting}: ${adv.change > 0.001 ? "a rise" : adv.change < -0.001 ? "a cut" : "no change"}, to ${pct(adv.rate, 2)}.` }), h("div", { class: "dim small", text: adv.why })));
    } else {
      const draft = st.draftRate ?? s.seats.pendingCash ?? cash, diff = draft - cash;
      const bump = (d) => h("button", { onclick: () => { st.draftRate = Math.max(0.1, Math.min(15, +(draft + d).toFixed(2))); renderDrawer(); } }, signed(d, 2));
      const lodged = s.seats.pendingCash, real = st.game.rbaHistory();
      out.push(
        g?.seat === "rba" && !g.shock ? h("div", { class: "ask", text: `The Board meets in ${meeting}. Set the cash rate, then confirm, and the clock can move on.` }) : null,
        h("h3", { text: `Your decision for the ${meeting} meeting` }),
        h("div", { class: "rate" }, bump(-0.25), bump(-0.05), h("div", { class: "big", id: "draftRate", text: pct(draft, 2) }), bump(0.05), bump(0.25)),
        h("p", { class: "small", text: Math.abs(diff) < 0.001 ? "No change from today's rate." : `${diff > 0 ? "A rise" : "A cut"} of ${Math.abs(diff).toFixed(2)} points from ${pct(cash, 2)}.` }),
        h("div", { class: "advice" }, h("div", { text: `Staff advice: ${pct(adv.rate, 2)}.` }), h("div", { class: "dim small", text: adv.why })),
        real ? h("div", { class: "advice real" }, h("div", { text: `📜 In ${meeting} the Reserve Bank ${real.moved ? "moved" : "held"} the cash rate ${real.moved ? "to" : "at"} ${pct(real.rate, 2)}.` }), h("div", { class: "dim small", text: "That was right for the economy Australia had. Yours may have gone a different way." })) : null,
        h("div", { class: "row" },
          h("button", { class: "primary", id: "confirmRate", onclick: () => { const r = st.game.decideRate(draft); st.draftRate = null; toast(`Decision lodged for ${meeting}: ${pct(r, 2)}.`); renderAll(); } }, lodged !== null && Math.abs(lodged - draft) < 0.001 ? "Decision lodged" : "Confirm decision"),
          h("button", { onclick: () => { st.draftRate = adv.rate; renderDrawer(); } }, "Use staff advice"),
          real ? h("button", { id: "useHistory", onclick: () => { st.draftRate = real.rate; renderDrawer(); } }, "Do what the Bank did") : null,
          h("button", { onclick: () => { st.draftRate = cash; renderDrawer(); } }, "Hold")),
        lodged !== null ? h("p", { class: "dim small", text: `Lodged: ${pct(lodged, 2)}. You can change it until the meeting.` }) : null);
    }
    out.push(h("h3", { text: "Recent decisions" }), newsList("rba"));
    return out;
  }

  function treasuryPanel() {
    const s = snap(), g = gate(), mode = s.seats.treasurer, b = s.budget;
    const out = [head("The Treasury", closeDrawer), seatSwitch("treasurer", mode, "You are Treasurer"),
      h("h3", { text: "The books" }),
      h("div", { class: "kv" },
        h("span", { text: "Budget balance" }), h("span", { class: "v", text: pct(b.budgetGDP) + " of GDP" }),
        h("span", { text: "Revenue" }), h("span", { class: "v", text: pct(b.revenueGDP) + " of GDP" }),
        h("span", { text: "Spending" }), h("span", { class: "v", text: pct(b.spendingGDP) + " of GDP" }),
        h("span", { text: "Government debt" }), h("span", { class: "v", text: pct(b.debtGDP) + " of GDP" }))];
    if (mode === "auto") {
      out.push(h("h3", { text: "The autopilot Treasurer" }),
        h("div", { class: "row" }, h("label", { for: "style", text: "Style" }),
          h("select", { id: "style", onchange: (e) => { st.game.setTreasurerStyle(e.target.value); renderAll(); } },
            Object.entries(TREASURER_STYLES).map(([k, v]) => h("option", { value: k, selected: k === s.seats.treasurerStyle }, v.label)))),
        h("p", { class: "dim small", text: "Delivers a Budget each May that starts on 1 July, sends emergency help when the economy shrinks sharply, and answers disasters as they come." }),
        st.game.shocks.programs.length ? h("p", { class: "dim small", text: "Standing programmes funded: " + st.game.shocks.programs.length + "." }) : null);
    } else {
      const budgetTime = g?.seat === "treasurer" && !g.shock;   // a disaster card for the Treasurer is not Budget night
      const levers = st.game.fiscal(), gdp = st.game.gdp(), relief = st.game.packages();
      const baseOf = (l) => l.pending ?? l.current;             // the setting a new decision replaces
      const draftOf = (l) => st.draftFiscal[l.key] ?? baseOf(l);
      // Spending and payments are changes to the standing programme; the two taxes are rates. Each is always named as what it is.
      const level = (l, v) => (l.signed ? (Math.abs(v - l.base) < l.step / 2 ? "no change to the standing programme" : `${num(Math.abs(v - l.base) * l.scale)}% of GDP ${v > l.base ? "more" : "less"} than the standing programme`) : pct(v * l.scale, 1));
      const show = (l, v) => (l.signed ? (Math.abs(v - l.base) < l.step / 2 ? "No change" : signed((v - l.base) * l.scale, 1, "% of GDP")) : pct(v * l.scale, 1));
      const moved = (l) => Math.abs(draftOf(l) - baseOf(l)) >= l.step / 2;
      const changed = () => levers.some(moved);
      const draftValues = () => Object.fromEntries(levers.map((l) => [l.key, draftOf(l)]));
      const preview = h("div", { class: "bud-preview", "aria-live": "polite" });
      const setPreview = () => {
        const mine = packageOf(levers, draftValues(), Object.fromEntries(levers.map((l) => [l.key, baseOf(l)])), gdp);   // what this decision changes
        const all = packageOf(levers, draftValues(), {}, gdp);                                                             // against today's settings
        const stance = levers.filter((l) => l.signed).reduce((a, l) => a + (draftOf(l) - l.base) * l.scale, 0);
        const warn = packageWarning(all, stance, s.national);
        put(clear(preview),
          h("div", { class: "bud-line", text: mine.items.length ? packageLine(mine, gdp) : levers.some((l) => l.pending !== null) ? "No new change. The measures already announced start on 1 July." : "No change yet. Move a slider to see what it adds up to." }),
          Math.abs(all.federal) >= 0.05 ? h("div", { class: "dim small", text: `Budget balance: ${pct(b.budgetGDP)} of GDP now, roughly ${pct(b.budgetGDP - all.federal)} once everything announced has started, before the economy reacts.` }) : null,
          warn ? h("div", { class: "bud-warn", role: "note" }, h("b", null, "Warning. "), warn) : null);
      };
      out.push(
        budgetNote(),
        budgetTime ? h("div", { class: "ask", text: "It is Budget time: the May Budget is due before the clock moves on. Set your measures and deliver the Budget, or leave things as they are. Budget measures start on 1 July." }) : null,
        h("h3", { text: "Your measures" }),
        h("p", { class: "dim small", text: `Each slider is a change you make, not the total. Spending in "The books" above (${pct(b.spendingGDP)} of GDP) is the total. 1% of GDP is about ${dollars(1, gdp)} a year.` }),
        levers.map((l) => {
          const val = h("span", { class: "val", text: show(l, draftOf(l)) });
          const note = h("div", { class: "note" });
          const setNote = () => {
            const v = draftOf(l), parts = [`Now: ${level(l, l.current)}.`];
            if (l.pending !== null) parts.push(`From 1 July: ${level(l, l.pending)}.`);
            const d = (v - baseOf(l)) * l.scale, one = packageOf([l], { [l.key]: v }, { [l.key]: baseOf(l) }, gdp).items[0];
            put(clear(note), parts.join(" "), moved(l) ? h("span", { class: "chg", text: ` Your draft: ${level(l, v)}. That is ${l.signed ? `a change of ${signed(d, 1, "% of GDP")}` : `${d > 0 ? "a rise" : "a cut"} of ${num(Math.abs(d))} points`}${l.pending !== null ? " from the 1 July setting" : ""}, about ${dollars(one.push, gdp)} a year.` }) : "");
          };
          setNote();
          const temp = l.signed ? relief[l.key] * l.scale : 0;
          return h("div", { class: "lever" },
            h("div", { class: "top" }, h("label", { class: "name", for: "lv-" + l.key }, l.label, l.signed ? h("span", { class: "tag", text: "change" }) : h("span", { class: "tag", text: "rate" })), val),
            h("input", { type: "range", id: "lv-" + l.key, min: l.min, max: l.max, step: l.step, value: draftOf(l),
              onpointerdown: () => (st.dragging = true), onpointerup: () => (st.dragging = false),
              oninput: (e) => { st.draftFiscal[l.key] = +e.target.value; val.textContent = show(l, +e.target.value); setNote(); setPreview(); syncButtons(); } }),
            h("div", { class: "dim small", text: `${l.hint}${/\.$/.test(l.hint) ? "" : "."} ${l.effect}` }), note,
            Math.abs(temp) >= 0.05 ? h("div", { class: "note", text: `Of the setting now, ${signed(temp, 1, "% of GDP")} is temporary disaster or emergency help already running. It ends by itself; moving this slider below it ends it early.` }) : null);
        }));
      const apply = (when) => {
        const from = Object.fromEntries(levers.map((l) => [l.key, baseOf(l)])), changes = draftValues();
        const pk = packageOf(levers, changes, from, gdp);
        const lines = st.game.decideFiscal(changes, when);
        st.draftFiscal = {};
        st.budgetNote = { m: snap().month, when, budget: budgetTime, pk: lines.length ? pk : packageOf(levers, {}, {}, gdp), gdp };
        toast(lines.length ? (when === "budget" ? "Budget measures announced. They start on 1 July." : "Measures announced. They start this month.") : "No changes made.");
        renderAll(); politicsCheck(true);
      };
      const nowBtn = h("button", { id: "fiscalNow", title: "For emergencies: the measures take effect this month instead of waiting for 1 July", onclick: () => apply("now") }, "Start now, without waiting");
      const budBtn = h("button", { id: "fiscalBudget", class: budgetTime ? "primary" : "", onclick: () => apply("budget") }, budgetTime ? "Deliver the Budget" : "Hold for 1 July");
      const passBtn = budgetTime ? h("button", { id: "fiscalPass", onclick: () => { st.game.passBudget(); st.draftFiscal = {}; st.budgetNote = { m: snap().month, when: "budget", budget: true, pk: packageOf(levers, {}, {}, gdp), gdp }; toast("The Budget leaves settings as they are."); renderAll(); politicsCheck(true); scenarioCheck(true); } }, "No changes") : null;
      const resetBtn = h("button", { onclick: () => { st.draftFiscal = {}; renderDrawer(); } }, "Reset");
      function syncButtons() { const c = changed(); nowBtn.disabled = !c; resetBtn.disabled = !Object.keys(st.draftFiscal).length; if (!budgetTime) budBtn.disabled = !c; }
      syncButtons(); setPreview();
      out.push(preview,
        h("div", { class: "row" }, budBtn, passBtn, resetBtn),
        h("div", { class: "row bud-now" }, h("span", { class: "dim small", text: "In an emergency only:" }), nowBtn),
        h("p", { class: "dim small", text: "A Budget's measures start on 1 July, so firms and households have time to plan. Income tax scales and excise come later." }),
        sx.programmes());
    }
    out.push(h("h3", { text: "Recent announcements" }), newsList("treasury"));
    return out;
  }

  /** Budget night, after the decision: what was decided, what it adds up to and what to watch. Shown until the month moves on. */
  function budgetNote() {
    const n = st.budgetNote; if (!n || n.m !== snap().month) return null;
    const pk = n.pk, warn = pk.size === "big" ? packageWarning(pk, 0, snap().national) : null;
    return h("div", { class: "bud-done", id: "budgetNote", role: "status" },
      h("div", { class: "head" }, h("b", { text: n.budget ? (pk.items.length ? "Budget delivered" : "Budget delivered: no changes") : pk.items.length ? "Measures announced" : "No changes made" }),
        h("button", { class: "x", "aria-label": "Close", onclick: () => { st.budgetNote = null; renderDrawer(); } }, "×")),
      pk.items.length ? [h("div", { class: "k", text: n.when === "budget" ? "What you decided (starts on 1 July)" : "What you decided (starts this month)" }),
        h("ul", null, pk.items.map((i) => h("li", { text: i.text[0].toUpperCase() + i.text.slice(1) + "." }))),
        h("p", { text: packageLine(pk, n.gdp) }),
        warn ? h("p", { class: "bud-warn" }, h("b", null, "Warning. "), warn) : null]
        : h("p", { text: "Spending, payments and taxes stay as they are. The Budget balance will still move by itself as the economy does: in a slump tax falls and benefit payments rise." }),
      h("div", { class: "k", text: "What to watch" }),
      h("ul", null, watchList(pk).map((w) => h("li", { text: w }))));
  }

  // ------------------------------------------------------------------ right side: site, chart, news
  function openSide(v) { st.side = v; renderSide(); renderTop(); }
  function closeSide() {
    if (st.side?.type === "site") {
      oz.markers.selected = null;
      // Choosing a business flew the map in close. If the view is still there, go back out to the whole country,
      // so the player is not left zoomed in with every other label gone.
      const v = SITE_VIEW[st.side.id], c = oz.camera;
      if (v && c && c.goal && c.goalDist < 400) { const [x, z] = toXZ(v.lon, v.lat); if (Math.hypot(c.goal.x - x, c.goal.z - z) < 120) sx.lookHome(); }
    }
    st.side = null; renderSide(); renderTop();
  }
  function renderSide() {
    el.side.hidden = !st.side;
    if (!st.side) return;
    clear(el.side);
    if (st.side.type === "site") put(el.side, sitePanel(st.side.id));
    else if (st.side.type === "event") put(el.side, sx.eventPanel(st.side.key, (t) => head(t, closeSide)));
    else if (st.side.type === "politics") put(el.side, pui.panel((t) => head(t, closeSide)));
    else if (st.side.type === "news") put(el.side, head("News", closeSide), h("ul", { class: "log" }, st.game.news(0).slice(-60).reverse().map(newsItem)), st.game.news(0).length ? null : h("p", { class: "dim", text: "No news yet. Press Play." }));
    else {
      const I = IND[st.side.key], canvas = h("canvas", { class: "chart", role: "img", "aria-label": I.title });
      put(el.side, head(I.label, closeSide), h("p", { class: "dim small", text: I.title + "." }), canvas,
        h("div", { class: "tabs" }, INDICATORS.map((J) => h("button", { class: J.key === I.key ? "on" : "", onclick: () => openSide({ type: "chart", key: J.key }) }, J.label))));
      drawChart(canvas, st.game.history, I.key, { band: I.band, scale: I.scale, minSpan: I.minSpan });
    }
  }
  const COMMODITY = { ironOre: "Iron ore", coal: "Coal", lng: "LNG", gold: "Gold", lithium: "Lithium", wheat: "Wheat", barley: "Barley", beef: "Beef", lamb: "Lamb", wool: "Wool", cotton: "Cotton", wineBulk: "Bulk wine", oil: "Oil" };
  const against = (v) => (Math.abs(v - 100) < 0.5 ? "normal" : `${Math.abs(v - 100).toFixed(0)}% ${v > 100 ? "above" : "below"} normal`);
  const level = (x, words) => words[x < 0.33 ? 0 : x < 0.66 ? 1 : 2];
  function sitePanel(id) {
    const d = st.game.site(id), view = SITE_VIEW[id], site = SITES[id], w = d.region.weather, rows = [];
    const goodNews = new Set(st.game.events().filter((e) => e.tone === "good").map((e) => e.title));   // "Severe" is the wrong word for a windfall
    const row = (k, v) => rows.push(h("span", { text: k }), h("span", { class: "v", text: v }));
    row("Business borrowing rate (national)", pct(d.costs.financeRate, 2));
    row("Wage growth", pct(d.costs.wageGrowth));
    row(`Unemployment in ${d.region.state}`, pct(d.region.unemployment));
    row("Local confidence", `${Math.round(d.region.localConfidence)} (100 is normal)`);
    for (const [k, v] of Object.entries(d.commodity)) row(`${COMMODITY[k] || k} price`, against(v));
    if (d.trade && d.trade.liveExport) row("Live export out of Darwin", d.trade.liveExport.open ? `Demand ${against(d.trade.liveExport.demand)}` : "Suspended");
    row("Rain across the region", w.rainfallAnomaly > 0.25 ? "Wetter than usual" : w.rainfallAnomaly < -0.25 ? "Drier than usual" : "About normal");
    row("Soil moisture", level(w.soilMoisture, ["Dry", "Fair", "Good"]));
    if (w.fireDanger > 0.05) row("Fire danger", level(w.fireDanger, ["Low", "High", "Extreme"]));
    if (w.cycloneRisk > 0.05) row("Cyclone risk", level(w.cycloneRisk, ["Low", "Raised", "High"]));
    if ("snowDepth" in w) row("Snow", w.snowDepth < 0.05 ? "None" : level(w.snowDepth, ["Thin cover", "Good cover", "Deep"]));
    if (d.costs.waterAllocation) row("Murray water allocation", `${Math.round(d.costs.waterAllocation.murray)}%`);
    if (site.kind === "hospitality" || site.kind === "developer") row("Visitors", against(d.region.tourism.domestic));
    return [
      head(`${view.icon} ${site.title}`, closeSide),
      h("p", { class: "dim", text: `${site.town}, ${site.area} (${site.state}). ${view.what}.` }),
      h("h3", { text: `What this business faces in ${st.game.dateLabel}` }),
      h("div", { class: "kv" }, rows),
      d.shocks.length ? [h("h3", { text: "Events under way" }), h("ul", { class: "log" }, d.shocks.map((x) => h("li", null, h("div", { class: "hl", text: x.title }), h("div", { class: "why", text: goodNews.has(x.title) ? `Good news, ${x.stage === "active" ? "under way" : x.stage}.` : `${x.severity[0].toUpperCase() + x.severity.slice(1)}, ${x.stage}.` }))))] : null,
      id === "kurrajong" ? farmPanel(st.game, { onPlay: () => farm.open() }) : id === "mountainside" ? mountainPanel(st.game, { onPlay: () => mountain.open() }) : id === "station" ? stationPanel(st.game, { onPlay: () => station.open() }) : [
        sx.managerBlock(id),
        h("p", { class: "dim small", text: "You cannot play this business yet; its own game comes later. It still feels every rate, price and season listed above." }),
      ],
    ];
  }
  window.addEventListener("oz:site", (e) => { if (e.detail) openSide({ type: "site", id: e.detail.id }); else if (st.side?.type === "site") { st.side = null; renderSide(); } });

  // ------------------------------------------------------------------ bottom bar
  function renderBottom() {
    if (!st.game) return;
    const g = gate(), s = snap();
    const up = st.game.comingUp()[0];
    const n = st.lastNews;
    put(clear(el.bottom), 
      h("button", { id: "play", class: "primary", title: "Enter", onclick: () => decideOrPlay() }, g ? "Decide" : st.playing ? "❚❚ Pause" : "▶ Play"),
      h("button", { id: "step", title: "Advance one month", disabled: st.playing, onclick: () => stepOnce() }, "+1 month"),
      h("div", { class: "seg", role: "group", "aria-label": "Speed" }, SPEEDS.map((sp, i) => h("button", { class: i === st.speed ? "on" : "", onclick: () => { st.speed = i; if (st.playing) setPlaying(true); else renderBottom(); } }, sp.label))),
      h("div", { id: "next", text: g ? (g.shock ? `${g.title}: your response is needed` : g.seat === "rba" ? "Waiting for the Governor" : "Waiting for the Treasurer") : `${up.label} ${inMonths(up.inMonths)}` + (s.provisional ? "" : " · quarter confirmed") }),
      h("button", { id: "ticker", title: "Open the news", onclick: () => (st.side?.type === "news" ? closeSide() : openSide({ type: "news" })) },
        sx.tickerContent() || (n ? [h("span", { class: "src", text: srcLabel(n.source) }), n.headline] : h("span", { class: "dim", text: "News appears here as the months pass." }))),
      h("button", { id: "observeBtn", class: st.observe ? "on" : "", title: "Both seats on autopilot, with the story explained as it happens", onclick: () => { sx.setObserve(!st.observe); renderAll(); if (st.observe) setPlaying(true); } }, st.observe ? "Observing" : "Observe"),
      h("div", { class: "seg", role: "group", "aria-label": "Map lens" }, LENSES.map((L) => h("button", { class: L.id === st.lens ? "on" : "", title: L.title || "The painted map", onclick: () => { st.lens = L.id; lens.set(L.id, snap()); renderBottom(); } }, L.label))),
      h("button", { id: "eventsBtn", "aria-expanded": st.console ? "true" : "false", onclick: () => { st.console = !st.console; sx.consolePanel(); } }, "Events"));
    renderLegend();
  }
  /** The key to a map lens: what the colours stand for, drawn just above the lens buttons. */
  function renderLegend() {
    document.getElementById("lensKey")?.remove();
    const k = st.lens !== "off" && lens.legend; if (!k) return;
    put(document.body, h("div", { id: "lensKey", class: "hub", role: "note", "aria-label": `Map key: ${k.title}` },
      h("div", { class: "t", text: k.title }),
      h("div", { class: "bar", style: `background:linear-gradient(90deg, ${k.stops.join(", ")})` }),
      h("div", { class: "ends" }, h("span", { text: k.lo }), h("span", { text: k.hi }))));
  }
  function decideOrPlay() { const g = gate(); if (g && g.shock) sx.ask(); else if (g) openDrawer(g.seat); else setPlaying(!st.playing); }

  // ------------------------------------------------------------------ welcome and saves
  // The title screen: the Commonwealth painting drifting behind the title, with the choices on a card below.
  // The painting and the title are built once; only the card is redrawn when a setting is flipped.
  let welcomeCard = null, mapRest = 0;
  function closeWelcome() { el.welcome.hidden = true; clearTimeout(mapRest); if (!anyFrame() && !overview.isOpen) oz.paused = false; }
  function showWelcome(canCancel) {
    setPlaying(false);
    if (overview.isOpen) overview.close();
    const start = (seats, observe) => { newGame({ seats, difficulty: setup.difficulty, events: setup.events, mode: setup.mode, seed: urlSeed() }); closeWelcome(); sx.setObserve(!!observe); renderAll(); goalBar.pulse(); if (observe) setPlaying(true); };
    const seg = (label, opts, cur, set) => h("div", { class: "row" }, h("span", { class: "small", text: label }), h("div", { class: "seg" }, opts.map(([k, t, tip]) => h("button", { class: k === cur ? "on" : "", title: tip || "", onclick: () => { set(k); showWelcome(canCancel); } }, t))));
    const choice = (t, s, seats, observe) => h("button", { onclick: () => start(seats, observe) }, h("span", { class: "t", text: t }), h("span", { class: "s", text: s }));
    const mode = (k, icon, t, s) => h("button", { class: setup.mode === k ? "on" : "", "aria-pressed": String(setup.mode === k), onclick: () => { setup.mode = k; showWelcome(canCancel); } }, h("span", { class: "mi", "aria-hidden": "true" }, icon), h("span", { class: "t", text: t }), h("span", { class: "s", text: s }));
    const modes = () => [
      mode("campaign", "🗳", "Campaign", "Your goal: win the May 2030 election, then two more. Voters, polls, a rival party and a report card at the end."),
      mode("scenario", "📜", "Scenarios", "Six real crises and booms, from 2005 to 2025. Can you do as well as Australia did?"),
      mode("sandbox", "🧭", "Sandbox", "No finish line. Experiment, set off events, and chase your longest run of good months.")];
    if (!welcomeCard) {
      welcomeCard = h("div", { class: "card", role: "dialog", "aria-label": "Start a game" });
      put(clear(el.welcome), h("div", { class: "title-art", "aria-hidden": "true" }), h("div", { class: "title-shade", "aria-hidden": "true" }),
        h("div", { class: "title-head" }, h("div", { class: "tk", text: "The Commonwealth of Australia" }), h("h1", { text: "OzBot" }), h("p", { class: "tag", text: "Steer the economy. Back the businesses. Weather the storms." })),
        welcomeCard);
    }
    const brief = setup.mode === "scenario" && setup.scenario;
    el.welcome.classList.toggle("briefing", !!brief);
    welcomeCard.classList.toggle("sc-brief", !!brief);
    if (brief) {
      put(clear(welcomeCard), scui.briefing(setup.scenario, { seed: setup.scenarioSeed ?? urlSeed(), back: () => { setup.scenario = null; showWelcome(canCancel); } }),
        canCancel ? h("div", { class: "row", style: "justify-content:flex-end;margin-top:8px" }, h("button", { id: "welcomeBack", onclick: closeWelcome }, "Continue my game")) : null);
    } else if (setup.mode === "scenario") {
      put(clear(welcomeCard),
        h("div", { class: "modes", role: "group", "aria-label": "Kind of game" }, modes()),
        scui.tiles((id) => { setup.scenario = id; setup.scenarioSeed = undefined; showWelcome(canCancel); }),
        canCancel ? h("div", { class: "wl-foot" }, h("span"), h("button", { class: "primary", id: "welcomeBack", onclick: closeWelcome }, "Continue my game")) : null);
    } else put(clear(welcomeCard),
      h("div", { class: "modes", role: "group", "aria-label": "Kind of game" }, modes()),
      h("p", { text: `Australia, January 2027. The cash rate (the interest rate the Reserve Bank sets) is 4.85%, inflation is close to 4% and unemployment is 4.8%. A good month has inflation at 2 to 3%, unemployment at ${GOAL.maxUnemployment}% or lower and government debt at ${GOAL.maxDebt}% of GDP or less. Choose your seat. You can swap seats at any time.` }),
      h("div", { class: "choices" },
        choice("Reserve Bank Governor", "Set the cash rate at eight meetings a year. An autopilot Treasurer runs the Budget.", { rba: "player", treasurer: "auto" }),
        choice("Treasurer", "Deliver the Budget each May (you are asked as April ends) and act in emergencies. An autopilot Board sets rates.", { rba: "auto", treasurer: "player" }),
        choice("Both seats", "Run rates and the Budget together.", { rba: "player", treasurer: "player" }),
        choice("Observe", "Everything on autopilot. Watch the country run, with each event explained as it happens.", { rba: "auto", treasurer: "auto" }, true)),
      h("div", { class: "wl-foot" },
        h("div", { class: "setup" },
          seg("Random events", [[true, "On", "Fires, floods, booms and busts arrive on their own"], [false, "Off", "A quiet world. You can still set events off by hand."]], setup.events, (v) => (setup.events = v)),
          seg("How rough", Object.entries(DIFFICULTY).map(([k, v]) => [k, v.label, v.note]), setup.difficulty, (v) => (setup.difficulty = v))),
        canCancel ? h("button", { class: "primary", id: "welcomeBack", onclick: closeWelcome }, "Continue my game") : null));
    if (el.welcome.hidden) {
      el.welcome.hidden = false;
      // the map need not draw behind the painting; give it a few seconds first so its first frames are done before the game starts
      clearTimeout(mapRest); mapRest = setTimeout(() => { if (!el.welcome.hidden) oz.paused = true; }, canCancel ? 600 : 5000);
    }
  }
  /** ?seed=N in the address names the world, for the first game and for every game begun from the welcome card. */
  const urlSeed = () => { const n = +new URLSearchParams(location.search).get("seed"); return Number.isFinite(n) && n > 0 ? n : undefined; };
  /** Begin a scenario (hub/scenarios/) in the seat it was written for, or with both seats on autopilot to watch. */
  function startScenario(id, { seed, observe } = {}) {
    newGame({ scenario: id, seed: seed || undefined, seats: observe ? { rba: "auto", treasurer: "auto" } : scenarioSeats(SCENARIO_BY_ID[id]).seats });
    closeWelcome(); sx.setObserve(!!observe); renderAll(); goalBar.pulse(); if (observe) setPlaying(true);
  }
  function newGame(opts) {
    const seed = opts.seed ?? (Date.now() % 1000000);
    adopt(new HubGame(opts.scenario ? { seed, seats: opts.seats, scenario: opts.scenario } : { seed, seats: opts.seats, difficulty: opts.difficulty, events: opts.events, mode: opts.mode }));
    st.placeholder = false;
    // "?new" and "?scenario=" have done their job. Left in the address, a reload or the Back button would ask for a new game again.
    try { const u = new URL(location.href); if (u.searchParams.has("new") || u.searchParams.has("scenario")) { for (const k of ["new", "scenario", "seat"]) u.searchParams.delete(k); if (opts.scenario) u.searchParams.delete("seed"); history.replaceState(history.state, "", u); } } catch (e) { /* the address stays as it is */ }
    autosave();
  }
  function adopt(game) {
    clearTimeout(st.timer);
    if (farm.isOpen) farm.close();
    if (mountain.isOpen) mountain.finish();
    if (st.engine) game.attachMountain(st.engine); else if (st.engineFailed) game.mountainFailed = true;
    if (station.isOpen) station.close();
    Object.assign(st, { game, playing: false, drawer: null, side: null, draftRate: null, draftFiscal: {}, budgetNote: null, lastNews: game.news(0).filter((n) => n.major).pop() || null });
    oz.markers.selected = null;
    politicsCheck(false); scenarioCheck(false);
    strip.reset(game);
    onMonth(); sx.reset(); renderAll();
    const g = gate(); if (g && g.shock) sx.ask(); else if (g) openDrawer(g.seat);
  }
  function saveFile() {
    const a = h("a", { href: URL.createObjectURL(new Blob([JSON.stringify(sealSave(st.game.serialize()))], { type: "application/json" })), download: `ozbot-${snap().date}.json` });
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast("Game saved to your downloads folder.");
  }
  function loadFile() {
    const inp = h("input", { type: "file", accept: ".json,application/json" });
    inp.addEventListener("change", async () => {
      try { adopt(HubGame.load(JSON.parse(await inp.files[0].text()))); st.placeholder = false; autosave(); toast(`Loaded. It is ${st.game.dateLabel}.`); }
      catch (e) { toast("That file is not an OzBot save this version can read."); }
    });
    inp.click();
  }

  function renderAll() { renderTop(); renderSeats(); if (!st.dragging) renderDrawer(); renderSide(); renderBottom(); goalBar.update(); overview.refresh(); syncDuck(); }

  // ------------------------------------------------------------------ keys
  let px = null, py = null;
  window.addEventListener("pointermove", (e) => { if (e.pointerType !== "touch") { px = e.clientX; py = e.clientY; } }, { passive: true });
  document.addEventListener("pointerleave", () => { px = py = null; });
  function spaceClick() {
    const x = px ?? window.innerWidth / 2, y = py ?? window.innerHeight / 2, target = document.elementFromPoint(x, y);
    if (!target) return;
    const cam = window.oz && window.oz.camera;
    if (target.id === "c" && cam && cam.onClick) { cam.onClick(cam._ndc({ clientX: x, clientY: y })); return; }
    (target.closest("button, a, [role='button'], .lbl-site") || target).click();
  }
  window.addEventListener("keydown", (e) => {
    const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement;
    const k = e.key.toLowerCase();
    // the map prototype's own H (hide panels) and T (free-running clock) keys do not apply inside the hub
    if (k === "h" || k === "t") { e.stopPropagation(); return; }
    if (typing || !st.game || !el.welcome.hidden || farm.isOpen || mountain.isOpen || station.isOpen) return;
    if (!el.election.hidden) return;              // election night keeps the keys until it is dismissed
    // O opens and closes State of the Nation (no map or camera control uses O)
    if (k === "o" && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat) { e.preventDefault(); overview.toggle(); return; }
    if (e.key === "Escape" && overview.isOpen) { overview.close(); return; }
    // Enter plays the month; Space clicks whatever is under the pointer (the same on every map in OzBot, hub/nav/oz-nav.js)
    if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement) && !(e.target instanceof HTMLAnchorElement)) { e.preventDefault(); decideOrPlay(); }
    // While a response card is up, Space does not click under the pointer: the card appears wherever the pointer
    // happens to be, and a press meant for the clock must not answer a costly question. (Tab and Enter, or a click, choose.)
    if (e.key === " " && !(e.target instanceof HTMLButtonElement) && !e.repeat) { e.preventDefault(); if (el.decision.hidden) spaceClick(); }
    if (e.key === "Escape") {
      const help = document.getElementById("help"), adv = window.advisors;
      if (st.menu) { st.menu = false; renderMenu(); }
      else if (help && help.style.display !== "none") help.style.display = "none";
      else if (adv && adv.st.panel) adv.closePanel();
      else if (sx.escape()) { /* closed a popup */ }
      else if (st.side) closeSide(); else if (st.drawer) closeDrawer();
      else if (adv && adv.escape) adv.escape();
    }
  }, true);
  window.addEventListener("beforeunload", autosaveClosing);
  window.addEventListener("pagehide", autosaveClosing);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") autosave(); });
  window.addEventListener("resize", () => { if (st.side?.type === "chart") renderSide(); });

  // ------------------------------------------------------------------ boot
  const params = new URLSearchParams(location.search);
  // A game is on the board at once, so nothing on the page ever finds the hub empty; the autosave, read in the
  // background, replaces it a moment later. The welcome card waits for that answer so it cannot flash up first.
  adopt(new HubGame({ seed: +params.get("seed") || 2027, events: !params.has("quiet") })); st.placeholder = true;
  function boot(saved) {
    let resumed = false;
    if (saved) { try { adopt(HubGame.load(saved)); st.placeholder = false; resumed = true; toast(`Welcome back. It is ${st.game.dateLabel}. Press Play to carry on.`, 5000); } catch (e) { /* an old or broken save: start fresh */ } }
    // a scenario link opens that scenario's briefing; a saved game waits underneath, untouched until Start is pressed
    if (scui.link) { setup.mode = "scenario"; setup.scenario = scui.link.id; setup.scenarioSeed = scui.link.seed ?? undefined; showWelcome(resumed); el.toast.style.opacity = 0; }
    else if (!resumed) showWelcome(false);
    st.booted = true;
    return resumed;
  }
  const loaded = params.has("new") ? Promise.resolve(boot(null)) : store.read().then(boot, () => boot(null));

  // Jindabyne's engine is big, so it loads once the map is up. Months played before it arrives are caught up.
  loadMountainEngine().then(
    (engine) => { st.engine = engine; if (st.game) { st.game.attachMountain(engine); if (st.side?.type === "site") renderSide(); } },
    (err) => { console.warn(err); st.engineFailed = true; if (st.game) { st.game.mountainFailed = true; if (st.side?.type === "site") renderSide(); } });

  // for tests and the console
  window.hub = { scenarios: scui, startScenario, st, store, loaded, strip, farm, mountain, station, fx, sx, overview, goalBar, radio, politics: pui, report: pui.report, get game() { return st.game; }, step: stepOnce, setPlaying, openDrawer, openSide, newGame, renderAll, lens };
}
