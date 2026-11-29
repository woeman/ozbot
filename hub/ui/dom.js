// Small DOM and number helpers for the hub's panels.
export function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v === false || v == null) continue;
    if (k === "class") el.className = v;
    else if (k === "text") el.textContent = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (v === true) el.setAttribute(k, "");
    else el.setAttribute(k, v);
  }
  return put(el, kids);
}
/** Append children: nodes, strings, nested arrays; null and false are skipped. */
export function put(el, ...kids) {
  for (const kid of kids.flat(Infinity)) {
    if (kid === false || kid == null || kid === "") continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}
export const clear = (el) => { while (el.firstChild) el.removeChild(el.firstChild); return el; };

const MINUS = "−";
export const num = (x, d = 1) => (x < 0 ? MINUS : "") + Math.abs(x).toFixed(d);
export const pct = (x, d = 1) => num(x, d) + "%";
export const signed = (x, d = 1, unit = "") => (x > 0 ? "+" : x < 0 ? MINUS : "") + Math.abs(x).toFixed(d) + unit;
export const cents = (aud) => "US" + (aud * 100).toFixed(1) + "¢";

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "2027-02" -> "February 2027" */
export const dateLabel = (ym) => `${MONTHS[+ym.slice(5) - 1]} ${ym.slice(0, 4)}`;
/** The name of the month n months after "2027-02". */
export const monthAfter = (ym, n) => MONTHS[(+ym.slice(5) - 1 + n) % 12];
export const inMonths = (n) => (n <= 0 ? "this month" : n === 1 ? "next month" : `in ${n} months`);
