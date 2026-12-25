// The Budget in plain words (hub/budget.js) and the one shared rounding (hub/round.js).
import test from "node:test";
import assert from "node:assert/strict";
import { HubGame } from "../hub/game.js";
import { packageOf, packageLine, packageWarning, watchList, leverPush, bn, dollars } from "../hub/budget.js";
import { shown } from "../hub/round.js";
import { pct, num, signed } from "../hub/ui/dom.js";
import { monthCheck, targets, scorecard, GOAL } from "../hub/goal.js";

test("the top bar and the goal banner round the same way, on every value the model can produce", () => {
  for (let i = 0; i <= 1500; i++) {
    const x = i / 100, t = targets({ cpi: x, unemployment: x, debtGDP: 30 });
    assert.equal(t[0].value, pct(x), `inflation ${x}`);
    assert.equal(t[1].value, pct(x), `unemployment ${x}`);
    const c = monthCheck({ cpi: 2.5, unemployment: x, debtGDP: 30 });
    assert.equal(c.jobs, parseFloat(pct(x)) <= GOAL.maxUnemployment, `a month that shows ${pct(x)} is judged as ${pct(x)}`);
  }
  // the two that used to disagree: shown as 5.0% and 3.5% on the top bar, counted as 5.1 and 3.6
  assert.equal(pct(5.05), "5.0%"); assert.equal(targets({ cpi: 3.55, unemployment: 5.05, debtGDP: 30 })[1].value, "5.0%");
  assert.equal(pct(3.55), targets({ cpi: 3.55, unemployment: 5.05, debtGDP: 30 })[0].value);
  // the Budget on the Overview against the top bar
  for (let i = -800; i <= 300; i++) {
    const b = i / 100, card = scorecard({ national: { cpi: 2.5, unemployment: 4.5, gdpGrowth: 2, aud: 0.68, cash: 4 }, budget: { budgetGDP: b, debtGDP: 35 } }).find((x) => x.key === "budgetGDP");
    assert.equal(card.value.replace("+", ""), pct(b), `Budget ${b}`);
  }
});

test("a number that rounds to zero carries no sign", () => {
  assert.equal(shown(-0.04), 0); assert.ok(Object.is(shown(-0.04), 0));
  assert.equal(num(-0.04), "0.0"); assert.equal(signed(0.04, 1, "% of GDP"), "0.0% of GDP"); assert.equal(signed(-0.04), "0.0");
  assert.equal(signed(0.06), "+0.1"); assert.equal(num(-1.25, 2), "−1.25");
});

test("a Budget is described as a change, in dollars, with its direction", () => {
  const g = new HubGame({ seed: 7, events: false, seats: { rba: "auto", treasurer: "player" } });
  const gdp = 2900, L = g.fiscal();
  const pk = packageOf(L, { purchasesAdj: 0.01, companyTax: 0.26 }, {}, gdp);
  assert.equal(pk.items.length, 2);
  assert.match(pk.items[0].text, /government spending up 1\.0% of GDP, about \$29bn a year/);
  assert.match(pk.items[1].text, /company tax rate cut from 30\.0% to 26\.0%, about \$13bn a year left with business/);
  assert.ok(Math.abs(pk.push - 1.44) < 0.01); assert.equal(pk.size, "notable");
  assert.match(packageLine(pk, gdp), /puts about \$42bn a year more into the economy \(1\.4% of GDP\)/);
  assert.equal(packageWarning(pk, 1, {}), null);
  // the GST goes to the states: it pushes on spending but not on the federal balance
  const gst = packageOf(L, { gst: 0.05 }, {}, gdp);
  assert.ok(gst.push > 1.4 && gst.federal === 0); assert.match(gst.items[0].text, /goes to the states/);
  assert.ok(watchList(gst).some((w) => /GST cut lowers prices once/.test(w)));
  // nothing moved
  assert.equal(packageOf(L, {}, {}, gdp).size, "none"); assert.match(packageLine(packageOf(L, {}, {}, gdp)), /No change/);
  assert.equal(bn(0.4), "under $1bn"); assert.equal(dollars(4, 2900), "$116bn");
});

test("extreme settings draw a plain warning, both ways, and a change back is still a change", () => {
  const g = new HubGame({ seed: 7, events: false, seats: { rba: "auto", treasurer: "player" } });
  const L = g.fiscal();
  const silly = packageOf(L, { purchasesAdj: 0.04, transfersAdj: 0.03, companyTax: 0.2, gst: 0.05 });
  assert.equal(silly.size, "big"); assert.ok(silly.push > 9);
  assert.match(packageWarning(silly, 7, { cpi: 3.4, outputGap: 0 }), /very large giveaway.*already above the target band.*higher interest rates/);
  // putting everything back from there is a cut of the same size, not "no change"
  const now = { purchasesAdj: 0.04, transfersAdj: 0.03, companyTax: 0.2, gst: 0.05 };
  const repair = packageOf(L, { purchasesAdj: 0, transfersAdj: 0, companyTax: 0.3, gst: 0.1 }, now);
  assert.ok(Math.abs(repair.push + silly.push) < 1e-9); assert.equal(repair.size, "big");
  assert.match(packageWarning(repair, 0, { outputGap: -2 }), /very large cut.*already running below capacity.*two or three Budgets/);
  assert.match(repair.items[0].text, /government spending down 4\.0% of GDP/);
  // a small step from a high level warns about the level
  assert.match(packageWarning(packageOf(L, { purchasesAdj: 0.035 }, { purchasesAdj: 0.04 }), 3.5, {}), /3\.5% of GDP above the standing programme/);
  assert.equal(leverPush(L[0], 0, 0.01), 1);
});
