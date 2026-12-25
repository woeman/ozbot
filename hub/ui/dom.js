// Small DOM and number helpers for the hub's panels.
import { shown } from "../round.js";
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
// Every number goes through shown() (hub/round.js), the rounding the goal is judged by, so no two panels can disagree
// and a value that rounds to zero carries no sign.
export const num = (x, d = 1) => { const v = shown(x, d); return (v < 0 ? MINUS : "") + Math.abs(v).toFixed(d); };
export const pct = (x, d = 1) => num(x, d) + "%";
export const signed = (x, d = 1, unit = "") => { const v = shown(x, d); return (v > 0 ? "+" : v < 0 ? MINUS : "") + Math.abs(v).toFixed(d) + unit; };
/** A news source as a label: the shared economy files some as "world" or "economy" in lower case. */
export const srcLabel = (s) => (s ? String(s)[0].toUpperCase() + String(s).slice(1) : "");
/** A business's output against a normal month, in words: "Normal", "12% above normal", "Shut (nothing produced)". */
export const outputWords = (a) => { const p = Math.round(a * 100); return p <= -100 ? "Shut (nothing produced)" : p === 0 ? "Normal" : `${Math.abs(p)}% ${p > 0 ? "above" : "below"} normal`; };
export const cents = (aud) => "US" + (aud * 100).toFixed(1) + "¢";

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "2027-02" -> "February 2027" */
export const dateLabel = (ym) => `${MONTHS[+ym.slice(5) - 1]} ${ym.slice(0, 4)}`;
/** The name of the month n months after "2027-02". */
export const monthAfter = (ym, n) => MONTHS[(+ym.slice(5) - 1 + n) % 12];
export const inMonths = (n) => (n <= 0 ? "this month" : n === 1 ? "next month" : `in ${n} months`);
