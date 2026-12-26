// The COVID-19 pandemic, played from January 2020 (the month the first case was confirmed in Australia) to June 2022.
// Sources for the real figures: Reserve Bank cash rate decisions and its statements of 19 March and 3 November 2020;
// ABS 6202.0 (unemployment, as first published), 6401.0 (CPI) and 5206.0 (GDP, as first published); Final Budget
// Outcomes 2019-20, 2020-21 and 2021-22 (deficits, gross debt); Budget Paper No. 1 2020-21; the Treasury's
// Independent Evaluation of the JobKeeper Payment (2023); Reserve Bank statistical tables A2, F11, G1, H1 and H5.
import { dateWords } from "./run.js";

// A one-off event the engine does not know. The news shows `headline` and `why` in the month it starts.
const world = (at, id, title, shape, months, effects, headline, why, more = {}) =>
  ({ at, shock: { id, custom: { title, shape, effects }, mag: 1, months, title, region: "national", severity: "major", headline, why, ...more } });

// The second jobs test: unemployment back at or under `limit` in some month after its peak, no later than month `by`.
// (The plain "reach" test would count the months before the virus arrived, when unemployment was already near 5%.)
const backTo = (limit, by) => (rows, q, ctx) => {
  const u = (r) => Math.round(r.unemployment * 10) / 10, all = rows.map(u), peakAt = all.indexOf(Math.max(...all));
  const after = rows.slice(peakAt + 1, by + 1), hit = after.find((r) => u(r) <= limit), last = rows[rows.length - 1];
  if (hit && all[peakAt] > limit + 0.5) return { value: u(hit), text: `${u(hit).toFixed(1)}% in ${dateWords(hit.date)}`, ok: true, final: true };
  const best = after.length ? Math.min(...after.map(u)) : u(last);
  return { value: u(last), text: `${u(last).toFixed(1)}%`, ok: false, final: ctx.m >= by, credit: Math.max(0, 0.6 * (1 - (best - limit) / 1.25)) };
};

export default {
  id: "covid", title: "The pandemic", years: "2020 to 2022", icon: "🦠", seat: "treasurer",
  tagline: "A virus shuts the economy, and interest rates are already close to zero. The Budget has to carry the country through.",
  briefing: [
    "It is January 2020. The economy is steady: unemployment is 5.2%, inflation is 1.8% and the government owes about 28% of GDP. The cash rate is 0.75%, the lowest it has ever been, after three cuts in 2019.",
    "That low rate is the catch. If trouble comes, the Reserve Bank has almost no room left to cut. And trouble is coming: a new virus is spreading in the Chinese city of Wuhan. Within weeks, governments everywhere will close borders, shops and workplaces on purpose to slow it.",
    "A recession cannot be avoided this time, because the shutdown is deliberate. Your job is to stop a short shutdown turning into years of unemployment, and then to wind the help back before it becomes inflation and a lasting deficit.",
  ],
  start: { year: 2020, month: 1 },
  init: { inflation: 1.8, unemployment: 5.2, cash: 0.75, debtGDP: 28 },
  params: { e0: 0.70 },
  months: 29,
  script: [
    // ---- March 2020: the virus arrives. The catalogue's pandemic brings the response cards and the map; the
    // custom events around it give the slump its real size and shape (the catalogue's own is far milder).
    { at: 2, fire: ["pandemic", "severe", "melbourneC"] },
    world(2, "oz_restrictions", "Restrictions", "temporary", 9, { confC: -0.024, confB: -0.016, supplyLoss: 0.02 },
      "23 March 2020: pubs, clubs, gyms, cinemas and restaurants are ordered to close",
      "This is a supply shock: firms that are closed cannot produce, whatever their customers want to spend. It is also a demand shock, because people who fear for their jobs stop spending.", { severity: "severe" }),
    world(2, "oz_world_slump", "World slump", "hump", 18, { worldDemand: -0.06, commodityPrice: -0.10, spread: 0.4, confC: -0.04, confB: -0.08 },
      "Share markets lose a third of their value as the world economy stops",
      "Every trading partner is shutting down at once, so exports fall. At home, households and firms hold on to their money until they can see what happens next. That caution can outlast the lockdown itself."),
    world(2, "oz_world_rates", "World interest rates at zero", "persistent", 24, { worldRate: -1.5 },
      "15 March 2020: the United States central bank cuts its interest rate to almost zero",
      "Central banks everywhere cut to the floor in the same fortnight. None of them has much room left.", { severity: "minor" }),
    { at: 2, history: "3 and 19 March 2020: the Reserve Bank cut the cash rate twice, to 0.25%, promised to hold three-year bond yields at 0.25% and offered banks at least $90 billion of cheap three-year loans", why: "With the cash rate at 0.25% there was almost nothing left to cut. The Bank turned to other tools, and the main work passed to the Budget.", major: true },
    { at: 2, history: "30 March 2020: JobKeeper announced. Employers would be paid $1,500 a fortnight for each worker they kept on, at an expected cost of $130 billion", why: "A wage subsidy keeps workers attached to their firms through the shutdown. When the doors reopen the staff are still there, so the recovery does not have to wait for millions of people to find new jobs.", major: true },

    // ---- April to June 2020: the national shutdown
    world(3, "oz_shutdown", "National shutdown", "pulse", 3, { confC: -0.035, supplyLoss: 0.038 },
      "Australians are told to stay at home. Almost one hour of work in ten disappears in a month",
      "The fall in output is deliberate: closing workplaces slows the virus. No interest rate or Budget can reverse it while the restrictions last. Policy can only decide who carries the loss and what is left standing afterwards.", { severity: "severe" }),
    world(3, "oz_prices_fall", "Free child care and cheap petrol", "pulse", 3, { cost: -7 },
      "Child care is made free and the price of oil collapses",
      "Both push the consumer price index down for a few months. Neither is a sign of an economy in good health.", { severity: "minor", supply: true }),
    { at: 3, history: "April 2020: 594,300 jobs were lost in a single month and hours worked fell 9.2%. The unemployment payment was doubled with a Coronavirus Supplement of $550 a fortnight" },
    { at: 5, history: "June quarter 2020: GDP fell 7.0%, the largest fall on record. Prices fell too, so inflation was negative, at −0.3%", why: "Two quarters of falling GDP make a recession. This was Australia's first in almost 30 years, and it was caused on purpose, to slow the virus." },
    world(6, "oz_prices_back", "Child care fees return", "pulse", 3, { cost: 9 },
      "Child care fees return and petrol prices recover",
      "The price falls of autumn reverse. A year from now they will make annual inflation look higher than it really is, because prices are being compared with an unusually low starting point.", { severity: "minor", supply: true }),
    { at: 6, history: "July 2020: unemployment peaked at 7.5%, as Melbourne went back into a lockdown that would last 112 days" },

    // ---- late 2020 and 2021: the recovery
    world(8, "oz_supply_chains", "World supply chains jam", "hump", 27, { cost: 0.8, worldInfl: 2 },
      "Shipping costs climb as the world buys goods instead of services, and factories cannot keep up",
      "People stuck at home spend on things, not outings. Ports and factories are short of staff. When demand comes back faster than supply, prices rise. It takes a year or more to show up in full.", { supply: true }),
    world(9, "oz_iron_ore", "Iron ore boom", "hump", 15, { commodityDemand: 0.05, commodityPrice: 0.3 },
      "Iron ore climbs as China builds its way out of the slump",
      "Higher export prices lift national income and company tax, and they lift the dollar. The iron ore price passed US$200 a tonne in 2021, a record."),
    { at: 9, commodity: ["ironOre", 70, 14] },
    { at: 9, history: "6 October 2020: a Budget delayed by five months forecast a deficit of $213.7 billion, or 11.0% of GDP. The outcome was $134.2 billion, or 6.5% of GDP", why: "The deficit came in far smaller than forecast because the economy recovered faster. More people in work means more tax collected and fewer payments made. Those are the automatic stabilisers working in reverse." },
    world(10, "oz_reopening", "Reopening", "hump", 18, { housing: 0.04, confC: 0.02, confB: 0.02 },
      "Restrictions ease. Households start spending what they saved in lockdown, and house prices take off",
      "Households could not spend during the lockdowns, and many were supported by government payments, so savings piled up. Record low interest rates did the rest."),
    { at: 10, history: "3 November 2020: the cash rate was cut to 0.10%, and the Reserve Bank began buying $100 billion of government bonds", why: "When the cash rate cannot go any lower, a central bank can still buy bonds to push down longer-term interest rates. This is called quantitative easing." },
    { at: 14, history: "28 March 2021: JobKeeper ended after one year, at a final cost of $89 billion. Unemployment kept falling in the months that followed", why: "Emergency support has to be temporary. Ended too early, it lets the slump return. Left too long, it adds to debt and, once the economy is running again, to inflation." },
    { at: 17, history: "June 2021: unemployment fell to 4.9%, lower than before the pandemic. On 26 June Sydney went into a lockdown that would last until October" },
    world(18, "oz_delta", "Delta lockdowns", "pulse", 3, { confC: -0.05, supplyLoss: 0.015 },
      "Delta outbreak: Sydney, Melbourne and Canberra are locked down",
      "A second, smaller shutdown. GDP fell 1.9% in the September quarter of 2021 and bounced back in the next, because the support of 2020 had kept firms and workers together."),

    // ---- 2022: the bill
    world(25, "oz_oil", "Oil price jump", "hump", 9, { energy: 0.08 },
      "24 February 2022: Russia invades Ukraine, and oil passes US$100 a barrel",
      "A new supply shock on top of jammed supply chains and strong spending. Petrol is a price every household sees.", { supply: true }),
    { at: 26, history: "March quarter 2022: inflation reached 5.1%, the highest since 2001", why: "Spending had recovered faster than the world's ability to supply goods, and two years of very low interest rates and large deficits were still feeding demand. This is the delayed cost of the rescue.", major: true },
    { at: 28, history: "3 May 2022: the Reserve Bank lifted the cash rate to 0.35%, its first rise since November 2010", why: "The emergency was over and inflation was the new problem. The fight against it is another scenario." },
  ],
  goalTitle: "Carry the country through the shutdown, then wind the help back",
  goalWhy: "The lockdowns will shrink the economy whatever you do. What policy decides is how many people lose their jobs, how quickly they get them back, and what is left to pay afterwards. The tests: unemployment never above 8.0%, unemployment back to 5.0% by December 2021, inflation no higher than 7.0% at the end, and a Budget deficit no larger than 3.0% of GDP at the end.",
  tests: [
    { key: "jobs", label: "Peak unemployment", target: "8.0% or lower", real: "7.5% (July 2020)", kind: "peak", series: "unemployment", max: 8 },
    { key: "back", label: "Unemployment back down to 5.0%", target: "by December 2021", real: "4.9% in June 2021", kind: "fn", series: "unemployment", measure: backTo(5, 23) },
    { key: "inflation", label: "Inflation at the end", target: "7.0% or lower", real: "6.1% (June quarter 2022)", kind: "end", series: "cpi", max: 7, avg: 1 },
    { key: "budget", label: "Budget balance at the end", target: "a deficit of 3.0% of GDP or less", real: "A deficit of 1.4% of GDP (2021-22)", kind: "end", series: "budgetGDP", min: -3, unit: "% of GDP", digits: 1, avg: 1 },
  ],
  need: 3,
  won: "Australia came through the largest fall in GDP on record with most jobs intact, and was back at work within about a year. That is close to what really happened.",
  lost: "The pandemic left deeper scars this time. In real life unemployment peaked at 7.5% and was back under 5% within 15 months, so it could be done.",
  real: [
    "The Reserve Bank cut the cash rate to 0.25% in March 2020 and to 0.10% in November, and could go no lower. It also bought government bonds and lent cheaply to banks. With interest rates at the floor, most of the work fell to the Budget.",
    "The centrepiece was JobKeeper, a wage subsidy of $1,500 a fortnight paid through employers so that workers stayed attached to their firms. It ran for one year and cost $89 billion, more than 4% of a year's GDP. The unemployment payment was doubled for a time. The deficit reached 6.5% of GDP in 2020-21, then shrank to 1.4% in 2021-22 as the support ended and the economy recovered.",
    "GDP fell 7.0% in the June quarter of 2020, the largest fall on record, and unemployment peaked at 7.5% in July. The recovery was fast: unemployment was 4.9% by June 2021 and 3.5% by June 2022, the lowest since 1974. The bill came later. Government debt rose from about 28% of GDP to 39%, and inflation reached 6.1% by June 2022. The Reserve Bank began lifting rates in May 2022.",
  ],
  lesson: "A pandemic is a demand shock and a supply shock at once. When interest rates are already at the floor, the Budget has to do the work, and support that keeps workers attached to their employers makes the recovery fast. The cost arrives later, as debt and as inflation, so the help has to be temporary.",
  playbook: {
    // JobKeeper is the wage subsidy card. The card's emergency cut of 0.50 stands for the two cuts of March 2020.
    cards: { pandemic: { treasurer: "wageSubsidy", rba: "cut50" } },
    rates: { "2020-04": 0.25, "2020-11": 0.1, "2022-05": 0.35 },
    // On top of JobKeeper: the cash flow payments to small business, health spending and the other 2020 measures
    // (about 2% of GDP a year), wound back to about 1% of GDP in the 2021 Budget (the Delta disaster payments).
    fiscal: { "2020-04": { purchasesAdj: 0.03 } },
    budgets: { "2021-05": { purchasesAdj: 0.01 } },
  },
};
