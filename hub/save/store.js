// Where the hub keeps its autosave.
//
// It used to be one localStorage entry. localStorage holds about 5 MB for the whole site, shared with
// everything else on the same address, and a save grows with every month played, so a long game ended up
// too big to store and the autosave failed without a word. The autosave now lives in IndexedDB, which
// has room for hundreds of megabytes, and is packed first (hub/save/pack.js).
//
//   IndexedDB  ozbot / saves / "hub.autosave"   { stamp, save }   the autosave
//   localStorage "ozbot.hub.autosave.v2"        { stamp, save }   a spare copy written as the page closes,
//                                                                 because a browser may drop an IndexedDB
//                                                                 write it is given at that moment; also
//                                                                 the whole store where IndexedDB is blocked
//   localStorage "ozbot.hub.autosave.v1"        the old autosave. Still read. Removed once the game is safely
//                                                                 in IndexedDB, which hands its space back.
//
// read() returns the newest of these. Every copy carries a stamp, so the spare is used only when it is
// newer than IndexedDB (the last write was lost) and never when it is older.
import { sealSave, openSave } from "./pack.js";

export const LEGACY_KEY = "ozbot.hub.autosave.v1";
export const SPARE_KEY = "ozbot.hub.autosave.v2";
const DB = "ozbot", STORE = "saves", ID = "hub.autosave";

const req = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const done = (tx) => new Promise((ok, no) => { tx.oncomplete = () => ok(); tx.onerror = tx.onabort = () => no(tx.error || new Error("The save was not written.")); });

/** env: { indexedDB, localStorage, now } for tests; the browser's own by default. Either store may be missing or blocked. */
export function createSaveStore(env = {}) {
  const pick = (name) => { try { return name in env ? env[name] : globalThis[name]; } catch (e) { return null; } };   // reading window.localStorage can itself throw
  const idb = pick("indexedDB"), ls = pick("localStorage"), now = env.now || (() => Date.now());
  let dbP = null, last = 0, running = null, waiting = null, spareStamp = 0;
  const stamp = () => (last = Math.max(last + 1, now()));

  function db() {
    if (!idb) return Promise.reject(new Error("IndexedDB is not available."));
    if (!dbP) {
      dbP = new Promise((ok, no) => {
        let r; try { r = idb.open(DB, 1); } catch (e) { no(e); return; }
        r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE); };
        r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); dbP = null; }; ok(r.result); };
        r.onerror = () => no(r.error); r.onblocked = () => no(new Error("IndexedDB is blocked."));
      });
      dbP.catch(() => { dbP = null; });
    }
    return dbP;
  }
  const lsGet = (key) => { try { const t = ls && ls.getItem(key); return t ? JSON.parse(t) : null; } catch (e) { return null; } };
  const lsDrop = (key) => { try { if (ls) ls.removeItem(key); } catch (e) { /* blocked */ } };
  /** Write the spare copy. If there is no room, the old autosave gives up its place; if there is still none, it is put back. */
  function lsPut(rec) {
    if (!ls) return false;
    const text = JSON.stringify(rec);
    try { ls.setItem(SPARE_KEY, text); spareStamp = rec.stamp; return true; } catch (e) { /* full or blocked */ }
    let old = null;
    try { old = ls.getItem(LEGACY_KEY); } catch (e) { return false; }
    if (old === null) return false;
    try { ls.removeItem(LEGACY_KEY); ls.setItem(SPARE_KEY, text); spareStamp = rec.stamp; return true; }
    catch (e) { try { ls.setItem(LEGACY_KEY, old); } catch (e2) { /* nothing more to try */ } return false; }
  }
  async function idbPut(rec) { const d = await db(), tx = d.transaction(STORE, "readwrite"); tx.objectStore(STORE).put(rec, ID); await done(tx); }

  async function put(rec) {
    try {
      await idbPut(rec);
      lsDrop(LEGACY_KEY);
      if (rec.stamp >= spareStamp) lsDrop(SPARE_KEY);   // a spare written since this save was handed over is newer: keep it
      return { ok: true, where: "indexedDB" };
    }
    catch (e) { return lsPut(rec) ? { ok: true, where: "localStorage" } : { ok: false, where: null, error: e }; }
  }
  async function drain() {
    let out;
    while (waiting) { const rec = waiting; waiting = null; out = await put(rec); }
    running = null;
    return out;
  }

  return {
    /** The newest autosave as HubGame.serialize() made it, or null. Never throws. */
    async read() {
      let main = null;
      // a browser that never answers must not leave the game waiting at its front door
      const late = new Promise((ok, no) => setTimeout(() => no(new Error("IndexedDB did not answer.")), env.patience ?? 4000));
      try { main = await Promise.race([db().then((d) => req(d.transaction(STORE, "readonly").objectStore(STORE).get(ID))), late]); } catch (e) { /* no IndexedDB here */ }
      const spare = lsGet(SPARE_KEY);
      const recs = [main, spare].filter((r) => r && r.save && typeof r.stamp === "number").sort((a, b) => b.stamp - a.stamp);
      for (const r of recs) { try { const s = openSave(r.save); last = Math.max(last, r.stamp); return s; } catch (e) { /* damaged: try the next */ } }
      const old = lsGet(LEGACY_KEY);
      try { return old ? openSave(old) : null; } catch (e) { return null; }
    },
    /** Store the autosave. Resolves to { ok, where }. Writes made while one is under way are merged: only the newest is kept. */
    write(save) {
      waiting = { stamp: stamp(), save: sealSave(save) };
      if (!running) running = drain();
      return running;
    },
    /** The page is closing: hand the save to IndexedDB and keep a spare copy that is written before this returns. */
    writeClosing(save) {
      const rec = { stamp: stamp(), save: sealSave(save) };
      waiting = null;
      idbPut(rec).catch(() => { /* the spare copy is the fallback */ });
      return lsPut(rec);
    },
  };
}
