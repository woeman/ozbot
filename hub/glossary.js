// Plain words for the jargon that turns up in news, cards and briefings (some of it written by the shared economy,
// which the hub does not edit). Pure: glosses(text) returns the terms found, each with one plain sentence, and the
// screen prints them under the text. The Ask tab has the long answers; these are for the moment the word appears.
export const TERMS = [
  { re: /\bbasis points?\b/i, term: "Basis points", plain: "100 basis points is one percentage point, so 25 basis points is a quarter of a point (0.25)." },
  { re: /\bautomatic stabilisers?\b/i, term: "Automatic stabilisers", plain: "in a slump people pay less tax and more people claim benefits, with no decision by anyone, and that cushions the fall." },
  { re: /\boutput gap\b/i, term: "Output gap", plain: "how far the economy is above (+) or below (−) what it can produce with everyone sensibly employed. Below zero means idle workers." },
  { re: /\bspare capacity\b/i, term: "Spare capacity", plain: "workers and machines with nothing to do. The economy could produce more without pushing prices up." },
  { re: /\bfiscal stance\b/i, term: "Fiscal stance", plain: "whether the Budget is adding to spending in the economy (loose) or taking from it (tight)." },
  { re: /\bstructural (deficit|surplus|balance)\b/i, term: "Structural", plain: "the part of the Budget balance that would remain if the economy were running normally. It comes from decisions, not from the cycle." },
  { re: /\bstructural unemployment\b/i, term: "Structural unemployment", plain: "people out of work because their skills or their town no longer match the jobs on offer, not because spending is weak." },
  { re: /\bbr(?:ing|ings|ought) down (?:a|the) Budget\b/i, term: "Bring down the Budget", plain: "to announce it in Parliament. It does not mean to cut it." },
  { re: /\bsupply shock\b/i, term: "Supply shock", plain: "something that cuts what the country can produce, such as a drought or dearer oil, so output falls and prices rise together." },
  { re: /\bterms of trade\b/i, term: "Terms of trade", plain: "the price of what Australia sells abroad against the price of what it buys." },
  { re: /\bmoral hazard\b/i, term: "Moral hazard", plain: "people take bigger risks when someone else will pay if it goes wrong." },
];

/** The jargon in a piece of text: [{ term, plain }], in the order of the list above, at most `max`. */
export function glosses(text, max = 2) {
  if (!text) return [];
  const out = [];
  for (const t of TERMS) { if (t.re.test(text)) { out.push({ term: t.term, plain: t.plain }); if (out.length >= max) break; } }
  return out;
}
/** One line for the screen: "Output gap: how far ... . Basis points: ..." or "" when there is no jargon. */
export function glossLine(text, max = 2) {
  return glosses(text, max).map((g) => `${g.term}: ${g.plain}`).join(" ");
}
