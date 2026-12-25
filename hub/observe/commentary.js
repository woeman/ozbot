// The explainer: short news items that say what the numbers are doing and why, in first-year terms.
// The shocks carry their own "why"; these cover the slow-moving economy in between (inflation leaving the
// target band, the dollar, the Budget, wages against prices, the two seats pulling against each other).
// Pure: commentary(game) reads the month's history and news and returns items to add to the news log.
// Each rule has a cooldown so the ticker teaches without nagging. State: game.notes (plain data, saved).

import { packageOf, packageWarning, watchList } from "../budget.js";

const COOL = 12;
const LOAN = 600000;                      // the example mortgage used in the rate explainers
/** Change in the monthly repayment on a 30-year loan when the rate moves by `d` points from `r`. */
export function repaymentChange(r, d, loan = LOAN) {
  const pay = (rate) => { const i = rate / 1200; return (loan * i) / (1 - Math.pow(1 + i, -360)); };
  return pay(r + d) - pay(r);
}
const money = (x) => "$" + (Math.round(Math.abs(x) / 5) * 5).toLocaleString("en-AU");

export function commentary(game) {
  const h = game.history, n = h.length; if (n < 3) return [];
  const now = h[n - 1], m = now.m, notes = (game.notes = game.notes || {}), out = [];
  const ago = (k) => h[Math.max(0, n - 1 - k)];
  const say = (id, item, cool = COOL) => {
    if (m - (notes[id] ?? -99) < cool) return;
    notes[id] = m; out.push({ kind: "explain", source: "Explainer", icon: "💡", ...item });
  };
  const snap = game.snap, nat = snap.national;

  // --- a rate change this month: what it means for a household
  const rate = game.lastNews.find((x) => x.kind === "rba" && typeof x.from === "number" && Math.abs(x.to - x.from) > 0.001);
  if (rate) {
    const d = rate.to - rate.from, pay = repaymentChange(rate.from + 1.9, d), id = "rate" + (d > 0 ? "Up" : "Down");
    // The first move in a run is explained in full. Later ones in the same direction are added up, at most twice a
    // year, so a string of cuts does not print the same card every meeting.
    const run = now.cash - ago(12).cash, again = m - (notes[id] ?? -99) < 18 && Math.sign(run) === Math.sign(d) && Math.abs(run) > Math.abs(d) + 0.01;
    if (again) {
      say(id, {
        headline: `Rates are now ${Math.abs(run).toFixed(2)} points ${run > 0 ? "higher" : "lower"} than a year ago: about ${money(repaymentChange(ago(12).cash + 1.9, run))} a month ${run > 0 ? "more" : "less"} on a $600,000 mortgage`,
        why: run > 0 ? "Each rise is small, but they add up. This much off household budgets is what slows spending, and it is meant to." : "Each cut is small, but they add up. This much back in household budgets is what lifts spending, and it is meant to.",
        flow: { from: { lon: 151.21, lat: -33.87 }, to: "capitals", kind: "rate", label: `Cash rate ${rate.to.toFixed(2)}%` },
      }, 6);
    } else say(id, {
      headline: `What the rate ${d > 0 ? "rise" : "cut"} means: about ${money(pay)} a month ${d > 0 ? "more" : "less"} on a $600,000 mortgage`,
      why: d > 0 ? "Higher repayments leave households less to spend. Spending slows first, then hiring, and inflation follows down after a year or more. Monetary policy works with long lags." : "Lower repayments leave households more to spend, and borrowing to build or invest gets cheaper. The effect on jobs and prices takes a year or more to arrive.",
      flow: { from: { lon: 151.21, lat: -33.87 }, to: "capitals", kind: "rate", label: `Cash rate ${rate.to.toFixed(2)}%` },
    }, 6);
  }

  // --- inflation and the target band
  const cpi = now.cpi, cpi3 = ago(3).cpi;
  if (cpi > 3.05 && cpi3 <= 3.05) say("cpiAbove", { headline: `Inflation is back above the 2 to 3% target, at ${cpi.toFixed(1)}%`, why: "When prices rise faster than the target for long, people start to expect it and build it into wages and prices. The Reserve Bank raises rates to slow spending before that happens." });
  if (cpi < 3 && cpi > 2 && (cpi3 >= 3.05 || cpi3 <= 1.95)) say("cpiInside", { headline: `Inflation is back inside the target band at ${cpi.toFixed(1)}%`, why: "With inflation on target the Reserve Bank can set rates near neutral: neither pushing the economy along nor holding it back." });
  if (cpi < 1.95 && cpi3 >= 1.95) say("cpiBelow", { headline: `Inflation has slipped below the target band, to ${cpi.toFixed(1)}%`, why: nat.outputGap >= 0 || (now.gdpGrowth >= 2.5 && now.unemployment <= ago(6).unemployment)
    ? "This time it is not weak demand: the economy is growing and hiring. Prices are being held down from the supply side, by things such as a big harvest, cheaper energy or a stronger dollar. Low inflation of that kind tends to pass by itself."
    : "Very low inflation usually means the economy has room to grow: people who want work cannot find it. That is the case for lower interest rates." });

  // --- jobs
  const du = now.unemployment - ago(6).unemployment;
  if (du >= 0.4) say("uUp", { headline: `Unemployment has risen to ${now.unemployment.toFixed(1)}%, up ${du.toFixed(1)} points in six months`, why: "Firms cut hours and hiring when sales slow. Unemployment is a lagging indicator: it keeps rising for a while after the economy has turned." });
  if (du <= -0.4) say("uDown", { headline: `Unemployment has fallen to ${now.unemployment.toFixed(1)}%`, why: "A tight labour market is good for anyone looking for work. If it gets too tight, firms bid up wages faster than productivity grows and inflation follows." });

  // --- real wages
  const real = now.wageGrowth - now.cpi, real6 = ago(6).wageGrowth - ago(6).cpi;
  if (real < -0.3 && real6 >= -0.3) say("realDown", { headline: `Pay packets are going backwards: wages up ${now.wageGrowth.toFixed(1)}%, prices up ${now.cpi.toFixed(1)}%`, why: "Real wages are wages after inflation. When prices rise faster than pay, households can buy less with the same job. That squeeze is also what sets off wage claims and strikes." });
  if (real > 0.3 && real6 <= 0.3) say("realUp", { headline: `Wages are rising faster than prices again`, why: "Real wages are growing, so living standards are rising. It lasts only if productivity grows too; otherwise higher pay just becomes higher prices." });

  // --- the dollar
  const da = (now.aud - ago(3).aud) * 100;
  if (da <= -3) say("audDown", { headline: `The dollar has dropped ${Math.abs(da).toFixed(0)} US cents in three months, to ${(now.aud * 100).toFixed(0)}`, why: "A lower dollar is a shock absorber. Exporters, farmers and tourism earn more for everything they sell abroad; imports and overseas holidays cost more, which adds a little to inflation.", flow: { from: { lon: 118.2, lat: -22.3 }, to: "sites", kind: "trade", label: "Lower dollar helps exporters" } });
  if (da >= 3) say("audUp", { headline: `The dollar has jumped ${da.toFixed(0)} US cents in three months, to ${(now.aud * 100).toFixed(0)}`, why: "A higher dollar makes imports cheaper, which holds inflation down. It squeezes everyone who sells overseas or competes with imports: farmers, winemakers, tourism." });

  // --- the Budget and debt
  if (now.budgetGDP < -3 && ago(3).budgetGDP >= -3) say("deficit", { headline: `The Budget deficit has passed 3% of GDP`, why: "In a downturn the deficit widens by itself: tax falls and welfare rises. Those automatic stabilisers support spending. A deficit that stays large in good times is a different thing: that is a choice." });
  if (now.budgetGDP > 0 && ago(3).budgetGDP <= 0) say("surplus", { headline: `The Budget is back in surplus`, why: "A surplus in good years pays down debt and leaves room to borrow in the next crisis. It also takes spending out of the economy, which helps the Reserve Bank when inflation is high." });
  for (const lvl of [50, 70, 90]) if (now.debtGDP >= lvl && ago(3).debtGDP < lvl) say("debt" + lvl, { headline: `Government debt passes ${lvl}% of GDP`, why: "Debt is not a problem by itself; the cost of servicing it is. Higher debt means more of each Budget goes on interest, and lenders may ask a higher rate." }, 60);

  // --- housing
  const hp = nat.dwellingPriceYoY;
  if (hp > 9) say("housingUp", { headline: `House prices are up ${hp.toFixed(0)}% in a year`, why: "Low rates raise what buyers can borrow, and a fixed supply of homes turns that into higher prices. Owners feel richer and spend more (the wealth effect); first-home buyers are locked out." }, 24);
  if (hp < -5) say("housingDown", { headline: `House prices are down ${Math.abs(hp).toFixed(0)}% in a year`, why: "Falling prices make owners feel poorer, so they spend less, and builders stop starting homes. Recent buyers can owe more than the house is worth." }, 24);

  // --- iron ore
  const ore = now.ironOre / ago(6).ironOre - 1;
  if (ore > 0.22) say("oreUp", { headline: `Iron ore is up ${Math.round(ore * 100)}% in six months`, why: "Australia's biggest export just became more valuable. National income, company tax and the dollar all rise: the terms of trade have improved.", flow: { from: { lon: 118.2, lat: -22.3 }, to: [{ lon: 149.13, lat: -35.31 }, { lon: 115.86, lat: -31.95 }], kind: "money", label: "Mining royalties and company tax" } }, 18);
  if (ore < -0.22) say("oreDown", { headline: `Iron ore is down ${Math.round(-ore * 100)}% in six months`, why: "A fall in the price of the biggest export cuts national income even if the same tonnes are shipped. Company tax falls and the Budget feels it within the year." }, 18);

  // --- the two seats pulling against each other (the AI Bank reacts to the Treasurer)
  const fiscalNews = game.lastNews.find((x) => x.kind === "treasury" && x.major && !x.response);
  if (fiscalNews && cpi > 3.2 && now.cash >= ago(6).cash && /stimulus|support|payments|spending up|increases in payments/i.test(fiscalNews.headline) && !/withdrawn|tighten|repair/i.test(fiscalNews.headline)) {
    // when the player is the Governor, the Bank has said nothing: the player is the Bank
    say("clash", { headline: snap.seats.rba === "player" ? "Extra government spending is working against your interest rates" : "Reserve Bank warns that extra government spending is working against it", why: "With inflation above target, more public spending adds to demand just as the Bank is trying to cool it. Rates then have to stay higher for longer. Fiscal and monetary policy work best pulling the same way." }, 18);
  }
  // --- lags: a year after rates started moving
  const dc = now.cash - ago(12).cash, dcpi = now.cpi - ago(6).cpi;
  if (n > 14 && dc >= 0.75 && dcpi <= -0.4) say("lagUp", { headline: "Last year's rate rises are now showing up: inflation is falling", why: "It takes 12 to 18 months for a change in interest rates to work through spending, jobs and then prices. A central bank has to act on where inflation is heading, not where it is." }, 24);
  if (n > 14 && dc <= -0.75 && now.unemployment < ago(6).unemployment - 0.2) say("lagDown", { headline: "Last year's rate cuts are working: hiring has picked up", why: "Cheaper borrowing lifts spending and building first, then jobs. The full effect of a rate cut takes more than a year." }, 24);

  // --- the day a Budget's measures start (1 July): how big the push or the pull is, and what to watch
  const bs = notes._budgetStart;
  if (bs && bs.m === m && game.fiscal) {
    const levers = game.fiscal(), gdp = game.gdp ? game.gdp() : 2900, vals = Object.fromEntries(levers.map((l) => [l.key, l.current]));
    const pk = packageOf(levers.map((l) => ({ ...l, current: bs.from[l.key] ?? l.current })), vals, {}, gdp);
    if (pk.items.length && Math.abs(pk.push) >= 0.3) {
      const stance = levers.filter((l) => l.signed).reduce((a, l) => a + (l.current - l.base) * l.scale, 0), warn = packageWarning(pk, stance, nat);
      out.push({ kind: "explain", source: "Explainer", icon: "💡", major: pk.size !== "small",
        headline: `The Budget starts today: ${pk.push > 0 ? "about " + Math.abs(pk.push).toFixed(1) + "% of GDP more goes into the economy this year" : "about " + Math.abs(pk.push).toFixed(1) + "% of GDP comes out of the economy this year"}`,
        why: `${pk.items.map((i) => i.text).join("; ")}. ${warn || watchList(pk).slice(0, 2).join(" ")}`,
        flow: { from: { lon: 149.13, lat: -35.31 }, to: "capitals", kind: "money", label: "Budget measures start" } });
    }
  }

  return out;
}
