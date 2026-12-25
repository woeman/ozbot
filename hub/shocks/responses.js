// The response library (shocks catalogue v1.1, section 6): reusable cards a seat can play when a shock
// lands. A card is data. Applying one (hub/shocks/engine.js) does up to four things:
//   budget     a temporary change to spending (pa) and payments (ta), as shares of GDP a year, for `months`.
//              It goes through the engine's ordinary fiscal settings, so the multiplier, the deficit and
//              the debt are the engine's own.
//   relief     a small custom engine event that offsets part of the damage (confidence, an industry, costs)
//   commodity  item-specific price moves
//   lasting    a programme switched on, a hidden meter moved, or the shock shortened
// Numbers are starting calibrations (cal). `tradeoff` is the teaching line shown on the card and in the news.

/** Treasurer cards. */
export const TREASURY_CARDS = {
  none: { label: "No special measures", blurb: "Leave it to the states, insurers and the automatic stabilisers.", tradeoff: "Costs nothing now. Recovery is slower and the region wears more of the pain.", headline: "Canberra offers no special help after {title}" },

  drfa: { label: "Disaster recovery funding", blurb: "Share the states' cost of fixing roads, bridges and public buildings.", budget: { pa: 0.0004, months: 12 }, relief: { months: 9, effects: { confC: 0.001, sectors: { CON: 0.008 } } },
    tradeoff: "The standard, low-drama response. The bill shows up in later Budgets.", headline: "Disaster recovery funding switched on for {place}" },
  payments: { label: "Disaster payments to households", blurb: "Recovery funding, plus cash to people in the affected area within days.", budget: { pa: 0.0004, ta: 0.0006, months: 12 }, relief: { months: 6, effects: { confC: 0.003, sectors: { CON: 0.008 } } },
    tradeoff: "Fast cash keeps local spending going, but it is blunt: some goes to people who were barely touched.", headline: "Disaster payments flow to {place}" },
  rebuildBetter: { label: "Build back better", blurb: "Rebuild to a higher standard: raised homes, stronger bridges, firebreaks.", budget: { pa: 0.0012, ta: 0.0004, months: 24 }, relief: { months: 18, effects: { confC: 0.002, sectors: { CON: 0.018 }, cost: 0.03 } }, resilience: 0.4,
    tradeoff: "Dearer and slower, and it pushes up building costs. The next disaster here does less damage.", headline: "Government to rebuild {place} to a higher standard" },
  recoveryAgency: { label: "National recovery agency and fund", blurb: "A dedicated agency with its own fund to run the recovery for two years.", budget: { pa: 0.0016, ta: 0.0010, months: 24 }, relief: { months: 15, effects: { confC: 0.006, servicesX: 0.012, sectors: { CON: 0.015, ACC: 0.02 } } },
    tradeoff: "Coordinated and well funded, at the price of overhead and a bigger deficit.", headline: "National recovery agency set up after {title}" },
  levy: { label: "Recovery fund paid for by a levy", blurb: "The same recovery fund, paid for with a one-year levy on incomes instead of borrowing.", budget: { pa: 0.0016, ta: -0.0012, months: 12 }, relief: { months: 15, effects: { confC: 0.002, sectors: { CON: 0.015 } } },
    tradeoff: "Keeps the Budget on track, but takes money out of households' pockets while the economy is already hurt.", headline: "One-year recovery levy to pay for the rebuild after {title}" },

  farmSupport: { label: "Farm Household Allowance and cheap loans", blurb: "Income support for farm families and concessional loans to bridge the dry.", budget: { ta: 0.0005, months: 18 }, relief: { months: 12, effects: { confB: 0.002, sectors: { AGR: 0.02 } } }, program: "droughtSupport",
    tradeoff: "Keeps families on the land. It can also keep farms going that will not be viable when the rain returns.", headline: "Drought support: allowance and concessional loans for farmers in {place}" },
  freightSubsidy: { label: "Fodder and freight subsidies", blurb: "Pay part of the cost of trucking feed and water.", budget: { pa: 0.0005, months: 12 }, relief: { months: 9, effects: { sectors: { AGR: 0.03 }, cost: 0.04 } },
    tradeoff: "Popular, but the subsidy lifts fodder prices, so part of the money ends up with fodder sellers, not farmers. Economists call this incidence.", headline: "Fodder and freight subsidies announced for {place}" },
  droughtFund: { label: "Future Drought Fund", blurb: "Spend on dams, soil and farm planning for the next drought, not this one.", budget: { pa: 0.0004, months: 36 }, program: "droughtFund",
    tradeoff: "No help in this drought. The next one does less damage.", headline: "Future Drought Fund to prepare farms for the next dry" },

  baitSubsidy: { label: "Bait rebate and coordinated control", blurb: "Rebates for bait and a regional control programme.", budget: { pa: 0.0002, months: 6 }, relief: { months: 6, effects: { sectors: { AGR: 0.02 } } }, shorten: 0.35,
    tradeoff: "One farmer's baiting protects the neighbours, so without coordination everyone does too little. A small subsidy fixes that cheaply.", headline: "Bait rebates and coordinated control for the plague in {place}" },
  strongBait: { label: "Approve the stronger poison", blurb: "Emergency approval of a faster-acting bait.", relief: { months: 4, effects: { sectors: { AGR: 0.03 } } }, shorten: 0.55, approval: -1,
    tradeoff: "Ends the plague sooner. It also kills native birds and farm dogs. There is no right answer, only a values choice.", headline: "Emergency approval for stronger bait, despite wildlife warnings" },
  locustSpray: { label: "Coordinated aerial spraying", blurb: "Fund the plague locust commission to spray the bands before they fly.", budget: { pa: 0.0003, months: 6 }, relief: { months: 6, effects: { sectors: { AGR: 0.03 } } }, shorten: 0.5,
    tradeoff: "Cheap if done early. Every month of delay the swarms multiply, and so does the bill.", headline: "Aerial spraying begins against locust bands in {place}" },

  fmdStampOut: { label: "Stamp out, with generous compensation", blurb: "National livestock standstill, cull infected herds and pay farmers full market value.", budget: { pa: 0.0022, ta: 0.0006, months: 18 }, relief: { months: 18, effects: { sectors: { AGR: 0.07 }, confB: 0.008 } }, commodity: [["beef", 10, 12], ["lamb", 8, 12]], shorten: 0.3,
    tradeoff: "Expensive. Full compensation means farmers report sick animals early, so the outbreak ends sooner and export markets reopen sooner.", headline: "Livestock standstill and full compensation to stamp out foot-and-mouth" },
  fmdCheap: { label: "Stamp out, with capped compensation", blurb: "The same standstill and cull, but compensation capped well under market value.", budget: { pa: 0.0010, months: 18 }, relief: { months: 12, effects: { sectors: { AGR: -0.03 }, confB: -0.004 } }, shorten: -0.3,
    tradeoff: "Saves money up front. Farmers who would lose from reporting hide sick animals, and the outbreak spreads. Incentives matter.", headline: "Foot-and-mouth cull begins with capped compensation; farm groups furious" },
  fmdVaccinate: { label: "Vaccinate", blurb: "Vaccinate herds around the outbreak instead of culling them all.", budget: { pa: 0.0012, months: 12 }, relief: { months: 12, effects: { sectors: { AGR: 0.05 }, confB: 0.01 } }, commodity: [["beef", -6, 18]], shorten: 0.15,
    tradeoff: "Controls the disease faster and spares healthy animals. Trading partners treat vaccinated herds as infected for longer, so exports reopen later.", headline: "Government opts to vaccinate against foot-and-mouth" },

  targetedSupport: { label: "Targeted support", blurb: "A higher unemployment payment and help for the worst-hit industries.", budget: { ta: 0.010, pa: 0.002, months: 12 }, relief: { months: 12, effects: { confC: 0.014, confB: 0.012 } },
    tradeoff: "Affordable, but many firms let their workers go, and those jobs are slow to come back.", headline: "Targeted support package for workers and firms hit by {title}" },
  wageSubsidy: { label: "Wage subsidy for every affected worker", blurb: "Pay firms to keep their staff on the books until it passes.", budget: { ta: 0.026, pa: 0.006, months: 12 }, relief: { months: 12, effects: { confC: 0.03, confB: 0.04 } },
    tradeoff: "Keeps workers and firms together, so the recovery is fast. It is enormously expensive, some goes to firms that did fine, and the spending adds to inflation later.", headline: "Wage subsidy to keep workers in jobs through {title}" },
  cashPayments: { label: "Cash payments to households", blurb: "A one-off payment to most households, in bank accounts within weeks.", budget: { ta: 0.009, months: 6 }, relief: { months: 6, effects: { confC: 0.012 } },
    tradeoff: "Fast. Part of it is saved, not spent, so each dollar lifts demand by less than a dollar.", headline: "Cash payments to households to keep the economy moving" },
  shovelReady: { label: "Building programme", blurb: "Schools, roads and social housing, starting as soon as plans are ready.", budget: { pa: 0.008, months: 24 }, relief: { months: 18, effects: { confB: 0.01, sectors: { CON: 0.03 } } },
    tradeoff: "Each dollar does more than a cash payment, but the money arrives late, sometimes after the economy has recovered.", headline: "Building programme announced to support jobs" },
  bigStimulus: { label: "Cash now and building later", blurb: "Payments to households at once, then a two-year building programme.", budget: { ta: 0.009, pa: 0.008, months: 24 }, relief: { months: 18, effects: { confC: 0.012, confB: 0.012, sectors: { CON: 0.03 } } },
    tradeoff: "The largest response: it holds up demand now and later. The debt it leaves has to be repaid in good years.", headline: "Two-stage stimulus: cash payments now, a building programme to follow" },

  depositGuarantee: { label: "Guarantee deposits", blurb: "Promise that no depositor will lose money, at this bank or any other.", relief: { months: 9, effects: { spread: -0.5, confC: 0.014, confB: 0.006 } }, meter: { moralHazard: 0.1 },
    tradeoff: "Ends the run at once and costs nothing unless another bank fails. Taxpayers are now on the hook.", headline: "Government guarantees all bank deposits" },
  bailout: { label: "Rescue the bank", blurb: "Put public money into the bank to keep it open.", budget: { pa: 0.004, months: 12 }, relief: { months: 9, effects: { spread: -0.8, confC: 0.014, confB: 0.02 } }, meter: { moralHazard: 0.35 }, approval: -2,
    tradeoff: "The bank, its borrowers and its staff are saved. Other banks learn that risk-taking gets rescued. That is moral hazard.", headline: "Taxpayer rescue for the failed bank" },
  letFail: { label: "Let it fail, protect depositors", blurb: "Wind the bank up in an orderly way. Depositors are paid out; shareholders lose everything.", relief: { months: 6, effects: { spread: 0.25, confB: -0.006, confC: 0.006 } }, meter: { moralHazard: -0.3 },
    tradeoff: "More disruption now. Every other bank is reminded that its owners carry the risk.", headline: "Failed bank to be wound up; depositors protected, shareholders wiped out" },

  diversify: { label: "Find new markets", blurb: "Trade missions and export grants for the industries shut out.", budget: { pa: 0.0003, months: 24 }, relief: { months: 24, effects: { sectors: { AGR: 0.03 } } }, commodity: [["wineBulk", 8, 24], ["barley", 8, 18]],
    tradeoff: "Slow and only partly effective. Most goods find another buyer in the end, at a lower price.", headline: "Trade missions and export grants to find new markets" },
  diplomacy: { label: "Quiet diplomacy", blurb: "Lower the temperature and negotiate the restrictions away.", relief: { months: 12, effects: { sectors: { AGR: 0.05 }, confB: 0.004 } }, meter: { tension: -0.45 }, shorten: 0.4, approval: -2,
    tradeoff: "The restrictions lift sooner. At home it can look like backing down.", headline: "Ministers open talks to end the trade restrictions" },
  industryAssist: { label: "Help the industry shrink", blurb: "Pay growers to pull out vines and leave the industry.", budget: { ta: 0.0004, months: 12 }, relief: { months: 12, effects: { confB: 0.002 } }, program: "vinePull", commodity: [["wineBulk", 6, 36]],
    tradeoff: "Paying people to stop producing feels odd. With fewer grapes grown, those who stay get a better price.", headline: "Vine-pull scheme pays growers to leave an oversupplied industry" },

  regionalAdjust: { label: "Retraining and regional projects", blurb: "Retraining and public works in the mining regions.", budget: { pa: 0.0012, months: 24 }, relief: { months: 18, effects: { regions: { WA: 0.004, QLD: 0.002 }, confB: 0.004 } },
    tradeoff: "Softens the blow where it lands. It also slows the move of workers and capital to the industries the lower dollar is helping.", headline: "Retraining and regional projects for the mining states" },

  intervene: { label: "Ask the tribunal to stop the strike", blurb: "Apply to the Fair Work Commission to suspend the action.", relief: { months: 3, effects: { cost: -0.18, sectors: { TRN: 0.02 } } }, shorten: 0.6, approval: -1, meter: { wageSqueeze: 0.15 },
    tradeoff: "The ports reopen within days. Unions are angry, and the pay dispute behind the strike is not settled.", headline: "Government asks the tribunal to end the port dispute" },
  mediate: { label: "Mediate", blurb: "Bring both sides to the table and let them settle.", relief: { months: 3, effects: { cost: -0.06 } }, shorten: 0.25, meter: { wageSqueeze: -0.3 },
    tradeoff: "Slower, and containers pile up meanwhile. The settlement lasts, with a pay rise in it.", headline: "Mediator appointed in the port dispute" },

  energyRebate: { label: "Power bill rebates", blurb: "A rebate on every household's electricity bill.", budget: { ta: 0.0012, months: 12 }, relief: { months: 9, effects: { confC: 0.004, cost: -0.12 } },
    tradeoff: "Bills fall and measured inflation dips. Households spend the saving, which adds to demand and to inflation later.", headline: "Power bill rebates for every household" },
  gridInvest: { label: "Rebuild the grid", blurb: "New transmission lines and storage, over three years.", budget: { pa: 0.0012, months: 36 }, program: "gridInvest", relief: { months: 24, effects: { sectors: { CON: 0.01 } } },
    tradeoff: "No help this summer. Blackouts become much less likely afterwards.", headline: "Three-year programme of transmission and storage to secure the grid" },

  cyberResponse: { label: "National incident response", blurb: "Send the government's cyber teams in and brief the public.", budget: { pa: 0.0002, months: 6 }, relief: { months: 3, effects: { confC: 0.003, confB: 0.004 } }, shorten: 0.4,
    tradeoff: "Contains the attack quickly. It does nothing to stop the next one.", headline: "Government cyber teams sent in after the attack" },
  cyberStandards: { label: "Mandatory security standards", blurb: "Make large firms meet minimum security rules.", relief: { months: 12, effects: { cost: 0.03, confB: -0.002 } }, program: "cyberStandards",
    tradeoff: "A cost on every large firm, every year. Attacks like this become rarer. Regulation as insurance.", headline: "Mandatory cyber security standards for large firms" },

  tourismCampaign: { label: "\"We're open\" tourism campaign", blurb: "Advertising to bring visitors back once the danger has passed.", budget: { pa: 0.0002, months: 9 }, relief: { months: 9, effects: { servicesX: 0.012, sectors: { ACC: 0.02 } } },
    tradeoff: "Cheap and effective once the danger is over. Money wasted if launched too soon.", headline: "\"We're open\": tourism campaign for {place}" },
};

/** Reserve Bank cards. `cash` is an immediate change in the cash rate, in points (an emergency meeting). */
export const RBA_CARDS = {
  lookThrough: { label: "Look through it", blurb: "Say the effect on prices is temporary and leave rates alone.", tradeoff: "Avoids hurting an economy that is already hit. If the price rise sticks, the Bank's credibility is on the line.", headline: "Reserve Bank says it will look through the price effects of {title}" },
  hold: { label: "Hold and watch", blurb: "No emergency action. Decide at the next scheduled meeting.", tradeoff: "Keeps powder dry. Markets may read it as being behind events.", headline: "Reserve Bank holds its nerve and its rate after {title}" },
  cut25: { label: "Emergency cut of 0.25", blurb: "Cut the cash rate now, without waiting for the meeting.", cash: -0.25, tradeoff: "Supports spending and confidence. After a supply shock it also adds to inflation.", headline: "Reserve Bank cuts the cash rate by 0.25 of a percentage point at an emergency meeting" },
  cut50: { label: "Emergency cut of 0.50", blurb: "A large cut now, without waiting for the meeting.", cash: -0.5, tradeoff: "A strong signal that the Bank will support the economy. It uses up room to cut later.", headline: "Reserve Bank cuts the cash rate by half a percentage point at an emergency meeting" },
  cut100: { label: "Emergency cut of 1.00", blurb: "The biggest cut in a generation, at once.", cash: -1, tradeoff: "Maximum support, fast. If the shock passes quickly, rates will have to go back up just as fast.", headline: "Reserve Bank slashes the cash rate a full point at an emergency meeting" },
  hike25: { label: "Lift rates 0.25", blurb: "Raise the cash rate now to stop higher prices feeding into wages.", cash: 0.25, tradeoff: "Protects the inflation target. It adds to the pain in the regions already hit.", headline: "Reserve Bank lifts the cash rate by 0.25 of a percentage point, citing price pressures after {title}" },
  liquidity: { label: "Lend freely to sound banks", blurb: "Open the Bank's emergency lending window to any solvent bank.", relief: { months: 6, effects: { spread: -0.45, confB: 0.006 } }, tradeoff: "Calms funding markets, which is what a lender of last resort is for. Used too often, banks come to rely on it.", headline: "Reserve Bank opens emergency lending to calm funding markets" },
};

/** Standing programmes the Treasurer can buy at any time (prevention). Cost is spending a year while on. */
export const PROGRAMS = {
  hazardReduce: { label: "Hazard reduction and firefighting aircraft", cost: 0.0003, blurb: "Burn-offs in the cool months and a bigger air fleet.", effect: "Big bushfires are about a third less likely.", tradeoff: "The payoff is a fire that never makes the news, so governments under-invest in it." },
  biosecurity: { label: "Border biosecurity", cost: 0.0002, blurb: "More inspectors, detector dogs and surveillance.", effect: "Halves the odds of foot-and-mouth and other pests arriving.", tradeoff: "A steady cost with nothing to show for it, if it works." },
  gridInvest: { label: "Grid transmission and storage", cost: 0.0004, blurb: "Keep building transmission lines and storage.", effect: "Halves the odds of a statewide blackout.", tradeoff: "Slow and expensive infrastructure that nobody notices until it is missing." },
  cyberStandards: { label: "Cyber security standards", cost: 0, blurb: "Minimum security rules for large firms.", effect: "Halves the odds of a major cyber attack. Adds a little to business costs.", tradeoff: "Regulation as insurance: every firm pays a little so that few are hit." },
  droughtFund: { label: "Future Drought Fund", cost: 0.0003, blurb: "Farm planning, water storage and soil work.", effect: "Droughts do about a fifth less damage.", tradeoff: "Spending in the wet years for a benefit in the dry ones." },
};

export const card = (seat, id) => (seat === "rba" ? RBA_CARDS[id] : TREASURY_CARDS[id]);
