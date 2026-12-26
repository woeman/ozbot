// The drought of 2017 to 2019 in eastern Australia and the Black Summer fires that ended it, played from January 2018
// to February 2020 (the month the rain came, and the month before the pandemic reached the economy).
// Sources for the real figures: Bureau of Meteorology annual climate statement 2019 and drought statements (rainfall
// records); ABS 5206.0 (GDP and farm GDP), 6401.0 (CPI), 6202.0 (unemployment), 6345.0 (wages) and 7121.0 (the beef
// herd); Reserve Bank cash rate decisions and Statements on Monetary Policy of May and November 2019 (home prices,
// household spending, farm GDP and farm profits); ABARES Australian crop report, February 2019; Final Budget Outcomes
// 2017-18 and 2018-19 and the Budget of April 2019; Treasury evidence to Senate Estimates, February 2019 (the cost to
// growth); AOFM (securities on issue); Prime Minister's announcements of 5 August 2018, October 2018, November 2019
// and 6 January 2020 (drought and fire measures); NSW Department of Primary Industries (drought map, August 2018).
//
// The weather. The economy's weather is random and a scenario cannot script it, so without help the rain breaks this
// drought early in about half of all games. The `soil` reading below is called once a month and holds the soil dry in
// the three regions from the month each one's drought starts, keeps El Niño and La Niña out of it, and lets the rain
// back in after January 2020. The Bureau's own ladder then does the rest: it upgrades New South Wales (May 2019) and
// Queensland (August 2019) to severe droughts, and declares the drought broken in February 2020.
const DRY = [
  // [weather zone, first month, last month, the most moisture the soil may hold]
  ["nswCoast", 4, 9, 0.08], ["nswCoast", 10, 24, 0],
  ["qldInland", 7, 12, 0.08], ["qldInland", 13, 24, 0],
  ["riverland", 12, 24, 0.08],
];
const LAST_DRY_MONTH = 24;   // January 2020
function soil(game) {
  const m = game.snap.month, w = game.eco.ms.weather, z = w.zones;
  if (m <= LAST_DRY_MONTH) { w.ensoIdx = Math.max(-0.45, Math.min(0.45, w.ensoIdx)); w.enso = 0; }
  for (const [id, from, to, cap] of DRY) if (m >= from && m <= to) z[id].soilMoisture = Math.min(z[id].soilMoisture, cap);
  if (m === LAST_DRY_MONTH) for (const id of ["nswCoast", "qldInland", "riverland"]) z[id].soilMoisture = Math.max(z[id].soilMoisture, 0.6);
  return 100 * z.nswCoast.soilMoisture;
}
const background = (id, title, effects, months, headline, why) => ({ id, custom: { title, shape: "hump", effects }, mag: 1, months, title, region: "national", severity: "major", headline, why });

export default {
  id: "megadrought", title: "The big dry", years: "2018 to 2020", icon: "☀", seat: "treasurer",
  tagline: "Three dry years, then the fires. Keep the farm sector going without a Budget blowout or a burst of inflation.",
  briefing: [
    "It is January 2018. Inland Queensland has been dry for years, and 2017 was a poor year for rain across New South Wales and the Murray-Darling Basin, the river system behind most of Australia's irrigated farming. The weather bureau sees no sign of a change.",
    "The rest of the economy is steady but flat. Unemployment is 5.5% and inflation is 1.9%, just under the Reserve Bank's band of 2% to 3%. The cash rate has been 1.50% since August 2016. Wages are growing by only about 2% a year, and home prices in Sydney have started to fall.",
    "The Budget is in a small deficit and the government owes about 28% of GDP. As Treasurer you will be asked for help each time the drought spreads. Farming is only about 2% of the economy, so the task is to help the regions that are hurt without spending as if the whole country were in trouble.",
  ],
  start: { year: 2018, month: 1 },
  init: { inflation: 1.9, unemployment: 5.5, cash: 1.5, debtGDP: 28 },
  params: { uStar0: 5, e0: 0.79 },
  months: 25,
  script: [
    { at: 1, shock: background("oz_flat_households", "Flat wages and falling home prices", { housing: -0.2, cost: -0.3 }, 33,
      "Wages are growing by about 2% a year and home prices in Sydney are falling",
      "Households with slow wage growth and falling home values spend carefully. That holds inflation down for reasons that have nothing to do with the weather.") },
    { at: 4, fire: ["drought", "major", "nswInland"] },
    { at: 7, fire: ["drought", "major", "qldInland"] },
    { at: 7, history: "8 August 2018: the New South Wales government declared 100% of the state to be in drought", why: "A drought is a supply shock: it cuts what farms can produce, whatever people want to buy. No interest rate can change that.", major: true },
    { at: 7, history: "5 August 2018: Canberra announced $190 million of drought help. Couples on the Farm Household Allowance, a fortnightly income payment for farm families, could get up to $12,000 extra", why: "Help that goes only to farm households in trouble costs the Budget very little, because few households qualify." },
    { at: 9, history: "October 2018: the Prime Minister announced a Future Drought Fund of $3.9 billion, growing to $5 billion, to pay out $100 million a year for drought preparation from July 2020", why: "Dams, fodder stores and better soil have to be paid for in the good years. They do nothing for the drought already under way, but they make the next one cheaper." },
    { at: 12, fire: ["drought", "major", "murrayBasin"] },
    { at: 13, shock: background("oz_cautious_spending", "Cautious households", { confC: -0.04, cost: -0.4 }, 24,
      "Households are spending cautiously as home prices in Sydney and Melbourne keep falling",
      "The Reserve Bank later reported that household spending grew by only 1.4% over the year to June 2019, and that home prices in Sydney and Melbourne fell by about 10% over the year to May 2019.") },
    { at: 13, history: "February 2019: the forecaster ABARES put the 2018-19 winter grain crop at 30.4 million tonnes, 20% less than the year before", why: "The Treasury told the Senate that the drought would take about a quarter of a percentage point off economic growth in 2018-19. That is real, but small for the country as a whole." },
    { at: 15, history: "2 April 2019: the Budget forecast a surplus of $7.1 billion for 2019-20, which would have been the first since 2007-08", why: "Drought relief was aimed at farm regions, so it was small enough to fit inside a Budget that was still improving." },
    { at: 17, history: "June 2019: the Reserve Bank cut the cash rate to 1.25%, its first move in almost three years. It cut again in July and in October, to 0.75%", why: "The cuts were not about the drought. Inflation was 1.3% and unemployment had stopped falling, so the whole economy needed support." },
    { at: 20, history: "September 2019: the final Budget result for 2018-19 was a deficit of $0.7 billion, or 0.0% of GDP, down from $10.1 billion (0.6% of GDP) the year before" },
    { at: 22, fire: ["megafire", "severe", "southEast"] },
    { at: 22, history: "November 2019: the Reserve Bank reported that farm output had fallen by about 8% since the middle of 2018, and farm profits by more than 20%" },
    { at: 22, history: "November 2019: Canberra made its drought loans to farmers interest-free for two years, and offered loans of up to $500,000 to small businesses in drought towns", why: "A cheap loan keeps a sound farm going until it rains and is then repaid, so it costs taxpayers far less than a grant of the same size." },
    { at: 24, history: "January 2020: the Bureau of Meteorology confirmed that 2019 was Australia's driest and warmest year on record, with 277.6 mm of rain. The old record was 314.5 mm, set in 1902", major: true },
    { at: 24, history: "6 January 2020: Canberra set up a National Bushfire Recovery Agency with $2 billion. By the end of the season the fires had killed 33 people and destroyed more than 3,000 homes", why: "Rebuilding after a disaster is work the Budget is for. It is a single cost, so it adds to debt once and does not push up prices for long." },
    { at: 25, history: "February 2020: Sydney had 391.6 mm of rain in four days, its heaviest fall since 1990. The rain put out the largest fires and began to end the drought in the east", why: "Only rain ends a drought. Policy can carry farms and towns through to that day, but it cannot bring the day forward.", major: true },
  ],
  track: { soil, farmOutput: (game) => game.snap.industries.AGR.utilisation },
  goalTitle: "Carry the bush through the drought and keep the Budget sound",
  goalWhy: "A drought is a supply shock: it cuts what the country can produce. The damage falls on farms and farm towns, while most of the economy carries on. The tests: farm output never below 72% of normal, inflation never above 3.0%, and a Budget deficit of no more than 2.0% of GDP at the end.",
  tests: [
    { key: "farm", label: "Farm output at its lowest", target: "72% of normal or more", real: "About 76% of its 2017 level (March quarter 2020)", kind: "trough", series: "farmOutput", min: 72, unit: "%", digits: 0 },
    { key: "inflation", label: "Highest inflation", target: "3.0% or lower", real: "2.1% (June quarter 2018)", kind: "peak", series: "cpi", max: 3 },
    { key: "budget", label: "Budget at the end", target: "a deficit of 2.0% of GDP or less", real: "A deficit of 0.0% of GDP (2018-19, the last full year)", kind: "end", series: "budgetGDP", min: -2, unit: "% of GDP", digits: 1 },
  ],
  won: "The farm sector came through the worst drought on record still standing, and the rest of the country hardly paid for it. That is close to what happened in real life.",
  lost: "The drought got the better of the plan this time. In real life farm output fell by about a quarter, but the Budget stayed close to balance and inflation stayed low, so it could be done.",
  real: [
    "The three years from 2017 to 2019 were the driest on record for the Murray-Darling Basin, and 2019 was the driest year on record for Australia, with 277.6 mm of rain. By August 2018 all of New South Wales was in drought. The 2018-19 winter grain crop was 20% smaller than the one before. Farm output fell by 11.3% in 2018-19 and by another 11.5% in 2019-20. The beef herd fell to 21 million head by June 2020, its lowest since 1990.",
    "Canberra aimed its help at farm regions: extra income payments for farm families, drought loans that became interest-free for two years, and a Future Drought Fund of $3.9 billion for preparation. By February 2020 the government counted more than $8 billion of help, much of it loans to be repaid. The Budget still improved, from a deficit of 0.6% of GDP in 2017-18 to 0.0% in 2018-19. The Reserve Bank left the cash rate at 1.50% through 2018 and did not react to the drought.",
    "The Treasury put the cost of the drought at about a quarter of a percentage point of growth in 2018-19. Growth did slow, from 3.2% over the year to June 2018 to 1.5% a year later, but mostly because home prices fell and households spent less. Inflation peaked at 2.1% and fell to 1.3%, so the Reserve Bank cut the cash rate three times in 2019, to 0.75%. The fires of late 2019 killed 33 people, destroyed more than 3,000 homes and burnt more than 17 million hectares. Heavy rain in February 2020 began to end the drought.",
  ],
  lesson: "A drought is a supply shock that falls on one part of the country. Interest rates cannot make it rain, so the central bank looks through it and watches the whole economy instead. The Budget can help, and the help does most good when it is aimed at the farms and towns that are hurt. Preparing in the good years costs less than relief in the bad ones.",
  playbook: {
    cards: { drought: { treasurer: "farmSupport" }, megafire: { treasurer: "recoveryAgency", rba: "lookThrough" } },
    // The real cuts were in June, July and October 2019. The Board does not meet in June or October in this game,
    // so the first two cuts are made together in July and the third in November.
    rates: { "2019-07": 1.0, "2019-11": 0.75 },
  },
};
