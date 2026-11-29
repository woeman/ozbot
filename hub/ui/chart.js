// A plain line chart of one series from the economy's monthly history.
export function drawChart(canvas, rows, key, opts = {}) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = canvas.clientWidth || 340, H = canvas.clientHeight || 210;
  canvas.width = W * dpr; canvas.height = H * dpr;
  const g = canvas.getContext("2d"); g.scale(dpr, dpr); g.clearRect(0, 0, W, H);
  const css = getComputedStyle(document.documentElement);
  const ink = css.getPropertyValue("--ink").trim() || "#f6ead0", accent = css.getPropertyValue("--accent").trim() || "#c9a65b";
  const scale = opts.scale || 1;
  const pts = rows.map((r) => ({ date: r.date, v: r[key] * scale })).filter((p) => Number.isFinite(p.v));
  const L = 44, R = 12, T = 12, B = 24;
  g.font = '12px "Alegreya Sans", system-ui, sans-serif';
  if (pts.length < 2) { g.fillStyle = ink; g.globalAlpha = 0.7; g.fillText("The chart fills in as months pass.", L, H / 2); return; }
  let lo = Math.min(...pts.map((p) => p.v)), hi = Math.max(...pts.map((p) => p.v));
  if (opts.band) { lo = Math.min(lo, opts.band[0]); hi = Math.max(hi, opts.band[1]); }
  const minSpan = opts.minSpan || 1;
  if (hi - lo < minSpan) { const mid = (hi + lo) / 2; lo = mid - minSpan / 2; hi = mid + minSpan / 2; }
  const pad = (hi - lo) * 0.1; lo -= pad; hi += pad;
  const X = (i) => L + (i / (pts.length - 1)) * (W - L - R), Y = (v) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  // target band (the 2 to 3% inflation target)
  if (opts.band) { g.fillStyle = accent; g.globalAlpha = 0.22; g.fillRect(L, Y(opts.band[1]), W - L - R, Y(opts.band[0]) - Y(opts.band[1])); g.globalAlpha = 1; }
  // gridlines and y labels
  const step = niceStep((hi - lo) / 4);
  g.strokeStyle = ink; g.fillStyle = ink; g.lineWidth = 1; g.textAlign = "right"; g.textBaseline = "middle";
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) {
    g.globalAlpha = Math.abs(v) < 1e-9 ? 0.55 : 0.14; g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(W - R, Y(v)); g.stroke();
    g.globalAlpha = 0.8; g.fillText(fmt(v, step), L - 6, Y(v));
  }
  // year labels on the x axis
  g.textAlign = "center"; g.textBaseline = "alphabetic";
  const years = pts.length / 12, every = years > 24 ? 10 : years > 10 ? 5 : years > 5 ? 2 : 1;
  pts.forEach((p, i) => {
    if (!p.date.endsWith("-01") || +p.date.slice(0, 4) % every) return;
    g.globalAlpha = 0.14; g.beginPath(); g.moveTo(X(i), T); g.lineTo(X(i), H - B); g.stroke();
    g.globalAlpha = 0.8; g.fillText(p.date.slice(0, 4), X(i), H - 7);
  });
  // the line
  g.globalAlpha = 1; g.strokeStyle = ink; g.lineWidth = 2; g.lineJoin = "round"; g.beginPath();
  pts.forEach((p, i) => (i ? g.lineTo(X(i), Y(p.v)) : g.moveTo(X(i), Y(p.v)))); g.stroke();
  const last = pts[pts.length - 1];
  g.fillStyle = accent; g.beginPath(); g.arc(X(pts.length - 1), Y(last.v), 4, 0, Math.PI * 2); g.fill();
}
function niceStep(raw) {
  const p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
  return (f > 5 ? 10 : f > 2 ? 5 : f > 1 ? 2 : 1) * p;
}
const fmt = (v, step) => (v < 0 ? "−" : "") + Math.abs(v).toFixed(step < 1 ? (step < 0.1 ? 2 : 1) : 0);
