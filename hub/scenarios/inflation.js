// The inflation spike of 2022, played from April 2022 (cash rate 0.10%, inflation 5.1%) to April 2025.
// Sources for the real figures: Reserve Bank cash rate decisions and statistical tables F11 (exchange rate), G1 (CPI),
// H1 (GDP), H4 (wages) and H5 (unemployment); the Governor's speech "A Narrow Path" (7 June 2023); ABS 6401.0 (CPI,
// as first published), 6202.0 (unemployment), 5206.0 (GDP and GDP per person) and Overseas Migration;
// Final Budget Outcomes 2021-22 to 2024-25 (the surpluses, gross debt); the Energy Price Relief Plan (December 2022);
// the Treasury on the tax cuts of 1 July 2024; Federal Reserve statements (United States rates).
//
// How the script is built. Engine `cost` is a push on prices in points of annual inflation, `energy` and `commodityPrice`
// are shares (0.19 = 19% dearer), and `confC` and `confB` scale household and business spending. The sizes were fitted so
// that a player who follows the real rate path sees roughly the real inflation, unemployment and growth.
// params: e0 puts the opening dollar near US 74 cents. psiT is how closely the dollar follows export prices. It is set low
// because in these years the dollar did not follow them (it fell while coal and gas were at records), and because a dollar
// that swings with each world's luck in commodity prices would decide the result more than the player does.
const shock = (id, title, shape, effects, months, headline, why, extra = {}) =>
  ({ id, custom: { title, shape, effects }, mag: 1, months, title, region: "national", severity: "minor", headline, why, ...extra });

export default {
  id: "inflation", title: "The inflation spike", years: "2022 to 2025", icon: "🛒", seat: "rba",
  tagline: "Inflation is 5.1% and climbing. Bring it back to the band without throwing people out of work.",
  briefing: [
    "It is April 2022. The pandemic is easing, but factories and ports around the world are still behind on their orders, and in February Russia invaded Ukraine. The prices of petrol, gas, coal, wheat and building materials are jumping.",
    "Inflation, the rise in consumer prices over a year, is 5.1%. The Reserve Bank's target is 2 to 3%. Unemployment is 4.0% and falling. The cash rate is still at its emergency setting of 0.10%, where it has been since November 2020.",
    "You are the Governor. Raise rates too little or too late and high inflation becomes a habit. Raise them too far and you cause a recession that was not needed. The Bank called the space between the two a narrow path.",
  ],
  start: { year: 2022, month: 4 },
  init: { inflation: 5.1, unemployment: 4.0, cash: 0.1, debtGDP: 39, cost: 0.5 },
  params: { e0: 0.76, psiT: 0.25 },
  months: 36,
  script: [
    // The supply shock: energy and food from the war, shortages at home.
    { at: 1, shock: shock("oz_war", "War in Ukraine", "hump", { energy: 0.19, worldInfl: 5 }, 18,
      "War in Ukraine keeps oil, gas, coal and wheat prices high around the world",
      "Russia is a large exporter of energy and grain. Dearer energy raises the cost of making and moving almost everything, so prices rise even though nobody is spending more. Economists call this a supply shock.", { severity: "major", supply: true }) },
    { at: 1, shock: shock("oz_shortages", "Shortages", "pulse", { cost: 3.0 }, 6,
      "Floods, a shortage of building materials and clogged ports push up the price of food, new homes and imported goods",
      "When goods are scarce, sellers can raise their prices. Higher interest rates cannot grow lettuces or unload ships, so this part of inflation fades only when supply recovers.", { severity: "major", supply: true }) },
    { at: 1, shock: shock("oz_reopening", "Reopening", "hump", { confC: 0.012, confB: 0.018 }, 9,
      "Households spend the savings they built up during the lockdowns",
      "Shops and borders are open again and people have money to spend. Strong demand lets firms pass their higher costs on to customers, which spreads a rise in a few prices into a rise in most prices.") },
    { at: 1, shock: shock("oz_windfall", "Export windfall", "hump", { commodityPrice: 0.43, commodityDemand: 0.03 }, 30,
      "Coal and gas exports earn record prices, and company tax pours into the Budget",
      "Australia sells the energy the world is short of. Higher export prices lift national income and tax revenue without any decision by the Treasurer.") },
    { at: 1, shock: { id: "world_rates_up", mag: 3.0, months: 15, title: "World interest rates rise", region: "national", severity: "major",
      headline: "The United States Federal Reserve lifts its rate by half a point and signals many more rises",
      why: "American rates went from near zero to more than 5% in 16 months. Higher rates abroad draw money out of Australian dollars, which weakens the dollar and makes imports dearer." } },
    { at: 1, history: "3 May 2022: the Reserve Bank lifted the cash rate from 0.10% to 0.35%, its first rise since November 2010", why: "The emergency was over. With inflation at 5.1% and unemployment at 4.0%, a cash rate near zero was adding to spending that the economy could not supply.", major: true },
    { at: 2, history: "7 June 2022: a rise of half a point, to 0.85%, the first of four half-point rises in a row", why: "A rate rise takes a year or more to slow spending in full. Starting from a rate near zero, the Bank moved in large steps to get back to a normal setting quickly." },
    { at: 3, history: "July 2022: unemployment for June was 3.5%, the lowest since August 1974" },
    // Supply starts to recover; demand is still strong.
    { at: 5, shock: shock("oz_supply_recovers", "Supply recovers", "hump", { cost: -1.7 }, 26,
      "Shipping costs are falling and shelves are filling again",
      "As ports clear and factories catch up, the prices of goods stop rising and some fall. This takes pressure off inflation whatever the Reserve Bank does.", { supply: true }) },
    { at: 6, history: "4 October 2022: the Bank slowed to a quarter-point rise, to 2.60%. The cash rate had risen 2.5 points in five months", why: "Most of the effect of the earlier rises was still to come. Smaller steps gave the Bank time to see how hard they would bite." },
    { at: 8, history: "December 2022: governments capped the price of gas at $12 a gigajoule and of coal for power stations at $125 a tonne", why: "A price cap acts on the cost of energy directly. Unlike a cash payment, it does not give households more to spend." },
    { at: 9, history: "January 2023: inflation over 2022 was 7.8%, the highest since 1990", why: "By now prices were rising for services as well as goods, a sign that strong demand, and not only scarce supply, was at work." },
    { at: 9, shock: { id: "migration_surge", mag: 1.2, months: 18, title: "Migration returns", region: "national", severity: "minor",
      headline: "Students and workers return: net migration is heading for more than 500,000 in a year, and rents climb",
      why: "New arrivals fill job vacancies, which eases the pressure on wages. They also need somewhere to live, and homes cannot be built quickly." } },
    { at: 14, history: "6 June 2023: the cash rate reached 4.10% after 12 rises in 13 months. The next day the Governor called the task a \"narrow path\"", why: "The aim was to bring inflation down while keeping as many of the new jobs as possible. That meant accepting a slower fall in inflation than a harder squeeze would bring.", major: true },
    { at: 17, history: "22 September 2023: the Budget for 2022-23 finished $22.1 billion in surplus (0.9% of GDP), the first surplus in 15 years", why: "High export prices and strong employment lifted tax revenue. Saving the extra, not spending it, kept the Budget from adding to demand while the Bank was trying to slow it." },
    { at: 19, history: "7 November 2023: the thirteenth and last rise, to 4.35%, the first under the new Governor, Michele Bullock" },
    { at: 27, shock: shock("oz_taxcuts", "Tax cuts", "persistent", { confC: 0.02, confB: 0.03 }, 12,
      "Income tax cuts begin for every taxpayer",
      "Lower tax leaves households with more to spend. That supports jobs, and it also slows the fall in inflation a little.") },
    { at: 27, shock: shock("oz_rebates", "Electricity rebates", "pulse", { cost: -1.1 }, 9,
      "A $300 electricity rebate for every household lowers measured inflation",
      "The rebate cuts the bill that the statisticians record, so the consumer price index falls for a while. It does not make electricity cheaper to produce, so the Reserve Bank watches prices without it.") },
    { at: 27, history: "1 July 2024: income tax cuts began for all 13.6 million taxpayers, and a $300 electricity rebate for every household started" },
    { at: 34, history: "18 February 2025: the first cut since 2020, to 4.10%. Inflation was 2.4% and unemployment 4.0%", why: "Once inflation is heading back to the target, holding rates high only costs jobs. The cut came 15 months after the last rise.", major: true },
    { at: 35, history: "5 March 2025: the national accounts showed GDP per person rising at last, after seven quarterly falls in a row. Total GDP grew in every one of those quarters", why: "The population was growing quickly, so the whole economy grew while the average person's share shrank. That is why there was no recession on paper but it felt like one to many households." },
  ],
  goalTitle: "Bring inflation back to the band and keep the jobs",
  goalWhy: "The longer inflation runs, the harder it is to stop, because people come to expect it. But the cure, higher interest rates, works by slowing spending, and that costs jobs. The tests: inflation between 1% and 3% at the end, inflation under 4% by June 2024, unemployment never above 4.5%, and no recession (two quarters in a row of a shrinking economy).",
  tests: [
    { key: "inflation", label: "Inflation at the end", target: "1.0% to 3.0%", real: "2.4% (March quarter 2025)", kind: "end", series: "cpi", min: 1.0, max: 3.0,
      why: "Inside the Reserve Bank's band of 2 to 3%, or no more than a point under it. Inflation far below the band means the economy was squeezed harder than it needed to be." },
    { key: "pace", label: "Inflation back under 4%", target: "by June 2024", real: "3.6% (March quarter 2024)", kind: "reach", series: "cpi", max: 3.9, by: 26,
      why: "Two years of high inflation is long enough for people to start expecting it." },
    { key: "jobs", label: "Peak unemployment", target: "4.5% or lower", real: "4.2% (July 2024)", kind: "peak", series: "unemployment", max: 4.5 },
    { key: "recession", label: "Recession", target: "none", real: "None (but GDP per person fell for seven quarters)", kind: "recession" },
  ],
  need: 3,
  won: "Inflation is back near the band and the jobs gained after the pandemic were kept. That is what happened in real life too, more slowly than in some countries, but with unemployment still close to 4%.",
  lost: "The path was too narrow this time. In real life inflation was back inside the band in three years, unemployment stayed close to 4% and there was no recession, so it could be done.",
  real: [
    "The Reserve Bank lifted the cash rate 13 times, from 0.10% in May 2022 to 4.35% in November 2023. The first eight rises came at eight meetings in a row, four of them by half a point. It then held the rate for 15 months and made its first cut, to 4.10%, in February 2025.",
    "Inflation peaked at 7.8% over the year to December 2022, the highest since 1990, and was 2.4% by the March quarter of 2025. Part of the fall came by itself as shipping, energy and food prices settled. The rest needed spending to slow. Unemployment fell to 3.4% in late 2022, the lowest since 1974, and was still only 4.1% in early 2025. Wages did not chase prices: wage growth peaked at 4.3%.",
    "The cost was a long squeeze on living standards. Total GDP kept growing, so there was no recession, but GDP per person fell for seven quarters in a row. The Budget did not push the other way at first: a jump in tax revenue was largely saved, giving surpluses of 0.9% of GDP in 2022-23 and 0.6% in 2023-24, and gross debt fell from 39% of GDP to 34%. From July 2024 tax cuts and electricity rebates gave households some relief.",
  ],
  lesson: "Inflation that starts with a supply shock still has to be met by slowing demand. If it is not, people come to expect high inflation, set their prices and wages to match, and it feeds on itself. The skill is to slow the economy enough but no more, with a Budget that does not push the other way.",
  // The real Board also met in March, June and October. The game has no meeting in those months, so the rises of
  // June 2022 (to 0.85%), October 2022 (to 2.60%), March 2023 (to 3.60%) and June 2023 (to 4.10%) are folded into the next meeting.
  playbook: {
    rates: { "2022-05": 0.35, "2022-07": 1.35, "2022-08": 1.85, "2022-09": 2.35, "2022-11": 2.85, "2022-12": 3.1, "2023-02": 3.35, "2023-04": 3.6, "2023-05": 3.85, "2023-07": 4.1, "2023-11": 4.35, "2025-02": 4.1 },
  },
};
