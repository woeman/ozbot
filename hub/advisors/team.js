// The advisory team. Six economists from Will's AGORA character pack, each with a desk in the hub.
// Their lines are written for a first-year student: what is happening, why, and what could be done.
export const TEAM = [
  { id: "smith", name: "Adam Smith", short: "Smith", years: "1723–1790", desk: "Chief of staff", covers: "Markets and the five businesses", colour: "#5fa37a",
    bio: "Wrote The Wealth of Nations. Interested in how prices guide millions of separate decisions, and in what businesses actually face.",
    hello: "Good day. I run the office. I will tell you what the businesses on the map are feeling, and point you to the right colleague." },
  { id: "keynes", name: "John Maynard Keynes", short: "Keynes", years: "1883–1946", desk: "Treasury adviser", covers: "The Budget, spending and tax", colour: "#c9a65b",
    bio: "Argued that when private spending collapses, government should fill the gap, and repay in the good years.",
    hello: "The Budget is my desk. When the country stops spending, someone must start. When it overheats, the Treasury should lean the other way." },
  { id: "hayek", name: "Friedrich Hayek", short: "Hayek", years: "1899–1992", desk: "Reserve Bank adviser", covers: "The cash rate and inflation", colour: "#8f9fd6",
    bio: "Warned that cheap money stores up trouble, and that stable prices are what let everyone else plan.",
    hello: "I watch the cash rate and inflation. Stable prices are the Bank's whole job. Rates work slowly, so we must act before the damage shows." },
  { id: "ricardo", name: "David Ricardo", short: "Ricardo", years: "1772–1823", desk: "Trade adviser", covers: "The dollar, exports and the world", colour: "#6fb3d9",
    bio: "A stockbroker turned economist who showed why countries gain from trading what they are comparatively best at.",
    hello: "Trade is my desk: the dollar, iron ore, China and the rest of the world. Australia sells what it digs and grows, so the world sets much of our luck." },
  { id: "malthus", name: "Thomas Malthus", short: "Malthus", years: "1766–1834", desk: "Land and hazards adviser", covers: "Drought, fire, flood and the harvest", colour: "#d98a5f",
    bio: "A country parson who worried about harvests and scarcity. Here he watches the weather and what it does to supply.",
    hello: "I watch the land. Drought, fire and flood cut what the country can produce, and no interest rate can make it rain." },
  { id: "luxemburg", name: "Rosa Luxemburg", short: "Luxemburg", years: "1871–1919", desk: "Jobs and households adviser", covers: "Work, wages and the cost of living", colour: "#d66f8f",
    bio: "An economist who never let the numbers hide the people in them. Here she speaks for workers and households.",
    hello: "I speak for the people behind the numbers: who has work, what their pay buys, and whether they can meet the mortgage." },
];
export const BY_ID = Object.fromEntries(TEAM.map((a) => [a.id, a]));
/** The clips an adviser can play. The first seven come with every adviser; the last three are the shared emote pack. */
export const MOODS = ["idle", "talk", "argue", "point", "deny", "bow", "cheer", "dance", "shuffle", "flop"];
