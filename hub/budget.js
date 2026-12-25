// What a Budget adds up to, in plain words. Pure and DOM-free: the Treasury drawer (hub/ui/ui.js), Keynes's
// briefings (hub/advisors/tips.js) and the explainer (hub/observe/commentary.js) all read from here, so the
// dollar figures and the warnings are the same wherever they appear.
//
// Everything is worded from the Treasurer's own settings (HubGame.fiscal()), not from what the engine has
// applied so far, so it stays true if large measures are phased in.
//
// The two tax figures are measured from the shared economy, not assumed (seed 7, quiet world, nine months):
//   company tax  five points moved Commonwealth revenue by 0.56% of GDP, so about 0.11% of GDP a point.
//   GST          a point is about 0.3% of GDP of household spending (rate x 62% coverage x consumption), but in
//                the model, as in Australia, the money goes to the states: the federal balance barely moves.
export const TAX_POINT = { companyTax: 0.11, gst: 0.3 };   // % of GDP for one percentage point of the rate
export const BIG = 2;                                       // a package this many % of GDP in a year is "very large"
export const NOTABLE = 1;

const one = (x) => Math.abs(x).toFixed(1);
/** "$29bn" / "$4.5bn" / "under $1bn" from $bn. */
export function bn(x) { const a = Math.abs(x); return a < 0.95 ? "under $1bn" : a < 10 ? `$${a.toFixed(1)}bn` : `$${Math.round(a)}bn`; }
/** A share of GDP (in %) as dollars a year. gdp in $bn. */
export const dollars = (pctOfGDP, gdp) => bn((pctOfGDP / 100) * gdp);

/**
 * One lever's move, in % of GDP pushed into the economy (positive = stimulus: more spending or less tax).
 * l: a lever from HubGame.fiscal(); from, to: values in engine units.
 */
export function leverPush(l, from, to) {
  if (l.signed) return (to - from) * l.scale;
  return -(to - from) * l.scale * (TAX_POINT[l.key] || 0);
}

/**
 * A set of lever values against a starting set. levers: HubGame.fiscal(); values, from: { key: value }
 * (missing keys mean "as it is now"). gdp: nominal GDP in $bn.
 * Returns { items: [{ key, label, from, to, text, push, federal }], push, federal, size }.
 *   push     % of GDP added to (or, negative, taken from) spending power in a year, all levers together
 *   federal  the part that lands on the Commonwealth's own balance (the GST goes to the states)
 *   size     "none" | "small" | "notable" | "big"
 */
export function packageOf(levers, values = {}, from = {}, gdp = 2900) {
  const items = [];
  let push = 0, federal = 0;
  for (const l of levers) {
    const a = from[l.key] ?? l.current, b = values[l.key] ?? a;
    if (Math.abs(b - a) < l.step / 2) continue;
    const p = leverPush(l, a, b), d = (b - a) * l.scale;
    let text;
    if (l.signed) text = `${l.label.toLowerCase()} ${d > 0 ? "up" : "down"} ${one(d)}% of GDP, about ${dollars(d, gdp)} a year`;
    else if (l.key === "gst") text = `GST ${d > 0 ? "raised" : "cut"} from ${one(a * l.scale)}% to ${one(b * l.scale)}%, about ${dollars(p, gdp)} a year ${d > 0 ? "more from" : "left with"} shoppers (GST revenue goes to the states)`;
    else text = `${l.label.toLowerCase()} ${d > 0 ? "raised" : "cut"} from ${one(a * l.scale)}% to ${one(b * l.scale)}%, about ${dollars(p, gdp)} a year ${d > 0 ? "more from" : "left with"} business`;
    items.push({ key: l.key, label: l.label, from: a, to: b, text, push: p, federal: l.key === "gst" ? 0 : p });
    push += p; if (l.key !== "gst") federal += p;
  }
  const a = Math.abs(push);
  return { items, push, federal, size: !items.length ? "none" : a >= BIG ? "big" : a >= NOTABLE ? "notable" : "small" };
}

/** One sentence on the whole package: which way it pushes and how hard. */
export function packageLine(pk, gdp = 2900) {
  if (!pk.items.length) return "No change to the Budget's settings.";
  if (Math.abs(pk.push) < 0.05) return "Taken together the changes roughly cancel out: about the same amount goes into the economy as before.";
  return pk.push > 0
    ? `Taken together this puts about ${dollars(pk.push, gdp)} a year more into the economy (${one(pk.push)}% of GDP).`
    : `Taken together this takes about ${dollars(pk.push, gdp)} a year out of the economy (${one(pk.push)}% of GDP).`;
}

/**
 * A plain warning for a very large package, or for settings already far from normal, or null.
 * pk: packageOf(...). stance: the level the draft leaves spending and payments at, % of GDP above (+) or below (−)
 * the standing programme. econ: { cpi, unemployment, outputGap } from the snapshot.
 */
export function packageWarning(pk, stance = 0, econ = {}) {
  const hot = econ.cpi > 3, slack = econ.outputGap < -1.5;
  if (pk.size === "big" && pk.push > 0) {
    return `This is a very large giveaway: ${one(pk.push)}% of GDP in one year. Growth and jobs will jump within months, and prices will follow.${hot ? " Inflation is already above the target band." : ""} The Reserve Bank is likely to answer with higher interest rates, and taking the money away again later will hurt as much as adding it helped.${slack ? "" : " A package this size is normally kept for a deep slump."}`;
  }
  if (pk.size === "big" && pk.push < 0) {
    return `This is a very large cut: it takes ${one(pk.push)}% of GDP out of the economy in one year. Expect growth to fall sharply and unemployment to rise within months.${slack ? " The economy is already running below capacity." : ""} Spreading it over two or three Budgets would do the same repair with far less pain.`;
  }
  if (stance >= BIG) return `Spending and payments would sit ${one(stance)}% of GDP above the standing programme. That is a strong, lasting push on demand: watch inflation and the debt.`;
  if (stance <= -BIG) return `Spending and payments would sit ${one(stance)}% of GDP below the standing programme. That is a strong, lasting drag on demand: watch growth and unemployment.`;
  return null;
}

/** What to watch after a package, as short lines. */
export function watchList(pk) {
  if (!pk.items.length || Math.abs(pk.push) < 0.05) return ["Nothing much should move because of this Budget. Watch the Reserve Bank and the weather instead."];
  const up = pk.push > 0, gst = pk.items.find((i) => i.key === "gst");
  const out = [
    up ? "Growth and unemployment first: more money being spent means more hiring, within a few months of 1 July." : "Growth and unemployment first: less money being spent means less hiring, within a few months of 1 July.",
    up ? "Then inflation: if the economy has little spare room, prices rise and the Reserve Bank may lift rates." : "Then inflation: weaker spending slows price rises, and the Reserve Bank may cut rates.",
    pk.federal > 0.05 ? "The deficit and the debt: both grow while the measures last." : pk.federal < -0.05 ? "The deficit and the debt: both shrink, unless a weaker economy eats the saving." : "The federal deficit barely changes.",
  ];
  if (gst) out.push(gst.to > gst.from ? "The GST rise lifts prices once, straight away, so measured inflation jumps for a year." : "The GST cut lowers prices once, straight away, so measured inflation dips for a year and then comes back.");
  return out;
}
