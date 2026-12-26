// China's trade restrictions on Australian exports, played from October 2020 (a month before the wine tariffs) to October 2023.
// Sources for the real figures: Reserve Bank cash rate decisions and statistical tables G1 (CPI), H5 (labour force), F11 (exchange
// rate) and I2 (commodity prices); ABS 6202.0 (unemployment) and 6401.0 (CPI, as first published); Final Budget Outcomes 2019-20 to
// 2022-23 (deficits, gross debt); Wine Australia export reports and National Vintage Reports (exports to China, inland grape prices);
// Productivity Commission, Trade and Assistance Review 2019-20 and 2021-22 (trade diversion, the cost to GDP); Treasury briefing
// released under FOI 3001 (where the barley and coal went); Lowy Institute, "The big bark but small bite of China's trade coercion"
// (April 2021: the value of the exports targeted); WTO disputes DS598 (barley) and DS602 (wine); the Foreign Minister's and Trade
// Minister's media releases (the $72.7 million for new markets, the end of the barley tariff).

// How far the restrictions, net of any help from Canberra, have pushed the bulk wine price below where it would otherwise be, in per
// cent, this month. It adds up the price moves that the trade ban, the Treasurer's card and the lifting of the ban have put on bulk
// wine, the same way the economy's commodity basket does, and leaves out the seasons and the world market.
const wineLoss = (game) => {
  const ms = game.eco.ms, m = ms.m;
  let x = 0;
  for (const s of ms.basket.shocks || []) {
    if (s.item !== "wineBulk" || m < s.start) continue;
    const after = m - (s.start + s.months);
    x += Math.log(1 + s.pct / 100) * (after < 0 ? 1 : Math.pow(0.85, after + 1));
  }
  return 100 * (1 - Math.exp(x));
};
const WINE_LIMIT = 25;

export default {
  id: "tradeban", title: "China's trade restrictions", years: "2020 to 2023", icon: "🍇", seat: "treasurer",
  tagline: "Beijing shuts out Australian wine, barley and coal. Help the people who are hurt without spending as if the whole country were.",
  briefing: [
    "It is October 2020. Australia is climbing out of the pandemic recession. Unemployment is 6.9%, inflation is 0.7% and the cash rate is 0.25%. This month's Budget is spending heavily to support the recovery, and government debt has passed a third of a year's GDP.",
    "China buys about a third of everything Australia sells abroad, and relations have soured. Since May, Australian barley has faced a tariff (a tax on imports) of 80.5%, and some abattoirs are suspended. Coal, cotton, timber and lobster are being held up at Chinese ports. Wine is next.",
    "The goods being targeted earned about $25 billion a year in China, a little over 1% of GDP. Iron ore, which earns far more, has not been touched. Your job is to decide who needs help, and how much.",
  ],
  start: { year: 2020, month: 10 },
  init: { inflation: 0.8, unemployment: 6.8, cash: 0.25, debtGDP: 34 },
  params: { e0: 0.74 },          // opens the dollar near US72 cents with the cash rate at 0.25%
  months: 36,
  script: [
    // ---- the restrictions, with the Treasurer's card. The severe tier runs 30 months, so they start to lift in May 2023.
    { at: 1, fire: ["tradeBan", "severe", "renmark"] },
    // ---- the recovery from the pandemic: reopening, prices returning to normal, the Delta lockdowns, the border
    { at: 1, shock: { id: "oz_reopening", custom: { title: "Reopening after the lockdowns", shape: "hump", effects: { confC: 0.07, confB: 0.08, housing: 0.05, cost: 0.6, sectors: { ACC: 0.1, RET: 0.03 } } }, mag: 1, months: 24,
      title: "Reopening after the lockdowns", region: "national", severity: "major", headline: "Lockdowns ease and households begin to spend what they saved",
      why: "Households could not spend much during the lockdowns, so they saved. As shops, cafes and state borders reopen that money is spent, and businesses hire again." } },
    { at: 3, shock: { id: "oz_prices", custom: { title: "Prices return to normal", shape: "pulse", effects: { cost: 1.5 } }, mag: 1, months: 9,
      title: "Prices return to normal", region: "national", severity: "minor", supply: true, headline: "Petrol and building costs climb back from their pandemic lows",
      why: "Prices that fell during 2020 are returning to where they were. For a year that shows up as higher inflation, without the economy overheating." } },
    { at: 9, shock: { id: "oz_delta", custom: { title: "Delta lockdowns", shape: "temporary", effects: { confC: -0.04, confB: -0.02, sectors: { ACC: -0.15, RET: -0.04, ART: -0.1 } } }, mag: 1, months: 4,
      title: "Delta lockdowns", region: "national", severity: "major", headline: "Sydney and Melbourne go back into lockdown as the Delta strain spreads",
      why: "A lockdown stops spending on travel, restaurants and events for as long as it lasts. Most of that spending comes back when it ends." } },
    { at: 16, shock: { id: "oz_borders", custom: { title: "The border reopens", shape: "persistent", effects: { migration: 0.8, servicesX: 0.3, confB: 0.07, confC: 0.05, sectors: { EDU: 0.08, ACC: 0.08 } } }, mag: 1, months: 21,
      title: "The border reopens", region: "national", severity: "major", headline: "Australia's border reopens to students, workers and tourists",
      why: "Foreign students and tourists are exports of services: they bring money into the country. Their return adds to demand at a time when jobs are already easy to find." } },
    // ---- the iron ore boom of 2021: the export China could not do without
    { at: 2, shock: { id: "china_stimulus", mag: 1.2, months: 12, title: "China's steel boom", region: "national", severity: "major", headline: "China's steel mills run flat out and the iron ore price climbs",
      why: "China answered the pandemic with a building boom. Building needs steel, steel needs iron ore, and about 60% of China's imported iron ore comes from Australia. This is the one Australian export Beijing cannot easily replace, so it has never been restricted." } },
    { at: 2, commodity: ["ironOre", 20, 9] },
    { at: 5, commodity: ["ironOre", 25, 6] },
    { at: 7, commodity: ["ironOre", 15, 3] },
    { at: 12, commodity: ["ironOre", -20, 3] },
    { at: 16, commodity: ["ironOre", 25, 5] },
    { at: 26, commodity: ["ironOre", 25, 11] },
    // ---- trade diversion: barley finds other buyers, then the war in Ukraine lifts grain prices everywhere
    { at: 6, commodity: ["barley", 15, 11] },
    { at: 17, commodity: ["barley", 40, 12] },
    { at: 17, commodity: ["wheat", 40, 12] },
    // ---- the world inflation of 2021 to 2023
    { at: 9, shock: { id: "oz_supply", custom: { title: "World supply shortages", shape: "hump", effects: { cost: 0.2, worldInfl: 2 } }, mag: 1, months: 24,
      title: "World supply shortages", region: "national", severity: "major", supply: true, headline: "Shipping delays and shortages push up prices around the world",
      why: "Factories and ports cannot keep up with the rush of spending as economies reopen. When supply cannot meet demand, prices rise. Imported goods bring that inflation to Australia." } },
    { at: 17, shock: { id: "oz_energy", custom: { title: "War in Ukraine", shape: "hump", effects: { energy: 0.4, cost: 0.2, commodityPrice: 0.3 } }, mag: 1, months: 20,
      title: "War in Ukraine", region: "national", severity: "major", supply: true, headline: "Russia's invasion of Ukraine sends oil, gas, coal and grain prices soaring",
      why: "Australia pays more for petrol and is paid more for its coal, gas and grain. Households feel the first. Exporters and the Budget feel the second." } },
    { at: 17, commodity: ["coal", 60, 12] },
    { at: 18, shock: { id: "world_rates_up", mag: 1.8, months: 18, title: "World interest rates rise", region: "national", severity: "major", headline: "The United States lifts interest rates at the fastest pace in forty years",
      why: "When interest rates overseas rise faster than Australia's, money moves abroad for the better return and the Australian dollar falls. A lower dollar helps exporters and makes imports dearer." } },

    // ---- what really happened
    { at: 1, history: "3 November 2020: the Reserve Bank cut the cash rate to 0.10% and said it would buy $100 billion of government bonds", why: "With the cash rate almost at zero, buying bonds was a way to push down longer-term interest rates as well." },
    { at: 1, history: "27 November 2020: China announced duties of 107% to 212% on Australian bottled wine, starting the next day. China had been buying about $1.2 billion of it a year", major: true,
      why: "A tariff of that size doubles or triples the shelf price, so sales stop. Wine made for Chinese tastes and sold under a label built up there over years cannot simply be shipped somewhere else." },
    { at: 2, history: "December 2020: Australia took the barley tariff to the World Trade Organization, and Canberra put $72.7 million into helping farmers, fishers and foresters find new markets",
      why: "A case at the World Trade Organization takes years. Finding other buyers can begin at once, and for a bulk grain it takes only months." },
    { at: 5, history: "28 March 2021: China confirmed the wine duties at 116% to 218% for five years. On the same day the JobKeeper wage subsidy ended, a year after it began" },
    { at: 7, history: "May 2021: iron ore passed US$200 a tonne, a record. Australia's exports to China were worth more than before the restrictions began", major: true,
      why: "China targeted goods it could buy elsewhere. It could not replace Australian iron ore, so the export that mattered most was never touched, and the country's income from China rose." },
    { at: 8, history: "June 2021: Australia took the wine duties to the World Trade Organization too. By now barley was selling to Saudi Arabia and South-East Asia, and coal to India, Japan and South Korea",
      why: "This is trade diversion. China bought its barley and coal from other countries, and those countries' old customers bought from Australia. The goods changed places and the sellers lost only a little on price." },
    { at: 14, history: "December 2021: unemployment fell to 4.2%, the lowest since 2008. It had been 6.9% when the wine tariffs began" },
    { at: 19, history: "3 May 2022: with inflation at 5.1%, the Reserve Bank lifted the cash rate to 0.35%, its first rise since 2010. Later that month an election changed the government" },
    { at: 25, history: "15 November 2022: the Prime Minister met China's President, the first meeting between the two countries' leaders since 2016",
      why: "Diplomacy is slow, but only the government that imposed a trade restriction can remove it." },
    { at: 31, history: "May 2023: in real life the thaw came one product at a time. Coal and timber were being let back in during 2023, and China had agreed in April to review the barley tariff. Wine was still shut out" },
    { at: 34, history: "5 August 2023: China removed the 80.5% tariff on Australian barley, after three years and three months", major: true,
      why: "Barley growers had sold every tonne elsewhere in the meantime, at a lower price than Chinese brewers used to pay. When the tariff went, they went straight back." },
    { at: 36, history: "October 2023: three years on, the wine duties were still in place. They were removed on 29 March 2024, and the last restriction, on lobster, in December 2024" },
  ],
  track: { wineLoss },
  goalTitle: "Help the growers who were hit, without a national spending spree",
  goalWhy: "The restrictions fall on a few industries and regions, not on the whole country. The tests: the tariffs cost wine growers no more than 25% of three years' income, inflation is back to 7% or lower at the end, and the Budget deficit at the end is no larger than 2.5% of GDP.",
  tests: [
    { key: "wine", label: "Wine income lost to the tariffs", target: `${WINE_LIMIT}% or less of three years' income`, real: "Not measured this way. Inland Shiraz grapes fell from $660 a tonne in 2020 to $270 in 2023",
      why: "Each month this adds the fall in the bulk wine price caused by the restrictions, after any help from Canberra, and shows the total as a share of three normal years of sales. Seasons and the world market move the price as well. This reading leaves them out.",
      kind: "fn", measure: (rows, q, ctx) => {
        const v = rows.slice(1).map((r) => r.wineLoss).filter((x) => typeof x === "number");
        if (!v.length) return { value: null, text: "Nothing lost yet", ok: true };
        const lost = Math.round(v.reduce((a, b) => a + b, 0) / ctx.total), ok = lost <= WINE_LIMIT;
        return { value: lost, text: `${lost}%${ctx.over ? "" : " so far"}`, ok, credit: ok ? 1 : Math.max(0, 0.6 * (1 - (lost - WINE_LIMIT) / 10)) };
      } },
    { key: "inflation", label: "Inflation at the end", target: "7% or lower", real: "5.4% (September quarter 2023), down from a peak of 7.8%", kind: "end", series: "cpi", max: 7 },
    { key: "budget", label: "Budget balance at the end", target: "a deficit of 2.5% of GDP or smaller", real: "A surplus of 0.9% of GDP (2022-23)", kind: "end", series: "budgetGDP", min: -2.5, unit: "% of GDP", digits: 1, avg: 1 },
  ],
  won: "You helped the growers who were shut out and left the rest of the Budget alone. That is close to what Australia did, and the country as a whole barely felt the restrictions.",
  lost: "This one got away. In real life the restrictions cost the nation very little, because most of the goods found other buyers. The pain was real but narrow, and it called for narrow help.",
  real: [
    "China's measures hit exports worth about $25 billion a year, a little over 1% of GDP. Most of it found another buyer within months: barley went to Saudi Arabia and South-East Asia, and coal to India, Japan and South Korea. The Productivity Commission later put the cost to the whole economy at about one hundredth of 1% of GDP. Iron ore was never restricted, its price hit a record in 2021, and Australia's sales to China rose.",
    "Wine was different. Sales to China fell from about $1.2 billion a year to about $10 million, and wine blended and labelled for that market could not be sold elsewhere at the same price. Inland Shiraz grapes fetched $660 a tonne in 2020 and $270 in 2023. Canberra's response was small and targeted: $72.7 million to find new markets and two cases at the World Trade Organization. It paid no general compensation.",
    "The rest of the economy followed the pandemic recovery, not the trade dispute. Unemployment fell from 6.9% to a low of 3.4% in late 2022, inflation peaked at 7.8% and the cash rate went from 0.10% to 4.10%. The Budget moved from a deficit of 6.5% of GDP in 2020-21 to a surplus of 0.9% in 2022-23, and gross debt ended near 35% of GDP. Barley's tariff was lifted in August 2023, wine's in March 2024 and the lobster ban in December 2024.",
  ],
  lesson: "A trade ban costs a country far less than the headlines suggest, because most goods find another buyer and a floating dollar absorbs part of the blow. The cost lands on the few producers who cannot redirect what they sell. Narrow pain calls for narrow help, not general stimulus. Selling a third of your exports to one customer is a risk in itself.",
  playbook: {
    cards: { tradeBan: { treasurer: "diversify" } },
    // The Board's real decisions, on the game's meeting months (June 2022's 0.85% and March 2023's 3.60% fall between them).
    rates: { "2020-11": 0.1, "2022-05": 0.35, "2022-07": 1.35, "2022-08": 1.85, "2022-09": 2.35, "2022-11": 2.85, "2022-12": 3.1, "2023-02": 3.35, "2023-04": 3.6, "2023-05": 3.85, "2023-07": 4.1 },
    // The pandemic support of the October 2020 Budget, cut back when JobKeeper ended in March 2021 and gone by mid 2022.
    fiscal: { "2020-11": { transfersAdj: 0.03, purchasesAdj: 0.02 }, "2021-04": { transfersAdj: 0.01, purchasesAdj: 0.01 } },
    budgets: { "2022-05": { transfersAdj: 0, purchasesAdj: 0 } },
  },
};
