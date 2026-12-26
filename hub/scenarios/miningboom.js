// The mining boom, played from April 2005 (the month iron ore contract prices rose 71.5%) to July 2008, two months
// before Lehman Brothers failed.
// Sources for the real figures: Reserve Bank cash rate decisions and media releases (2005 to 2008), and its statistical
// tables F11 (the dollar, month-end), H1 (GDP and the terms of trade), H5 (unemployment) and I2 (commodity prices);
// ABS 6401.0 (CPI: 2.4% in the March quarter 2005, 4.0% in the June quarter 2006, 4.5% in the June quarter 2008, 5.0% in
// the September quarter 2008) and 6202.0 (unemployment); Budget papers 2005-06 to 2008-09 and the Final Budget Outcomes
// (surpluses of $13.6, $15.8, $17.2 and $19.7 billion; the three rounds of income tax cuts; net and gross debt); the
// Treasury's Economic Roundup, Summer 2008 (Laurie and McDonald, "A perspective on trends in Australian Government
// spending"); the Department of Finance (Future Fund); the IMF's 2008 Article IV report on Australia (terms of trade);
// ABARE Australian Commodities, June 2008 (coal contracts); the US Federal Reserve (federal funds target).
//
// How the script is built. Each stage of the boom is one custom event that lasts until October 2008, three months after
// the scenario ends: higher commodity prices, more export demand, and the investment and confidence that came with them. `params` sets the dollar's anchor, a neutral
// cash rate of about 5.5% and a natural rate of unemployment of 5.3% (their values in the mid 2000s), and makes the
// dollar and import prices less sensitive to commodity prices than the game's default, as they were in these years.
// The playbook's Budgets stand in for the income tax cuts with the "payments to households" lever, at about half their
// real size as a share of GDP. Two reasons: part of a tax cut is saved where a payment is mostly spent, and the game's
// Budget opens in balance (the real one opened 1.5% of GDP in surplus), so its windfall is smaller than the real one.
const stage = (id, title, months, effects, headline, why) => ({ id, custom: { title, shape: "pulse", effects }, mag: 1, months, title, region: "national", severity: "major", headline, why });
const abroad = (id, title, worldRate, months, headline, why) => ({ id, custom: { title, shape: "pulse", effects: { worldRate } }, mag: 1, months, title, region: "national", severity: "minor", headline, why });

export default {
  id: "miningboom", title: "The mining boom", years: "2005 to 2008", icon: "⛏", seat: "both",
  tagline: "China wants all the iron ore and coal Australia can dig. Manage the good fortune without letting inflation get away.",
  briefing: [
    "It is April 2005. China is building cities, railways and factories faster than any country has before, and all of it needs steel. This month the contract price of Australian iron ore rose by 71.5%, and coal is following.",
    "Australia starts in good shape after fourteen years of growth. Unemployment is 5.1%, the lowest since the 1970s. Inflation is 2.4%, inside the Reserve Bank's target of 2 to 3%. The cash rate is 5.50% after a rise in March, and the Commonwealth owes only about 6% of GDP.",
    "A boom sounds easy to manage, but there is little spare capacity left: few idle workers and few idle machines. Money is about to pour into company profits, pay packets and the Budget. Your job is to decide how much of it to save, and to stop the boom turning into inflation without choking it off.",
  ],
  start: { year: 2005, month: 4 },
  init: { inflation: 2.4, unemployment: 5.1, cash: 5.5, debtGDP: 6 },
  params: { e0: 0.77, rNeutralCash: 3.0, uStar0: 5.3, psiT: 0.35, passThrough: 0.04 },
  months: 39,
  script: [
    // ---- 2005: the first leap in contract prices
    { at: 1, shock: stage("oz_boom_2005", "China's demand for resources", 42, { commodityPrice: 0.20, commodityDemand: 0.02, confB: 0.015, confC: 0.003 },
      "China's steel mills agree to pay 71.5% more for Australian iron ore, and coal prices leap too",
      "Australia sells iron ore and coal and buys manufactured goods. When export prices rise faster than import prices (a rise in the terms of trade), the same exports buy more imports, so the whole country's income goes up.") },
    { at: 1, commodity: ["ironOre", 35, 42] },
    { at: 1, commodity: ["coal", 40, 42] },
    { at: 1, history: "10 May 2005: the Budget cut income tax by $21.7 billion over four years (about 0.5% of GDP a year), with a surplus of 1.5% of GDP",
      why: "The Budget was in surplus because the boom was lifting tax revenue. A tax cut hands that revenue back to households, who spend most of it." },
    { at: 4, shock: abroad("oz_us_rates_up", "United States interest rates rise", 1.75, 25,
      "The United States lifts its official interest rate to 3.50% and signals more rises to come",
      "Investors move money to where interest rates are higher. As American rates catch up with Australia's, there is less reason to buy Australian dollars, which holds the dollar back.") },
    // ---- 2006: prices rise again, net debt is paid off, the first rate rises
    { at: 12, history: "21 April 2006: the Commonwealth paid off the last of its net debt, down from 18.5% of GDP ten years earlier. In May it put $18 billion (1.8% of GDP) into a new Future Fund",
      why: "Saving a windfall keeps that money out of an economy that is already at full stretch, and leaves the government room to spend when a downturn comes.", major: true },
    { at: 13, shock: stage("oz_boom_2006", "The boom spreads", 30, { commodityPrice: 0.15, commodityDemand: 0.02, confB: 0.03, confC: 0.005 },
      "Iron ore contract prices rise another 19%, and miners order new mines, railways and ports",
      "High prices make new mines worth building. Building them takes workers, steel and machines away from the rest of the economy before a single extra tonne is shipped.") },
    { at: 13, history: "3 May 2006: the Reserve Bank raised the cash rate to 5.75%. Six days later the Budget cut income tax by another $36.7 billion over four years (about 0.8% of GDP a year)",
      why: "Here the two arms of policy pulled in opposite directions. The Reserve Bank was trying to slow spending while the Budget was adding to it.", major: true },
    { at: 16, history: "2 August 2006: the cash rate rose to 6.00%. Inflation had reached 4.0%, pushed up by petrol and by the price of bananas after Cyclone Larry",
      why: "A central bank usually looks through a price rise that comes from a cyclone, because it reverses when the crop recovers. What worried the Reserve Bank was the pressure on wages and prices underneath." },
    { at: 19, history: "8 November 2006: the third rise of the year took the cash rate to 6.25%" },
    // ---- 2007: full stretch
    { at: 21, shock: stage("oz_boom_2007", "Investment boom", 21, { commodityPrice: 0.10, commodityDemand: 0.02, confB: 0.04, confC: 0.012, migration: 0.2 },
      "Business investment surges, share prices climb and more migrants arrive to fill the jobs",
      "Rising incomes, share prices and home values make households feel richer, so they spend more. The boom is no longer only about mining.") },
    { at: 25, history: "8 May 2007: the Budget cut income tax by a further $31.5 billion over four years (about 0.7% of GDP a year). The surplus was 1.6% of GDP",
      why: "A surplus can still be too small. What matters for inflation is whether the Budget is adding to demand or taking away from it, and each of these Budgets added." },
    { at: 27, shock: { id: "skills_shortage", mag: 0.6, months: 15, title: "Shortages of workers and port capacity", region: "national", severity: "major", supply: true,
      headline: "Employers cannot find skilled workers, and dozens of coal ships queue off Newcastle",
      why: "When nearly everyone who wants a job has one, firms can only expand by bidding workers away from each other with higher pay. Costs rise, and prices follow." } },
    { at: 28, history: "8 August 2007: the cash rate rose to 6.50%. Unemployment was 4.3%, and the Reserve Bank said the economy was running close to its capacity" },
    { at: 31, shock: stage("oz_boom_late_2007", "Commodity prices climb again", 12, { commodityPrice: 0.12, commodityDemand: 0.03, confB: 0.05, confC: 0.008 },
      "Commodity prices climb again as China's economy grows by more than 10% a year",
      "Australia's terms of trade were now at their highest since the wool boom of the early 1950s.") },
    { at: 31, history: "7 November 2007: the Reserve Bank raised the cash rate to 6.75% in the middle of an election campaign in which both sides promised more than $30 billion of new tax cuts",
      why: "The Reserve Bank sets rates independently of the government, so that an election does not delay a decision the economy needs." },
    // ---- 2008: the last leap
    { at: 33, shock: abroad("oz_us_rates_down", "United States interest rates fall", -1.25, 9,
      "The United States cuts its official interest rate to 3.00% as its housing market slumps",
      "With American rates falling and Australian rates rising, money flows towards Australia and the dollar climbs. A high dollar makes imports cheaper, and makes life harder for farmers, manufacturers and tourism operators.") },
    { at: 34, history: "5 February 2008: the cash rate rose to 7.00%. Unemployment fell to 4.0% that month, the lowest since monthly records began in 1978" },
    { at: 35, history: "4 March 2008: the eighth and last rise took the cash rate to 7.25%. The Reserve Bank said demand had been growing faster than the economy's capacity to supply it",
      why: "When spending grows faster than the economy can produce, the difference shows up as higher prices. Only slower spending or more capacity can close the gap." },
    { at: 36, shock: stage("oz_boom_2008", "The 2008 contract round", 6, { commodityPrice: 0.45, commodityDemand: 0.04, confB: 0.07, confC: 0.01 },
      "Iron ore contract prices rise by at least 65% and the price of coking coal triples",
      "This was the largest single jump in export prices of the whole boom, and it arrived when the economy had no spare capacity at all.") },
    { at: 36, commodity: ["ironOre", 20, 6] },
    { at: 36, commodity: ["coal", 80, 6] },
    { at: 37, history: "13 May 2008: the new government's first Budget planned a surplus of 1.8% of GDP, and delivered the tax cuts promised at the election" },
    { at: 39, history: "July 2008: inflation reached 4.5%, on its way to 5.0% by September. The dollar had ended June at US 96 cents",
      why: "Inflation this far above the 2 to 3% target was the cost of the boom being allowed to run ahead of the economy's capacity.", major: true },
  ],
  goalTitle: "Manage the boom: keep inflation down and save the windfall",
  goalWhy: "When an economy is already at full stretch, extra spending pushes up prices instead of output. The tests: inflation never above 3.5%, unemployment no higher than 5.0% at the end, the Budget in surplus at the end, and a cash rate that finishes 1.5 to 5 points above inflation, so that borrowing is neither cheap nor crushing.",
  track: { realRate: (game) => game.snap.national.cash - game.snap.national.cpi },
  tests: [
    { key: "inflation", label: "Peak inflation", target: "3.5% or lower", real: "4.5% (June quarter 2008), and 5.0% by September", kind: "peak", series: "cpi", max: 3.5,
      why: "The Reserve Bank's target is 2 to 3%. A boom that pushes inflation well past it has been allowed to run too hot." },
    { key: "jobs", label: "Unemployment at the end", target: "5.0% or lower", real: "4.2% (June 2008)", kind: "end", series: "unemployment", max: 5.0,
      why: "Slamming on the brakes would stop inflation too, at the cost of jobs the boom should have delivered." },
    { key: "budget", label: "Budget balance at the end", target: "in surplus", real: "Surplus of 1.7% of GDP (2007-08)", kind: "end", series: "budgetGDP", min: 0, unit: "% of GDP", digits: 1,
      why: "A boom fills the Treasury without anyone lifting a finger. A Budget that is not in surplus at the top of a boom never will be." },
    { key: "real", label: "Cash rate less inflation at the end", target: "1.5 to 5 points", real: "2.75 points (cash rate 7.25%, inflation 4.5%)", kind: "end", series: "realRate", min: 1.5, max: 5, unit: " points",
      why: "What matters to a borrower is the interest rate after inflation. If the cash rate is barely above inflation, money is still cheap and the boom is still being fed. If it is far above, money is crushing." },
  ],
  need: 3,
  won: "You kept the boom from boiling over. Real Australia passed three of these four tests: it banked its surpluses and kept people in work, but it let inflation climb to 5%.",
  lost: "The boom got the better of the economy this time. Real Australia passed three of these four tests: it banked its surpluses and kept people in work, but it let inflation climb to 5%.",
  real: [
    "The Reserve Bank raised the cash rate eight times, from 5.25% at the start of 2005 to 7.25% in March 2008. It was not enough. Inflation reached 4.5% in June 2008 and 5.0% in September, far above the 2 to 3% target.",
    "The government ran a surplus every year, between 1.5% and 1.7% of GDP, paid off its net debt in April 2006 and started the Future Fund. But it also cut income tax in three Budgets running, each time by 0.5 to 0.8% of GDP a year. The Treasury calculated in 2008 that over the years 2004-05 to 2010-11 unexpected revenue and other surprises added $391 billion to the Budget, and that new spending and tax cuts gave $314 billion of it back.",
    "Unemployment fell from 5.1% to 4.0%, the lowest since monthly records began in 1978. The dollar rose from US 78 cents to US 96 cents, which squeezed the farmers, manufacturers and tourism operators who had no boom of their own. Because the Budget kept adding to spending while the economy was at full stretch, interest rates had to do more of the work. Even so, when the global financial crisis arrived late in 2008, Australia met it with no net debt and a cash rate high enough to be cut by more than four points.",
  ],
  lesson: "A boom is the time to save. When the economy is already at full capacity, tax cuts and extra spending add to inflation and leave the Reserve Bank to restrain it with higher interest rates. A windfall that may not last should not pay for permanent promises. And a boom in one industry lifts the dollar, which squeezes every other exporter.",
  playbook: {
    // The eight real rises that fall inside the scenario (the March 2005 rise is in the opening cash rate). The Board in
    // the game does not meet in March, so the rise of 4 March 2008 is entered at the April meeting.
    rates: { "2006-05": 5.75, "2006-08": 6.0, "2006-11": 6.25, "2007-08": 6.5, "2007-11": 6.75, "2008-02": 7.0, "2008-04": 7.25 },
    // The income tax cuts of the 2005, 2006, 2007 and 2008 Budgets. The game has no income tax lever, so they are
    // entered as payments to households, rising by 0.3% of GDP a year.
    budgets: { "2005-05": { transfersAdj: 0.003 }, "2006-05": { transfersAdj: 0.006 }, "2007-05": { transfersAdj: 0.009 }, "2008-05": { transfersAdj: 0.012 } },
  },
};
