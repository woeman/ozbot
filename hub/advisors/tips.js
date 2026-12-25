// What the advisers say. Pure and DOM-free: it reads the hub's game (snapshot, history, news) and
// returns briefings, so it runs under node for tests. Each briefing is
//   { id, who, level, mood, title, text, action }
// level: "urgent" | "watch" | "good" | "info".   action: { label, do: [verb, arg] } for the screen.
// A briefing's id carries a period (see `every`), so a standing problem is raised again now and then,
// not every month.
import { pct, signed, cents, MONTHS } from "../ui/dom.js";
import { GOAL } from "../goal.js";
import { packageOf, packageLine, packageWarning, watchList } from "../budget.js";

const RANK = { urgent: 3, watch: 2, good: 1, info: 0 };
const MOOD = { urgent: "argue", watch: "point", good: "cheer", info: "talk" };
const one = (x) => Math.abs(x).toFixed(1);
const ago = (h, n, key) => (h.length > n ? h[h.length - 1][key] - h[h.length - 1 - n][key] : 0);
const lastN = (h, n) => h.slice(-n);
const inBand = (x) => x >= 2 && x <= 3;

const SHOCK_NOTES = {
  drought: ["malthus", "Drought", "A drought is a supply shock: farms grow less, so food prices rise while output falls. The Reserve Bank cannot fix that with rates. Help for the regions is a job for the Treasurer.", ["lens", "rain"]],
  floods: ["malthus", "Floods", "Floods wreck crops, roads and homes at once. Prices jump for a few months, then rebuilding adds work. Look through the price spike and help the regions rebuild.", ["lens", "rain"]],
  cyclone: ["malthus", "Cyclone", "A cyclone shuts ports and mines in the north for weeks and flattens crops. Exports dip, then recover. It is a short, sharp supply shock.", ["lens", "rain"]],
  bushfires: ["malthus", "Bushfires", "Fires cost homes, stock and a tourist season. Confidence falls with the smoke. Relief spending now is cheap next to a region that never recovers.", ["site", "mountainside"]],
  china_property_slump: ["ricardo", "China's property slump", "China builds fewer apartments, so it buys less steel, so it buys less of our iron ore. Expect a weaker dollar and thinner company tax from the miners.", ["site", "mine"]],
  commodity_supercycle: ["ricardo", "Commodity boom", "The world is paying more for what we dig up. The dollar rises, the Budget fills with mining tax, and the west booms. Booms end, so bank the windfall.", ["site", "mine"]],
  global_financial_crisis: ["keynes", "Global financial crisis", "Credit has frozen worldwide and confidence has gone with it. Households and firms will stop spending together. This is the moment for the Treasury to spend and the Bank to cut, quickly.", ["drawer", "treasurer"]],
  oil_shock: ["hayek", "Oil price shock", "Dearer oil pushes prices up and spending power down at the same time. Raising rates will not pump more oil. Watch whether wages and other prices start to follow.", ["chart", "cpi"]],
  housing_frenzy: ["luxemburg", "Housing frenzy", "House prices are running far ahead of pay. Owners feel rich and borrow more, and first-home buyers are shut out. Debt this high makes every later rate rise hurt more.", ["lens", "housing"]],
  tourism_surge: ["smith", "Tourism surge", "Visitors are pouring in. That is good news for the restaurants at Lorne and the snow at Jindabyne, and it lifts the dollar a little.", ["site", "restaurants"]],
};

const SITE_NOTES = {
  kurrajong: (d) => `The farm sells grain and cattle at world prices, so a weaker dollar helps it. Business loans across the country cost about ${pct(d.costs.financeRate, 2)} (the farm's own bank rate is on its panel), so every rate rise costs it. ${d.region.weather.soilMoisture < 0.33 ? "The soil is dry: the next crop is at risk." : "The soil has moisture in it, which matters more than any policy."}`,
  mountainside: (d) => `A developer lives on borrowed money and buyer confidence. Business finance costs about ${pct(d.costs.financeRate, 2)} across the country and building costs are ${Math.round(d.costs.constructionCosts)} against 100 at the start. High mortgage rates thin out the buyers.`,
  restaurants: (d) => `Restaurants are the first thing households cut. Local confidence is ${Math.round(d.region.localConfidence)} (100 is normal) and visitors are at ${Math.round(d.region.tourism.domestic)}. Wages are their biggest cost and are growing ${pct(d.costs.wageGrowth)} a year.`,
  mine: (d) => `The mine sells iron ore priced in US dollars, mostly to China. Ore is at ${Math.round(d.commodity.ironOre)} (100 is normal). A weaker Australian dollar means more dollars at home for each tonne.`,
  vineyard: (d) => `Too much wine and too few buyers: bulk wine is at ${Math.round(d.commodity.wineBulk)} (100 is normal). ${d.costs.waterAllocation ? `Murray water allocation is ${Math.round(d.costs.waterAllocation.murray)}%.` : ""} Growers here are deciding whether to pull out vines.`,
};

const CHART_NOTES = {
  cash: ["hayek", "The cash rate", (n) => `The cash rate is what banks pay to borrow overnight. Every other rate follows it: mortgages are at ${pct(n.mortgageRate, 2)} now. Higher rates slow spending and, a year or so later, inflation.`],
  cpi: ["hayek", "Inflation", (n) => `Inflation is how fast prices are rising over the year. The Bank aims for 2 to 3%, the shaded band. At ${pct(n.cpi)} it is ${n.cpi > 3 ? "above" : n.cpi < 2 ? "below" : "inside"} the band. Underlying inflation, which strips out the wildest prices, is ${pct(n.underlying)}.`],
  unemployment: ["luxemburg", "Unemployment", (n) => `This is the share of people who want work and cannot find it. Below about ${pct(n.naturalRate)} employers bid up wages and inflation rises. Each point is roughly 150,000 people.`],
  gdpGrowth: ["keynes", "Growth", (n) => `Growth is the change in everything the country produces, after inflation. Around 2.5% keeps unemployment steady. Two quarters of falling output is called a recession.`],
  wageGrowth: ["luxemburg", "Wages", (n) => `Wages are growing ${pct(n.wageGrowth)} and prices ${pct(n.cpi)}, so real pay is ${n.wageGrowth >= n.cpi ? "rising" : "falling"} by about ${one(n.wageGrowth - n.cpi)} points a year. That gap is what households feel.`],
  mortgageRate: ["luxemburg", "The mortgage rate", (n) => `Most Australian home loans are variable, so a change in the cash rate reaches household budgets within weeks. Households owe about ${Math.round(n.householdDebtIncome)}% of a year's income.`],
  dwellingPrices: ["luxemburg", "House prices", (n) => `Cheaper money lifts house prices, and dearer money lowers them. Rising prices make owners spend more freely. Prices are ${signed(n.dwellingPriceYoY, 1, "%")} over the year.`],
  aud: ["ricardo", "The dollar", (n) => `The dollar rises when the world wants our exports or our interest rates beat theirs. At ${cents(n.aud)} a ${n.aud < 0.66 ? "weak dollar helps exporters and makes imports dearer" : "strong dollar makes imports cheap and squeezes exporters"}.`],
  budgetGDP: ["keynes", "The Budget balance", (n, s) => `Revenue is ${pct(s.budget.revenueGDP)} of GDP and spending ${pct(s.budget.spendingGDP)}. The gap moves by itself: in a slump tax falls and benefits rise. Those are the automatic stabilisers, and they are meant to work.`],
  debtGDP: ["keynes", "Government debt", (n, s) => `Debt is every past deficit added up, now ${pct(s.budget.debtGDP, 0)} of GDP. What matters is whether the economy grows faster than the interest bill. The ten-year bond yield is ${pct(n.bondYield, 2)}.`],
};

/**
 * The team's briefings for the month on the board, most pressing first.
 * game: a HubGame. ui: { drawer, side: {type,key,id}, lens } (all optional).
 */
export function briefings(game, ui = {}) {
  const s = game.snap, n = s.national, b = s.budget, h = game.history, m = s.month;
  const out = [];
  const add = (key, every, who, level, title, text, action, mood) => out.push({ id: `${key}:${every ? Math.floor(m / every) : "x"}`, key, who, level, mood: mood || MOOD[level], title, text, action: action || null });
  const news = game.news(Math.max(0, m - 1)).filter((x) => x.m >= m);
  const gate = game.gate();
  const monthNext = MONTHS[(+s.date.slice(5)) % 12];

  // ---------------------------------------------------------------- what the player is looking at
  if (ui.side && ui.side.type === "site" && SITE_NOTES[ui.side.id]) {
    add("look-site-" + ui.side.id, 3, "smith", "info", s.sites[ui.side.id].title, SITE_NOTES[ui.side.id](game.site(ui.side.id)));
  } else if (ui.side && ui.side.type === "chart" && CHART_NOTES[ui.side.key]) {
    const [who, title, fn] = CHART_NOTES[ui.side.key];
    add("look-chart-" + ui.side.key, 6, who, "info", title, fn(n, s));
  }

  // ---------------------------------------------------------------- decisions owed
  if (gate && gate.seat === "rba" && !gate.shock) {
    const a = game.rbaAdvice(), d = a.rate - n.cash;
    add("gate-rba", 1, "hayek", "urgent", `The Board meets in ${monthNext}`,
      `Governor, your decision is needed. Inflation is ${pct(n.cpi)} against a 2 to 3% target and unemployment is ${pct(n.unemployment)}. Staff would ${Math.abs(d) < 0.01 ? "hold" : d > 0 ? "raise" : "cut"}${Math.abs(d) < 0.01 ? "" : " to " + pct(a.rate, 2)}. Remember a change takes a year or more to work through.`,
      { label: "Open the Reserve Bank", do: ["drawer", "rba"] }, "point");
    out[out.length - 1].needs = true;
  }
  // a disaster card for the Treasurer is not Budget night: only the Budget month's own gate brings Keynes out
  if (gate && gate.seat === "treasurer" && !gate.shock) {
    const gap = n.outputGap, jobsMissed = +n.unemployment.toFixed(1) > GOAL.maxUnemployment, jobsLimit = `${GOAL.maxUnemployment}%`;
    const lean = gap < -1.5 ? "The economy is running well below what it can produce, so this is a Budget to support spending."
      : gap > 1 && n.cpi > 3 ? "The economy is running hot and prices are rising, so this is a Budget to hold back."
      : jobsMissed && n.cpi <= 3 ? `Inflation is under control, and unemployment at ${pct(n.unemployment)} is the target you are missing (${jobsLimit} or lower). A little more spending, or lower tax, would help with jobs.`
      : jobsMissed ? `Unemployment at ${pct(n.unemployment)} is over the ${jobsLimit} target while inflation is still above the band, so there is no free move: support for jobs adds to prices. A steady Budget is defensible.`
      : "The economy is close to balance, neither overheating nor short of work, so a steady Budget is defensible.";
    add("gate-budget", 1, "keynes", "urgent", "Budget night", `Treasurer, the May Budget is due. ${lean} The Budget is ${b.budgetGDP < 0 ? "in deficit by" : "in surplus by"} ${pct(Math.abs(b.budgetGDP))} of GDP and debt is ${pct(b.debtGDP, 0)}. Measures you set tonight start on 1 July.`,
      { label: "Open the Treasury", do: ["drawer", "treasurer"] }, "point");
    out[out.length - 1].needs = true;
  }

  // ---------------------------------------------------------------- this month's news
  for (const x of news) {
    if (x.kind === "shock" && SHOCK_NOTES[x.id]) {
      const [who, title, text, act] = SHOCK_NOTES[x.id];
      add("shock-" + x.id, 0, who, "urgent", title, text, { label: act[0] === "site" ? "Go to the business" : act[0] === "drawer" ? "Open the Treasury" : act[0] === "chart" ? "See inflation" : "Show it on the map", do: act });
      out[out.length - 1].id = `shock-${x.id}:${x.m}`;
      if (gate && gate.shock && gate.shock === x.key) out[out.length - 1].needs = true;   // a response card is waiting on the player
    }
    if (x.kind === "rba" && typeof x.from === "number" && Math.abs(x.to - x.from) > 0.001) {
      const up = x.to > x.from;
      add("rba-move", 1, "hayek", "watch", up ? "Rates are up" : "Rates are down",
        up ? `The cash rate is now ${pct(x.to, 2)}. Mortgages follow within weeks, so households spend less. The dollar tends to rise. Inflation responds last, in a year or so.`
           : `The cash rate is now ${pct(x.to, 2)}. Borrowers get relief within weeks and savers earn less. Spending and house prices pick up first. Inflation follows later.`,
        { label: "See the mortgage rate", do: ["chart", "mortgageRate"] }, up ? "deny" : "talk");
    }
    if (x.kind === "economy" && x.id === "recession") {
      add("recession", 0, "keynes", "urgent", "Recession", `Output has fallen two quarters running. People lose jobs, spend less, and more jobs go: it feeds on itself. The Treasury can break the circle with spending that starts now, and the Bank can cut.`, { label: "Open the Treasury", do: ["drawer", "treasurer"] }, "flop");
      out[out.length - 1].id = `recession:${x.m}`;
    }
    if (x.kind === "treasury" && /Emergency stimulus/.test(x.headline)) {
      add("stimulus", 3, "keynes", "watch", "Emergency stimulus", `The government is spending to hold up demand. It works fastest when it reaches people who will spend it at once. The cost is a bigger deficit, to be repaid in the recovery.`, { label: "See the Budget balance", do: ["chart", "budgetGDP"] });
    }
    if (x.kind === "calendar" && /wage review/i.test(x.headline)) {
      const step = parseFloat((x.headline.match(/rise ([\d.]+)%/) || [])[1]);
      add("wage-review", 6, "luxemburg", "info", "The wage review", `${x.headline}. About a quarter of workers are paid by awards. ${isFinite(step) ? (step >= n.cpi ? "That is at or above inflation, so the lowest paid keep up." : "That is below inflation, so the lowest paid fall behind.") : ""} Cafes, shops and farms feel it first in their wage bill.`, { label: "See wages", do: ["chart", "wageGrowth"] });
    }
    if (x.kind === "subgame" && x.site) {
      add("site-news-" + x.site, 1, "smith", "info", "From " + x.source, `${x.headline}. Every business on the map reports back like this, and its sales and wages feed into the national numbers.`, { label: "Go to the business", do: ["site", x.site] });
    }
  }

  // ---------------------------------------------------------------- Hayek: money and prices
  const band12 = h.length >= 12 && lastN(h, 12).every((r) => inBand(r.cpi));
  if (band12) add("target-year", 12, "hayek", "good", "A year inside the target", "Inflation has stayed between 2 and 3% for twelve months. That is the Bank's first job, done well. Stable prices let everyone else plan. The other half of the job is keeping people in work.", { label: "See inflation", do: ["chart", "cpi"] }, "dance");
  else if (inBand(n.cpi) && h.length >= 2 && !inBand(h[h.length - 2].cpi)) add("target-hit", 6, "hayek", "good", "Inflation is back in the band", `Inflation is ${pct(n.cpi)}, inside the 2 to 3% target. Hold your nerve now: rates already set are still working through.`, { label: "See inflation", do: ["chart", "cpi"] });
  if (n.cpi > 3 && n.realCash < 0) add("real-rate", 6, "hayek", "watch", "Money is still cheap", `Inflation is ${pct(n.cpi)} and people expect ${pct(n.inflationExpectations)}. Against that, a cash rate of ${pct(n.cash, 2)} is negative in real terms. Borrowing is still being rewarded.`, { label: "Open the Reserve Bank", do: ["drawer", "rba"] });
  else if (n.cpi > 4.5) add("infl-high", 4, "hayek", "urgent", "Inflation is well above target", `Prices are rising ${pct(n.cpi)} a year. The longer that lasts, the more people build it into wages and prices, and the harder it is to stop.`, { label: "Open the Reserve Bank", do: ["drawer", "rba"] });
  if (n.cpi < 1.5) add("infl-low", 4, "hayek", "watch", "Inflation is below target", (n.outputGap >= 0 || (n.gdpGrowth >= 2.5 && ago(h, 6, "unemployment") <= 0)
    ? `Inflation is only ${pct(n.cpi)}, yet the economy is growing and hiring. Prices are being held down from the supply side: a good harvest, cheaper energy or a stronger dollar. That is the pleasant kind of low inflation, and it will pass.`
    : `Inflation is only ${pct(n.cpi)}. Too little inflation is a sign of weak demand, and it makes debts harder to repay. There is room to cut rates.`), { label: "Open the Reserve Bank", do: ["drawer", "rba"] });
  if (n.inflationExpectations > 4 && n.inflationExpectations > n.cpi + 1) add("expectations", 6, "hayek", "watch", "Expectations are drifting", `People expect inflation of ${pct(n.inflationExpectations)}, above what it is. If they act on that, asking for more pay and raising prices, they make it come true.`, { label: "See inflation", do: ["chart", "cpi"] });
  const cash6 = ago(h, 6, "cash");
  if (Math.abs(cash6) >= 1) add("lags", 6, "hayek", "info", "Mind the lags", `The cash rate has moved ${one(cash6)} points ${cash6 > 0 ? "up" : "down"} in six months. Most of that has not reached the economy yet. Judge today's rate by where inflation will be in a year, not where it is now.`, { label: "See the cash rate", do: ["chart", "cash"] });

  // ---------------------------------------------------------------- Keynes: the Budget
  const loosening = (s.policy.purchasesAdj || 0) + (s.policy.transfersAdj || 0);
  if (loosening > 0.004 && cash6 >= 0.25) add("mix-fight", 6, "keynes", "watch", "Accelerator and brake", `The Budget is adding ${one(loosening * 100)}% of GDP to spending while the Bank is raising rates to slow it. The two arms of policy are pulling against each other, and borrowers pay for it.`, { label: "Open the Treasury", do: ["drawer", "treasurer"] }, "deny");
  if (n.outputGap < -2 && loosening < 0.002) add("slack", 4, "keynes", "watch", "Idle hands", `Output is ${one(n.outputGap)}% below what the country could produce and unemployment is ${pct(n.unemployment)}. Idle workers and machines are a pure loss. This is when a deficit earns its keep.`, { label: "Open the Treasury", do: ["drawer", "treasurer"] });
  if (b.budgetGDP < -4) add("deficit-big", 6, "keynes", "watch", "A large deficit", `The deficit is ${pct(Math.abs(b.budgetGDP))} of GDP. In a slump that is the Budget doing its work. In good times it would be a mistake. Which is this?`, { label: "See the Budget balance", do: ["chart", "budgetGDP"] });
  if (b.budgetGDP > 0.1 && n.outputGap > -1) add("surplus", 12, "keynes", "good", "A surplus", `The Budget is in surplus by ${pct(b.budgetGDP)} of GDP while the economy is healthy. This is the time to repay: the boom, not the slump, is the right time for austerity.`, { label: "See government debt", do: ["chart", "debtGDP"] }, "bow");
  if (b.debtGDP > 55) add("debt-high", 12, "keynes", "watch", "Debt is building", `Debt is ${pct(b.debtGDP, 0)} of GDP and the government borrows at ${pct(n.bondYield, 2)}. It is manageable while the economy grows faster than the interest bill, so look after growth first.`, { label: "See government debt", do: ["chart", "debtGDP"] });
  // The Budget just announced, and the day it starts: say how big it is and what to watch (hub/budget.js)
  const levers = game.fiscal ? game.fiscal() : [], gdp = game.gdp ? game.gdp() : 2900, mine = s.seats.treasurer === "player";
  const stance = (vals) => levers.filter((l) => l.signed).reduce((a, l) => a + ((vals[l.key] ?? l.current) - l.base) * l.scale, 0);
  if (b.pendingBudget && levers.length) {
    const pk = packageOf(levers, b.pendingBudget, {}, gdp), warn = packageWarning(pk, stance(b.pendingBudget), n);
    if (mine) add("budget-pending", 12, "keynes", warn ? "watch" : "info", warn ? "A very large Budget is on the way" : "Measures on the way",
      `Your Budget measures start on 1 July. ${packageLine(pk, gdp)} ${warn || "Firms and households hear the announcement now, so confidence can move before the money does."}`, { label: "Open the Treasury", do: ["drawer", "treasurer"] }, warn ? "argue" : undefined);
  }
  const started = game.notes && game.notes._budgetStart;
  if (started && started.m === m && levers.length) {
    const now = Object.fromEntries(levers.map((l) => [l.key, l.current]));
    const pk = packageOf(levers.map((l) => ({ ...l, current: started.from[l.key] ?? l.current })), now, {}, gdp);
    if (pk.items.length) {
      const warn = packageWarning(pk, stance(now), n), watch = watchList(pk);
      add("budget-start", 0, "keynes", pk.size === "big" ? "urgent" : pk.size === "notable" ? "watch" : "info", mine ? "Your Budget starts today" : "The Budget starts today",
        `It is 1 July and the Budget's measures are now in force. ${packageLine(pk, gdp)} ${warn ? warn : `What to watch: ${watch[0]} ${watch[1]}`}`, { label: "See growth", do: ["chart", "gdpGrowth"] }, pk.size === "big" ? "argue" : "point");
      out[out.length - 1].id = `budget-start:${m}`;
    }
  }

  // ---------------------------------------------------------------- Ricardo: the outside world
  const aud3 = h.length > 3 ? (n.aud / h[h.length - 4].aud - 1) * 100 : 0;
  if (aud3 <= -4) add("aud-fall", 3, "ricardo", "watch", "The dollar is falling", `The dollar is down ${one(aud3)}% in three months, to ${cents(n.aud)}. Miners, farmers and tourism earn more. Imports, from petrol to phones, cost more, which adds to inflation.`, { label: "See the dollar", do: ["chart", "aud"] });
  if (aud3 >= 4) add("aud-rise", 3, "ricardo", "watch", "The dollar is rising", `The dollar is up ${one(aud3)}% in three months, to ${cents(n.aud)}. Imports get cheaper, which helps with inflation. Exporters and anyone competing with imports are squeezed.`, { label: "See the dollar", do: ["chart", "aud"] });
  const ore = s.commodity.ironOre;
  if (ore < 85) add("ore-low", 6, "ricardo", "watch", "Iron ore is weak", `Iron ore is ${Math.round(100 - ore)}% below normal. It is our biggest export, so the dollar, the west and company tax all feel it.`, { label: "Go to the mine", do: ["site", "mine"] });
  if (ore > 120) add("ore-high", 6, "ricardo", "good", "Iron ore is booming", `Iron ore is ${Math.round(ore - 100)}% above normal. Our terms of trade, the price of exports against imports, are at ${Math.round(n.termsOfTrade)}. The country is richer for it, for now.`, { label: "Go to the mine", do: ["site", "mine"] });
  const china = s.world.globalDemand.china;
  if (china < 93) add("china-low", 6, "ricardo", "watch", "China is buying less", `Chinese demand is at ${Math.round(china)} (100 is normal). China takes about a third of what we export. We cannot change that from Canberra, only cushion it.`, { label: "See growth", do: ["chart", "gdpGrowth"] });
  if (s.external.currentAccountGDP < -4) add("cad", 12, "ricardo", "info", "The current account", `We are spending ${pct(Math.abs(s.external.currentAccountGDP))} of GDP more abroad than we earn there, and borrowing the difference. That is fine while the money builds things that pay it back.`);
  if (m >= 2 && s.commodity.wineBulk < 80) add("wine", 12, "ricardo", "info", "Too much wine", `Bulk wine is ${Math.round(100 - s.commodity.wineBulk)}% below normal. Tariffs closed the Chinese market for years and the vines kept producing. The Riverland is living with the glut.`, { label: "Go to the vineyard", do: ["site", "vineyard"] });

  // ---------------------------------------------------------------- Malthus: land and hazards
  const Z = s.weather.zones, mon = +s.date.slice(5);
  const active = s.shocks.map((x) => x.id);
  const fireZones = [["alpine", "the Snowy Mountains"], ["vicCoast", "the Victorian coast"], ["nswCoast", "the New South Wales coast"], ["swWA", "the south-west"]].filter(([z]) => Z[z] && Z[z].fireDanger > 0.75);
  if (fireZones.length && !active.includes("bushfires")) add("fire-danger", 3, "malthus", "watch", "Fire weather", `Fire danger is extreme in ${fireZones.map((z) => z[1]).join(" and ")}. Dry fuel and heat are the tinder. A bad season costs homes, stock and the tourist trade.`, { label: "Go to Mountainside", do: ["site", "mountainside"] });
  if (Z.qldInland && Z.qldInland.soilMoisture < 0.3 && !active.includes("drought")) add("dry-downs", 4, "malthus", "watch", "The Downs are drying out", "Soil moisture on the Darling Downs is low. A crop sown into dry ground is a gamble. Watch Kurrajong Downs: farms cut spending long before a drought is declared.", { label: "Go to the farm", do: ["site", "kurrajong"] });
  if (((Z.pilbara && Z.pilbara.cycloneRisk > 0.6) || (Z.qldCoast && Z.qldCoast.cycloneRisk > 0.6)) && !active.includes("cyclone")) add("cyclone-risk", 4, "malthus", "watch", "Cyclone season", "Cyclone risk is high in the north. A direct hit shuts the ore ports for weeks and strips the cane fields.", { label: "Show rain on the map", do: ["lens", "rain"] });
  if (s.weather.waterAllocation && s.weather.waterAllocation.murray < 60) add("murray", 6, "malthus", "watch", "The Murray is low", `Irrigators on the Murray are getting ${Math.round(s.weather.waterAllocation.murray)}% of their water. Vines and orchards need it every year, so growers must buy water or lose plantings.`, { label: "Go to the vineyard", do: ["site", "vineyard"] });
  for (const x of s.shocks) if (["drought", "floods", "cyclone", "bushfires"].includes(x.id) && x.stage === "active" && !out.some((t) => t.key === "shock-" + x.id))
    add("ongoing-" + x.id, 4, "malthus", "info", `${x.title} continues`, "Supply is still short, so prices stay high while output stays low. This passes with the season. Policy can ease the pain but cannot replace the harvest.", { label: "See inflation", do: ["chart", "cpi"] });

  // ---------------------------------------------------------------- Luxemburg: work and households
  const real = n.wageGrowth - n.cpi;
  if (n.unemployment > n.naturalRate + 1) add("jobs-weak", 4, "luxemburg", "watch", "People are out of work", `Unemployment is ${pct(n.unemployment)}. That is roughly ${Math.round((n.unemployment - n.naturalRate) * 15) * 10},000 more people without work than the economy needs to keep inflation steady. They are paying for everyone's stable prices.`, { label: "Show jobs on the map", do: ["lens", "unemployment"] });
  if (n.unemployment < n.naturalRate - 0.6) add("jobs-tight", 6, "luxemburg", "info", "Workers are scarce", `Unemployment is ${pct(n.unemployment)}, below the ${pct(n.naturalRate)} that keeps inflation steady. Workers can ask for more and get it. Good for them, and a warning for the Bank.`, { label: "See wages", do: ["chart", "wageGrowth"] });
  if (real < -1) add("real-wage-fall", 6, "luxemburg", "watch", "Pay is falling behind", `Wages are up ${pct(n.wageGrowth)} but prices are up ${pct(n.cpi)}. A pay packet buys about ${one(real)}% less than a year ago. That is the cost of living squeeze in one number.`, { label: "See wages", do: ["chart", "wageGrowth"] });
  if (real > 1 && n.cpi <= 3.2) add("real-wage-rise", 12, "luxemburg", "good", "Pay is getting ahead", `Wages are growing ${one(real)} points faster than prices, with inflation near target. Living standards are rising the honest way.`, { label: "See wages", do: ["chart", "wageGrowth"] });
  if (n.mortgageRate > 7.5) add("mortgage-stress", 6, "luxemburg", "watch", "Mortgage stress", `The mortgage rate is ${pct(n.mortgageRate, 2)} and households owe ${Math.round(n.householdDebtIncome)}% of a year's income. On a $600,000 loan each quarter-point is about $100 a month. Something else gets cut to pay it.`, { label: "See the mortgage rate", do: ["chart", "mortgageRate"] });
  if (n.consumerConfidence < 82) add("confidence", 6, "luxemburg", "watch", "Households are worried", `Consumer confidence is ${Math.round(n.consumerConfidence)} (100 is normal). Worried households save instead of spend, and the restaurants at Lorne notice first.`, { label: "Go to the restaurants", do: ["site", "restaurants"] });
  if (n.dwellingPriceYoY < -6) add("house-fall", 6, "luxemburg", "watch", "House prices are falling", `Prices are down ${one(n.dwellingPriceYoY)}% in a year. Owners feel poorer and spend less, and builders stop starting homes. Good for buyers, hard on the developer at Jindabyne.`, { label: "Show housing on the map", do: ["lens", "housing"] });

  // ---------------------------------------------------------------- Smith: the businesses
  if (n.businessConfidence < -20) add("biz-conf", 6, "smith", "watch", "Business has lost its nerve", `Business confidence is ${Math.round(n.businessConfidence)} (zero is normal) and firms borrow at ${pct(n.businessRate, 2)}. A firm that fears next year does not hire or build this year.`, { label: "See growth", do: ["chart", "gdpGrowth"] });
  if (game.farmView) {
    const f = game.farmView();
    if (f.failed) add("farm-failed", 12, "smith", "urgent", "The farm has failed", "Kurrajong Downs is in the hands of the receivers. Debt, a bad season and high rates together are what break a farm. New owners take over in March.", { label: "Go to the farm", do: ["site", "kurrajong"] }, "deny");
    else if (f.status && !f.waiting && f.status.equityRatio < 0.45) add("farm-debt", 6, "smith", "watch", "The farm is stretched", `Kurrajong Downs owns only ${Math.round(f.status.equityRatio * 100)}% of itself. The bank owns the rest, at ${pct(f.status.mortgageRate, 2)}. One more bad season would be dangerous.`, { label: "Go to the farm", do: ["site", "kurrajong"] });
  }
  // ---------------------------------------------------------------- Smith: the politics (hub/politics.js)
  if (game.poll && game.goalInfo.mode !== "scenario") {
    const v = game.poll(), toGo = v.monthsToElection, look = { label: "See the voters", do: ["politics"] }, mine = s.seats.treasurer === "player" || s.seats.rba === "player";
    const low = [...v.groups].sort((a, c) => a.mood - c.mood)[0], lowLine = low && low.gripe && low.mood < 48 ? ` The unhappiest voters are ${low.label.toLowerCase()}: ${low.gripe}.` : "";
    if (ui.side && ui.side.type === "politics") add("look-politics", 3, "smith", "info", "Reading the polls", `The two-party vote is ${one(v.tpp)} to ${one(v.oppTpp)}. Voters do not read the national accounts: each group feels its own corner of the economy, and they remember the last year far better than the first. That is why hard medicine is best taken early in a term.`);
    if (v.lowRun >= 3 && s.seats.treasurer === "player" && game.goalInfo.mode === "campaign") add("pol-spill", 2, "smith", "urgent", "The backbench is restless", `Approval has been under 30 for months and government MPs fear for their seats. If it does not lift soon, the Prime Minister will find another Treasurer.${lowLine}`, look);
    else if (toGo != null && toGo > 0 && toGo <= 12 && v.tpp < 50) add("pol-behind", 4, "smith", "watch", `Behind, ${toGo} ${toGo === 1 ? "month" : "months"} from the election`, `We trail ${one(v.tpp)} to ${one(v.oppTpp)}.${lowLine} There is still time for good months to show, because the last year is the one voters remember.${mine && s.seats.treasurer === "player" ? " A Budget giveaway would lift the polls for a while. Whether it lifts prices too depends on how much slack the economy has." : ""}`, look);
    else if (toGo != null && toGo > 0 && toGo <= 6 && v.tpp >= 52) add("pol-ahead", 6, "smith", "good", "Ahead in the polls", `We lead ${one(v.tpp)} to ${one(v.oppTpp)} with ${toGo} ${toGo === 1 ? "month" : "months"} to go. Governments are rarely thrown out when prices are steady and work is easy to find. Do nothing rash.`, look);
    else if (m >= 6 && m % 12 === 6 && v.tpp < 48.5) add("pol-slump", 12, "smith", "watch", "The polls have turned against us", `The two-party vote is ${one(v.tpp)} to ${one(v.oppTpp)}.${lowLine} Polls follow the economy with a lag of about half a year.`, look);
  }
  if (m === 0) add("welcome", 0, "smith", "info", "Welcome to the office", s.seats.rba === "auto" && s.seats.treasurer === "auto" ? "Both seats are on autopilot, so we will explain as the country runs itself. Press Play, and click any of us for the full briefing." : "It is January 2027. Inflation is too high and the Board meets next month. Press Play when you are ready, and click any of us for the full briefing.", { label: "Meet the team", do: ["panel", "team"] }, "bow");

  const order = out.map((t, i) => [t, i]).sort((a, c) => RANK[c[0].level] - RANK[a[0].level] || a[1] - c[1]).map((x) => x[0]);
  // what the player just opened comes first, unless a decision is owed
  const look = order.findIndex((t) => t.key.startsWith("look-"));
  if (look > 0 && !gate) order.unshift(order.splice(look, 1)[0]);
  return order;
}

/** Questions a student might ask, answered by whoever owns the subject, with this month's numbers. */
export const QUESTIONS = [
  { id: "cash", who: "hayek", q: "What is the cash rate?", a: (n) => `It is the interest rate banks charge each other overnight, set by the Reserve Bank at eight meetings a year. It is ${pct(n.cash, 2)} now. Banks pass changes on, so mortgages (${pct(n.mortgageRate, 2)}), business loans (${pct(n.businessRate, 2)}) and deposits all move with it.` },
  { id: "target", who: "hayek", q: "Why aim for 2 to 3% inflation?", a: () => "Low and steady inflation lets people plan, save and sign contracts without guessing what money will be worth. Zero is too tight: falling prices make debts heavier and make people put off buying. So the Bank aims for a little, on average, over time." },
  { id: "lags", who: "hayek", q: "Why not just fix inflation quickly?", a: () => "Because rates work slowly. A rise hits mortgages in weeks, spending over months, jobs later, and inflation last, a year or more on. Raise until inflation is gone and you have gone much too far. The Bank has to aim at where inflation is heading." },
  { id: "underlying", who: "hayek", q: "What is underlying inflation?", a: (n) => `It leaves out the prices that jumped or fell the most each quarter, such as petrol after an oil shock. What remains shows the trend. Headline inflation is ${pct(n.cpi)} and underlying is ${pct(n.underlying)}.` },
  { id: "deficit", who: "keynes", q: "What is the difference between deficit and debt?", a: (n, s) => `The deficit is this year's shortfall: spending less revenue, ${pct(Math.abs(s.budget.budgetGDP))} of GDP ${s.budget.budgetGDP < 0 ? "in the red" : "in surplus"} now. Debt is every past deficit added together, ${pct(s.budget.debtGDP, 0)} of GDP. A deficit is a flow, debt is the stock it fills.` },
  { id: "gap", who: "keynes", q: "What is the output gap?", a: (n) => `It is the distance between what the country is producing and what it could produce with everyone sensibly employed. It is ${signed(n.outputGap, 1, "%")} now. Below zero means idle workers. Above zero means the economy is straining and prices rise.` },
  { id: "stabilisers", who: "keynes", q: "What are automatic stabilisers?", a: () => "In a slump people earn less, so they pay less tax, and more people claim benefits. The Budget moves into deficit with no decision by anyone, and that cushions the fall. In a boom it runs in reverse. Let them work." },
  { id: "mix", who: "keynes", q: "Should the Treasurer and the Bank work together?", a: () => "They answer to different masters, but they push on the same economy. If the Budget pumps in spending while the Bank is fighting inflation, rates must go higher than otherwise, and borrowers pay. The best results come when both lean the same way." },
  { id: "dollar", who: "ricardo", q: "Why does the dollar move?", a: (n) => `Three things mostly: the prices of what we export, our interest rates against the world's, and how nervous investors are. The dollar is ${cents(n.aud)}. When iron ore falls, so does the dollar, which softens the blow for exporters.` },
  { id: "tot", who: "ricardo", q: "What are the terms of trade?", a: (n) => `The price of what we sell abroad divided by the price of what we buy. At ${Math.round(n.termsOfTrade)}, with 100 as normal. When they rise the whole country gets a pay rise without working any harder.` },
  { id: "advantage", who: "ricardo", q: "Why does Australia export rocks and import cars?", a: () => "Comparative advantage. We could build cars, but each one would cost us more in iron ore, wheat and university places forgone than it costs to buy. A country gains by doing what it gives up least to do, and trading for the rest." },
  { id: "supply", who: "malthus", q: "What is a supply shock?", a: () => "Something that cuts what the country can produce: a drought, a flood, an oil embargo. Output falls and prices rise at the same time. Raising rates cannot grow wheat. The usual advice is to look through it unless wages start chasing prices." },
  { id: "unemployment", who: "luxemburg", q: "Why not push unemployment to zero?", a: (n) => `Some people are always between jobs, so zero is impossible. Below about ${pct(n.naturalRate)}, employers compete for workers, wages jump, and prices follow. I would test that limit sooner than my colleagues would. They are not the ones out of work.` },
  { id: "realwage", who: "luxemburg", q: "What is a real wage?", a: (n) => `Your pay after prices are taken into account. Wages are growing ${pct(n.wageGrowth)} and prices ${pct(n.cpi)}, so real wages are ${n.wageGrowth >= n.cpi ? "rising" : "falling"} about ${one(n.wageGrowth - n.cpi)}% a year. It is the only pay rise that counts.` },
  { id: "prices", who: "smith", q: "Who decides what things cost?", a: () => "Nobody, and everybody. A price is a message. When iron ore is scarce its price rises, miners dig more and steelmakers use less, with no minister needed. Most of my advice is to notice what a price is telling you before you try to change it." },
  { id: "micro", who: "smith", q: "How do the six businesses fit in?", a: () => "Each one takes the national numbers, its interest rate, wages, the dollar and the weather, and makes its own decisions. What it earns and who it hires flow back into the national accounts. The macro economy is only these stories added up." },
];
