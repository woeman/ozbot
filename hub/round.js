// One rounding for every number the player reads. The top bar, the goal banner, the scorecard and the test for a
// "good month" all go through here, so a month that shows 5.0% is judged as 5.0% (the economy works to two
// decimals, and 5.05 used to show as 5.0 in one place and count as 5.1 in another). Pure.

/** x as it is displayed to d decimals, as a number. Never minus zero. */
export function shown(x, d = 1) {
  const v = +Math.abs(x).toFixed(d);
  return x < 0 && v !== 0 ? -v : v;
}
