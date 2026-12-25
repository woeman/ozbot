// Kurrajong Downs, linked simulation. Built from woeman/kurrajong-downs by tools/build-linked.mjs. Do not edit here.

// js/data.js
var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var RAIN_MEAN = [55, 50, 45, 38, 42, 40, 40, 40, 40, 48, 50, 52];
var CROPS = {
  wheat: { name: "Wheat", season: "winter", sow: [3, 4, 5], grow: 7, yPot: 4.3, water: 290, cost: 365, frost: 0.8, cereal: true, colour: "#d8b45a" },
  barley: { name: "Barley", season: "winter", sow: [3, 4, 5], grow: 6, yPot: 4.9, water: 260, cost: 335, frost: 0.5, cereal: true, colour: "#c9a35b" },
  canola: { name: "Canola", season: "winter", sow: [3, 4], grow: 6, yPot: 2.1, water: 310, cost: 460, frost: 1, cereal: false, colour: "#e3cf3a" },
  sorghum: { name: "Sorghum", season: "summer", sow: [9, 10, 11], grow: 5, yPot: 5.2, water: 330, cost: 355, frost: 0, cereal: true, colour: "#a6543a" }
};
var GRAINS = ["wheat", "barley", "canola", "sorghum"];
var PADDOCKS = [
  { id: "creek", name: "Creek Flat", ha: 210, soilType: "Alluvial loam", fert: 1.12, frostProne: true, wet: true },
  { id: "redgum", name: "Red Gum", ha: 190, soilType: "Clay loam", fert: 1 },
  { id: "windmill", name: "Windmill", ha: 240, soilType: "Red loam", fert: 1 },
  { id: "tophill", name: "Top Hill", ha: 220, soilType: "Sandy loam", fert: 0.88 },
  { id: "stony", name: "Stony Rise", ha: 260, soilType: "Shallow stony", fert: 0.76 },
  { id: "back", name: "Back Paddock", ha: 230, soilType: "Red loam", fert: 0.97 },
  { id: "kelly", name: "Kelly's Block", ha: 380, soilType: "Grey clay", fert: 1.04, neighbour: true }
];
var STAFF = {
  farmhand: { name: "Farmhand", wage: 5600, fte: 1, note: "Full-time. Adds a full person of labour every month." },
  agronomist: { name: "Agronomist (retainer)", wage: 1900, fte: 0, note: "Reveals the profit-maximising nitrogen rate, lifts yields about 4% and warns of frost and pests." },
  manager: { name: "Shop manager", wage: 5100, fte: 0, note: "Required to open the farm shop. Morale affects sales." }
};
var CASUAL_WAGE = 7200;
var INVEST = [
  {
    id: "silos",
    name: "Grain storage complex",
    cost: 24e4,
    life: 25,
    benefit: 3e4,
    concepts: ["holding-costs", "seasonality", "npv"],
    desc: "Four 750 t silos with aeration. Lets you hold grain past the harvest price dip and sell when it suits you.",
    assume: "Assumes 3,000 t stored a year earning about $14/t over harvest prices, less holding costs."
  },
  {
    id: "header",
    name: "Own a header",
    cost: 42e4,
    life: 10,
    benefit: 62e3,
    concepts: ["make-buy", "economies-of-scale", "bottleneck"],
    desc: "A second-hand combine harvester. No more waiting for the contractor, but it needs an operator at harvest and only pays with enough hectares.",
    assume: "Saves $50/ha against the contractor on every cropped hectare, plus fewer weather delays, less extra labour."
  },
  {
    id: "solar",
    name: "Solar and battery",
    cost: 13e4,
    life: 20,
    benefit: 22800,
    concepts: ["npv", "irr", "capex-opex"],
    desc: "A 60 kW array on the shed roofs and a battery for the bore pump. Cuts the power bill.",
    assume: "Saves about $1,900 a month on electricity."
  },
  {
    id: "shop",
    name: "Farm shop and stone mill",
    cost: 95e3,
    life: 15,
    benefit: 3e4,
    concepts: ["vertical-integration", "market-structure", "four-ps"],
    desc: "Mill your own wheat into branded flour and sell it at the farm gate and online. Needs a shop manager.",
    assume: "Depends entirely on your pricing and marketing. The estimate assumes a sensible price and steady promotion."
  },
  {
    id: "precision",
    name: "Precision agriculture kit",
    cost: 11e4,
    life: 8,
    benefit: 21e3,
    concepts: ["innovation-adoption", "npv"],
    desc: "GPS autosteer, variable-rate spreading and yield mapping. Cuts seed, chemical and fertiliser use 6% and lifts yields 2%.",
    assume: "Based on your current cropping area and input costs."
  },
  {
    id: "shelter",
    name: "Shelterbelts and creek fencing",
    cost: 45e3,
    life: 30,
    benefit: 6e3,
    concepts: ["externality", "natural-capital", "stakeholders"],
    desc: "Native tree belts along the paddock edges and fenced-off creek banks. Better lamb survival, healthier soil and a happier district.",
    assume: "Lamb survival up 5%, soil health on pasture up each year. Benefits grow over time and are hard to price."
  }
];
var CONCEPTS = {
  "price-taker": ["Economics", "Price taker", "A business too small to influence the market price simply accepts it. In a perfectly competitive market, selling more does not push the price down for you.", "Your wheat is a drop in a global ocean. You choose when and how you sell, never what the world price is."],
  "supply-shock": ["Economics", "Supply shocks", "A sudden change in how much can be produced shifts the supply curve, moving the equilibrium price and quantity.", "A drought or a conflict on the other side of the world can lift your grain price in a year your own crop is fine."],
  "elasticity": ["Economics", "Price elasticity of demand", "The percentage change in quantity demanded for a 1% change in price. Above 1 is elastic: raising the price loses revenue. Below 1 is inelastic.", "The farm shop chart shows how buyers react to your flour price. Steep falls in sales after a price rise mean demand is elastic."],
  "diminishing-returns": ["Economics", "Diminishing marginal returns", "Adding more of one input while others stay fixed eventually adds less and less extra output.", "The fertiliser curve flattens. The first 40 kg of nitrogen lifts yield far more than the next 40."],
  "marginal-analysis": ["Economics", "Marginal analysis (MR = MC)", "Profit is maximised by expanding an activity until the extra revenue from one more unit equals its extra cost.", "The best nitrogen rate is where the last kilogram adds grain worth exactly what that kilogram costs. Past that point you are paying for yield you lose money on."],
  "limiting-factor": ["Economics", "Complementary inputs", "Some inputs only pay off together. Output is held back by whichever one is scarcest, the limiting factor.", "Nitrogen is wasted in a dry season, because water, not nitrogen, is the binding constraint on yield."],
  "opportunity-cost": ["Economics", "Opportunity cost", "The value of the best alternative you give up when you make a choice.", "Feeding your own barley to sheep is not free. You give up the cash you could have sold it for."],
  "comparative-advantage": ["Economics", "Comparative advantage", "Resources should be used where their relative advantage is greatest, even if they are not the best at anything in absolute terms.", "Stony Rise grows poor crops but runs sheep nearly as well as anywhere. Graze the rocky country and crop the good flats."],
  "economies-of-scale": ["Economics", "Economies of scale", "Average cost per unit falls as output rises, mainly because fixed costs are spread over more units.", "A header costs the same to own whether it harvests 500 or 1,500 hectares. More hectares means a lower cost per hectare."],
  "externality": ["Economics", "Externalities", "Costs or benefits that fall on people outside a transaction, so the market price ignores them.", "Spray drift on a neighbour is a negative externality. Shelterbelts that house birds and store carbon create positive ones."],
  "free-rider": ["Economics", "Free-rider problem", "When people can benefit from something without paying for it, too few choose to contribute and it is under-supplied.", "Locust control only works if the whole district sprays. Each farmer is tempted to let the neighbours pay."],
  "monopsony": ["Economics", "Monopsony and buyer power", "A market dominated by one large buyer lets that buyer push prices below competitive levels and dictate terms.", "The supermarket lamb contract: one huge buyer, strict specifications, and a price that suits them."],
  "market-structure": ["Economics", "Perfect vs monopolistic competition", "Identical products leave sellers with no pricing power. Differentiated products give each seller a downward-sloping demand curve they can price along.", "Bulk wheat sells at the market price. Your own branded stone-milled flour lets you set the price yourself."],
  "seasonality": ["Economics", "Seasonal price patterns", "Prices often dip when supply floods in at the same time each year and recover as it is used up.", "At harvest everyone delivers at once, so local bids sag. Storage lets you wait for a better price, at a cost."],
  "income-elasticity": ["Economics", "Income elasticity of demand", "How demand changes as incomes change. Luxury goods rise strongly with income and fall hard in a downturn.", "Premium flour is a small luxury. Sales sag when consumer confidence slumps and jump at Christmas."],
  "sunk-cost": ["Economics", "Sunk costs", "Money already spent that cannot be recovered. Good decisions compare only future costs and future benefits.", "A frosted crop's sowing costs are gone either way. Whether to cut it for hay depends only on what happens next."],
  "cash-rate": ["Macro and trade", "The cash rate", "The central bank's target interest rate for overnight loans between banks. It flows through to the rates on loans and deposits.", "Your mortgage and overdraft are priced at the cash rate plus a margin. Every rate decision changes your repayments."],
  "inflation": ["Macro and trade", "Inflation", "A sustained rise in the general price level, which erodes what each dollar can buy.", "Fuel, fertiliser, wages and rates creep upward each month, squeezing your margins unless prices keep pace."],
  "real-nominal": ["Macro and trade", "Real vs nominal values", "Nominal values are in current dollars. Real values strip out inflation to show true purchasing power.", "A 3% pay rise when inflation is 4% is a real pay cut for your staff, and they notice."],
  "exchange-rate": ["Macro and trade", "Exchange rates", "The price of one currency in terms of another. Commodities trade in US dollars, so a weaker Australian dollar raises local prices for exporters.", "Watch AUD/USD. It moves your grain, wool and lamb prices even when world prices stand still."],
  "trade-policy": ["Macro and trade", "Tariffs and market access", "A tariff is a tax on imports. A large importer imposing one can cut an exporter off from a market overnight.", "When a big buyer slaps a duty on barley, the local barley price falls and growers switch crops."],
  "fiscal-policy": ["Macro and trade", "Fiscal policy", "Government use of spending, taxes and concessions to support the economy or particular industries.", "Drought loans and instant asset write-offs are fiscal policy aimed straight at farmers."],
  "business-cycle": ["Macro and trade", "The business cycle", "Economies alternate between expansions and slowdowns, which shift consumer spending and business confidence.", "Shop sales follow consumer confidence. A downturn hits luxuries like premium flour first."],
  "tvm": ["Finance", "Time value of money", "A dollar today is worth more than a dollar in the future, because today's dollar can be invested to earn interest.", "Every investment card discounts future savings back to today. A dollar saved in ten years is worth far less than one saved now."],
  "amortisation": ["Finance", "Loan amortisation", "Each loan repayment pays the interest owing first, and the rest reduces the principal. Early repayments are mostly interest.", "Your mortgage payment splits into interest, which is an expense, and principal, which is not. It just reduces what you owe."],
  "npv": ["Finance", "Net present value", "The present value of an investment's future cash flows minus its upfront cost. A positive NPV means it earns more than your cost of capital.", "Each investment shows its NPV at your borrowing rate. Positive means it should add value if the assumptions hold."],
  "payback": ["Finance", "Payback period", "How many years until cumulative cash benefits repay the upfront cost. Simple, but it ignores the time value of money and anything after payback.", "Solar pays back in about six years, but keeps saving for twenty. Payback alone undervalues it."],
  "irr": ["Finance", "Internal rate of return", "The discount rate that makes an investment's NPV exactly zero. Accept if it beats your cost of capital.", "If an investment's IRR is 12% and your loan costs 6.5%, it clears the hurdle with room to spare."],
  "working-capital": ["Finance", "Working capital and cash flow timing", "The money tied up in running the business day to day. Costs arrive all year while income can arrive in lumps.", "You pay for seed, fuel and wages for months before harvest pays you once. The overdraft bridges the gap."],
  "debt-equity": ["Finance", "Debt vs equity", "Debt must be repaid with interest whatever happens. Equity investors share the profits and the risk, and often some control.", "The family office's cash never has to be repaid, but they take a share of your profits every year."],
  "leverage": ["Finance", "Leverage", "Using borrowed money to fund assets. It magnifies returns on equity in good years and losses in bad ones.", "The higher your debt against your assets, the more a drought year hurts your equity."],
  "hedging": ["Finance", "Forward contracts and hedging", "A forward contract fixes a price today for delivery later, trading away upside to cut price risk.", "Lock in a harvest price now. If prices crash you are protected, but you must deliver even if your crop fails."],
  "diversification": ["Finance", "Diversification", "Combining activities whose results do not move together reduces the variability of the whole.", "Sheep, several crops and a shop rarely all have a bad year at once."],
  "interest-rate-risk": ["Finance", "Fixed vs variable rates", "A fixed rate buys certainty about repayments. You win if rates rise, and lose if they fall.", "Fixing your mortgage protects you from rate rises but locks you out of cuts."],
  "credit-assessment": ["Finance", "Credit assessment (the five Cs)", "Lenders judge character, capacity to repay, capital, collateral and conditions before they lend.", "The bank checks your equity ratio and your ability to service the loan before approving anything."],
  "covenants": ["Finance", "Loan covenants", "Conditions written into a loan, such as a minimum equity ratio, that the borrower must keep or the lender can act.", "Let your equity ratio sink below the bank's floor and they stop lending, then start asking hard questions."],
  "counterparty-risk": ["Finance", "Counterparty risk", "The risk that the other party to a deal fails to pay or deliver what they promised.", "A buyer offering a higher price on 60-day terms is only better if they actually pay."],
  "fmd": ["Finance", "Farm Management Deposits", "An Australian scheme letting primary producers set aside pre-tax income in good years and draw it in bad years, smoothing income and tax.", "Deposit in a strong year to cut this year's tax, then withdraw when drought hits. The withdrawal is taxed then."],
  "lease-buy": ["Finance", "Lease vs buy", "Leasing keeps capital free and adds flexibility. Buying builds equity and may grow in value, but ties up capital and adds debt.", "Buy Kelly's Block with a big loan, or lease it for a yearly rent and keep your balance sheet light."],
  "valuation": ["Finance", "Business valuation", "What a business is worth: its assets at market value, or the present value of its expected future cash flows.", "A takeover offer is only generous if it beats what the farm is worth to you, including its future profits."],
  "double-entry": ["Accounting", "Double-entry bookkeeping", "Every transaction affects at least two accounts, with equal debits and credits, so assets always equal liabilities plus equity.", "Every sale, wage and repayment on the farm appears in the journal as a debit and a matching credit."],
  "accrual-cash": ["Accounting", "Profit is not cash", "Accrual accounting records income when earned and expenses when incurred, which rarely lines up with cash moving.", "Lambs being born increases profit through their fair value, but not a cent of cash arrives until you sell them."],
  "three-statements": ["Accounting", "The three financial statements", "The income statement shows performance over a period, the balance sheet shows position at a point in time, and the cash flow statement shows where cash came from and went.", "Open the ledger at any time to see all three, updated every month."],
  "depreciation": ["Accounting", "Depreciation", "Allocating the cost of a long-lived asset over its useful life. It is a real expense that uses no cash in the period.", "Your machinery loses value every month. That is an expense on the income statement but not a cash payment."],
  "biological-assets": ["Accounting", "Biological assets (AASB 141)", "Living animals and plants are measured at fair value less costs to sell. Produce is measured the same way at the point of harvest.", "Your flock is revalued every month. Harvested grain enters the books at its market value on the day it comes off the paddock."],
  "lcnrv": ["Accounting", "Lower of cost and net realisable value", "Inventory is carried at cost, but written down if its expected selling price, less selling costs, falls below that (AASB 102).", "If grain prices fall while your silos are full, the stored grain is written down, an expense before you even sell it."],
  "gross-margin": ["Accounting", "Gross margin", "Revenue minus the variable costs of an activity. Farmers compare gross margins per hectare to choose between enterprises.", "Each paddock card estimates gross margin per hectare, the quickest way to compare crops."],
  "break-even": ["Accounting", "Break-even analysis", "The level of sales, yield or price at which revenue just covers costs, so profit is zero.", "The break-even yield tells you how badly a season can go before a crop loses money."],
  "fixed-variable": ["Accounting", "Fixed vs variable costs", "Fixed costs stay the same whatever you produce. Variable costs move with activity.", "Rates, salaries and insurance arrive whether you sow or not. Seed, fertiliser and harvesting only arrive if you do."],
  "book-market": ["Accounting", "Book value vs market value", "Assets are often carried at historical cost, which can be far from what they would sell for today.", "Your land sits in the books at what it cost, but the bank lends against what it would sell for."],
  "closing-entries": ["Accounting", "Closing entries", "At year end, revenue and expense accounts are closed off to retained earnings, so the new year starts from zero.", "Every 30 June the farm's books close. The year's profit moves into retained earnings."],
  "matching": ["Accounting", "The matching principle", "Expenses are recognised in the same period as the revenue they help to earn.", "On 30 June, the costs of crops still in the ground are carried forward as an asset, so they are matched against next year's harvest rather than this year's profit."],
  "tax-losses": ["Accounting", "Tax losses carried forward", "A tax loss in one year can be carried forward to reduce taxable income in later profitable years.", "A drought year's loss means paying less tax when the good year comes."],
  "capex-opex": ["Accounting", "Capital vs operating expenditure", "Capital expenditure buys long-lived assets that go on the balance sheet. Operating expenditure is used up now and hits the income statement.", "A new header is capex, depreciated over years. Its diesel is opex, expensed straight away."],
  "four-ps": ["Marketing", "The marketing mix (4 Ps)", "Product, price, place and promotion: the four levers a business pulls to win customers.", "Stone-milled flour is the product. You set the price, the farm gate and online store are the place, and your marketing spend is promotion."],
  "adstock": ["Marketing", "Brand awareness and advertising decay", "Advertising builds awareness that carries over into later months but fades without reinforcement.", "Stop spending on marketing and awareness slowly leaks away, along with your sales."],
  "differentiation": ["Marketing", "Differentiation", "Making a product stand apart from rivals so customers will pay more or stay loyal.", "When a rival shop opens, you can cut prices or double down on what makes yours different."],
  "demand-estimation": ["Marketing", "Estimating demand from data", "Testing prices and recording sales reveals the shape of the demand curve and how elastic it is.", "Try different flour prices over a few months and the scatter chart starts to show your demand curve."],
  "word-of-mouth": ["Marketing", "Viral demand and capacity", "A sudden surge in attention can outstrip what you can supply, and unmet demand is lost revenue.", "A food writer's post can sell out your mill. Without the capacity to meet it, the surge passes you by."],
  "labour-capacity": ["People", "Labour capacity", "The work a team can do in a period. When demand for work exceeds it, jobs slip or people burn out.", "Sowing, lambing and harvest all pile up in a few months. Without enough hands, sowing runs late and yields suffer."],
  "casual-permanent": ["People", "Casual vs permanent staff", "Casual staff cost more per hour, usually a 25% loading in Australia, but you only pay them when you need them.", "A harvest casual costs more per month than a farmhand, but you are not paying them in July."],
  "morale": ["People", "Morale and productivity", "Motivated staff work harder and stay longer. Overwork, unfair pay and unsafe conditions drain morale.", "Low-morale staff get less done and may quit at the worst possible moment."],
  "principal-agent": ["People", "The principal-agent problem", "When someone acts on your behalf, their interests may not match yours. Incentive design tries to align them.", "Pay the shop manager a share of sales and they push volume. Pay them a share of profit and they watch costs too."],
  "whs": ["People", "Work health and safety", "Employers must provide a safe workplace. Fatigue and machinery are leading causes of farm injuries.", "Overworked staff at harvest are far more likely to get hurt, with human, legal and financial costs."],
  "turnover": ["People", "Staff turnover costs", "Replacing staff costs recruitment, training and lost output while the role sits empty.", "If a farmhand quits, you pay to recruit and lose their labour for a month."],
  "make-buy": ["Operations", "Make or buy", "Deciding whether to do something in-house or outsource it, weighing cost, control, timing and risk.", "Own a header or hire a contractor? The contractor is cheaper at small scale, but may not turn up when rain is coming."],
  "bottleneck": ["Operations", "Capacity bottlenecks", "The slowest step in a process sets the pace of the whole system.", "In a busy harvest, the contractor's header is the bottleneck. Your grain waits in the paddock while storms roll in."],
  "quality": ["Operations", "Quality grades and premiums", "Buyers pay more for products that meet tighter specifications.", "Wheat is graded by protein. More nitrogen lifts protein, and a wet harvest can downgrade a crop to feed."],
  "holding-costs": ["Operations", "Inventory holding costs", "Holding stock costs money: storage, insurance, spoilage risk and the cash tied up in it.", "Grain in the silo costs about $1.50 a tonne a month to hold. It only pays if prices rise by more than that."],
  "supply-chain": ["Operations", "Supply chain disruption", "A break anywhere between producer and customer can stall the whole chain.", "A port strike backs up the grain system, and buyers widen the discount they offer at the farm gate."],
  "vertical-integration": ["Strategy", "Vertical integration", "Moving up or down the supply chain to capture more of the value, such as processing your own raw materials.", "Milling your own wheat into flour turns $350-a-tonne grain into thousands of dollars of product, with new costs and risks."],
  "generic-strategies": ["Strategy", "Porter's generic strategies", "A business competes by being the lowest-cost producer, by differentiating, or by focusing on a niche.", "Bulk grain is a cost game. The shop is a differentiation play. Trying to do both badly is the trap."],
  "innovation-adoption": ["Strategy", "Technology adoption", "New technology spreads from innovators to laggards. Early adopters take more risk but may gain an edge.", "Precision agriculture costs money up front and pays back through cheaper inputs and better yields."],
  "expected-value": ["Risk and insurance", "Expected value", "The probability-weighted average of all possible outcomes. Good risk decisions weigh both likelihood and size.", "A 60% chance of a dry winter is a forecast, not a certainty. Plan for the range, not just the likeliest case."],
  "insurance": ["Risk and insurance", "Insurance and risk pooling", "Many people pay small premiums into a pool so the few who suffer losses can be paid. You swap an uncertain large loss for a certain small cost.", "Multi-peril crop insurance pays out when your yield falls well short, whatever the cause."],
  "moral-hazard": ["Risk and insurance", "Moral hazard", "Once insured, people may take less care, because someone else bears the loss. Insurers counter it by covering only part of the loss.", "Crop cover only insures 70% of expected revenue, so you always keep some skin in the game."],
  "adverse-selection": ["Risk and insurance", "Adverse selection", "When buyers know more about their risk than the insurer, the riskiest buy the most cover. Insurers respond by raising prices when risk is visible.", "Once the Bureau declares El Nino, crop insurance premiums jump. Cover bought early is cheaper."],
  "self-insurance": ["Risk and insurance", "Self-insurance", "Carrying a risk yourself, usually by holding reserves, instead of paying an insurer to carry it.", "A healthy cash buffer or a stack of Farm Management Deposits lets you skip insurance and ride out a bad year."],
  "excess": ["Risk and insurance", "Excess (deductible)", "The part of every claim the policyholder pays. A higher excess means a cheaper premium, because the small losses stay with you.", "Pick a $25,000 excess and property cover gets about 18% cheaper, but every storm repair under $25k is yours to pay."],
  "underinsurance": ["Risk and insurance", "Underinsurance and the average clause", "Insure property for less than it is worth and many policies pay only that same proportion of any claim.", "Insure the buildings for 70% of their value and a $50,000 loss pays only $35,000, less the excess."],
  "exclusions": ["Risk and insurance", "Exclusions", "Events a policy specifically does not cover, written into the fine print.", "Farm property cover excludes flood unless you add it. Livestock cover excludes disease. Find out before you need it."],
  "ncb": ["Risk and insurance", "No-claims bonus and experience rating", "Insurers reward claim-free years with discounts and load premiums after claims, pricing each customer partly on their own history.", "A small claim can cost more in lost discounts and higher premiums than it pays out. Sometimes paying it yourself is cheaper."],
  "parametric": ["Risk and insurance", "Parametric (index) insurance", "Cover that pays a set amount when a measured index crosses a trigger, such as rainfall at a weather station, with no loss assessment.", "Rainfall cover pays automatically for every millimetre the season falls short at the district station, whether or not your crop suffered."],
  "basis-risk": ["Risk and insurance", "Basis risk", "The gap between what an index measures and the loss you actually suffer.", "The weather station is 20 km away. Your paddocks can be dry while the station catches a storm, and the policy pays nothing."],
  "underwriting-cycle": ["Risk and insurance", "The insurance cycle", "Premiums swing between soft markets, when insurers compete on price, and hard markets after disasters drain their capital.", "After a run of fires and floods every insurer in the district lifts prices at once, even for people who never claimed."],
  "reinsurance": ["Risk and insurance", "Reinsurance", "Insurance for insurers. They pass part of their catastrophe risk to global reinsurers, whose prices flow through to customers.", "When reinsurers charge more after a bad year somewhere in the world, your farm premiums rise too."],
  "premium-pricing": ["Risk and insurance", "How premiums are priced", "A premium is roughly the expected loss plus a loading for the insurer's costs, capital and profit.", "The Insurance tab shows each policy's expected yearly loss beside its premium. The gap is the price of certainty."],
  "risk-aversion": ["Risk and insurance", "Risk aversion", "Most people prefer a certain small cost to a small chance of a ruinous loss, even when the gamble is cheaper on average.", "Insurance loses money on average, by design. It earns its keep when a loss would sink you, much less when you could easily absorb it."],
  "loss-ratio": ["Risk and insurance", "Loss ratio", "Claims paid divided by premiums earned. Insurers need it well under 100% to cover their costs and make a profit.", "The Insurance tab tracks your own loss ratio. Over many years it should sit below 100%: that gap is what certainty costs."],
  "risk-register": ["Risk and insurance", "Risk registers", "A list of what could go wrong, how likely each risk is and how bad it would be, used to decide what to insure, prevent or simply accept.", "The risk register in the Insurance tab lists every peril on the farm, its odds and which policy, if any, covers it."],
  "compulsory-insurance": ["Law and ethics", "Compulsory insurance", "Some cover is required by law because the cost of going without would fall on other people.", "Every New South Wales employer must hold workers compensation insurance. You cannot cancel it to save money."],
  "prepayments": ["Accounting", "Prepaid expenses", "Paying in advance creates an asset that is expensed month by month as the benefit is used up.", "Insurance renews on 1 July and is paid upfront. The ledger moves one twelfth into expenses each month."],
  "discretionary": ["Accounting", "Discretionary spending", "Spending that is chosen rather than needed to operate. It earns no return and is the first thing cut in a lean year.", "A new roof colour or a front gate arch costs real money and adds nothing to profit. It is still your farm."],
  "contracts": ["Law and ethics", "Contracts are binding", "A contract creates enforceable obligations. If you cannot perform, you usually owe the other party their loss.", "If your crop falls short of a forward contract, you pay the buyer the cost of replacing the missing tonnes."],
  "csr": ["Law and ethics", "Corporate social responsibility", "The idea that businesses should act on their social and environmental impacts, not only legal minimums.", "Ending mulesing costs money and labour, but buyers, retailers and your reputation reward it."],
  "natural-capital": ["Law and ethics", "Natural capital", "Natural assets like soil, water and vegetation provide a stream of economic value and can be run down or built up.", "Soil health is an asset that never appears on the balance sheet, yet it drives every yield."],
  "carbon-markets": ["Law and ethics", "Carbon credits", "Tradeable certificates for each tonne of carbon removed from the atmosphere or kept out of it. Projects must keep the carbon stored for decades.", "Improve your soil carbon and you can earn credits each year, but you are locked into a 25-year commitment."],
  "stakeholders": ["Law and ethics", "Stakeholder theory", "A business affects and depends on many groups beyond its owners: staff, customers, neighbours, community and environment.", "Your reputation score tracks how the district sees you. It changes what buyers, staff and banks offer you."]
};
var CONCEPT_COUNT = Object.keys(CONCEPTS).length;
var POLICIES = {
  property: { name: "Farm property", covers: "Fire, bushfire, storm, hail and lightning damage to the homestead, sheds, silos, fences, yards and stored hay.", excludes: "Flood, unless you add the flood extension. Wear and tear.", excess: [2500, 1e4, 25e3], exF: [1.15, 1, 0.82] },
  liability: { name: "Public liability, $20M", covers: "Claims from people you injure or whose property you damage: spray drift, a visitor hurt in the yards, a customer slipping in the shop.", excludes: "Your own employees, who are covered by workers compensation. Deliberate acts." },
  workers: { name: "Workers compensation", covers: "Medical bills and wages for staff hurt at work.", excludes: "Nothing you can opt out of. It is compulsory for every employer in New South Wales.", compulsory: true },
  machinery: { name: "Machinery breakdown", covers: "Sudden mechanical and electrical breakdown of the tractor, seeder, sprayer and header.", excludes: "Wear and tear and poor maintenance.", excess: [2500, 1e4], exF: [1.12, 0.9] },
  livestock: { name: "Livestock", covers: "Sheep killed by fire, flood, lightning or accident, and stock theft.", excludes: "Disease, flystrike, drought and starvation.", excess: [1e3, 5e3], exF: [1.1, 0.88] },
  bi: { name: "Business interruption", covers: "Lost farm shop profit while the shop is shut after insured damage, for up to six months.", excludes: "Slow sales, price wars, or having no manager.", needs: "shop" }
};
var ACHIEVEMENTS = {
  "first-harvest": ["First harvest", "Bring in your first crop."],
  "big-harvest": ["Bumper year", "Harvest 3,000 t in one financial year."],
  "concepts-15": ["Quick learner", "Discover 15 concepts."],
  "concepts-35": ["Well read", "Discover 35 concepts."],
  "concepts-60": ["Walking almanac", "Discover 60 concepts."],
  "profit-300": ["Good year", "Make $300,000 net profit in a financial year."],
  "nw-5m": ["Five million", "Reach $5 million net worth at market value."],
  "lambs-1000": ["Lamb seller", "Sell 1,000 lambs."],
  "equity-80": ["Lightly geared", "Reach an equity ratio of 80%."],
  "rep-70": ["Pillar of the district", "Reach a reputation of 70."],
  "shop-3000": ["Flour power", "Sell 3,000 bags of flour in a month."],
  "hedge-win": ["Good hedge", "Deliver a forward contract above the spot price."],
  "drought": ["Drought survivor", "Come through a drought declaration without forced sales."],
  "safe-year": ["Safe hands", "Go 12 months without an insurance claim or an injury."]
};
var COSMETICS = [
  { id: "roof", name: "Roof colour", ach: "profit-300", cost: 22e3, desc: "Re-sheet the homestead and machinery shed roofs.", options: [["galv", "Galvanised", "#9da6a4"], ["red", "Heritage red", "#8d3d2c"], ["ocean", "Deep ocean", "#3f5a6e"], ["woodland", "Woodland grey", "#5e6a61"], ["paperbark", "Paperbark", "#c9b99a"]] },
  { id: "walls", name: "Homestead paint", ach: "nw-5m", cost: 9500, desc: "Repaint the weatherboards.", options: [["white", "Weatherboard white", "#e2d8c3"], ["cream", "Heritage cream", "#e9d39e"], ["sage", "Sage green", "#9fae8e"], ["charcoal", "Charcoal", "#4a4d4c"]] },
  { id: "ute", name: "Ute colour", ach: "lambs-1000", cost: 4500, desc: "A respray for the farm ute.", options: [["white", "Fleet white", "#e6e2d8"], ["red", "Holden red", "#a8312a"], ["ochre", "Outback ochre", "#b8742f"], ["black", "Midnight", "#26292b"]] },
  { id: "sign", name: "Shed sign", ach: "equity-80", cost: 1200, desc: "Repaint the sign on the machinery shed.", options: [["classic", "Wheat on green", "#2f3a33", "#e8d6a0"], ["red", "White on red", "#8e2f24", "#f3ede0"], ["steel", "Black on steel", "#b9bfbf", "#1f2322"]] },
  { id: "bales", name: "Hay bale stack", ach: "first-harvest", cost: 0, desc: "Round bales of your own hay stacked by the shed." },
  { id: "kelpie", name: "Kelpie on the ute", ach: "concepts-15", cost: 1500, desc: "A red kelpie riding on the ute tray." },
  { id: "mural", name: "Silo mural", ach: "big-harvest", cost: 14e3, desc: "A local artist paints the old silos with the valley at harvest." },
  { id: "jacaranda", name: "Jacaranda tree", ach: "concepts-35", cost: 400, desc: "Purple blooms beside the homestead." },
  { id: "arch", name: "Front gate arch", ach: "concepts-60", cost: 7500, desc: "A timber arch over the drive with the farm name." },
  { id: "garden", name: "Garden and lawn", ach: "rep-70", cost: 3500, desc: "A lawn, hedges and roses around the homestead." },
  { id: "lights", name: "Festoon lights", ach: "shop-3000", cost: 900, desc: "Warm lights strung along the verandah, best after dark." },
  { id: "chooks", name: "Chook pen", ach: "hedge-win", cost: 600, desc: "A coop and a few hens scratching about." },
  { id: "swing", name: "Rope swing at the dam", ach: "drought", cost: 150, desc: "A tyre swing off the old gum by the dam." },
  { id: "vegies", name: "Vegie patch", ach: "safe-year", cost: 300, desc: "Raised beds behind the homestead." }
];

// js/events.js
var $ = (n) => (n < 0 ? "-$" : "$") + Math.round(Math.abs(n)).toLocaleString("en-AU");
var ok = [{ label: "Noted" }];
var SCHED = {
  recv(g, d) {
    if (g.rand() < 0.16) {
      g.post("Bad debt: Pinnacle Commodities went into administration", [["xOther", d.amt], ["recv", -d.amt]]);
      g.news(`Pinnacle Commodities collapsed owing you ${$(d.amt)}. Creditors may get a few cents in the dollar, years from now.`);
      g.learn("counterparty-risk");
    } else {
      g.post("Pinnacle Commodities paid its invoice", [["cash", d.amt], ["recv", -d.amt]], "op:receipts");
      g.news(`Pinnacle Commodities paid the ${$(d.amt)} it owed you, on time.`);
    }
  },
  fertRise(g) {
    g.S.px.urea.shock += 0.18;
    g.news("Urea prices climbed again as the gas shortage dragged on.");
  }
};
var EVENTS = [
  {
    id: "outlook",
    scheduled: true,
    when: (g, m) => m === 2,
    from: "Bureau of Meteorology",
    title: "Seasonal outlook",
    concepts: ["expected-value"],
    body: (g) => {
      const f = g.S.climate.forecast;
      return `The Bureau's winter outlook gives a ${Math.round(f.el * 100)}% chance of El Nino (drier) and a ${Math.round(f.la * 100)}% chance of La Nina (wetter). A firmer update comes in May. Premiums for multi-peril crop insurance will jump if an El Nino is declared, so cover bought at April sowing is cheaper.`;
    },
    choices: () => ok
  },
  {
    id: "annual",
    forced: true,
    from: "Your accountant, Sunil",
    title: "The books are closed for the year",
    concepts: ["closing-entries", "three-statements"],
    body: (g) => {
      const y = g.S.ledger.prev;
      return `${y.fy} is done. Net profit after tax was ${$(y.is.np)} on revenue of ${$(y.is.rev)}. Operating cash flow was ${$(y.cf.opT)}. Tax for the year is ${$(y.tax)}, due in December${y.lossCF > 0 ? `, and you carry ${$(y.lossCF)} of tax losses forward` : ""}. Return on assets came in at ${(y.ratios.roa * 100).toFixed(1)}%.`;
    },
    choices: () => [{ label: "Open the annual report", act: () => "open:annual" }, { label: "Later" }]
  },
  {
    id: "injury",
    forced: true,
    from: "Tom, your farmhand",
    title: "An accident in the yards",
    concepts: ["whs", "compulsory-insurance", "morale"],
    fire: (g) => {
      g.S.ins.pol.workers.claims.push(g.S.t);
      g.S.ins.lastIncident = g.S.t;
    },
    body: (g) => `Tom was crushed against a gate while drafting sheep after a run of 14-hour days. He'll be off for two months. Workers compensation, which every employer must carry, pays his medical bills and most of his wages, but you pay the first week and your premium goes up. SafeWork is asking what fatigue controls you have in place.`,
    choices: () => [
      { label: "Pay for physio and bring in a safety plan", sub: "Costs $8,500 now, halves future incident risk and cuts the workers comp premium 20%", act: (g) => {
        g.pay("Injury costs and safety review", "xOther", 8500);
        g.S.staff.training = true;
        g.S.staff.morale += 8;
        g.S.rep += 1;
      } },
      { label: "Cover the minimum", sub: "Costs $2,500, and morale and reputation take a hit", act: (g) => {
        g.pay("Injury costs not covered by workers compensation", "xOther", 2500);
        g.S.staff.morale -= 15;
        g.S.rep -= 4;
      } }
    ]
  },
  {
    id: "covenant",
    forced: true,
    from: "Diane Kowalski, Rural Bank",
    title: "The bank is worried",
    concepts: ["covenants", "leverage", "credit-assessment"],
    body: (g) => `Your equity ratio has slipped to ${(g.equityRatio() * 100).toFixed(0)}%, under our 50% covenant. If it falls below 35% we will appoint receivers. I need to see a plan to reduce debt or rebuild equity.`,
    choices: (g) => [
      { label: "Sell 400 ewes and put it against the mortgage", sub: `Raises about ${$(400 * g.ewePrice() * 0.96)}`, act: (g2) => {
        const before = g2.S.cash;
        g2.sellEwes(400);
        const raised = g2.S.cash - before;
        g2.repay("mortgage", raised);
      } },
      { label: "Tell Diane you'll trade out of it", sub: "No change. Risky if the season turns." }
    ]
  },
  {
    id: "fert-spike",
    w: 1.2,
    cool: 24,
    when: (g, m) => [0, 1, 2].includes(m) && g.S.t > 1,
    from: "Rural Wire",
    title: "Gas shortage hits fertiliser",
    concepts: ["supply-chain", "inflation", "hedging"],
    fire: (g) => {
      g.S.px.urea.shock += 0.2;
    },
    body: (g) => `A gas plant outage overseas has pushed urea to ${$(g.usd("urea") / g.S.macro.fx)}/t, and suppliers warn of further rises before sowing. Your reseller will lock today's price if you pay upfront for this season's nitrogen.`,
    choices: (g) => {
      const kg = 870 * 70;
      const cost = kg * g.nPrice();
      return [
        { label: `Pre-buy ${Math.round(kg / 1e3)} t of nitrogen now`, sub: `Costs ${$(cost)} today. Covers about 70 kg/ha on your crop paddocks.`, act: (g2) => {
          g2.pay("Nitrogen pre-purchased for the season", "xFert", cost);
          g2.S.mods.nPrepaid = (g2.S.mods.nPrepaid || 0) + kg;
          g2.S.sched = g2.S.sched || [];
          g2.S.sched.push({ t: g2.S.t + 1, type: "fertRise" });
          g2.learn("hedging");
        } },
        { label: "Wait and buy at sowing", sub: "Prices could rise further, or fall back.", act: (g2) => {
          g2.S.sched = g2.S.sched || [];
          if (g2.rand() < 0.6) g2.S.sched.push({ t: g2.S.t + 1, type: "fertRise" });
        } }
      ];
    }
  },
  {
    id: "corridor",
    w: 1,
    cool: 18,
    when: (g) => g.S.t > 3,
    from: "Rural Wire",
    title: "Grain corridor closed",
    concepts: ["supply-shock", "price-taker"],
    fire: (g) => {
      g.S.px.wheat.shock += 0.17;
      g.S.px.barley.shock += 0.1;
      g.S.px.canola.shock += 0.06;
    },
    body: (g) => `Fighting has closed a major Northern Hemisphere export corridor, removing millions of tonnes of wheat from world trade. Benchmark prices have jumped. Local wheat is now ${$(g.price("wheat"))}/t. Shocks like this fade as trade reroutes, so it may be a window to sell or forward-contract.`,
    choices: () => ok
  },
  {
    id: "bumper",
    w: 1,
    cool: 18,
    when: (g) => g.S.t > 5,
    from: "Rural Wire",
    title: "Record crops in the north",
    concepts: ["supply-shock", "price-taker"],
    fire: (g) => {
      g.S.px.wheat.shock -= 0.13;
      g.S.px.canola.shock -= 0.08;
      g.S.px.barley.shock -= 0.08;
    },
    body: (g) => `Ideal weather across the American and European grain belts points to record harvests. Wheat futures have slumped, and local bids have followed to ${$(g.price("wheat"))}/t. Growers who forward-sold earlier in the year are looking smart.`,
    choices: () => ok
  },
  {
    id: "tariff",
    once: true,
    when: (g) => g.S.t > 8,
    w: 0.8,
    from: "Rural Wire",
    title: "Barley shut out of a key market",
    concepts: ["trade-policy", "diversification"],
    fire: (g) => {
      g.S.mods.barleyTariff = g.S.t + 18;
    },
    body: () => "The largest importer of Australian barley has imposed an 80% anti-dumping duty, effectively closing the market. Exporters are scrambling for new buyers in the Middle East and South-East Asia. Expect barley to trade about 20% weaker for at least 18 months.",
    choices: () => ok
  },
  {
    id: "strike",
    w: 0.8,
    cool: 20,
    when: (g) => g.S.t > 4,
    from: "Rural Wire",
    title: "Port strike backs up the grain chain",
    concepts: ["supply-chain"],
    fire: (g) => {
      g.S.mods.portStrike = g.S.t + 2;
    },
    body: () => "Wharf workers at the export terminal have walked off over pay and rosters. Ships are queuing, receival sites are full, and traders have widened their farm-gate discount by about $26/t until it is resolved.",
    choices: () => ok
  },
  {
    id: "locusts",
    cool: 24,
    w: 1.1,
    when: (g, m) => [8, 9].includes(m) && g.S.paddocks.some((p) => p.crop),
    from: "Local Land Services",
    title: "Locust bands hatching",
    concepts: ["free-rider", "externality"],
    body: (g) => {
      const ha = g.S.paddocks.filter((p) => p.crop).reduce((s, p) => s + g.meta(p.id).ha, 0);
      return `Plague locust nymphs are hatching across the district. Aerial spraying works only if almost everyone joins in. We're asking each landholder to contribute $14 per cropped hectare (${$(ha * 14)} for you). Of course, if your neighbours all pay, the swarm may never reach you anyway.`;
    },
    choices: (g) => {
      const ha = g.S.paddocks.filter((p) => p.crop).reduce((s, p) => s + g.meta(p.id).ha, 0);
      return [
        { label: "Contribute to the campaign", sub: `${$(ha * 14)}. Reputation up.`, act: (g2) => {
          g2.pay("Contribution to district locust campaign", "xSeed", ha * 14);
          g2.S.rep += 3;
          return "The campaign knocked the bands down before they could fly. Your crops were barely touched.";
        } },
        { label: "Let the neighbours pay", sub: "Free, unless too many think the same way", act: (g2) => {
          g2.S.rep -= 3;
          if (g2.rand() < 0.45) {
            for (const p of g2.S.paddocks.filter((p2) => p2.crop)) p.crop.damage *= 0.84;
            return "Too many landholders held back. The swarm got airborne and stripped about 16% of your standing crops.";
          }
          return "Enough neighbours paid. You got the benefit for free this time, and the district noticed.";
        } }
      ];
    }
  },
  {
    id: "drift",
    cool: 30,
    w: 0.8,
    when: (g, m) => [8, 9, 10].includes(m) && g.S.paddocks.some((p) => p.crop),
    from: "Gus Pappas, your neighbour",
    title: "Spray drift on the vineyard",
    concepts: ["externality", "stakeholders"],
    body: (g) => `Gus says herbicide from your last spray run drifted onto his vineyard and scorched two rows of vines. He wants $22,000 for the lost crop. ${g.S.ins.pol.liability.on ? "Your public liability policy covers damage you cause others, less a $1,000 excess." : "You have no public liability cover at the moment."}`,
    choices: () => [
      { label: "Accept responsibility", sub: "Pay Gus, and claim it if you are insured", act: (g) => {
        g.addLoss("liability", "drift", "Spray drift claim", "You accepted that your spray drifted onto the Pappas vineyard and agreed to pay for the damaged vines.", 22e3);
        g.S.rep += 2;
        return "claim";
      } },
      { label: "Dispute the claim", sub: "Lawyers cost $6,000. You might win.", act: (g) => {
        g.pay("Legal fees, spray drift dispute", "xOther", 6e3);
        if (g.rand() < 0.55) {
          g.addLoss("liability", "drift", "Spray drift claim", "The weather records backed Gus. You owe him for the vines, as well as your lawyers.", 22e3);
          g.S.rep -= 5;
          return "claim";
        }
        g.S.rep -= 2;
        return "The weather data showed the wind was blowing away from Gus that day. The claim was dropped, but the relationship is frosty.";
      } }
    ]
  },
  {
    id: "lambdeal",
    once: true,
    when: (g, m) => [9, 10].includes(m) && g.S.flock.lambs > 300,
    from: "Coreway Supermarkets",
    title: "A supermarket lamb contract",
    concepts: ["monopsony", "contracts", "hedging"],
    body: (g) => `Coreway, one of the two supermarket chains that buy most of the country's lamb, offers to take your whole drop for the next 12 months at a fixed ${$(g.lambPrice() * 0.95)} a head. That's about 5% under today's saleyard price, but guaranteed. Lambs outside their weight specification will be paid at 80%.`,
    choices: (g) => [
      { label: "Sign the contract", sub: "Certainty, at their price", act: (g2) => {
        g2.S.mods.lambContract = { price: g2.lambPrice() * 0.95 * 0.97, until: g2.S.t + 12 };
      } },
      { label: "Stay on the open market", sub: "Keep the upside and the risk" }
    ]
  },
  {
    id: "mulesing",
    once: true,
    when: (g) => g.S.t > 6,
    w: 1.2,
    from: "Wool broker, Fiona",
    title: "Retailers turn on mulesing",
    concepts: ["csr", "differentiation", "stakeholders"],
    body: () => "Several global fashion brands will only buy wool from flocks that are not mulesed, a painful procedure to prevent flystrike. Non-mulesed wool now earns about a 12% premium, but the flock needs more checking, more chemical treatment over summer, and breeding for plainer bodies.",
    choices: () => [
      { label: "Go non-mulesed", sub: "+12% wool price, extra summer labour and treatment costs, reputation up", act: (g) => {
        g.S.flock.mulesFree = true;
        g.S.rep += 6;
      } },
      { label: "Keep mulesing for now", sub: "Cheaper to run, but buyers and the public notice", act: (g) => {
        g.S.px.wool.shock -= 0.04;
        g.S.rep -= 3;
      } }
    ]
  },
  {
    id: "carbon",
    once: true,
    when: (g) => g.S.t > 14,
    w: 1,
    from: "Clean Energy Regulator",
    title: "Soil carbon projects open",
    concepts: ["carbon-markets", "natural-capital", "externality"],
    body: (g) => {
      const avg = g.active().reduce((s, p) => s + p.soil, 0) / g.active().length;
      return `A new method lets farmers earn carbon credits for raising soil carbon. Each June your soil is measured, and gains above your baseline earn credits, worth about $34 a tonne. Losses must be paid back. Registration costs $15,000 and commits the farm for 25 years. Your average soil health is ${avg.toFixed(0)}.`;
    },
    choices: () => [
      { label: "Register a project", sub: "$15,000 now, income for building soil", act: (g) => {
        g.pay("Carbon project registration and baseline survey", "xOther", 15e3);
        const avg = g.active().reduce((s, p) => s + p.soil, 0) / g.active().length;
        g.S.carbon = { base: avg, since: g.S.t };
        g.S.rep += 2;
      } },
      { label: "Not now" }
    ]
  },
  {
    id: "kelly",
    once: true,
    when: (g) => g.S.t > 14 && g.S.t < 44,
    w: 1.3,
    from: "Stock and station agent, Craig",
    title: "Kelly's Block is for sale",
    concepts: ["lease-buy", "economies-of-scale", "leverage"],
    body: (g) => {
      const ha = 380, price = g.S.macro.landIdx * 1.06;
      return `The Kellys are retiring. Their 380 ha of grey clay next door goes to auction, likely around ${$(price)}/ha (${$(price * ha)}). Or they'd lease it to you for three years at ${$(price * ha * 0.045)} a year. More hectares spread your machinery, labour and overheads further.`;
    },
    choices: (g) => {
      const price = g.S.macro.landIdx * 1.06 * 380;
      const chk = g.bankCheck(price, price);
      return [
        { label: "Buy it with a 20-year loan", sub: chk.ok ? `The bank will lend ${$(price)}` : "The bank would decline this loan", act: (g2) => {
          const c = g2.bankCheck(price, price);
          if (!c.ok) return "Diane declined the loan. Your equity or servicing numbers are too thin.";
          g2.S.loans.push({ id: "kellyloan", name: "Kelly's Block loan (20 yr)", bal: price, margin: 2.6, months: 240, kind: "term" });
          g2.post("Loan drawn for Kelly's Block", [["cash", price], ["loans", -price]], "fin:draw");
          g2.post("Purchased Kelly's Block, 380 ha", [["land", price], ["cash", -price]], "inv:assets");
          const p = g2.pad("kelly");
          p.owned = true;
          p.use = "pasture";
          g2.learn("book-market");
          return "Kelly's Block is yours. It's been run as pasture, so it's ready to graze or crop.";
        } },
        { label: "Lease it for three years", sub: `${$(price * 0.045)} a year, no debt`, act: (g2) => {
          const p = g2.pad("kelly");
          p.leased = true;
          p.use = "pasture";
          g2.S.kellyLease = { rent: price * 0.045, until: g2.S.t + 36 };
        } },
        { label: "Let it go" }
      ];
    }
  },
  {
    id: "investor",
    once: true,
    when: (g) => g.S.t > 10,
    w: 0.8,
    from: "Harrow Family Office",
    title: "An equity partner",
    concepts: ["debt-equity", "valuation"],
    body: (g) => `A Sydney family office wants exposure to agriculture. They offer ${$(65e4)} in cash for 20% of the farm company's after-tax profits, paid each September, indefinitely. No repayments and no interest, but a permanent claim on your profits and a seat at the table. Their offer implies your whole company is worth ${$(65e4 / 0.2)}. The market says your equity is worth ${$(g.netWorthMarket())}.`,
    choices: () => [
      { label: "Accept the investment", sub: "+$650,000 cash now", act: (g) => {
        g.S.investor = { share: 0.2, owed: 0, since: g.S.t };
        g.post("Investor capital received from Harrow Family Office", [["cash", 65e4], ["invEq", -65e4]], "fin:equity");
      } },
      { label: "Decline politely" }
    ]
  },
  {
    id: "fixrate",
    cool: 24,
    w: 0.8,
    when: (g) => g.S.t > 3 && !g.S.loans.find((l) => l.id === "mortgage")?.fixed,
    from: "Diane Kowalski, Rural Bank",
    title: "Fix your mortgage?",
    concepts: ["interest-rate-risk", "cash-rate"],
    body: (g) => {
      const l = g.S.loans.find((l2) => l2.id === "mortgage");
      const fix = g.S.macro.cash + 2.55 + 0.35 + (g.S.macro.infl > 3 ? 0.25 : -0.1);
      return l ? `Your mortgage is on a variable ${g.loanRate(l).toFixed(2)}%. I can fix it for three years at ${fix.toFixed(2)}%. Markets ${g.S.macro.infl > 3 ? "expect rates to rise" : "think rates have peaked"}, but nobody really knows.` : "Your mortgage is paid off.";
    },
    choices: (g) => {
      const l = g.S.loans.find((l2) => l2.id === "mortgage");
      const fix = g.S.macro.cash + 2.55 + 0.35 + (g.S.macro.infl > 3 ? 0.25 : -0.1);
      return l ? [
        { label: `Fix at ${fix.toFixed(2)}% for 3 years`, act: (g2) => {
          l.fixed = { rate: fix, until: g2.S.t + 36 };
          l.name = "Rural mortgage (fixed)";
        } },
        { label: "Stay variable" }
      ] : ok;
    }
  },
  {
    id: "contractor",
    cool: 12,
    w: 1.4,
    when: (g, m) => [8, 9].includes(m) && !g.S.own.header && g.S.paddocks.some((p) => p.crop),
    from: "Ray, your harvest contractor",
    title: "Harvest is booked out",
    concepts: ["make-buy", "bottleneck"],
    body: () => "Ray rings: it's a big year and every header in the district is booked. He can guarantee you a spot for a $12,000 priority fee. Otherwise you're in the queue, and if a storm comes through while your crop is waiting, it's your problem.",
    choices: () => [
      { label: "Pay the priority fee", sub: "$12,000", act: (g) => {
        g.pay("Harvest priority booking fee", "xContract", 12e3);
        g.S.mods.contractorShort = 0;
      } },
      { label: "Take your chances in the queue", act: (g) => {
        g.S.mods.contractorShort = g.S.t + 4;
      } }
    ]
  },
  {
    id: "trader",
    cool: 10,
    w: 1.2,
    when: (g) => ["wheat", "barley", "canola", "sorghum"].some((c) => g.S.silo[c].t > 300),
    from: "Pinnacle Commodities",
    title: "A better price, later",
    concepts: ["counterparty-risk", "working-capital"],
    body: (g) => {
      const c = ["wheat", "canola", "barley", "sorghum"].find((c2) => g.S.silo[c2].t > 300);
      return `A young trader from Pinnacle Commodities offers $20/t over the bulk handler's price for up to 800 t of your ${c}, payable in 60 days. Pinnacle is new, privately owned and unrated.`;
    },
    choices: (g) => {
      const c = ["wheat", "canola", "barley", "sorghum"].find((c2) => g.S.silo[c2].t > 300);
      const s = g.S.silo[c];
      const tt = Math.min(800, s.t);
      const pr = g.price(c) + s.prem + 20;
      return [
        { label: `Sell ${Math.round(tt)} t to Pinnacle`, sub: `${$(tt * pr)} due in 60 days`, act: (g2) => {
          const carry = s.v * tt / s.t;
          s.v -= carry;
          s.t -= tt;
          const amt = tt * pr;
          g2.post(`Sold ${Math.round(tt)} t ${c} to Pinnacle on 60-day terms`, [["recv", amt], ["grain", -carry], ["revMkt", -(amt - carry)]]);
          g2.S.sched = g2.S.sched || [];
          g2.S.sched.push({ t: g2.S.t + 2, type: "recv", amt });
          g2.learn("accrual-cash");
        } },
        { label: "Stick with the bulk handler" }
      ];
    }
  },
  {
    id: "influencer",
    cool: 12,
    w: 1.3,
    when: (g) => g.S.own.shop && g.S.staff.manager,
    from: "Mel, your shop manager",
    title: "Your flour has gone viral",
    concepts: ["word-of-mouth", "adstock"],
    fire: (g) => {
      g.S.shop.viral = 0.9;
      g.S.shop.aware = Math.min(100, g.S.shop.aware + 15);
    },
    body: () => "A Sydney food writer posted a video of her sourdough made with your stone-milled flour. Orders are pouring in. The mill can only grind so much a month, so some of this demand will go unmet.",
    choices: () => [
      { label: "Run extra marketing this month", sub: "+$4,000 to ride the wave", act: (g) => {
        g.pay("Extra marketing to ride viral demand", "xMkt", 4e3);
        g.S.shop.aware = Math.min(100, g.S.shop.aware + 12);
      } },
      { label: "Let it run its course" }
    ]
  },
  {
    id: "rival",
    once: true,
    when: (g) => g.S.own.shop && g.S.shop.hist.length > 6,
    from: "Mel, your shop manager",
    title: "A rival shop opens",
    concepts: ["differentiation", "generic-strategies", "market-structure"],
    fire: (g) => {
      g.S.shop.rival = true;
    },
    body: () => "A big operation 20 minutes down the highway has opened its own farm-gate store with cheaper flour in plain bags. Our foot traffic has dropped by about a fifth.",
    choices: () => [
      { label: "Match them: cut your price 15%", sub: "Compete on cost", act: (g) => {
        g.S.shop.price *= 0.85;
        g.learn("elasticity");
      } },
      { label: "Differentiate: heritage grains, better story", sub: "$15,000 for packaging and provenance", act: (g) => {
        g.pay("Heritage range, packaging and provenance story", "xMkt", 15e3);
        g.S.shop.aware = Math.min(100, g.S.shop.aware + 22);
        g.S.shop.rival = false;
        g.S.shop.cap += 600;
        return "The heritage range stands apart. Customers who care about provenance are back, and you added a second millstone.";
      } },
      { label: "Do nothing" }
    ]
  },
  {
    id: "incentive",
    once: true,
    when: (g) => g.S.own.shop && g.S.staff.manager && g.S.shop.hist.length > 3,
    from: "Mel, your shop manager",
    title: "Mel wants performance pay",
    concepts: ["principal-agent", "morale"],
    body: () => "Mel has run the shop for a few months and asks for pay tied to results. She'd be happy with a commission on sales, or a share of the shop's profit. Each will change what she pays attention to.",
    choices: () => [
      { label: "5% commission on sales", sub: "She pushes volume hard", act: (g) => {
        g.S.shop.incentive = "commission";
        g.S.staff.morale += 8;
      } },
      { label: "12% of shop profit", sub: "She watches costs as well as sales", act: (g) => {
        g.S.shop.incentive = "profit";
        g.S.staff.morale += 8;
      } },
      { label: "Keep her on salary", sub: "Cheaper, but she may lose interest", act: (g) => {
        g.S.staff.morale -= 8;
      } }
    ]
  },
  {
    id: "pricewar",
    cool: 30,
    w: 0.7,
    when: (g) => g.S.own.shop && g.S.shop.hist.length > 4,
    from: "Rural Wire",
    title: "Supermarket flour price war",
    concepts: ["market-structure", "elasticity"],
    fire: (g) => {
      g.S.mods.priceWar = g.S.t + 4;
    },
    body: () => "Both major supermarkets have cut home-brand plain flour to 99 cents a kilo. Premium flour is a different product, but some shoppers will drift. Expect softer sales for a few months.",
    choices: () => ok
  },
  {
    id: "recession",
    once: true,
    w: 0.7,
    when: (g) => g.S.t > 16,
    from: "Rural Wire",
    title: "The economy stalls",
    concepts: ["business-cycle", "income-elasticity"],
    fire: (g) => {
      g.S.mods.recession = g.S.t + 8;
    },
    body: () => "Two quarters of shrinking output and rising unemployment. Consumer confidence has slumped, retailers report weak spending, and markets expect the Reserve Bank to cut rates. Luxuries and treats are the first things households drop.",
    choices: () => ok
  },
  {
    id: "oil",
    once: true,
    w: 0.8,
    when: (g) => g.S.t > 6,
    from: "Rural Wire",
    title: "Oil price shock",
    concepts: ["inflation", "real-nominal"],
    fire: (g) => {
      g.S.mods.fuelShock = g.S.t + 6;
      g.S.mods.inflShock = g.S.t + 6;
      g.S.px.urea.shock += 0.08;
    },
    body: () => "OPEC-style production cuts have sent crude oil up 30%. Diesel, freight, chemicals and fertiliser are all getting dearer, and inflation is expected to rise for at least six months.",
    choices: () => ok
  },
  {
    id: "fxslump",
    cool: 20,
    w: 0.8,
    when: (g) => g.S.t > 3,
    from: "Rural Wire",
    title: "The Aussie dollar slides",
    concepts: ["exchange-rate"],
    fire: (g) => {
      g.S.mods.fxShock = { d: -0.012, until: g.S.t + 3 };
    },
    body: () => "Global investors are dumping riskier currencies, and the Australian dollar is falling. Bad news for anyone buying imported machinery or fertiliser. Good news for exporters, because the same US-dollar price for grain and wool is now worth more Australian dollars.",
    choices: () => ok
  },
  {
    id: "writeoff",
    once: true,
    when: (g, m) => m === 4 && g.S.t > 10,
    scheduled: true,
    from: "Your accountant, Sunil",
    title: "Instant asset write-off",
    concepts: ["fiscal-policy", "depreciation", "capex-opex"],
    fire: (g) => {
      g.S.mods.writeOffWindow = g.S.t + 1;
    },
    body: () => "Last night's federal budget lets small businesses deduct the full cost of new assets bought before 30 June, instead of depreciating them over years. Nothing changes in your accounts, which still depreciate, but your tax bill this year falls. If you were going to invest anyway, June is the time.",
    choices: () => ok
  },
  {
    id: "droughtloan",
    once: true,
    when: (g) => g.S.mods.drought > g.S.t,
    from: "Regional Investment Corporation",
    title: "Drought support",
    concepts: ["fiscal-policy", "debt-equity"],
    body: () => "The district is drought-declared. The government offers concessional drought loans: up to $400,000 at a fixed 2.75% for ten years, interest-only for the first two. Your Farm Management Deposits can also be withdrawn early without penalty while the declaration lasts.",
    choices: () => [
      { label: "Take a $400,000 drought loan", sub: "Cheap money to carry you through", act: (g) => {
        g.S.loans.push({ id: "drought", name: "Concessional drought loan (10 yr)", bal: 4e5, margin: 0, fixed: { rate: 2.75, until: 9999 }, months: 120, kind: "term" });
        g.post("Concessional drought loan drawn", [["cash", 4e5], ["loans", -4e5]], "fin:draw");
      } },
      { label: "Manage without it" }
    ]
  },
  {
    id: "coldsnap",
    cool: 11,
    w: 2,
    when: (g, m) => m === 6,
    from: "Bureau of Meteorology",
    title: "Cold snap at lambing",
    concepts: ["expected-value", "casual-permanent"],
    fire: (g) => {
      g.S.mods.coldSnap = g.S.t + 1;
    },
    body: (g) => `A polar outbreak is forecast for early August, right as your ewes start lambing. Newborn lambs die quickly in wind and sleet. ${g.S.own.shelter ? "Your shelterbelts will cut the wind chill." : "Your paddocks have little shelter."}`,
    choices: () => [
      { label: "Hire a casual for August", sub: "$7,200 including casual loading", act: (g) => {
        g.S.staff.casual = Math.max(1, g.S.staff.casual);
        g.S.mods.coldSnapCover = g.S.t + 1;
      } },
      { label: "Ride it out" }
    ]
  },
  {
    id: "wageclaim",
    cool: 11,
    w: 1.2,
    when: (g, m) => m === 6 && g.S.staff.farmhand > 0,
    from: "Tom, your farmhand",
    title: "A pay conversation",
    concepts: ["real-nominal", "morale"],
    body: (g) => `Tom says the award rise doesn't keep up with what everything costs. Inflation is running at ${g.S.macro.infl.toFixed(1)}%. He'd like an extra 4% on top of the award to stay.`,
    choices: () => [
      { label: "Give him the extra 4%", sub: "Morale up, wage costs up", act: (g) => {
        g.S.macro.wageIdx *= 1.04;
        g.S.staff.morale += 14;
      } },
      { label: "Award rate only", sub: "Morale down", act: (g) => {
        g.S.staff.morale -= 10;
      } }
    ]
  },
  {
    id: "fire",
    forced: true,
    from: "Rural Fire Service",
    title: "Fire on the ridge",
    concepts: ["insurance", "self-insurance", "expected-value"],
    fire: (g) => {
      g.S.ins.market = Math.min(1.5, g.S.ins.market + 0.04);
    },
    body: (g) => {
      const P = g.S.ins.pol.property;
      return `A lightning strike has started a fire on the ridge two properties over, and the forecast is hot and windy. You can pay crews to cut firebreaks and stand by with water carts tonight. ${P.on ? `Your property is insured for ${Math.round(P.sum * 100)}% of its value with a $${P.excess.toLocaleString()} excess${g.S.ins.pol.livestock.on ? ", and the flock is insured too" : ", but the flock is not insured"}.` : "Your property is not insured."}`;
    },
    choices: () => {
      const burn = (g, k) => {
        const scale = g.propertyRV() / 9e5, loss = (12e4 + g.rand() * 3e5) * scale * k, f = g.S.flock, n = Math.min(Math.max(0, f.ewes - 200), Math.round(f.ewes * (0.08 + g.rand() * 0.17) * k));
        g.addLoss("property", "fire", "Fire damage", k < 1 ? "The front broke through one of your breaks and burned the hay shed and a run of fences before crews stopped it." : "The fire jumped the road and tore through the hay shed, the stock yards, fences and the old machinery shed.", loss, { cat: 0.08 });
        if (n > 0) {
          f.ewes -= n;
          g.addLoss("livestock", "fire", "Sheep lost in the fire", `${n} ewes were caught by the fire front. Pasture across Stony Rise and Top Hill is burnt black for months.`, n * g.ewePrice() * 0.96, { payLoss: false });
        }
        g.S.mods.burnt = g.S.t + 4;
        for (const p of g.S.paddocks) if (p.crop && p.crop.type === "sorghum") p.crop.damage *= 0.6;
        return "claim";
      };
      return [
        { label: "Cut breaks and stand by", sub: "$9,000 tonight. Cuts the chance of losses a lot, but not to zero.", act: (g) => {
          g.pay("Firebreaks and standby crews", "xOther", 9e3);
          g.S.rep += 2;
          g.learn("risk-register");
          if (g.rand() < 0.08) return burn(g, 0.5);
          return "The front turned at your breaks. You lost a few fence posts and nothing else.";
        } },
        { label: "Rely on the brigade", sub: "Free, but about a 30% chance it reaches you", act: (g) => {
          if (g.rand() < 0.3) return burn(g, 1);
          return "The brigade held the line on the ridge. You were lucky.";
        } }
      ];
    }
  },
  {
    id: "flood",
    forced: true,
    from: "Rural Wire",
    title: "The creek breaks its banks",
    concepts: ["insurance", "exclusions", "natural-capital"],
    fire: (g) => {
      const p = g.pad("creek");
      if (p.crop) p.crop.damage *= 0.72;
      g.addLoss("property", "flood", "Flood damage", "Floodwater wrecked the creek crossings, washed out a kilometre of fencing and soaked the hay.", (15e3 + g.rand() * 25e3) * g.propertyRV() / 9e5, { cat: 0.06 });
    },
    body: (g) => `Days of heavy rain sent the creek over Creek Flat. ${g.pad("creek").crop ? "The crop there sat under water for two days, and a good part of it is gone." : "Nothing was planted there, but fences and crossings are wrecked."} Floodwater also dumped fresh silt that will feed the soil. ${g.S.ins.pol.property.flood ? "You added flood cover to your property policy." : "Standard farm property cover excludes flood unless you add it."}`,
    choices: () => [{ label: "See the damage", act: () => "claim" }]
  },
  {
    id: "bankreview",
    scheduled: true,
    when: (g, m) => m === 9 && g.S.t > 8,
    from: "Diane Kowalski, Rural Bank",
    title: "Annual bank review",
    concepts: ["credit-assessment", "covenants"],
    body: (g) => {
      const c = g.bankCheck(0);
      return `Time for your yearly review. Equity ratio ${(c.eqr * 100).toFixed(0)}% (we need 50%), debt to land value ${(c.lvr * 100).toFixed(0)}% (we cap at 60%), interest cover ${c.ic === null ? "n/a" : c.ic.toFixed(1) + " times"} (we want 1.5). Your overdraft limit is ${$(g.S.odLimit)}.`;
    },
    choices: (g) => {
      const c = g.bankCheck(0);
      return [
        { label: "Ask for a bigger overdraft", sub: c.ok ? "+$150,000 limit, $1,500 fee" : "Unlikely while you miss the bank's tests", act: (g2) => {
          if (!g2.bankCheck(0).ok) return "Diane says no until the numbers improve.";
          g2.pay("Overdraft facility fee", "xInt", 1500);
          g2.S.odLimit += 15e4;
          g2.learn("working-capital");
          return "Approved. Your overdraft limit is now " + $(g2.S.odLimit) + ".";
        } },
        { label: "No changes" }
      ];
    }
  },
  {
    id: "takeover",
    once: true,
    w: 1.5,
    when: (g) => g.S.t > 40,
    from: "Agrimax Holdings",
    title: "A takeover offer",
    concepts: ["valuation", "npv"],
    body: (g) => {
      const offer = g.netWorthMarket() * 1.06 + g.totalDebt();
      return `Agrimax, a listed agribusiness that runs 400,000 ha across three states, wants to buy your farm company outright for ${$(offer)}, including taking over your ${$(g.totalDebt())} of debt. That values your equity about 6% above its market value, before counting what your future profits are worth to you. Accepting ends your tenure here.`;
    },
    choices: (g) => [
      { label: "Sell to Agrimax", sub: "The game ends with a sale", act: (g2) => {
        g2.S.over = true;
        g2.S.ended = "sold";
        g2.S.saleBonus = g2.netWorthMarket() * 0.06;
      } },
      { label: "Not for sale" }
    ]
  }
];

// js/insure.js
var clamp = (x, a, b) => Math.max(a, Math.min(b, x));
var POL_KEYS = ["property", "liability", "machinery", "livestock", "bi"];
var money = (n) => "$" + Math.round(n).toLocaleString("en-AU");
var LOADING = 1.32;
var RAIN_STRIKE = 170;
var RAIN_LIMIT = 100;
function defaultIns() {
  const p = (o) => ({ paid: 0, prepaid: 0, ncb: 0, claims: [], ...o });
  return {
    pol: {
      property: p({ on: true, excess: 1e4, sum: 1, flood: false, ncb: 1 }),
      liability: p({ on: true }),
      workers: p({ on: true }),
      machinery: p({ on: false, excess: 1e4 }),
      livestock: p({ on: false, excess: 5e3 }),
      bi: p({ on: false })
    },
    market: 1,
    queue: [],
    log: [],
    rain: null,
    nextId: 1,
    lastIncident: 0,
    book: { prem: {}, paid: {} }
  };
}
function migrate(S) {
  if (!S.ins) S.ins = defaultIns();
  if (!S.ins.book) S.ins.book = { prem: {}, paid: {} };
  S.stats = S.stats || { harvests: 0, fyT: {}, lambsSold: 0, maxBags: 0, hedgeWins: 0, droughtSurvived: false, droughtForced: false, inDrought: false };
  S.cos = S.cos || { active: { roof: "galv", walls: "white", ute: "white", sign: "classic" }, owned: {} };
  S.ach = S.ach || {};
  S.newAch = S.newAch || [];
  S.visited = S.visited || {};
  if (!S.tut) S.tut = { on: S.t === 0, i: 0, tips: {}, tour: false };
  if (!S.climate.station) S.climate.station = S.climate.rain.slice();
  delete S.propIns;
  S.v = 2;
  return S;
}
var InsuranceMethods = {
  policyMonthsLeft(m = this.moy()) {
    return (5 - m + 12) % 12 + 1;
  },
  propertyRV() {
    return (this.S.fixed.filter((a) => a.kind === "bld").reduce((s, a) => s + a.cost, 0) + 25e4) * this.S.macro.costIdx;
  },
  machValue() {
    return this.S.fixed.filter((a) => a.kind === "mach").reduce((s, a) => s + a.cost, 0) * 0.55 * this.S.macro.costIdx;
  },
  monthlyWages() {
    const S = this.S, st = S.staff, wi = S.macro.wageIdx;
    return 5500 + st.farmhand * STAFF.farmhand.wage * wi + st.agronomist * STAFF.agronomist.wage + st.manager * STAFF.manager.wage * wi + st.casual * CASUAL_WAGE * wi;
  },
  // Each policy's perils as [events per year, loss low, loss high] (uniform), matching perils() below.
  perilTable(k) {
    const S = this.S, sc = this.propertyRV() / 9e5, ci = S.macro.costIdx, ewe = this.ewePrice() * 0.96, e = S.flock.ewes, shop = S.own.shop && S.staff.manager;
    if (k === "property") return [[0.045, 12e4 * sc, 42e4 * sc], [0.15, 12e3 * sc, 55e3 * sc]];
    if (k === "flood") return [[0.1, 15e3 * sc, 4e4 * sc]];
    if (k === "liability") {
      const f = 12 * 15e-4, fs = shop ? 12 * 25e-4 : 0;
      return [[0.06, 22e3, 22e3], [f * 0.88 + fs * 0.9, 2e4, 9e4], [f * 0.12, 4e5, 14e5], [fs * 0.1, 25e4, 8e5]];
    }
    if (k === "machinery") return [[1.5 * 0.1 + 12 * 0.015, 15e3 * ci, 4e4 * ci]].concat(S.own.header ? [[0.15, 2e4 * ci, 5e4 * ci]] : []);
    if (k === "livestock") return [[0.3, 60 * ewe, 180 * ewe], [0.12, 10 * ewe, 40 * ewe], [0.045, 0.08 * e * ewe, 0.25 * e * ewe]];
    if (k === "bi") return S.own.shop ? [[0.045, 2 * Math.max(3e3, this.shopProfitEst()), 2 * Math.max(3e3, this.shopProfitEst()) + 1]] : [];
    return [];
  },
  // Expected yearly loss to you if uninsured.
  eal(k) {
    if (k === "workers") return this.monthlyWages() * 12 * 0.022;
    return this.perilTable(k).reduce((s, [f, a, b]) => s + f * (a + b) / 2, 0);
  },
  // Expected yearly payout by the insurer, after the excess and any average clause.
  insuredLoss(k, excess = 0, sum = 1) {
    const ex = (a, b, e) => e <= a ? (a + b) / 2 - e : e >= b ? 0 : (b - e) ** 2 / (2 * (b - a));
    return this.perilTable(k).reduce((s, [f, a, b]) => s + f * ex(a * sum, b * sum, excess), 0);
  },
  quote(k, o = {}) {
    const S = this.S, P = { ...S.ins.pol[k], ...o };
    const recent = P.claims.filter((t) => S.t - t < 36).length + (o.extraClaim ? 1 : 0);
    const load = 1 + 0.2 * recent, ncb = ["property", "machinery", "livestock"].includes(k) ? 1 - 0.1 * Math.min(3, o.extraClaim ? 0 : P.ncb) : 1;
    if (k === "workers") return this.monthlyWages() * 12 * 0.03 * (S.staff.training ? 0.8 : 1) * (1 + 0.25 * recent);
    let base;
    if (k === "property") base = this.insuredLoss("property", P.excess, P.sum) + (P.flood ? this.insuredLoss("flood", P.excess, P.sum) : 0);
    else base = this.insuredLoss(k, P.excess ?? (k === "liability" ? 1e3 : 0));
    return Math.max(250, base * LOADING * load * ncb * S.ins.market);
  },
  book(kind, k, amt) {
    const b = this.S.ins.book[kind];
    b[k] = (b[k] || 0) + amt;
  },
  totalPremiums() {
    return POL_KEYS.reduce((s, k) => s + (this.S.ins.pol[k].on ? this.S.ins.pol[k].paid : 0), 0) + this.quote("workers");
  },
  // Taking out, cancelling or changing a policy mid-year is charged or refunded pro rata.
  setPolicy(k, on) {
    const S = this.S, P = S.ins.pol[k], n = this.policyMonthsLeft();
    if (POLICIES[k].compulsory) return "Workers compensation is compulsory.";
    if (k === "bi" && on && !S.own.shop) return "You need a farm shop first.";
    if (on && !P.on) {
      const q = this.quote(k), due = q * n / 12;
      if (S.cash - due < -S.odLimit) return "Not enough cash or overdraft headroom.";
      P.on = true;
      P.paid = q;
      P.prepaid += due;
      this.book("prem", k, due);
      this.post(`${POLICIES[k].name} cover taken out, ${n} months paid in advance`, [["prepaid", due], ["cash", -due]], "op:payments");
      this.learnAll(["insurance", "prepayments", "premium-pricing"]);
    } else if (!on && P.on) {
      const refund = P.prepaid * 0.9, fee = P.prepaid - refund;
      this.book("prem", k, -refund);
      if (P.prepaid > 0.5) this.post(`${POLICIES[k].name} cover cancelled: refund less 10% fee`, [["cash", refund], ["xIns", fee], ["prepaid", -P.prepaid]], "op:payments");
      P.on = false;
      P.prepaid = 0;
      P.paid = 0;
      this.learnAll(["self-insurance", "risk-aversion"]);
    }
    return null;
  },
  setPolicyOpt(k, field, value) {
    const S = this.S, P = S.ins.pol[k];
    if (!P.on) {
      P[field] = value;
      return null;
    }
    const n = this.policyMonthsLeft(), q2 = this.quote(k, { [field]: value }), diff = (q2 - P.paid) * n / 12;
    if (diff > 0.5) this.post(`${POLICIES[k].name}: cover changed, extra premium`, [["prepaid", diff], ["cash", -diff]], "op:payments");
    else if (diff < -0.5) {
      const r = Math.min(P.prepaid, -diff);
      this.post(`${POLICIES[k].name}: cover changed, premium refunded`, [["cash", r], ["prepaid", -r]], "op:payments");
      P.prepaid -= r;
    }
    if (diff > 0.5) {
      P.prepaid += diff;
      this.book("prem", k, diff);
    } else if (diff < -0.5) this.book("prem", k, -Math.min(P.prepaid, -diff));
    P[field] = value;
    P.paid = q2;
    if (field === "excess") this.learn("excess");
    if (field === "sum" && value < 1) this.learn("underinsurance");
    if (field === "flood") this.learn("exclusions");
    return null;
  },
  insRenew(R) {
    const S = this.S;
    let total = 0;
    for (const k of POL_KEYS) {
      const P = S.ins.pol[k];
      if (!P.on) continue;
      if (k === "bi" && !S.own.shop) {
        P.on = false;
        continue;
      }
      if (["property", "machinery", "livestock"].includes(k)) P.ncb = P.claims.some((t) => S.t - t <= 12) ? 0 : Math.min(3, P.ncb + 1);
      const q = this.quote(k);
      P.paid = q;
      P.prepaid += q;
      total += q;
      this.book("prem", k, q);
    }
    if (total > 0.5) {
      this.post("Insurance renewed for the year, paid in advance", [["prepaid", total], ["cash", -total]], "op:payments");
      R.items.push({ text: `Insurance renewed for the year${S.ins.market > 1.08 ? " in a hard market" : ""}, paid upfront`, amt: -total });
    }
    this.learnAll(["prepayments", "premium-pricing"]);
    if (S.ins.market > 1.1) this.learnAll(["underwriting-cycle", "reinsurance"]);
  },
  insMonthly(m, R) {
    const S = this.S, n = this.policyMonthsLeft(m);
    let amort = 0;
    for (const k of POL_KEYS) {
      const P = S.ins.pol[k];
      if (P.prepaid > 0.5) {
        const a = P.prepaid / n;
        P.prepaid -= a;
        amort += a;
      }
    }
    if (amort > 0.5) this.post("Insurance expense for the month, from prepaid premiums", [["xIns", amort], ["prepaid", -amort]]);
    const wc = this.quote("workers") / 12;
    this.pay("Workers compensation premium", "xIns", wc);
    this.book("prem", "workers", wc);
    const before = S.ins.market;
    S.ins.market = 1 + (S.ins.market - 1) * 0.96;
    if (before >= 1.15 && S.ins.market < 1.15) this.news("Rural insurance premiums are easing as the market softens again.");
  },
  // ---------- Perils and claims ----------
  addLoss(policy, peril, title, desc, amount, o = {}) {
    const S = this.S, P = S.ins.pol[policy];
    let covered = !!(P && P.on), excluded = false, reason = "";
    if (!covered) reason = `You don't hold ${POLICIES[policy].name.toLowerCase()} cover.`;
    if (covered && policy === "property" && peril === "flood" && !P.flood) {
      covered = false;
      excluded = true;
      reason = "Your farm property policy excludes flood, and you did not add the flood extension.";
    }
    if (policy === "livestock" && peril === "disease") {
      covered = false;
      excluded = true;
      reason = "Livestock policies exclude disease and flystrike, so this was never insurable.";
    }
    const avg = policy === "property" ? P.sum : 1, excess = P.excess ?? (policy === "liability" ? 1e3 : 0);
    const payout = covered ? Math.max(0, amount * avg - excess) : 0;
    const c = { id: S.ins.nextId++, t: S.t, policy, peril, title, desc, amount, covered, excluded, reason, avg, excess, payout, payLoss: o.payLoss !== false, acct: o.acct || "xLoss" };
    S.ins.queue.push(c);
    if (o.cat) {
      const before = S.ins.market;
      S.ins.market = Math.min(1.5, S.ins.market + o.cat);
      if (before < 1.15 && S.ins.market >= 1.15) this.news("Insurers are lifting rural premiums after a run of fires, floods and storms, and as global reinsurance costs climb.");
    }
    this.learn("risk-register");
    return c;
  },
  claimImpact(c) {
    return c.covered ? (this.quote(c.policy, { extraClaim: true }) - this.quote(c.policy)) * 3 : 0;
  },
  settleClaim(id, lodge) {
    const S = this.S, i = S.ins.queue.findIndex((c2) => c2.id === id);
    if (i < 0) return;
    const c = S.ins.queue.splice(i, 1)[0];
    if (c.payLoss && c.amount > 0.5) this.pay(`${c.title}: costs`, c.acct, c.amount);
    const claimed = lodge && c.covered && c.payout > 0.5;
    if (claimed) {
      this.earn(`Insurance claim paid: ${c.title.toLowerCase()}`, "revIns", c.payout, "op:ins");
      const P = S.ins.pol[c.policy];
      P.claims.push(S.t);
      P.ncb = 0;
      S.ins.lastIncident = S.t;
      this.book("paid", c.policy, c.payout);
      this.learnAll(["excess", "ncb"]);
      if (c.avg < 1) this.learn("underinsurance");
    } else if (c.covered && c.payout > 0) this.learnAll(["ncb", "self-insurance"]);
    if (!c.covered) this.learn(c.excluded ? "exclusions" : "self-insurance");
    if (c.covered && c.payout <= 0) this.learn("excess");
    this.learnAll(["insurance", "risk-aversion"]);
    S.ins.log.unshift({ t: S.t, title: c.title, amount: c.amount, payout: claimed ? c.payout : 0, lodged: claimed, covered: c.covered });
    if (S.ins.log.length > 30) S.ins.log.length = 30;
  },
  shopProfitEst() {
    const h = this.S.shop.hist.slice(-3);
    return h.length ? h.reduce((s, x) => s + (x.pr || 0), 0) / h.length : 0;
  },
  perils(m, R, rain) {
    const S = this.S, f = S.flock, t = S.t, ci = S.macro.costIdx, drought = S.mods.drought > t, scale = this.propertyRV() / 9e5;
    if ([11, 0, 1].includes(m) && this.chance(drought ? 0.08 : 0.05)) S.ev.pending.push("fire");
    if (rain > RAIN_MEAN[m] * 2.1 && !(S.ev.cooldown.flood > t) && this.chance(S.climate.enso === "lanina" ? 0.75 : 0.4)) {
      S.ev.pending.push("flood");
      S.ev.cooldown.flood = t + 12;
    }
    if ([9, 10, 11, 0, 1].includes(m) && this.chance(0.03)) {
      this.addLoss("property", "storm", "Storm damage", "A violent storm cell peeled sheets off the machinery shed roof and flattened a run of boundary fence.", (12e3 + this.rand() * 43e3) * scale, { cat: 0.03 });
      R.weather.storm = true;
      this.news("A severe storm tore across the valley, lifting roofs and dropping trees on fences.");
      if (S.own.shop && S.staff.manager && this.chance(0.3)) {
        S.mods.shopClosed = t + 2;
        this.addLoss("bi", "storm", "Shop closed for repairs", "The storm also damaged the farm shop. It will be shut for about two months, and the lost profit is the loss here.", 2 * Math.max(3e3, this.shopProfitEst()), { payLoss: false });
      }
    }
    if (f.ewes > 400 && this.chance(0.025)) {
      const n = Math.min(f.ewes - 300, 60 + Math.floor(this.rand() * 120));
      f.ewes -= n;
      this.addLoss("livestock", "theft", "Stock theft", `${n} ewes vanished from a back paddock overnight. Police think a truck and dogs were used.`, n * this.ewePrice() * 0.96, { payLoss: false });
    }
    if ([10, 11, 0, 1].includes(m) && f.ewes > 100 && this.chance(0.03)) {
      const n = 10 + Math.floor(this.rand() * 30);
      f.ewes -= n;
      this.addLoss("livestock", "lightning", "Lightning strike", `A dry lightning strike killed ${n} ewes sheltering under a lone tree.`, n * this.ewePrice() * 0.96, { payLoss: false });
    }
    const header = R.jobs.harvest.length > 0 && S.own.header, sowing = R.jobs.sow.length > 0;
    if (this.chance(header ? 0.1 : sowing ? 0.1 : 0.015)) {
      const what = header ? ["Header breakdown", "The header threw a rotor bearing mid-paddock. Parts are coming from Melbourne."] : sowing ? ["Tractor breakdown", "The tractor's gearbox failed halfway through sowing. The dealer's mechanic has it in pieces."] : ["Tractor breakdown", "The tractor blew a hydraulic pump and cracked a manifold. It is off to the dealer."];
      this.addLoss("machinery", "breakdown", what[0], what[1], (header ? 2e4 + this.rand() * 3e4 : 15e3 + this.rand() * 25e3) * ci, { acct: "xRepairs" });
    }
    const shopOpen = S.own.shop && S.staff.manager;
    if (this.chance(shopOpen ? 4e-3 : 15e-4)) {
      const inShop = shopOpen && this.chance(0.62), serious = this.chance(inShop ? 0.1 : 0.12);
      const amt = serious ? inShop ? 25e4 + this.rand() * 55e4 : 4e5 + this.rand() * 1e6 : 2e4 + this.rand() * 7e4;
      const desc = serious ? inShop ? "A customer fell down the shop steps and suffered a serious spinal injury. Her lawyers are claiming lost earnings for life." : "A contract shearer was badly hurt when a rotten woolshed floorboard gave way. He may never work again, and his lawyers are suing the farm." : inShop ? "A customer slipped on spilt flour in the shop and broke her wrist. Her lawyer has written to you." : "A delivery driver fell from the loading ramp at the woolshed and is suing for his injuries.";
      this.addLoss("liability", "visitor", serious ? "A serious injury claim" : inShop ? "A customer was hurt" : "A visitor was hurt", desc, amt);
    }
    if ([10, 11, 0, 1, 2].includes(m) && rain > RAIN_MEAN[m] * 1.3 && f.ewes > 100 && this.chance(f.mulesFree ? 0.3 : 0.16)) {
      const n = 15 + Math.floor(this.rand() * 40), treat = f.ewes * 0.8;
      f.ewes -= n;
      this.pay("Flystrike treatment for the flock", "xStock", treat);
      this.addLoss("livestock", "disease", "Flystrike outbreak", `Warm, wet weather brought on flystrike. ${n} ewes died before treatment took hold, and treating the flock cost ${money(treat)}.`, n * this.ewePrice() * 0.96, { payLoss: false });
    }
  },
  // ---------- Rainfall index cover ----------
  rainWindow(m = this.moy()) {
    return [2, 3, 4].includes(m);
  },
  rainQuote(tick) {
    const S = this.S, f = S.climate.forecast || { el: 0.25, la: 0.25 };
    let a = S.t * 7919 + tick | 0;
    const r = () => {
      a = a + 1831565813 | 0;
      let x = Math.imul(a ^ a >>> 15, 1 | a);
      x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x;
      return ((x ^ x >>> 14) >>> 0) / 4294967296;
    };
    const g = () => Math.sqrt(-2 * Math.log(Math.max(1e-9, r()))) * Math.cos(2 * Math.PI * r());
    let sum = 0;
    const N = 700;
    for (let i = 0; i < N; i++) {
      const u = r(), ef = u < f.el ? 0.62 : u < f.el + f.la ? 1.38 : 1;
      let season = 0;
      for (const mm of [5, 6, 7, 8, 9]) season += RAIN_MEAN[mm] * ef * Math.exp(0.62 * g() - 0.19) * Math.exp(0.16 * g() - 0.0128);
      sum += tick * clamp(RAIN_STRIKE - season, 0, RAIN_LIMIT);
    }
    const eal = sum / N;
    return { eal, premium: eal * 1.22 * S.ins.market, max: tick * RAIN_LIMIT, strike: RAIN_STRIKE };
  },
  buyRain(tick) {
    const S = this.S;
    if (!this.rainWindow() || S.ins.rain) return "Rainfall cover is sold from March to May.";
    const q = this.rainQuote(tick);
    if (S.cash - q.premium < -S.odLimit) return "Not enough cash or overdraft headroom.";
    this.pay("Rainfall index cover, June to October", "xIns", q.premium);
    this.book("prem", "rain", q.premium);
    S.ins.rain = { tick, strike: RAIN_STRIKE, limit: RAIN_LIMIT, premium: q.premium, bought: S.t };
    this.learnAll(["parametric", "premium-pricing", "basis-risk"]);
    return null;
  },
  rainSettle(m, R) {
    const S = this.S;
    if (m !== 9 || !S.ins.rain) return;
    const st = S.climate.station.slice(-5).reduce((a, b) => a + b, 0), farm = S.climate.rain.slice(-5).reduce((a, b) => a + b, 0);
    const c = S.ins.rain, short = clamp(c.strike - st, 0, c.limit), pay = short * c.tick;
    if (pay > 0) {
      this.book("paid", "rain", pay);
      this.earn(`Rainfall index cover: ${Math.round(short)} mm short at the station`, "revIns", pay, "op:ins");
      R.items.push({ text: `Rainfall cover paid out: the station recorded ${Math.round(st)} mm against a ${c.strike} mm trigger`, amt: pay });
    } else R.items.push({ text: `Rainfall cover expired: the station recorded ${Math.round(st)} mm, above the ${c.strike} mm trigger, so nothing is paid` });
    if (Math.abs(st - farm) > 0.12 * Math.max(1, farm)) {
      R.items.push({ text: `Your farm had ${Math.round(farm)} mm over the same months. That gap is basis risk.` });
      this.learn("basis-risk");
    }
    this.learn("parametric");
    S.ins.rain = null;
  },
  // ---------- Achievements and cosmetics ----------
  achProgress(id) {
    const S = this.S, n = Object.keys(S.concepts).length, fy = Math.max(0, ...Object.values(S.stats.fyT));
    const bestNp = Math.max(0, ...S.ledger.years.map((y) => y.is.np));
    return {
      "first-harvest": [S.stats.harvests, 1],
      "big-harvest": [Math.round(fy), 3e3],
      "concepts-15": [n, 15],
      "concepts-35": [n, 35],
      "concepts-60": [n, 60],
      "profit-300": [Math.round(bestNp), 3e5],
      "nw-5m": [Math.round(this.netWorthMarket()), 5e6],
      "lambs-1000": [S.stats.lambsSold, 1e3],
      "equity-80": [Math.round(this.equityRatio() * 100), 80],
      "rep-70": [Math.round(S.rep), 70],
      "shop-3000": [S.stats.maxBags, 3e3],
      "hedge-win": [S.stats.hedgeWins, 1],
      "drought": [S.stats.droughtSurvived ? 1 : 0, 1],
      "safe-year": [Math.min(12, S.t - S.ins.lastIncident), 12]
    }[id];
  },
  checkAch(R) {
    const S = this.S;
    for (const id in ACHIEVEMENTS) {
      if (S.ach[id] !== void 0) continue;
      const [a, b] = this.achProgress(id);
      if (a >= b) {
        S.ach[id] = S.t;
        S.newAch.push(id);
        if (R) R.items.push({ text: `Achievement: ${ACHIEVEMENTS[id][0]}. A new upgrade is ready in Homestead.` });
      }
    }
  },
  takeNewAch() {
    const a = this.S.newAch;
    this.S.newAch = [];
    return a;
  },
  buyCos(id, opt) {
    const S = this.S, c = COSMETICS.find((x) => x.id === id);
    if (!c) return "Unknown upgrade.";
    if (S.ach[c.ach] === void 0) return "That upgrade is still locked.";
    const cost = c.cost * S.macro.costIdx;
    if (c.options) {
      if (S.cos.active[id] === opt) return null;
      if (S.cash - cost < -S.odLimit) return "Not enough cash or overdraft headroom.";
      if (cost > 0) this.pay(`${c.name}: ${c.options.find((o) => o[0] === opt)[1].toLowerCase()}`, "xYard", cost);
      S.cos.active[id] = opt;
    } else {
      if (S.cos.active[id]) {
        S.cos.active[id] = false;
        return null;
      }
      if (!S.cos.owned[id]) {
        if (S.cash - cost < -S.odLimit) return "Not enough cash or overdraft headroom.";
        if (cost > 0) this.pay(`Homestead upgrade: ${c.name.toLowerCase()}`, "xYard", cost);
        S.cos.owned[id] = true;
      }
      S.cos.active[id] = true;
    }
    this.learn("discretionary");
    return null;
  }
};

// js/sim.js
var ACCT = {
  cash: ["A", "Cash at bank"],
  fmd: ["A", "Farm Management Deposits"],
  grain: ["A", "Grain inventory"],
  livestock: ["A", "Livestock (biological assets)"],
  growing: ["A", "Growing crops, at cost"],
  prepaid: ["A", "Prepaid insurance"],
  mach: ["A", "Machinery and plant, at cost"],
  accMach: ["A", "Less accumulated depreciation"],
  bld: ["A", "Buildings and improvements, at cost"],
  accBld: ["A", "Less accumulated depreciation"],
  land: ["A", "Land, at cost"],
  recv: ["A", "Trade receivables"],
  loans: ["L", "Bank loans"],
  taxPay: ["L", "Income tax payable"],
  capital: ["E", "Share capital"],
  retained: ["E", "Retained earnings"],
  invEq: ["E", "Investor capital"],
  revCrop: ["R", "Crop production at fair value"],
  revMkt: ["R", "Grain marketing gain (loss)"],
  revWool: ["R", "Wool sales"],
  revStock: ["R", "Livestock natural increase and value change"],
  revShop: ["R", "Farm shop sales"],
  revGrow: ["R", "Growing crops carried forward, less reversal"],
  revIns: ["R", "Insurance recoveries"],
  revInt: ["R", "Interest received"],
  revOther: ["R", "Other income"],
  xSeed: ["X", "Seed, chemicals and fuel"],
  xFert: ["X", "Fertiliser"],
  xContract: ["X", "Contract harvesting"],
  xWages: ["X", "Wages and salaries"],
  xIns: ["X", "Insurance premiums"],
  xStock: ["X", "Shearing and animal health"],
  xFeed: ["X", "Supplementary feed"],
  xFreight: ["X", "Grain storage and handling"],
  xShop: ["X", "Shop cost of goods sold"],
  xMkt: ["X", "Marketing"],
  xDep: ["X", "Depreciation"],
  xInt: ["X", "Interest expense"],
  xOver: ["X", "Rates, power and admin"],
  xRepairs: ["X", "Repairs and maintenance"],
  xLease: ["X", "Lease rent"],
  xOther: ["X", "Other costs and losses"],
  xWrite: ["X", "Inventory write-downs"],
  xLoss: ["X", "Losses from fire, storm and accidents"],
  xYard: ["X", "Homestead and yard upgrades"],
  xTax: ["X", "Income tax expense"]
};
var CF_LABELS = {
  "op:receipts": "Receipts from customers",
  "op:ins": "Insurance recoveries received",
  "op:payments": "Payments to suppliers and staff",
  "op:interest": "Interest paid",
  "op:intrec": "Interest received",
  "op:tax": "Income tax paid",
  "op:stock": "Livestock sales and purchases",
  "inv:assets": "Purchase of property, plant and equipment",
  "inv:fmd": "Farm Management Deposits (net)",
  "fin:draw": "Loan drawdowns",
  "fin:repay": "Loan principal repaid",
  "fin:equity": "Investor capital received",
  "fin:dist": "Distributions to investor"
};
var clamp2 = (x, a, b) => Math.max(a, Math.min(b, x));
var annuity = (pv, ratePct, n) => {
  const r = ratePct / 1200;
  if (n <= 0) return pv;
  if (r === 0) return pv / n;
  return pv * r / (1 - Math.pow(1 + r, -n));
};
var GAME_MONTHS = 60;
var PX_BASE = { wheat: 240, barley: 205, canola: 480, sorghum: 212, wool: 6.1, lamb: 102, urea: 505 };
var PX_SIG = { wheat: 0.045, barley: 0.05, canola: 0.05, sorghum: 0.05, wool: 0.045, lamb: 0.05, urea: 0.06 };
var HARVEST_MONTH = { wheat: 10, barley: 9, canola: 9, sorghum: 2 };
function newState(seed, farmName) {
  const S = {
    v: 2,
    seed,
    rng: seed | 0,
    t: 0,
    farmName: farmName || "Kurrajong Downs",
    over: false,
    ended: null,
    cash: 0,
    odLimit: 65e4,
    loans: [],
    fmd: 0,
    fmdLog: [],
    tax: { payable: 0, lossCF: 0, dueT: null, lastTaxable: 0 },
    macro: { cash: 3.6, infl: 3.1, gap: 0.2, conf: 101, fx: 0.66, landIdx: 3600, costIdx: 1, wageIdx: 1, lastMove: 0 },
    px: {},
    climate: { enso: "neutral", forecast: null, rain: [40, 40, 48, 50, 52, 55, 50], station: [42, 37, 50, 47, 55, 52, 49], dam: 0.62 },
    paddocks: PADDOCKS.map((p) => ({
      id: p.id,
      owned: !p.neighbour,
      leased: false,
      use: "pasture",
      crop: null,
      order: null,
      soil: 55,
      moisture: 20,
      last: [],
      estab: 0,
      sinceHarvest: 99
    })),
    flock: { ewes: 1600, lambs: 0, lambAge: 0, target: 1600, mulesFree: false, cond: 1 },
    silo: { cap: 600, wheat: { t: 0, v: 0, prem: 0 }, barley: { t: 0, v: 0, prem: 0 }, canola: { t: 0, v: 0, prem: 0 }, sorghum: { t: 0, v: 0, prem: 0 } },
    forwards: [],
    fwdId: 1,
    staff: { farmhand: 1, agronomist: 0, manager: 0, casual: 0, morale: 70, training: false, injuredUntil: -1, vacancyUntil: -1, lastReview: 0 },
    shop: { price: 6.5, mkt: 1500, aware: 12, hist: [], incentive: "salary", rival: false, viral: 0, cap: 4200, lost: 0 },
    own: { header: false, silos: false, solar: false, shop: false, precision: false, shelter: false },
    fixed: [],
    rep: 55,
    ins: defaultIns(),
    ach: {},
    newAch: [],
    visited: {},
    tut: { on: true, i: 0, tips: {}, tour: false },
    stats: { harvests: 0, fyT: {}, lambsSold: 0, maxBags: 0, hedgeWins: 0, droughtSurvived: false, droughtForced: false, inDrought: false },
    cos: { active: { roof: "galv", walls: "white", ute: "white", sign: "classic" }, owned: {} },
    harvestPolicy: { wheat: "store", barley: "store", canola: "store", sorghum: "store" },
    ledger: { bal: {}, cf: {}, journal: [], prev: null, years: [] },
    ev: { pending: [], seen: {}, flags: {}, cooldown: {} },
    concepts: {},
    newConcepts: [],
    hist: [],
    news: [],
    mods: {},
    investor: null,
    carbon: null,
    insRate: 0.027,
    fixedRate: null,
    kellyLease: null,
    notes: []
  };
  for (const k in PX_BASE) S.px[k] = { base: PX_BASE[k], shock: 0 };
  const P = (id) => S.paddocks.find((p) => p.id === id);
  P("redgum").use = "crop";
  P("redgum").crop = { type: "sorghum", n: 60, ins: "none", sownT: -5, stage: 0.6, rain: 200, moist0: 50, sowF: 1, damage: 1, rotF: 1, insY: 0, insPrice: 0, costs: 0 };
  P("redgum").last = ["wheat"];
  P("windmill").use = "fallow";
  P("windmill").last = ["wheat", "canola"];
  P("windmill").moisture = 45;
  P("windmill").sinceHarvest = 3;
  P("back").use = "fallow";
  P("back").last = ["barley", "wheat"];
  P("back").moisture = 40;
  P("back").sinceHarvest = 4;
  P("creek").use = "fallow";
  P("creek").last = ["wheat"];
  P("creek").moisture = 55;
  P("creek").soil = 62;
  P("creek").sinceHarvest = 4;
  P("tophill").soil = 58;
  P("stony").soil = 50;
  P("kelly").soil = 48;
  return S;
}
var Game = class _Game {
  constructor(S) {
    this.S = migrate(S);
    this.report = null;
  }
  static create(seed, name) {
    const g = new _Game(newState(seed, name));
    g.openingBooks();
    g.setEnso();
    g.S.newConcepts = [];
    return g;
  }
  // ---------- RNG ----------
  rand() {
    let a = this.S.rng = this.S.rng + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  gauss() {
    const u = Math.max(1e-9, this.rand()), v = this.rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  chance(p) {
    return this.rand() < p;
  }
  pick(a) {
    return a[Math.floor(this.rand() * a.length)];
  }
  // ---------- Calendar ----------
  get t() {
    return this.S.t;
  }
  moy(t = this.S.t) {
    return ((2 + t) % 12 + 12) % 12;
  }
  year(t = this.S.t) {
    return 2027 + Math.floor((2 + t) / 12);
  }
  label(t = this.S.t) {
    return `${MONTHS[this.moy(t)]} ${this.year(t)}`;
  }
  longLabel(t = this.S.t) {
    return `${MONTHS_LONG[this.moy(t)]} ${this.year(t)}`;
  }
  fyLabel(t = this.S.t) {
    const m = this.moy(t), y = this.year(t);
    return "FY" + String((m >= 6 ? y + 1 : y) % 100).padStart(2, "0");
  }
  get monthsLeft() {
    return this.gameMonths - this.S.t;
  }
  get gameMonths() {
    return GAME_MONTHS;
  }
  // ---------- Concepts ----------
  learn(id) {
    if (!CONCEPTS[id]) {
      console.warn("unknown concept", id);
      return;
    }
    if (!this.S.concepts[id]) {
      this.S.concepts[id] = this.S.t;
      this.S.newConcepts.push(id);
    }
  }
  learnAll(ids) {
    (ids || []).forEach((i) => this.learn(i));
  }
  takeNewConcepts() {
    const n = this.S.newConcepts;
    this.S.newConcepts = [];
    return n;
  }
  // ---------- Ledger ----------
  bal(a) {
    return this.S.ledger.bal[a] || 0;
  }
  post(desc, lines, cf) {
    let sum = 0;
    const L = this.S.ledger;
    for (const [a, amt] of lines) {
      if (!ACCT[a]) throw new Error("acct " + a);
      sum += amt;
    }
    if (Math.abs(sum) > 0.01) throw new Error("unbalanced: " + desc + " " + sum);
    for (const [a, amt] of lines) {
      L.bal[a] = (L.bal[a] || 0) + amt;
      if (a === "cash") {
        this.S.cash = L.bal.cash;
        if (cf) L.cf[cf] = (L.cf[cf] || 0) + amt;
      }
    }
    L.journal.push({ t: this.S.t, d: desc, l: lines.map(([a, v]) => [a, Math.round(v * 100) / 100]) });
    if (L.journal.length > 400) L.journal.splice(0, L.journal.length - 400);
  }
  // Convenience: pay an expense in cash, or receive revenue in cash.
  pay(desc, x, amt, cf = "op:payments") {
    if (amt > 0.5) this.post(desc, [[x, amt], ["cash", -amt]], cf);
  }
  earn(desc, r, amt, cf = "op:receipts") {
    if (amt > 0.5) this.post(desc, [["cash", amt], [r, -amt]], cf);
  }
  openingBooks() {
    const S = this.S;
    S.fixed = [
      { id: "plant", name: "Tractor, seeder, sprayer and ute", kind: "mach", cost: 82e4, acc: 44e4, life: 12 },
      { id: "sheds", name: "Homestead, sheds, woolshed and small silos", kind: "bld", cost: 65e4, acc: 31e4, life: 40 }
    ];
    const ownedHa = this.ownedHa();
    const landCost = ownedHa * 1450;
    const lv = this.flockValue();
    S.loans.push({ id: "mortgage", name: "Rural mortgage (variable)", bal: 165e4, margin: 2.55, months: 180, kind: "mortgage" });
    let pre = 0;
    for (const k of ["property", "liability"]) {
      const P = S.ins.pol[k], q = this.quote(k);
      P.paid = q;
      P.prepaid = q * 4 / 12;
      pre += P.prepaid;
    }
    const lines = [["cash", 24e4], ["prepaid", pre], ["mach", 82e4], ["accMach", -44e4], ["bld", 65e4], ["accBld", -31e4], ["land", landCost], ["livestock", lv], ["loans", -165e4]];
    const equity = lines.reduce((s, [, v]) => s + v, 0);
    lines.push(["capital", -1e6], ["retained", -(equity - 1e6)]);
    this.post("Opening balances brought forward", lines);
    S.ledger.cf = {};
    S.ledger.journal = [{ t: 0, d: "Opening balances brought forward", l: lines }];
    this.snapshot();
  }
  // ---------- Prices ----------
  usd(k) {
    const p = this.S.px[k];
    return p.base * (1 + p.shock);
  }
  basis(c, m = this.moy()) {
    const winterHarvest = [9, 10, 11, 0].includes(m) && c !== "sorghum";
    const summerHarvest = [2, 3, 4].includes(m) && c === "sorghum";
    return (winterHarvest || summerHarvest ? 13 : 0) + (this.S.mods.portStrike > this.S.t ? 26 : 0);
  }
  price(c, m) {
    let p = this.usd(c) / this.S.macro.fx - 32 - this.basis(c, m);
    if (c === "barley" && this.S.mods.barleyTariff > this.S.t) p *= 0.8;
    return Math.max(60, p);
  }
  woolPrice() {
    return this.usd("wool") / this.S.macro.fx * (this.S.flock.mulesFree ? 1.12 : 1);
  }
  lambPrice() {
    return this.usd("lamb") / this.S.macro.fx * (1 + (this.S.mods.lambDemand || 0));
  }
  ewePrice() {
    return this.lambPrice() * 1.06;
  }
  nPrice() {
    return this.usd("urea") / this.S.macro.fx / 460 + 0.1;
  }
  ageFactor() {
    const a = this.S.flock.lambAge;
    return clamp2(0.35 + a * 0.11, 0.35, 1);
  }
  flockValue() {
    const f = this.S.flock;
    return (f.ewes * this.ewePrice() + f.lambs * this.lambPrice() * this.ageFactor()) * 0.96;
  }
  dse() {
    const f = this.S.flock;
    return f.ewes * 1.5 + f.lambs * (f.lambAge < 3 ? 0.4 : 0.8);
  }
  // ---------- Paddocks ----------
  pad(id) {
    return this.S.paddocks.find((p) => p.id === id);
  }
  meta(id) {
    return PADDOCKS.find((p) => p.id === id);
  }
  active() {
    return this.S.paddocks.filter((p) => p.owned || p.leased);
  }
  ownedHa() {
    return this.S.paddocks.filter((p) => p.owned).reduce((s, p) => s + this.meta(p.id).ha, 0);
  }
  farmedHa() {
    return this.active().reduce((s, p) => s + this.meta(p.id).ha, 0);
  }
  canSow(c, m = this.moy()) {
    return CROPS[c].sow.includes(m);
  }
  sowF(c, m = this.moy()) {
    const i = CROPS[c].sow.indexOf(m);
    return [1, 0.96, 0.88][i] ?? 0.85;
  }
  rotF(p, c) {
    const last = p.last[0], prev = p.last[1], cr = CROPS[c];
    if (p.use === "pasture" || last === "pasture") return 1.1;
    if (!last) return 1;
    if (c === "canola" && last === "canola") return 0.8;
    if (cr.cereal && last === "canola") return 1.12;
    if (cr.cereal && CROPS[last]?.cereal) return CROPS[prev]?.cereal ? 0.85 : 0.92;
    return 1;
  }
  nFactor(soil, n, W) {
    return 1 - 0.55 * Math.exp(-0.028 * (soil * 0.4 + n * Math.min(1, W)));
  }
  waterFactor(W) {
    return Math.min(1.12, (1 - Math.exp(-1.8 * W)) / (1 - Math.exp(-1.8)));
  }
  ensoW() {
    const f = this.S.climate.forecast;
    if (!f) return 1;
    return 1 - 0.3 * f.el + 0.25 * f.la;
  }
  expYield(p, c, n, W = 1, m = this.moy()) {
    const cr = CROPS[c], meta = this.meta(p.id);
    const sf = meta.fert * (0.85 + p.soil / 100 * 0.3);
    return cr.yPot * this.waterFactor(W) * this.nFactor(p.soil, n, W) * sf * this.rotF(p, c) * (this.canSow(c, m) ? this.sowF(c, m) : 1) * (this.S.staff.agronomist ? 1.04 : 1) * (this.S.own.precision ? 1.02 : 1);
  }
  cropCost(c) {
    return CROPS[c].cost * this.S.macro.costIdx * (this.S.own.precision ? 0.94 : 1);
  }
  harvestCostHa() {
    return this.S.own.header ? 35 * this.S.macro.costIdx : 85 * this.S.macro.costIdx;
  }
  // Gross margin per hectare at a given nitrogen rate, using the expected price at harvest.
  gm(p, c, n, W = this.ensoW()) {
    const y = this.expYield(p, c, n, W);
    const pr = this.price(c, HARVEST_MONTH[c]);
    return y * pr - this.cropCost(c) - n * this.nPrice() * (this.S.own.precision ? 0.94 : 1) - this.harvestCostHa();
  }
  optimalN(p, c) {
    let best = 0, bv = -1e9;
    for (let n = 0; n <= 160; n += 5) {
      const v = this.gm(p, c, n);
      if (v > bv) {
        bv = v;
        best = n;
      }
    }
    return best;
  }
  breakEvenYield(c, n) {
    const pr = this.price(c, HARVEST_MONTH[c]);
    return (this.cropCost(c) + n * this.nPrice() + this.harvestCostHa()) / pr;
  }
  insPremium(p, c, n, kind) {
    const ha = this.meta(p.id).ha, ey = this.expYield(p, c, n, 1), pr = this.price(c, HARVEST_MONTH[c]);
    if (kind === "mpci") return 0.7 * ey * ha * pr * this.S.insRate;
    if (kind === "hail") return ey * ha * pr * 0.016;
    return 0;
  }
  // ---------- Read-outs for the interface ----------
  estYieldNow(p) {
    const c = p.crop, cr = CROPS[c.type], meta = this.meta(p.id);
    let remain = 0;
    const left = Math.max(0, Math.round((1 - c.stage) * cr.grow));
    for (let i = 1; i <= left; i++) remain += RAIN_MEAN[(this.moy() + i - 1) % 12] * this.ensoW();
    const W = (c.rain + c.moist0 + remain) / cr.water;
    return { y: cr.yPot * this.waterFactor(W) * this.nFactor(p.soil, c.n, W) * meta.fert * (0.85 + p.soil / 100 * 0.3) * c.rotF * c.sowF * c.damage * (this.S.staff.agronomist ? 1.04 : 1) * (this.S.own.precision ? 1.02 : 1), W, left };
  }
  /**
   * What pasture and stubble can carry this month, in DSE: the season, the last three months of rain, the soil,
   * and country burnt by a fire. The month step and the stock tab both read it here, so they cannot disagree.
   * `ahead` is 1 before the month's own rain has fallen (the stock tab, which sees the three months before) and
   * 0 once it is in the record (the month step).
   */
  pastureCap(m = this.moy(), ahead = 0) {
    const S = this.S, growth = [0.55, 0.55, 0.75, 0.8, 0.7, 0.55, 0.55, 0.7, 1.25, 1.4, 1.15, 0.7][m];
    const r3 = S.climate.rain.slice(-3).reduce((a, b) => a + b, 0), m3 = [0, 1, 2].reduce((s, i) => s + RAIN_MEAN[(m - ahead - i + 12) % 12], 0);
    const rf = Math.pow(clamp2(r3 / m3, 0.25, 1.4), 0.8);
    let cap = 0;
    for (const p of this.active()) {
      const ha = this.meta(p.id).ha;
      if (p.use === "pasture") cap += ha * 7 * growth * rf * (0.7 + p.soil / 100 * 0.6) * (p.estab > 0 ? 0.3 : 1);
      else if (!p.crop && p.sinceHarvest < 5) cap += ha * 1.8 * rf;
    }
    if (S.mods.burnt > S.t) cap *= 0.45;
    return cap;
  }
  /**
   * How many lambs have to be left for April to hold the flock at its target: ewe lambs (48% of them) fill the gap
   * between the target and the ewes left after February's cull. A read-out for the stock tab; it changes nothing.
   */
  replacementsNeeded() {
    const f = this.S.flock, m = this.moy(), cullAhead = m >= 4 || m <= 1;
    const ewes = f.ewes * (cullAhead ? 1 - this.cullRate : 1);
    return Math.max(0, Math.ceil((f.target - ewes) / 0.48));
  }
  get cullRate() {
    return 0.18;
  }
  pastureNow() {
    return { cap: this.pastureCap(this.moy(), 1), demand: this.dse(), burnt: this.S.mods.burnt > this.S.t };
  }
  labourNow() {
    const S = this.S, m = this.moy(), st = S.staff;
    const sowHa = S.paddocks.filter((p) => p.order).reduce((s, p) => s + this.meta(p.id).ha, 0);
    const inGround = S.paddocks.filter((p) => p.crop).reduce((s, p) => s + this.meta(p.id).ha, 0);
    const toHarvest = S.paddocks.filter((p) => p.crop && p.crop.stage + 1 / CROPS[p.crop.type].grow >= 0.999).reduce((s, p) => s + this.meta(p.id).ha, 0);
    const need = 0.4 + S.flock.ewes / 1e3 * 0.22 + sowHa / 750 + inGround / 4e3 + toHarvest * (S.own.header ? 1 / 700 : 1 / 2600) + (m === 7 ? S.flock.ewes / 1e3 * 0.45 : 0) + (m === 8 ? 0.25 : 0) + (S.flock.mulesFree && [10, 11, 0, 1].includes(m) ? 0.18 : 0);
    const fh = st.injuredUntil >= S.t ? Math.max(0, st.farmhand - 1) : st.farmhand;
    return { need, supply: 1 + fh * (0.75 + st.morale / 100 * 0.4) + st.casual * 0.9 };
  }
  expectedTonnes(c) {
    return this.S.paddocks.filter((p) => p.crop && p.crop.type === c).reduce((s, p) => s + this.estYieldNow(p).y * this.meta(p.id).ha, 0) + this.S.paddocks.filter((p) => p.order && p.order.crop === c).reduce((s, p) => s + this.expYield(p, c, p.order.n, this.ensoW()) * this.meta(p.id).ha, 0);
  }
  // ---------- Player actions ----------
  orderSow(id, c, n, ins) {
    const p = this.pad(id);
    if (!p || p.crop || !(p.owned || p.leased)) return "This paddock is not available.";
    if (!this.canSow(c)) return `${CROPS[c].name} can't be sown in ${MONTHS_LONG[this.moy()]}.`;
    p.order = { kind: "sow", crop: c, n, ins };
    this.learnAll(["diminishing-returns", "opportunity-cost", "gross-margin"]);
    if (this.meta(id).fert < 0.85) this.learn("comparative-advantage");
    if (ins !== "none") this.learn("insurance");
    if (ins === "mpci") this.learn("moral-hazard");
    return null;
  }
  /** What this month's sowing and pasture orders will cost when the month runs. A read-out: it changes nothing. */
  plannedSpend() {
    const S = this.S;
    let nLeft = S.mods.nPrepaid || 0, sum = 0;
    for (const p of S.paddocks) {
      const o = p.order;
      if (!o) continue;
      const ha = this.meta(p.id).ha;
      if (o.kind === "sow") {
        const kgN = o.n * ha * (S.own.precision ? 0.94 : 1), pre = Math.min(nLeft, kgN);
        nLeft -= pre;
        sum += this.cropCost(o.crop) * ha + (kgN - pre) * this.nPrice() + this.insPremium(p, o.crop, o.n, o.ins);
      } else if (o.kind === "pasture") sum += 165 * ha * S.macro.costIdx;
    }
    return sum;
  }
  /** Cash and unused overdraft: what can be spent before the bank steps in. */
  headroom() {
    return this.S.cash + this.S.odLimit;
  }
  orderPasture(id) {
    const p = this.pad(id);
    if (p.crop) return "Harvest the crop first.";
    p.order = { kind: "pasture" };
    this.learn("comparative-advantage");
    return null;
  }
  orderFallow(id) {
    const p = this.pad(id);
    if (p.crop) return "Harvest the crop first.";
    p.order = { kind: "fallow" };
    return null;
  }
  cancelOrder(id) {
    this.pad(id).order = null;
  }
  sellGrain(c, tonnes) {
    const s = this.S.silo[c];
    tonnes = Math.min(tonnes, s.t);
    if (tonnes <= 0) return 0;
    const pr = this.price(c) + s.prem, proceeds = tonnes * pr, carry = s.v * tonnes / s.t;
    s.v -= carry;
    s.t -= tonnes;
    if (s.t < 0.01) {
      s.t = 0;
      s.v = 0;
      s.prem = 0;
    }
    this.post(`Sold ${Math.round(tonnes)} t ${c} from storage at $${pr.toFixed(0)}/t`, [["cash", proceeds], ["grain", -carry], ["revMkt", -(proceeds - carry)]], "op:receipts");
    this.learnAll(["price-taker", "seasonality"]);
    return proceeds;
  }
  forwardPrice(c) {
    const due = this.nextHarvestT(c);
    const months = Math.max(1, due - this.S.t);
    return this.price(c, HARVEST_MONTH[c]) * (1 + 3e-3 * months) - 6;
  }
  nextHarvestT(c) {
    const hm = HARVEST_MONTH[c];
    let t = this.S.t + 1;
    while (this.moy(t) !== hm) t++;
    return t;
  }
  addForward(c, tonnes) {
    const due = this.nextHarvestT(c), price = this.forwardPrice(c);
    this.S.forwards.push({ id: this.S.fwdId++, crop: c, t: tonnes, price, due, made: this.S.t });
    this.learnAll(["hedging", "contracts"]);
    this.news(`You forward-sold ${tonnes} t of ${c} at $${price.toFixed(0)}/t for ${this.label(due)} delivery.`);
  }
  buyEwes(n) {
    const pr = this.ewePrice() * 1.04, cost = n * pr;
    this.S.flock.ewes += n;
    this.post(`Bought ${n} ewes at $${pr.toFixed(0)}`, [["livestock", cost], ["cash", -cost]], "op:stock");
    this.learnAll(["biological-assets"]);
  }
  sellEwes(n) {
    const f = this.S.flock;
    n = Math.min(n, f.ewes);
    const pr = this.ewePrice() * 0.96, amt = n * pr;
    f.ewes -= n;
    this.post(`Sold ${n} ewes at $${pr.toFixed(0)}`, [["cash", amt], ["livestock", -amt]], "op:stock");
    this.learn("biological-assets");
  }
  lambSalePrice() {
    const lc = this.S.mods.lambContract;
    return lc && lc.until > this.S.t ? lc.price : this.lambPrice() * 0.96;
  }
  sellLambs(n) {
    const f = this.S.flock;
    n = Math.min(n, f.lambs);
    if (n <= 0) return;
    const pr = this.lambSalePrice() * this.ageFactor(), amt = n * pr;
    f.lambs -= n;
    this.S.stats.lambsSold += n;
    this.post(`Sold ${n} lambs at $${pr.toFixed(0)}`, [["cash", amt], ["livestock", -amt]], "op:stock");
    this.learnAll(["biological-assets", "accrual-cash"]);
  }
  loanRate(l) {
    if (l.fixed && l.fixed.until > this.S.t) return l.fixed.rate;
    return this.S.macro.cash + l.margin;
  }
  totalDebt() {
    return this.S.loans.reduce((s, l) => s + l.bal, 0);
  }
  bankCheck(extraDebt, extraAssets = 0) {
    const nwm = this.netWorthMarket(), am = this.assetsMarket() + extraAssets;
    const eqr = nwm / (am + extraDebt);
    const lvr = (this.totalDebt() + extraDebt) / this.landMarket();
    const ic = this.interestCover();
    const okE = eqr >= 0.5, okL = lvr <= 0.6, okI = ic === null || ic >= 1.5;
    return { eqr, lvr, ic, ok: okE && okL && okI, okE, okL, okI };
  }
  borrow(amount, years, name = "Term loan") {
    const chk = this.bankCheck(amount);
    this.learnAll(["credit-assessment", "amortisation", "tvm"]);
    if (!chk.ok) return chk;
    this.S.loans.push({ id: "L" + this.S.t + "_" + Math.floor(this.rand() * 1e4), name: `${name} (${years} yr)`, bal: amount, margin: 2.9, months: years * 12, kind: "term" });
    this.post(`Drew down ${name.toLowerCase()}`, [["cash", amount], ["loans", -amount]], "fin:draw");
    this.learn("leverage");
    return chk;
  }
  repay(id, amount) {
    const l = this.S.loans.find((x) => x.id === id);
    if (!l) return;
    amount = Math.min(amount, l.bal, Math.max(0, this.S.cash + this.S.odLimit));
    if (amount <= 0) return;
    l.bal -= amount;
    this.post(`Extra repayment on ${l.name}`, [["loans", amount], ["cash", -amount]], "fin:repay");
    if (l.bal < 1) this.S.loans = this.S.loans.filter((x) => x !== l);
    this.learn("amortisation");
  }
  fmdDeposit(x) {
    x = Math.min(x, Math.max(0, this.S.cash));
    if (x < 1e3) return;
    this.S.fmd += x;
    this.S.fmdLog.push({ t: this.S.t, amt: x });
    this.S.tax.fmdIn = (this.S.tax.fmdIn || 0) + x;
    this.post("Deposited to Farm Management Deposit", [["fmd", x], ["cash", -x]], "inv:fmd");
    this.learnAll(["fmd", "self-insurance"]);
  }
  fmdAvailable() {
    const drought = this.S.mods.drought > this.S.t;
    return drought ? this.S.fmd : this.S.fmdLog.filter((d) => this.S.t - d.t >= 12).reduce((s, d) => s + d.amt, 0);
  }
  fmdWithdraw(x) {
    x = Math.min(x, this.fmdAvailable(), this.S.fmd);
    if (x < 1) return;
    let rem = x;
    for (const d of this.S.fmdLog) {
      const take = Math.min(d.amt, rem);
      d.amt -= take;
      rem -= take;
      if (rem <= 0) break;
    }
    this.S.fmdLog = this.S.fmdLog.filter((d) => d.amt > 0.5);
    this.S.fmd -= x;
    this.S.tax.fmdOut = (this.S.tax.fmdOut || 0) + x;
    this.post("Withdrew Farm Management Deposit", [["cash", x], ["fmd", -x]], "inv:fmd");
    this.learn("fmd");
  }
  hire(role) {
    if (role === "farmhand") this.S.staff.farmhand++;
    else this.S.staff[role] = 1;
    this.pay(`Recruitment costs, ${STAFF[role].name.toLowerCase()}`, "xWages", 1500);
    this.learnAll(["fixed-variable", "labour-capacity"]);
  }
  fire(role) {
    const s = this.S.staff;
    if (role === "farmhand") {
      if (s.farmhand > 0) {
        s.farmhand--;
        s.morale -= 10;
        this.S.rep -= 1.5;
        this.pay("Redundancy payment", "xWages", 11e3);
      }
    } else s[role] = 0;
    this.learn("turnover");
  }
  setCasual(n) {
    this.S.staff.casual = clamp2(n, 0, 4);
    this.learn("casual-permanent");
  }
  payBonus(amt) {
    this.pay("Staff bonus", "xWages", amt);
    this.S.staff.morale = clamp2(this.S.staff.morale + amt / 400, 0, 100);
    this.learn("morale");
  }
  safetyTraining() {
    if (this.S.staff.training) return;
    this.S.staff.training = true;
    this.pay("Safety training and fatigue management plan", "xOther", 6500);
    this.learn("whs");
    this.S.rep += 1;
  }
  setShop(price, mkt) {
    this.S.shop.price = clamp2(price, 2.5, 14);
    this.S.shop.mkt = clamp2(mkt, 0, 12e3);
    this.learnAll(["four-ps", "elasticity", "market-structure"]);
  }
  croppedHa() {
    return this.active().filter((p) => p.use !== "pasture").reduce((s, p) => s + this.meta(p.id).ha, 0);
  }
  // Estimated yearly cash benefit for an investment, based on the farm as it stands.
  investBenefit(id) {
    const ha = this.croppedHa(), idx = this.S.macro.costIdx;
    if (id === "header") return (50 * idx + 6) * ha - 9e3;
    if (id === "silos") return 3e3 * 14 - 3e3 * 1.5 * 4;
    if (id === "solar") return 1650 * 12 * idx;
    if (id === "precision") return ha * (0.06 * (400 * idx + 70 * this.nPrice()) + 0.02 * 1050);
    if (id === "shelter") return 6e3 + this.S.flock.ewes * 0.9 * this.lambPrice() * 0.05 * 0.2;
    if (id === "shop") return 3e4;
    return 0;
  }
  investCost(id) {
    const i = INVEST.find((x) => x.id === id);
    return i.cost * (0.85 + 0.15 * this.S.macro.costIdx);
  }
  invest(id, financing) {
    const inv = INVEST.find((x) => x.id === id);
    if (this.S.own[id]) return "Already built.";
    const cost = this.investCost(id);
    if (financing === "loan") {
      const chk = this.borrow(cost, id === "silos" || id === "shelter" ? 10 : 7, inv.name);
      if (!chk.ok) return "The bank declined the loan.";
    } else if (this.S.cash - cost < -this.S.odLimit) return "Not enough cash or overdraft headroom.";
    this.S.own[id] = true;
    if (this.S.mods.writeOffWindow >= this.S.t) {
      this.S.mods.writeOff = { amt: (this.S.mods.writeOff?.amt || 0) + cost };
      this.learn("fiscal-policy");
    }
    const kind = ["header", "precision"].includes(id) ? "mach" : "bld";
    this.S.fixed.push({ id, name: inv.name, kind, cost, acc: 0, life: inv.life });
    this.post(`Purchased ${inv.name.toLowerCase()}`, [[kind, cost], ["cash", -cost]], "inv:assets");
    if (id === "silos") this.S.silo.cap += 3e3;
    if (id === "shelter") this.S.rep += 4;
    this.learnAll(inv.concepts.concat(["capex-opex", "depreciation"]));
    return null;
  }
  // ---------- Statements ----------
  sumType(t) {
    let s = 0;
    for (const a in ACCT) if (ACCT[a][0] === t) s += this.bal(a);
    return s;
  }
  profitYTD() {
    return -(this.sumType("R") + this.sumType("X"));
  }
  bookAssets() {
    return this.sumType("A") - Math.min(0, this.bal("cash"));
  }
  bookEquity() {
    return -this.sumType("E") + this.profitYTD();
  }
  landMarket() {
    return this.ownedHa() * this.S.macro.landIdx;
  }
  assetsMarket() {
    return this.bookAssets() - this.bal("land") + this.landMarket();
  }
  netWorthMarket() {
    return this.assetsMarket() - this.totalDebt() - this.bal("taxPay") - Math.max(0, -this.S.cash);
  }
  equityRatio() {
    const am = this.assetsMarket();
    return this.netWorthMarket() / am;
  }
  ownerNetWorth() {
    const nw = this.netWorthMarket();
    return this.S.investor ? nw * (1 - this.S.investor.share) : nw;
  }
  interestCover() {
    const h = this.S.hist.slice(-12);
    if (h.length < 12) return null;
    const ebit = h.reduce((s, x) => s + x.ebit, 0), int = h.reduce((s, x) => s + x.int, 0);
    return int > 0 ? ebit / int : 99;
  }
  incomeStatement(src) {
    const b = src || this.S.ledger.bal, R = [], X = [];
    for (const a in ACCT) {
      const v = b[a] || 0;
      if (ACCT[a][0] === "R" && Math.abs(v) > 0.5) R.push([ACCT[a][1], -v]);
      if (ACCT[a][0] === "X" && a !== "xTax" && Math.abs(v) > 0.5) X.push([ACCT[a][1], v]);
    }
    const rev = R.reduce((s, x) => s + x[1], 0), exp = X.reduce((s, x) => s + x[1], 0), tax = b.xTax || 0;
    return { R, X, rev, exp, pbt: rev - exp, tax, np: rev - exp - tax };
  }
  balanceSheet() {
    const b = (a) => this.bal(a), cash = b("cash");
    const ca = [["Cash at bank", Math.max(0, cash)], ["Farm Management Deposits", b("fmd")], ["Grain inventory", b("grain")], ["Growing crops, at cost", b("growing")], ["Prepaid insurance", b("prepaid")], ["Trade receivables", b("recv")]].filter((x) => x[1] > 0.5);
    const nca = [["Livestock (biological assets)", b("livestock")], ["Machinery and plant (net)", b("mach") + b("accMach")], ["Buildings and improvements (net)", b("bld") + b("accBld")], ["Land, at cost", b("land")]];
    const cl = [["Bank overdraft", Math.max(0, -cash)], ["Income tax payable", -b("taxPay")]].filter((x) => x[1] > 0.5);
    const ncl = [["Bank loans", -b("loans")]];
    const eq = [["Share capital", -b("capital")], ["Investor capital", -b("invEq")], ["Retained earnings", -b("retained")], ["Profit this year to date", this.profitYTD()]].filter((x) => Math.abs(x[1]) > 0.5);
    const sum = (a) => a.reduce((s, x) => s + x[1], 0);
    return { ca, nca, cl, ncl, eq, ta: sum(ca) + sum(nca), tl: sum(cl) + sum(ncl), te: sum(eq) };
  }
  cashFlow(cf = this.S.ledger.cf) {
    const g = { op: [], inv: [], fin: [] };
    for (const k in cf) {
      const [sec] = k.split(":");
      if (Math.abs(cf[k]) > 0.5) g[sec].push([CF_LABELS[k] || k, cf[k]]);
    }
    const s = (a) => a.reduce((x, y) => x + y[1], 0);
    return { ...g, opT: s(g.op), invT: s(g.inv), finT: s(g.fin) };
  }
  // ---------- News ----------
  news(text, tag = "") {
    this.S.news.unshift({ t: this.S.t, text, tag });
    if (this.S.news.length > 60) this.S.news.length = 60;
    if (this.report && !this.report.closed) this.report.news.push(text);
  }
  // ---------- The month ----------
  advance() {
    const S = this.S, m = this.moy(), t = S.t;
    const R = this.report = { t, m, items: [], news: [], jobs: { sow: [], harvest: [], pasture: [] }, weather: {}, cash0: S.cash, nw0: this.netWorthMarket(), profit0: this.profitYTD(), events: [], learned: [] };
    const item = (text, amt) => R.items.push({ text, amt });
    R.pre = { cash: 0, profit: 0 };
    for (const e of S.ledger.journal) {
      if (e.t !== t || e.d.startsWith("Opening balances")) continue;
      for (const [a, v] of e.l) {
        if (a === "cash") R.pre.cash += v;
        else if (ACCT[a][0] === "R" || ACCT[a][0] === "X") R.pre.profit -= v;
      }
    }
    if (m === 6) this.insRenew(R);
    if (m === 2 && t > 0) this.setEnso();
    for (const s of (S.sched || []).filter((x) => x.t <= t)) SCHED[s.type]?.(this, s);
    S.sched = (S.sched || []).filter((x) => x.t > t);
    if (S.kellyLease && t >= S.kellyLease.until && !this.pad("kelly").crop) {
      const kp = this.pad("kelly");
      kp.leased = false;
      S.kellyLease = null;
      this.news("Your lease on Kelly's Block has ended.");
    }
    if (m === 4) this.updateForecast();
    const enso = S.climate.enso;
    const rain = this.monthRain(m, enso);
    S.climate.rain.push(rain);
    if (S.climate.rain.length > 24) S.climate.rain.shift();
    S.climate.station.push(Math.round(rain * Math.exp(0.16 * this.gauss() - 0.0128)));
    if (S.climate.station.length > 24) S.climate.station.shift();
    this.rainSettle(m, R);
    R.weather.rain = rain;
    R.weather.mean = RAIN_MEAN[m];
    const r6 = S.climate.rain.slice(-6), mean6 = Array.from({ length: r6.length }, (_, i) => RAIN_MEAN[(m - r6.length + 1 + i + 12) % 12]);
    const dryness = r6.reduce((a, b) => a + b, 0) / mean6.reduce((a, b) => a + b, 0);
    R.weather.dryness = dryness;
    if (dryness < 0.55 && t > 4) {
      if (!(S.mods.drought > t)) this.news("The district is officially drought-declared after months of below-average rain.");
      S.mods.drought = t + 3;
      S.stats.inDrought = true;
    } else if (S.stats.inDrought && !(S.mods.drought > t)) {
      if (!S.stats.droughtForced) S.stats.droughtSurvived = true;
      S.stats.inDrought = false;
      S.stats.droughtForced = false;
      this.news("The drought declaration has been lifted.");
    }
    const evap = [0, 1, 11].includes(m) ? 0.09 : [5, 6, 7].includes(m) ? 0.02 : 0.05;
    S.climate.dam = clamp2(S.climate.dam + rain / RAIN_MEAN[m] * 0.05 - evap, 0.03, 1);
    R.weather.frost = false;
    R.weather.hail = null;
    R.weather.storm = rain > RAIN_MEAN[m] * 1.8;
    this.macroStep(m);
    this.pricesStep();
    const st = S.staff;
    const sowHa = S.paddocks.filter((p) => p.order).reduce((s, p) => s + this.meta(p.id).ha, 0);
    const inGround = S.paddocks.filter((p) => p.crop).reduce((s, p) => s + this.meta(p.id).ha, 0);
    const toHarvest = S.paddocks.filter((p) => p.crop && p.crop.stage >= 0.999).reduce((s, p) => s + this.meta(p.id).ha, 0);
    let need = 0.4 + S.flock.ewes / 1e3 * 0.22 + sowHa / 750 + inGround / 4e3 + toHarvest * (S.own.header ? 1 / 700 : 1 / 2600) + (m === 7 ? S.flock.ewes / 1e3 * 0.45 : 0) + (m === 8 ? 0.25 : 0) + (S.flock.mulesFree && [10, 11, 0, 1].includes(m) ? 0.18 : 0);
    const fh = st.injuredUntil > t ? Math.max(0, st.farmhand - 1) : st.farmhand;
    let supply = 1 + fh * (0.75 + st.morale / 100 * 0.4) + st.casual * 0.9;
    R.labour = { need, supply };
    const strain = need / supply;
    if (strain > 1.02) this.learnAll(["labour-capacity", "bottleneck"]);
    let labourBudget = Math.max(0, supply - (need - sowHa / 750));
    for (const p of S.paddocks.filter((q) => q.order)) {
      const o = p.order, meta = this.meta(p.id), ha = meta.ha;
      if (o.kind === "sow") {
        const needP = ha / 750;
        if (labourBudget < needP * 0.6 && strain > 1.05) {
          item(`Not enough hands to sow ${meta.name}. It carries over to next month.`);
          this.learn("labour-capacity");
          if (!this.canSow(o.crop, (m + 1) % 12)) {
            item(`The ${CROPS[o.crop].name.toLowerCase()} sowing window has closed for ${meta.name}.`);
            p.order = null;
          }
          continue;
        }
        labourBudget -= needP;
        const kgN = o.n * ha * (S.own.precision ? 0.94 : 1), pre = Math.min(S.mods.nPrepaid || 0, kgN);
        S.mods.nPrepaid = (S.mods.nPrepaid || 0) - pre;
        const seed = this.cropCost(o.crop) * ha, fert = (kgN - pre) * this.nPrice();
        this.pay(`Sowing ${meta.name}: seed, chemicals, fuel`, "xSeed", seed);
        this.pay(`Sowing ${meta.name}: ${o.n} kg/ha nitrogen`, "xFert", fert);
        const prem = this.insPremium(p, o.crop, o.n, o.ins);
        if (prem > 0) {
          this.pay(`${o.ins === "mpci" ? "Multi-peril" : "Hail"} crop insurance, ${meta.name}`, "xIns", prem);
          this.book("prem", o.ins, prem);
        }
        const ey = this.expYield(p, o.crop, o.n, 1);
        p.crop = { type: o.crop, n: o.n, ins: o.ins, sownT: t, stage: 0, rain: 0, moist0: p.moisture, sowF: this.sowF(o.crop), damage: 1, insPrice: this.price(o.crop, HARVEST_MONTH[o.crop]), insY: ey, rotF: this.rotF(p, o.crop), costs: seed + fert + prem };
        p.moisture = 0;
        p.use = "crop";
        p.order = null;
        p.estab = 0;
        R.jobs.sow.push(p.id);
        item(`Sowed ${meta.name} to ${CROPS[o.crop].name.toLowerCase()}`, -(seed + fert + prem));
      } else if (o.kind === "pasture") {
        const cost = 165 * ha * S.macro.costIdx;
        this.pay(`Pasture establishment, ${meta.name}`, "xSeed", cost);
        p.use = "pasture";
        p.estab = 3;
        p.order = null;
        R.jobs.pasture.push(p.id);
        item(`Sowed ${meta.name} down to pasture`, -cost);
      } else if (o.kind === "fallow") {
        if (p.use === "pasture") p.last.unshift("pasture");
        p.use = "fallow";
        p.order = null;
        item(`${meta.name} is now fallow, storing moisture`);
      }
    }
    const frostP = [7, 8].includes(m) ? enso === "elnino" ? 0.32 : 0.18 : 0;
    const frostHit = this.chance(frostP);
    const hailP = [9, 10].includes(m) ? 0.1 : 0;
    const hailHit = this.chance(hailP);
    const standing = S.paddocks.filter((p) => p.crop);
    if (hailHit && standing.length) {
      const p = this.pick(standing);
      const loss = 0.2 + this.rand() * 0.35;
      p.crop.damage *= 1 - loss;
      p.crop.hail = (p.crop.hail || 0) + loss;
      R.weather.hail = p.id;
      this.news(`Hail tore through ${this.meta(p.id).name}, stripping an estimated ${Math.round(loss * 100)}% of the crop.`);
      this.learn("insurance");
    }
    for (const p of standing) {
      const c = p.crop, cr = CROPS[c.type];
      if (c.stage >= 0.999 || c.sownT === this.S.t) continue;
      c.stage = Math.min(1, c.stage + 1 / cr.grow);
      c.rain += rain * ([11, 0, 1].includes(m) ? 0.75 : 1);
      if (frostHit && cr.frost > 0 && c.stage > 0.5 && c.stage < 0.9) {
        const loss = (0.06 + this.rand() * 0.22) * cr.frost * (this.meta(p.id).frostProne ? 1.6 : 0.6) * (S.staff.agronomist ? 0.7 : 1);
        c.damage *= 1 - loss;
        R.weather.frost = true;
        c.frostLoss = (c.frostLoss || 0) + loss;
      }
    }
    if (R.weather.frost) {
      this.news("A hard frost settled across the valley on flowering crops. Low-lying paddocks took the worst of it.");
      this.learn("sunk-cost");
    }
    if (frostHit && !R.weather.frost && [7, 8].includes(m)) R.weather.frost = true;
    const ready = S.paddocks.filter((p) => p.crop && p.crop.stage >= 0.999 && p.crop.sownT < t);
    if (ready.length) {
      let late = false;
      if (!S.own.header) {
        late = this.chance(0.16 + (rain > RAIN_MEAN[m] * 1.3 ? 0.14 : 0) + (S.mods.contractorShort > t ? 0.35 : 0));
        if (late && !ready.some((p) => p.crop.delayed)) {
          item("The harvest contractor is running late. Your crops wait another month in the paddock.");
          this.learnAll(["make-buy", "bottleneck"]);
          ready.forEach((p) => {
            p.crop.delayed = true;
            p.crop.damage *= 0.96;
          });
        } else late = false;
      } else if (strain > 1.25 && this.chance(0.3)) {
        late = true;
        item("Not enough hands to run the header. Some harvest slips a month.");
        ready.forEach((p) => {
          p.crop.delayed = true;
          p.crop.damage *= 0.97;
        });
      }
      if (!late) for (const p of ready) this.harvest(p, rain, m, R, item);
    }
    for (const p of this.active()) {
      if (!p.crop) p.sinceHarvest++;
      if (p.use === "fallow" || !p.crop && p.use !== "pasture") {
        p.moisture = clamp2(p.moisture * 0.97 + rain * 0.22, 0, 110);
        p.soil -= p.sinceHarvest > 6 ? 0.15 : 0.05;
      }
      if (p.use === "pasture") {
        p.soil += 0.33;
        if (p.estab > 0) p.estab--;
      }
      if (S.own.shelter) p.soil += 0.08;
      p.soil = clamp2(p.soil, 10, 95);
    }
    this.livestockStep(m, R, item, rain, dryness, strain);
    if (S.own.shop && S.staff.manager && S.mods.shopClosed > t) item("The farm shop is closed for storm repairs.");
    else if (S.own.shop && S.staff.manager) this.shopStep(m, R, item);
    else if (S.own.shop && !S.staff.manager && m === 2) item("The farm shop sits closed without a manager.");
    this.perils(m, R, rain);
    R.wages = 5500 + st.farmhand * STAFF.farmhand.wage * S.macro.wageIdx + st.agronomist * STAFF.agronomist.wage + st.manager * STAFF.manager.wage * S.macro.wageIdx + st.casual * CASUAL_WAGE * S.macro.wageIdx;
    this.pay("Wages and salaries (incl. super)", "xWages", R.wages);
    if (st.casual) item(`${st.casual} casual${st.casual > 1 ? "s" : ""} worked this month`, -st.casual * CASUAL_WAGE * S.macro.wageIdx);
    st.morale = clamp2(st.morale + (70 - st.morale) * 0.1 - 12 * Math.max(0, strain - 1) + (S.rep - 55) * 0.02, 0, 100);
    if (st.farmhand > 0 && st.injuredUntil < t) {
      const pInj = (8e-3 + 0.2 * Math.max(0, strain - 1.05)) * (st.training ? 0.45 : 1);
      if (this.chance(pInj)) {
        st.injuredUntil = t + 2;
        S.ev.pending.push("injury");
        this.learn("whs");
      }
    }
    if (st.farmhand > 0 && st.morale < 38 && this.chance(0.14)) {
      st.farmhand--;
      st.morale = 55;
      this.news("Your farmhand has quit, worn down by the workload. Recruiting a replacement will take time.");
      this.pay("Recruitment advertising", "xWages", 3e3);
      this.learnAll(["turnover", "morale"]);
      S.rep -= 1;
    }
    st.casual = 0;
    this.pay("Council rates, admin and accounting", "xOver", 2400 * S.macro.costIdx);
    this.pay("Electricity", "xOver", S.own.solar ? 250 : 1900 * S.macro.costIdx);
    this.pay("General repairs and maintenance", "xRepairs", 2800 * S.macro.costIdx);
    this.insMonthly(m, R);
    if (S.kellyLease) this.pay("Lease rent, Kelly's Block", "xLease", S.kellyLease.rent / 12);
    if (S.carbon && m === 5) this.carbonStep(item);
    let stored = 0;
    for (const c of GRAINS) stored += S.silo[c].t;
    if (stored > 0) this.pay(`Storage, aeration and insurance on ${Math.round(stored)} t`, "xFreight", stored * 1.5);
    for (const c of GRAINS) {
      const s = S.silo[c];
      if (s.t > 0) {
        const nrv = s.t * (this.price(c) + s.prem);
        if (nrv < s.v - 1) {
          const w = s.v - nrv;
          s.v = nrv;
          this.post(`Write-down of ${c} inventory to net realisable value`, [["xWrite", w], ["grain", -w]]);
          this.learn("lcnrv");
          item(`Stored ${c} written down to market value`, -w);
        }
      }
    }
    this.financeStep(m, R, item);
    for (const f of S.forwards.slice()) {
      if (t > f.due + 1) {
        const s = S.silo[f.crop];
        const fromSilo = Math.min(s.t, f.t);
        if (fromSilo > 0) {
          const carry = s.v * fromSilo / s.t;
          s.v -= carry;
          s.t -= fromSilo;
          const pr = f.price * fromSilo;
          this.post(`Delivered ${Math.round(fromSilo)} t ${f.crop} from storage on forward contract`, [["cash", pr], ["grain", -carry], ["revMkt", -(pr - carry)]], "op:receipts");
          f.t -= fromSilo;
        }
        if (f.t > 0.5) {
          const spot = this.price(f.crop) + 8;
          const cost = f.t * (Math.max(0, spot - f.price) + 10);
          this.pay(`Washout of ${Math.round(f.t)} t undelivered ${f.crop} contract`, "xOther", cost);
          item(`You couldn't deliver ${Math.round(f.t)} t on a forward contract. The washout cost`, -cost);
          this.learn("contracts");
        }
        S.forwards = S.forwards.filter((x) => x !== f);
      }
    }
    if (m === 5) this.yearEnd(R, item);
    if (S.tax.dueT === t && S.tax.payable > 0) {
      const x = S.tax.payable;
      this.post("Income tax paid to the ATO", [["taxPay", x], ["cash", -x]], "op:tax");
      S.tax.payable = 0;
      item("Income tax paid", -x);
    }
    if (S.investor && m === 8 && S.investor.owed > 0) {
      const x = S.investor.owed;
      this.post("Distribution to investor", [["retained", x], ["cash", -x]], "fin:dist");
      S.investor.owed = 0;
      item("Profit share paid to your investor", -x);
      this.learn("debt-equity");
    }
    this.revalueFlock(R);
    this.solvency(R, item);
    R.profitM = (m === 5 ? R.npBeforeClose : this.profitYTD()) - R.profit0;
    this.snapshot(R);
    this.checkAch(R);
    this.drawEvents(m, R);
    if (S.cash < 0 && R.cash0 >= 0) this.learnAll(["working-capital"]);
    S.t++;
    if (S.t >= this.gameMonths && !S.over) {
      S.over = true;
      S.ended = "complete";
    }
    R.cash1 = S.cash;
    R.nw1 = this.netWorthMarket();
    const LAB = { loans: "Loan repayments and drawdowns", livestock: "Livestock sales and purchases", grain: "Grain sales", fmd: "Farm Management Deposits", mach: "Machinery purchases", bld: "Buildings and improvements", land: "Land", taxPay: "Income tax", recv: "Money from debtors", retained: "Investor distribution", invEq: "Investor capital" };
    const by = {};
    for (const e of S.ledger.journal) {
      if (e.t !== t || e.d.startsWith("Opening balances")) continue;
      const c = e.l.find(([a]) => a === "cash");
      if (!c) continue;
      const o = e.l.find(([a]) => a !== "cash");
      const k = LAB[o[0]] || ACCT[o[0]][1];
      by[k] = (by[k] || 0) + c[1];
    }
    R.cashBy = Object.entries(by).filter(([, v]) => Math.abs(v) > 1).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
    R.cashM = R.cash1 - R.cash0 + R.pre.cash;
    R.profitMonth = R.profitM + R.pre.profit;
    R.learned = this.takeNewConcepts();
    R.closed = true;
    return R;
  }
  // This month's rain in mm. Its own method so a farm linked to a wider world (js/linked/) can take its weather from there.
  monthRain(m, enso) {
    const S = this.S, t = S.t;
    const ef = ([5, 6, 7, 8, 9, 10, 11].includes(m) ? { elnino: 0.62, lanina: 1.38, neutral: 1 } : [0, 1, 2].includes(m) ? { elnino: 0.85, lanina: 1.18, neutral: 1 } : { elnino: 0.9, lanina: 1.1, neutral: 1 })[enso];
    return Math.round(RAIN_MEAN[m] * ef * Math.exp(0.62 * this.gauss() - 0.19) * (S.mods.dryspell > t ? 0.45 : 1) * (S.mods.wetspell > t ? 1.7 : 1));
  }
  setEnso() {
    const S = this.S, prev = S.climate.enso;
    const r = this.rand();
    const tr = { neutral: [0.24, 0.24], elnino: [0.35, 0.1], lanina: [0.12, 0.4] }[prev];
    S.climate.enso = r < tr[0] ? "elnino" : r < tr[0] + tr[1] ? "lanina" : "neutral";
    if (S.t === 0) S.climate.enso = "neutral";
    const truth = S.climate.enso, noise = () => this.rand() * 0.2;
    const el = truth === "elnino" ? 0.45 + noise() : 0.12 + noise() * 0.8, la = truth === "lanina" ? 0.45 + noise() : 0.12 + noise() * 0.8;
    S.climate.forecast = { el: Math.min(el, 0.9), la: Math.min(la, 0.9), issued: S.t, sharp: false };
    S.insRate = 0.027;
    this.learnAll(["expected-value"]);
  }
  updateForecast() {
    const S = this.S, truth = S.climate.enso;
    const el = truth === "elnino" ? 0.7 + this.rand() * 0.2 : 0.06 + this.rand() * 0.12, la = truth === "lanina" ? 0.7 + this.rand() * 0.2 : 0.06 + this.rand() * 0.12;
    S.climate.forecast = { el, la, issued: S.t, sharp: true };
    if (el > 0.6) {
      S.insRate = 0.042;
      this.news("The Bureau has declared an El Nino. Insurers have lifted multi-peril crop premiums by half.");
      this.learn("adverse-selection");
    } else if (la > 0.6) this.news("The Bureau has declared a La Nina. A wet winter and spring are likely.");
    else this.news("The Bureau says the Pacific is neutral. Expect a near-average season.");
  }
  macroStep(m) {
    const M = this.S.macro, S = this.S;
    M.infl = clamp2(M.infl + 0.08 * (2.7 - M.infl) + 0.12 * this.gauss() + (S.mods.inflShock > S.t ? 0.12 : 0), 0.3, 7.5);
    M.gap = clamp2(0.88 * M.gap + 0.32 * this.gauss() + (S.mods.recession > S.t ? -0.35 : 0), -4, 3);
    M.conf = 100 + 5 * M.gap - 2.2 * (M.cash - 3.5) + 2 * this.gauss();
    M.costIdx *= 1 + M.infl / 1200 + (S.mods.fuelShock > S.t ? 6e-3 : 0);
    if ([1, 3, 4, 6, 7, 8, 10, 11].includes(m) && S.t > 0) {
      const target = 3.25 + 1.5 * (M.infl - 2.5) + 0.5 * M.gap;
      let mv = 0;
      if (target - M.cash > 0.35 && S.t - M.lastMove > 1) mv = 0.25;
      else if (target - M.cash < -0.35 && S.t - M.lastMove > 1) mv = -0.25;
      if (mv) {
        M.cash = Math.max(0.1, M.cash + mv);
        M.lastMove = S.t;
        this.news(`The Reserve Bank ${mv > 0 ? "raised" : "cut"} the cash rate to ${M.cash.toFixed(2)}%, citing inflation of ${M.infl.toFixed(1)}%.`);
        this.learnAll(["cash-rate", "inflation"]);
        if (mv > 0) this.learn("interest-rate-risk");
      }
    }
    const grainIdx = (this.usd("wheat") / PX_BASE.wheat + this.usd("canola") / PX_BASE.canola + this.usd("wool") / PX_BASE.wool) / 3;
    const fxT = 0.665 + 0.028 * (M.cash - 3.6) + 0.07 * (grainIdx - 1);
    const fx0 = M.fx;
    M.fx = clamp2(Math.exp(Math.log(M.fx) + 0.07 * (Math.log(fxT) - Math.log(M.fx)) + 0.021 * this.gauss() + (S.mods.fxShock && S.mods.fxShock.until > S.t ? S.mods.fxShock.d : 0)), 0.52, 0.85);
    if (Math.abs(M.fx - fx0) > 0.022) {
      this.news(`The Australian dollar ${M.fx > fx0 ? "jumped" : "slid"} to US${M.fx.toFixed(3)}, ${M.fx > fx0 ? "trimming" : "lifting"} local grain and wool prices.`);
      this.learn("exchange-rate");
    }
    M.landIdx *= 1 + 26e-4 + 0.02 * (grainIdx - 1) / 12 - 12e-4 * (M.cash - 3.6) + 4e-3 * this.gauss() - (S.mods.drought > S.t ? 2e-3 : 0);
    if (m === 6 && S.t > 1) {
      const rise = Math.round((M.infl + 0.4 + this.rand() * 0.5) * 4) / 4;
      M.wageIdx *= 1 + rise / 100;
      this.news(`The annual wage review lifted award wages ${rise.toFixed(2)}% from 1 July.`);
      if (rise < M.infl) this.learn("real-nominal");
    }
  }
  pricesStep() {
    const S = this.S, common = this.gauss();
    for (const k in S.px) {
      const p = S.px[k], g = ["wheat", "barley", "canola", "sorghum"].includes(k) ? 0.65 * common + 0.76 * this.gauss() : this.gauss();
      p.base = Math.exp(Math.log(p.base) + 0.07 * (Math.log(PX_BASE[k] * (S.mods["trend_" + k] || 1)) - Math.log(p.base)) + PX_SIG[k] * g);
      p.shock *= 0.9;
      if (Math.abs(p.shock) < 4e-3) p.shock = 0;
    }
    if (S.mods.drought > S.t) S.px.lamb.shock = Math.min(S.px.lamb.shock, -0.06);
  }
  harvest(p, rain, m, R, item) {
    const S = this.S, c = p.crop, cr = CROPS[c.type], meta = this.meta(p.id), ha = meta.ha;
    const W = (c.rain + c.moist0) / cr.water;
    let y = cr.yPot * this.waterFactor(W) * this.nFactor(p.soil, c.n, W) * meta.fert * (0.85 + p.soil / 100 * 0.3) * c.rotF * c.sowF * c.damage * (S.staff.agronomist ? 1.04 : 1) * (S.own.precision ? 1.02 : 1) * (1 + 0.06 * this.gauss());
    if (W < 0.6 && c.n > 100) {
      y *= 0.93;
      R.items.push({ text: `${meta.name} hayed off: heavy nitrogen in a dry finish cost yield.` });
      this.learn("limiting-factor");
    }
    if (W < 0.7 && c.n > 70) this.learn("limiting-factor");
    y = Math.max(0.15, y);
    const tonnes = y * ha;
    const wet = c.delayed && rain > RAIN_MEAN[m] * 1.2;
    let grade = "", prem = 0;
    if (c.type === "wheat") {
      const prot = 9.2 + c.n * 0.028 + (W < 0.65 ? 1.3 : 0) - (W > 1.25 ? (W - 1.25) * 3 : 0) + 0.4 * this.gauss();
      [grade, prem] = prot >= 13 ? ["APH", 42] : prot >= 11.5 ? ["H2", 18] : prot >= 10.5 ? ["APW", 0] : prot >= 9.5 ? ["ASW", -14] : ["Feed", -55];
      if (wet && this.chance(0.55)) {
        grade = "Feed (weather damaged)";
        prem = -55;
      }
      grade += `, ${prot.toFixed(1)}% protein`;
    } else if (c.type === "barley") {
      const prot = 8.8 + c.n * 0.02 + (W < 0.65 ? 1 : 0) + 0.4 * this.gauss();
      [grade, prem] = prot >= 9 && prot <= 12 && !wet ? ["Malt 1", 32] : ["Feed", 0];
    } else if (c.type === "canola") {
      [grade, prem] = W > 1 ? ["High oil", 12] : W < 0.65 ? ["Low oil", -10] : ["CAN1", 0];
    } else grade = "SOR1";
    this.learn("quality");
    const harvestCost = this.harvestCostHa() * ha;
    if (S.own.header) this.pay(`Header fuel and running costs, ${meta.name}`, "xRepairs", harvestCost);
    else {
      this.pay(`Contract harvesting, ${meta.name}`, "xContract", harvestCost);
      this.learn("make-buy");
    }
    const price = this.price(c.type, m) + prem, fv = tonnes * price;
    this.post(`Harvested ${Math.round(tonnes)} t ${c.type} from ${meta.name} at fair value`, [["grain", fv], ["revCrop", -fv]]);
    this.learnAll(["biological-assets", "price-taker"]);
    S.stats.harvests++;
    S.stats.fyT[this.fyLabel()] = (S.stats.fyT[this.fyLabel()] || 0) + tonnes;
    let left = tonnes;
    for (const f of S.forwards.filter((x) => x.crop === c.type && x.due <= S.t + 1)) {
      const d = Math.min(left, f.t);
      if (d <= 0) continue;
      const carry = d * price, cashIn = d * (f.price + prem);
      this.post(`Delivered ${Math.round(d)} t ${c.type} on forward contract at $${f.price.toFixed(0)}`, [["cash", cashIn], ["grain", -carry], ["revMkt", -(cashIn - carry)]], "op:receipts");
      if (f.price > price - prem) S.stats.hedgeWins++;
      f.t -= d;
      left -= d;
      R.items.push({ text: `Forward contract: ${Math.round(d)} t delivered at $${f.price.toFixed(0)}/t ${f.price > price - prem ? "beating" : "below"} today's $${(price - prem).toFixed(0)}`, amt: cashIn });
      if (f.t < 0.5) S.forwards = S.forwards.filter((x) => x !== f);
    }
    const free = S.silo.cap - GRAINS.reduce((s, k) => s + S.silo[k].t, 0);
    const store = S.harvestPolicy[c.type] === "store" ? Math.min(left, Math.max(0, free)) : 0;
    const sell = left - store;
    if (store > 0) {
      const s = S.silo[c.type];
      s.prem = (s.prem * s.t + prem * store) / (s.t + store);
      s.t += store;
      s.v += store * price;
      this.learn("holding-costs");
    }
    if (sell > 0) {
      const amt = sell * price;
      this.post(`Sold ${Math.round(sell)} t ${c.type} at harvest`, [["cash", amt], ["grain", -amt]], "op:receipts");
      if (S.harvestPolicy[c.type] === "store") this.learn("seasonality");
    }
    let payout = 0;
    if (c.ins === "mpci") {
      const cover = 0.7 * c.insY * ha * c.insPrice, actual = tonnes * c.insPrice;
      payout = Math.max(0, cover - actual);
    } else if (c.ins === "hail" && c.hail) payout = c.insY * ha * c.insPrice * Math.min(0.9, c.hail) * 0.9;
    if (payout > 1) {
      this.book("paid", c.ins, payout);
      this.earn(`Crop insurance claim, ${meta.name}`, "revIns", payout, "op:ins");
      R.items.push({ text: `Insurance paid out on ${meta.name}`, amt: payout });
      this.learn("insurance");
    }
    p.soil -= cr.cereal ? 2.5 : 1.5;
    if (cr.cereal && CROPS[p.last[0]]?.cereal) p.soil -= 1;
    if (c.n > 110) p.soil -= 0.6;
    p.last.unshift(c.type);
    p.last.length = Math.min(p.last.length, 4);
    p.crop = null;
    p.use = "fallow";
    p.moisture = 5;
    p.sinceHarvest = 0;
    R.jobs.harvest.push(p.id);
    R.items.push({ text: `${meta.name}: ${Math.round(tonnes).toLocaleString()} t ${c.type} (${y.toFixed(2)} t/ha), ${grade}`, amt: fv });
    if (c.frostLoss > 0.15 || c.hail > 0.25) this.learn("sunk-cost");
    if (y < this.breakEvenYield(c.type, c.n)) this.learn("break-even");
    if (S.harvestPolicy[c.type] === "sell" || sell > 0) this.learn("seasonality");
    p.lastHarvest = { t: S.t, type: c.type, y, grade, tonnes };
  }
  livestockStep(m, R, item, rain, dryness, strain) {
    const S = this.S, f = S.flock;
    const cap = this.pastureCap(m);
    const demand = this.dse();
    const deficit = Math.max(0, demand - cap);
    R.pasture = { cap, demand };
    if (deficit > 0) {
      let tFeed = deficit * 0.011;
      const own = Math.min(S.silo.barley.t, tFeed);
      let cost = 0;
      if (own > 0) {
        const s = S.silo.barley, carry = s.v * own / s.t;
        s.t -= own;
        s.v -= carry;
        this.post(`Fed ${own.toFixed(0)} t of your own barley to sheep`, [["xFeed", carry], ["grain", -carry]]);
        cost += carry;
        this.learn("opportunity-cost");
        tFeed -= own;
      }
      if (tFeed > 0) {
        const c2 = tFeed * (this.price("barley") + 60);
        this.pay(`Bought ${tFeed.toFixed(0)} t feed grain and hay`, "xFeed", c2);
        cost += c2;
      }
      if (deficit > demand * 0.25) {
        for (const p of this.active()) if (p.use === "pasture") p.soil -= 0.5;
        this.learn("natural-capital");
      }
      if (cost > 4e3) item(`Hand-feeding: pasture fed ${Math.round(cap / demand * 100)}% of the flock's needs`, -cost);
    }
    f.cond = clamp2(f.cond + (deficit > demand * 0.3 ? -0.03 : 0.02), 0.82, 1);
    if (S.climate.dam < 0.15) {
      this.pay("Carting stock water", "xFeed", 2600);
      item("The dam is nearly dry. You are carting water for stock.", -2600);
    }
    this.pay("Animal health and husbandry", "xStock", f.ewes * 0.55 * S.macro.costIdx);
    if (f.mulesFree && [10, 11, 0, 1, 2].includes(m)) this.pay("Flystrike prevention (non-mulesed flock)", "xStock", f.ewes * 1.2);
    const deaths = Math.round(f.ewes * 35e-4 * (deficit > demand * 0.3 ? 2 : 1));
    f.ewes -= deaths;
    if (f.lambs > 0) {
      f.lambAge++;
      f.lambs = Math.round(f.lambs * 0.995);
    }
    if (m === 7) {
      let rate = 0.95 * f.cond * (S.own.shelter ? 1.05 : 1) * (strain > 1.1 ? 0.93 : 1) * (S.mods.coldSnap === S.t ? S.mods.coldSnapCover === S.t ? 0.97 : S.own.shelter ? 0.95 : 0.88 : 1);
      f.lambs = Math.round(f.ewes * rate);
      f.lambAge = 0;
      item(`Lambing: ${f.lambs.toLocaleString()} lambs on the ground (${Math.round(rate * 100)}%)`);
      this.learnAll(["biological-assets", "accrual-cash"]);
    }
    if (m === 8) {
      const kg = f.ewes * 5.6 * (S.mods.drought > S.t ? 0.93 : 1), pr = this.woolPrice(), amt = kg * pr;
      this.earn(`Wool clip: ${Math.round(kg).toLocaleString()} kg at $${pr.toFixed(2)}/kg`, "revWool", amt);
      const shear = f.ewes * 9.5 * S.macro.costIdx;
      this.pay("Shearing contractor", "xStock", shear);
      item(`Wool clip sold at auction: ${Math.round(kg / 1e3)} t at $${pr.toFixed(2)}/kg greasy`, amt - shear);
      this.learnAll(["exchange-rate", "price-taker"]);
    }
    if (m === 1) {
      const n = Math.round(f.ewes * this.cullRate);
      if (n > 0) {
        const pr = this.ewePrice() * 0.62, amt = n * pr;
        this.post(`Sold ${n} cull-for-age ewes`, [["cash", amt], ["livestock", -amt]], "op:stock");
        f.ewes -= n;
        item(`Sold ${n} older ewes as culls`, amt);
      }
    }
    if (m === 3 && f.lambs > 0) {
      const ewesLambs = Math.round(f.lambs * 0.48), keep = clamp2(f.target - f.ewes, 0, ewesLambs);
      f.ewes += keep;
      f.lambs -= keep;
      const pr = this.lambSalePrice(), amt = f.lambs * pr;
      S.stats.lambsSold += f.lambs;
      if (f.lambs > 0) {
        this.post(`Sold ${f.lambs} remaining lambs as hoggets`, [["cash", amt], ["livestock", -amt]], "op:stock");
        item(`Kept ${keep} ewe lambs as replacements and sold ${f.lambs} hoggets`, amt);
      }
      f.lambs = 0;
    }
  }
  shopStep(m, R, item) {
    const S = this.S, sh = S.shop, M = S.macro;
    sh.aware = clamp2(sh.aware * 0.88 + 9 * Math.log(1 + sh.mkt / 1500), 0, 100);
    const seas = [0.85, 0.9, 1, 1.02, 1.05, 1.1, 1.12, 1.05, 1, 1, 1.05, 1.35][m];
    let q = 2400 * (0.25 + sh.aware / 100) * (M.conf / 100) * seas * Math.pow(sh.price / 6, -1.7) * (0.85 + S.rep / 100 * 0.3) * (0.85 + S.staff.morale / 100 * 0.3) * (sh.rival ? 0.8 : 1) * (1 + sh.viral) * (sh.incentive === "commission" ? 1.08 : sh.incentive === "profit" ? 1.04 : 1) * Math.exp(0.07 * this.gauss());
    if (S.mods.priceWar > S.t) q *= 0.82;
    sh.viral *= 0.4;
    const sold = Math.round(Math.min(q, sh.cap));
    sh.lost = Math.max(0, Math.round(q - sold));
    if (sh.lost > 200) {
      item(`The mill couldn't keep up: about ${sh.lost.toLocaleString()} bags of demand went unmet`);
      this.learn("word-of-mouth");
    }
    const wheatT = sold * 1.33 / 1e3;
    const s = S.silo.wheat;
    const own = Math.min(s.t, wheatT);
    let wheatCost = 0;
    if (own > 0) {
      const carry = s.v * own / s.t;
      s.t -= own;
      s.v -= carry;
      this.post("Wheat transferred from silo to the mill", [["xShop", carry], ["grain", -carry]]);
      wheatCost += carry;
    }
    if (wheatT - own > 0) {
      const c = (wheatT - own) * (this.price("wheat") + 40);
      this.pay("Wheat bought in for milling", "xShop", c);
      wheatCost += c;
    }
    const rev = sold * sh.price;
    const mill = sold * 1.35 * M.costIdx * (sh.incentive === "profit" ? 0.92 : 1) + rev * 0.015;
    this.earn(`Farm shop sales: ${sold.toLocaleString()} bags at $${sh.price.toFixed(2)}`, "revShop", rev);
    this.pay("Milling, packaging and card fees", "xShop", mill);
    if (sh.mkt > 0) this.pay("Shop marketing and promotion", "xMkt", sh.mkt);
    let bonus = 0;
    if (sh.incentive === "commission") bonus = rev * 0.05;
    else if (sh.incentive === "profit") bonus = Math.max(0, rev - mill - wheatCost - sh.mkt - STAFF.manager.wage) * 0.12;
    if (bonus > 0) this.pay("Shop manager incentive pay", "xWages", bonus);
    const profit = rev - mill - wheatCost - sh.mkt - STAFF.manager.wage * M.wageIdx - bonus;
    sh.hist.push({ t: S.t, p: sh.price, q: sold, d: Math.round(q), pr: Math.round(profit) });
    if (sh.hist.length > 36) sh.hist.shift();
    S.stats.maxBags = Math.max(S.stats.maxBags, sold);
    R.items.push({ text: `Farm shop: ${sold.toLocaleString()} bags sold, contribution after manager`, amt: profit });
    R.shop = { sold, rev, profit };
    if (sh.hist.length >= 3) this.learn("demand-estimation");
    this.learnAll(["adstock", "income-elasticity", "vertical-integration", "generic-strategies"]);
    if (own > 0) this.learn("opportunity-cost");
  }
  financeStep(m, R, item) {
    const S = this.S, M = S.macro;
    let int = 0;
    for (const l of S.loans.slice()) {
      const rate = this.loanRate(l), i = l.bal * rate / 1200;
      const pmt = Math.min(l.bal + i, annuity(l.bal, rate, l.months));
      const princ = Math.max(0, pmt - i);
      this.post(`${l.name}: interest at ${rate.toFixed(2)}%`, [["xInt", i], ["cash", -i]], "op:interest");
      if (princ > 0) this.post(`${l.name}: principal repayment`, [["loans", princ], ["cash", -princ]], "fin:repay");
      l.bal -= princ;
      l.months--;
      int += i;
      if (l.bal < 1 || l.months <= 0) {
        S.loans = S.loans.filter((x) => x !== l);
        this.news(`${l.name} is paid off.`);
      }
    }
    if (S.cash < 0) {
      const i = -S.cash * (M.cash + 4.25) / 1200;
      this.post(`Overdraft interest at ${(M.cash + 4.25).toFixed(2)}%`, [["xInt", i], ["cash", -i]], "op:interest");
      int += i;
      this.learn("working-capital");
    } else if (S.cash > 0) {
      const i = S.cash * Math.max(0, M.cash - 2) / 1200;
      this.earn("Interest on cash balance", "revInt", i, "op:intrec");
    }
    if (S.fmd > 0) {
      const i = S.fmd * Math.max(0, M.cash - 0.8) / 1200;
      S.fmd += i;
      this.post("Interest added to Farm Management Deposit", [["fmd", i], ["revInt", -i]]);
      if (S.fmdLog.length) S.fmdLog[S.fmdLog.length - 1].amt += i;
    }
    let dep = 0;
    for (const a of S.fixed) {
      const d = Math.min(a.cost / a.life / 12, a.cost - a.acc);
      if (d <= 0) continue;
      a.acc += d;
      dep += d;
      this.post(`Depreciation, ${a.name.toLowerCase()}`, [["xDep", d], [a.kind === "mach" ? "accMach" : "accBld", -d]]);
    }
    if (dep > 0 && S.t > 0) this.learn("depreciation");
    R.interest = int;
    R.dep = dep;
  }
  revalueFlock(R) {
    const fv = this.flockValue(), cur = this.bal("livestock"), d = fv - cur;
    if (Math.abs(d) > 1) {
      this.post(d > 0 ? "Livestock revalued to fair value (gain)" : "Livestock revalued to fair value (loss)", [["livestock", d], ["revStock", -d]]);
      if (Math.abs(d) > 2e4) this.learn("biological-assets");
    }
    R.flockChange = d;
  }
  carbonStep(item) {
    const S = this.S, c = S.carbon, avg = this.active().reduce((s, p) => s + p.soil, 0) / this.active().length;
    const gain = Math.max(0, avg - c.base);
    const credits = Math.round(gain * this.farmedHa() * 0.09);
    c.base = Math.max(c.base, avg);
    if (credits > 0) {
      const pr = 34 * S.macro.costIdx, amt = credits * pr;
      this.earn(`Sold ${credits} carbon credits at $${pr.toFixed(0)}`, "revOther", amt);
      item(`Carbon project: ${credits} credits issued for soil carbon gains`, amt);
      this.learn("carbon-markets");
    } else if (avg < c.base - 3) {
      const amt = 9e3;
      this.pay("Carbon project: credits relinquished for soil carbon loss", "xOther", amt);
      item("Soil carbon fell. You must hand back credits.", -amt);
    }
  }
  yearEnd(R, item) {
    const S = this.S, L = S.ledger;
    const growing = S.paddocks.filter((p) => p.crop).reduce((s, p) => s + (p.crop.costs || 0), 0);
    if (growing > 1) {
      this.post("Growing crops carried forward at cost (30 June)", [["growing", growing], ["revGrow", -growing]]);
      this.learn("matching");
    }
    const is = this.incomeStatement();
    const openGrain = L.openGrain || 0;
    let taxable = is.pbt - (L.bal.revStock ? -L.bal.revStock : 0) + (L.bal.revGrow || 0) - (this.bal("grain") - openGrain) - (S.tax.fmdIn || 0) + (S.tax.fmdOut || 0);
    if (S.mods.writeOff) {
      taxable -= S.mods.writeOff.amt;
      S.mods.writeOff = null;
    }
    let used = 0;
    if (taxable < 0) {
      S.tax.lossCF += -taxable;
      taxable = 0;
      if (is.pbt < 0) this.learn("tax-losses");
    } else {
      used = Math.min(S.tax.lossCF, taxable);
      S.tax.lossCF -= used;
      taxable -= used;
      if (used > 0) this.learn("tax-losses");
    }
    const tax = Math.round(taxable * 0.25);
    if (tax > 0) {
      this.post(`Income tax expense for ${this.fyLabel()} at 25%`, [["xTax", tax], ["taxPay", -tax]]);
      S.tax.payable += tax;
      S.tax.dueT = S.t + 6;
    }
    S.tax.lastTaxable = taxable;
    S.tax.fmdIn = 0;
    S.tax.fmdOut = 0;
    const final = this.incomeStatement();
    const np = final.np;
    R.npBeforeClose = np;
    R.taxM = tax;
    if (S.investor && np > 0) {
      S.investor.owed = np * S.investor.share;
    }
    const lines = [];
    let net = 0;
    for (const a in ACCT) if (["R", "X"].includes(ACCT[a][0]) && Math.abs(this.bal(a)) > 1e-3) {
      lines.push([a, -this.bal(a)]);
      net += -this.bal(a);
    }
    lines.push(["retained", -net]);
    const snap = { fy: this.fyLabel(), is: final, cf: this.cashFlow(), bs: null, taxable, tax, used, lossCF: S.tax.lossCF, nw: this.netWorthMarket(), ratios: this.ratios(final) };
    this.post(`Closing entries for ${this.fyLabel()}: profit to retained earnings`, lines);
    snap.bs = this.balanceSheet();
    if (growing > 1) this.post("Reversal of growing crops carried forward (1 July)", [["revGrow", growing], ["growing", -growing]]);
    L.prev = snap;
    L.years.push(snap);
    L.cf = {};
    L.openGrain = this.bal("grain");
    this.learnAll(["closing-entries", "three-statements", "double-entry"]);
    S.ev.pending.push("annual");
    item(`${snap.fy} closed. Net profit after tax`, np);
  }
  ratios(is = this.incomeStatement()) {
    const am = this.assetsMarket(), nw = this.netWorthMarket();
    const ebit = is.pbt + this.bal("xInt");
    return { roa: ebit / am, roe: is.np / nw, eqr: nw / am, lvr: this.totalDebt() / this.landMarket(), margin: is.rev > 0 ? is.np / is.rev : 0 };
  }
  // Stock the bank can make you sell when the overdraft is blown: only above `min` head, and down to `keep`.
  get forcedStock() {
    return { min: 400, keep: 300, name: "ewes" };
  }
  solvency(R, item) {
    const S = this.S;
    if (S.cash < -S.odLimit) {
      const sold = [];
      for (const c of GRAINS) {
        if (S.cash >= -S.odLimit) break;
        const s = S.silo[c];
        if (s.t > 0) {
          const need = (-S.odLimit - S.cash) / (this.price(c) * 0.94);
          const tt = Math.min(s.t, need + 1);
          const carry = s.v * tt / s.t, pr = tt * this.price(c) * 0.94;
          s.t -= tt;
          s.v -= carry;
          this.post(`Forced sale of ${Math.round(tt)} t ${c}`, [["cash", pr], ["grain", -carry], ["revMkt", -(pr - carry)]], "op:receipts");
          sold.push(`${Math.round(tt).toLocaleString("en-AU")} t of ${CROPS[c].name.toLowerCase()}`);
        }
      }
      const fs = this.forcedStock;
      if (S.cash < -S.odLimit && S.flock.ewes > fs.min) {
        const n = Math.min(S.flock.ewes - fs.keep, Math.ceil((-S.odLimit - S.cash) / (this.ewePrice() * 0.88)));
        const pr = this.ewePrice() * 0.88, amt = n * pr;
        S.flock.ewes -= n;
        this.post(`Forced sale of ${n} ${fs.name}`, [["cash", amt], ["livestock", -amt]], "op:stock");
        sold.push(`${n.toLocaleString("en-AU")} ${fs.name}`);
      }
      const sales = sold.length ? `The bank forced the sale of ${sold.length > 1 ? sold.slice(0, -1).join(", ") + " and " + sold[sold.length - 1] : sold[0]}` : "";
      if (S.cash < -S.odLimit) {
        const amt = -S.odLimit - S.cash + 5e4;
        if (this.equityRatio() > 0.4) {
          S.loans.push({ id: "emerg" + S.t, name: "Emergency loan (3 yr)", bal: amt, margin: 6, months: 36, kind: "term" });
          this.post("Emergency loan from the bank", [["cash", amt], ["loans", -amt]], "fin:draw");
          this.news("The bank granted an emergency loan at a punishing rate.");
          item(`You went past your overdraft limit. ${sales ? sales + ", and covered the rest with an emergency loan." : "There was nothing the bank could sell quickly, so it covered the gap with an emergency loan."}`);
        } else {
          S.over = true;
          S.ended = "receivership";
          this.news(`Rural Bank has appointed receivers to ${S.farmName}.`);
          item(`You went past your overdraft limit. ${sales ? sales + ". It was not enough, and" : "There was nothing left to sell quickly, and"} with so little of the farm still yours the bank would not lend more. It has appointed receivers.`);
        }
      } else item(`You went past your overdraft limit. ${sales} to bring you back inside it.`);
      S.rep -= 2;
      this.learnAll(["working-capital", "covenants"]);
      if (S.mods.drought > S.t) S.stats.droughtForced = true;
    }
    const eqr = this.equityRatio();
    if (S.over && S.ended === "receivership") {
    } else if (eqr < 0.35 && !S.over) {
      S.over = true;
      S.ended = "receivership";
      this.news(`Rural Bank has appointed receivers to ${S.farmName}.`);
      item("Your share of the farm fell below 35%, the floor in the loan covenant. The bank has appointed receivers.");
    } else if (eqr < 0.5) {
      if (!S.ev.flags.covWarn || S.t - S.ev.flags.covWarn > 6) {
        S.ev.flags.covWarn = S.t;
        S.ev.pending.push("covenant");
      }
      this.learn("covenants");
    }
    S.rep = clamp2(S.rep, 0, 100);
  }
  snapshot(R) {
    const S = this.S, h = S.hist, ytd = this.profitYTD();
    const intM = R?.interest || 0;
    const monthProfit = R ? R.profitM + (R.taxM || 0) : 0;
    h.push({
      t: S.t,
      fy: this.fyLabel(),
      cash: S.cash,
      nw: this.netWorthMarket(),
      ytd,
      profit: monthProfit,
      int: intM,
      ebit: monthProfit + intM,
      fx: S.macro.fx,
      rate: S.macro.cash,
      wheat: this.price("wheat"),
      canola: this.price("canola"),
      barley: this.price("barley"),
      sorghum: this.price("sorghum"),
      wool: this.woolPrice(),
      lamb: this.lambPrice(),
      rain: S.climate.rain[S.climate.rain.length - 1] ?? 0
    });
    if (h.length > 80) h.shift();
  }
  drawEvents(m, R) {
    const S = this.S, ctx = this;
    if (S.over && S.ended === "receivership") {
      S.ev.pending.length = 0;
      S.ins.queue.length = 0;
      return;
    }
    const due = S.ev.pending.splice(0);
    const elig = EVENTS.filter((e) => !e.forced && !(e.once && S.ev.seen[e.id]) && !(S.ev.cooldown[e.id] > S.t) && (!e.when || e.when(ctx, m)));
    let n = 0;
    for (const e of elig.filter((e2) => e2.scheduled)) {
      due.push(e.id);
      n++;
    }
    if (n === 0 && S.t > 0 && this.chance(0.62)) {
      const pool = elig.filter((e) => !e.scheduled);
      const tw = pool.reduce((s, e) => s + (e.w || 1), 0);
      let r = this.rand() * tw;
      for (const e of pool) {
        r -= e.w || 1;
        if (r <= 0) {
          due.push(e.id);
          break;
        }
      }
    }
    for (const id of due) {
      const e = EVENTS.find((x) => x.id === id);
      if (!e) continue;
      S.ev.seen[id] = (S.ev.seen[id] || 0) + 1;
      if (e.cool) S.ev.cooldown[id] = S.t + e.cool;
      if (e.fire) e.fire(ctx, m);
      R.events.push(id);
    }
    S.ev.open = R.events.slice();
  }
  resolveEvent(id, idx) {
    const e = EVENTS.find((x) => x.id === id);
    if (!e) return null;
    const ch = e.choices ? e.choices(this)[idx] : null;
    let msg = null;
    if (ch && ch.act) msg = ch.act(this);
    this.learnAll(e.concepts);
    if (ch && ch.concepts) this.learnAll(ch.concepts);
    this.S.ev.open = (this.S.ev.open || []).filter((x) => x !== id);
    return msg;
  }
  // Final appraisal at the end of the game, scored like a credit rating.
  appraisal() {
    const S = this.S, h0 = this.linked && S.hist.length ? S.hist[0].nw : 4392800, nw = this.ownerNetWorth() + (S.ended === "sold" ? S.saleBonus || 0 : 0);
    const years = Math.max(1, S.t / 12), cagr = Math.pow(Math.max(0.01, nw / h0), 1 / years) - 1;
    const soil = this.active().reduce((s, p) => s + p.soil, 0) / this.active().length;
    const learned = Object.keys(S.concepts).length, total = Object.keys(CONCEPTS).length;
    let pts = clamp2((cagr * 100 + 2) * 6, 0, 60) + clamp2((soil - 40) * 0.6, 0, 20) + clamp2((S.rep - 40) * 0.35, 0, 15) + learned / total * 10;
    if (S.ended === "receivership") pts = Math.min(pts, 8);
    const grade = pts >= 80 ? "AAA" : pts >= 70 ? "AA" : pts >= 60 ? "A" : pts >= 50 ? "BBB" : pts >= 40 ? "BB" : pts >= 30 ? "B" : pts >= 15 ? "CCC" : "D";
    return { nw, cagr, soil, rep: S.rep, learned, total, pts: Math.round(pts), grade, h0, months: S.t };
  }
};
Object.assign(Game.prototype, InsuranceMethods);

// js/linked/autopilot.js
var CHOICE = {
  outlook: 0,
  annual: 1,
  injury: 0,
  covenant: 0,
  locusts: 0,
  drift: 0,
  fire: 0,
  flood: 0,
  lambdeal: 1,
  mulesing: 1,
  carbon: 1,
  kelly: 2,
  investor: 1,
  fixrate: 1,
  contractor: 1,
  influencer: 1,
  rival: 2,
  incentive: 2,
  coldsnap: 1,
  wageclaim: 1,
  bankreview: 1,
  takeover: 1,
  droughtloan: (g) => g.S.cash < 15e4 ? 0 : 1
};
var CASH_BUFFER = 25e4;
var MIN_PROFILE = 40;
function pilotBefore(g) {
  const S = g.S;
  if (S.over) return;
  const open = Object.keys(CROPS).filter((c) => g.canSow(c));
  if (open.length) for (const p of g.active()) {
    if (p.crop || p.order || p.use === "pasture") continue;
    if (p.moisture < MIN_PROFILE) continue;
    let best = null, bv = -Infinity, bn = 0;
    for (const c of open) {
      const cr = CROPS[c];
      if (cr.pilotMoisture && p.moisture < cr.pilotMoisture) continue;
      if (cr.pilotMax && S.paddocks.filter((q) => q.crop && q.crop.type === c || q.order && q.order.crop === c).length >= cr.pilotMax) continue;
      const n = Math.min(120, g.optimalN(p, c)), v = g.gm(p, c, n);
      if (v > bv) {
        bv = v;
        best = c;
        bn = n;
      }
    }
    if (best && bv > 60) g.orderSow(p.id, best, bn, "none");
  }
  const f = S.flock;
  if (g.moy() === 4 && f.ewes < f.target * 0.9 && S.cash > 6e4) g.buyEwes(Math.min(f.target - f.ewes, Math.floor((S.cash - 3e4) / (g.ewePrice() * 1.04))));
  for (const c of GRAINS) {
    const s = S.silo[c], keep = c === "barley" ? 25 : 0;
    if (s.t > keep && (g.basis(c) === 0 || S.cash < 0)) g.sellGrain(c, s.t - keep);
  }
  const lab = g.labourNow();
  if (lab.need > lab.supply * 1.05) g.setCasual(Math.ceil((lab.need - lab.supply) / 0.9));
  if (g.moy() === 6 && S.ledger.prev) {
    const draw = Math.max(Math.min(0.8 * S.ledger.prev.is.np, S.cash - CASH_BUFFER), S.cash - 3 * CASH_BUFFER);
    if (draw > 1e3) g.post("Drawings by the owners", [["retained", draw], ["cash", -draw]], "fin:dist");
  }
  for (const a of S.fixed.filter((x) => x.kind === "mach" && x.acc >= x.cost - 1)) {
    const cost = Math.round(a.cost0 ? a.cost0 * S.macro.costIdx : a.cost * 1.3);
    if (S.cash - cost < CASH_BUFFER - S.odLimit / 2) continue;
    g.post(`Scrapped ${a.name.toLowerCase()}`, [["accMach", a.cost], ["mach", -a.cost]]);
    g.post(`Replaced ${a.name.toLowerCase()}`, [["mach", cost], ["cash", -cost]], "inv:assets");
    a.cost0 = a.cost0 || a.cost / 1;
    a.cost = cost;
    a.acc = 0;
  }
}
function pilotAfter(g, R) {
  const S = g.S, claims = () => {
    while (S.ins.queue.length) g.settleClaim(S.ins.queue[0].id, true);
  };
  claims();
  for (const id of R.events) {
    const e = EVENTS.find((x) => x.id === id);
    if (!e) continue;
    let n = 1;
    try {
      n = e.choices ? e.choices(g).length : 1;
    } catch {
      n = 1;
    }
    let i = CHOICE[id];
    if (typeof i === "function") i = i(g);
    if (i == null || i >= n) i = n - 1;
    g.resolveEvent(id, i);
    claims();
  }
}

// js/linked/region.js
var clamp3 = (x, a, b) => Math.max(a, Math.min(b, x));
var REGION = { id: "darling-downs", name: "Darling Downs", town: "Dalby", state: "Queensland" };
var DALBY_RAIN = [88, 76, 58, 32, 36, 34, 32, 26, 32, 62, 74, 96];
var PASTURE_GROWTH = [1.25, 1.2, 1, 0.8, 0.55, 0.4, 0.4, 0.45, 0.7, 0.95, 1.1, 1.2];
var DOWNS_CROPS = {
  wheat: { sow: [4, 5, 6], grow: 6, yPot: 4.2, water: 370, cost: 330 },
  barley: { sow: [4, 5, 6], grow: 5, yPot: 4.5, water: 330, cost: 305 },
  canola: { name: "Chickpeas", sow: [4, 5], grow: 5, yPot: 2, water: 320, cost: 395, frost: 0.9, colour: "#b9a56a" },
  sorghum: { sow: [9, 10, 11], grow: 5, yPot: 4.8, water: 430, cost: 345 }
};
var COTTON = { name: "Cotton", season: "summer", sow: [9, 10], grow: 6, yPot: 0.92, water: 560, cost: 900, frost: 0, cereal: false, colour: "#e8e4d8", pilotMax: 1, pilotMoisture: 42 };
var COTTON_HARVEST_MONTH = 3;
var BALE_T = 0.227;
var DOWNS_SOILS = { creek: "Black alluvial clay", redgum: "Black cracking clay", windmill: "Brigalow clay", tophill: "Red-brown loam", stony: "Shallow basalt ridge", back: "Brigalow clay", kelly: "Grey cracking clay" };
var REGION_PX = { canola: 480, lamb: 760, wool: 2.75, cotton: 1860 };
var REGION_INDEX = { lamb: "beef", wool: "beef" };
var REGION_BLOCKED_EVENTS = ["lambdeal", "mulesing", "coldsnap"];
var OPENING_COWS = 70;
var OPENING_CROPPED = { tophill: { last: ["barley", "wheat"], moisture: 42, sinceHarvest: 4 } };
var STOCK_TRADE = { lots: [5, 10, 25], floor: 10, target: [20, 260, 5] };
var applied = false;
function applyRegion() {
  if (applied) return;
  applied = true;
  for (let i = 0; i < 12; i++) RAIN_MEAN[i] = DALBY_RAIN[i];
  for (const k in DOWNS_CROPS) Object.assign(CROPS[k], DOWNS_CROPS[k]);
  CROPS.cotton = { ...COTTON };
  if (!GRAINS.includes("cotton")) GRAINS.push("cotton");
  HARVEST_MONTH.cotton = COTTON_HARVEST_MONTH;
  for (const p of PADDOCKS) if (DOWNS_SOILS[p.id]) p.soilType = DOWNS_SOILS[p.id];
  const cov = EVENTS.find((e) => e.id === "covenant");
  if (cov) cov.choices = (g) => {
    const n = Math.max(0, Math.min(Math.round(g.S.flock.ewes * 0.3), g.S.flock.ewes - STOCK_TRADE.floor));
    return [
      ...n >= 1 ? [{ label: `Sell ${n} ${n === 1 ? "cow" : "cows"} and put it against the mortgage`, sub: `Raises about $${Math.round(n * g.ewePrice() * 0.96).toLocaleString("en-AU")}`, act: (g2) => {
        const before = g2.S.cash;
        g2.sellEwes(n);
        g2.repay("mortgage", g2.S.cash - before);
      } }] : [],
      { label: "Tell Diane you'll trade out of it", sub: n >= 1 ? "No change. Risky if the season turns." : "The herd is already down to its last breeders, so there are no cows to sell. Risky if the season turns." }
    ];
  };
}
var CattleMethods = {
  get stockTrade() {
    return STOCK_TRADE;
  },
  get cullRate() {
    return 0.15;
  },
  // When the overdraft is blown the bank sells cows down to the breeders the stock screen also keeps back.
  get forcedStock() {
    return { min: STOCK_TRADE.floor + 5, keep: STOCK_TRADE.floor, name: "cows" };
  },
  ewePrice() {
    return this.lambPrice() * 1.45;
  },
  // A cow is about ten dry sheep equivalents. A calf eats little until it is weaned.
  dse() {
    const f = this.S.flock;
    return f.ewes * 10 + f.lambs * (f.lambAge < 3 ? 1.5 : f.lambAge < 6 ? 3.5 : 5.5);
  },
  buyEwes(n) {
    const pr = this.ewePrice() * 1.04, cost = n * pr;
    this.S.flock.ewes += n;
    this.post(`Bought ${n} cows at $${pr.toFixed(0)}`, [["livestock", cost], ["cash", -cost]], "op:stock");
    this.learnAll(["biological-assets"]);
  },
  sellEwes(n) {
    const f = this.S.flock;
    n = Math.min(n, f.ewes);
    if (n <= 0) return;
    const pr = this.ewePrice() * 0.96, amt = n * pr;
    f.ewes -= n;
    this.post(`Sold ${n} cows at $${pr.toFixed(0)}`, [["cash", amt], ["livestock", -amt]], "op:stock");
    this.learn("biological-assets");
  },
  sellLambs(n) {
    const f = this.S.flock;
    n = Math.min(n, f.lambs);
    if (n <= 0) return;
    const pr = this.lambSalePrice() * this.ageFactor(), amt = n * pr;
    f.lambs -= n;
    this.S.stats.lambsSold += n;
    this.post(`Sold ${n} weaners at $${pr.toFixed(0)}`, [["cash", amt], ["livestock", -amt]], "op:stock");
    this.learnAll(["biological-assets", "accrual-cash"]);
  },
  // Local bids sag while everyone is harvesting: cotton is picked in autumn with the sorghum.
  basis(c, m = this.moy()) {
    return c === "cotton" ? ([3, 4, 5].includes(m) ? 13 : 0) + (this.S.mods.portStrike > this.S.t ? 26 : 0) : this.baseBasis(c, m);
  },
  // Cotton on cotton builds up disease and pests.
  rotF(p, c) {
    return c === "cotton" && p.use !== "pasture" && p.last[0] === "cotton" ? 0.8 : this.baseRotF(p, c);
  },
  // Chickpeas fix their own nitrogen, so they yield as if well fertilised whatever was spread.
  expYield(p, c, n, W, m) {
    return this.baseExpYield(p, c, c === "canola" ? Math.max(n, 90) : n, W, m);
  },
  // As in sim.js: `ahead` is 1 for the stock tab (before the month's rain) and 0 in the month step. Burnt country is in here.
  pastureCap(m = this.moy(), ahead = 0) {
    const S = this.S, growth = PASTURE_GROWTH[m];
    const r3 = S.climate.rain.slice(-3).reduce((a, b) => a + b, 0), m3 = [0, 1, 2].reduce((s, i) => s + RAIN_MEAN[(m - ahead - i + 12) % 12], 0);
    const rf = Math.pow(clamp3(r3 / m3, 0.25, 1.4), 0.8);
    let cap = 0;
    for (const p of this.active()) {
      const ha = this.meta(p.id).ha;
      if (p.use === "pasture") cap += ha * 7 * growth * rf * (0.7 + p.soil / 100 * 0.6) * (p.estab > 0 ? 0.3 : 1);
      else if (!p.crop && p.sinceHarvest < 5) cap += ha * 1.8 * rf;
    }
    if (S.mods.burnt > S.t) cap *= 0.45;
    return cap;
  },
  pastureNow() {
    return { cap: this.pastureCap(this.moy(), 1), demand: this.dse(), burnt: this.S.mods.burnt > this.S.t };
  },
  livestockStep(m, R, item, rain, dryness, strain) {
    const S = this.S, f = S.flock;
    const cap = this.pastureCap(m);
    const demand = this.dse(), deficit = Math.max(0, demand - cap);
    R.pasture = { cap, demand };
    if (deficit > 0) {
      let tFeed = deficit * 0.011;
      const own = Math.min(S.silo.barley.t, tFeed);
      let cost = 0;
      if (own > 0) {
        const s = S.silo.barley, carry = s.v * own / s.t;
        s.t -= own;
        s.v -= carry;
        this.post(`Fed ${own.toFixed(0)} t of your own barley to cattle`, [["xFeed", carry], ["grain", -carry]]);
        cost += carry;
        this.learn("opportunity-cost");
        tFeed -= own;
      }
      if (tFeed > 0) {
        const c2 = tFeed * (this.price("barley") + 60);
        this.pay(`Bought ${tFeed.toFixed(0)} t feed grain and hay`, "xFeed", c2);
        cost += c2;
      }
      if (deficit > demand * 0.25) {
        for (const p of this.active()) if (p.use === "pasture") p.soil -= 0.5;
        this.learn("natural-capital");
      }
      if (cost > 4e3) item(`Hand-feeding: pasture fed ${Math.round(cap / Math.max(1, demand) * 100)}% of the herd's needs`, -cost);
    }
    f.cond = clamp3(f.cond + (deficit > demand * 0.3 ? -0.03 : 0.02), 0.82, 1);
    if (S.climate.dam < 0.15) {
      this.pay("Carting stock water", "xFeed", 2600);
      item("The dam is nearly dry. You are carting water for stock.", -2600);
    }
    this.pay("Animal health and husbandry", "xStock", f.ewes * 4.2 * S.macro.costIdx);
    f.ewes -= Math.round(f.ewes * 2e-3 * (deficit > demand * 0.3 ? 2 : 1));
    if (f.lambs > 0) {
      f.lambAge++;
      f.lambs = Math.round(f.lambs * 0.997);
    }
    if (m === 7) {
      const rate = 0.88 * f.cond * (S.own.shelter ? 1.03 : 1) * (strain > 1.1 ? 0.96 : 1);
      f.lambs = Math.round(f.ewes * rate);
      f.lambAge = 0;
      item(`Calving: ${f.lambs.toLocaleString()} calves on the ground (${Math.round(rate * 100)}%)`);
      this.learnAll(["biological-assets", "accrual-cash"]);
    }
    if (m === 9 && f.lambs > 0) {
      const c = f.lambs * 21 * S.macro.costIdx;
      this.pay("Branding, marking and vaccines", "xStock", c);
      item(`Branded and marked ${f.lambs.toLocaleString()} calves`, -c);
    }
    if (m === 1) {
      const n = Math.round(f.ewes * this.cullRate);
      if (n > 0) {
        const pr = this.ewePrice() * 0.78, amt = n * pr;
        this.post(`Sold ${n} cull cows`, [["cash", amt], ["livestock", -amt]], "op:stock");
        f.ewes -= n;
        item(`Sold ${n} older cows as culls`, amt);
        this.learnAll(["exchange-rate", "price-taker"]);
      }
    }
    if (m === 3 && f.lambs > 0) {
      const heifers = Math.round(f.lambs * 0.48), keep = clamp3(f.target - f.ewes, 0, heifers);
      f.ewes += keep;
      f.lambs -= keep;
      const pr = this.lambSalePrice(), amt = f.lambs * pr;
      S.stats.lambsSold += f.lambs;
      if (f.lambs > 0) {
        this.post(`Sold ${f.lambs} weaners at the ${REGION.town} saleyards`, [["cash", amt], ["livestock", -amt]], "op:stock");
        item(`Kept ${keep} heifers as replacements and sold ${f.lambs} weaners`, amt);
      }
      f.lambs = 0;
    }
  },
  // The standalone game's stock perils are sheep perils (theft by the truckload, flystrike). Run the rest of the
  // insurance month with the herd out of sight, then the cattle ones.
  perils(m, R, rain) {
    const S = this.S, f = S.flock, cows = f.ewes;
    f.ewes = 0;
    try {
      this.basePerils(m, R, rain);
    } finally {
      f.ewes = cows;
    }
    if (f.ewes > 60 && this.chance(0.012)) {
      const n = Math.min(f.ewes - 40, 6 + Math.floor(this.rand() * 14));
      f.ewes -= n;
      this.addLoss("livestock", "theft", "Stock theft", `${n} cows vanished from a back paddock overnight. Police think a truck and portable yards were used.`, n * this.ewePrice() * 0.96, { payLoss: false });
    }
    if ([10, 11, 0, 1].includes(m) && f.ewes > 30 && this.chance(0.03)) {
      const n = 2 + Math.floor(this.rand() * 5);
      f.ewes -= n;
      this.addLoss("livestock", "lightning", "Lightning strike", `A summer storm killed ${n} cows sheltering along a fence line.`, n * this.ewePrice() * 0.96, { payLoss: false });
    }
    if ([11, 0, 1, 2].includes(m) && rain > RAIN_MEAN[m] * 1.3 && f.ewes > 30 && this.chance(0.14)) {
      const n = 2 + Math.floor(this.rand() * 6), treat = f.ewes * 9;
      f.ewes -= n;
      this.pay("Treating the herd for three-day sickness", "xStock", treat);
      this.addLoss("livestock", "disease", "Three-day sickness", `A wet, humid month brought mosquitoes and three-day sickness. ${n} cows went down and did not get up, and treating the herd cost $${Math.round(treat).toLocaleString("en-AU")}.`, n * this.ewePrice() * 0.96, { payLoss: false });
    }
  }
};

// js/linked/words.js
var PHRASES = [
  // DSE is the grazing unit used for cattle as well as sheep, so it keeps its name and says what a cow counts for.
  ["dry sheep equivalents (DSE)", "DSE, the standard grazing unit (a cow counts as about ten)"],
  ["dry sheep equivalents", "DSE"],
  // The district: Queensland bodies, Darling Downs country and seasons in place of the Riverina's.
  ["Seasonal climate outlook, Riverina district", "Seasonal climate outlook, Darling Downs district"],
  ["Riverina region, pest animal programme", "Darling Downs, pest animal programme"],
  ["Local Land Services", "Biosecurity Queensland"],
  ["Every New South Wales employer", "Every Queensland employer"],
  ["every employer in New South Wales", "every employer in Queensland"],
  ["SALTBUSH COUNTRY", "BRIGALOW COUNTRY"],
  ["open plain, bluebush and red sandhills to the north", "black-soil plain and brigalow scrub to the north"],
  ["cover bought at April sowing is cheaper", "cover bought at May sowing is cheaper"],
  ["and sorghum from October to December.", "sorghum from October to December, and cotton in October and November."],
  ["Runs three headers from Griffith to the Victorian border. Sleeps in the cab in November.", "Runs three headers from the Downs to the border rivers. Sleeps in the cab in November."],
  ["Parts are coming from Melbourne.", "Parts are coming from Toowoomba."],
  ["Wool broker", "Livestock agent"],
  ["Yarran Wool Brokers", "Dalby Livestock Agents"],
  ["Has classed wool on every board in the valley. Knows the buyers in Melbourne by first name.", "Has sold cattle through every saleyard on the Downs. Knows the meatworks buyers by first name."],
  [
    "The sheep year: rams join the ewes in March, lambs arrive in August, shearing is in September, older ewes are culled each February, and unsold lambs go to market in April.",
    "The cattle year: the bulls go in with the cows in November, calves arrive in August and are branded in October, older cows are culled each February, and the weaners go to market in April."
  ],
  [
    "Each April, ewe lambs are kept as replacements up to this target and the rest are sold. Keeping lambs means less cash now and more ewes, wool and lambs later.",
    "Each April, heifers are kept as replacements up to this target and the rest of the weaners are sold. Keeping heifers means less cash now and more cows and calves later."
  ],
  ["Keep enough ewe lambs to hold the flock at", "Keep enough heifers to hold the herd at"],
  ["Lambs are too young to sell until November.", "Calves are too young to sell until November."],
  ["Winter sowing opens. Unsold lambs sold as hoggets", "Cotton picking. Weaners sold, heifers kept"],
  ["Bureau update. Last month for rainfall cover", "Bureau update. Winter sowing opens. Last month to buy rainfall cover"],
  ["Last winter sowing month. Financial year ends 30 June", "Financial year ends 30 June"],
  ["Insurance renews. Award wages rise", "Insurance renews. Last winter sowing month. Award wages go up"],
  ["Shearing and the wool sale", "Frost watch on flowering crops"],
  ["Barley and canola harvest. Sorghum sowing opens", "Barley and chickpea harvest. Branding. Sorghum and cotton sowing opens"],
  ["Last sorghum sowing month. Bushfire season starts", "Last sorghum sowing month. Storm season"],
  ["Older ewes culled. Bushfire season", "Older cows culled. Sorghum filling"],
  ["Bushfire season", "Storm season"],
  ["go in from April to June", "go in from May to July"],
  ["April to June for sowing, August for lambing, September for shearing", "May to July for sowing, August for calving, October for branding"],
  ["Harvest and lamb sales bring the cash back", "Harvest and the weaner sale bring the cash back"],
  ["Lambing starts in August", "Calving starts in August"],
  ["Lambs add value as they are born and grow", "Calves add value as they are born and grow"],
  ["Last month to sell lambs before the April hogget sale", "Last month to sell early before the April weaner sale"],
  ["There are 1,600 Merino ewes on Top Hill and Stony Rise", "There are 70 Droughtmaster cows on Stony Rise"],
  ["1,600 Merino ewes", "70 Droughtmaster cows"],
  ["Merino flock, non-mulesed", "Droughtmaster herd"],
  ["Merino flock, mulesed", "Droughtmaster herd"],
  ["Wool, greasy", "Cattle, liveweight"],
  ["Greasy wool is", "Heavy steers are making"],
  ["Sold at shearing", "Sold over the scales"],
  ["trade lambs made", "weaner steers made"],
  ["Lamb, at the saleyards", "Weaner, at the saleyards"],
  ["Wool sales", "Other stock income"],
  ["Shearing and animal health", "Animal health and branding"],
  ["Animal health, shearing", "Animal health, branding"],
  ["Shearers booked for the end of the month", "The vet is booked for the end of the month"],
  ["Swallows are back in the woolshed", "Swallows are back in the machinery shed"],
  ["A contract shearer was badly hurt when a rotten woolshed floorboard gave way", "A contract musterer was badly hurt when a rotten rail in the cattle yards gave way"],
  ["the loading ramp at the woolshed", "the loading ramp at the cattle yards"],
  ["[Sheep bleating", "[Cattle lowing"],
  ["Sheep lost in the fire", "Cattle lost in the fire"],
  ["Parts are coming from Melbourne", "Parts are coming from Brisbane"],
  ["The Yarran Valley Advocate", "The Northern Downs Advocate"],
  ["Fourteen hundred hectares of the Yarran Valley", "Fourteen hundred hectares of the Darling Downs"],
  ["the Yarran Valley", "the Dalby district"],
  ["Yarran Valley", "Dalby district"],
  ["Yarran branch", "Dalby branch"],
  ["Yarran", "Dalby"],
  ["across the valley", "across the Downs"],
  ["in the valley", "on the Downs"],
  ["over the valley", "over the Downs"],
  ["the valley", "the district"],
  ["High oil", "Large seed"],
  ["Low oil", "Small seed"],
  ["CAN1", "CHKP1"],
  ["spring lambs", "spring calves"],
  ["lamb prices", "cattle prices"],
  ["lamb sales", "cattle sales"],
  ["lamb survival", "calf survival"],
  ["Lamb survival", "Calf survival"],
  ["Lambs come in August, and shearing and the wool sale are in September. Sell the lambs in", "Calves come in August and are branded in October. Sell weaners early in"],
  ["stock lamb and", "cows calve and"],
  ["Winter sowing opens in April.", "Winter sowing opens in May."],
  ["Last sowing in June.", "Last sowing in July."],
  ["Fire season. Hot, dry and long.", "Storm season. Hot and humid, and the sorghum fills."],
  ["kept for wool and lambs", "kept for beef: calves each spring, weaners sold each autumn"],
  ["60 to 180 ewes", "6 to 20 cows"],
  ["10 to 40 sheep", "2 to 6 cattle"],
  ["up to a quarter of the flock", "some of the herd"],
  ["ewe lambs", "heifers"],
  ["Ewe lambs", "Heifers"],
  ["grain, wool and lamb prices", "grain and cattle prices"],
  ["grain and wool prices", "grain and cattle prices"],
  ["Sheep, several crops", "Cattle, several crops"],
  ["feeds sheep", "feeds cattle"],
  ["to sheep", "to cattle"]
];
PHRASES.sort((x, y) => y[0].length - x[0].length);
var WORDS = {
  sheep: "cattle",
  ewes: "cows",
  ewe: "cow",
  lambs: "calves",
  lamb: "calf",
  lambing: "calving",
  flock: "herd",
  flocks: "herds",
  hoggets: "weaners",
  hogget: "weaner",
  merino: "Droughtmaster",
  merinos: "Droughtmasters",
  wool: "beef",
  woolshed: "cattle yards",
  fleece: "coat",
  shearing: "branding",
  shearers: "ringers",
  shearer: "ringer",
  canola: "chickpeas",
  bleating: "lowing",
  bleat: "low"
};
var WORD_RE = new RegExp("\\b(" + Object.keys(WORDS).sort((a, b) => b.length - a.length).join("|") + ")\\b", "gi");
var QUICK = /sheep|fire season|ewe|lamb|flock|hogget|merino|wool|fleece|shear|canola|bleat|yarran|valley|oil\b|CAN1|bushfire|sowing|rainfall cover|award wages|melbourne|riverina|local land|new south wales|saltbush|bluebush|griffith/i;
var cased = (from, to) => from === from.toUpperCase() && from.length > 1 ? to.toUpperCase() : from[0] === from[0].toUpperCase() ? to[0].toUpperCase() + to.slice(1) : to;
function cattleWords(text) {
  if (typeof text !== "string" || !QUICK.test(text)) return text;
  let s = text;
  for (const [a, b] of PHRASES) if (s.includes(a)) s = s.split(a).join(b);
  return s.replace(WORD_RE, (w) => cased(w, WORDS[w.toLowerCase()]));
}

// js/linked/adapter.js
var LINK_VERSION = 2;
var SITE_ID = "kurrajong";
var PX_BASE2 = { ...Object.fromEntries(Object.entries(newState(1).px).map(([k, p]) => [k, p.base])), ...REGION_PX };
var HUB_OWNED_EVENTS = ["fert-spike", "corridor", "bumper", "tariff", "strike", "recession", "oil", "fxslump", "writeoff", "takeover"];
var NEVER = 1e9;
var NORMAL_FARM_SPREAD = 3.4;
var NORMAL_OUTPUT = 125e4;
var hubIndex = (e, k) => e.px[REGION_INDEX[k] || k] ?? 1;
var ENSO = (e) => e > 0.5 ? "elnino" : e < -0.5 ? "lanina" : "neutral";
var num = (x, d) => typeof x === "number" && Number.isFinite(x) ? x : d;
var round = (x, n = 0) => {
  const k = 10 ** n;
  return Math.round(x * k) / k;
};
function readEconomy(snap, world = {}) {
  const n = snap.national || {}, r = snap.region || {}, w = r.weather || {};
  const c = { ...world.commodity || {}, ...snap.commodity || {} };
  const ix = (...keys) => {
    const v = keys.map((k) => c[k]).filter((x) => typeof x === "number");
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length / 100 : 1;
  };
  const [y, mo] = String(snap.date).split("-").map(Number);
  return {
    date: snap.date,
    y,
    m: mo - 1,
    cash: num(n.cash, 3.6),
    cpi: num(n.cpi, 2.5),
    gap: num(n.outputGap, 0),
    aud: num(n.aud, 0.66),
    conf: (num(n.consumerConfidence, 100) + num(r.localConfidence, num(n.consumerConfidence, 100))) / 2,
    wage: num(n.wageGrowth, 3.5),
    award: num(snap.costs?.awardWageStep, null),
    farmRate: num(n.farmRate, num(n.cash, 3.6) + NORMAL_FARM_SPREAD),
    fuel: num(n.fuelPrice, 185),
    px: {
      wheat: ix("wheat"),
      barley: ix("barley"),
      canola: ix("wheat", "barley"),
      sorghum: ix("barley", "barley", "wheat"),
      wool: ix("wool"),
      lamb: ix("lamb"),
      beef: ix("beef"),
      cotton: ix("cotton"),
      urea: ix("lng", "oil")
    },
    rain: clamp2(num(w.rainfallAnomaly, 0), -1, 1),
    soil: num(w.soilMoisture, 0.5),
    fire: num(w.fireDanger, 0),
    enso: num(r.enso, 0),
    shocks: (snap.shocks || []).filter((s) => s.stage === "active").map((s) => ({ id: String(s.id), severity: s.severity || "major" })),
    programs: (snap.policy?.programs || []).slice()
  };
}
function addCotton(S) {
  if (!S.silo.cotton) S.silo.cotton = { t: 0, v: 0, prem: 0 };
  if (!S.harvestPolicy.cotton) S.harvestPolicy.cotton = "sell";
  if (!S.px.cotton) S.px.cotton = { base: PX_BASE2.cotton, shock: 0 };
  for (const h of S.hist) if (h.cotton == null) h.cotton = Math.round(PX_BASE2.cotton / (S.macro.fx || 0.67) - 32);
}
var balesText = (t) => t.replace(/([\d,]+) t cotton \(([\d.]+) t\/ha\), SOR1/, (_, tt, y) => `${Math.round(+tt.replace(/,/g, "") / BALE_T).toLocaleString("en-AU")} bales of cotton (${(+y / BALE_T).toFixed(1)} bales/ha)`);
var LinkedGame = class extends Game {
  constructor(S) {
    applyRegion();
    super(S);
    addCotton(this.S);
  }
  baseBasis(...a) {
    return super.basis(...a);
  }
  // The price history the markets tab charts: the standalone game records its own four crops, so add cotton.
  snapshot(R) {
    super.snapshot(R);
    const h = this.S.hist[this.S.hist.length - 1];
    if (h) h.cotton = this.price("cotton");
  }
  baseRotF(...a) {
    return super.rotF(...a);
  }
  baseExpYield(...a) {
    return super.expYield(...a);
  }
  basePerils(...a) {
    return super.perils(...a);
  }
  get linked() {
    return true;
  }
  // A linked farm has no last month: it runs for as long as the hub does.
  get gameMonths() {
    return Infinity;
  }
  year(t = this.S.t) {
    return this.S.link.y0 + Math.floor((2 + t) / 12);
  }
  /** The hub month this farm is about to play, as "2027-03". */
  get nextDate() {
    return `${this.year()}-${String(this.moy() + 1).padStart(2, "0")}`;
  }
  setEconomy(eco) {
    if (eco.date !== this.nextDate) throw new Error(`The farm is at ${this.nextDate} but was handed the economy for ${eco.date}.`);
    this.S.link.eco = eco;
  }
  /**
   * Show the economy of the month about to be played. Between months the farm's own figures are last month's, so
   * the page asks the hub for this month's and the cash rate, inflation and dollar on screen match the map. The
   * figures the month was last stepped with are kept in link.prev, so the month step still reports what changed.
   * Returns true if anything on screen moved. Only the page calls this: a farm the hub runs itself never does.
   */
  previewEconomy(eco) {
    const S = this.S, M = S.macro, L = S.link;
    if (!eco || eco.date !== this.nextDate || S.over) return false;
    const fx = clamp2(eco.aud, 0.4, 1.1);
    if (M.cash === eco.cash && M.infl === eco.cpi && M.fx === fx) return false;
    if (!L.prev) L.prev = { cash: M.cash, fx: M.fx };
    M.cash = eco.cash;
    M.infl = eco.cpi;
    M.fx = fx;
    return true;
  }
  // ---------- Economy in ----------
  loanRate(l) {
    if (l.fixed && l.fixed.until > this.S.t) return l.fixed.rate;
    const e = this.S.link.eco, stress = e ? clamp2(e.farmRate - e.cash - NORMAL_FARM_SPREAD, -0.5, 4) : 0;
    return this.S.macro.cash + l.margin + stress;
  }
  macroStep(m) {
    const S = this.S, M = S.macro, L = S.link, e = L.eco;
    const cash0 = L.prev ? L.prev.cash : M.cash, fx0 = L.prev ? L.prev.fx : M.fx;
    delete L.prev;
    M.infl = e.cpi;
    M.gap = e.gap;
    M.conf = e.conf;
    M.cash = e.cash;
    M.fx = clamp2(e.aud, 0.4, 1.1);
    const fuelMove = L.fuel ? e.fuel / L.fuel - 1 : 0;
    L.fuel = e.fuel;
    M.costIdx *= 1 + M.infl / 1200 + 0.12 * clamp2(fuelMove, -0.2, 0.2) + (S.mods.fuelShock > S.t ? 6e-3 : 0);
    L.level *= 1 + M.infl / 1200;
    if (Math.abs(M.cash - cash0) > 1e-3 && S.t > 0) {
      const up = M.cash > cash0;
      this.news(`The Reserve Bank ${up ? "raised" : "cut"} the cash rate to ${M.cash.toFixed(2)}%. Inflation is running at ${M.infl.toFixed(1)}%.`);
      this.learnAll(["cash-rate", "inflation"]);
      if (up) this.learn("interest-rate-risk");
    }
    if (Math.abs(M.fx - fx0) > 0.022 && S.t > 0) {
      this.news(`The Australian dollar ${M.fx > fx0 ? "jumped" : "slid"} to US${M.fx.toFixed(3)}, ${M.fx > fx0 ? "trimming" : "lifting"} local grain and cattle prices.`);
      this.learn("exchange-rate");
    }
    const grainIdx = (this.usd("wheat") / PX_BASE2.wheat + this.usd("canola") / PX_BASE2.canola + this.usd("wool") / PX_BASE2.wool) / 3;
    M.landIdx *= 1 + 26e-4 + 0.02 * (grainIdx - 1) / 12 - 12e-4 * (M.cash - 3.6) + 4e-3 * this.gauss() - (S.mods.drought > S.t ? 2e-3 : 0);
    if (m === 6 && S.t > 1) {
      const rise = Math.round(clamp2(e.award ?? e.wage, 0, 9) * 4) / 4;
      M.wageIdx *= 1 + rise / 100;
      this.news(`The annual wage review lifted award wages ${rise.toFixed(2)}% from 1 July.`);
      if (rise < M.infl) this.learn("real-nominal");
    }
  }
  pricesStep() {
    const S = this.S, L = S.link, e = L.eco;
    for (const k in S.px) {
      L.local[k] = Math.exp(0.8 * Math.log(L.local[k] || 1) + 0.015 * this.gauss());
      const p = S.px[k];
      p.base = PX_BASE2[k] * hubIndex(e, k) * L.level * (S.mods["trend_" + k] || 1) * L.local[k];
      p.shock *= 0.9;
      if (Math.abs(p.shock) < 4e-3) p.shock = 0;
    }
    if (S.mods.drought > S.t) S.px.lamb.shock = Math.min(S.px.lamb.shock, -0.12);
  }
  // ---------- Season in ----------
  monthRain(m) {
    const S = this.S, t = S.t, e = S.link.eco;
    return Math.round(RAIN_MEAN[m] * Math.exp(0.8 * e.rain - 0.09) * Math.exp(0.22 * this.gauss() - 0.024) * (S.mods.dryspell > t ? 0.45 : 1) * (S.mods.wetspell > t ? 1.7 : 1));
  }
  setEnso() {
    const S = this.S, e = S.link && S.link.eco;
    if (!e) return super.setEnso();
    S.climate.enso = ENSO(e.enso);
    const truth = S.climate.enso, noise = () => this.rand() * 0.2;
    const el = truth === "elnino" ? 0.45 + noise() : 0.12 + noise() * 0.8, la = truth === "lanina" ? 0.45 + noise() : 0.12 + noise() * 0.8;
    S.climate.forecast = { el: Math.min(el, 0.9), la: Math.min(la, 0.9), issued: S.t, sharp: false };
    S.insRate = 0.027;
    this.learnAll(["expected-value"]);
  }
  /** Carry the hub's season and shocks into the farm before the month runs. */
  beforeMonth() {
    const S = this.S, L = S.link, e = L.eco, t = S.t;
    S.climate.enso = ENSO(e.enso);
    const live = {};
    for (const s of e.shocks) {
      live[s.id] = 1;
      const fresh = !L.shocks[s.id];
      if (/drought/.test(s.id)) S.mods.dryspell = Math.max(S.mods.dryspell || 0, t + 1);
      else if (/flood|cyclone/.test(s.id)) S.mods.wetspell = Math.max(S.mods.wetspell || 0, t + 1);
      else if (/bushfire|fire/.test(s.id)) {
        if (fresh && !S.ev.pending.includes("fire")) S.ev.pending.push("fire");
      } else if (/port|strike/.test(s.id)) S.mods.portStrike = Math.max(S.mods.portStrike || 0, t + 1);
      else if (/barley|trade_ban|china_trade/.test(s.id)) S.mods.barleyTariff = Math.max(S.mods.barleyTariff || 0, t + 1);
    }
    L.shocks = live;
  }
  // ---------- The month ----------
  advance() {
    const S = this.S, L = S.link;
    if (!L.eco || L.eco.date !== this.nextDate) throw new Error(`The farm needs the economy for ${this.nextDate} before it can play the month.`);
    this.beforeMonth();
    const R = super.advance();
    for (const p of S.paddocks) if (p.crop && p.crop.type === "canola" && p.crop.n < 90) p.crop.n = 90;
    R.news = R.news.map(cattleWords);
    for (const it of R.items) it.text = balesText(cattleWords(it.text));
    R.link = buildReport(this, R);
    L.last = R.link;
    if (S.ledger.years.length > 12) S.ledger.years.splice(0, S.ledger.years.length - 12);
    return R;
  }
};
var SKIP = /^(Opening balances|Closing entries|Reversal of growing|Growing crops carried)/;
function monthFlows(g, t) {
  const f = { production: 0, receipts: 0, stockSales: 0, stockBought: 0, suppliers: 0, capex: 0, taxPaid: 0, borrowed: 0, repaid: 0, insurance: 0, harvest: {}, wool: 0 };
  for (const e of g.S.ledger.journal) {
    if (e.t !== t || SKIP.test(e.d)) continue;
    const cash = (e.l.find(([a]) => a === "cash") || [0, 0])[1], other = (e.l.find(([a]) => a !== "cash") || [""])[0];
    for (const [a, v] of e.l) {
      if (a === "revCrop" || a === "revWool" || a === "revShop" || a === "revOther") f.production += -v;
      if (a === "revWool") f.wool += -v;
    }
    const hv = /^Harvested (\d+) t (\w+)/.exec(e.d);
    if (hv) f.harvest[hv[2]] = (f.harvest[hv[2]] || 0) + +hv[1];
    if (!cash) continue;
    const ty = ACCT[other] ? ACCT[other][0] : "";
    if (other === "livestock") {
      if (cash > 0) f.stockSales += cash;
      else f.stockBought += -cash;
    } else if (other === "loans") {
      if (cash > 0) f.borrowed += cash;
      else f.repaid += -cash;
    } else if (other === "taxPay") f.taxPaid += -cash;
    else if (["mach", "bld", "land"].includes(other)) f.capex += -cash;
    else if (other === "revIns") f.insurance += cash;
    else if (cash > 0 && (ty === "R" || other === "grain" || other === "recv") && other !== "revInt") f.receipts += cash;
    else if (cash < 0 && ty === "X" && !["xWages", "xInt", "xTax"].includes(other)) f.suppliers += -cash;
  }
  return f;
}
function headlineFor(g, R, f) {
  const S = g.S, name = S.farmName, n = (x) => Math.round(x).toLocaleString("en-AU");
  if (S.ended === "receivership") return `${name} goes into receivership`;
  if (R.events.includes("fire")) return `Fire on the ridge at ${name}`;
  if (R.events.includes("flood")) return `The creek breaks its banks at ${name}`;
  if (R.news.some((x) => /drought-declared/.test(x))) return `Drought declared around ${name}`;
  if (R.news.some((x) => /drought declaration has been lifted/.test(x))) return `The drought breaks at ${name}`;
  const crops = Object.entries(f.harvest).sort((a, b) => b[1] - a[1]);
  if (crops.length && crops[0][1] >= 150) return `${name} brings in ${n(crops.reduce((s, c) => s + c[1], 0))} t of ${crops.map((c) => CROPS[c[0]] ? CROPS[c[0]].name.toLowerCase() : c[0]).join(" and ")}`;
  if (R.m === 3 && f.stockSales > 6e4) return `${name} sends its weaners to the ${REGION.town} saleyards for $${n(f.stockSales)}`;
  return null;
}
function describe(g) {
  const S = g.S, inGround = {};
  for (const p of S.paddocks) if (p.crop) inGround[p.crop.type] = (inGround[p.crop.type] || 0) + g.meta(p.id).ha;
  return {
    date: g.nextDate,
    farmName: S.farmName,
    over: !!S.over,
    ended: S.ended,
    cash: round(S.cash),
    debt: round(g.totalDebt()),
    netWorth: round(g.netWorthMarket()),
    equityRatio: round(g.equityRatio(), 3),
    landValue: round(g.landMarket()),
    mortgageRate: round(g.loanRate(S.loans.find((l) => l.id === "mortgage") || { margin: 2.55 }), 2),
    stock: { breeders: S.flock.ewes, young: S.flock.lambs, kind: "cattle", breederName: "Breeding cows", youngName: S.flock.lambAge >= 6 ? "Weaners" : "Calves", value: round(g.flockValue()) },
    grainStored: round(GRAINS.reduce((s, c) => s + S.silo[c].t, 0)),
    inGround: Object.entries(inGround).map(([c, ha]) => ({ crop: CROPS[c].name, ha })),
    pastureHa: g.active().filter((p) => p.use === "pasture").reduce((s, p) => s + g.meta(p.id).ha, 0),
    farmedHa: g.farmedHa(),
    staff: 1 + S.staff.farmhand + S.staff.agronomist + S.staff.manager,
    drought: S.mods.drought > S.t,
    enso: S.climate.enso,
    dam: round(S.climate.dam, 2),
    prices: { wheat: round(g.price("wheat")), barley: round(g.price("barley")), sorghum: round(g.price("sorghum")), chickpeas: round(g.price("canola")), cottonBale: round(g.price("cotton") * BALE_T), cattleKg: round(g.woolPrice(), 2), weaner: round(g.lambPrice()), cow: round(g.ewePrice()) },
    region: REGION
  };
}
function buildReport(g, R) {
  const S = g.S, L = S.link, f = monthFlows(g, R.t);
  const output = f.production + f.stockSales - f.stockBought;
  L.out.push(round(output / L.level));
  if (L.out.length > 24) L.out.shift();
  const year = L.out.reduce((a, b) => a + b, 0) * 12 / L.out.length;
  const activity = L.out.length < 12 ? 0 : clamp2(year / NORMAL_OUTPUT - 1, -1, 1);
  const casual = Math.round((R.wages - 5500 - S.staff.farmhand * 5600 * S.macro.wageIdx - S.staff.agronomist * 1900 - S.staff.manager * 5100 * S.macro.wageIdx) / (7200 * S.macro.wageIdx));
  const report = {
    v: LINK_VERSION,
    subgame: SITE_ID,
    date: `${g.year(R.t)}-${String(R.m + 1).padStart(2, "0")}`,
    month: MONTHS_LONG[R.m],
    activity: round(activity, 3),
    output: { value: round(output), receipts: round(f.receipts + f.stockSales), yearValue: round(year * L.level), volume: { grainT: Object.fromEntries(Object.entries(f.harvest).map(([c, t]) => [c === "canola" ? "chickpeas" : c, t])), cattleSold: round(f.stockSales) } },
    jobs: { staff: 1 + S.staff.farmhand + S.staff.agronomist + S.staff.manager, casual: Math.max(0, casual) },
    spending: { local: round(f.suppliers + f.stockBought), wages: round(R.wages), capex: round(f.capex) },
    finance: { cash: round(S.cash), debt: round(g.totalDebt()), borrowed: round(f.borrowed), interestPaid: round(R.interest || 0), netWorth: round(g.netWorthMarket()), equityRatio: round(g.equityRatio(), 3), defaulted: S.ended === "receivership" },
    taxes: { company: round(f.taxPaid) },
    weather: { rain: R.weather.rain, normal: R.weather.mean, drought: S.mods.drought > S.t },
    profit: round(R.profitM || 0),
    story: { events: R.events.slice(), news: R.news.slice(0, 6) },
    requests: S.loans.some((l) => l.id === "drought" && !L.claimed.drought) ? [{ type: "claim_program", program: "drought_support", amount: 4e5 }] : [],
    status: describe(g)
  };
  if (report.requests.length) L.claimed.drought = true;
  const h = headlineFor(g, R, f);
  if (h) report.headline = h;
  return report;
}
var canOpen = (eco) => eco.m === 2;
function openFarm({ seed = 20270301, name = "Kurrajong Downs", economy }) {
  if (!canOpen(economy)) throw new Error("A linked farm opens its books in March.");
  const S = newState(seed, name);
  addCotton(S);
  S.link = { v: LINK_VERSION, y0: economy.y, eco: economy, fuel: economy.fuel, level: 1, local: {}, shocks: {}, out: [], claimed: {}, last: null, pilot: {} };
  const g = new LinkedGame(S), M = S.macro;
  M.cash = economy.cash;
  M.infl = economy.cpi;
  M.gap = economy.gap;
  M.conf = economy.conf;
  M.fx = clamp2(economy.aud, 0.4, 1.1);
  for (const k in S.px) {
    S.link.local[k] = 1;
    S.px[k].base = PX_BASE2[k] * hubIndex(economy, k);
  }
  S.flock.ewes = S.flock.target = OPENING_COWS;
  for (const id in OPENING_CROPPED) {
    const p = S.paddocks.find((x) => x.id === id);
    if (p) Object.assign(p, { use: "fallow" }, structuredClone(OPENING_CROPPED[id]));
  }
  g.openingBooks();
  g.setEnso();
  S.newConcepts = [];
  for (const id of [...HUB_OWNED_EVENTS, ...REGION_BLOCKED_EVENTS]) S.ev.cooldown[id] = NEVER;
  S.tut = { on: false, i: 0, tips: {}, tour: false };
  return g;
}
function loadFarm(S) {
  if (!S || !S.link) throw new Error("This is not a linked Kurrajong Downs save.");
  if (S.link.v > LINK_VERSION) throw new Error("This farm was saved by a newer version of the game.");
  if (S.link.v < 2) throw new Error("This farm was saved before it moved to the Darling Downs. It cannot be carried over.");
  return new LinkedGame(typeof structuredClone === "function" ? structuredClone(S) : JSON.parse(JSON.stringify(S)));
}
function stepFarm(g, economy, { autopilot = true } = {}) {
  g.setEconomy(economy);
  if (g.S.over) return g.S.link.last;
  if (autopilot) pilotBefore(g);
  const R = g.advance();
  if (autopilot) pilotAfter(g, R);
  return R.link;
}
Object.defineProperties(LinkedGame.prototype, Object.getOwnPropertyDescriptors(CattleMethods));
export {
  LINK_VERSION,
  LinkedGame,
  NORMAL_OUTPUT,
  REGION,
  SITE_ID,
  canOpen,
  cattleWords,
  describe,
  loadFarm,
  monthFlows,
  openFarm,
  pilotAfter,
  pilotBefore,
  readEconomy,
  stepFarm
};
