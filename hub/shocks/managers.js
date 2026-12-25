// Stand-in managers: the autopilot for the four businesses that are not connected to the hub yet
// (Mountainside, the restaurants, the mine, the vineyard). The farm has its own, real autopilot.
//
// Each month a stand-in looks at the shocks hitting its business and at its own corner of the economy,
// takes the sensible decision (shut the mine before a cyclone, close during an evacuation, pull out
// vines when the price collapses) and files the same monthly report a real sub-game will file:
//   activity   output against a normal month, which is what moves the nation (only the mine is big enough to show)
//   headline   a news line when something changes
// It also keeps a rough "health" score (0 to 100) so the site panel and the ticker can tell a story.
// When a real sub-game is connected it files its own report first and the stand-in for that site stands down.
import { SITES } from "../../vendor/ozbot-economy.mjs";
import { SHOCK_BY_ID } from "./catalogue.js";

export const MANAGERS_VERSION = 1;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// What the manager does and says when a shock first reaches the business: STORY[site][shock id] or "*".
const STORY = {
  mine: {
    cyclone: (r) => `Tom Price mine shuts and sends crews home ahead of ${r.title}; ore trains stop`,
    commodityCrash: () => "Tom Price mothballs its highest-cost pit as the iron ore price sinks",
    gfc: () => "Tom Price defers its expansion as steel mills cancel orders",
    cyber: () => "Autonomous trucks parked at Tom Price after a cyber attack on the control system",
    pandemic: () => "Tom Price moves to longer fly-in rosters to keep the virus out of camp",
    heatwave: () => "Tom Price stops outdoor work at midday as the Pilbara passes 47 degrees",
    "*": (r) => `Tom Price mine cuts output during ${lc(r.title)}`,
    good: (r) => `Tom Price mine lifts output on the back of ${lc(r.title)}`,
  },
  restaurants: {
    bushfire: () => "Kevin and Fred close all three Lorne venues as the Great Ocean Road is evacuated",
    megafire: () => "Smoke empties Lorne in what should be the busy season; Kevin and Fred stand down staff",
    pandemic: () => "Lockdown: Kevin and Fred switch the bistro to takeaway and close the bar",
    gfc: () => "Bookings dry up at Kevin and Fred's fine diner; the bar is busier than ever",
    gridFailure: () => "Blackout spoils a week of stock in Kevin and Fred's cool rooms",
    fmd: () => "Cheap beef trims Kevin and Fred's food bill, a windfall nobody feels good about",
    tradeBan: () => "Kevin and Fred fill the cellar with good South Australian wine at bargain prices",
    heatwave: () => "Too hot to eat out: quiet nights for Kevin and Fred in Lorne",
    "*": (r) => `Quiet weeks for Kevin and Fred in Lorne during ${lc(r.title)}`,
    good: (r) => `Kevin and Fred's restaurants are booked out thanks to ${lc(r.title)}`,
  },
  mountainside: {
    bushfire: () => "Mountainside halts building as fire threatens Jindabyne; the site is evacuated",
    megafire: () => "Mountainside loses the summer selling season as the Snowy Mountains close",
    gfc: () => "Buyers vanish at Mountainside and the bank reviews the construction loan",
    bankCollapse: () => "Mountainside's lender freezes new drawdowns on the construction loan",
    pandemic: () => "Mountainside's site falls quiet under lockdown rules",
    poorSnow: () => "A bare winter keeps buyers away from Mountainside's display homes",
    recordSnow: () => "Record snow brings crowds through Mountainside's display homes",
    earthquake: () => "Mountainside pauses work for engineers to check the slabs after the tremor",
    "*": (r) => `Mountainside slows its building programme during ${lc(r.title)}`,
    good: (r) => `Mountainside brings its next stage forward on ${lc(r.title)}`,
  },
  vineyard: {
    drought: () => "Renmark vineyard buys water at record prices and lets its oldest block go",
    tradeBan: () => "Renmark vineyard leaves a third of its grapes unpicked: no buyer at any price",
    hail: () => "Hail strips the fruit from two blocks at the Renmark vineyard",
    frost: () => "Frost burns the new shoots at the Renmark vineyard",
    flood: () => "The Murray comes over the levee into the Renmark vineyard's river blocks",
    centuryFlood: () => "The Renmark vineyard's river blocks are under two metres of water",
    bushfire: () => "Smoke taint fears as Adelaide Hills fires burn in the weeks before vintage",
    megafire: () => "Smoke taint: the Renmark vineyard's whites are tested and half are rejected",
    portStrike: () => "Renmark vineyard's export containers sit on the wharf as the strike drags on",
    pandemic: () => "Cellar door closed at the Renmark vineyard; online sales take off",
    greatVintage: () => "The Renmark vineyard picks some of its best shiraz in years",
    exportDeal: () => "Renmark vineyard signs its first China order since the tariffs",
    commodityCrash: () => "The lower dollar makes the Renmark vineyard's export wine cheaper abroad",
    "*": (r) => `A hard month at the Renmark vineyard during ${lc(r.title)}`,
    good: (r) => `The Renmark vineyard has a good month on ${lc(r.title)}`,
  },
};
const lc = (t) => (/^Cyclone /.test(t) ? t : "the " + (/^China/.test(t) ? t : t[0].toLowerCase() + t.slice(1)));
const NAME = { mine: "The Tom Price mine", restaurants: "Kevin and Fred's", mountainside: "Mountainside", vineyard: "The Renmark vineyard" };

const STATUS = (h, a) => (a <= -0.7 ? "Shut" : a <= -0.3 ? "Badly disrupted" : h < 25 ? "In serious trouble" : h < 45 ? "Under pressure" : a >= 0.2 ? "Booming" : h > 75 ? "Trading well" : "Steady");

export class Managers {
  constructor(save = null) {
    this.s = save && save.v === MANAGERS_VERSION ? structuredClone(save) : { v: MANAGERS_VERSION, sites: {} };
  }
  serialize() { return structuredClone(this.s); }
  view(id) { return this.s.sites[id] || null; }

  /** Call once a month, after the shocks are rolled and after any real sub-game has reported, before the economy advances. */
  month(eco, shocks) {
    const m = eco.month + 1;                                    // the month about to be played
    for (const id of Object.keys(SITES)) {
      if (id === "kurrajong" || eco.ms.reports[id]) continue;                 // a real game (or its own autopilot) has reported
      const st = (this.s.sites[id] = this.s.sites[id] || { health: 70, seen: [], activity: 0, status: "Steady", why: [] });
      const impact = shocks.siteImpact(id, m), snap = eco.snapshot(id);
      const econ = this._economy(id, snap);
      const a = impact.activity;
      st.health = clamp(st.health + 6 * a + 1.2 * econ + 0.04 * (70 - st.health), 0, 100);
      st.activity = +a.toFixed(3); st.econ = +econ.toFixed(3); st.status = STATUS(st.health, a); st.why = impact.why.map((w) => w.title);
      let headline = null;
      for (const w of impact.why) {
        if (st.seen.includes(w.key)) continue;
        st.seen.push(w.key); if (st.seen.length > 30) st.seen.shift();
        const rec = shocks.active.find((r) => r.key === w.key);
        const small = SHOCK_BY_ID[rec.id] && Object.keys(SHOCK_BY_ID[rec.id].tier).length > 1;   // the small version of something that can be big
        if (w.tier === "minor" && rec.tone === "bad" && small) {                        // a small local event: a line only if it really bit
          if (Math.abs(a) >= 0.12) headline = headline || `${NAME[id]} loses a few days' trade to ${lc(rec.title)} nearby`;
          continue;
        }
        const tell = STORY[id][rec.id] || (rec.tone === "good" ? STORY[id].good : STORY[id]["*"]);
        headline = headline || tell(rec);
      }
      if (!headline && st.health < 22 && !st.warned) { st.warned = true; headline = `${SITES[id].title}: the bank calls in the owners as losses mount`; }
      if (st.health > 40) st.warned = false;
      eco.submitReport(id, { activity: a, headline, status: st.status, health: Math.round(st.health), manager: "stand-in" });
    }
  }

  // how kind the wider economy is to this business this month, about -1 to +1 (moves its health, not the nation)
  _economy(id, d) {
    const c = d.commodity, n = d.national;
    switch (SITES[id].kind) {
      case "mine": return clamp(((c.ironOre ?? 100) - 100) / 60 - (n.aud - 0.68) * 1.2, -1, 1);
      case "hospitality": return clamp((d.region.localConfidence - 100) / 40 - (d.costs.wageGrowth - 3.5) / 8, -1, 1);
      case "developer": return clamp(n.dwellingPriceYoY / 15 - (d.costs.financeRate - 8.5) / 5, -1, 1);
      case "vineyard": return clamp(((c.wineBulk ?? 72) - 72) / 30 + ((d.costs.waterAllocation?.murray ?? 80) - 80) / 150 - (n.aud - 0.68) * 1.5, -1, 1);
      default: return 0;
    }
  }
}
