// Foundations: the guided first hour. Each lesson is hosted by an adviser and is ticked off when the
// game shows the player has done it, in any order. Pure: `done(ctx)` reads
//   ctx = { game, ui: { drawer, side, lens, farmOpen, panelSeen } }.
export const LESSONS = [
  { id: "team", who: "smith", title: "Meet your advisers", text: "Six of us work for you. Click the adviser on the left at any time for briefings, lessons and questions.", hint: { label: "Meet the team", do: ["panel", "team"] }, done: (c) => c.ui.panelSeen },
  { id: "clock", who: "smith", title: "Start the clock", text: "Time moves a month at a time. Press Play, or +1 month, and watch the numbers along the top change.", done: (c) => c.game.snap.month >= 1 },
  { id: "dials", who: "hayek", title: "Read the dials", text: "Every number on the top bar opens its chart. Click Inflation and find the shaded 2 to 3% target band.", hint: { label: "Show me inflation", do: ["chart", "cpi"] }, done: (c) => c.ui.side?.type === "chart" && c.ui.side.key === "cpi" },
  { id: "governor", who: "hayek", title: "Take the Governor's chair", text: "Open the Reserve Bank on the left and choose \"You are Governor\". The clock will now stop before each Board meeting and wait for you.", hint: { label: "Open the Reserve Bank", do: ["drawer", "rba"] }, done: (c) => c.game.snap.seats.rba === "player" },
  { id: "rate", who: "hayek", title: "Set the cash rate", text: "Before a meeting, move the rate (or hold) and confirm. Read the staff advice first: it says what a textbook rule would do, and why.", hint: { label: "Open the Reserve Bank", do: ["drawer", "rba"] }, done: (c) => c.game.snap.seats.rba === "player" && c.game.snap.seats.pendingCash !== null },
  { id: "treasury", who: "keynes", title: "Take the Treasurer's chair", text: "Open the Treasury and choose \"You are Treasurer\". You deliver a Budget each May (the clock stops for it at the end of April), and can act at once in an emergency.", hint: { label: "Open the Treasury", do: ["drawer", "treasurer"] }, done: (c) => c.game.snap.seats.treasurer === "player" },
  { id: "measure", who: "keynes", title: "Announce a measure", text: "Move one of the sliders, such as payments to households, and press \"Hold for 1 July\" (or, in an emergency, \"Start now\"). Then watch the Budget balance.", hint: { label: "Open the Treasury", do: ["drawer", "treasurer"] }, done: (c) => c.game.snap.seats.treasurer === "player" && c.game.fiscal().some((l) => l.pending !== null || Math.abs(l.current - l.base) >= l.step / 2) },
  { id: "dollar", who: "ricardo", title: "Watch the dollar", text: "Open the Dollar chart. It moves with iron ore, with our interest rates against the world's, and with fear.", hint: { label: "Show me the dollar", do: ["chart", "aud"] }, done: (c) => c.ui.side?.type === "chart" && c.ui.side.key === "aud" },
  { id: "lens", who: "luxemburg", title: "Find the jobs", text: "The buttons at the bottom right tint the map. Choose Jobs to see which states have the most people out of work.", hint: { label: "Show jobs on the map", do: ["lens", "unemployment"] }, done: (c) => c.ui.lens && c.ui.lens !== "off" },
  { id: "business", who: "smith", title: "Visit a business", text: "Click a marker on the map, such as the Pilbara mine. The panel shows what that business faces this month because of your decisions.", hint: { label: "Take me to the mine", do: ["site", "mine"] }, done: (c) => c.ui.side?.type === "site" },
  { id: "shock", who: "malthus", title: "Weather a shock", text: "Use the Events button to set off a drought, then play on. Watch food prices, growth and the farm at Dalby.", done: (c) => c.game.snap.shocks.length > 0 },
  { id: "farm", who: "smith", title: "Run the farm for a month", text: "Open Kurrajong Downs from its marker and press Play the farm. The interest rate the farm pays follows the cash rate, which the Reserve Bank Board sets in Sydney.", hint: { label: "Take me to the farm", do: ["site", "kurrajong"] }, done: (c) => c.ui.farmOpen },
  { id: "year", who: "keynes", title: "Serve a full year", text: "Reach January 2028 with at least one seat in your own hands.", done: (c) => c.game.snap.month >= 12 && (c.game.snap.seats.rba === "player" || c.game.snap.seats.treasurer === "player") },
  { id: "target", who: "hayek", title: "Hit the target", text: "Bring inflation inside 2 to 3% while you are Governor. This is the first half of the job; the other half is keeping people in work. It usually takes more than a year.", done: (c) => c.game.snap.seats.rba === "player" && c.game.snap.month >= 3 && c.game.snap.national.cpi >= 2 && c.game.snap.national.cpi <= 3 },
];

/** Marks newly finished lessons in `doneSet` (a Set of ids). Returns the lessons finished just now. */
export function progress(ctx, doneSet) {
  const fresh = [];
  for (const L of LESSONS) {
    if (doneSet.has(L.id)) continue;
    let ok = false; try { ok = !!L.done(ctx); } catch (e) { ok = false; }
    if (ok) { doneSet.add(L.id); fresh.push(L); }
  }
  return fresh;
}
export const nextLesson = (doneSet) => LESSONS.find((L) => !doneSet.has(L.id)) || null;
