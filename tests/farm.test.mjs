// Kurrajong Downs inside the hub: the farm plays every month, reports to the economy, saves with the
// game, and can be handed to the player and back.
import test from "node:test";
import assert from "node:assert/strict";
import { HubGame } from "../hub/game.js";
import { loadFarm } from "../vendor/kd-linked.mjs";

const run = (g, n) => { for (let i = 0; i < n; i++) assert.ok(!g.step().blocked); };
/** What the farm page does with one month: take the economy, play it, hand back the farm and its report. */
function playOnPage(state, economy) {
  const farm = loadFarm(state); farm.setEconomy(economy);
  const R = farm.advance();
  return { state: JSON.parse(JSON.stringify(farm.S)), report: R.link };
}

test("the farm can be visited from January and plays its first month in March", () => {
  const g = new HubGame({ seed: 11 });
  let v = g.farmView();
  assert.equal(g.snap.date, "2027-01"); assert.ok(v.status.netWorth > 3e6); assert.equal(v.waiting, true); assert.equal(v.report, null);
  assert.equal(g.farmMonthRequest().ok, false);
  run(g, 2); assert.equal(g.farmView().waiting, false); assert.equal(g.farm.game.nextDate, "2027-03");
  run(g, 1); v = g.farmView();
  assert.equal(g.snap.date, "2027-04"); assert.equal(v.report.date, "2027-03"); assert.equal(v.status.date, "2027-04");
});

test("the manager runs the farm for years and the economy hears from it every month", () => {
  const g = new HubGame({ seed: 3 }); run(g, 122);
  const last = g.snap.sites.kurrajong.lastReport;
  assert.ok(last && Number.isFinite(last.activity) && last.jobs >= 1 && last.spending > 0);
  assert.equal(g.farmView().failed, false); assert.equal(g.farm.game.nextDate, g.snap.date);
  assert.ok(g.news(0).some((n) => n.kind === "subgame" && n.site === "kurrajong" && /Kurrajong Downs/.test(n.headline)), "farm headlines reach the news");
  assert.equal(g.farm.game.S.macro.cash, g.eco.history.at(-2).cash, "the farm ran last month on the hub's cash rate");
});

test("the farm saves with the game and resumes identically; older saves get a new farm", () => {
  const a = new HubGame({ seed: 8 }); run(a, 20);
  const save = JSON.parse(JSON.stringify(a.serialize()));
  const b = HubGame.load(save); run(a, 15); run(b, 15);
  assert.equal(JSON.stringify(b.farm.serialize()), JSON.stringify(a.farm.serialize()));
  delete save.farm; const c = HubGame.load(save);
  assert.ok(c.farmView().status, "a save from before the farm still loads"); run(c, 14);
  assert.ok(c.farmView().report, "and its new farm starts the next March");
});

test("the player runs the farm: finishing a farm month moves the country on a month", () => {
  const g = new HubGame({ seed: 5 }); run(g, 6);
  const state = g.farmOpen(); assert.equal(g.farmView().mode, "player");
  assert.deepEqual(g.step().blocked, { seat: "farm", date: "2027-07" }, "the map's clock waits for the farm");
  const req = g.farmMonthRequest(); assert.equal(req.ok, true); assert.equal(req.economy.date, "2027-07");
  const page = playOnPage(state, req.economy);
  const r = g.farmMonthDone(page.state, page.report);
  assert.ok(!r.blocked); assert.equal(g.snap.date, "2027-08"); assert.equal(g.farm.game.nextDate, "2027-08");
  assert.equal(g.snap.sites.kurrajong.lastReport.cash, page.report.finance.cash);
  assert.throws(() => g.farmMonthDone(page.state, page.report), /reported|expected/, "the same month cannot be handed in twice");
  g.farmClose(); run(g, 3); assert.equal(g.farm.game.nextDate, "2027-11");
});

test("a seat decision on the map comes before the farm's month", () => {
  const g = new HubGame({ seed: 5, seats: { rba: "player", treasurer: "auto" } });
  g.farmOpen();
  const req = g.farmMonthRequest();
  assert.equal(req.ok, false); assert.match(req.reason, /March/);
  const h = new HubGame({ seed: 5 }); run(h, 3); h.setSeat("rba", "player"); h.farmOpen(); // April: the Board meets in May
  assert.equal(h.gate()?.seat, "rba"); assert.match(h.farmMonthRequest().reason, /Reserve Bank/);
  assert.equal(h.farmMonthRequest().economy.date, h.snap.date, "a blocked month still tells the farm the economy on the board");
  g.farmClose(); g.decideRate(4.85); run(g, 1);
  assert.equal(g.snap.date, "2027-02");
});

test("the farm is cattle and cropping near Dalby, and a save from its sheep days gets a new farm", () => {
  const g = new HubGame({ seed: 5 }); run(g, 30);
  const d = g.farmView().status;
  assert.equal(d.stock.kind, "cattle"); assert.equal(d.stock.breederName, "Breeding cows"); assert.equal(d.region.town, "Dalby");
  assert.ok(d.stock.breeders > 30 && d.stock.breeders < 260, "a herd, not a flock");
  for (const n of g.news(0).filter((x) => x.site === "kurrajong")) assert.ok(!/sheep|wool|ewes|lambs|canola/i.test(n.headline), n.headline);
  const save = JSON.parse(JSON.stringify(g.serialize())); save.farm.state.link.v = 1;
  const old = HubGame.load(save);
  assert.equal(old.farmView().status.stock.kind, "cattle"); assert.match(old.farm.note, /Darling Downs/);
  run(old, 14); assert.ok(old.farmView().report, "and the new farm reports once its year starts");
});
