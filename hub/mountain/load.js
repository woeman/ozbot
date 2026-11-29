// Loads Mountainside's engine into the page: two plain scripts (terrain, then rules), then the engine itself, which
// builds its library of simulated fires and storms in a background worker where the browser allows it. Plain script
// tags so that it also works when the hub is opened from disk. Resolves to { api, ctx }, or rejects if the files
// are missing; the hub then carries on without Jindabyne.
const script = (src) => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(new Error("Could not load " + src)); document.head.append(s); });

let loading = null;
export function loadMountainEngine() {
  if (loading) return loading;
  const base = (typeof window !== "undefined" && window.OZ_MOUNTAIN_VENDOR) || "vendor/";
  loading = (async () => {
    if (!globalThis.MSLinked) { await script(base + "ms-geo.js"); await script(base + "ms-linked.js"); }
    const api = globalThis.MSLinked;
    if (!api) throw new Error("Mountainside's rules did not load.");
    const ctx = await api.createEngineAsync();
    return { api, ctx };
  })();
  return loading;
}
