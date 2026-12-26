// The advisory team on the hub's screen: a dock with the adviser in 3D, a speech bubble, and the team
// panel (briefings, lessons, questions, team). It only reads the hub through window.hub and window.oz,
// the same hooks the tests use, so hub/ui/ui.js does not know it exists.
import { h, put, clear } from "../ui/dom.js";
import { TEAM, BY_ID } from "./team.js";
import { briefings, QUESTIONS } from "./tips.js";
import { LESSONS, progress, nextLesson } from "./lessons.js";
import { PORTRAITS } from "./portraits.js";

const STORE = "ozbot.advisors.v1";
const LEVEL = { urgent: "Alert", watch: "Watch", good: "Good news", info: "Briefing" };
/** "Needs you" is kept for a decision the player really owes (tips.js marks those `needs`); other urgent news is an alert. */
const levelWord = (t) => (t.needs ? "Needs you" : LEVEL[t.level]);
const EMOTES = [["bow", "Bow"], ["cheer", "Cheer"], ["argue", "Argue"], ["dance", "Dance"], ["shuffle", "Shuffle"], ["flop", "Faint"]];

export function startAdvisors({ hub, oz, base }) {
  const mem = load();
  const done = new Set(mem.lessons || []);
  const st = { tips: [], tip: null, tipAt: 0, closed: false, seen: new Set(), gameKey: null, lastMonth: -1, panel: null, panelSeen: !!mem.panelSeen, sig: "", who: mem.who || "smith", stage: null, stageFailed: false, openQ: null, queue: [] };

  function load() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(STORE, JSON.stringify({ lessons: [...done], panelSeen: st.panelSeen, quiet: mem.quiet, lessonsOff: mem.lessonsOff, who: st.who })); } catch (e) { /* storage blocked: the advisers still work, they just forget */ } }

  // ------------------------------------------------------------------ elements
  const face = (id) => h("img", { src: PORTRAITS[id] || "", alt: "", draggable: "false" });
  const el = {
    figImg: h("img", { alt: "" }), canvas: h("canvas", { "aria-hidden": "true" }), badge: h("span", { class: "adv-badge", hidden: true }), load: h("span", { class: "adv-load" }),
    name: h("b"), desk: h("span"), chips: h("div", { class: "adv-chips", role: "group", "aria-label": "Advisers" }),
    bubble: h("div", { class: "adv-bubble", role: "status", "aria-live": "polite", hidden: true }),
    panel: h("aside", { class: "adv-panel", hidden: true, "aria-label": "Advisory team" }),
  };
  el.figure = h("button", { class: "adv-figure", title: "Open the advisory team", onclick: () => togglePanel("briefings") }, el.figImg, el.canvas, el.load, el.badge);
  el.plate = h("div", { class: "adv-plate" }, el.name, el.desk);
  el.root = h("div", { id: "advisers", class: "hub" }, h("div", { class: "adv-dock" }, el.figure, el.plate, el.chips), el.bubble, el.panel);
  document.body.append(el.root);

  // ------------------------------------------------------------------ the 3D figure
  function setWho(id, mood) {
    const a = BY_ID[id]; if (!a) return;
    const changed = st.who !== id; st.who = id;
    el.root.style.setProperty("--who", a.colour);
    el.name.textContent = a.short; el.desk.textContent = a.desk;
    el.figImg.src = PORTRAITS[id] || "";
    for (const c of el.chips.children) c.classList.toggle("on", c.dataset.id === id);
    if (st.stage) {
      if (changed && st.stage.current !== id) { el.figure.classList.remove("live"); el.load.textContent = ""; }
      st.stage.show(id, mood || "idle").then((ok) => { if (ok && st.who === id) el.figure.classList.add("live"); })
        .catch((e) => { console.warn("Adviser model failed to load:", e.message); el.figure.classList.remove("live"); });
    }
  }
  function bootStage() {
    if (st.stage || st.stageFailed) return;
    const go = () => {
      try {
        st.stage = window.OZ_ADVISOR_STAGE.createStage(el.canvas, { base: new URL("../hub/advisors/models/", base).href, reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches });
        setWho(st.who, st.tip ? st.tip.mood : "idle");
      } catch (e) { st.stageFailed = true; console.warn("The 3D advisers are off (the portraits stay):", e.message); }
    };
    if (window.OZ_ADVISOR_STAGE) return go();
    const s = document.createElement("script"); s.src = new URL("advisors-3d.js", base).href; s.async = true;
    s.onload = go; s.onerror = () => { st.stageFailed = true; };
    document.head.append(s);
  }

  // ------------------------------------------------------------------ doing what an adviser suggests
  function act(a) {
    const [verb, arg] = a.do;
    if (verb === "drawer") hub.openDrawer(arg);
    else if (verb === "chart") hub.openSide({ type: "chart", key: arg });
    else if (verb === "news") hub.openSide({ type: "news" });
    else if (verb === "politics") hub.openSide({ type: "politics" });
    else if (verb === "site") { const it = oz.markers.items.find((i) => i.site.id === arg); if (it) oz.selectSite(it.site); else hub.openSide({ type: "site", id: arg }); }
    else if (verb === "lens") { hub.st.lens = arg; hub.lens.set(arg, hub.game.snap); hub.renderAll(); }
    else if (verb === "panel") { openPanel(arg); return; }
    closePanel();
    refresh(true);
  }

  // ------------------------------------------------------------------ the speech bubble
  function showTip(t, { keepClosed = false, asked = true } = {}) {
    st.tip = t; st.tipAt = Date.now(); st.seen.add(t.id); st.asked = asked;
    if (!keepClosed) st.closed = false;
    setWho(t.who, t.mood);
    renderBubble(); renderDock();
  }
  const unread = () => st.tips.filter((t) => !st.seen.has(t.id));
  function renderBubble() {
    // In Observe nobody is at the desk: the advisers speak only when clicked, so the story card is not covered.
    const t = st.tip, hide = !t || st.closed || st.panel || !hub.game || (hub.st.observe && !st.asked);
    el.bubble.hidden = hide;
    if (hide) return;
    const a = BY_ID[t.who], more = unread();
    const moot = t.action && t.action.do[0] === "drawer" && hub.st.drawer === t.action.do[1]; // already open
    put(clear(el.bubble),
      h("div", { class: "who" }, h("span", { text: `${a.name} · ${a.desk}` }), h("span", { class: "lvl " + t.level, text: levelWord(t) })),
      h("h4", { text: t.title }), h("p", { text: t.text }),
      h("div", { class: "acts" },
        t.action && !moot ? h("button", { class: "go", onclick: () => act(t.action) }, t.action.label) : null,
        more.length ? h("button", { onclick: () => showTip(more[0]) }, `Next (${more.length})`) : null,
        h("span", { class: "sp" }),
        h("button", { onclick: () => openPanel("briefings") }, "All briefings"),
        h("button", { class: "x", "aria-label": "Close", title: "Close", onclick: () => { st.closed = true; renderBubble(); } }, "×")));
    // restart the little pop so a new line is noticed
    el.bubble.style.animation = "none"; void el.bubble.offsetWidth; el.bubble.style.animation = "";
  }
  function renderDock() {
    const n = unread().length;
    el.badge.hidden = !n; el.badge.textContent = n;
    for (const c of el.chips.children) {
      const mine = st.tips.filter((t) => t.who === c.dataset.id && !st.seen.has(t.id));
      c.classList.toggle("has", mine.length > 0); c.classList.toggle("urgent", mine.some((t) => t.level === "urgent"));
    }
  }
  put(el.chips, TEAM.map((a) => {
    const b = h("button", { class: "adv-chip", title: `${a.name}: ${a.covers}`, "aria-label": a.name, style: `--who:${a.colour}`, onclick: () => speak(a.id) }, face(a.id));
    b.dataset.id = a.id; return b;
  }));
  /** Click an adviser: they give their most pressing briefing, or introduce themselves. */
  function speak(id) {
    const mine = st.tips.filter((t) => t.who === id);
    const t = mine.find((x) => !st.seen.has(x.id)) || mine[0] || { id: "hello-" + id, who: id, level: "info", mood: "bow", title: BY_ID[id].desk, text: BY_ID[id].hello, action: { label: "Ask a question", do: ["panel", "ask"] } };
    if (st.panel) closePanel();
    showTip(t);
  }

  // ------------------------------------------------------------------ the team panel
  function togglePanel(tab) { if (st.panel) closePanel(); else openPanel(tab); }
  function openPanel(tab) { st.panel = tab; if (!st.panelSeen) { st.panelSeen = true; save(); } renderPanel(); renderBubble(); refresh(true); }
  function closePanel() { if (!st.panel) return; st.panel = null; renderPanel(); if (st.tip && !st.closed && st.who !== st.tip.who) setWho(st.tip.who, "talk"); renderBubble(); }
  const TABS = [["briefings", "Briefings"], ["lessons", "Lessons"], ["ask", "Ask"], ["team", "Team"]];
  function renderPanel() {
    el.panel.hidden = !st.panel;
    if (!st.panel) return;
    const body = h("div", { class: "adv-body" });
    put(clear(el.panel),
      h("div", { class: "head" }, h("h2", { text: "Your advisers" }), h("button", { class: "x", "aria-label": "Close", onclick: closePanel }, "×")),
      h("div", { class: "adv-tabs", role: "tablist" }, TABS.map(([id, label]) => h("button", { class: st.panel === id ? "on" : "", role: "tab", "aria-selected": st.panel === id ? "true" : "false", onclick: () => { st.panel = id; renderPanel(); } }, id === "lessons" ? `${label} ${done.size}/${LESSONS.length}` : label))),
      body);
    put(body, st.panel === "briefings" ? briefingsTab() : st.panel === "lessons" ? lessonsTab() : st.panel === "ask" ? askTab() : teamTab());
  }
  const item = (who, meta, title, text, extra, cls) => h("div", { class: "adv-item" + (cls ? " " + cls : ""), style: `--who:${BY_ID[who].colour}` }, face(who), h("div", { class: "meta" }, meta), h("div", { class: "t" }, title), h("div", { class: "x2" }, text, extra ? h("div", null, extra) : null));
  function briefingsTab() {
    const list = st.tips.filter((t) => !t.key.startsWith("lesson"));
    for (const t of list) st.seen.add(t.id);
    renderDock();
    return [
      h("p", { class: "dim small", text: `What the team makes of ${hub.game.dateLabel}. It changes as the months pass and as you click around the map.` }),
      list.length ? list.map((t) => item(t.who, [BY_ID[t.who].short, h("span", { class: "lvl " + t.level, text: levelWord(t) })], t.title, t.text,
        [t.action ? h("button", { onclick: () => act(t.action) }, t.action.label) : null, " ", h("button", { onclick: () => { closePanel(); showTip(t); } }, "Hear it")]))
        : h("p", { text: "A quiet month. Nobody has anything to raise." }),
      h("label", { class: "adv-set" }, h("input", { type: "checkbox", checked: !!mem.quiet, onchange: (e) => { mem.quiet = e.target.checked; save(); } }), "Quiet mode: advisers only speak up when a decision is needed"),
    ];
  }
  function lessonsTab() {
    const cur = nextLesson(done);
    return [
      h("p", { class: "dim small", text: "Foundations: learn the hub by doing. Lessons tick themselves off in any order." }),
      h("div", { class: "adv-bar" }, h("i", { style: `width:${(done.size / LESSONS.length) * 100}%` })),
      h("p", { class: "small", text: done.size === LESSONS.length ? "All done. You know your way around the economy." : `${done.size} of ${LESSONS.length} done.` }),
      LESSONS.map((L) => item(L.who, [done.has(L.id) ? h("span", { class: "tick", text: "✓ Done" }) : L === cur ? "Next" : "To do", "·", BY_ID[L.who].short], L.title, L.text,
        !done.has(L.id) && L.hint ? h("button", { onclick: () => act(L.hint) }, L.hint.label) : null, done.has(L.id) ? "done" : L === cur ? "now" : "")),
      h("label", { class: "adv-set" }, h("input", { type: "checkbox", checked: !mem.lessonsOff, onchange: (e) => { mem.lessonsOff = !e.target.checked; save(); refresh(true); } }), "Advisers prompt me with the next lesson"),
      h("div", { class: "row", style: "margin-top:10px" }, h("button", { onclick: () => { done.clear(); st.panelSeen = true; save(); renderPanel(); } }, "Start the lessons again")),
    ];
  }
  function askTab() {
    const n = hub.game.snap.national, s = hub.game.snap;
    return [h("p", { class: "dim small", text: "Questions a first-year student might ask. The answers use this month's numbers." }),
      QUESTIONS.map((Q) => {
        const open = st.openQ === Q.id, a = BY_ID[Q.who];
        return [h("button", { class: "adv-q" + (open ? " open" : ""), "aria-expanded": open ? "true" : "false", onclick: () => { st.openQ = open ? null : Q.id; if (!open) setWho(Q.who, "talk"); renderPanel(); } }, Q.q),
          open ? h("div", { class: "adv-a", style: `--who:${a.colour}` }, face(Q.who), h("span", { class: "by", text: a.name }), Q.a(n, s)) : null];
      })];
  }
  function teamTab() {
    return [h("p", { class: "dim small", text: "Six economists, each with a desk. Click one on the dock at any time to hear what is on their mind." }),
      TEAM.map((a) => item(a.id, [a.desk, "·", a.years], a.name, [h("div", null, a.bio), h("div", { class: "dim small", style: "margin-top:3px", text: "Covers: " + a.covers + "." })],
        h("button", { onclick: () => speak(a.id) }, "Hear from " + a.short))),
      h("h3", { text: "Just for fun" }),
      h("div", { class: "row" }, EMOTES.map(([m, label]) => h("button", { disabled: !st.stage, onclick: () => st.stage && st.stage.play(m) }, label))),
      h("p", { class: "dim small", text: st.stage ? `${BY_ID[st.who].short} will oblige.` : "The 3D figures are still loading, or this device cannot show them." })];
  }

  // ------------------------------------------------------------------ keeping up with the game
  function uiState() { return { drawer: hub.st.drawer, side: hub.st.side, lens: hub.st.lens, farmOpen: !!(hub.farm && hub.farm.isOpen), gameOpen: !!(document.getElementById("farmPlay") || document.getElementById("mountainPlay")), panelSeen: st.panelSeen }; }
  function signature() {
    const g = hub.game; if (!g) return "";
    const s = g.snap, sd = hub.st.side;
    return [g.seed, s.date, s.seats.rba, s.seats.treasurer, s.seats.pendingCash, !!s.budget.pendingBudget, g.budgetDone, s.shocks.length, hub.st.drawer, sd ? sd.type + (sd.key || sd.id || "") : "", hub.st.lens, hub.farm && hub.farm.isOpen, st.panelSeen, g.news(0).length, !!hub.st.observe].join("|");
  }
  function refresh(force) {
    const g = hub.game; if (!g) return;
    const sig = signature();
    if (!force && sig === st.sig) return;
    st.sig = sig;
    const key = g.seed + ":" + (g.snap.month < st.lastMonth ? Date.now() : "");
    if (st.gameKey === null || g.seed !== st.gameSeed || g.snap.month < st.lastMonth) { st.seen = new Set(); st.tip = null; st.closed = false; st.gameSeed = g.seed; st.gameKey = key; }
    st.lastMonth = g.snap.month;
    const ui = uiState();
    el.root.classList.toggle("drawer-open", !!ui.drawer);
    let tips = [];
    try { tips = briefings(g, ui); } catch (e) { console.warn("Adviser briefings failed:", e); }

    // lessons: tick off what has been done, then offer the next one
    const fresh = progress({ game: g, ui }, done);
    if (fresh.length) save();
    const cur = nextLesson(done);
    const lessonTips = [];
    for (const L of fresh) lessonTips.push({ id: "lesson-done:" + L.id, key: "lesson-done", who: L.who, level: "good", mood: done.size === LESSONS.length ? "dance" : "cheer", title: "Lesson done: " + L.title,
      text: cur ? `Well done. Next: ${cur.title.toLowerCase()}. ${cur.text}` : "That is every lesson. You know your way around the economy now.", action: cur && cur.hint ? cur.hint : { label: "See all lessons", do: ["panel", "lessons"] } });
    if (cur && !mem.lessonsOff && !fresh.length && !hub.st.observe) lessonTips.push({ id: "lesson:" + cur.id, key: "lesson", who: cur.who, level: "info", mood: "point", title: `Lesson ${LESSONS.indexOf(cur) + 1}: ${cur.title}`, text: cur.text, action: cur.hint || { label: "See all lessons", do: ["panel", "lessons"] } });
    const urgentN = tips.findIndex((t) => t.level !== "urgent" && !t.key.startsWith("look-"));
    tips.splice(urgentN < 0 ? tips.length : urgentN, 0, ...lessonTips);
    st.tips = tips;

    // who speaks now?
    const news = tips.filter((t) => !st.seen.has(t.id));
    const top = news[0];
    const cand = mem.quiet ? news.find((t) => t.level === "urgent" || t.key.startsWith("look-") || t.key === "lesson-done") : top;
    const curGone = st.tip && !tips.some((t) => t.id === st.tip.id);
    if (cand && !st.panel) {
      const pressing = cand.level === "urgent" || cand.key.startsWith("look-") || cand.key === "lesson-done";
      const stale = !st.tip || curGone || Date.now() - st.tipAt > 5000;
      if (hub.st.observe) { /* watching: nothing pops up by itself; the badge still counts what is unread */ }
      else if (pressing || (!st.closed && stale)) showTip(cand, { asked: false });
    } else if (curGone && st.tip && !st.tip.id.startsWith("hello-") && Date.now() - st.tipAt > 5000 && !cand) { st.tip = null; }
    renderBubble(); renderDock();
    if (st.panel) renderPanel();
    if (st.stage) st.stage.setVisible(!ui.farmOpen && !ui.gameOpen && !document.body.classList.contains("clean"));
  }

  setWho(st.who);
  refresh(true);
  setInterval(() => refresh(false), 300);
  // the figures load after the map has settled, so they never slow the first paint
  setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(bootStage, { timeout: 2500 }) : bootStage()), 600);

  /** Escape: close the team panel, or failing that the speech bubble. Returns true when something was closed. */
  function escape() { if (st.panel) { closePanel(); return true; } if (!el.bubble.hidden) { st.closed = true; renderBubble(); return true; } return false; }
  const api = { st, refresh, speak, showTip, openPanel, closePanel, act, escape, get stage() { return st.stage; }, get tips() { return st.tips; }, lessons: { done, LESSONS } };
  window.advisors = api;
  return api;
}
