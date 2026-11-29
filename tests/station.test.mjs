// Bullwaddy Station inside the hub: the station plays every month, reports to the economy, saves with
// the game, follows the live export trade, and can be handed to the player and back.
import test from "node:test";
import assert from "node:assert/strict";
import { HubGame } from "../hub/game.js";
import { loadStation } from "../vendor/station-linked.mjs";
import { SITE_VIEW } from "../hub/pre.js";

const run = (g, n) => { for (let i = 0; i < n; i++) assert.ok(!g.step().blocked); };
/** What the station page does with one month: take the economy, play it, hand back the station and its report. */
function playOnPage(state, economy) {
  const s = loadStation(state); s.setEconomy(economy);
  const R = s.advance();
  return { state: JSON.parse(JSON.stringify(s.S)), report: R.link };
}

test("the station has a marker in the Northern Territory", () => {
  const v = SITE_VIEW.station;
  assert.ok(v.lat > -21 && v.lat < -17 && v.lon > 133 && v.lon < 138, "on the Barkly Tableland");
});

test("the station can be visited from January and plays its first month in March", () => {
  const g = new HubGame({ seed: 11 });
  let v = g.stationView();
  assert.equal(g.snap.date, "2027-01"); assert.ok(v.status.netWorth > 40e6 && v.status.stock.head > 20000); assert.equal(v.waiting, true); assert.equal(v.report, null);
  assert.equal(g.stationMonthRequest().ok, false);
  run(g, 3); v = g.stationView();
  assert.equal(g.snap.date, "2027-04"); assert.equal(v.report.date, "2027-03"); assert.equal(v.status.date, "2027-04");
});

test("the manager runs the station for years and the economy hears from it every month", () => {
  const g = new HubGame({ seed: 3 }); run(g, 122);
  const last = g.snap.sites.station.lastReport;
  assert.ok(last && Number.isFinite(last.activity) && last.jobs >= 5 && last.spending > 0);
  assert.equal(g.stationView().failed, false); assert.equal(g.station.game.nextDate, g.snap.date);
  assert.ok(g.news(0).some((n) => n.kind === "subgame" && n.site === "station"), "station headlines reach the news");
  assert.equal(g.station.game.S.macro.cash, g.eco.history.at(-2).cash, "the station ran last month on the hub's cash rate");
  assert.ok(g.snap.sites.kurrajong.lastReport, "the farm is still reporting beside it");
});

test("a live export suspension on the map shuts the boats on the station", () => {
  const g = new HubGame({ seed: 5 }); run(g, 16);
  g.eco.liveExportShock({ close: true, months: 5 }); run(g, 2);
  assert.equal(g.site("station").trade.liveExport.open, false);
  assert.notEqual(g.stationView().status.boats, "Loading");
  assert.ok(g.news(0).some((n) => /suspends live cattle exports/.test(n.headline)));
});

test("the station saves with the game and resumes identically; older saves get a new station", () => {
  const a = new HubGame({ seed: 8 }); run(a, 20);
  const save = JSON.parse(JSON.stringify(a.serialize()));
  const b = HubGame.load(save); run(a, 15); run(b, 15);
  assert.equal(JSON.stringify(b.station.serialize()), JSON.stringify(a.station.serialize()));
  delete save.station; const c = HubGame.load(save);
  assert.ok(c.stationView().status.stock.head > 20000); run(c, 14); assert.ok(c.stationView().report);
});

test("the player can run the station, and the country moves on with each month", () => {
  const g = new HubGame({ seed: 4 }); run(g, 4);
  const state = g.stationOpen();
  assert.equal(g.step().blocked.seat, "station");
  const req = g.stationMonthRequest(); assert.ok(req.ok);
  const date = g.snap.date, done = playOnPage(state, req.economy);
  const r = g.stationMonthDone(done.state, done.report);
  assert.ok(!r.blocked); assert.notEqual(g.snap.date, date); assert.equal(g.station.game.nextDate, g.snap.date);
  assert.throws(() => g.stationMonthDone(done.state, done.report));
  g.stationClose(); run(g, 3); assert.equal(g.stationView().mode, "auto");
});
