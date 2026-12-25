// The hub screen: top indicators, the two seats, the drawers, the clock and the news. It reads the
// game (hub/game.js) and the map's public hooks (window.oz), and owns no economics of its own.
import { HubGame, RBA_STANCES, TREASURER_STYLES, DIFFICULTY, SITES } from "../game.js";
import { SITE_VIEW } from "../pre.js";
import { h, put, clear, num, pct, signed, cents, dateLabel, monthAfter, inMonths } from "./dom.js";
import { drawChart } from "./chart.js";
import { Lens, LENSES } from "./lens.js";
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
import { createGoalBar, mountRadio, showElection } from "./chrome.js";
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
      region: (r) => flyRegion(r),
    },
  });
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
    electionCheck(true);
  }
  /** The campaign's election: the result is shown once, on the night. A save already past it just notes that it was held. */
  function electionCheck(live) {
    const g = st.game, s = g.goal();
    if (s.mode !== "campaign" || !s.over || g.goalInfo.seen) return;
    g.goalInfo.seen = true;
    if (!live || s.date !== GOAL.election || anyFrame()) return;
    const resume = st.playing; st.playing = false; clearTimeout(st.timer);
    if (overview.isOpen) overview.close();
    showElection(el.election, g, s, { onClose: () => { syncDuck(); autosave(); renderAll(); if (resume && !gate()) setPlaying(true); }, onNew: () => showWelcome(true) });
    syncDuck();
  }
  const farm = createFarmScreen({
    game: () => st.game, toast,
    afterMonth: (r) => { if (r.blocked) return; afterStep(r); renderAll(); },
    changed: () => { fx.setPaused(farm.isOpen); if (farm.isOpen) setPlaying(false); else { autosave(); renderAll(); } },
  });
  const mountain = createMountainScreen({
    game: () => st.game, toast,
    afterMonth: (r) => { if (r.blocked) return; afterStep(r); renderAll(); },
    changed: () => { fx.setPaused(mountain.isOpen); if (mountain.isOpen) setPlaying(false); else { autosave(); renderAll(); } },
  });
  const station = createStationScreen({
    game: () => st.game, toast,
    afterMonth: (r) => { if (r.blocked) return; afterStep(r); renderAll(); },
    changed: () => { fx.setPaused(station.isOpen); if (station.isOpen) setPlaying(false); else { autosave(); renderAll(); } },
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
      return h("button", { class: "ind" + (I.minor ? " minor" : "") + (st.side?.type === "chart" && st.side.key === I.key ? " sel" : ""), title: I.title + ". Click for the chart.", onclick: () => openSide({ type: "chart", key: I.key }) },
        h("span", { class: "k" }, light ? h("i", { class: "lamp " + light, "aria-hidden": "true" }) : null, I.label),
        h("span", { class: "v" }, I.show(v), moved ? h("span", { class: "d", text: (d > 0 ? "▲" : "▼") + Math.abs(d).toFixed(dp) }) : null));
    }));
    renderMenu();
  }
  function renderMenu() {
    document.getElementById("menu")?.remove();
    if (!st.menu) return;
    const item = (label, fn) => h("button", { onclick: () => { st.menu = false; renderMenu(); fn(); } }, label);
    put(document.body, h("div", { id: "menu", class: "hub" },
      item("New game", () => showWelcome(true)),
      item("State of the Nation", () => overview.open()),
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
        g?.shock && g.seat === "treasurer" ? `Your response is needed: ${g.title}.` : s.seats.treasurer === "player" ? (g?.seat === "treasurer" ? "Your Budget is needed." : s.budget.pendingBudget ? "Budget measures start on 1 July." : "Budget in May. Emergency measures any time.") : `${TREASURER_STYLES[s.seats.treasurerStyle].label} Treasurer.`,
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
  const newsItem = (x) => h("li", null, h("div", { class: "when", text: `${dateLabel(x.date)} · ${x.source}` }), h("div", { class: "hl", text: x.headline }), x.why ? h("div", { class: "why", text: x.why }) : null);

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
      const lodged = s.seats.pendingCash;
      out.push(
        g?.seat === "rba" ? h("div", { class: "ask", text: `The Board meets in ${meeting}. Set the cash rate, then confirm, and the clock can move on.` }) : null,
        h("h3", { text: `Your decision for the ${meeting} meeting` }),
        h("div", { class: "rate" }, bump(-0.25), bump(-0.05), h("div", { class: "big", id: "draftRate", text: pct(draft, 2) }), bump(0.05), bump(0.25)),
        h("p", { class: "small", text: Math.abs(diff) < 0.001 ? "No change from today's rate." : `${diff > 0 ? "A rise" : "A cut"} of ${Math.abs(diff).toFixed(2)} points from ${pct(cash, 2)}.` }),
        h("div", { class: "advice" }, h("div", { text: `Staff advice: ${pct(adv.rate, 2)}.` }), h("div", { class: "dim small", text: adv.why })),
        h("div", { class: "row" },
          h("button", { class: "primary", id: "confirmRate", onclick: () => { const r = st.game.decideRate(draft); st.draftRate = null; toast(`Decision lodged for ${meeting}: ${pct(r, 2)}.`); renderAll(); } }, lodged !== null && Math.abs(lodged - draft) < 0.001 ? "Decision lodged" : "Confirm decision"),
          h("button", { onclick: () => { st.draftRate = adv.rate; renderDrawer(); } }, "Use staff advice"),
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
        h("p", { class: "dim small", text: "Brings down a Budget each May that starts on 1 July, sends emergency help when the economy shrinks sharply, and answers disasters as they come." }),
        st.game.shocks.programs.length ? h("p", { class: "dim small", text: "Standing programmes funded: " + st.game.shocks.programs.length + "." }) : null);
    } else {
      const budgetTime = g?.seat === "treasurer";
      const levers = st.game.fiscal();
      const draftOf = (l) => st.draftFiscal[l.key] ?? l.pending ?? l.current;
      const show = (l, v) => (l.signed ? signed((v - l.base) * l.scale, 1, "% of GDP") : pct(v * l.scale, 1));
      const changed = () => levers.some((l) => Math.abs(draftOf(l) - (l.pending ?? l.current)) >= l.step / 2);
      out.push(
        budgetTime ? h("div", { class: "ask", text: "It is Budget time. Set your measures and deliver the Budget, or leave things as they are. Budget measures start on 1 July." }) : null,
        h("h3", { text: "Your measures" }),
        levers.map((l) => {
          const val = h("span", { class: "val", text: show(l, draftOf(l)) });
          const note = h("div", { class: "note" });
          const setNote = () => {
            const v = draftOf(l), parts = [`Now ${show(l, l.current)}.`];
            if (l.pending !== null) parts.push(`From 1 July ${show(l, l.pending)}.`);
            put(clear(note), parts.join(" "), Math.abs(v - (l.pending ?? l.current)) >= l.step / 2 ? h("span", { class: "chg", text: ` Your change: ${show(l, v)}.` }) : "");
          };
          setNote();
          return h("div", { class: "lever" },
            h("div", { class: "top" }, h("label", { class: "name", for: "lv-" + l.key, text: l.label }), val),
            h("input", { type: "range", id: "lv-" + l.key, min: l.min, max: l.max, step: l.step, value: draftOf(l),
              onpointerdown: () => (st.dragging = true), onpointerup: () => (st.dragging = false),
              oninput: (e) => { st.draftFiscal[l.key] = +e.target.value; val.textContent = show(l, +e.target.value); setNote(); syncButtons(); } }),
            h("div", { class: "dim small", text: l.hint }), note);
        }));
      const apply = (when) => {
        const changes = Object.fromEntries(levers.map((l) => [l.key, draftOf(l)]));
        const lines = st.game.decideFiscal(changes, when);
        st.draftFiscal = {};
        toast(lines.length ? (when === "budget" ? "Budget measures announced. They start on 1 July." : "Measures announced. They start this month.") : "No changes made.");
        renderAll();
      };
      const nowBtn = h("button", { id: "fiscalNow", onclick: () => apply("now") }, "Start now");
      const budBtn = h("button", { id: "fiscalBudget", class: budgetTime ? "primary" : "", onclick: () => apply("budget") }, budgetTime ? "Deliver the Budget" : "Hold for 1 July");
      const passBtn = budgetTime ? h("button", { id: "fiscalPass", onclick: () => { st.game.passBudget(); st.draftFiscal = {}; toast("The Budget leaves settings as they are."); renderAll(); } }, "No changes") : null;
      const resetBtn = h("button", { onclick: () => { st.draftFiscal = {}; renderDrawer(); } }, "Reset");
      function syncButtons() { const c = changed(); nowBtn.disabled = !c; resetBtn.disabled = !Object.keys(st.draftFiscal).length; if (!budgetTime) budBtn.disabled = !c; }
      syncButtons();
      out.push(h("div", { class: "row" }, budBtn, nowBtn, passBtn, resetBtn),
        h("p", { class: "dim small", text: "\"Start now\" is for emergencies and takes effect this month. Income tax scales and excise come later." }),
        sx.programmes());
    }
    out.push(h("h3", { text: "Recent announcements" }), newsList("treasury"));
    return out;
  }

  // ------------------------------------------------------------------ right side: site, chart, news
  function openSide(v) { st.side = v; renderSide(); renderTop(); }
  function closeSide() {
    if (st.side?.type === "site") oz.markers.selected = null;
    st.side = null; renderSide(); renderTop();
  }
  function renderSide() {
    el.side.hidden = !st.side;
    if (!st.side) return;
    clear(el.side);
    if (st.side.type === "site") put(el.side, sitePanel(st.side.id));
    else if (st.side.type === "event") put(el.side, sx.eventPanel(st.side.key, (t) => head(t, closeSide)));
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
    const row = (k, v) => rows.push(h("span", { text: k }), h("span", { class: "v", text: v }));
    row("Borrowing rate", pct(d.costs.financeRate, 2));
    row("Wage growth", pct(d.costs.wageGrowth));
    row(`Unemployment in ${d.region.state}`, pct(d.region.unemployment));
    row("Local confidence", `${Math.round(d.region.localConfidence)} (100 is normal)`);
    for (const [k, v] of Object.entries(d.commodity)) row(`${COMMODITY[k] || k} price`, against(v));
    if (d.trade && d.trade.liveExport) row("Live export out of Darwin", d.trade.liveExport.open ? `Demand ${against(d.trade.liveExport.demand)}` : "Suspended");
    row("Rain", w.rainfallAnomaly > 0.25 ? "Wetter than usual" : w.rainfallAnomaly < -0.25 ? "Drier than usual" : "About normal");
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
      d.shocks.length ? [h("h3", { text: "Events under way" }), h("ul", { class: "log" }, d.shocks.map((x) => h("li", null, h("div", { class: "hl", text: x.title }), h("div", { class: "why", text: `${x.severity[0].toUpperCase() + x.severity.slice(1)}, ${x.stage}.` }))))] : null,
      id === "kurrajong" ? farmPanel(st.game, { onPlay: () => farm.open() }) : id === "mountainside" ? mountainPanel(st.game, { onPlay: () => mountain.open() }) : id === "station" ? stationPanel(st.game, { onPlay: () => station.open() }) : [
        sx.managerBlock(id),
        h("h3", { text: "Play this business" }),
        h("button", { disabled: true }, "Enter"),
        h("p", { class: "dim small", text: `Not connected yet. It opens in milestone ${view.milestone}. The numbers above are what it will be handed each month.` }),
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
        sx.tickerContent() || (n ? [h("span", { class: "src", text: n.source }), n.headline] : h("span", { class: "dim", text: "News appears here as the months pass." }))),
      h("button", { id: "observeBtn", class: st.observe ? "on" : "", title: "Both seats on autopilot, with the story explained as it happens", onclick: () => { sx.setObserve(!st.observe); renderAll(); if (st.observe) setPlaying(true); } }, st.observe ? "Observing" : "Observe"),
      h("div", { class: "seg", role: "group", "aria-label": "Map lens" }, LENSES.map((L) => h("button", { class: L.id === st.lens ? "on" : "", title: L.title || "The painted map", onclick: () => { st.lens = L.id; lens.set(L.id, snap()); renderBottom(); } }, L.label))),
      h("button", { id: "eventsBtn", "aria-expanded": st.console ? "true" : "false", onclick: () => { st.console = !st.console; sx.consolePanel(); } }, "Events"));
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
    const start = (seats, observe) => { newGame({ seats, difficulty: setup.difficulty, events: setup.events, mode: setup.mode }); closeWelcome(); sx.setObserve(!!observe); renderAll(); goalBar.pulse(); if (observe) setPlaying(true); };
    const seg = (label, opts, cur, set) => h("div", { class: "row" }, h("span", { class: "small", text: label }), h("div", { class: "seg" }, opts.map(([k, t, tip]) => h("button", { class: k === cur ? "on" : "", title: tip || "", onclick: () => { set(k); showWelcome(canCancel); } }, t))));
    const choice = (t, s, seats, observe) => h("button", { onclick: () => start(seats, observe) }, h("span", { class: "t", text: t }), h("span", { class: "s", text: s }));
    const mode = (k, icon, t, s) => h("button", { class: setup.mode === k ? "on" : "", "aria-pressed": String(setup.mode === k), onclick: () => { setup.mode = k; showWelcome(canCancel); } }, h("span", { class: "mi", "aria-hidden": "true" }, icon), h("span", { class: "t", text: t }), h("span", { class: "s", text: s }));
    if (!welcomeCard) {
      welcomeCard = h("div", { class: "card", role: "dialog", "aria-label": "Start a game" });
      put(clear(el.welcome), h("div", { class: "title-art", "aria-hidden": "true" }), h("div", { class: "title-shade", "aria-hidden": "true" }),
        h("div", { class: "title-head" }, h("div", { class: "tk", text: "The Commonwealth of Australia" }), h("h1", { text: "OzBot" }), h("p", { class: "tag", text: "Steer the economy. Back the businesses. Weather the storms." })),
        welcomeCard);
    }
    put(clear(welcomeCard),
      h("div", { class: "modes", role: "group", "aria-label": "Kind of game" },
        mode("campaign", "🗳", "Campaign", `Your goal: deliver ${GOAL.need} good months before the May 2030 election.`),
        mode("sandbox", "🧭", "Sandbox", "No finish line. Experiment, set off events, and chase your longest run of good months.")),
      h("p", { text: "Australia, January 2027. The cash rate is 4.85%, inflation is close to 4% and unemployment is 4.8%. A good month has inflation at 2 to 3%, unemployment at 5% or lower and debt under 45% of GDP. Choose your seat. You can swap seats at any time." }),
      h("div", { class: "choices" },
        choice("Reserve Bank Governor", "Set the cash rate at eight meetings a year. An autopilot Treasurer runs the Budget.", { rba: "player", treasurer: "auto" }),
        choice("Treasurer", "Bring down the Budget each May and act in emergencies. An autopilot Board sets rates.", { rba: "auto", treasurer: "player" }),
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
  function newGame(opts) {
    const seed = opts.seed ?? (Date.now() % 1000000);
    adopt(new HubGame({ seed, seats: opts.seats, difficulty: opts.difficulty, events: opts.events, mode: opts.mode }));
    st.placeholder = false;
    // "?new" has done its job. Left in the address, a reload or the Back button would ask for a new game again.
    try { const u = new URL(location.href); if (u.searchParams.has("new")) { u.searchParams.delete("new"); history.replaceState(history.state, "", u); } } catch (e) { /* the address stays as it is */ }
    autosave();
  }
  function adopt(game) {
    clearTimeout(st.timer);
    if (farm.isOpen) farm.close();
    if (mountain.isOpen) mountain.finish();
    if (st.engine) game.attachMountain(st.engine); else if (st.engineFailed) game.mountainFailed = true;
    if (station.isOpen) station.close();
    Object.assign(st, { game, playing: false, drawer: null, side: null, draftRate: null, draftFiscal: {}, lastNews: game.news(0).filter((n) => n.major).pop() || null });
    oz.markers.selected = null;
    el.election.hidden = true; electionCheck(false);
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
    if (e.key === " " && !(e.target instanceof HTMLButtonElement) && !e.repeat) { e.preventDefault(); spaceClick(); }
    if (e.key === "Escape") { if (st.menu) { st.menu = false; renderMenu(); } else if (sx.escape()) { /* closed a popup */ } else if (st.side) closeSide(); else if (st.drawer) closeDrawer(); }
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
    if (!resumed) showWelcome(false);
    st.booted = true;
    return resumed;
  }
  const loaded = params.has("new") ? Promise.resolve(boot(null)) : store.read().then(boot, () => boot(null));

  // Jindabyne's engine is big, so it loads once the map is up. Months played before it arrives are caught up.
  loadMountainEngine().then(
    (engine) => { st.engine = engine; if (st.game) { st.game.attachMountain(engine); if (st.side?.type === "site") renderSide(); } },
    (err) => { console.warn(err); st.engineFailed = true; if (st.game) { st.game.mountainFailed = true; if (st.side?.type === "site") renderSide(); } });

  // for tests and the console
  window.hub = { st, store, loaded, strip, farm, mountain, station, fx, sx, overview, goalBar, radio, get game() { return st.game; }, step: stepOnce, setPlaying, openDrawer, openSide, newGame, renderAll, lens };
}
