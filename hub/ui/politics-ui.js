// The screen for politics (hub/politics.js) and the report card (hub/report.js): the poll chip in the top bar, the
// Politics side panel, Budget night, election night and the report card. Everything is drawn when something
// changes, never per frame. The three cards share the #election overlay, one at a time, in the order they happen.
import { h, put, clear } from "./dom.js";
import { drawChart } from "./chart.js";
import { POL, PARTIES, VERDICT_WORDS, STATES, dateWords, budgetReply, factsOf, voteFromApproval } from "../politics.js";
import { reportCard, reportText } from "../report.js";
import { GOAL } from "../goal.js";

const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const one = (x) => (Math.round(x * 10) / 10).toFixed(1);
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const STYLE = { cautious: "Careful with money: smaller packages, and quicker to repair the Budget.", balanced: "A middle course on spending.", bigSpender: "Free with money: bigger packages, and more patience with debt." };

/**
 * root: the #election element. game: () => HubGame. observing: () => boolean.
 * on: { close(), newGame(), playOn(), openPanel() } from the hub screen.
 */
export function createPoliticsUi({ root, game, observing, on, toast }) {
  let timer = 0, showing = null;
  const isOpen = () => !root.hidden;
  function shut() { clearTimeout(timer); root.hidden = true; clear(root); showing = null; }
  function card(kind, label, kids, wide = true) {
    clearTimeout(timer);
    put(clear(root), h("div", { class: "card pol-card" + (wide ? " wide" : "") + " pol-" + kind, role: "dialog", "aria-label": label }, kids));
    root.hidden = false; showing = kind;
    const b = root.querySelector("button.primary"); if (b) b.focus({ preventScroll: true });
    root.querySelector(".card").scrollTop = 0;
  }
  /** Close the card on screen and show whatever is next in the queue; when nothing is, hand back to the hub. */
  function next() { shut(); if (!check(true)) on.close(); }

  // ---------------------------------------------------------------- small pieces
  /** Two-party vote as one bar: the government's share from the left, the Opposition's from the right. */
  const voteBar = (v, gov, opp) => h("div", { class: "pol-vote", role: "img", "aria-label": `Two-party vote: ${gov.short} ${one(v)}, ${opp.short} ${one(100 - v)}` },
    h("div", { class: "a", style: `width:${v}%;background:${gov.colour}` }, h("b", { text: one(v) })), h("div", { class: "b", style: `background:${opp.colour}` }, h("b", { text: one(100 - v) })), h("i", { class: "mid", "aria-hidden": "true" }));
  /** The House as a bar of 150 seats, with the line a majority has to cross. */
  const seatBar = (s, gov, opp) => h("div", { class: "pol-seats" },
    h("div", { class: "bar", role: "img", "aria-label": `${gov.short} ${s.gov} seats, others ${s.cross}, ${opp.short} ${s.opp}. ${POL.majority} is a majority.` },
      h("div", { style: `flex:${s.gov};background:${gov.colour}` }), h("div", { class: "x", style: `flex:${s.cross}` }), h("div", { style: `flex:${s.opp};background:${opp.colour}` }),
      h("i", { class: "need", style: `left:${(100 * POL.majority) / POL.seats}%`, "aria-hidden": "true" })),
    h("div", { class: "nums" }, h("span", null, h("b", { text: String(s.gov) }), ` ${gov.short}`), h("span", { class: "dim", text: `${POL.majority} to govern alone · ${s.cross} others` }), h("span", null, `${opp.short} `, h("b", { text: String(s.opp) }))));
  const meter = (v, status) => h("div", { class: "pol-meter" }, h("i", { class: status, style: `width:${Math.max(2, Math.min(100, v))}%` }));
  const moodStatus = (m) => (m >= 55 ? "ok" : m >= 45 ? "warn" : "bad");
  const moodWord = (m) => (m >= 62 ? "Very happy" : m >= 55 ? "Content" : m >= 48 ? "Lukewarm" : m >= 40 ? "Unhappy" : "Angry");

  // ---------------------------------------------------------------- top bar chip
  function chip(selected, open) {
    const g = game(); if (!g) return null;
    const v = g.poll(), lead = v.tpp >= 50;
    return h("button", { "data-k": "poll", id: "pollChip", class: "ind" + (selected ? " sel" : ""), title: `The polls: ${v.gov.name} ${one(v.tpp)}, ${v.opp.name} ${one(v.oppTpp)}, after preferences. Click for the voters, the parties and the election.`, onclick: open },
      h("span", { class: "k" }, h("i", { class: "lamp " + (v.verdict === "out" ? "bad" : v.verdict === "minority" ? "warn" : "ok"), "aria-hidden": "true" }), "Polls"),
      h("span", { class: "v" }, `${Math.round(v.tpp)}–${100 - Math.round(v.tpp)}`, h("span", { class: "d", text: v.monthsToElection != null ? (v.monthsToElection > 99 ? "" : `vote in ${v.monthsToElection}m`) : lead ? "ahead" : "behind" })));
  }

  // ---------------------------------------------------------------- the side panel
  function panel(head) {
    const g = game(), v = g.poll(), s = v.seats, mine = g.snap.seats.treasurer === "player" || g.snap.seats.rba === "player";
    const canvas = h("canvas", { class: "chart pol-chart", role: "img", "aria-label": "The government's share of the two-party vote, month by month" });
    const out = [head("Politics"),
      h("p", { class: "dim small", text: `The ${v.gov.name} governs, led by Prime Minister ${v.gov.leader}. The ${v.opp.name}, led by ${v.opp.leader}, wants the job.` }),
      h("h3", { text: "If an election were held today" }), voteBar(v.tpp, v.gov, v.opp), seatBar(s, v.gov, v.opp),
      h("p", { class: "small", text: `The government would be ${VERDICT_WORDS[v.verdict]}. ` + (v.next ? `The next election is in ${dateWords(v.next)}, ${v.monthsToElection === 0 ? "this month" : plural(v.monthsToElection, "month") + " away"}.` : "No election is called in a scenario.") }),
      h("h3", { text: "The voters" }),
      h("p", { class: "dim small", text: "Five groups, each feeling a different part of the economy. A mood of 50 is an even split. Moods follow the economy with a lag of about half a year, so the last year before an election counts most." }),
      h("div", { class: "pol-groups" }, v.groups.map((x) => h("div", { class: "pol-group", title: x.who }),).map((row, i) => { const x = v.groups[i];
        return put(row, h("div", { class: "t" }, h("b", { text: x.label }), h("span", { class: "w", text: `${Math.round(x.weight * 100)}% of voters` }), h("span", { class: "m " + moodStatus(x.mood), text: `${moodWord(x.mood)} ${x.heading === "up" ? "▲" : x.heading === "down" ? "▼" : ""}` })),
          meter(x.mood, moodStatus(x.mood)),
          h("div", { class: "why", text: [x.gripe ? `Gripe: ${x.gripe}.` : "", x.cheer ? `Likes: ${x.cheer}.` : "", Math.abs(x.glow) >= 0.8 ? (x.glow > 0 ? "Still pleased with a recent Budget." : "Still sore about a recent Budget.") : ""].filter(Boolean).join(" ") || x.who + "." })); })),
      h("h3", { text: "The polls so far" }), canvas,
      v.ledger.length ? [h("h3", { text: "Decisions that moved the polls" }), h("ul", { class: "log" }, v.ledger.map((x) => h("li", null, h("div", { class: "when", text: dateWords(x.date) }), h("div", { class: "hl", text: `${x.text}: ${x.pts > 0 ? "+" : "−"}${Math.abs(x.pts).toFixed(1)} approval` }))))] : null,
      h("h3", { text: "The two parties" }),
      h("div", { class: "pol-party" }, h("i", { style: `background:${v.gov.colour}` }), h("div", null, h("b", { text: `${v.gov.name} (government)` }), h("div", { class: "dim small", text: `${STYLE[v.govStyle]}${mine ? "" : " That is how its autopilot Treasurer behaves."}` }))),
      h("div", { class: "pol-party" }, h("i", { style: `background:${v.opp.colour}` }), h("div", null, h("b", { text: `${v.opp.name} (Opposition)` }), h("div", { class: "dim small", text: `${STYLE[v.oppStyle]} Its Treasurer would be ${v.opp.treasurer}.` }))),
      v.elections.length ? [h("h3", { text: "Elections" }), h("ul", { class: "log" }, [...v.elections].reverse().map((e) => h("li", null, h("div", { class: "when", text: dateWords(e.date) }), h("div", { class: "hl", text: `${PARTIES[e.party].name} ${VERDICT_WORDS[e.result]}` }), h("div", { class: "why", text: `${e.seats.gov} seats to ${e.seats.opp}, two-party vote ${e.tpp.toFixed(1)} to ${(100 - e.tpp).toFixed(1)}.` }))))] : null,
      h("div", { class: "row", style: "margin-top:14px" }, h("button", { id: "reportBtn", onclick: () => showReport() }, "Report card so far"))];
    requestAnimationFrame(() => { if (canvas.isConnected) drawChart(canvas, v.hist.map((x) => ({ date: x[0], tpp: x[2] })), "tpp", { band: [49.9, 50.1], minSpan: 6 }); });
    return out;
  }

  // ---------------------------------------------------------------- Budget night
  function showBudget(b) {
    const g = game(), v = g.poll(), facts = factsOf(g.history), r = b.reaction, rep = budgetReply(r, facts, v.opp, v.monthsToElection);
    const after = b.tppBefore + (r ? POL.k * r.pts : 0), moved = after - b.tppBefore;
    const rows = v.groups.map((x) => { const q = r ? r.groups[x.id] : { pts: 0, why: null };
      return h("div", { class: "pol-react" }, h("b", { text: x.label }), h("span", { class: "a " + (q.pts > 0.3 ? "up" : q.pts < -0.3 ? "down" : ""), text: q.pts > 0.3 ? (q.pts > 3 ? "▲▲ Delighted" : "▲ Pleased") : q.pts < -0.3 ? (q.pts < -3 ? "▼▼ Furious" : "▼ Unhappy") : "No strong view" }), h("span", { class: "why", text: q.why ? cap(q.why) : "Nothing in it for them, or against them" })); });
    g.politics.s.budget.seen = true;
    card("budget", "Budget night", [
      h("div", { class: "el-kicker", text: `Budget night · ${dateWords(b.date)}` }), h("h2", { text: rep.head }),
      b.lines.length ? h("ul", { class: "pol-measures" }, b.lines.map((t) => h("li", { text: cap(t) + "." }))) : h("p", { class: "dim", text: "Spending, payments and taxes stay as they are." }),
      h("h3", { text: "How it went down" }), h("div", { class: "pol-reacts" }, rows),
      r && r.notes.length ? h("p", { class: "small", text: r.notes.join(" ") }) : null,
      h("div", { class: "pol-two" },
        h("div", null, h("h3", { text: "The reply" }), h("p", { class: "pol-quote", text: rep.reply }), h("div", { class: "dim small", text: rep.who })),
        h("div", null, h("h3", { text: "Snap poll" }), h("div", { class: "pol-snap" }, h("b", { text: `${one(after)} to ${one(100 - after)}` }), h("span", { class: Math.abs(moved) < 0.05 ? "dim" : moved > 0 ? "up" : "down", text: Math.abs(moved) < 0.05 ? "no change" : `${moved > 0 ? "▲" : "▼"} ${Math.abs(moved).toFixed(1)} for the government` })),
          h("div", { class: "dim small", text: "A Budget's glow or sting fades over about a year. What it does to jobs, prices and debt lasts longer, and voters feel that too." }))),
      h("div", { class: "row", style: "justify-content:center;margin-top:16px" }, h("button", { class: "primary", id: "budgetOk", onclick: next }, "Back to work"))]);
  }

  // ---------------------------------------------------------------- election night
  function showElection(e) {
    const g = game(), watching = observing(), gov = PARTIES[e.party], opp = PARTIES[e.party === "wattle" ? "jacaranda" : "wattle"], ended = g.politics.ended, mine = e.by.treasurer === "player" || e.by.rba === "player";
    const head = e.result === "out" ? "The government is voted out" : e.result === "landslide" ? "Returned in a landslide" : e.result === "minority" ? "A hung parliament: the government hangs on" : "The government is returned";
    const sorted = [...e.groups].sort((a, b) => b.mood - a.mood), top = sorted[0], low = sorted[sorted.length - 1];
    const why = [top.mood >= 52 && top.cheer ? `${cap(top.noun)} backed the government: ${top.cheer}.` : "", low.mood < 50 && low.gripe ? `${cap(low.noun)} turned against it: ${low.gripe}.` : ""].filter(Boolean);
    const late = e.tpp - e.poll;
    const what = e.result === "out"
      ? `The ${opp.name} forms a government under ${opp.leader}. ` + (e.by.treasurer === "player" ? "" : `Its instinct with money: ${STYLE[e.newStyle].toLowerCase()}`)
      : e.result === "minority" ? `No party has ${POL.majority} seats. The independents have agreed to back the ${gov.name}, so it governs on, by their leave.` : `The ${gov.name} governs for another three years.`;
    g.politics.seenNight();
    card("election", "Election night", [
      h("div", { class: "el-kicker", text: `Election night · ${dateWords(e.date)}` }), h("h2", { text: head }),
      seatBar(e.seats, gov, opp), voteBar(e.tpp, gov, opp),
      h("p", { class: "small dim", text: `Two-party vote after preferences. A swing of ${Math.abs(e.swing).toFixed(1)} points ${e.swing >= 0 ? "to" : "against"} the government since the last election. The final polls said ${e.poll.toFixed(1)}; the campaign's last weeks moved it ${Math.abs(late) < 0.15 ? "hardly at all" : `${Math.abs(late).toFixed(1)} ${late > 0 ? "the government's way" : "the other way"}`}.` }),
      h("div", { class: "pol-two" },
        h("div", null, h("h3", { text: "State by state" }),
          h("div", { class: "pol-states" }, e.seats.states.map((x) => h("div", { class: "st" }, h("span", { text: x.id }), h("div", { class: "bar" }, h("i", { style: `flex:${x.gov};background:${gov.colour}` }), h("i", { class: "x", style: `flex:${x.cross}` }), h("i", { style: `flex:${x.opp};background:${opp.colour}` })), h("span", { class: "n", text: `${x.gov}–${x.opp}` }))))),
        h("div", null, h("h3", { text: "Why" }),
          why.map((t) => h("p", { class: "small", text: t })),
          h("p", { class: "small", text: `${e.good} of the term's ${e.months} months were good months (inflation ${one(e.facts.cpi)}% and unemployment ${one(e.facts.u)}% on polling day).` }),
          h("p", { class: "small", text: what }))),
      ended && mine && !ended.ack ? h("p", { class: "el-cost", text: ended.text }) : null,
      h("p", { class: "dim small", text: watching || !mine ? "The story carries on by itself in a few seconds." : ended && !ended.ack ? "Your report card is next." : `The next election is in ${dateWords(g.politics.s.next)}.` }),
      h("div", { class: "row", style: "justify-content:center;margin-top:14px" },
        h("button", { class: "primary", id: "electionOk", onclick: next }, ended && mine && !ended.ack ? "See your report card" : watching || e.by.treasurer !== "player" ? "Carry on" : "Keep governing"))]);
    if (watching || !mine) timer = setTimeout(next, 20000);
  }

  // ---------------------------------------------------------------- the report card
  function showReport(opts = {}) {
    const g = game(); if (!g) return;
    const c = reportCard(g), ended = g.politics.ended, live = ended && !ended.ack;
    const done = () => { shut(); on.close(); };
    const sc = c.scenario;
    card("report", "Report card", [
      h("div", { class: "el-kicker", text: `Report card · ${c.who} · ${dateWords(c.from)} to ${dateWords(c.to)}` }),
      h("div", { class: "rc-top" }, h("div", { class: "rc-grade g" + c.grade, text: c.grade, title: `${c.score} out of 100` }),
        h("div", null, h("h2", { text: c.title }), h("div", { class: "rc-verdict", text: `${c.verdict}${c.months >= 6 ? ` · ${c.score} out of 100` : ""}` }), c.ending ? h("p", { class: "small", text: c.ending.text }) : h("p", { class: "small dim", text: `${plural(c.months, "month")} at the desk, ${c.goodMonths} of them good months. The marks move as the game goes on.` }))),
      sc ? h("div", { class: "rc-scenario" }, h("h3", { text: `Scenario: ${sc.title}` }),
        h("p", null, h("b", { text: sc.status === "won" ? "Won. " : sc.status === "lost" ? "Lost. " : "Still running. " }), sc.headline, sc.grade ? ` Grade ${sc.grade}.` : ""),
        sc.tests.length ? h("ul", { class: "rc-tests" }, sc.tests.map((t) => h("li", { class: t.ok ? "ok" : "no", text: `${t.ok ? "✓" : "✕"} ${t.label}: ${t.value}${t.target ? ` (target ${t.target})` : ""}` }))) : null,
        sc.lines.map((t) => h("p", { class: "small", text: t })), sc.real ? h("p", { class: "small dim", text: `What really happened: ${sc.real}` }) : null, sc.lesson ? h("p", { class: "small", text: sc.lesson }) : null) : null,
      h("div", { class: "rc-subjects" }, c.subjects.map((s) => h("div", { class: "rc-row" + (s.mine ? "" : " other") },
        h("div", { class: "rc-g g" + s.grade, text: s.grade }),
        h("div", null, h("div", { class: "rc-l" }, h("b", { text: s.label }), s.mine ? null : h("span", { class: "tag", text: c.seat === "rba" ? "the Treasurer's job" : "the Reserve Bank's job" })),
          h("div", { class: "rc-v", text: s.value + "." }), h("div", { class: "rc-n", text: s.line }), h("div", { class: "rc-r dim", text: s.real + "." }))))),
      c.record.length ? [h("h3", { text: "At the ballot box" }), h("ul", { class: "rc-list" }, c.record.map((r) => h("li", { text: `${r.when}: ${r.words}, ${r.seats}, vote ${r.vote}.` })))] : null,
      c.lines.length ? [h("h3", { text: "What the record shows" }), h("ul", { class: "rc-list" }, c.lines.map((t) => h("li", { text: t })))] : null,
      h("div", { class: "row", style: "justify-content:center;margin-top:16px;flex-wrap:wrap" },
        live ? [h("button", { class: "primary", id: "reportNew", onclick: () => { g.politics.playOn(); shut(); on.newGame(); } }, "New game"),
          h("button", { id: "reportOn", title: "Carry on from here with no finish line. Elections are still held.", onclick: () => { on.playOn(); done(); } }, "Play on in the sandbox")]
          : h("button", { class: "primary", id: "reportOk", onclick: done }, opts.reason === "scenario" ? "Close" : "Back to the map"),
        h("button", { id: "reportCopy", onclick: () => { const t = reportText(c); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast("Report card copied. Paste it anywhere."), () => toast("This browser would not copy it. Select the text and copy by hand.")); } }, "Copy as text"))]);
  }

  // ---------------------------------------------------------------- the queue
  /**
   * Show the next card that is owed, if any: Budget night, then election night, then the report card of an ending.
   * live: false when a save has just been loaded (old nights are marked seen without being shown).
   * Returns true when a card is now on screen.
   */
  function check(live) {
    const g = game(); if (!g || !g.politics) return false;
    const s = g.politics.s;
    if (s.budget && !s.budget.seen) { if (!live) s.budget.seen = true; else { showBudget(s.budget); return true; } }
    if (s.night && !s.night.seen) { const e = s.elections[s.elections.length - 1]; if (!live || !e) g.politics.seenNight(); else { showElection(e); return true; } }
    if (s.ended && !s.ended.ack && g.goalInfo.mode === "campaign") { showReport(); return true; }
    return false;
  }
  return { chip, panel, check, isOpen, close: shut, get showing() { return showing; }, report: { show: showReport }, voteFromApproval };
}
