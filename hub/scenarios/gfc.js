// The global financial crisis, played from October 2008 (three weeks after Lehman Brothers failed) to October 2011.
// Sources for the real figures: Reserve Bank cash rate decisions; ABS 6202.0 (unemployment), 6401.0 (CPI) and
// 5206.0 (GDP); Budget papers 2008-09 to 2011-12 (the two stimulus packages, the deficits, securities on issue).
export default {
  id: "gfc", title: "The global financial crisis", years: "2008 to 2011", icon: "📉", seat: "both",
  tagline: "Wall Street has frozen. Keep Australia out of recession without leaving a mountain of debt.",
  briefing: [
    "It is October 2008. Three weeks ago the investment bank Lehman Brothers failed, and banks around the world have stopped lending to each other. Share markets have lost a third of their value and the price of iron ore and coal is falling fast.",
    "Australia goes in strong: unemployment is 4.3%, the lowest in a generation, the Budget is in surplus and the government owes almost nothing. But inflation is 5.0% after a long boom, so the cash rate is a steep 7.00%.",
    "Every other rich country is about to go into recession. Your job is to see that Australia does not, and to get back to normal afterwards.",
  ],
  start: { year: 2008, month: 10 },
  init: { inflation: 5.0, unemployment: 4.3, cash: 7.0, debtGDP: 5, cost: 0.6 },
  months: 36,
  script: [
    { at: 1, fire: ["gfc", "severe", "sydney"] },
    { at: 1, history: "7 October 2008: the Reserve Bank cut the cash rate by a full point, to 6.00%, its largest cut since 1992", why: "Rate cuts take a year or more to work in full, so a central bank that sees a slump coming cuts early and hard.", major: true },
    { at: 1, history: "14 October 2008: Canberra announced $10.4 billion of cash payments to pensioners and families, and guaranteed every bank deposit", why: "Cash payments are the fastest fiscal tool: the money was in bank accounts by early December." },
    { at: 2, history: "December 2008: the cash rate was cut another full point to 4.25%, three points lower than in August" },
    { at: 4, history: "3 February 2009: the $42 billion Nation Building and Jobs Plan: $900 cheques, school halls, insulation and social housing", why: "The Treasury's advice was \"go early, go hard, go households\": act before the slump arrives, on a scale that matters, with money that will be spent quickly.", major: true },
    { at: 5, shock: { id: "china_stimulus", mag: 1.1, months: 18, title: "China's stimulus", region: "national", severity: "major", headline: "China's 4 trillion yuan stimulus lifts demand for iron ore and coal", why: "China answered the crisis with a building programme worth about an eighth of its economy. Building needs steel, and steel needs Australian iron ore and coal." } },
    { at: 6, history: "April 2009: the cash rate reached 3.00%, the lowest since 1960. Other central banks were at zero", why: "Australia never ran out of room to cut, because it started with rates high." },
    { at: 9, history: "June 2009: unemployment peaked at 5.9%. The Treasury had expected 8.5%" },
    { at: 12, history: "October 2009: the Reserve Bank was the first in the developed world to lift rates again, to 3.25%", why: "Emergency settings are for emergencies. Leaving rates very low once the danger has passed pushes up borrowing, house prices and inflation.", major: true },
    { at: 19, history: "May 2010: the cash rate was back at 4.50%, and the Budget planned a return to surplus within three years" },
    { at: 25, history: "November 2010: the last rise of the cycle, to 4.75%. The mining boom was back" },
  ],
  goalTitle: "Keep Australia out of recession, then get back to normal",
  goalWhy: "A recession is two quarters in a row of a shrinking economy. Almost every rich country had one in 2008 and 2009. The tests: no recession, unemployment never above 6.5%, inflation back near the Reserve Bank's band by the end, and government debt no higher than 20% of GDP.",
  tests: [
    { key: "recession", label: "Recession", target: "none", real: "None (one quarter of falling GDP, December 2008)", kind: "recession" },
    { key: "jobs", label: "Peak unemployment", target: "6.5% or lower", real: "5.9% (June 2009)", kind: "peak", series: "unemployment", max: 6.5 },
    { key: "inflation", label: "Inflation at the end", target: "3.5% or lower", real: "3.4% (September quarter 2011)", kind: "end", series: "cpi", max: 3.5 },
    { key: "debt", label: "Government debt at the end", target: "20% of GDP or less", real: "About 14% of GDP (June 2011)", kind: "end", series: "debtGDP", max: 20, unit: "% of GDP", avg: 1 },
  ],
  need: 3,
  won: "Australia came through the worst world slump since the 1930s without a recession. That is what happened in real life too, and almost nowhere else.",
  lost: "The crisis got the better of the economy this time. In real life Australia was one of very few rich countries to avoid a recession, so it could be done.",
  real: [
    "The Reserve Bank cut the cash rate from 7.25% to 3.00% in seven months, starting before the worst of the news. The government spent about $52 billion (4% of a year's GDP) in two packages: cash to households first, then building. It also guaranteed bank deposits.",
    "Three more things helped. The dollar fell from US98 cents to US60 cents in three months, which cushioned exporters. China's own stimulus brought iron ore and coal prices back within a year. And Australia's banks had made few of the bad loans that sank banks elsewhere.",
    "GDP fell in one quarter only. Unemployment peaked at 5.9%. The Budget went from a surplus of 1.7% of GDP to a deficit of 4.2%, and debt rose from about 5% of GDP to about 14% by mid 2011. The Reserve Bank began lifting rates again in October 2009.",
  ],
  lesson: "When demand collapses, monetary and fiscal policy should both lean against it, early and on a large scale, and both should be wound back once the danger has passed. A floating dollar and a Budget that starts in surplus give a country room to do that.",
  playbook: {
    cards: { gfc: { treasurer: "bigStimulus", rba: "cut100" } },
    rates: { "2008-11": 5.25, "2008-12": 4.25, "2009-02": 3.25, "2009-04": 3.0, "2009-11": 3.5, "2009-12": 3.75, "2010-02": 3.75, "2010-04": 4.25, "2010-05": 4.5, "2010-11": 4.75 },
  },
};
