// Bullwaddy Station, linked simulation. Built from woeman/nt-station by tools/build-linked.mjs. Do not edit here.

// js/concepts.js
var CONCEPTS = {
  "price-taker": ["Economics", "Price taker", "A business too small to influence the market price simply accepts it. In a perfectly competitive market, selling more does not push the price down for you.", "Even 3,000 steers on the boat do not move the Darwin price. It follows the world beef price and the exchange rate, and you choose only when and where to sell."],
  "supply-shock": ["Economics", "Supply shocks", "A sudden change in how much can be produced shifts the supply curve, moving the equilibrium price and quantity.", "Drought in western Queensland floods the saleyards and cuts store prices by about a fifth, even in a year when your own wet was fine. A failed wet on the Barkly does the same to your own herd."],
  "diminishing-returns": ["Economics", "Diminishing marginal returns", "Adding more of one input while others stay fixed eventually adds less and less extra output.", "Dry-season urea lifts weight gain by about 6 kg a month for $1.90 an adult equivalent. Adding wet-season phosphorus lifts it only about 4 kg more in the wet, for $3.10 a month all year."],
  "marginal-analysis": ["Economics", "Marginal analysis (MR = MC)", "Profit is maximised by expanding an activity until the extra revenue from one more unit equals its extra cost.", "A new bore costs about $190,000 and opens up roughly 78 square kilometres. Keep drilling in a paddock only while the margin on the extra cattle it carries beats the cost of the next hole."],
  "limiting-factor": ["Economics", "Complementary inputs", "Some inputs only pay off together. Output is held back by whichever one is scarcest, the limiting factor.", "Cattle graze only within about 5 km of water, so grass 15 km from a bore is worth nothing. Water, not grass, is the limit until you drill."],
  "opportunity-cost": ["Economics", "Opportunity cost", "The value of the best alternative you give up when you make a choice.", "Holding feeder steers through another wet is not free. You give up the sale cheque now, and the grass they eat could have fed breeders or paid agistment from a Queensland grazier."],
  "economies-of-scale": ["Economics", "Economies of scale", "Average cost per unit falls as output rises, mainly because fixed costs are spread over more units.", "A road train costs $820,000 whether it carts 2,000 head or 9,000. The more cattle you turn off, the lower the freight on each beast."],
  "externality": ["Economics", "Externalities", "Costs or benefits that fall on people outside a transaction, so the market price ignores them.", "Wild dogs and late dry-season fires ignore fences, so what you do on your lease lands on the neighbours. Early burning that cuts big fires is a positive externality, and carbon credits pay you for part of it."],
  "free-rider": ["Economics", "Free-rider problem", "When people can benefit from something without paying for it, too few choose to contribute and it is under-supplied.", "Aerial dog baiting costs $9 a square kilometre and works only if nearly every station joins in. Each owner is tempted to let the neighbours pay, and if too many do the run is called off."],
  "seasonality": ["Economics", "Seasonal price patterns", "Prices often dip when supply floods in at the same time each year and recover as it is used up.", "Darwin boats pay about 7% above average in April, when cattle are scarce after the wet, and about 5% below by August and September, when every station delivers at once."],
  "income-elasticity": ["Economics", "Income elasticity of demand", "How demand changes as incomes change. Luxury goods rise strongly with income and fall hard in a downturn.", "Beef is a luxury in Indonesia and Vietnam. When incomes there rise, feedlots bid up Darwin prices, and in a recession households trade down from steak to mince and cattle prices sag."],
  "sunk-cost": ["Economics", "Sunk costs", "Money already spent that cannot be recovered. Good decisions compare only future costs and future benefits.", "A dry hole costs about $62,000 and that money is gone. Whether to drill the next site depends only on what the new bore might earn."],
  "cash-rate": ["Macro and trade", "The cash rate", "The central bank's target interest rate for overnight loans between banks. It flows through to the rates on loans and deposits.", "Your pastoral loan is priced at the cash rate plus 2.4 points, and the overdraft at the cash rate plus 4.25. Each Reserve Bank move changes your monthly interest bill."],
  "inflation": ["Macro and trade", "Inflation", "A sustained rise in the general price level, which erodes what each dollar can buy.", "Diesel, parts, wages and freight creep up every month. Unless cattle prices keep pace, your margin per head shrinks."],
  "real-nominal": ["Macro and trade", "Real vs nominal values", "Nominal values are in current dollars. Real values strip out inflation to show true purchasing power.", "If the July wage review lifts award wages less than inflation, your ringers take a real pay cut. With mines hiring, they notice."],
  "exchange-rate": ["Macro and trade", "Exchange rates", "The price of one currency in terms of another. Commodities trade in US dollars, so a weaker Australian dollar raises local prices for exporters.", "Cattle are priced off a US dollar beef price. When the Aussie dollar slides, the same price converts to more Australian dollars per kilo on the Darwin boat."],
  "trade-policy": ["Macro and trade", "Tariffs and market access", "A tariff is a tax on imports. A large importer imposing one can cut an exporter off from a market overnight.", "When Jakarta issues fewer import permits for feeder cattle, Darwin exporters cut their price by about 16% and your steers have fewer buyers."],
  "fiscal-policy": ["Macro and trade", "Fiscal policy", "Government use of spending, taxes and concessions to support the economy or particular industries.", "The instant asset write-off lets you deduct a new bore or road train in one year, and a drought declaration opens concessional loans at 2.75% fixed. Both are aimed straight at producers."],
  "business-cycle": ["Macro and trade", "The business cycle", "Economies alternate between expansions and slowdowns, which shift consumer spending and business confidence.", "In a recession, shoppers trade down to cheaper cuts and beef prices slip for months. Cattle you sell then bring less, even though your grass is fine."],
  "tvm": ["Finance", "Time value of money", "A dollar today is worth more than a dollar in the future, because today's dollar can be invested to earn interest.", "Each investment card discounts its future savings back to today. Solar saves $150,000 a year, but a dollar saved in year 15 is worth far less than one saved now."],
  "amortisation": ["Finance", "Loan amortisation", "Each loan repayment pays the interest owing first, and the rest reduces the principal. Early repayments are mostly interest.", "Your $9.5 million pastoral loan is repaid over 15 years. Each monthly payment splits into interest, which is an expense, and principal, which is not."],
  "npv": ["Finance", "Net present value", "The present value of an investment's future cash flows minus its upfront cost. A positive NPV means it earns more than your cost of capital.", "Each investment card shows its NPV at your borrowing rate. Solar bore pumps cost $680,000 and save about $150,000 a year for 15 years, so the NPV is clearly positive at a 6% loan."],
  "payback": ["Finance", "Payback period", "How many years until cumulative cash benefits repay the upfront cost. Simple, but it ignores the time value of money and anything after payback.", "Solar pumps pay back in about five years but keep saving for fifteen. Payback alone undervalues them. The new quarters never pay back on cash, yet hold your hands."],
  "irr": ["Finance", "Internal rate of return", "The discount rate that makes an investment's NPV exactly zero. Accept if it beats your cost of capital.", "Solar pumps return about 21% a year against a loan costing roughly 6%, so they clear the hurdle easily. The new quarters return only about 6.5%, which barely covers the loan."],
  "working-capital": ["Finance", "Working capital and cash flow timing", "The money tied up in running the business day to day. Costs arrive all year while income can arrive in lumps.", "Wages, fuel and bore running go out every month, but from December to March the roads are cut and no cattle can be sold. The overdraft bridges the wet."],
  "debt-equity": ["Finance", "Debt vs equity", "Debt must be repaid with interest whatever happens. Equity investors share the profits and the risk, and often some control.", "The Harrow fund's cash never has to be repaid, but it takes 20% of your after-tax profit every September, for good."],
  "leverage": ["Finance", "Leverage", "Using borrowed money to fund assets. It magnifies returns on equity in good years and losses in bad ones.", "Loan repayments stay fixed while a failed wet cuts cattle numbers and weakens the lease value. The more you owe, the faster your equity ratio falls toward the bank's 50% line."],
  "hedging": ["Finance", "Forward contracts and hedging", "A forward contract fixes a price today for delivery later, trading away upside to cut price risk.", "Contract at least 100 feeder steers to the exporter for an April to October boat at a fixed price. If prices crash you are protected, but if you cannot fill the boat you pay a washout."],
  "diversification": ["Finance", "Diversification", "Combining activities whose results do not move together reduces the variability of the whole.", "When a live export suspension shuts Darwin, a station that can also sell stores to Queensland or cull cows to the meatworks, and earns agistment or carbon income, is not caught all at once."],
  "interest-rate-risk": ["Finance", "Fixed vs variable rates", "A fixed rate buys certainty about repayments. You win if rates rise, and lose if they fall.", "The bank offers to fix your pastoral loan for three years. That protects you if the Reserve Bank keeps raising rates, but you miss out if it cuts."],
  "credit-assessment": ["Finance", "Credit assessment (the five Cs)", "Lenders judge character, capacity to repay, capital, collateral and conditions before they lend.", "Before lending for a bore or a road train, the bank tests that equity is at least 50%, debt is under 60% of the lease value, and interest cover is at least 1.5 times."],
  "covenants": ["Finance", "Loan covenants", "Conditions written into a loan, such as a minimum equity ratio, that the borrower must keep or the lender can act.", "Let your equity ratio slip under 50% and the bank asks for a plan. Below 35% they appoint receivers and the game ends."],
  "counterparty-risk": ["Finance", "Counterparty risk", "The risk that the other party to a deal fails to pay or deliver what they promised.", "A new trader offers 12 cents a kilo extra for your steers on 60-day terms. About one time in six the trader goes into administration and you are left an unsecured creditor."],
  "fmd": ["Finance", "Farm Management Deposits", "An Australian scheme letting primary producers set aside pre-tax income in good years and draw it in bad years, smoothing income and tax.", "Deposit cash after a big sales year to cut that year's tax. You can draw it after 12 months, or at any time once the Barkly is drought-declared, and the withdrawal is taxed then."],
  "lease-buy": ["Finance", "Lease vs buy", "Leasing keeps capital free and adds flexibility. Buying builds equity and may grow in value, but ties up capital and adds debt.", "Lancewood Outstation can be bought on a 20-year loan, or leased for three years at about 4% of its price a year. Leasing keeps your debt light but you must hand the country back."],
  "valuation": ["Finance", "Business valuation", "What a business is worth: its assets at market value, or the present value of its expected future cash flows.", "Meridian Pastoral offers 6% above your market equity. That is only generous if it beats what the station's future profits are worth to you."],
  "double-entry": ["Accounting", "Double-entry bookkeeping", "Every transaction affects at least two accounts, with equal debits and credits, so assets always equal liabilities plus equity.", "Selling steers to the Darwin boat adds cash and removes livestock in the journal, and the road train freight is a separate expense matched against cash."],
  "accrual-cash": ["Accounting", "Profit is not cash", "Accrual accounting records income when earned and expenses when incurred, which rarely lines up with cash moving.", "Calves arrive in January and raise your livestock value and profit, but not a cent of cash arrives until you sell them. A 60-day trader sale books a receivable before the money arrives."],
  "three-statements": ["Accounting", "The three financial statements", "The income statement shows performance over a period, the balance sheet shows position at a point in time, and the cash flow statement shows where cash came from and went.", "Open the ledger at any time to see all three. They are updated every month and closed off on 30 June."],
  "depreciation": ["Accounting", "Depreciation", "Allocating the cost of a long-lived asset over its useful life. It is a real expense that uses no cash in the period.", "Your plant, sheds, new bores and tanks lose book value every month. That is an expense on the income statement but not a cash payment."],
  "biological-assets": ["Accounting", "Biological assets (AASB 141)", "Living animals and plants are measured at fair value less costs to sell. Produce is measured the same way at the point of harvest.", "Your herd is revalued every month using the average cattle price over the past year. A good calving or a price rise shows up as a gain even before a head is sold."],
  "gross-margin": ["Accounting", "Gross margin", "Revenue minus the variable costs of an activity. Producers compare gross margins to choose between enterprises.", "The new-bore card estimates the yearly margin on each extra adult equivalent a water lets you run. It is a gross margin, because overheads such as wages and lease rent are paid either way."],
  "break-even": ["Accounting", "Break-even analysis", "The level of sales, yield or price at which revenue just covers costs, so profit is zero.", "A new bore must carry enough extra cattle each year to repay its roughly $190,000 cost. With one hole in ten dry, the true break-even is a little higher again."],
  "fixed-variable": ["Accounting", "Fixed vs variable costs", "Fixed costs stay the same whatever you produce. Variable costs move with activity.", "Lease rent, wages and insurance arrive every month whether you muster or not. Helicopter hours, freight and supplement only cost money if you use them."],
  "book-market": ["Accounting", "Book value vs market value", "Assets are often carried at historical cost, which can be far from what they would sell for today.", "The pastoral lease sits in the books at cost, but the bank lends against its market value, which is the cattle it can safely carry times the going price per adult equivalent."],
  "closing-entries": ["Accounting", "Closing entries", "At year end, revenue and expense accounts are closed off to retained earnings, so the new year starts from zero.", "Every 30 June the station's books close. The year's profit moves into retained earnings and tax for the year falls due in December."],
  "tax-losses": ["Accounting", "Tax losses carried forward", "A tax loss in one year can be carried forward to reduce taxable income in later profitable years.", "A failed-wet year's loss is carried forward. When a big turn-off year follows, it reduces the taxable profit and your tax bill."],
  "capex-opex": ["Accounting", "Capital vs operating expenditure", "Capital expenditure buys long-lived assets that go on the balance sheet. Operating expenditure is used up now and hits the income statement.", "A new bore or a helicopter is capex, depreciated over years. The diesel it burns and the bore run are opex, expensed straight away."],
  "labour-capacity": ["People", "Labour capacity", "The work a team can do in a period. When demand for work exceeds it, jobs slip or people burn out.", "Mustering, bore runs and trucking all need hands. If the camp is short-handed, cattle are missed in the muster and the risk of injury climbs."],
  "casual-permanent": ["People", "Casual vs permanent staff", "Casual staff cost more per hour, usually a loading of 25% in Australia, but you only pay them when you need them.", "A contract musterer costs $8,800 a month against $5,900 for a station hand, but you pay only for the months you book one, not through the wet."],
  "morale": ["People", "Morale and productivity", "Motivated staff work harder and stay longer. Overwork, unfair pay and unsafe conditions drain morale.", "A camp cook and good quarters lift morale. Overwork pushes it down, and when it drops under about 38 a station hand may catch the mail plane out."],
  "whs": ["People", "Work health and safety", "Employers must provide a safe workplace. Fatigue and machinery are leading causes of farm injuries.", "A short-handed camp working long days in the cattle yards is far likelier to see a ringer hurt. Safety training costs $18,000 and cuts the injury chance by more than half."],
  "turnover": ["People", "Staff turnover costs", "Replacing staff costs recruitment, training and lost output while the role sits empty.", "If a hand quits, you pay about $6,000 in recruitment and fares and run short-handed until the replacement arrives."],
  "make-buy": ["Operations", "Make or buy", "Deciding whether to do something in-house or outsource it, weighing cost, control, timing and risk.", "Own a helicopter and pilot, or hire contract musterers? Owning halves muster costs but adds a pilot on about $118,000 a year, so it pays only with plenty of country to muster."],
  "bottleneck": ["Operations", "Capacity bottlenecks", "The slowest step in a process sets the pace of the whole system.", "When the boat is delayed or the camp is short of hands, mustered cattle wait in the yards. The bottleneck, not the grass, sets how many you can sell."],
  "quality": ["Operations", "Quality grades and premiums", "Buyers pay more for products that meet tighter specifications.", "The Darwin boat pays the best price per kilo but takes only 260 to 350 kg. Steers that grew past 350 kg miss the boat and go east at a lower price."],
  "holding-costs": ["Operations", "Inventory holding costs", "Holding stock costs money: storage, insurance, spoilage risk and the cash tied up in it.", "Held cattle eat grass and carry price risk. Feeder steers held through another wet can grow too heavy for the Darwin boat, and the grass they eat cannot feed other cattle."],
  "supply-chain": ["Operations", "Supply chain disruption", "A break anywhere between producer and customer can stall the whole chain.", "A ship that fails its inspection means no boat loads in Darwin that month. The wet cuts the black-soil roads from December to March, so cattle cannot leave at all."],
  "innovation-adoption": ["Strategy", "Technology adoption", "New technology spreads from innovators to laggards. Early adopters take more risk but may gain an edge.", "Satellite water monitoring costs $230,000 but spots a failed bore the same day, which cuts cattle lost at dry troughs and shortens the bore run."],
  "expected-value": ["Risk and insurance", "Expected value", "The probability-weighted average of all possible outcomes. Good risk decisions weigh both likelihood and size.", "The Bureau's outlook gives, say, a 45% chance of El Nino and a 20% chance of La Nina. It is a forecast, not a certainty, so you plan for the range of wets, not just the likeliest."],
  "insurance": ["Risk and insurance", "Insurance and risk pooling", "Many people pay small premiums into a pool so the few who suffer losses can be paid. You swap an uncertain large loss for a certain small cost.", "Station property cover pays when a fire or storm damages the homestead, sheds, yards or fences. You pay a known premium in July to avoid a possible loss of hundreds of thousands."],
  "moral-hazard": ["Risk and insurance", "Moral hazard", "Once insured, people may take less care, because someone else bears the loss. Insurers counter it by covering only part of the loss.", "Livestock cover excludes cattle that die at a failed water and every claim has an excess, so insuring the herd does not excuse you from checking the bores."],
  "adverse-selection": ["Risk and insurance", "Adverse selection", "When buyers know more about their risk than the insurer, the riskiest buy the most cover. Insurers respond by raising prices when risk is visible.", "Wet-season rainfall cover is priced off the Bureau's outlook. When El Nino looks likely the premium jumps, because those most likely to claim are the ones keenest to buy."],
  "self-insurance": ["Risk and insurance", "Self-insurance", "Carrying a risk yourself, usually by holding reserves, instead of paying an insurer to carry it.", "Livestock and machinery cover are off by default. A cash buffer or a Farm Management Deposit lets you carry that risk and ride out a bad year."],
  "excess": ["Risk and insurance", "Excess (deductible)", "The part of every claim the policyholder pays. A higher excess means a cheaper premium, because the small losses stay with you.", "Raise the station property excess from $25,000 to $75,000 and the premium falls about 18%, but every storm repair under $75,000 is yours to pay."],
  "underinsurance": ["Risk and insurance", "Underinsurance and the average clause", "Insure property for less than it is worth and many policies pay only that same proportion of any claim.", "Insure the buildings and fences for 70% of their value and a $100,000 fire loss pays only $70,000, less the excess."],
  "exclusions": ["Risk and insurance", "Exclusions", "Events a policy specifically does not cover, written into the fine print.", "Station property cover excludes flood unless you add it, so a big flood on Coolibah Creek can leave you with the bill. Livestock cover excludes disease, drought and cattle dying of thirst. Grass is not insurable at all."],
  "ncb": ["Risk and insurance", "No-claims bonus and experience rating", "Insurers reward claim-free years with discounts and load premiums after claims, pricing each customer partly on their own history.", "Each claim-free year takes 10% off property, machinery and livestock premiums, up to 30%. A claim wipes the discount and adds a 20% loading for three years, so a small claim can cost more than it pays."],
  "parametric": ["Risk and insurance", "Parametric (index) insurance", "Cover that pays a set amount when a measured index crosses a trigger, such as rainfall at a weather station, with no loss assessment.", "Wet-season rainfall cover pays for every millimetre the November to March total at the district gauge falls short of 300 mm, up to 170 mm, whether or not your cattle suffered."],
  "basis-risk": ["Risk and insurance", "Basis risk", "The gap between what an index measures and the loss you actually suffer.", "The district gauge can read very differently from your own gauges. Your paddocks can be dry while the gauge catches a storm, and the policy pays nothing."],
  "underwriting-cycle": ["Risk and insurance", "The insurance cycle", "Premiums swing between soft markets, when insurers compete on price, and hard markets after disasters drain their capital.", "After a run of fires, floods and storms, insurers lift prices across the district, even for stations that never claimed. Premiums ease about 4% a month back toward normal."],
  "reinsurance": ["Risk and insurance", "Reinsurance", "Insurance for insurers. They pass part of their catastrophe risk to global reinsurers, whose prices flow through to customers.", "When reinsurers charge more after a bad year somewhere in the world, your station premiums rise at the next July renewal too."],
  "premium-pricing": ["Risk and insurance", "How premiums are priced", "A premium is roughly the expected loss plus a loading for the insurer's costs, capital and profit.", "The Insurance tab shows each policy's expected yearly loss beside its premium. Premiums here carry about a 32% loading, which is the price of certainty."],
  "risk-aversion": ["Risk and insurance", "Risk aversion", "Most people prefer a certain small cost to a small chance of a ruinous loss, even when the gamble is cheaper on average.", "Insurance loses money on average, by design. It earns its keep for losses that would sink you, such as public liability at $20 million, and much less for small ones you could absorb."],
  "loss-ratio": ["Risk and insurance", "Loss ratio", "Claims paid divided by premiums earned. Insurers need it well under 100% to cover their costs and make a profit.", "The Insurance tab shows your own loss ratio: claims paid to you over premiums. Over many years it should sit below 100%, and that gap is what certainty costs."],
  "risk-register": ["Risk and insurance", "Risk registers", "A list of what could go wrong, how likely each risk is and how bad it would be, used to decide what to insure, prevent or simply accept.", "The risk register in the Insurance tab lists every peril on the station, from wildfire and flood to bore failure and duffing, its odds, and which policy, if any, covers it."],
  "compulsory-insurance": ["Law and ethics", "Compulsory insurance", "Some cover is required by law because the cost of going without would fall on other people.", "Every Northern Territory employer must hold workers compensation. It is the one policy you cannot cancel, however tight cash gets."],
  "prepayments": ["Accounting", "Prepaid expenses", "Paying in advance creates an asset that is expensed month by month as the benefit is used up.", "Insurance renews each July and is paid upfront. The ledger moves one twelfth into expenses each month and the rest sits as prepaid insurance."],
  "discretionary": ["Accounting", "Discretionary spending", "Spending that is chosen rather than needed to operate. It earns no return and is the first thing cut in a lean year.", "A new roof colour or a front gate arch costs real money and adds nothing to profit. It is still your station."],
  "contracts": ["Law and ethics", "Contracts are binding", "A contract creates enforceable obligations. If you cannot perform, you usually owe the other party their loss.", "If you cannot fill a boat contract, you pay a washout: the amount the spot price has risen over the contract price on each steer, plus a handling charge."],
  "csr": ["Law and ethics", "Corporate social responsibility", "The idea that businesses should act on their social and environmental impacts, not only legal minimums.", "Cattle dying at a dry trough costs you reputation as well as stock. Joining the baiting run or building a wash-down bay costs money, but buyers, neighbours and your reputation reward it."],
  "natural-capital": ["Law and ethics", "Natural capital", "Natural assets like soil, water and vegetation provide a stream of economic value and can be run down or built up.", "Each paddock has a land condition score. Overgrazing or late fires run it down, so it grows less feed. Spelling country and early burning build it up."],
  "carbon-markets": ["Law and ethics", "Carbon credits", "Tradeable certificates for each tonne of carbon removed from the atmosphere or kept out of it. Projects must keep the carbon stored for decades.", "The government method for savanna burning stops at the 600 mm rainfall line, north of here. The early burning trial earns about $34 a credit each June for scrub, red soil and spinifex country burnt early. Joining costs $60,000 and commits the lease for 25 years."],
  "stakeholders": ["Law and ethics", "Stakeholder theory", "A business affects and depends on many groups beyond its owners: staff, customers, neighbours, community and environment.", "Your reputation score moves when you join the dog baiting run, work with the rangers, or let cattle die. It also feeds into staff morale and your final appraisal."],
  "carrying-capacity": ["Operations", "Carrying capacity", "The number of animals a piece of country can feed year after year without running it down.", "Each paddock grows only so much grass in the wet, and cattle can safely eat about half of it. Stock past that number and the country is eaten out before the next wet, so cattle and land both go backwards."],
  "freight-costs": ["Operations", "Distance and freight", "The cost of getting a product to market comes off the price the producer keeps. The further from market, the lower the price at the gate.", "Freight is about $96 a head to Darwin, $78 to Queensland and $128 to Townsville, before fuel moves it. It comes off every beast you sell, and your own road train cuts it by about 40%."],
  "sovereign-risk": ["Macro and trade", "Sovereign risk", "The risk that a government changes the rules of a market overnight, at home or abroad.", "A live export suspension or a cut to Indonesian import permits can close your best market in a week, and a suspension voids any boat contracts you hold."],
  "biosecurity": ["Risk and insurance", "Biosecurity", "Keeping pests and diseases out protects every producer at once, because one outbreak can close export markets for a whole country.", "Foot-and-mouth in Indonesia makes markets jumpy and the government asks every station to tighten up. A wash-down bay at the grid is cheap next to losing every export market."],
  "pastoral-lease": ["Law and ethics", "Pastoral leases", "Most of northern Australia is Crown land leased to pastoralists. The lease allows grazing, sets conditions on land care and sits alongside native title rights.", "You do not own the country outright. You hold a lease, pay rent on it and must look after it, and a gas explorer can still get access for seismic work, with compensation."]
};
var CONCEPT_COUNT = Object.keys(CONCEPTS).length;

// js/data.js
var STATION_NAME = "Bullwaddy Station";
var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var RAIN_MEAN = [112, 104, 62, 12, 6, 4, 3, 2, 5, 16, 36, 70];
var RAIN_YEAR = RAIN_MEAN.reduce((a, b) => a + b, 0);
var WET_MONTHS = [10, 11, 0, 1, 2];
var ROADS_CUT = [11, 0, 1, 2];
var MUSTER_MONTHS = [3, 4, 5, 6, 7, 8, 9];
var ROUND_OF = (m) => m >= 3 && m <= 6 ? 1 : m >= 7 && m <= 9 ? 2 : 0;
var LAND = {
  mitchell: { name: "Mitchell grass downs", rue: 2, muster: 1, clean: 0.95, fire: 1, burnGain: 0, colour: "#c9b06a" },
  bluebush: { name: "Bluebush swamp and channels", rue: 2.4, muster: 1.15, clean: 0.9, fire: 0.5, burnGain: 0, colour: "#8fa67a" },
  redsoil: { name: "Red soil with buffel grass", rue: 1.65, muster: 1.1, clean: 0.92, fire: 1.2, burnGain: 0.3, colour: "#c2815a" },
  scrub: { name: "Lancewood and bullwaddy scrub", rue: 1, muster: 1.6, clean: 0.78, fire: 1.3, burnGain: 0.8, colour: "#7d8a5c" },
  spinifex: { name: "Spinifex sandplain", rue: 0.68, muster: 1.3, clean: 0.85, fire: 1.8, burnGain: 1, colour: "#d9a55c" }
};
var WATER_KM2 = 78;
var PADDOCKS = [
  { id: "house", name: "House Paddock", km2: 240, land: "mitchell", waters: 3, maxWaters: 3, note: "Homestead, yards and the weaner paddock." },
  { id: "brolga", name: "Brolga Plain", km2: 1150, land: "mitchell", waters: 8, maxWaters: 14, note: "Open black-soil downs. The best breeder country on the place." },
  { id: "seven", name: "Number 7 Bore", km2: 1300, land: "mitchell", waters: 7, maxWaters: 16, note: "Good downs, short of water in the far corners." },
  { id: "coolibah", name: "Coolibah Creek", km2: 900, land: "bluebush", waters: 6, maxWaters: 10, flood: true, note: "Channels and swamps that flood in a big wet and stay green longest." },
  { id: "turkey", name: "Turkey Nest", km2: 1050, land: "redsoil", waters: 5, maxWaters: 12, note: "Red country sown to buffel years ago. Responds fast to rain." },
  { id: "bullwaddy", name: "Bullwaddy", km2: 1400, land: "scrub", waters: 5, maxWaters: 12, note: "Thick scrub. Cattle do well enough but are hard to find." },
  { id: "jumpup", name: "Jump-Up", km2: 760, land: "redsoil", waters: 3, maxWaters: 8, note: "Stony rises along the eastern boundary." },
  { id: "desert", name: "Desert Block", km2: 1600, land: "spinifex", waters: 3, maxWaters: 10, note: "Spinifex and sand to the south. Light carrying country that burns easily." },
  { id: "outstation", name: "Lancewood Outstation", km2: 1900, land: "mitchell", waters: 9, maxWaters: 20, neighbour: true, note: "The block next door, with its own yards and quarters." }
];
var KM2_TOTAL = PADDOCKS.filter((p) => !p.neighbour).reduce((s, p) => s + p.km2, 0);
var CLASSES = {
  breeders: { name: "Breeders", one: "breeder", ae: 1.15, w0: 430 },
  bulls: { name: "Bulls", one: "bull", ae: 1.4, w0: 700 },
  calves: { name: "Calves at foot", one: "calf", ae: 0.2, w0: 90 },
  steers1: { name: "Weaner steers", one: "weaner steer", ae: 0.5, w0: 185, sale: true },
  steers2: { name: "Feeder steers", one: "feeder steer", ae: 0.72, w0: 285, sale: true },
  steers3: { name: "Bullocks", one: "bullock", ae: 1, w0: 440, sale: true },
  heifers1: { name: "Weaner heifers", one: "weaner heifer", ae: 0.48, w0: 175, sale: true },
  heifers2: { name: "Heifers", one: "heifer", ae: 0.68, w0: 265, sale: true }
};
var SALE_CLASSES = ["steers2", "steers3", "heifers2", "steers1", "heifers1", "culls"];
var SALE_NAMES = { steers2: "Feeder steers", steers3: "Bullocks", heifers2: "Surplus heifers", steers1: "Weaner steers", heifers1: "Weaner heifers", culls: "Cull cows" };
var CHANNELS = {
  export: { name: "Live export, Darwin", short: "Darwin boat", freight: 96, km: 1050, spec: [260, 350], note: "Feeder cattle shipped to feedlots in Indonesia and Vietnam. Best price per kilo, strict weight limit, and open only while the boats and permits are." },
  south: { name: "Store sale, Queensland", short: "Queensland stores", freight: 78, km: 900, spec: [150, 520], note: "Trucked east down the Barkly Highway to backgrounders and feedlots. Price follows the southern cattle market." },
  meatworks: { name: "Meatworks, Townsville", short: "Meatworks", freight: 128, km: 1500, spec: [380, 900], note: "Cull cows and heavy bullocks sold over the hooks. Lowest price per kilo, but it takes anything heavy enough." },
  hold: { name: "Hold", short: "Hold", freight: 0, km: 0, spec: [0, 9999], note: "Keep them another season. They put on weight, eat grass and carry price risk." }
};
var EXPORT_SEASON = [1, 1, 1, 1.07, 1.05, 1.01, 0.98, 0.95, 0.95, 0.98, 1.03, 1.05];
var STAFF = {
  hand: { name: "Station hand", key: "hands", wage: 5900, note: "A ringer in the stock camp. Every hand adds a full person of labour, and keep is included." },
  headStockman: { name: "Head stockman", key: "headStockman", wage: 8400, note: "Runs the stock camp. Cleaner musters, better branding and fewer accidents." },
  boreRunner: { name: "Bore runner", key: "boreRunner", wage: 6500, note: "Checks every water twice a week. Without one, broken bores go unnoticed and cattle perish." },
  cook: { name: "Camp cook", key: "cook", wage: 5700, note: "Feeds the camp. Good food is most of morale out here." },
  pilot: { name: "Helicopter pilot", key: "pilot", wage: 9800, note: "Flies the station helicopter. Only worth having if you own one." }
};
var OWNER_PACKAGE = 9500;
var CASUAL_WAGE = 8800;
var SUPP = [
  { name: "None", cost: 0, note: "Cattle live on what the country grows. Cheapest, and they lose weight through the late dry." },
  { name: "Dry-season urea", cost: 1.9, note: "Urea lick from June to November helps cattle digest dry grass, so they hold their weight and more cows get back in calf." },
  { name: "Urea and wet-season phosphorus", cost: 3.1, note: "Adds phosphorus over the wet, when this country is short of it. Best weight gain and branding rate, highest cost." }
];
var INVEST = [
  {
    id: "solar",
    name: "Solar bore pumps",
    cost: 68e4,
    life: 15,
    benefit: 15e4,
    concepts: ["npv", "irr", "capex-opex"],
    desc: "Replace the diesel pump engines on every bore with solar. Cuts the fuel bill and the bore run.",
    assume: "Saves about $330 a month in diesel and servicing on each water."
  },
  {
    id: "telemetry",
    name: "Remote water monitoring",
    cost: 23e4,
    life: 8,
    benefit: 7e4,
    concepts: ["innovation-adoption", "npv"],
    desc: "Tank level sensors and cameras that report by satellite. A failed bore is seen the same day, not at the next bore run.",
    assume: "Fewer cattle lost at failed waters and a shorter bore run."
  },
  {
    id: "yards",
    name: "Steel yards and trap yards",
    cost: 56e4,
    life: 20,
    benefit: 95e3,
    concepts: ["make-buy", "bottleneck", "npv"],
    desc: "Portable panels and spear-gate trap yards on the main waters. Cattle walk in to drink and are drafted without a helicopter.",
    assume: "Mustering costs fall about a quarter and a few sale cattle can be trapped in any dry month."
  },
  {
    id: "roadtrain",
    name: "Own a road train",
    cost: 82e4,
    life: 10,
    benefit: 17e4,
    concepts: ["make-buy", "economies-of-scale", "fixed-variable"],
    desc: "A prime mover and three double-deck trailers. No more waiting on carriers, but it needs a driver and only pays with enough cattle to cart.",
    assume: "Freight falls about 40% on every beast sold. Uses half a station hand in trucking months."
  },
  {
    id: "heli",
    name: "Own a mustering helicopter",
    cost: 54e4,
    life: 10,
    benefit: 12e4,
    concepts: ["make-buy", "economies-of-scale", "capex-opex"],
    desc: "A two-seat mustering helicopter in your own hangar. Needs a pilot on the payroll.",
    assume: "Mustering costs fall by half. The pilot adds about $118,000 a year in wages."
  },
  {
    id: "fencing",
    name: "Subdivision fencing and laneways",
    cost: 94e4,
    life: 25,
    benefit: 11e4,
    concepts: ["natural-capital", "carrying-capacity", "npv"],
    desc: "Split the big paddocks and link them with laneways so country can be spelled over the wet and cattle walked to the yards.",
    assume: "Land condition improves each year, cattle are easier to move and branding lifts a little."
  },
  {
    id: "genetics",
    name: "Herd improvement program",
    cost: 36e4,
    life: 6,
    benefit: 14e4,
    concepts: ["innovation-adoption", "quality"],
    desc: "Fertility-tested polled Brahman bulls, pregnancy testing every breeder and culling the ones that miss.",
    assume: "About four more calves per hundred cows and faster-growing steers."
  },
  {
    id: "quarters",
    name: "New quarters and kitchen",
    cost: 39e4,
    life: 30,
    benefit: 3e4,
    concepts: ["morale", "turnover", "stakeholders"],
    desc: "Air-conditioned rooms, a proper kitchen and a recreation room. People stay when the living is decent.",
    assume: "Higher morale, fewer people leaving mid-season. Hard to price."
  }
];
var BORE_COST = 19e4;
var DRY_HOLE_COST = 62e3;
var DRY_HOLE_ODDS = 0.1;
var POLICIES = {
  property: { name: "Station property", covers: "Fire, storm and lightning damage to the homestead, quarters, sheds, yards, tanks and boundary fences.", excludes: "Flood, unless you add the flood extension. Wear and tear. Grass.", excess: [1e4, 25e3, 75e3], exF: [1.15, 1, 0.82] },
  liability: { name: "Public liability, $20M", covers: "Claims from people you injure or whose property you damage: a fire that gets away, cattle on the highway, a contractor hurt in the yards.", excludes: "Your own employees, who are covered by workers compensation. Deliberate acts." },
  workers: { name: "Workers compensation", covers: "Medical bills and wages for staff hurt at work.", excludes: "Nothing you can opt out of. It is compulsory for every employer in the Northern Territory.", compulsory: true },
  machinery: { name: "Plant and machinery breakdown", covers: "Sudden breakdown of the grader, trucks, generators and bore pumps.", excludes: "Wear and tear and poor maintenance.", excess: [5e3, 2e4], exF: [1.12, 0.9] },
  livestock: { name: "Livestock and transit", covers: "Cattle killed by fire, flood, lightning or a truck rollover, and stock theft.", excludes: "Disease, drought, starvation and cattle that perish at a failed water.", excess: [1e4, 4e4], exF: [1.1, 0.88] }
};
var ACHIEVEMENTS = {
  "first-muster": ["First round", "Finish your first muster."],
  "big-turnoff": ["Big turn-off", "Sell 9,000 head in one financial year."],
  "concepts-15": ["Quick learner", "Discover 15 concepts."],
  "concepts-35": ["Well read", "Discover 35 concepts."],
  "concepts-60": ["Walking almanac", "Discover 60 concepts."],
  "profit-1m": ["Good year", "Make $1 million net profit in a financial year."],
  "nw-100m": ["Hundred million", "Reach $100 million net worth at market value."],
  "brand-70": ["Fertile herd", "Brand 70 calves per hundred breeders."],
  "equity-85": ["Lightly geared", "Reach an equity ratio of 85%."],
  "rep-70": ["Pillar of the Barkly", "Reach a reputation of 70."],
  "waters-60": ["Well watered", "Run 60 working waters."],
  "hedge-win": ["Good hedge", "Deliver a forward contract above the spot price."],
  "drought": ["Failed wet survivor", "Come through a failed wet without forced sales."],
  "safe-year": ["Safe hands", "Go 12 months without an insurance claim or an injury."]
};
var COSMETICS = [
  { id: "roof", name: "Roof colour", ach: "profit-1m", cost: 38e3, desc: "Re-sheet the homestead and workshop roofs.", options: [["galv", "Galvanised", "#9da6a4"], ["red", "Heritage red", "#8d3d2c"], ["ocean", "Deep ocean", "#3f5a6e"], ["woodland", "Woodland grey", "#5e6a61"], ["paperbark", "Paperbark", "#c9b99a"]] },
  { id: "walls", name: "Homestead paint", ach: "nw-100m", cost: 14e3, desc: "Repaint the homestead.", options: [["white", "Station white", "#e2d8c3"], ["cream", "Heritage cream", "#e9d39e"], ["sage", "Sage green", "#9fae8e"], ["charcoal", "Charcoal", "#4a4d4c"]] },
  { id: "ute", name: "Ute colour", ach: "big-turnoff", cost: 5500, desc: "A respray for the bore runner's ute.", options: [["white", "Fleet white", "#e6e2d8"], ["red", "Bulldust red", "#a8312a"], ["ochre", "Outback ochre", "#b8742f"], ["black", "Midnight", "#26292b"]] },
  { id: "sign", name: "Workshop sign", ach: "equity-85", cost: 1800, desc: "Repaint the station brand on the workshop.", options: [["classic", "Cream on green", "#2f3a33", "#e8d6a0"], ["red", "White on red", "#8e2f24", "#f3ede0"], ["steel", "Black on steel", "#b9bfbf", "#1f2322"]] },
  { id: "bales", name: "Hay stack", ach: "first-muster", cost: 0, desc: "Round bales for the weaners stacked by the yards." },
  { id: "kelpie", name: "Dog on the ute", ach: "concepts-15", cost: 1500, desc: "A red cattle dog riding on the ute tray." },
  { id: "mural", name: "Tank mural", ach: "waters-60", cost: 16e3, desc: "A local artist paints the homestead tank with brolgas on the plain." },
  { id: "jacaranda", name: "Poinciana tree", ach: "concepts-35", cost: 600, desc: "Red blooms beside the homestead in the build-up." },
  { id: "arch", name: "Front gate arch", ach: "concepts-60", cost: 9500, desc: "A steel arch over the grid with the station name and brand." },
  { id: "garden", name: "Garden and lawn", ach: "rep-70", cost: 6500, desc: "A watered lawn and bougainvillea around the homestead." },
  { id: "lights", name: "Festoon lights", ach: "brand-70", cost: 900, desc: "Warm lights strung along the verandah, best after dark." },
  { id: "chooks", name: "Chook pen", ach: "hedge-win", cost: 600, desc: "A coop and a few hens scratching about." },
  { id: "swing", name: "Swing at the turkey nest", ach: "drought", cost: 150, desc: "A tyre swing over the homestead dam." },
  { id: "vegies", name: "Vegie patch", ach: "safe-year", cost: 400, desc: "Shade-cloth beds behind the kitchen." }
];

// js/events.js
var $ = (n) => (n < 0 ? "-$" : "$") + Math.round(Math.abs(n)).toLocaleString("en-AU");
var n0 = (n) => Math.round(n).toLocaleString("en-AU");
var ok = [{ label: "Noted" }];
var DRY = [3, 4, 5, 6, 7, 8, 9];
var SCHED = {
  recv(g, d) {
    if (g.rand() < 0.16) {
      g.post("Bad debt: Top End Livestock Traders went into administration", [["xOther", d.amt], ["recv", -d.amt]]);
      g.news(`Top End Livestock Traders collapsed owing you ${$(d.amt)}. Creditors may get a few cents in the dollar, years from now.`);
      g.learn("counterparty-risk");
    } else {
      g.post("Top End Livestock Traders paid its invoice", [["cash", d.amt], ["recv", -d.amt]], "op:receipts");
      g.news(`Top End Livestock Traders paid the ${$(d.amt)} it owed you, on time.`);
    }
  },
  access(g, d) {
    g.earn("Land access compensation", "revOther", d.amt);
  },
  banEnds(g) {
    g.S.px.lx.shock = -0.12;
    g.news("Live export has resumed under new welfare rules. Boats are loading in Darwin again, though buyers are cautious and prices are soft.");
  }
};
var EVENTS = [
  {
    id: "outlook",
    scheduled: true,
    when: (g, m) => m === 7,
    // drawn as August closes, so the card is read on 1 September from: 'Bureau of Meteorology', title: 'Wet season outlook',
    concepts: ["expected-value"],
    body: (g) => {
      const f = g.S.climate.forecast;
      return `The Bureau's first outlook for the coming wet gives a ${Math.round(f.el * 100)}% chance of El Nino (a late, lighter wet) and a ${Math.round(f.la * 100)}% chance of La Nina (an early, heavier one). A firmer call comes in November. Whatever falls between now and March is all the grass you get for a year, so this is the month to decide how many cattle to carry into it. Wet-season rainfall cover is on sale until the end of October.`;
    },
    choices: () => ok
  },
  {
    id: "annual",
    forced: true,
    from: "Your accountant, Priya",
    title: "The books are closed for the year",
    concepts: ["closing-entries", "three-statements"],
    body: (g) => {
      const y = g.S.ledger.prev;
      return `${y.fy} is done. Net profit after tax was ${$(y.is.np)} on revenue of ${$(y.is.rev)}. Operating cash flow was ${$(y.cf.opT)}. You turned off ${n0(y.sold)} head. Tax for the year is ${$(y.tax)}, due in December${y.lossCF > 0 ? `, and you carry ${$(y.lossCF)} of tax losses forward` : ""}.${y.tax > 0 && y.is.pbt < y.taxable - 1 ? ` Tax is worked out on taxable income of ${$(y.taxable)}, not on the profit, because the herd is taxed as it is sold rather than as it grows. The annual report shows the working.` : ""} Return on assets came in at ${(y.ratios.roa * 100).toFixed(1)}%.`;
    },
    choices: () => [{ label: "Open the annual report", act: () => "open:annual" }, { label: "Later" }]
  },
  {
    id: "injury",
    forced: true,
    from: "Your head stockman",
    title: "An accident in the yards",
    concepts: ["whs", "compulsory-insurance", "morale"],
    fire: (g) => {
      g.S.ins.pol.workers.claims.push(g.S.t);
      g.S.ins.lastIncident = g.S.t;
    },
    body: () => `One of the ringers was hit by a gate when a cow charged in the drafting pound, at the end of a run of 14-hour days. The flying doctor took him to Mount Isa with a broken leg. He'll be off for two months. Workers compensation, which every employer must carry, pays his medical bills and most of his wages, but you pay the first week and your premium goes up. NT WorkSafe is asking what fatigue controls the camp has.`,
    choices: () => [
      { label: "Pay for rehab and bring in a safety plan", sub: "Costs $22,000 now, halves future incident risk and cuts the workers comp premium 20%", act: (g) => {
        g.pay("Injury costs and safety review", "xOther", 22e3);
        g.S.staff.training = true;
        g.S.staff.morale += 8;
        g.S.rep += 1;
      } },
      { label: "Cover the minimum", sub: "Costs $6,000, and morale and reputation take a hit", act: (g) => {
        g.pay("Injury costs not covered by workers compensation", "xOther", 6e3);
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
    // Only what can really be sold is offered: the last 500 breeders stay, and nothing leaves while the roads are cut.
    choices: (g) => {
      const n = g.roadsOpen() ? Math.min(1500, g.S.herd.breeders - 500) : 0;
      return [
        ...n >= 100 ? [{ label: `Sell ${n.toLocaleString("en-AU")} breeders and put it against the loan`, sub: `Raises about ${$(n * g.netHead("south", "culls"))} after freight`, act: (g2) => {
          const before = g2.S.cash;
          const r = g2.destock("culls", n, "south");
          if (r) return r;
          g2.repay("mortgage", Math.max(0, g2.S.cash - before));
        } }] : [],
        { label: "Tell Diane you'll trade out of it", sub: n >= 100 ? "No change. Risky if the season turns." : g.roadsOpen() ? "The herd is down to its last breeders, so there are no cows to sell. Risky if the season turns." : "The roads are cut, so no cattle can be sold until they dry. Risky if the season turns." }
      ];
    }
  },
  {
    id: "lxban",
    once: true,
    w: 0.9,
    when: (g, m) => g.S.t > 12 && [4, 5, 6].includes(m),
    from: "Rural Wire",
    title: "Live export suspended",
    concepts: ["sovereign-risk", "trade-policy", "diversification"],
    fire: (g) => {
      const k = 4 + Math.floor(g.rand() * 3);
      g.S.mods.lxBan = g.S.t + 1 + k;
      g.S.px.beef.shock -= 0.1;
      g.S.sched = g.S.sched || [];
      g.S.sched.push({ t: g.S.t + 1 + k, type: "banEnds" });
    },
    body: (g) => `After footage of cattle being mistreated in an overseas abattoir went to air, the federal government has suspended all live cattle exports until every animal can be traced to an approved facility. Nobody knows how long it will last. The boats in Darwin are leaving empty. Hundreds of thousands of northern cattle bred for that market now have nowhere to go but east, and the Queensland store market has already fallen. Feeder steers that sit through the wet will be too heavy for the boats by the time they sail again.`,
    choices: () => [
      // banOff: the sale policy was moved off the boat because of the suspension, so the to-do list can say when Darwin reopens.
      { label: "Switch sale cattle to Queensland now", sub: "A lower price a kilo, in a market that has already fallen, but the grass is saved", act: (g) => {
        for (const c of ["steers2", "heifers2"]) if (g.S.sell[c] === "export") {
          g.S.sell[c] = "south";
          g.S.ev.flags.banOff = 1;
        }
        return "Sale cattle will go east at the next muster.";
      } },
      { label: "Hold them and wait for the boats", sub: "They eat grass and get heavier while you wait", act: (g) => {
        for (const c of ["steers2", "heifers2"]) if (g.S.sell[c] === "export") {
          g.S.sell[c] = "hold";
          g.S.ev.flags.banOff = 1;
        }
        g.learn("holding-costs");
      } }
    ]
  },
  {
    id: "permits",
    cool: 22,
    w: 1.1,
    when: (g) => g.S.t > 5 && !(g.S.mods.lxBan > g.S.t),
    from: "Northern Territory Livestock Exporters",
    title: "Jakarta cuts import permits",
    concepts: ["trade-policy", "sovereign-risk", "price-taker"],
    fire: (g) => {
      g.S.px.lx.shock -= 0.16;
    },
    body: (g) => `Indonesia has issued permits for far fewer feeder cattle this quarter, saying it wants to be self-sufficient in beef. Exporters have dropped their Darwin price to $${g.priceKg("export", "steers2").toFixed(2)} a kilo. Permits have been cut and restored before, and it usually lasts a few months.`,
    choices: () => ok
  },
  {
    id: "asiaboom",
    cool: 20,
    w: 1,
    when: (g) => g.S.t > 4 && !(g.S.mods.lxBan > g.S.t),
    from: "Rural Wire",
    title: "Boats can't find enough cattle",
    concepts: ["income-elasticity", "supply-shock"],
    fire: (g) => {
      g.S.px.lx.shock += 0.14;
    },
    body: (g) => `Rising incomes in Indonesia and Vietnam are lifting beef demand, and a new feedlot buyer has entered the market. Exporters are short of cattle and have lifted the Darwin price to $${g.priceKg("export", "steers2").toFixed(2)} a kilo. A forward contract would lock some of it in.`,
    choices: () => ok
  },
  {
    id: "noboats",
    cool: 14,
    w: 0.9,
    when: (g, m) => [4, 5, 6, 7, 8].includes(m) && !(g.S.mods.lxBan > g.S.t),
    from: "Your exporter's agent",
    title: "The boat is delayed",
    concepts: ["supply-chain", "bottleneck"],
    fire: (g) => {
      g.S.mods.noBoats = g.S.t + 2;
    },
    body: () => "The ship booked for next month has failed its inspection in Singapore and won't load in Darwin until it is fixed. Nothing goes on the water next month. Cattle mustered for the boat will have to go back to the paddock, go east, or wait in the export yards at your cost.",
    choices: () => ok
  },
  {
    id: "southdry",
    cool: 26,
    w: 0.9,
    when: (g) => g.S.t > 6,
    from: "Rural Wire",
    title: "Queensland is destocking",
    concepts: ["supply-shock", "price-taker"],
    fire: (g) => {
      g.S.mods.southDry = g.S.t + 8;
      g.S.px.beef.shock -= 0.08;
    },
    body: () => "Drought across western Queensland has saleyards full and meatworks booked out for weeks. Nobody down there is buying store cattle, and the price for anything trucked east has fallen about a fifth. The Darwin boats don't care what the weather is doing in Longreach.",
    choices: () => ok
  },
  {
    id: "southwet",
    cool: 26,
    w: 0.9,
    when: (g) => g.S.t > 6 && !(g.S.mods.southDry > g.S.t),
    from: "Rural Wire",
    title: "Restockers are chasing cattle",
    concepts: ["supply-shock", "seasonality"],
    fire: (g) => {
      g.S.mods.southWet = g.S.t + 7;
      g.S.px.beef.shock += 0.08;
    },
    body: () => "Flooding rain has broken the drought across Queensland and everyone with grass wants cattle to eat it. Store prices in the east have jumped, and northern heifers and weaners are suddenly worth trucking.",
    choices: () => ok
  },
  {
    id: "dogs",
    cool: 24,
    w: 1.1,
    when: (g, m) => [3, 4, 5].includes(m) && g.S.t > 1,
    from: "Barkly Landcare",
    title: "Wild dogs are on the move",
    concepts: ["free-rider", "externality"],
    body: (g) => `Wild dog numbers are up after the wet, and calves are being bitten across the district. A coordinated aerial baiting run works only if nearly every station joins in, because dogs don't stop at fences. We're asking each lease for $9 a square kilometre (${$(g.active().reduce((s, p) => s + g.meta(p.id).km2, 0) * 9)} for you). Of course, if your neighbours all bait, you may get the benefit anyway.`,
    choices: (g) => {
      const cost = g.active().reduce((s, p) => s + g.meta(p.id).km2, 0) * 9;
      return [
        { label: "Join the baiting run", sub: `${$(cost)}. Reputation up.`, act: (g2) => {
          g2.pay("Contribution to the district wild dog baiting run", "xStock", cost);
          g2.S.rep += 3;
          g2.S.herd.dogs = true;
          return "The run went ahead with nearly every station in. Calf losses stayed low.";
        } },
        { label: "Let the neighbours pay", sub: "Free, unless too many think the same way", act: (g2) => {
          g2.S.rep -= 3;
          if (g2.rand() < 0.45) {
            const H = g2.S.herd, n = Math.round(H.calves * 0.08);
            H.calves -= n;
            return `Too many stations held back and the run was called off. Dogs took about ${n0(n)} of your calves.`;
          }
          return "Enough neighbours paid. You got the benefit for free this time, and the district noticed.";
        } }
      ];
    }
  },
  {
    id: "agistin",
    cool: 20,
    w: 1,
    when: (g, m) => [3, 4, 5, 6].includes(m) && !g.S.agist && g.herdAE() < g.ratedCapacity(false) * 0.95,
    from: "A Queensland cattleman",
    title: "Can you take some cattle?",
    concepts: ["opportunity-cost", "carrying-capacity", "natural-capital"],
    body: (g) => `A grazier from near Winton has run out of grass and wants to put 2,500 cows on agistment with you for nine months at $3.20 a head a week. That is about ${$(2500 * 3.2 * 39)} for the grass they eat. You are running ${n0(g.herdAE())} adult equivalents on country rated for ${n0(g.ratedCapacity(false))}.`,
    choices: () => [
      { label: "Take them", sub: "Good money if the feed holds. They eat like 2,900 of your own.", act: (g) => {
        g.S.agist = { head: 2500, ae: 2875, rate: 3.2, until: g.S.t + 9 };
        g.spreadStock();
        g.S.rep += 2;
      } },
      { label: "Keep the grass for your own", sub: "No income, no extra pressure on the country" }
    ]
  },
  {
    id: "outstation",
    once: true,
    when: (g) => g.S.t > 14 && g.S.t < 52,
    w: 1.3,
    from: "Stock and station agent, Craig",
    title: "Lancewood Outstation is for sale",
    concepts: ["lease-buy", "economies-of-scale", "leverage"],
    body: (g) => {
      const p = g.pad("outstation"), cap = g.capacity(p), price = cap * g.S.macro.landIdx * 1.06;
      return `The family next door is selling up. Lancewood Outstation is 1,900 square kilometres of downs with nine waters, rated for about ${n0(cap)} adult equivalents. Bare of cattle it should make around ${$(price)}. Or they would lease it to you for three years at ${$(price * 0.04)} a year. More country spreads your camp, your plant and your overheads further, but you would have to find the cattle to stock it.`;
    },
    choices: (g) => {
      const p = g.pad("outstation"), price = g.capacity(p) * g.S.macro.landIdx * 1.06;
      const chk = g.bankCheck(price, price);
      return [
        { label: "Buy it with a 20-year loan", sub: chk.ok ? `The bank will lend ${$(price)}` : `The bank would decline: ${g.bankWhy(chk)}`, act: (g2) => {
          const c = g2.bankCheck(price, price);
          if (!c.ok) return `Diane declined the loan: ${g2.bankWhy(c)}.`;
          g2.S.loans.push({ id: "outloan", name: "Lancewood Outstation loan (20 yr)", bal: price, margin: 2.6, months: 240, kind: "term" });
          g2.post("Loan drawn for Lancewood Outstation", [["cash", price], ["loans", -price]], "fin:draw");
          g2.post("Purchased the Lancewood Outstation lease, 1,900 sq km", [["land", price], ["cash", -price]], "inv:assets");
          p.owned = true;
          p.feed = g2.capacity(p) * 3;
          g2.learn("book-market");
          return "Lancewood is yours. It is bare of cattle: shift some across, breed up or buy in.";
        } },
        { label: "Lease it for three years", sub: `${$(price * 0.04)} a year, no debt`, act: (g2) => {
          p.leased = true;
          p.feed = g2.capacity(p) * 3;
          g2.S.outLease = { rent: price * 0.04, until: g2.S.t + 36 };
          return "The lease is signed. Lancewood is bare of cattle until you shift some in.";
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
    from: "Harrow Agricultural Fund",
    title: "An equity partner",
    concepts: ["debt-equity", "valuation"],
    body: (g) => {
      const amt = Math.round(g.netWorthMarket() * 0.16 / 1e5) * 1e5;
      return `A superannuation-backed fund wants exposure to northern beef. They offer ${$(amt)} in cash for 20% of the station company's after-tax profits, paid each September, indefinitely. No repayments and no interest, but a permanent claim on your profits and a seat at the table. Their offer implies your whole company is worth ${$(amt / 0.2)}. The market says your equity is worth ${$(g.netWorthMarket())}.`;
    },
    choices: (g) => {
      const amt = Math.round(g.netWorthMarket() * 0.16 / 1e5) * 1e5;
      return [
        { label: "Accept the investment", sub: `+${$(amt)} cash now`, act: (g2) => {
          g2.S.investor = { share: 0.2, owed: 0, since: g2.S.t };
          g2.post("Investor capital received from Harrow Agricultural Fund", [["cash", amt], ["invEq", -amt]], "fin:equity");
        } },
        { label: "Decline politely" }
      ];
    }
  },
  {
    id: "fixrate",
    cool: 24,
    w: 0.8,
    when: (g) => g.S.t > 3 && !g.S.loans.find((l) => l.id === "mortgage")?.fixed,
    from: "Diane Kowalski, Rural Bank",
    title: "Fix your loan?",
    concepts: ["interest-rate-risk", "cash-rate"],
    body: (g) => {
      const l = g.S.loans.find((l2) => l2.id === "mortgage");
      const fix = g.S.macro.cash + 2.4 + 0.35 + (g.S.macro.infl > 3 ? 0.25 : -0.1);
      return l ? `Your pastoral loan is on a variable ${g.loanRate(l).toFixed(2)}%. I can fix it for three years at ${fix.toFixed(2)}%. Markets ${g.S.macro.infl > 3 ? "expect rates to rise" : "think rates have peaked"}, but nobody really knows.` : "Your pastoral loan is paid off.";
    },
    choices: (g) => {
      const l = g.S.loans.find((l2) => l2.id === "mortgage");
      const fix = g.S.macro.cash + 2.4 + 0.35 + (g.S.macro.infl > 3 ? 0.25 : -0.1);
      return l ? [
        { label: `Fix at ${fix.toFixed(2)}% for 3 years`, act: (g2) => {
          l.fixed = { rate: fix, until: g2.S.t + 36 };
          l.name = "Pastoral loan (fixed)";
        } },
        { label: "Stay variable" }
      ] : ok;
    }
  },
  {
    id: "trader",
    cool: 12,
    w: 1,
    when: (g, m) => DRY.includes(m) && g.S.herd.steers2 > 800 && g.roadsOpen(),
    from: "Top End Livestock Traders",
    title: "A better price, later",
    concepts: ["counterparty-risk", "working-capital"],
    body: (g) => `A new trading outfit offers 12 cents a kilo over the going Queensland price for 600 of your feeder steers, picked up at your yards this week, payable in 60 days. They are privately owned, two years old, and nobody at the pub knows who backs them.`,
    choices: (g) => {
      const k = Math.min(600, g.S.herd.steers2), w = g.weight("steers2"), amt = k * w * 0.95 * (g.priceKg("south", "steers2") + 0.12);
      return [
        { label: `Sell ${k} steers on terms`, sub: `${$(amt)} due in 60 days, and they pay the freight`, act: (g2) => {
          g2.S.herd.steers2 -= k;
          g2.post(`Sold ${k} feeder steers to Top End Livestock Traders on 60-day terms`, [["recv", amt], ["livestock", -amt]]);
          g2.S.sched = g2.S.sched || [];
          g2.S.sched.push({ t: g2.S.t + 2, type: "recv", amt });
          g2.spreadStock();
          g2.learn("accrual-cash");
        } },
        { label: "Stick with buyers you know" }
      ];
    }
  },
  {
    id: "fuel",
    once: true,
    w: 0.8,
    when: (g) => g.S.t > 6,
    from: "Rural Wire",
    title: "Diesel jumps",
    concepts: ["inflation", "real-nominal", "freight-costs"],
    fire: (g) => {
      g.S.mods.fuelShock = g.S.t + 6;
      g.S.mods.inflShock = g.S.t + 6;
      g.S.px.diesel.shock += 0.3;
    },
    body: () => "Production cuts overseas have sent crude oil up 30%. Out here everything runs on diesel: the bore engines, the grader, the helicopter and every road train. Freight, mustering and the bore run all get dearer, and inflation is expected to rise for at least six months.",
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
    body: () => "Global investors are dumping riskier currencies, and the Australian dollar is falling. Bad news for anyone buying imported trucks or helicopters. Good news for exporters, because the same US-dollar price for cattle is now worth more Australian dollars.",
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
      g.S.px.beef.shock -= 0.06;
    },
    body: () => "Two quarters of shrinking output and rising unemployment. Consumer confidence has slumped, and markets expect the Reserve Bank to cut rates. Households trade down from steak to mince, and restaurant orders for the better cuts have fallen away.",
    choices: () => ok
  },
  {
    id: "writeoff",
    once: true,
    when: (g, m) => m === 4 && g.S.t > 10,
    scheduled: true,
    from: "Your accountant, Priya",
    title: "Instant asset write-off",
    concepts: ["fiscal-policy", "depreciation", "capex-opex"],
    fire: (g) => {
      g.S.mods.writeOffWindow = g.S.t + 1;
    },
    body: () => "Last night's federal budget lets businesses deduct the full cost of new assets bought before 30 June, instead of depreciating them over years. Nothing changes in your accounts, which still depreciate, but your tax bill this year falls. If you were going to put down bores or buy plant anyway, June is the time.",
    choices: () => ok
  },
  {
    id: "droughtloan",
    once: true,
    when: (g) => g.S.mods.drought > g.S.t,
    from: "Regional Investment Corporation",
    title: "Drought support",
    concepts: ["fiscal-policy", "debt-equity"],
    body: () => "The Barkly is drought-declared. The government offers concessional drought loans: up to $2,000,000 at a fixed 2.75% for ten years, interest-only for the first two. Your Farm Management Deposits can also be withdrawn early without penalty while the declaration lasts.",
    choices: () => [
      { label: "Take a $2,000,000 drought loan", sub: "Cheap money to carry you through", act: (g) => {
        g.S.loans.push({ id: "drought", name: "Concessional drought loan (10 yr)", bal: 2e6, margin: 0, fixed: { rate: 2.75, until: 9999 }, months: 120, io: g.S.t + 24, kind: "term" });
        g.post("Concessional drought loan drawn", [["cash", 2e6], ["loans", -2e6]], "fin:draw");
      } },
      { label: "Manage without it" }
    ]
  },
  {
    id: "failedwet",
    cool: 11,
    w: 3,
    when: (g, m) => m === 3 && g.S.mods.drought > g.S.t && g.roadsOpen(),
    from: "Your head stockman",
    title: "There's no grass coming",
    concepts: ["sunk-cost", "opportunity-cost", "carrying-capacity"],
    body: (g) => `The wet was a fizzer and what you see in the paddocks now is all there is until next summer. You are carrying ${n0(g.herdAE())} adult equivalents. If they all stay, the country will be bare by September, cows will die and next year's calves won't come. Cattle sold now are in good order and the trucks can get in. Everyone else on the Barkly is doing the same sums.`,
    choices: (g) => [
      { label: "Sell hard and early", sub: `All bullocks, most heifers and 2,000 of the oldest cows go east this month`, act: (g2) => {
        g2.destock("steers3", g2.S.herd.steers3, "meatworks");
        g2.destock("heifers2", g2.S.herd.heifers2 * 0.6, "south");
        g2.destock("culls", 2e3, "meatworks");
        return "The road trains took four days. The country that is left has a chance.";
      } },
      { label: "Send 3,000 cows away on agistment", sub: `${$(3e3 * 4.2 * 35)} for eight months in Queensland, plus freight both ways`, act: (g2) => {
        const cost = 3e3 * 4.2 * 35 + 3e3 * g2.freight("south") * 2;
        g2.pay("Agistment and freight for 3,000 cows sent to Queensland", "xOther", cost);
        g2.S.mods.away = { ae: 3450, until: g2.S.t + 8 };
        g2.spreadStock();
        return "They will come home in calf if it rains.";
      } },
      { label: "Hold on and hope for early storms", sub: "Costs nothing today" }
    ]
  },
  {
    id: "wageclaim",
    cool: 11,
    w: 1.2,
    when: (g, m) => m === 6 && g.S.staff.hands > 0,
    from: "Your head stockman",
    title: "The mines are hiring",
    concepts: ["real-nominal", "morale", "turnover"],
    body: (g) => `Two of the ringers have been offered jobs driving trucks at a mine for nearly double the money. They'd rather stay with cattle, but the award rise doesn't keep up with what everything costs. Inflation is running at ${g.S.macro.infl.toFixed(1)}%. An extra 5% on top of the award would probably keep the camp together.`,
    choices: () => [
      { label: "Pay the extra 5%", sub: "Morale up, wage costs up for good", act: (g) => {
        g.S.macro.wageIdx *= 1.05;
        g.S.staff.morale += 14;
      } },
      { label: "Award rate only", sub: "Morale down, and someone may leave", act: (g) => {
        g.S.staff.morale -= 12;
      } }
    ]
  },
  {
    id: "fmdscare",
    once: true,
    w: 0.7,
    when: (g) => g.S.t > 18,
    from: "NT Chief Veterinary Officer",
    title: "Foot-and-mouth next door",
    concepts: ["biosecurity", "externality", "expected-value"],
    fire: (g) => {
      g.S.px.lx.shock -= 0.08;
      g.S.px.beef.shock -= 0.05;
    },
    body: () => "Foot-and-mouth disease has been confirmed in Indonesia, a few hundred kilometres from the Top End. Australia is free of it, and one case here would shut every beef export market overnight for a year or more. Markets are jumpy. The government is asking stations to tighten up: a wash-down bay at the grid, visitor logs, and no backpacker's boots off the plane without disinfecting.",
    choices: () => [
      { label: "Build a wash-down bay and tighten the gate", sub: "$38,000. Reputation up.", act: (g) => {
        g.pay("Biosecurity: wash-down bay, signage and visitor controls", "xOther", 38e3);
        g.S.rep += 4;
        return "Every vehicle through the grid is washed and logged. Buyers and the neighbours have noticed.";
      } },
      { label: "It's the government's job at the border", sub: "Free. Most likely nothing happens.", act: (g) => {
        g.S.rep -= 2;
      } }
    ]
  },
  {
    id: "carbon",
    once: true,
    when: (g) => g.S.t > 12,
    w: 1,
    from: "Tablelands Carbon",
    title: "An early burning carbon trial",
    concepts: ["carbon-markets", "natural-capital", "externality", "stakeholders"],
    body: () => "Late dry-season wildfires burn hot and release far more greenhouse gas than cool fires lit early in the dry. The government method for savanna fire management pays carbon credits for that shift, but only on country that gets more than 600 mm of rain in an average year. Bullwaddy gets about 430. Tablelands Carbon is running a trial for the drier country: a station that moves its fire to the early dry on scrub, red soil and spinifex country earns credits each June, sold to private buyers for about $34 each. A neighbouring Aboriginal ranger group, with years of early burning behind it, has offered to plan and light the burns with your camp. Joining costs $60,000 and commits the lease for 25 years.",
    choices: () => [
      { label: "Join the trial and work with the rangers", sub: "$60,000 now. Income for every paddock burnt early, less for any that burn late.", act: (g) => {
        g.pay("Early burning carbon trial: joining fee and fire mapping", "xOther", 6e4);
        g.S.carbon = { since: g.S.t };
        g.S.rep += 4;
      } },
      { label: "Not now" }
    ]
  },
  {
    id: "pipeline",
    once: true,
    w: 0.7,
    when: (g) => g.S.t > 8,
    from: "A gas exploration company",
    title: "They want to drill on the lease",
    concepts: ["pastoral-lease", "stakeholders", "contracts"],
    body: () => "A gas explorer holds a permit over the south of the station and wants access for seismic lines and two test wells in the Desert Block. A pastoral lease gives you the grazing, not the minerals, so you cannot refuse, but they must agree compensation with you. They offer $180,000 a year for three years. Their trucks will cut up tracks, bring weeds and leave gates open. Native title holders are negotiating their own agreement.",
    choices: () => [
      { label: "Sign their standard agreement", sub: "$180,000 a year for three years", act: (g) => {
        g.earn("Land access compensation", "revOther", 18e4);
        g.S.sched = g.S.sched || [];
        g.S.sched.push({ t: g.S.t + 12, type: "access", amt: 18e4 }, { t: g.S.t + 24, type: "access", amt: 18e4 });
        return "The first cheque has arrived. So have forty trucks.";
      } },
      { label: "Get a lawyer and negotiate", sub: "$25,000 in fees for better terms: weed wash-downs, a bore left behind, more money", act: (g) => {
        g.pay("Legal fees, land access agreement", "xOther", 25e3);
        g.earn("Land access compensation", "revOther", 26e4);
        g.S.sched = g.S.sched || [];
        g.S.sched.push({ t: g.S.t + 12, type: "access", amt: 26e4 }, { t: g.S.t + 24, type: "access", amt: 26e4 });
        const p = g.pad("desert");
        if (p.waters < g.meta("desert").maxWaters) p.waters++;
        g.S.rep += 2;
        return "You held out for $260,000 a year, weed controls and one test hole cased as a stock bore in the Desert Block.";
      } }
    ]
  },
  {
    id: "buffel",
    once: true,
    w: 0.8,
    when: (g, m) => g.S.t > 6 && [8, 9, 10].includes(m),
    from: "Your agronomist in Katherine",
    title: "More buffel?",
    concepts: ["externality", "natural-capital", "stakeholders"],
    body: () => "Buffel grass was brought in from Africa and grows more feed on red country than anything native. Seeding the Jump-Up from the air before the wet would lift what it carries. It also spreads where it isn't wanted, pushes out native grasses, burns hotter, and the neighbouring Aboriginal land trust and the parks service have both asked stations not to sow more of it.",
    choices: () => [
      { label: "Seed the Jump-Up with buffel", sub: "$70,000. More feed, hotter fires, some unhappy neighbours.", act: (g) => {
        g.pay("Aerial seeding of buffel grass, Jump-Up", "xOther", 7e4);
        const p = g.pad("jumpup");
        p.cond = Math.min(95, p.cond + 12);
        g.S.rep -= 4;
      } },
      { label: "Leave the native pasture alone", sub: "Reputation up", act: (g) => {
        g.S.rep += 2;
      } }
    ]
  },
  {
    id: "fire",
    forced: true,
    from: "Bushfires NT",
    title: "Fire on the boundary",
    concepts: ["insurance", "self-insurance", "expected-value"],
    fire: (g) => {
      g.S.ins.market = Math.min(1.5, g.S.ins.market + 0.04);
    },
    body: (g) => {
      const P = g.S.ins.pol.property, breaks = g.active().some((p) => p.breaks > g.S.t - 10);
      return `A fire lit by dry lightning is running on a 30-kilometre front on the station to the south, and tomorrow is forecast hot with a strong south-easterly. ${breaks ? "Your breaks were graded this year, which gives a crew something to burn back from." : "Your firebreaks have not been graded this year."} You can put the grader and the whole camp on it tonight and hire a water bomber. ${P.on ? `The buildings and fences are insured for ${Math.round(P.sum * 100)}% of their value with a $${P.excess.toLocaleString()} excess${g.S.ins.pol.livestock.on ? ", and the cattle are insured too" : ", but the cattle are not insured"}.` : "The station is not insured."} Nobody insures grass.`;
    },
    choices: () => {
      const burn = (g, k) => {
        const hit = g.active().filter((p) => ["desert", "bullwaddy", "turkey", "jumpup"].includes(p.id)).slice(0, k < 1 ? 1 : 3);
        for (const p of hit) {
          p.feed *= 1 - 0.6 * k;
          p.fireT = g.S.t;
        }
        const loss = (25e4 + g.rand() * 65e4) * g.propertyRV() / 765e4 * k, H = g.S.herd, n = Math.min(H.breeders - 500, Math.round((80 + g.rand() * 300) * k));
        g.addLoss("property", "fire", "Fire damage", k < 1 ? "The front broke through in one place and took 40 km of fence and a set of yards before the camp pulled it up." : "The fire crossed the boundary on a wide front and took fences, tanks, poly pipe and an outstation camp.", loss, { cat: 0.08 });
        if (n > 0) {
          H.breeders -= n;
          g.addLoss("livestock", "fire", "Cattle lost in the fire", `${n} breeders were caught by the fire front. ${hit.map((p) => g.meta(p.id).name).join(", ")} ${hit.length > 1 ? "are" : "is"} burnt black.`, n * g.valueHead("breeders"), { payLoss: false });
        }
        return "claim";
      };
      return [
        { label: "Grader, camp and a water bomber", sub: "$45,000 tonight. Cuts the chance of losses a lot, but not to zero.", act: (g) => {
          g.pay("Back-burning, grader and water bomber", "xFire", 45e3);
          g.S.rep += 2;
          g.learn("risk-register");
          const breaks = g.active().some((p) => p.breaks > g.S.t - 10);
          if (g.rand() < (breaks ? 0.06 : 0.16)) return burn(g, 0.5);
          return "The back-burn held on the boundary break. You lost a few kilometres of fence and nothing else.";
        } },
        { label: "Leave it to the volunteers", sub: "Free, but about a 35% chance it gets in", act: (g) => {
          if (g.rand() < 0.35) return burn(g, 1);
          return "The wind dropped overnight and the neighbours' crew held it. You were lucky.";
        } }
      ];
    }
  },
  {
    id: "flood",
    forced: true,
    from: "Rural Wire",
    title: "Coolibah Creek comes down",
    concepts: ["insurance", "exclusions", "natural-capital"],
    fire: (g) => {
      const p = g.pad("coolibah"), H = g.S.herd, n = Math.min(H.breeders - 500, Math.round(p.ae / g.aePerHead() * (0.02 + g.rand() * 0.05)));
      g.addLoss("property", "flood", "Flood damage", "Floodwater took out the creek crossings, 60 km of fencing and two sets of troughs, and cut the station road for five weeks.", (6e4 + g.rand() * 12e4) * g.propertyRV() / 765e4, { cat: 0.06 });
      if (n > 0) {
        H.breeders -= Math.round(n * 0.7);
        H.calves = Math.max(0, H.calves - Math.round(n * 0.3));
        g.addLoss("livestock", "flood", "Cattle lost in the flood", `About ${n} head were swept away or bogged on the Coolibah Creek channels.`, n * g.valueHead("breeders") * 0.85, { payLoss: false });
      }
      g.S.mods.roadsCut = g.S.t + 2;
      p.feed *= 1.25;
      p.cond = Math.min(95, p.cond + 2);
    },
    body: (g) => `A monsoon low sat over the Barkly for a week and Coolibah Creek ran a banker, kilometres wide. Fences and crossings are gone and cattle were caught on the channels. The station road is cut for another month. When it drains, the flooded country will grow more feed than anywhere on the place. ${g.S.ins.pol.property.flood ? "You added flood cover to your property policy." : "Standard station property cover excludes flood unless you add it."}`,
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
      return `Time for your yearly review. Equity ratio ${(c.eqr * 100).toFixed(0)}% (we need 50%), debt to lease value ${(c.lvr * 100).toFixed(0)}% (we cap at 60%), interest cover ${c.ic === null ? "n/a" : c.ic.toFixed(1) + " times"} (we want 1.5). Your overdraft limit is ${$(g.S.odLimit)}. The wet is coming: no cattle leave and no money arrives until April.`;
    },
    choices: (g) => {
      const c = g.bankCheck(0);
      return [
        { label: "Ask for a bigger overdraft", sub: c.ok ? "+$750,000 limit, $6,000 fee" : `Unlikely: ${g.bankWhy(c)}`, act: (g2) => {
          {
            const k = g2.bankCheck(0);
            if (!k.ok) return `Diane says no until the numbers improve: ${g2.bankWhy(k)}.`;
          }
          g2.pay("Overdraft facility fee", "xInt", 6e3);
          g2.S.odLimit += 75e4;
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
    when: (g) => g.S.t > 48,
    from: "Meridian Pastoral",
    title: "A takeover offer",
    concepts: ["valuation", "npv"],
    body: (g) => {
      const offer = g.netWorthMarket() * 1.06 + g.totalDebt();
      return `Meridian Pastoral, which runs 400,000 head across the north for overseas pension funds, wants to buy the station company walk-in walk-out for ${$(offer)}, including taking over your ${$(g.totalDebt())} of debt. That values your equity about 6% above its market value, before counting what your future profits are worth to you. Accepting ends your time here.`;
    },
    choices: () => [
      { label: "Sell to Meridian", sub: "The game ends with a sale", act: (g) => {
        g.S.over = true;
        g.S.ended = "sold";
        g.S.saleBonus = g.netWorthMarket() * 0.06;
      } },
      { label: "Not for sale" }
    ]
  }
];

// js/insure.js
var clamp = (x, a, b) => Math.max(a, Math.min(b, x));
var POL_KEYS = ["property", "liability", "machinery", "livestock"];
var LOADING = 1.32;
var RAIN_STRIKE = 300;
var RAIN_LIMIT = 170;
var RAIN_SEASON = [10, 11, 0, 1, 2];
function defaultIns() {
  const p = (o) => ({ paid: 0, prepaid: 0, ncb: 0, claims: [], ...o });
  return {
    pol: {
      property: p({ on: true, excess: 25e3, sum: 1, flood: false, ncb: 1 }),
      liability: p({ on: true }),
      workers: p({ on: true }),
      machinery: p({ on: false, excess: 2e4 }),
      livestock: p({ on: false, excess: 4e4 })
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
  S.stats = S.stats || { musters: 0, fySold: {}, sold: 0, hedgeWins: 0, bestBrand: 0, droughtSurvived: false, droughtForced: false, inDrought: false, perished: 0 };
  S.cos = S.cos || { active: { roof: "galv", walls: "white", ute: "white", sign: "classic" }, owned: {} };
  S.ach = S.ach || {};
  S.newAch = S.newAch || [];
  S.visited = S.visited || {};
  if (!S.tut) S.tut = { on: S.t === 0, i: 0, tips: {}, tour: false };
  if (!S.climate.station) S.climate.station = S.climate.rain.slice();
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
    return (OWNER_PACKAGE + st.hands * STAFF.hand.wage + st.headStockman * STAFF.headStockman.wage + st.boreRunner * STAFF.boreRunner.wage + st.cook * STAFF.cook.wage + st.pilot * STAFF.pilot.wage + st.casual * CASUAL_WAGE) * wi;
  },
  // Each policy's perils as [events per year, loss low, loss high] (uniform), matching perils() and stationPerils().
  perilTable(k) {
    const S = this.S, sc = this.propertyRV() / 765e4, ci = S.macro.costIdx, cow = this.valueHead("breeders"), km2 = this.active().reduce((s, p) => s + this.meta(p.id).km2, 0);
    if (k === "property") return [[0.04, 25e4 * sc, 9e5 * sc], [0.2, 25e3 * sc, 11e4 * sc], [0.5, km2 / 8 * 55 * 0.3 * ci, km2 / 8 * 55 * 0.7 * ci]];
    if (k === "flood") return [[0.14, 6e4 * sc, 18e4 * sc]];
    if (k === "liability") {
      const f = 12 * 2e-3;
      return [[f * 0.88, 3e4, 12e4], [f * 0.12, 4e5, 16e5], [0.02, 15e4, 6e5]];
    }
    if (k === "machinery") return [[this.waters() * 12 * (S.staff.boreRunner ? 0.011 : 0.03), 15e3 * ci, 45e3 * ci], [0.45, 2e4 * ci, 7e4 * ci]];
    if (k === "livestock") return [[0.16, 80 * cow, 300 * cow], [0.15, 15 * cow, 60 * cow], [0.06, 30 * cow, 150 * cow], [0.05, 60 * cow * 0.6, 160 * cow * 0.6], [0.04, 0.01 * S.herd.breeders * cow, 0.04 * S.herd.breeders * cow]];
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
      reason = "Your station property policy excludes flood, and you did not add the flood extension.";
    }
    if (policy === "livestock" && (peril === "disease" || peril === "perish")) {
      covered = false;
      excluded = true;
      reason = peril === "perish" ? "Livestock policies exclude cattle that die of thirst or starvation. Checking the waters is your job." : "Livestock policies exclude disease, so this was never insurable.";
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
  perils(m, R, rain) {
    const S = this.S, H = S.herd, t = S.t, ci = S.macro.costIdx, drought = S.mods.drought > t, scale = this.propertyRV() / 765e4, cow = this.valueHead("breeders");
    if ([8, 9, 10].includes(m) && this.chance(drought ? 0.03 : 0.05)) S.ev.pending.push("fire");
    if (rain > RAIN_MEAN[m] * 1.9 && rain > 150 && !(S.ev.cooldown.flood > t) && this.chance(S.climate.enso === "lanina" ? 0.75 : 0.4)) {
      S.ev.pending.push("flood");
      S.ev.cooldown.flood = t + 12;
    }
    if ([10, 11, 0, 1, 2].includes(m) && this.chance(0.04)) {
      this.addLoss("property", "storm", "Storm damage", "A build-up storm tore the roof off the workshop, flattened a tank stand and put trees through the house paddock fence.", (25e3 + this.rand() * 85e3) * scale, { cat: 0.03 });
      R.weather.storm = true;
      this.news("A violent storm cell crossed the station, lifting roofs and dropping tanks.");
    }
    if ([3, 4, 5, 6, 7, 8, 9].includes(m) && H.breeders > 3e3 && this.chance(0.02)) {
      const n = 80 + Math.floor(this.rand() * 220);
      H.steers2 = Math.max(0, H.steers2 - Math.round(n * 0.5));
      H.breeders -= Math.round(n * 0.5);
      this.addLoss("livestock", "theft", "Cattle duffing", `About ${n} head are missing from a boundary paddock. Fresh truck tracks and a cut fence say they were duffed.`, n * cow * 0.85, { payLoss: false });
    }
    if ([9, 10, 11, 0, 1].includes(m) && this.chance(0.03)) {
      const n = 15 + Math.floor(this.rand() * 45);
      H.breeders = Math.max(500, H.breeders - n);
      this.addLoss("livestock", "lightning", "Lightning strike", `Lightning killed ${n} cows standing along a fence line in a storm.`, n * cow, { payLoss: false });
    }
    const busy = R.jobs.muster.length > 0;
    if (this.chance(busy ? 0.06 : 0.02)) {
      const what = busy ? ["Truck breakdown", "The body truck dropped its gearbox carting panels to the yards. It is on a float to Mount Isa."] : this.chance(0.5) ? ["Grader breakdown", "The grader blew a hydraulic pump and cracked the transmission case. Parts are coming from Darwin."] : ["Generator failure", "The homestead generator threw a rod. A hire set is running the cold room until a new one arrives."];
      this.addLoss("machinery", "breakdown", what[0], what[1], (2e4 + this.rand() * 5e4) * ci, { acct: "xRepairs" });
    }
    if (this.chance(2e-3)) {
      const serious = this.chance(0.12), amt = serious ? 4e5 + this.rand() * 12e5 : 3e4 + this.rand() * 9e4;
      const desc = serious ? "A contract fencer was badly hurt when a strainer post let go. He may never work again, and his lawyers are suing the station." : "A truck driver was knocked down by a beast on the loading ramp and is suing for his injuries.";
      this.addLoss("liability", "visitor", serious ? "A serious injury claim" : "A visitor was hurt", desc, amt);
    }
  },
  // ---------- Rainfall index cover ----------
  rainWindow(m = this.moy()) {
    return [8, 9].includes(m);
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
      const u = r(), ef = u < f.el ? 0.7 : u < f.el + f.la ? 1.32 : 1;
      let season = 0;
      for (const mm of RAIN_SEASON) season += RAIN_MEAN[mm] * ef * Math.exp(0.5 * g() - 0.125) * Math.exp(0.2 * g() - 0.02);
      sum += tick * clamp(RAIN_STRIKE - season, 0, RAIN_LIMIT);
    }
    const eal = sum / N;
    return { eal, premium: eal * 1.22 * S.ins.market, max: tick * RAIN_LIMIT, strike: RAIN_STRIKE };
  },
  buyRain(tick) {
    const S = this.S;
    if (!this.rainWindow() || S.ins.rain) return "Wet-season rainfall cover is sold in September and October.";
    const q = this.rainQuote(tick);
    if (S.cash - q.premium < -S.odLimit) return "Not enough cash or overdraft headroom.";
    this.pay("Wet-season rainfall cover, November to March", "xIns", q.premium);
    this.book("prem", "rain", q.premium);
    S.ins.rain = { tick, strike: RAIN_STRIKE, limit: RAIN_LIMIT, premium: q.premium, bought: S.t };
    this.learnAll(["parametric", "premium-pricing", "basis-risk"]);
    return null;
  },
  rainSettle(m, R) {
    const S = this.S;
    if (m !== 3 || !S.ins.rain) return;
    const st = S.climate.station.slice(-6, -1).reduce((a, b) => a + b, 0), farm = S.climate.rain.slice(-6, -1).reduce((a, b) => a + b, 0);
    const c = S.ins.rain, short = clamp(c.strike - st, 0, c.limit), pay = short * c.tick;
    if (pay > 0) {
      this.book("paid", "rain", pay);
      this.earn(`Rainfall index cover: ${Math.round(short)} mm short at the district gauge`, "revIns", pay, "op:ins");
      R.items.push({ text: `Rainfall cover paid out: the district gauge recorded ${Math.round(st)} mm for the wet against a ${c.strike} mm trigger`, amt: pay });
    } else R.items.push({ text: `Rainfall cover expired: the district gauge recorded ${Math.round(st)} mm for the wet, above the ${c.strike} mm trigger, so nothing is paid` });
    if (Math.abs(st - farm) > 0.12 * Math.max(1, farm)) {
      R.items.push({ text: `Your own gauges averaged ${Math.round(farm)} mm over the same months. That gap is basis risk.` });
      this.learn("basis-risk");
    }
    this.learn("parametric");
    S.ins.rain = null;
  },
  // ---------- Achievements and cosmetics ----------
  achProgress(id) {
    const S = this.S, n = Object.keys(S.concepts).length, fy = Math.max(0, ...Object.values(S.stats.fySold));
    const bestNp = Math.max(0, ...S.ledger.years.map((y) => y.is.np));
    return {
      "first-muster": [S.stats.musters, 1],
      "big-turnoff": [Math.round(fy), 9e3],
      "concepts-15": [n, 15],
      "concepts-35": [n, 35],
      "concepts-60": [n, 60],
      "profit-1m": [Math.round(bestNp), 1e6],
      "nw-100m": [Math.round(this.netWorthMarket()), 1e8],
      "brand-70": [Math.round(S.stats.bestBrand * 100), 70],
      "equity-85": [Math.round(this.equityRatio() * 100), 85],
      "rep-70": [Math.round(S.rep), 70],
      "waters-60": [this.waters(), 60],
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
  livestock: ["A", "Livestock (biological assets)"],
  prepaid: ["A", "Prepaid insurance"],
  mach: ["A", "Plant and machinery, at cost"],
  accMach: ["A", "Less accumulated depreciation"],
  bld: ["A", "Buildings, waters and improvements, at cost"],
  accBld: ["A", "Less accumulated depreciation"],
  land: ["A", "Pastoral lease, at cost"],
  recv: ["A", "Trade receivables"],
  loans: ["L", "Bank loans"],
  taxPay: ["L", "Income tax payable"],
  capital: ["E", "Share capital"],
  retained: ["E", "Retained earnings"],
  invEq: ["E", "Investor capital"],
  revStock: ["R", "Livestock: natural increase, weight gain and value change"],
  revMkt: ["R", "Forward contract gain (loss)"],
  revAgist: ["R", "Agistment income"],
  revIns: ["R", "Insurance recoveries"],
  revInt: ["R", "Interest received"],
  revOther: ["R", "Other income"],
  xMuster: ["X", "Mustering"],
  xFreight: ["X", "Cattle freight"],
  xSupp: ["X", "Supplement and lick"],
  xStock: ["X", "Animal health and husbandry"],
  xBore: ["X", "Bore running and water"],
  xFire: ["X", "Fire management"],
  xWages: ["X", "Wages and salaries"],
  xIns: ["X", "Insurance premiums"],
  xDep: ["X", "Depreciation"],
  xInt: ["X", "Interest expense"],
  xOver: ["X", "Lease rent, rates, fuel and admin"],
  xRepairs: ["X", "Repairs and maintenance"],
  xLease: ["X", "Outstation lease rent"],
  xOther: ["X", "Other costs and losses"],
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
  "op:stock": "Cattle sales and purchases",
  "inv:assets": "Purchase of property, plant and equipment",
  "inv:fmd": "Farm Management Deposits (net)",
  "fin:draw": "Loan drawdowns",
  "fin:repay": "Loan principal repaid",
  "fin:equity": "Investor capital received",
  "fin:dist": "Distributions to owners and investor"
};
var clamp2 = (x, a, b) => Math.max(a, Math.min(b, x));
var fmt = (n) => Math.round(n).toLocaleString("en-AU");
var annuity = (pv, ratePct, n) => {
  const r = ratePct / 1200;
  if (n <= 0) return pv;
  if (r === 0) return pv / n;
  return pv * r / (1 - Math.pow(1 + r, -n));
};
var GAME_MONTHS = 72;
var PX_BASE = { beef: 2.02, lx: 1, diesel: 1.22, lick: 1 };
var PX_SIG = { beef: 0.04, lx: 0.028, diesel: 0.05, lick: 0.04 };
var GAIN = [26, 26, 24, 16, 10, 4, -1, -4, -5, -4, 6, 20];
var EAT = 0.3;
var SAFE_USE = 0.5;
var RAIN_START = 20;
var RAIN_EFF = RAIN_MEAN.reduce((s, r) => s + Math.max(0, r - RAIN_START), 0);
var MUSTER_RATE = 22;
var HEIFER = { heifers1: 1, heifers2: 1 };
var EMERGENCY_MAX = 2;
function newState(seed, name) {
  const S = {
    v: 1,
    game: "station",
    seed,
    rng: seed | 0,
    t: 0,
    farmName: name || STATION_NAME,
    over: false,
    ended: null,
    cash: 0,
    odLimit: 25e5,
    loans: [],
    fmd: 0,
    fmdLog: [],
    tax: { payable: 0, lossCF: 0, dueT: null, lastTaxable: 0 },
    macro: { cash: 3.6, infl: 3.1, gap: 0.2, conf: 101, fx: 0.66, landIdx: 2300, costIdx: 1, wageIdx: 1, lastMove: 0 },
    px: {},
    climate: { enso: "neutral", forecast: null, rain: [3, 6, 14, 40, 66, 118, 96], station: [2, 8, 12, 44, 60, 124, 90], dam: 0.8 },
    paddocks: PADDOCKS.map((p) => ({ id: p.id, owned: !p.neighbour, leased: false, waters: p.waters, down: 0, feed: 0, grown: 0, eaten: 0, carry: 0, cond: 72, ae: 0, breaks: -99, burnT: -99, fireT: -99, bare: 0, done: { 1: -99, 2: -99 }, useLast: null })),
    herd: {
      breeders: 10500,
      bulls: 370,
      calves: 6400,
      steers1: 0,
      steers2: 3050,
      steers3: 280,
      heifers1: 0,
      heifers2: 3050,
      w: { cows: 430, steers1: 185, steers2: 250, steers3: 425, heifers1: 175, heifers2: 232 },
      cond: 0.86,
      joinRate: 0.66,
      inCalf: 6930,
      target: 10500,
      cull: 0.13,
      supp: 1,
      dogs: true,
      weaned: 0,
      yearBreeders: 10500,
      lastBrand: null
    },
    plan: { muster: {} },
    round: { n: 0, base: {}, sold: {}, handled: 0 },
    sell: { steers2: "export", steers3: "meatworks", heifers2: "export", steers1: "hold", heifers1: "hold", culls: "meatworks" },
    forwards: [],
    fwdId: 1,
    agist: null,
    staff: { hands: 6, headStockman: 1, boreRunner: 1, cook: 1, pilot: 0, casual: 0, morale: 70, training: false, injuredUntil: -1, lastReview: 0 },
    own: { solar: false, telemetry: false, yards: false, roadtrain: false, heli: false, fencing: false, genetics: false, quarters: false },
    fixed: [],
    rep: 55,
    ins: defaultIns(),
    ach: {},
    newAch: [],
    visited: {},
    tut: { on: true, i: 0, tips: {}, tour: false },
    stats: { musters: 0, fySold: {}, sold: 0, hedgeWins: 0, bestBrand: 0, droughtSurvived: false, droughtForced: false, inDrought: false, perished: 0 },
    cos: { active: { roof: "galv", walls: "white", ute: "white", sign: "classic" }, owned: {} },
    ledger: { bal: {}, cf: {}, journal: [], prev: null, years: [], openStock: 0 },
    ev: { pending: [], seen: {}, flags: {}, cooldown: {} },
    concepts: {},
    newConcepts: [],
    hist: [],
    news: [],
    mods: {},
    investor: null,
    carbon: null,
    outLease: null,
    notes: [],
    nw0: 0
  };
  for (const k in PX_BASE) S.px[k] = { base: PX_BASE[k], shock: 0 };
  return S;
}
var Game = class _Game {
  constructor(S) {
    this.S = migrate(S);
    this.report = null;
  }
  static create(seed, name) {
    const g = new _Game(newState(seed, name));
    g.openingCountry();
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
  // ---------- Calendar: the station year starts in March, as the wet ends ----------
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
    if (this.S.concepts[id] === void 0) {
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
  pay(desc, x, amt, cf = "op:payments") {
    if (amt > 0.5) this.post(desc, [[x, amt], ["cash", -amt]], cf);
  }
  earn(desc, r, amt, cf = "op:receipts") {
    if (amt > 0.5) this.post(desc, [["cash", amt], [r, -amt]], cf);
  }
  openingCountry() {
    const S = this.S;
    let cap = 0;
    for (const p of this.active()) cap += this.capacity(p);
    const ae = this.herdAE();
    for (const p of this.active()) {
      const G = this.normalGrowth(p);
      p.ae = ae * this.capacity(p) / cap;
      p.feed = G;
      p.grown = G * 0.83;
      p.carry = G * 0.17;
    }
    S.round = { n: 0, base: {}, sold: {}, handled: 0 };
  }
  openingBooks() {
    const S = this.S;
    S.fixed = [
      { id: "plant", name: "Grader, trucks, utes, bikes and generators", kind: "mach", cost: 39e5, acc: 21e5, life: 12 },
      { id: "sheds", name: "Homestead, quarters, sheds, yards, tanks and fences", kind: "bld", cost: 74e5, acc: 33e5, life: 40 }
    ];
    const landCost = Math.round(this.landMarket() * 0.8), lv = this.herdValue();
    S.loans.push({ id: "mortgage", name: "Pastoral loan (variable)", bal: 95e5, margin: 2.4, months: 180, kind: "mortgage" });
    let pre = 0;
    for (const k of ["property", "liability", "livestock"]) {
      const P = S.ins.pol[k];
      if (!P.on) continue;
      const q = this.quote(k);
      P.paid = q;
      P.prepaid = q * 4 / 12;
      pre += P.prepaid;
    }
    const lines = [["cash", 9e5], ["prepaid", pre], ["mach", 39e5], ["accMach", -21e5], ["bld", 74e5], ["accBld", -33e5], ["land", landCost], ["livestock", lv], ["loans", -95e5]];
    const equity = lines.reduce((s, [, v]) => s + v, 0);
    lines.push(["capital", -2e7], ["retained", -(equity - 2e7)]);
    this.post("Opening balances brought forward", lines);
    S.ledger.cf = {};
    S.ledger.openStock = lv;
    S.ledger.journal = [{ t: 0, d: "Opening balances brought forward", l: lines }];
    S.nw0 = this.netWorthMarket();
    this.snapshot();
  }
  // ---------- Prices ----------
  usd(k) {
    const p = this.S.px[k];
    return p.base * (1 + p.shock);
  }
  beefAUD() {
    return this.usd("beef") / this.S.macro.fx;
  }
  dieselAUD() {
    return this.usd("diesel") / this.S.macro.fx;
  }
  fuelF() {
    return 0.6 + 0.4 * this.dieselAUD() / (PX_BASE.diesel / 0.66);
  }
  roadsOpen(m = this.moy()) {
    return !ROADS_CUT.includes(m) && !(this.S.mods.roadsCut > this.S.t);
  }
  /** Why the Darwin boats are shut, or null when they are loading. */
  exportShut(m = this.moy()) {
    const S = this.S;
    if (S.mods.lxBan > S.t) return "Live export is suspended.";
    if (S.mods.noBoats > S.t) return "No boats are loading in Darwin this month.";
    if (!this.roadsOpen(m)) return "The roads are cut by the wet.";
    return null;
  }
  /** Dollars a kilogram liveweight for a class through a channel. */
  priceKg(ch, cls, m = this.moy()) {
    const S = this.S, b = this.beefAUD(), heifer = HEIFER[cls] ? 1 : 0;
    if (ch === "export") return b * 1.1 * this.usd("lx") * EXPORT_SEASON[m] * (heifer ? 0.9 : 1) * (cls === "steers3" || cls === "culls" ? 0.86 : 1);
    if (ch === "south") return b * (cls === "steers1" || cls === "heifers1" ? 1.05 : cls === "steers3" ? 0.93 : cls === "culls" ? 0.7 : 0.98) * (heifer ? 0.92 : 1) * (S.mods.southDry > S.t ? 0.8 : 1) * (S.mods.southWet > S.t ? 1.12 : 1);
    if (ch === "meatworks") return b * (cls === "culls" ? 0.74 : cls === "steers3" ? 0.9 : 0.8) * (S.mods.southDry > S.t ? 0.9 : 1);
    return 0;
  }
  freight(ch) {
    return CHANNELS[ch].freight * this.S.macro.costIdx * this.fuelF() * (this.S.own.roadtrain ? 0.6 : 1);
  }
  weight(cls) {
    return cls === "culls" || cls === "breeders" ? this.S.herd.w.cows : this.S.herd.w[cls] ?? CLASSES[cls].w0;
  }
  /** Share of a mob inside a channel's weight window. Weights in a mob spread about 30 kg either side of the average. */
  inSpec(ch, cls) {
    const [lo, hi] = CHANNELS[ch].spec, w = this.weight(cls);
    return clamp2(Math.min((w + 30 - lo) / 60, (hi - (w - 30)) / 60), 0, 1);
  }
  /** What one head would bring today through a channel, after 5% shrink on the truck and freight. */
  netHead(ch, cls, m = this.moy()) {
    return this.priceKg(ch, cls, m) * this.weight(cls) * 0.95 - this.freight(ch);
  }
  /** The best open channel for a class right now. */
  bestChannel(cls) {
    let best = "hold", bv = -1e9;
    for (const ch of ["export", "south", "meatworks"]) {
      if (ch === "export" && this.exportShut()) continue;
      if (!this.roadsOpen()) continue;
      const v = this.netHead(ch, cls) * (0.25 + 0.75 * this.inSpec(ch, cls));
      if (v > bv) {
        bv = v;
        best = ch;
      }
    }
    return best;
  }
  /** Book value of one head. Uses the average cattle price over the past year or so, so the books do not lurch with every market wobble. */
  valueHead(cls) {
    const b = this.S.macro.beefAvg || this.beefAUD(), H = this.S.herd;
    if (cls === "breeders") return H.w.cows * b * 0.74 * 1.3;
    if (cls === "bulls") return 4300 * b / (PX_BASE.beef / 0.66);
    if (cls === "calves") return 105 * b * 1.05;
    return this.weight(cls) * b * (HEIFER[cls] ? 0.9 : cls === "steers3" ? 0.93 : 1);
  }
  herdValue() {
    const H = this.S.herd;
    let v = 0;
    for (const c in CLASSES) v += H[c] * this.valueHead(c);
    return v * 0.93;
  }
  head() {
    const H = this.S.herd;
    let n = 0;
    for (const c in CLASSES) n += H[c];
    return n;
  }
  /** Adult equivalents eating the station's grass: your own cattle, plus any taken in on agistment, less any sent away. */
  herdAE() {
    const S = this.S, H = S.herd;
    let n = 0;
    for (const c in CLASSES) n += H[c] * CLASSES[c].ae;
    const away = S.mods.away && S.mods.away.until > S.t ? S.mods.away.ae : 0;
    return Math.max(0, n + (S.agist ? S.agist.ae : 0) - away);
  }
  // ---------- Country ----------
  pad(id) {
    return this.S.paddocks.find((p) => p.id === id);
  }
  meta(id) {
    return PADDOCKS.find((p) => p.id === id);
  }
  land(id) {
    return LAND[this.meta(id).land];
  }
  active() {
    return this.S.paddocks.filter((p) => p.owned || p.leased);
  }
  waters() {
    return this.active().reduce((s, p) => s + p.waters, 0);
  }
  wateredKm2(p) {
    return Math.min(this.meta(p.id).km2, Math.max(0, p.waters - p.down) * WATER_KM2);
  }
  condF(p) {
    return 0.55 + p.cond / 100 * 0.6;
  }
  /** Tonnes of feed a paddock grows in an average year, on the country cattle can reach. waters: try a different number. */
  normalGrowth(p, waters = p.waters) {
    const km2 = Math.min(this.meta(p.id).km2, waters * WATER_KM2);
    return RAIN_EFF * this.land(p.id).rue * this.condF(p) * km2 * 100 / 1e3;
  }
  /** Adult equivalents a paddock can run year after year. */
  capacity(p, waters = p.waters) {
    return this.normalGrowth(p, waters) * SAFE_USE / (EAT * 12);
  }
  ratedCapacity(owned = true) {
    return this.S.paddocks.filter((p) => owned ? p.owned : p.owned || p.leased).reduce((s, p) => s + this.capacity(p), 0);
  }
  feedMonths(p) {
    return p.ae > 1 ? p.feed / (p.ae * EAT) : 99;
  }
  use(p) {
    return p.grown + p.carry > 1 ? p.eaten / (p.grown + p.carry) : 0;
  }
  /** Extra cattle one more water would let a paddock run, and what that is worth a year. */
  boreCase(id) {
    const p = this.pad(id), meta = this.meta(id);
    const extra = p.waters >= meta.maxWaters ? 0 : this.capacity(p, p.waters + 1) - this.capacity(p);
    const cost = BORE_COST * (0.85 + 0.15 * this.S.macro.costIdx);
    return { extra, cost, benefit: extra * this.marginAE(), landGain: extra * this.S.macro.landIdx, full: p.waters >= meta.maxWaters };
  }
  /** A rough yearly margin for one more adult equivalent of cattle, at today's prices. */
  marginAE() {
    return Math.max(40, this.netHead("south", "steers2") * 0.2 - 55 * this.S.macro.costIdx);
  }
  // ---------- Read-outs for the interface ----------
  labourNow() {
    const S = this.S, st = S.staff, m = this.moy();
    const planned = Object.keys(S.plan.muster).filter((id) => S.plan.muster[id]).reduce((s, id) => s + this.pad(id).ae, 0);
    const need = this.labourNeed(planned / Math.max(1, this.herdAE()) * this.head(), m);
    return { need, supply: this.labourSupply() };
  }
  labourNeed(headHandled, m) {
    const S = this.S, st = S.staff;
    return 1.5 + this.waters() * (S.own.telemetry ? 0.018 : 0.03) * (S.own.solar ? 0.7 : 1) + (st.boreRunner ? 0 : 1.2) + headHandled / 1800 + (S.herd.supp && (S.herd.supp === 2 || [5, 6, 7, 8, 9, 10].includes(m)) ? 0.6 : 0) + (S.own.roadtrain && MUSTER_MONTHS.includes(m) ? 0.5 : 0) + (S.mods.breaksWork === S.t ? 0.8 : 0);
  }
  labourSupply() {
    const st = this.S.staff, hands = st.injuredUntil > this.S.t ? Math.max(0, st.hands - 1) : st.hands;
    return 1 + hands * (0.75 + st.morale / 100 * 0.4) + st.headStockman * 1.4 + st.boreRunner * 1.3 + st.casual * 0.95;
  }
  musterCost(id) {
    const S = this.S;
    return this.meta(id).km2 * MUSTER_RATE * this.land(id).muster * S.macro.costIdx * (0.7 + 0.3 * this.fuelF()) * (S.own.heli && S.staff.pilot ? 0.5 : 1) * (S.own.yards ? 0.75 : 1);
  }
  /** Why a paddock can't be mustered this month, or null. */
  musterBlock(id, m = this.moy()) {
    const S = this.S, p = this.pad(id), r = ROUND_OF(m);
    if (!p || !(p.owned || p.leased)) return "This paddock is not yours to muster.";
    if (!r) return "Mustering runs from April to October. The wet shuts the country down.";
    if (m === 3 && S.mods.boggy > S.t) return "The black soil is still too wet to get a camp in after a big March.";
    if (p.done[r] > S.t - 8) return `Already mustered in the ${r === 1 ? "first" : "second"} round.`;
    if (p.ae < 20) return "There are no cattle in this paddock.";
    return null;
  }
  /** What the sale policy would do with each class this month. */
  saleQuote(cls) {
    let ch = this.S.sell[cls] || "hold";
    const want = ch;
    let note = "";
    if (ch === "export" && this.exportShut()) {
      note = this.exportShut();
      ch = "hold";
    }
    if (ch !== "hold" && !this.roadsOpen()) {
      note = "The roads are cut by the wet.";
      ch = "hold";
    }
    const c = cls === "culls" ? "culls" : cls;
    return { want, ch, note, weight: this.weight(c), inSpec: ch === "hold" ? 1 : this.inSpec(ch, c), priceKg: ch === "hold" ? 0 : this.priceKg(ch, c), net: ch === "hold" ? 0 : this.netHead(ch, c), freight: ch === "hold" ? 0 : this.freight(ch) };
  }
  surplusHeifers() {
    const H = this.S.herd;
    const next = H.breeders * (1 - H.cull - 0.035);
    return Math.max(0, Math.round(H.heifers2 - clamp2(H.target - next, 0, H.heifers2)));
  }
  brandingRate() {
    const H = this.S.herd;
    return H.yearBreeders > 0 ? H.weaned / H.yearBreeders : 0;
  }
  // ---------- Player actions ----------
  planMuster(id, on = true) {
    if (on) {
      const why = this.musterBlock(id);
      if (why) return why;
    }
    this.S.plan.muster[id] = !!on;
    if (on) this.learnAll(["labour-capacity", "fixed-variable"]);
    return null;
  }
  setSell(cls, ch) {
    if (!SALE_CLASSES.includes(cls) || !CHANNELS[ch]) return;
    const S = this.S, banned = S.mods.lxBan > S.t;
    if (banned && S.sell[cls] === "export" && ch !== "export") S.ev.flags.banOff = 1;
    else if (!banned) delete S.ev.flags.banOff;
    S.sell[cls] = ch;
    this.learnAll(["price-taker", "freight-costs"]);
    if (ch === "export") this.learn("quality");
    if (ch === "hold") this.learn("holding-costs");
  }
  setHerd(o) {
    const H = this.S.herd;
    if (o.target != null) {
      H.target = clamp2(Math.round(o.target), 2e3, 4e4);
      this.learn("carrying-capacity");
    }
    if (o.cull != null) H.cull = clamp2(o.cull, 0.05, 0.3);
    if (o.supp != null) {
      H.supp = clamp2(o.supp | 0, 0, 2);
      this.learnAll(["diminishing-returns", "marginal-analysis"]);
    }
    if (o.dogs != null) H.dogs = !!o.dogs;
  }
  /** Walk or truck cattle from one paddock to another. ae: adult equivalents to shift. */
  moveStock(from, to, ae) {
    const S = this.S, a = this.pad(from), b = this.pad(to), m = this.moy();
    if (!a || !b || a === b || !(b.owned || b.leased)) return "Pick two of your own paddocks.";
    if (ROADS_CUT.includes(m) && !S.own.fencing) return "Cattle can't be shifted across black soil in the wet. Laneways would let you.";
    ae = Math.min(Math.round(ae), Math.floor(a.ae));
    if (ae < 1) return "There are no cattle to move.";
    const cost = ae * (S.own.fencing ? 3 : 7) * S.macro.costIdx;
    this.pay(`Shifted about ${fmt(ae / this.aePerHead())} head from ${this.meta(from).name} to ${this.meta(to).name}`, "xMuster", cost);
    a.ae -= ae;
    b.ae += ae;
    this.learnAll(["carrying-capacity", "natural-capital"]);
    return null;
  }
  aePerHead() {
    return this.herdAE() / Math.max(1, this.head());
  }
  /** Sell cattle outside a muster, when the season or the bank forces it. A special gather costs more per head. */
  destock(cls, n, ch) {
    const S = this.S, H = S.herd, key = cls === "culls" ? "breeders" : cls;
    if (!this.roadsOpen()) return "The roads are cut. Nothing leaves until they dry out.";
    if (ch === "export" && this.exportShut()) return this.exportShut();
    n = Math.min(Math.round(n), H[key] - (key === "breeders" ? 500 : 0));
    if (n < 1) return key === "breeders" && H.breeders > 0 ? "The last 500 breeders cannot be sold." : "There are none to sell.";
    const alt = ch === "export" ? this.weight(cls) > 350 ? "south" : "hold" : ch === "meatworks" ? "south" : "hold";
    if (Math.round(n * this.inSpec(ch, cls)) < 1 && alt === "hold") {
      const [lo, hi] = CHANNELS[ch].spec;
      return `${CHANNELS[ch].short} takes cattle from ${lo} to ${hi} kg, and these average ${Math.round(this.weight(cls))} kg. None were sold.`;
    }
    const gather = n * 14 * S.macro.costIdx * (S.own.yards ? 0.6 : 1);
    this.pay(`Special muster of ${fmt(n)} ${SALE_NAMES[cls].toLowerCase()}`, "xMuster", gather);
    const cows = H.breeders, got = this.sellClass(cls, n, ch, null);
    if (key === "breeders" && cows > 0 && H.inCalf) H.inCalf *= H.breeders / cows;
    this.spreadStock();
    this.learnAll(["opportunity-cost", "sunk-cost"]);
    return got > 0 ? null : "They could not be sold through that channel.";
  }
  buyCattle(cls, n) {
    const S = this.S, H = S.herd;
    if (!["breeders", "steers2", "heifers2"].includes(cls)) return "Only breeders, feeder steers and heifers can be bought in.";
    if (!this.roadsOpen()) return "The roads are cut. Nothing arrives until they dry out.";
    n = Math.round(n);
    if (n < 1) return null;
    const w = this.weight(cls), pr = (cls === "breeders" ? this.valueHead("breeders") * 1.06 : this.priceKg("south", cls) * w * 1.06) + this.freight("south"), cost = n * pr;
    if (S.cash - cost < -S.odLimit) return "Not enough cash or overdraft headroom.";
    H[cls] += n;
    this.post(`Bought ${fmt(n)} ${CLASSES[cls].name.toLowerCase()} at $${pr.toFixed(0)} landed`, [["livestock", cost], ["cash", -cost]], "op:stock");
    this.spreadStock();
    this.learnAll(["biological-assets", "carrying-capacity"]);
    return null;
  }
  gradeBreaks() {
    const S = this.S, m = this.moy();
    if (![3, 4, 5, 6].includes(m)) return "Firebreaks are graded from April to July, once the country dries and before the grass cures.";
    if (this.active().every((p) => p.breaks > S.t - 10)) return "The breaks are already graded for this year.";
    const km = this.active().reduce((s, p) => s + Math.sqrt(this.meta(p.id).km2) * 4, 0), cost = km * 95 * S.macro.costIdx * this.fuelF();
    this.pay(`Graded ${fmt(km)} km of firebreaks and fence lines`, "xFire", cost);
    for (const p of this.active()) p.breaks = S.t;
    S.mods.breaksWork = S.t;
    this.learnAll(["risk-register", "expected-value"]);
    return null;
  }
  earlyBurn(id) {
    const S = this.S, p = this.pad(id), m = this.moy();
    if (![3, 4, 5].includes(m)) return "Early burning is done from April to June, while the grass is still green enough to burn cool.";
    if (p.burnT > S.t - 10) return "This paddock has already been burnt this year.";
    const cost = (2500 + this.meta(id).km2 * 4) * S.macro.costIdx;
    this.pay(`Early dry-season burn, ${this.meta(id).name}`, "xFire", cost);
    p.feed *= 0.86;
    p.burnT = S.t;
    this.learnAll(["natural-capital", "self-insurance"]);
    return null;
  }
  drillBore(id) {
    const S = this.S, p = this.pad(id), meta = this.meta(id), c = this.boreCase(id);
    if (!p.owned) return "You can only develop country you hold the lease on.";
    if (c.full) return "Every worthwhile site in this paddock already has a water.";
    if (!this.roadsOpen()) return "The drilling rig can't get in during the wet.";
    if (S.cash - c.cost < -S.odLimit) return "Not enough cash or overdraft headroom.";
    this.learnAll(["marginal-analysis", "capex-opex", "npv", "limiting-factor"]);
    if (this.chance(DRY_HOLE_ODDS)) {
      const lost = DRY_HOLE_COST * S.macro.costIdx;
      this.pay(`Dry hole drilled in ${meta.name}`, "xOther", lost);
      this.learn("sunk-cost");
      this.news(`The driller went to 180 metres in ${meta.name} and found nothing worth pumping. The hole cost $${fmt(lost)}.`);
      return "dry";
    }
    let a = S.fixed.find((x) => x.id === "waters");
    if (!a) {
      a = { id: "waters", name: "New bores, tanks and pipelines", kind: "bld", cost: 0, acc: 0, life: 25 };
      S.fixed.push(a);
    }
    a.cost += c.cost;
    this.post(`New bore, tank and troughs in ${meta.name}`, [["bld", c.cost], ["cash", -c.cost]], "inv:assets");
    p.waters++;
    if (S.mods.writeOffWindow >= S.t) {
      S.mods.writeOff = { amt: (S.mods.writeOff?.amt || 0) + c.cost };
      this.learn("fiscal-policy");
    }
    this.learnAll(["carrying-capacity", "depreciation"]);
    return null;
  }
  /** Feeder steers on hand that are not already promised to a boat. */
  forwardRoom() {
    return Math.max(0, Math.floor(this.S.herd.steers2 - this.S.forwards.reduce((s, f) => s + f.n, 0)));
  }
  forwardPrice(m) {
    return this.priceKg("export", "steers2", m) * 0.985;
  }
  /** Contract feeder steers to the exporter for a month later this dry season. */
  addForward(n, m) {
    const S = this.S;
    if (!MUSTER_MONTHS.includes(m)) return "Boats are contracted for April to October.";
    let due = S.t;
    while (this.moy(due) !== m) due++;
    if (due - S.t > 8) return "Too far ahead.";
    if (S.mods.lxBan > S.t) return "No exporter is writing contracts while the trade is suspended.";
    n = Math.round(n);
    if (n < 100) return "Exporters contract in lots of at least 100 head.";
    const free = this.forwardRoom();
    if (n > free) return free >= 100 ? `You have ${fmt(free)} feeder steers that are not already under contract. The exporter will not sign for more than you can load.` : "You have no feeder steers free to contract: the exporter signs only for cattle you have on hand.";
    const price = this.forwardPrice(m);
    S.forwards.push({ id: S.fwdId++, n, price, due, made: S.t });
    this.learnAll(["hedging", "contracts"]);
    this.news(`You contracted ${fmt(n)} feeder steers to the exporter at $${price.toFixed(2)}/kg for the ${MONTHS_LONG[m]} boat.`);
    return null;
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
    const eqr = nwm / (am + extraDebt), lvr = (this.totalDebt() + extraDebt) / (this.landMarket() + extraAssets), ic = this.interestCover();
    const okE = eqr >= 0.5, okL = lvr <= 0.6, okI = ic === null || ic >= 1.5;
    return { eqr, lvr, ic, ok: okE && okL && okI, okE, okL, okI };
  }
  /** Which of the bank's three tests a check failed, each with its number and the mark it had to reach. */
  bankWhy(chk) {
    return [
      !chk.okE && `equity ratio ${Math.round(chk.eqr * 100)}% (the bank needs 50%)`,
      !chk.okL && `debt ${Math.round(chk.lvr * 100)}% of the lease value (the limit is 60%)`,
      !chk.okI && `interest cover ${chk.ic.toFixed(1)} times (the bank needs 1.5)`
    ].filter(Boolean).join(", ");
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
    const st = this.S.staff, r = STAFF[role];
    if (!r) return "Unknown role.";
    if (role === "pilot" && !this.S.own.heli) return "There is no helicopter for a pilot to fly.";
    if (role === "hand") st.hands++;
    else if (st[r.key]) return "That job is already filled.";
    else st[r.key] = 1;
    this.pay(`Recruitment and travel, ${r.name.toLowerCase()}`, "xWages", 3500);
    this.learnAll(["fixed-variable", "labour-capacity"]);
    return null;
  }
  fire(role) {
    const st = this.S.staff, r = STAFF[role];
    if (!r) return;
    if (role === "hand") {
      if (st.hands > 0) {
        st.hands--;
        st.morale -= 6;
        this.S.rep -= 1;
        this.pay("Redundancy payment and fares home", "xWages", 12e3);
      }
    } else if (st[r.key]) {
      st[r.key] = 0;
      st.morale -= 4;
      this.pay("Redundancy payment and fares home", "xWages", 14e3);
    }
    this.learn("turnover");
  }
  setCasual(n) {
    this.S.staff.casual = clamp2(n | 0, 0, 12);
    this.learn("casual-permanent");
  }
  payBonus(amt) {
    this.pay("Staff bonus", "xWages", amt);
    this.S.staff.morale = clamp2(this.S.staff.morale + amt / 2500, 0, 100);
    this.learn("morale");
  }
  safetyTraining() {
    if (this.S.staff.training) return;
    this.S.staff.training = true;
    this.pay("Safety training, helmets and a fatigue plan for the camp", "xOther", 18e3);
    this.learn("whs");
    this.S.rep += 1;
  }
  investBenefit(id) {
    const S = this.S, idx = S.macro.costIdx, w = this.waters();
    if (id === "solar") return w * 330 * 12 * idx * this.fuelF();
    if (id === "telemetry") return 45e3 * idx + (S.staff.boreRunner ? 0 : 6e4);
    if (id === "yards") return this.yearMusterCost() * 0.25 + this.head() * 0.04 * 6 * 12;
    if (id === "roadtrain") return this.yearTurnoff() * CHANNELS.export.freight * idx * this.fuelF() * 0.4 - 6e4 * idx;
    if (id === "heli") return this.yearMusterCost() * 0.5 - STAFF.pilot.wage * 12 * S.macro.wageIdx - 3e4 * idx;
    if (id === "fencing") return 11e4 * idx;
    if (id === "genetics") return S.herd.breeders * 0.04 * this.netHead("south", "steers1") * 0.9 + S.herd.steers2 * 12 * this.beefAUD();
    if (id === "quarters") return 3e4;
    return 0;
  }
  yearMusterCost() {
    return 2 * this.active().reduce((s, p) => s + this.meta(p.id).km2 * MUSTER_RATE * this.land(p.id).muster, 0) * this.S.macro.costIdx;
  }
  yearTurnoff() {
    const H = this.S.herd;
    return H.steers2 + H.steers3 + this.surplusHeifers() + H.breeders * H.cull;
  }
  investCost(id) {
    const i = INVEST.find((x) => x.id === id);
    return i.cost * (0.85 + 0.15 * this.S.macro.costIdx);
  }
  invest(id, financing) {
    const inv = INVEST.find((x) => x.id === id);
    if (this.S.own[id]) return "Already done.";
    const cost = this.investCost(id);
    if (financing === "loan") {
      const chk = this.borrow(cost, ["fencing", "quarters", "solar", "yards"].includes(id) ? 10 : 7, inv.name);
      if (!chk.ok) return `The bank declined the loan: ${this.bankWhy(chk)}.`;
    } else if (this.S.cash - cost < -this.S.odLimit) return "Not enough cash or overdraft headroom.";
    this.S.own[id] = true;
    if (this.S.mods.writeOffWindow >= this.S.t) {
      this.S.mods.writeOff = { amt: (this.S.mods.writeOff?.amt || 0) + cost };
      this.learn("fiscal-policy");
    }
    const kind = ["roadtrain", "heli", "telemetry", "solar"].includes(id) ? "mach" : "bld";
    if (id !== "genetics") {
      this.S.fixed.push({ id, name: inv.name, kind, cost, acc: 0, life: inv.life });
      this.post(`Purchased ${inv.name.toLowerCase()}`, [[kind, cost], ["cash", -cost]], "inv:assets");
    } else {
      this.S.herd.bulls += 40;
      this.post("Bought fertility-tested bulls and set up pregnancy testing", [["livestock", cost], ["cash", -cost]], "op:stock");
    }
    if (id === "quarters") {
      this.S.staff.morale = clamp2(this.S.staff.morale + 10, 0, 100);
      this.S.rep += 2;
    }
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
  /** The lease is valued the way the market does it: by the cattle it can safely carry. */
  landMarket() {
    return this.ratedCapacity() * this.S.macro.landIdx;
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
    const ca = [["Cash at bank", Math.max(0, cash)], ["Farm Management Deposits", b("fmd")], ["Prepaid insurance", b("prepaid")], ["Trade receivables", b("recv")]].filter((x) => x[1] > 0.5);
    const nca = [["Livestock (biological assets)", b("livestock")], ["Plant and machinery (net)", b("mach") + b("accMach")], ["Buildings, waters and improvements (net)", b("bld") + b("accBld")], ["Pastoral lease, at cost", b("land")]];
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
    const S = this.S, H = S.herd, m = this.moy(), t = S.t, st = S.staff;
    const R = this.report = { t, m, items: [], news: [], jobs: { muster: [], burn: [], fire: [] }, sales: [], weather: {}, cash0: S.cash, nw0: this.netWorthMarket(), profit0: this.profitYTD(), events: [], learned: [], deaths: 0 };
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
    if (m === 7 && t > 0) this.setEnso(t + 1);
    for (const s of (S.sched || []).filter((x) => x.t <= t)) SCHED[s.type]?.(this, s);
    S.sched = (S.sched || []).filter((x) => x.t > t);
    if (S.outLease && t >= S.outLease.until) {
      const op = this.pad("outstation");
      const back = op.ae;
      op.leased = false;
      op.ae = 0;
      S.outLease = null;
      this.spreadStock(back);
      this.news("Your lease on Lancewood Outstation has ended. The cattle are back on your own country.");
    }
    if (S.agist && t >= S.agist.until) {
      S.agist = null;
      this.spreadStock();
      this.news("The agistment cattle have been trucked home.");
    }
    if (m === 10) this.updateForecast();
    if (m === 2 && t > 0) this.newStationYear(R, item);
    const enso = S.climate.enso, rain = this.monthRain(m, enso);
    S.climate.rain.push(rain);
    if (S.climate.rain.length > 24) S.climate.rain.shift();
    S.climate.station.push(Math.round(rain * Math.exp(0.2 * this.gauss() - 0.02)));
    if (S.climate.station.length > 24) S.climate.station.shift();
    this.rainSettle(m, R);
    R.weather.rain = rain;
    R.weather.mean = RAIN_MEAN[m];
    const r12 = S.climate.rain.slice(-12), dryness = r12.reduce((a, b) => a + b, 0) / (RAIN_YEAR * r12.length / 12);
    R.weather.dryness = dryness;
    if ([2, 3].includes(m) && dryness < 0.62 && t > 2) {
      if (!(S.mods.drought > t)) {
        this.news("The wet has failed. The Barkly is drought-declared, with barely half its usual rain.");
        this.learn("supply-shock");
      }
      S.mods.drought = t + 11;
      S.stats.inDrought = true;
    } else if (S.stats.inDrought && !(S.mods.drought > t)) {
      if (!S.stats.droughtForced) S.stats.droughtSurvived = true;
      S.stats.inDrought = false;
      S.stats.droughtForced = false;
      this.news("A proper wet at last. The drought declaration has been lifted.");
    }
    S.climate.dam = clamp2(S.climate.dam + rain / 400 - (WET_MONTHS.includes(m) ? 0.02 : 0.07), 0.03, 1);
    R.weather.storm = rain > RAIN_MEAN[m] * 1.8 && rain > 60;
    if (m === 2 && rain > RAIN_MEAN[2] * 1.5) {
      S.mods.boggy = t + 2;
      item("A late burst of rain. The black soil will be too boggy to muster in April.");
    }
    this.macroStep(m);
    this.pricesStep();
    const round2 = ROUND_OF(m);
    if (round2 !== S.round.n) {
      if (S.round.n === 2 || S.round.n === 1 && round2 === 0) this.endOfMustering(R, item);
      S.round = { n: round2, handled: 0, sold: {}, base: round2 ? { calves: H.calves, steers1: H.steers1, heifers1: H.heifers1, steers2: H.steers2, steers3: H.steers3, heifers2: this.surplusHeifers(), culls: round2 === 2 ? Math.round(H.breeders * H.cull) : 0 } : {} };
    }
    const plan = Object.keys(S.plan.muster).filter((id) => S.plan.muster[id] && !this.musterBlock(id, m));
    const headPlanned = plan.reduce((s, id) => s + this.pad(id).ae, 0) / Math.max(1, this.herdAE()) * this.head();
    const need = this.labourNeed(headPlanned, m), supply = this.labourSupply(), strain = need / supply;
    R.labour = { need, supply };
    if (strain > 1.02) this.learnAll(["labour-capacity", "bottleneck"]);
    this.pastureStep(m, rain, R, item);
    this.herdStep(m, R, item, strain);
    for (const id of Object.keys(S.plan.muster)) {
      if (S.plan.muster[id] && this.musterBlock(id, m)) item(`${this.meta(id).name} was not mustered: ${this.musterBlock(id, m)}`);
    }
    for (const id of plan) this.muster(id, m, R, item, strain);
    S.plan.muster = {};
    if (S.own.yards && round2 && !plan.length && this.roadsOpen(m)) this.draft(0.04, R, item, "trap");
    this.deliverForwards(R, item);
    this.spreadStock();
    this.stationPerils(m, R, rain, item);
    this.perils(m, R, rain);
    R.wages = this.monthlyWages();
    this.pay("Wages and salaries (incl. super and keep)", "xWages", R.wages);
    if (st.casual) item(`${st.casual} contract musterer${st.casual > 1 ? "s" : ""} worked this month`, -st.casual * CASUAL_WAGE * S.macro.wageIdx);
    st.morale = clamp2(st.morale + ((st.cook ? 70 : 52) + (S.own.quarters ? 8 : 0) - st.morale) * 0.1 - 12 * Math.max(0, strain - 1) + (S.rep - 55) * 0.02, 0, 100);
    if (st.hands > 0 && st.injuredUntil < t) {
      const pInj = (0.01 + 0.2 * Math.max(0, strain - 1.05) + (plan.length ? 0.012 : 0)) * (st.training ? 0.45 : 1) * (st.headStockman ? 0.8 : 1);
      if (this.chance(pInj)) {
        st.injuredUntil = t + 2;
        S.ev.pending.push("injury");
        this.learn("whs");
      }
    }
    if (st.hands > 0 && st.morale < 38 && this.chance(0.16)) {
      st.hands--;
      st.morale = 55;
      this.news("A station hand has pulled the pin and caught the mail plane out. Replacing them mid-season will take time and money.");
      this.pay("Recruitment and fares for a replacement", "xWages", 6e3);
      this.learnAll(["turnover", "morale"]);
      S.rep -= 1;
    }
    st.casual = 0;
    const ci = S.macro.costIdx, w = this.waters();
    this.pay("Pastoral lease rent, rates, admin and accounting", "xOver", 21e3 * ci);
    this.pay("Station fuel, power and stores", "xOver", 14500 * ci * this.fuelF());
    this.pay(`Bore running: fuel, parts and the bore run for ${w} waters`, "xBore", w * (S.own.solar ? 190 : 520) * ci * (S.own.solar ? 1 : this.fuelF()));
    this.pay("General repairs and maintenance", "xRepairs", 24e3 * ci);
    this.pay("Animal health: vaccines, tags and dip", "xStock", this.head() * 0.5 * ci);
    const supp = H.supp === 2 ? SUPP[2].cost : H.supp === 1 && [5, 6, 7, 8, 9, 10].includes(m) ? SUPP[1].cost : 0;
    if (supp > 0) this.pay(`Supplement: ${SUPP[H.supp].name.toLowerCase()}`, "xSupp", supp * this.herdAE() * ci * this.usd("lick"));
    if (H.dogs && m === 4) this.pay("Wild dog baiting program", "xStock", 46e3 * ci);
    this.insMonthly(m, R);
    if (S.outLease) this.pay("Lease rent, Lancewood Outstation", "xLease", S.outLease.rent / 12);
    if (S.agist) this.earn(`Agistment: ${fmt(S.agist.head)} head at $${S.agist.rate.toFixed(2)} a week`, "revAgist", S.agist.head * S.agist.rate * 4.33);
    if (S.carbon && m === 5) this.carbonStep(item);
    this.financeStep(m, R, item);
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
    this.revalueHerd(R);
    this.solvency(R, item);
    R.profitM = (m === 5 ? R.npBeforeClose : this.profitYTD()) - R.profit0;
    this.snapshot(R);
    this.checkAch(R);
    const last = !S.over && S.t + 1 >= this.gameMonths;
    if (S.over || last) {
      S.ev.pending.length = 0;
      S.ev.open = [];
    } else this.drawEvents(m, R);
    if (last) this.settleAtEnd(item);
    if (S.cash < 0 && R.cash0 >= 0) this.learnAll(["working-capital"]);
    S.t++;
    if (S.t >= this.gameMonths && !S.over) {
      S.over = true;
      S.ended = "complete";
    }
    R.cash1 = S.cash;
    R.nw1 = this.netWorthMarket();
    R.cashM = R.cash1 - R.cash0 + R.pre.cash;
    R.profitMonth = R.profitM + R.pre.profit;
    const LAB = { loans: "Loan repayments and drawdowns", livestock: "Cattle sales and purchases", fmd: "Farm Management Deposits", mach: "Plant purchases", bld: "Buildings, waters and improvements", land: "Pastoral lease", taxPay: "Income tax", recv: "Money from debtors", retained: "Distributions", invEq: "Investor capital" };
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
    R.learned = this.takeNewConcepts();
    R.closed = true;
    return R;
  }
  // This month's rain in mm. Its own method so a station linked to a wider world (js/linked/) can take its weather from there.
  monthRain(m, enso) {
    const S = this.S, t = S.t, wet = WET_MONTHS.includes(m) || m === 3;
    const ef = (wet ? { elnino: 0.7, lanina: 1.32, neutral: 1 } : { elnino: 0.9, lanina: 1.15, neutral: 1 })[enso];
    return Math.round(RAIN_MEAN[m] * ef * Math.exp(0.5 * this.gauss() - 0.125) * (S.mods.dryspell > t ? 0.4 : 1) * (S.mods.wetspell > t ? 1.8 : 1));
  }
  // The Pacific is read for 1 September, before the build-up, and firmed up in November.
  setEnso(issued) {
    const S = this.S, prev = S.climate.enso;
    const r = this.rand();
    const tr = { neutral: [0.24, 0.24], elnino: [0.35, 0.1], lanina: [0.12, 0.4] }[prev];
    S.climate.enso = r < tr[0] ? "elnino" : r < tr[0] + tr[1] ? "lanina" : "neutral";
    if (S.t === 0) S.climate.enso = "neutral";
    this.makeForecast(false, issued);
  }
  makeForecast(sharp, issued = this.S.t) {
    const S = this.S, truth = S.climate.enso, hi = sharp ? 0.7 : 0.45, lo = sharp ? 0.06 : 0.12, sp = sharp ? 0.12 : 0.16;
    const el = truth === "elnino" ? hi + this.rand() * 0.2 : lo + this.rand() * sp, la = truth === "lanina" ? hi + this.rand() * 0.2 : lo + this.rand() * sp;
    S.climate.forecast = { el: Math.min(el, 0.9), la: Math.min(la, 0.9), issued, sharp };
    this.learnAll(["expected-value"]);
  }
  updateForecast() {
    this.makeForecast(true);
    const f = this.S.climate.forecast;
    if (f.el > 0.6) {
      this.news("The Bureau has declared an El Nino. A late, patchy wet is likely across the Top End and the Barkly.");
      this.learn("adverse-selection");
    } else if (f.la > 0.6) this.news("The Bureau has declared a La Nina. An early, heavy wet is likely, with flooding on the channels.");
    else this.news("The Bureau says the Pacific is neutral. Expect a near-average wet.");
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
    const beefIdx = this.usd("beef") / PX_BASE.beef;
    const fxT = 0.665 + 0.028 * (M.cash - 3.6) + 0.05 * (beefIdx - 1);
    const fx0 = M.fx;
    M.fx = clamp2(Math.exp(Math.log(M.fx) + 0.07 * (Math.log(fxT) - Math.log(M.fx)) + 0.021 * this.gauss() + (S.mods.fxShock && S.mods.fxShock.until > S.t ? S.mods.fxShock.d : 0)), 0.52, 0.85);
    if (Math.abs(M.fx - fx0) > 0.022) {
      this.news(`The Australian dollar ${M.fx > fx0 ? "jumped" : "slid"} to US${(M.fx * 100).toFixed(1)}\xA2, ${M.fx > fx0 ? "trimming" : "lifting"} what export cattle are worth in Australian dollars.`);
      this.learn("exchange-rate");
    }
    this.landStep(beefIdx);
    this.beefAvgStep();
    if (m === 6 && S.t > 1) {
      const rise = Math.round((M.infl + 0.4 + this.rand() * 0.5) * 4) / 4;
      M.wageIdx *= 1 + rise / 100;
      this.news(`The annual wage review lifted award wages ${rise.toFixed(2)}% from 1 July.`);
      if (rise < M.infl) this.learn("real-nominal");
    }
  }
  beefAvgStep() {
    const M = this.S.macro;
    M.beefAvg = M.beefAvg ? M.beefAvg + 0.08 * (this.beefAUD() - M.beefAvg) : this.beefAUD();
  }
  landStep(beefIdx) {
    const M = this.S.macro, S = this.S;
    M.landIdx *= 1 + 26e-4 + 0.03 * (beefIdx - 1) / 12 - 12e-4 * (M.cash - 3.6) + 4e-3 * this.gauss() - (S.mods.drought > S.t ? 2e-3 : 0) - (S.mods.lxBan > S.t ? 4e-3 : 0);
  }
  pricesStep() {
    const S = this.S;
    for (const k in S.px) {
      const p = S.px[k];
      p.base = Math.exp(Math.log(p.base) + 0.07 * (Math.log(PX_BASE[k] * (S.mods["trend_" + k] || 1)) - Math.log(p.base)) + PX_SIG[k] * this.gauss());
      p.shock *= 0.9;
      if (Math.abs(p.shock) < 4e-3) p.shock = 0;
    }
  }
  // ---------- Grass and water ----------
  pastureStep(m, rain, R, item) {
    const S = this.S;
    let demand = 0, fed = 0, short = [];
    for (const p of this.active()) {
      const land = this.land(p.id), ha = this.wateredKm2(p) * 100;
      if (m === 10) {
        p.carry = p.feed * 0.5;
        p.feed = p.carry;
        p.grown = 0;
        p.eaten = 0;
      }
      let grow = Math.max(0, rain - (land === LAND.redsoil ? RAIN_START / 2 : RAIN_START)) * land.rue * this.condF(p) * ha / 1e3;
      if (p.fireT > S.t - 3) grow *= 1.1;
      p.feed += grow;
      p.grown += grow;
      if (!WET_MONTHS.includes(m)) p.feed *= 0.93;
      const want = p.ae * EAT, got = Math.min(want, p.feed);
      const ahead = WET_MONTHS.includes(m) ? 3 : (10 - m + 12) % 12 + 3;
      let adq2 = want > 0 ? clamp2(p.feed / (want * ahead), 0, 1) ** 0.7 : 1;
      if (rain > 30 && WET_MONTHS.includes(m)) adq2 = Math.max(adq2, 0.88);
      if (p.down > 0) adq2 *= clamp2(1 - p.down / Math.max(1, p.waters), 0.5, 1);
      p.feed -= got;
      p.eaten += got;
      p.adq = adq2;
      if (want > 0 && got < want * 0.98) {
        p.bare++;
        short.push(this.meta(p.id).name);
      }
      demand += p.ae;
      fed += p.ae * adq2;
    }
    const adq = demand > 0 ? fed / demand : 1;
    R.pasture = { adq, short };
    if (short.length) {
      item(`Eaten out: ${short.join(", ")}. Cattle there are walking off condition.`);
      this.learnAll(["carrying-capacity", "natural-capital"]);
    }
    this.S.herd.adq = adq;
  }
  /** March: the cattle age a year, the country is scored on how hard it was used, and the muster rounds reset. */
  newStationYear(R, item) {
    const S = this.S, H = S.herd;
    for (const p of this.active()) {
      const u = this.use(p);
      p.useLast = u;
      let d = u < 0.3 ? 2 : u < 0.45 ? 0.5 : u < 0.55 ? -0.5 : -0.5 - Math.min(7.5, (u - 0.55) * 30);
      d -= Math.min(4, p.bare * 0.8);
      if (S.own.fencing) d += 1;
      if (p.burnT > S.t - 12) d += this.land(p.id).burnGain;
      if (p.fireT > S.t - 8) d -= 1.5 * this.land(p.id).fire / 1.8;
      p.cond = clamp2(p.cond + d, 15, 95);
      p.bare = 0;
      if (d < -2) this.learn("natural-capital");
    }
    H.w.steers3 = H.steers3 + H.steers2 > 0 ? (H.w.steers3 * H.steers3 + H.w.steers2 * H.steers2) / (H.steers3 + H.steers2) : H.w.steers3;
    H.steers3 += H.steers2;
    H.steers2 = H.steers1;
    H.w.steers2 = H.w.steers1;
    H.steers1 = 0;
    H.w.steers1 = CLASSES.steers1.w0;
    const joined = H.heifers2;
    H.breeders += joined;
    H.heifers2 = H.heifers1;
    H.w.heifers2 = H.w.heifers1;
    H.heifers1 = 0;
    H.w.heifers1 = CLASSES.heifers1.w0;
    const unweaned = (H.missed || 0) / Math.max(1, H.breeders);
    H.missed = 0;
    H.joinRate = clamp2(0.44 + 0.42 * (H.cond - 0.6) / 0.4 + (S.own.genetics ? 0.04 : 0) + (S.staff.headStockman ? 0.015 : 0) + (H.supp === 2 ? 0.04 : 0) - 0.6 * unweaned - (H.bulls / Math.max(1, H.breeders) < 0.028 ? 0.06 : 0) + 0.02 * this.gauss(), 0.28, 0.86);
    H.inCalf = H.breeders * H.joinRate;
    H.yearBreeders = H.breeders;
    H.weaned = 0;
    item(`A new station year. ${fmt(joined)} heifers joined the breeders, which now number ${fmt(H.breeders)}.`);
    this.learnAll(["biological-assets"]);
  }
  herdStep(m, R, item, strain) {
    const S = this.S, H = S.herd, adq = H.adq ?? 1, suppDry = H.supp >= 1 && [5, 6, 7, 8, 9, 10].includes(m), suppWet = H.supp === 2 && [11, 0, 1, 2, 3].includes(m);
    let gain = GAIN[m] + (suppDry ? 6 : 0) + (suppWet ? 4 : 0);
    if (gain > 0 && S.own.genetics) gain *= 1.06;
    gain = gain * adq - (1 - adq) * 26;
    for (const c of ["steers1", "steers2", "steers3"]) H.w[c] = clamp2(H.w[c] + gain * (c === "steers3" ? 0.8 : 1), 120, 640);
    for (const c of ["heifers1", "heifers2"]) H.w[c] = clamp2(H.w[c] + gain * 0.9, 110, 480);
    H.w.cows = clamp2(H.w.cows + (gain - 8) * 0.45 + (435 - H.w.cows) * 0.06, 330, 500);
    H.cond = clamp2(H.cond + (0.6 + 0.4 * adq + (suppDry ? 0.05 : 0) + (suppWet ? 0.03 : 0) - H.cond) * 0.25, 0.55, 1);
    const stress = 1 + 7 * Math.pow(1 - adq, 1.5) * ([7, 8, 9, 10, 11].includes(m) ? 1.5 : 1) * (H.supp ? 0.85 : 1);
    let dead = 0;
    const die = (c, r) => {
      const n = Math.min(H[c], Math.round(H[c] * r));
      H[c] -= n;
      dead += n;
    };
    die("breeders", 21e-4 * stress);
    die("bulls", 3e-3 * stress);
    die("calves", (H.dogs ? 5e-3 : 0.013) * stress);
    for (const c of ["steers1", "steers2", "steers3", "heifers1", "heifers2"]) die(c, 12e-4 * stress);
    R.deaths += dead;
    if (stress > 1.6) {
      item(`Poor feed cost about ${fmt(dead)} head this month.`);
      this.learn("natural-capital");
    }
    if (m === 0) {
      const n = Math.round((H.inCalf ?? H.breeders * H.joinRate) * 0.94 * (S.own.genetics ? 1 : 1 - H.cull * 0.5));
      H.calves += n;
      item(`Calving: about ${fmt(n)} calves on the ground, ${Math.round(n / Math.max(1, H.yearBreeders || H.breeders) * 100)} for every hundred cows joined last year.`);
      this.learnAll(["biological-assets", "accrual-cash"]);
    }
    if (m === 4) {
      const want = Math.round(H.breeders * 0.035), buy = Math.max(0, Math.round(want * 0.2 + Math.max(0, want * 0.8 - H.bulls))), old = Math.min(H.bulls, Math.round(H.bulls * 0.18));
      if (old > 0) {
        const amt = old * (680 * this.priceKg("meatworks", "steers3") * 0.95 - this.freight("meatworks"));
        H.bulls -= old;
        if (amt > 0) this.post(`Sold ${old} old bulls to the meatworks`, [["cash", amt], ["livestock", -amt]], "op:stock");
      }
      if (buy > 0) {
        const pr = 5400 * S.macro.costIdx, cost = buy * pr;
        H.bulls += buy;
        this.post(`Bought ${buy} Brahman bulls at $${fmt(pr)}`, [["livestock", cost], ["cash", -cost]], "op:stock");
        item(`Bull replacements: ${buy} bought, ${old} old bulls sold`, -cost);
      }
    }
  }
  /** Share the herd across the paddocks in the proportions it is already in. extra: cattle coming back from somewhere else. */
  spreadStock(extra = 0) {
    const act = this.active(), total = this.herdAE();
    let cur = act.reduce((s, p) => s + p.ae, 0);
    if (cur < 1) {
      let cap = 0;
      for (const p of act) cap += this.capacity(p);
      for (const p of act) p.ae = total * this.capacity(p) / cap;
      return;
    }
    for (const p of act) p.ae *= total / cur;
  }
  // ---------- Mustering and sales ----------
  muster(id, m, R, item, strain) {
    const S = this.S, p = this.pad(id), meta = this.meta(id), land = this.land(id), r = ROUND_OF(m);
    const cost = this.musterCost(id);
    this.pay(`Mustering ${meta.name}: helicopter and camp costs`, "xMuster", cost);
    const clean = Math.min(0.985, land.clean * (S.staff.headStockman ? 1.03 : 1) * (strain > 1.15 ? 0.92 : 1) * (S.own.yards ? 1.02 : 1));
    const h = p.ae / Math.max(1, this.herdAE()) * clean;
    if (strain > 1.15) item(`The camp was short-handed in ${meta.name}. Cattle were missed.`);
    p.done[r] = S.t;
    S.stats.musters++;
    R.jobs.muster.push(id);
    item(`Mustered ${meta.name}: about ${fmt(p.ae / this.aePerHead() * clean)} head through the yards`, -cost);
    this.draft(h, R, item, "muster");
    this.learnAll(["fixed-variable", "make-buy"]);
  }
  /** Brand, wean and draft the share h of the herd that is in the yards. */
  draft(h, R, item, how) {
    const S = this.S, H = S.herd, B = S.round.base, r = S.round.n;
    if (!r || h <= 0) return;
    S.round.handled += h;
    const fresh = { steers1: 0, heifers1: 0 };
    if (how === "muster") {
      const n = Math.min(H.calves, Math.round((B.calves || 0) * h * (r === 1 ? 0.72 : 1)));
      if (n > 0) {
        const w = r === 1 ? 168 + (this.moy() - 3) * 7 : 192, st = Math.round(n / 2), hf = n - st;
        H.w.steers1 = (H.w.steers1 * H.steers1 + w * st) / Math.max(1, H.steers1 + st);
        H.w.heifers1 = (H.w.heifers1 * H.heifers1 + (w - 10) * hf) / Math.max(1, H.heifers1 + hf);
        H.calves -= n;
        H.steers1 += st;
        H.heifers1 += hf;
        H.weaned += n;
        fresh.steers1 = st;
        fresh.heifers1 = hf;
        item(`Branded and weaned ${fmt(n)} calves at about ${Math.round(w)} kg`);
      }
    }
    for (const cls of SALE_CLASSES) {
      const ch = S.sell[cls] || "hold";
      if (ch === "hold") continue;
      const key = cls === "culls" ? "breeders" : cls;
      let n = cls in fresh ? fresh[cls] + Math.round((H[cls] - fresh[cls]) * h) : Math.round((B[cls] || 0) * h);
      n = Math.min(n, H[key] - (key === "breeders" ? 500 : 0));
      if (cls === "steers2") {
        const later = S.forwards.filter((f) => f.due > S.t + 1 && f.n > 0), keep = later.reduce((a, f) => a + f.n, 0), can = Math.max(0, H.steers2 - keep);
        if (n > can) {
          if (!R.heldFwd) {
            R.heldFwd = true;
            item(`${fmt(Math.min(keep, H.steers2))} feeder steers were held back for your boat ${later.length > 1 ? "contracts" : "contract"} (${[...new Set(later.map((f) => MONTHS_LONG[this.moy(f.due)]))].join(", ")}).`);
          }
          n = can;
        }
      }
      if (n < 1) continue;
      if (ch === "export" && this.exportShut()) {
        if (!R.noBoat) {
          R.noBoat = true;
          item(`${this.exportShut()} Cattle drafted for Darwin went back to the paddock.`);
          this.learn("sovereign-risk");
        }
        continue;
      }
      this.sellClass(cls, n, ch, R);
    }
  }
  /** Sell n head of a class through a channel. Cattle outside the weight window go to the next best market. Returns head sold. */
  sellClass(cls, n, ch, R) {
    const S = this.S, H = S.herd, key = cls === "culls" ? "breeders" : cls;
    n = Math.min(Math.round(n), H[key]);
    if (n < 1 || ch === "hold" || !this.roadsOpen()) return 0;
    const spec = this.inSpec(ch, cls);
    let inN = Math.round(n * spec), outN = n - inN, sold = 0;
    const one = (k, c) => {
      if (k < 1) return;
      const w = this.weight(cls), kg = w * 0.95;
      let pr = this.priceKg(c, cls), amt = k * kg * pr;
      const fr = k * this.freight(c);
      let fwdNote = "";
      if (c === "export" && cls === "steers2") for (const f of S.forwards.filter((x) => x.due <= S.t + 1 && x.n > 0)) {
        const d = Math.min(k, f.n);
        if (d <= 0) continue;
        const gain = d * kg * (f.price - pr);
        f.n -= d;
        f.delivered = (f.delivered || 0) + d;
        if (Math.abs(gain) > 1) this.post(`Forward contract: ${fmt(d)} steers delivered at $${f.price.toFixed(2)}/kg`, [["cash", gain], ["revMkt", -gain]], "op:receipts");
        if (f.price > pr) S.stats.hedgeWins++;
        fwdNote = ` (${fmt(d)} on contract at $${f.price.toFixed(2)})`;
        if (f.n < 1) S.forwards = S.forwards.filter((x) => x !== f);
      }
      this.post(`Sold ${fmt(k)} ${SALE_NAMES[cls].toLowerCase()} to ${CHANNELS[c].short} at $${pr.toFixed(2)}/kg, ${Math.round(w)} kg`, [["cash", amt], ["livestock", -amt]], "op:stock");
      this.pay(`Road trains to ${CHANNELS[c].short}: ${fmt(k)} head`, "xFreight", fr);
      H[key] -= k;
      sold += k;
      S.stats.sold += k;
      S.stats.fySold[this.fyLabel()] = (S.stats.fySold[this.fyLabel()] || 0) + k;
      if (R) {
        R.sales.push({ cls, ch: c, n: k, w, pr, amt, fr });
        R.items.push({ text: `Sold ${fmt(k)} ${SALE_NAMES[cls].toLowerCase()} to ${CHANNELS[c].short}: ${Math.round(w)} kg at $${pr.toFixed(2)}/kg${fwdNote}`, amt: amt - fr });
      }
      if (this.chance(Math.min(0.08, k / 160 / 400))) {
        const lost = Math.min(k, 60 + Math.floor(this.rand() * 100));
        this.addLoss("livestock", "transit", "Road train rollover", `A trailer went over on the highway. ${lost} head were killed or had to be destroyed.`, lost * kg * pr, { acct: "xLoss" });
      }
    };
    one(inN, ch);
    if (outN > 0) {
      const alt = ch === "export" ? this.weight(cls) > 350 ? "south" : "hold" : ch === "meatworks" ? "south" : "hold";
      if (alt === "hold") {
        if (R) R.items.push({ text: `${fmt(outN)} ${SALE_NAMES[cls].toLowerCase()} were outside the ${CHANNELS[ch].short} weight window and went back to the paddock.` });
      } else {
        if (R) R.items.push({ text: `${fmt(outN)} ${SALE_NAMES[cls].toLowerCase()} were over the boat's ${CHANNELS[ch].spec[1]} kg limit and went east instead.` });
        one(outN, alt);
      }
      this.learn("quality");
    }
    this.learnAll(["price-taker", "biological-assets", "accrual-cash", "freight-costs"]);
    if (ch === "export") this.learnAll(["exchange-rate", "seasonality"]);
    return sold;
  }
  deliverForwards(R, item) {
    const S = this.S, H = S.herd;
    for (const f of S.forwards.filter((x) => x.due === S.t && x.n > 0)) {
      if (this.exportShut()) break;
      const n = Math.min(f.n, H.steers2);
      if (n < 1) continue;
      const gather = n * 14 * S.macro.costIdx * (S.own.yards ? 0.6 : 1);
      this.pay(`Special muster of ${fmt(n)} contract steers for the boat`, "xMuster", gather);
      const sold = this.sellClass("steers2", n, "export", R);
      item(`${fmt(sold)} contract steers were gathered and trucked to the ${MONTHS_LONG[this.moy()]} boat${sold < n ? `; ${fmt(n - sold)} were outside the boat's weight window` : ""}`, -gather);
    }
    for (const f of S.forwards.slice()) {
      if (S.t <= f.due) continue;
      if (S.mods.lxBan > S.t) {
        item(`The suspension voided your contract for ${fmt(f.n)} steers. Nobody pays, nobody delivers.`);
        this.learn("sovereign-risk");
      } else if (f.n > 0) {
        const spot = this.priceKg("export", "steers2"), cost = f.n * (300 * Math.max(0, spot - f.price) + 28);
        this.pay(`Washout of ${fmt(f.n)} undelivered contract steers`, "xOther", cost);
        item(`You couldn't fill a boat contract for ${fmt(f.n)} steers. The washout cost`, -cost);
        this.learn("contracts");
        S.rep -= 1;
      }
      S.forwards = S.forwards.filter((x) => x !== f);
    }
  }
  endOfMustering(R, item) {
    const S = this.S, H = S.herd;
    if (H.lastBrand && H.lastBrand.t > S.t - 6) return;
    const rate = this.brandingRate();
    H.lastBrand = { t: S.t, rate, weaned: H.weaned };
    S.stats.bestBrand = Math.max(S.stats.bestBrand, rate);
    H.missed = H.calves;
    item(`Mustering is over for the year. ${fmt(H.weaned)} calves weaned: ${Math.round(rate * 100)} for every hundred breeders.${H.calves > H.yearBreeders * 0.1 ? ` About ${fmt(H.calves)} calves were missed and are still on their mothers.` : ""}`);
  }
  // ---------- Station perils: bores and grass fires ----------
  stationPerils(m, R, rain, item) {
    const S = this.S, t = S.t, ci = S.macro.costIdx;
    for (const p of this.active()) {
      const meta = this.meta(p.id);
      p.down = 0;
      const pFail = 1 - Math.pow(1 - (S.staff.boreRunner ? 0.011 : 0.03) * (S.own.solar ? 0.8 : 1), p.waters);
      if (this.chance(pFail)) {
        p.down = 1;
        const seen = S.staff.boreRunner || S.own.telemetry, hot = [8, 9, 10, 11, 0, 1].includes(m);
        this.addLoss("machinery", "bore", `Bore down in ${meta.name}`, `A pump ${this.chance(0.5) ? "engine seized" : "column dropped down the hole"} on one of the waters in ${meta.name}. ${seen ? "It was spotted on the bore run and the cattle were shifted to the next water." : "Nobody was checking the waters."}`, (15e3 + this.rand() * 3e4) * ci, { acct: "xRepairs" });
        if (!seen && hot && rain < 30) {
          const H = S.herd, n = Math.min(H.breeders - 500, Math.round(p.ae / Math.max(1, p.waters) / this.aePerHead() * (0.15 + this.rand() * 0.3)));
          if (n > 0) {
            H.breeders -= Math.round(n * 0.6);
            H.steers2 = Math.max(0, H.steers2 - Math.round(n * 0.2));
            H.calves = Math.max(0, H.calves - Math.round(n * 0.2));
            S.stats.perished += n;
            R.deaths += n;
            this.addLoss("livestock", "perish", "Cattle perished at a dry trough", `About ${n} head died of thirst around the failed bore in ${meta.name} before anyone found it.`, n * this.valueHead("breeders") * 0.8, { payLoss: false });
            this.news(`Cattle perished at a dry trough in ${meta.name}. A bore runner or water monitoring would have caught it.`);
            S.rep -= 3;
            this.learnAll(["risk-register", "csr"]);
          }
        }
      }
      if ([7, 8, 9, 10].includes(m) && p.feed > 50 && p.fireT < t - 6) {
        const land = this.land(p.id), fuel = p.feed / (this.wateredKm2(p) * 100 + 1);
        const odds = 0.028 * land.fire * clamp2(fuel / 0.35, 0.3, 1.8) * (p.breaks > t - 10 ? 0.55 : 1) * (p.burnT > t - 10 ? 0.3 : 1) * (S.climate.enso === "elnino" ? 1.25 : 1) * (S.mods.fireW || 1);
        if (this.chance(odds)) {
          const frac = (0.3 + this.rand() * 0.4) * (p.breaks > t - 10 ? 0.6 : 1), lost = p.feed * frac;
          p.feed -= lost;
          p.fireT = t;
          R.jobs.fire.push(p.id);
          this.addLoss("property", "fire", `Grass fire in ${meta.name}`, `A fire ${m >= 9 ? "lit by dry lightning" : "that started near the highway"} burnt about ${Math.round(frac * 100)}% of the feed in ${meta.name}${p.breaks > t - 10 ? " before it was pulled up on the graded breaks" : ""}. Fences and poly pipe need replacing. Grass is not insurable.`, meta.km2 * 55 * frac * ci, { cat: 0.02 });
          this.news(`Fire went through ${meta.name}, taking about ${Math.round(frac * 100)}% of the standing feed.`);
          this.learnAll(["risk-register", "natural-capital"]);
          if (frac > 0.5 && this.chance(0.4)) {
            const H = S.herd, n = Math.min(H.breeders - 500, 30 + Math.floor(this.rand() * 120));
            if (n > 0) {
              H.breeders -= n;
              R.deaths += n;
              this.addLoss("livestock", "fire", "Cattle lost in the fire", `${n} breeders were caught against a fence by the fire front in ${meta.name}.`, n * this.valueHead("breeders"), { payLoss: false });
            }
          }
        }
      }
    }
  }
  financeStep(m, R, item) {
    const S = this.S, M = S.macro;
    let int = 0;
    for (const l of S.loans.slice()) {
      const rate = this.loanRate(l), i = l.bal * rate / 1200;
      const pmt = l.io > S.t ? i : Math.min(l.bal + i, annuity(l.bal, rate, l.months));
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
  revalueHerd(R) {
    const fv = this.herdValue(), cur = this.bal("livestock"), d = fv - cur;
    if (Math.abs(d) > 1) {
      this.post(d > 0 ? "Livestock revalued to fair value (gain)" : "Livestock revalued to fair value (loss)", [["livestock", d], ["revStock", -d]]);
      if (Math.abs(d) > 2e5) this.learn("biological-assets");
    }
    R.herdChange = d;
  }
  // The early burning trial: credits for cutting late dry-season fires with early burning on the scrub and spinifex country.
  carbonStep(item) {
    const S = this.S, burnt = this.active().filter((p) => p.burnT > S.t - 6 && this.land(p.id).burnGain > 0), late = this.active().filter((p) => p.fireT > S.t - 12 && this.land(p.id).burnGain > 0);
    const km2 = burnt.reduce((s, p) => s + this.meta(p.id).km2, 0) - late.reduce((s, p) => s + this.meta(p.id).km2, 0) * 0.5;
    const credits = Math.max(0, Math.round(km2 * 1.6));
    if (credits > 0) {
      const pr = 34 * S.macro.costIdx, amt = credits * pr;
      this.earn(`Sold ${fmt(credits)} carbon credits at $${pr.toFixed(0)}`, "revOther", amt);
      item(`Early burning trial: ${fmt(credits)} credits issued for cooler, earlier fires`, amt);
      this.learn("carbon-markets");
    } else item("The early burning trial earned no credits this year: no early burning was done, or late fires undid it.");
  }
  yearEnd(R, item) {
    const S = this.S, L = S.ledger;
    const is = this.incomeStatement();
    const herdCh = this.bal("livestock") - (L.openStock || 0);
    let taxable = is.pbt - herdCh * 0.6 - (S.tax.fmdIn || 0) + (S.tax.fmdOut || 0);
    const work = { pbt: is.pbt, herdCh, herd: -herdCh * 0.6, fmdIn: S.tax.fmdIn || 0, fmdOut: S.tax.fmdOut || 0, writeOff: S.mods.writeOff ? S.mods.writeOff.amt : 0 };
    if (S.mods.writeOff) {
      taxable -= S.mods.writeOff.amt;
      S.mods.writeOff = null;
    }
    work.before = taxable;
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
    const final = this.incomeStatement(), np = final.np;
    R.npBeforeClose = np;
    R.taxM = tax;
    if (S.investor && np > 0) S.investor.owed = np * S.investor.share;
    const lines = [];
    let net = 0;
    for (const a in ACCT) if (["R", "X"].includes(ACCT[a][0]) && Math.abs(this.bal(a)) > 1e-3) {
      lines.push([a, -this.bal(a)]);
      net += -this.bal(a);
    }
    lines.push(["retained", -net]);
    const snap = { fy: this.fyLabel(), is: final, cf: this.cashFlow(), bs: null, taxable, tax, used, taxWork: work, lossCF: S.tax.lossCF, nw: this.netWorthMarket(), ratios: this.ratios(final), sold: S.stats.fySold[this.fyLabel()] || 0, brand: S.herd.lastBrand ? S.herd.lastBrand.rate : null };
    this.post(`Closing entries for ${this.fyLabel()}: profit to retained earnings`, lines);
    snap.bs = this.balanceSheet();
    L.prev = snap;
    L.years.push(snap);
    L.cf = {};
    L.openStock = this.bal("livestock");
    this.learnAll(["closing-entries", "three-statements", "double-entry"]);
    S.ev.pending.push("annual");
    item(`${snap.fy} closed. Net profit after tax`, np);
  }
  ratios(is = this.incomeStatement()) {
    const am = this.assetsMarket(), nw = this.netWorthMarket();
    const ebit = is.pbt + this.bal("xInt");
    return { roa: ebit / am, roe: is.np / nw, eqr: nw / am, lvr: this.totalDebt() / this.landMarket(), margin: is.rev > 0 ? is.np / is.rev : 0 };
  }
  /** Emergency loans still being repaid. The bank grants at most EMERGENCY_MAX of them at a time. */
  emergencyLoans() {
    return this.S.loans.filter((l) => String(l.id).startsWith("emerg")).length;
  }
  solvency(R, item) {
    const S = this.S, H = S.herd;
    if (S.cash < -S.odLimit) {
      const sold = [], roads = this.roadsOpen();
      if (roads) for (const cls of ["steers3", "steers2", "heifers2", "steers1", "heifers1", "culls"]) {
        if (S.cash >= -S.odLimit) break;
        const key = cls === "culls" ? "breeders" : cls, ch = cls === "culls" || cls === "steers3" ? "meatworks" : "south", net = this.netHead(ch, cls) * 0.9;
        if (net <= 0) continue;
        const n = Math.min(H[key] - (key === "breeders" ? 2e3 : 0), Math.ceil((-S.odLimit - S.cash) / net));
        if (n < 1) continue;
        if (key === "breeders" && H.inCalf) H.inCalf *= 1 - n / H.breeders;
        const amt = n * net;
        H[key] -= n;
        this.post(`Forced sale of ${fmt(n)} ${SALE_NAMES[cls].toLowerCase()}`, [["cash", amt], ["livestock", -amt]], "op:stock");
        sold.push(`${fmt(n)} ${SALE_NAMES[cls].toLowerCase()}`);
      }
      this.spreadStock();
      const sales = sold.length ? `The bank forced the sale of ${sold.length > 1 ? sold.slice(0, -1).join(", ") + " and " + sold[sold.length - 1] : sold[0]}` : "";
      const nothing = roads ? "There were no cattle left that the bank could sell quickly" : "The roads are cut, so the bank could not sell any cattle";
      if (S.cash < -S.odLimit) {
        const amt = -S.odLimit - S.cash + 25e4, had = this.emergencyLoans();
        if (this.equityRatio() > 0.4 && had < EMERGENCY_MAX) {
          S.loans.push({ id: "emerg" + S.t, name: "Emergency loan (3 yr)", bal: amt, margin: 6, months: 36, kind: "term" });
          this.post("Emergency loan from the bank", [["cash", amt], ["loans", -amt]], "fin:draw");
          const left = EMERGENCY_MAX - had - 1;
          this.news(`The bank granted an emergency loan at a punishing rate. ${left > 0 ? "It will do that once more at most." : "It will not grant another while these are being repaid."}`);
          item(`You went past your overdraft limit. ${sales ? sales + ", and covered the rest with an emergency loan." : nothing + ", and it covered the gap with an emergency loan."} ${left > 0 ? "It will grant one more at most." : "It will not grant another: next time it appoints receivers."}`);
        } else {
          S.over = true;
          S.ended = "receivership";
          this.news(`Rural Bank has appointed receivers to ${S.farmName}.`);
          const why = had >= EMERGENCY_MAX ? `with ${had === 2 ? "two" : had} emergency loans still unpaid the bank would not lend again` : "with so little of the station still yours the bank would not lend more";
          item(`You went past your overdraft limit. ${sales ? sales + ". It was not enough, and" : nothing + ", and"} ${why}. It has appointed receivers.`);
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
      item("Your share of the station fell below 35%, the floor in the loan covenant. The bank has appointed receivers.");
    } else if (eqr < 0.5) {
      if (!S.ev.flags.covWarn || S.t - S.ev.flags.covWarn > 6) {
        S.ev.flags.covWarn = S.t;
        S.ev.pending.push("covenant");
      }
      this.learn("covenants");
    }
    S.rep = clamp2(S.rep, 0, 100);
    if (S.over && S.ended === "receivership") {
      S.ev.pending.length = 0;
      S.ins.queue.length = 0;
    }
  }
  snapshot(R) {
    const S = this.S, h = S.hist, ytd = this.profitYTD();
    const intM = R?.interest || 0, monthProfit = R ? R.profitM + (R.taxM || 0) : 0;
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
      beef: this.beefAUD(),
      boat: this.priceKg("export", "steers2"),
      south: this.priceKg("south", "steers2"),
      cow: this.priceKg("meatworks", "culls"),
      diesel: this.dieselAUD(),
      head: this.head(),
      adq: S.herd.adq ?? 1,
      rain: S.climate.rain[S.climate.rain.length - 1] ?? 0
    });
    if (h.length > 100) h.shift();
  }
  /** The six years are up: bills still waiting on a claim card are settled the cheaper way, so the appraisal counts them. */
  settleAtEnd(item) {
    const S = this.S;
    for (const c of S.ins.queue.slice()) {
      const lodge = c.covered && c.payout > 0.5, cost = (c.payLoss ? c.amount : 0) - (lodge ? c.payout : 0);
      this.settleClaim(c.id, lodge);
      item(`${c.title}: ${lodge ? `claimed on your ${c.policy} policy, which paid $${fmt(c.payout)}` : c.payLoss ? "paid from the station account" : "the loss is yours"}`, -cost);
    }
  }
  drawEvents(m, R) {
    const S = this.S, ctx = this;
    const due = S.ev.pending.splice(0);
    const elig = EVENTS.filter((e) => !e.forced && !(e.once && S.ev.seen[e.id]) && !(S.ev.cooldown[e.id] > S.t) && (!e.when || e.when(ctx, m)));
    let n = 0;
    for (const e of elig.filter((e2) => e2.scheduled)) {
      due.push(e.id);
      n++;
    }
    if (n === 0 && S.t > 0 && this.chance(0.6)) {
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
  // nw: score a different net worth with the same sum (the goal banner passes a twelve-month average, see ratingSoFar()).
  appraisal(o = {}) {
    const S = this.S, h0 = S.nw0 || 1, nw = o.nw ?? this.ownerNetWorth() + (S.ended === "sold" ? S.saleBonus || 0 : 0);
    const years = Math.max(1, S.t / 12), cagr = Math.pow(Math.max(0.01, nw / h0), 1 / years) - 1;
    const act = this.active(), country = act.reduce((s, p) => s + p.cond * this.meta(p.id).km2, 0) / act.reduce((s, p) => s + this.meta(p.id).km2, 0);
    const learned = Object.keys(S.concepts).length, total = Object.keys(CONCEPTS).length;
    let pts = clamp2((cagr * 100 + 2) * 6, 0, 60) + clamp2((country - 50) * 0.7, 0, 20) + clamp2((S.rep - 40) * 0.35, 0, 15) + learned / total * 10;
    if (S.ended === "receivership") pts = Math.min(pts, 8);
    const grade = pts >= 80 ? "AAA" : pts >= 70 ? "AA" : pts >= 60 ? "A" : pts >= 50 ? "BBB" : pts >= 40 ? "BB" : pts >= 30 ? "B" : pts >= 15 ? "CCC" : "D";
    return { nw, cagr, soil: country, country, rep: S.rep, learned, total, pts: Math.round(pts), grade, months: S.t };
  }
};
Object.assign(Game.prototype, InsuranceMethods);
Game.prototype.ratingSoFar = function() {
  const S = this.S, share = S.investor ? 1 - S.investor.share : 1, h = S.hist.slice(-12);
  if (S.over || h.length < 12) return { ...this.appraisal(), rated: !!S.over };
  return { ...this.appraisal({ nw: h.reduce((s, x) => s + x.nw, 0) / h.length * share }), nwNow: this.ownerNetWorth(), rated: true };
};

// js/linked/autopilot.js
var CHOICE = {
  outlook: 0,
  annual: 1,
  injury: 0,
  covenant: 0,
  lxban: 0,
  dogs: 0,
  agistin: 0,
  outstation: 2,
  investor: 1,
  fixrate: 1,
  trader: 1,
  failedwet: 0,
  wageclaim: 0,
  fmdscare: 0,
  carbon: 0,
  pipeline: 1,
  buffel: 1,
  fire: 0,
  flood: 0,
  bankreview: 1,
  takeover: 1,
  droughtloan: (g) => g.S.cash < 5e5 ? 0 : 1
};
var CASH_BUFFER = 3e6;
var STOCK_TO = 0.78;
function pilotBefore(g) {
  const S = g.S, H = S.herd, m = g.moy(), t = S.t;
  if (S.over) return;
  const drought = S.mods.drought > t, banned = S.mods.lxBan > t;
  const feeder = banned ? "south" : "export";
  const want = { steers2: feeder, heifers2: feeder, steers3: "meatworks", culls: "meatworks", steers1: drought ? "south" : "hold", heifers1: drought ? "south" : "hold" };
  for (const c in want) if (S.sell[c] !== want[c]) g.setSell(c, want[c]);
  if (m === 2) {
    const ratio = g.herdAE() / Math.max(1, g.ratedCapacity(false));
    g.setHerd({ target: H.target * Math.max(0.9, Math.min(1.1, STOCK_TO / Math.max(0.3, ratio))) });
  }
  g.setHerd({ cull: drought ? 0.2 : 0.13, supp: 1, dogs: true });
  if ([4, 5, 6, 8, 9].includes(m)) {
    for (const p of g.active()) if (!S.plan.muster[p.id]) g.planMuster(p.id);
  }
  if (m === 4) g.gradeBreaks();
  const lab = g.labourNow();
  g.setCasual(lab.need > lab.supply ? Math.ceil((lab.need - lab.supply) / 0.95) : 0);
  if (S.cash < -S.odLimit * 0.6) {
    const need = Math.ceil((-S.cash + 25e4) / 25e4) * 25e4;
    if (g.bankCheck(need).ok) g.borrow(need, 5, "Working capital loan");
  }
  if (m === 6 && S.ledger.prev) {
    const draw = Math.max(Math.min(0.8 * S.ledger.prev.is.np, S.cash - CASH_BUFFER), S.cash - 3 * CASH_BUFFER);
    if (draw > 1e3) g.post("Drawings by the owners", [["retained", draw], ["cash", -draw]], "fin:dist");
    for (const a of S.fixed.filter((x) => x.kind === "mach" && x.acc > x.cost * 0.6)) {
      const q = a.cost * 0.25, idx = a.idx || 1, cost = Math.round(q * S.macro.costIdx / idx);
      if (S.cash - cost < -S.odLimit / 2) continue;
      g.post(`Scrapped old ${a.name.toLowerCase()}`, [["accMach", q], ["mach", -q]]);
      g.post(`Renewed ${a.name.toLowerCase()}`, [["mach", cost], ["cash", -cost]], "inv:assets");
      const kept = a.cost - q;
      a.idx = (kept + cost) / (kept / idx + cost / S.macro.costIdx);
      a.cost = kept + cost;
      a.acc -= q;
    }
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

// js/linked/adapter.js
var LINK_VERSION = 1;
var SITE_ID = "station";
var PX_BASE2 = Object.fromEntries(Object.entries(newState(1).px).map(([k, p]) => [k, p.base]));
var HUB_OWNED_EVENTS = ["lxban", "permits", "asiaboom", "fuel", "fxslump", "recession", "writeoff", "takeover"];
var NEVER = 1e9;
var NORMAL_FARM_SPREAD = 3.4;
var NORMAL_FUEL = 190;
var NORMAL_OUTPUT = 67e5;
var ENSO = (e) => e > 0.5 ? "elnino" : e < -0.5 ? "lanina" : "neutral";
var num = (x, d) => typeof x === "number" && Number.isFinite(x) ? x : d;
var round = (x, n = 0) => {
  const k = 10 ** n;
  return Math.round(x * k) / k;
};
function readEconomy(snap, world = {}) {
  const n = snap.national || {}, r = snap.region || {}, w = r.weather || {};
  const c = { ...world.commodity || {}, ...snap.commodity || {} };
  const lx = snap.trade?.liveExport || world.liveExport || {};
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
    fuel: num(n.fuelPrice, NORMAL_FUEL),
    px: { beef: num(c.beef, 100) / 100 },
    lxDemand: num(lx.demand, 100),
    lxOpen: lx.open !== false,
    rain: clamp2(num(w.rainfallAnomaly, 0), -1, 1),
    soil: num(w.soilMoisture, 0.5),
    fire: num(w.fireDanger, 0),
    enso: num(r.enso, 0),
    shocks: (snap.shocks || []).filter((s) => s.stage === "active").map((s) => ({ id: String(s.id), severity: s.severity || "major" })),
    programs: (snap.policy?.programs || []).slice()
  };
}
var LinkedGame = class extends Game {
  get linked() {
    return true;
  }
  // A linked station has no last month: it runs for as long as the hub does.
  get gameMonths() {
    return Infinity;
  }
  year(t = this.S.t) {
    return this.S.link.y0 + Math.floor((2 + t) / 12);
  }
  /** The hub month this station is about to play, as "2027-03". */
  get nextDate() {
    return `${this.year()}-${String(this.moy() + 1).padStart(2, "0")}`;
  }
  setEconomy(eco) {
    if (eco.date !== this.nextDate) throw new Error(`The station is at ${this.nextDate} but was handed the economy for ${eco.date}.`);
    this.S.link.eco = eco;
  }
  /**
   * Show the economy of the month about to be played. Between months the station's own figures are last month's, so
   * the page asks the hub for this month's and the cash rate, inflation and dollar on screen match the map. The
   * figures the month was last stepped with are kept in link.prev, so the month step still reports what changed.
   * Returns true if anything on screen moved. Only the page calls this: a station the hub runs itself never does.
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
    M.costIdx *= 1 + M.infl / 1200;
    L.level *= 1 + M.infl / 1200;
    if (Math.abs(M.cash - cash0) > 1e-3 && S.t > 0) {
      const up = M.cash > cash0;
      this.news(`The Reserve Bank ${up ? "raised" : "cut"} the cash rate to ${M.cash.toFixed(2)}%. Inflation is running at ${M.infl.toFixed(1)}%.`);
      this.learnAll(["cash-rate", "inflation"]);
      if (up) this.learn("interest-rate-risk");
    }
    if (Math.abs(M.fx - fx0) > 0.022 && S.t > 0) {
      this.news(`The Australian dollar ${M.fx > fx0 ? "jumped" : "slid"} to US${(M.fx * 100).toFixed(1)}\xA2, ${M.fx > fx0 ? "trimming" : "lifting"} what export cattle are worth in Australian dollars.`);
      this.learn("exchange-rate");
    }
    this.landStep(this.usd("beef") / PX_BASE2.beef / L.level);
    M.landIdx *= 1 + M.infl / 1200 - 26e-4;
    this.beefAvgStep();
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
      L.local[k] = Math.exp(0.8 * Math.log(L.local[k] || 1) + 0.012 * this.gauss());
      const p = S.px[k], trend = S.mods["trend_" + k] || 1;
      if (k === "beef") p.base = PX_BASE2.beef * e.px.beef * L.level * trend * L.local[k];
      else if (k === "lx") p.base = PX_BASE2.lx * clamp2(Math.pow(Math.max(e.lxDemand, 20) / 100, 0.4), 0.6, 1.3) * trend * L.local[k];
      else if (k === "diesel") p.base = PX_BASE2.diesel * (e.fuel / NORMAL_FUEL) * (S.macro.fx / 0.66) * L.local[k];
      else p.base = PX_BASE2[k] * L.level * trend * L.local[k];
      p.shock *= 0.9;
      if (Math.abs(p.shock) < 4e-3) p.shock = 0;
    }
  }
  // ---------- Season in ----------
  monthRain(m) {
    const S = this.S, t = S.t, e = S.link.eco;
    return Math.round(RAIN_MEAN[m] * Math.exp(0.85 * e.rain - 0.06) * Math.exp(0.28 * this.gauss() - 0.04) * (S.mods.dryspell > t ? 0.4 : 1) * (S.mods.wetspell > t ? 1.8 : 1));
  }
  setEnso(issued) {
    const S = this.S, e = S.link && S.link.eco;
    if (!e) return super.setEnso(issued);
    S.climate.enso = ENSO(e.enso);
    this.makeForecast(false, issued);
  }
  /** Carry the hub's season, shocks and the state of the Darwin trade into the station before the month runs. */
  beforeMonth() {
    const S = this.S, L = S.link, e = L.eco, t = S.t;
    S.climate.enso = ENSO(e.enso);
    const live = {};
    for (const s of e.shocks) {
      live[s.id] = 1;
      if (/drought/.test(s.id)) S.mods.dryspell = Math.max(S.mods.dryspell || 0, t + 1);
      else if (/flood|cyclone/.test(s.id)) S.mods.wetspell = Math.max(S.mods.wetspell || 0, t + 1);
    }
    L.shocks = live;
    if (!e.lxOpen) {
      if (!L.lxShut) {
        this.news("Canberra has suspended live cattle exports. No boats are loading in Darwin until further notice.");
        this.learn("sovereign-risk");
      }
      S.mods.lxBan = t + 2;
      L.lxShut = true;
    } else if (L.lxShut) {
      L.lxShut = false;
      S.mods.lxBan = 0;
      this.news("Live cattle exports have resumed from Darwin. Orders will take months to recover.");
    }
  }
  // ---------- The month ----------
  advance() {
    const S = this.S, L = S.link;
    if (!L.eco || L.eco.date !== this.nextDate) throw new Error(`The station needs the economy for ${this.nextDate} before it can play the month.`);
    this.beforeMonth();
    const R = super.advance();
    R.link = buildReport(this, R);
    L.last = R.link;
    if (S.ledger.years.length > 12) S.ledger.years.splice(0, S.ledger.years.length - 12);
    return R;
  }
};
var SKIP = /^(Opening balances|Closing entries)/;
function monthFlows(g, t) {
  const f = { other: 0, receipts: 0, stockSales: 0, stockBought: 0, suppliers: 0, capex: 0, taxPaid: 0, borrowed: 0, repaid: 0, insurance: 0 };
  for (const e of g.S.ledger.journal) {
    if (e.t !== t || SKIP.test(e.d)) continue;
    const cash = (e.l.find(([a]) => a === "cash") || [0, 0])[1], other = (e.l.find(([a]) => a !== "cash") || [""])[0];
    for (const [a, v] of e.l) if (a === "revAgist" || a === "revOther" || a === "revMkt") f.other += -v;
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
    else if (cash > 0 && (ty === "R" || other === "recv") && other !== "revInt") f.receipts += cash;
    else if (cash < 0 && ty === "X" && !["xWages", "xInt", "xTax"].includes(other)) f.suppliers += -cash;
  }
  return f;
}
var fmt2 = (x) => Math.round(x).toLocaleString("en-AU");
function headlineFor(g, R, sold) {
  const S = g.S, name = S.farmName;
  if (S.ended === "receivership") return `${name} goes into receivership`;
  if (R.jobs.fire.length >= 2) return `Grass fires burn across ${name}`;
  if (R.events.includes("flood")) return `Coolibah Creek comes down at ${name}`;
  if (R.news.some((x) => /wet has failed/.test(x))) return `The wet fails on the Barkly: ${name} is drought-declared`;
  if (R.news.some((x) => /drought declaration has been lifted/.test(x))) return `The drought breaks at ${name}`;
  if (sold.boat >= 1500) return `${name} trucks ${fmt2(sold.boat)} cattle to the Darwin boats`;
  if (sold.head >= 2500) return `Road trains carry ${fmt2(sold.head)} cattle off ${name}`;
  return null;
}
function describe(g) {
  const S = g.S, H = S.herd, act = g.active();
  const feed = act.reduce((s, p) => s + p.feed, 0), want = Math.max(1, g.herdAE() * 0.3);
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
    mortgageRate: round(g.loanRate(S.loans.find((l) => l.id === "mortgage") || { margin: 2.4 }), 2),
    stock: { head: g.head(), breeders: H.breeders, young: H.calves, kind: "cattle", breederName: "Breeding cows", youngName: "Calves", value: round(g.herdValue()) },
    herd: Object.fromEntries(Object.keys(CLASSES).map((c) => [c, H[c]])),
    km2: round(act.reduce((s, p) => s + g.meta(p.id).km2, 0)),
    waters: act.reduce((s, p) => s + p.waters, 0),
    capacity: round(g.ratedCapacity()),
    stocking: round(g.herdAE() / Math.max(1, g.ratedCapacity()), 2),
    feedMonths: round(feed / want, 1),
    condition: round(act.reduce((s, p) => s + p.cond * g.meta(p.id).km2, 0) / Math.max(1, act.reduce((s, p) => s + g.meta(p.id).km2, 0))),
    branding: H.lastBrand ? round(H.lastBrand.rate, 2) : null,
    staff: 1 + S.staff.hands + S.staff.headStockman + S.staff.boreRunner + S.staff.cook + S.staff.pilot,
    casual: S.staff.casual,
    drought: S.mods.drought > S.t,
    enso: S.climate.enso,
    roadsOpen: g.roadsOpen(),
    boats: g.exportShut() || "Loading",
    prices: { boat: round(g.priceKg("export", "steers2"), 2), south: round(g.priceKg("south", "steers2"), 2), cow: round(g.priceKg("meatworks", "culls"), 2), diesel: round(g.dieselAUD(), 2) }
  };
}
function buildReport(g, R) {
  const S = g.S, L = S.link, f = monthFlows(g, R.t);
  const sold = { head: 0, boat: 0, south: 0, meatworks: 0 };
  for (const s of R.sales) {
    sold.head += s.n;
    sold[s.ch === "export" ? "boat" : s.ch] = (sold[s.ch === "export" ? "boat" : s.ch] || 0) + s.n;
  }
  const output = f.stockSales - f.stockBought + f.other;
  L.out.push(round(output / L.level));
  if (L.out.length > 12) L.out.shift();
  const year = L.out.reduce((a, b) => a + b, 0) * 12 / L.out.length;
  const activity = L.out.length < 12 ? 0 : clamp2(year / NORMAL_OUTPUT - 1, -1, 1);
  const staff = 1 + S.staff.hands + S.staff.headStockman + S.staff.boreRunner + S.staff.cook + S.staff.pilot;
  const report = {
    v: LINK_VERSION,
    subgame: SITE_ID,
    date: `${g.year(R.t)}-${String(R.m + 1).padStart(2, "0")}`,
    month: MONTHS_LONG[R.m],
    activity: round(activity, 3),
    output: { value: round(output), receipts: round(f.receipts + f.stockSales), yearValue: round(year * L.level), volume: { headSold: sold.head, toDarwin: sold.boat, toQueensland: sold.south, toMeatworks: sold.meatworks } },
    jobs: { staff, casual: S.staff.casual },
    spending: { local: round(f.suppliers + f.stockBought), wages: round(R.wages), capex: round(f.capex) },
    finance: { cash: round(S.cash), debt: round(g.totalDebt()), borrowed: round(f.borrowed), interestPaid: round(R.interest || 0), netWorth: round(g.netWorthMarket()), equityRatio: round(g.equityRatio(), 3), defaulted: S.ended === "receivership" },
    taxes: { company: round(f.taxPaid) },
    weather: { rain: R.weather.rain, normal: R.weather.mean, drought: S.mods.drought > S.t },
    profit: round(R.profitM || 0),
    story: { events: R.events.slice(), news: R.news.slice(0, 6), mustered: R.jobs.muster.slice(), fires: R.jobs.fire.slice() },
    requests: S.loans.some((l) => l.id === "drought" && !L.claimed.drought) ? [{ type: "claim_program", program: "drought_support", amount: 2e6 }] : [],
    status: describe(g)
  };
  if (report.requests.length) L.claimed.drought = true;
  const h = headlineFor(g, R, sold);
  if (h) report.headline = h;
  return report;
}
var canOpen = (eco) => eco.m === 2;
function openStation({ seed = 20270301, name = STATION_NAME, economy }) {
  if (!canOpen(economy)) throw new Error("A linked station opens its books in March.");
  const S = newState(seed, name);
  S.link = { v: LINK_VERSION, y0: economy.y, eco: economy, level: 1, local: {}, shocks: {}, out: [], claimed: {}, last: null, pilot: {}, lxShut: false };
  const g = new LinkedGame(S), M = S.macro;
  M.cash = economy.cash;
  M.infl = economy.cpi;
  M.gap = economy.gap;
  M.conf = economy.conf;
  M.fx = clamp2(economy.aud, 0.4, 1.1);
  for (const k in S.px) S.link.local[k] = 1;
  S.px.beef.base = PX_BASE2.beef * economy.px.beef;
  g.openingCountry();
  g.openingBooks();
  g.setEnso();
  S.newConcepts = [];
  for (const id of HUB_OWNED_EVENTS) S.ev.cooldown[id] = NEVER;
  S.tut = { on: false, i: 0, tips: {}, tour: false };
  return g;
}
function loadStation(S) {
  if (!S || !S.link || S.game !== "station") throw new Error("This is not a linked Bullwaddy Station save.");
  if (S.link.v > LINK_VERSION) throw new Error("This station was saved by a newer version of the game.");
  return new LinkedGame(typeof structuredClone === "function" ? structuredClone(S) : JSON.parse(JSON.stringify(S)));
}
function stepStation(g, economy, { autopilot = true } = {}) {
  g.setEconomy(economy);
  if (g.S.over) return g.S.link.last;
  if (autopilot) pilotBefore(g);
  const R = g.advance();
  if (autopilot) pilotAfter(g, R);
  return R.link;
}
export {
  LINK_VERSION,
  LinkedGame,
  NORMAL_OUTPUT,
  SITE_ID,
  canOpen,
  describe,
  loadStation,
  monthFlows,
  openStation,
  pilotAfter,
  pilotBefore,
  readEconomy,
  stepStation
};
