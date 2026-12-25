// Saves: the packed form loses nothing, old saves still load, and the autosave store copes with a full or
// missing browser store.
import test from "node:test";
import assert from "node:assert/strict";
import { HubGame } from "../hub/game.js";
import { pack, unpack, sealSave, openSave } from "../hub/save/pack.js";
import { createSaveStore, LEGACY_KEY, SPARE_KEY } from "../hub/save/store.js";
import "../vendor/ms-geo.js";
import "../vendor/ms-linked.js";

const api = globalThis.MSLinked, engine = { api, ctx: api.createEngine() };
const run = (g, n) => { for (let i = 0; i < n; i++) assert.ok(!g.step().blocked); };
// Not deepEqual: a mismatch would print megabytes. The economy stamps each save with the time of day, which is not part of the game.
const text = (x) => JSON.stringify(x, (k, v) => (k === "savedAt" && typeof v === "string" && v.length > 10 ? "" : v));
const same = (a, b, msg) => assert.ok(text(a) === text(b), msg);

/** localStorage with a size limit, counted in characters like the real one. */
function fakeLs(limit = Infinity) {
  const m = new Map();
  const used = (skip) => [...m].reduce((n, [k, v]) => n + (k === skip ? 0 : k.length + v.length), 0);
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { v = String(v); if (used(k) + k.length + v.length > limit) throw new Error("QuotaExceededError"); m.set(k, v); },
    removeItem: (k) => { m.delete(k); }, keys: () => [...m.keys()],
  };
}
/** Just enough IndexedDB for the store: one database, one object store, put and get. `drop` loses writes, as a closing page can. */
function fakeIdb() {
  const data = new Map(), self = { data, drop: false, fail: false };
  const later = (fn) => setTimeout(fn, 0);
  self.open = () => {
    const r = {};
    later(() => {
      if (self.fail) { r.error = new Error("blocked"); r.onerror && r.onerror(); return; }
      r.result = {
        objectStoreNames: { contains: () => true },
        transaction: () => {
          const tx = {}, ops = [];
          tx.objectStore = () => ({
            put: (v, k) => { ops.push(() => { if (!self.drop) data.set(k, structuredClone(v)); }); return {}; },
            get: (k) => { const q = {}; later(() => { q.result = data.get(k); q.onsuccess && q.onsuccess(); }); return q; },
          });
          later(() => { ops.forEach((f) => f()); tx.oncomplete && tx.oncomplete(); });
          return tx;
        },
      };
      r.onsuccess && r.onsuccess();
    });
    return r;
  };
  return self;
}

test("packing gives back exactly what went in, field order included", () => {
  const x = { a: [{ k: 1, j: "x" }, { j: "y", k: 2 }, { k: 3, j: null, extra: [{ p: 1 }, { p: 2 }, { p: 3 }, { p: 4 }] }, { k: 4, j: { deep: [1, 2, 3] } }], n: null, s: "t", e: [], few: [{ a: 1 }], mixed: [1, { a: 1 }, "s", null], odd: [{ a: 1 }, { b: 1 }, { c: 1 }, { d: 1 }] };
  const p = JSON.parse(JSON.stringify(pack(x)));
  assert.equal(JSON.stringify(unpack(p)), JSON.stringify(x));
  assert.deepEqual(Object.keys(unpack(p).a[1]), ["j", "k"]);
  // a field set to undefined is left out, as JSON leaves it out
  assert.equal(JSON.stringify(unpack(pack([{ a: 1, b: undefined }, { a: 2 }, { a: 3 }, { a: 4 }]))), '[{"a":1},{"a":2},{"a":3},{"a":4}]');
  assert.throws(() => openSave({ ozbot: "save", pack: 2, data: {} }), /newer version/);
  assert.throws(() => openSave(null));
});

test("a 30-year game packs to well under the plain size and loads back to the same game", () => {
  const g = new HubGame({ seed: 5, mountainEngine: engine });
  run(g, 360);
  const save = g.serialize(), plain = JSON.stringify(save), sealed = JSON.stringify(sealSave(save));
  assert.ok(sealed.length < plain.length * 0.7, `packed ${sealed.length} of ${plain.length}`);
  same(openSave(JSON.parse(sealed)), save, "nothing is lost");
  // both forms load, and the two games then play the same months
  const a = HubGame.load(JSON.parse(plain), { mountainEngine: engine }), b = HubGame.load(JSON.parse(sealed), { mountainEngine: engine });
  assert.equal(b.dateLabel, g.dateLabel);
  run(a, 14); run(b, 14);
  same(a.serialize(), b.serialize(), "a packed save plays on exactly like a plain one");
});

test("a save from before packing (the old autosave) still loads from the browser, and moves to the new store", async () => {
  const g = new HubGame({ seed: 9 }); run(g, 20);
  const ls = fakeLs(), idb = fakeIdb();
  ls.setItem(LEGACY_KEY, JSON.stringify(g.serialize()));       // exactly what the old hub wrote
  const store = createSaveStore({ indexedDB: idb, localStorage: ls });
  const got = await store.read();
  same(got, g.serialize(), "the old autosave is read as it was");
  const back = HubGame.load(got); run(back, 3);
  assert.deepEqual(await store.write(back.serialize()), { ok: true, where: "indexedDB" });
  assert.deepEqual(ls.keys(), [], "the old entry has given its space back");
  same(await createSaveStore({ indexedDB: idb, localStorage: ls }).read(), back.serialize(), "and the game is in the new store");
});

test("the newest copy wins: a spare written as the page closed beats an older store, never a newer one", async () => {
  const g = new HubGame({ seed: 4 }); run(g, 6);
  const ls = fakeLs(), idb = fakeIdb(); let t = 1000;
  const store = createSaveStore({ indexedDB: idb, localStorage: ls, now: () => t });
  await store.write(g.serialize());
  run(g, 3); t = 2000; idb.drop = true;                         // the browser drops the closing write
  assert.equal(store.writeClosing(g.serialize()), true);
  await new Promise((r) => setTimeout(r, 5)); idb.drop = false;
  assert.deepEqual(ls.keys(), [SPARE_KEY]);
  const again = createSaveStore({ indexedDB: idb, localStorage: ls, now: () => t });
  assert.equal((await again.read()).savedAt, g.serialize().savedAt, "the spare is newer, so it is the one read");
  run(g, 3); t = 3000;
  await again.write(g.serialize());
  assert.deepEqual(ls.keys(), [], "once the game is safely stored the spare is removed");
  assert.equal((await again.read()).savedAt, g.serialize().savedAt);
});

test("writes made close together are merged and the last one is what is stored", async () => {
  const g = new HubGame({ seed: 4 }), idb = fakeIdb(), store = createSaveStore({ indexedDB: idb, localStorage: fakeLs() });
  const ps = []; for (let i = 0; i < 5; i++) { run(g, 1); ps.push(store.write(g.serialize())); }
  for (const r of await Promise.all(ps)) assert.equal(r.ok, true);
  assert.equal((await store.read()).savedAt, g.serialize().savedAt);
});

test("without IndexedDB the autosave falls back to localStorage, and says so when even that is full", async () => {
  const g = new HubGame({ seed: 4 }); run(g, 12);
  const ls = fakeLs(), blocked = fakeIdb(); blocked.fail = true;
  for (const idb of [null, blocked]) {
    const store = createSaveStore({ indexedDB: idb, localStorage: ls, patience: 50 });
    assert.deepEqual(await store.write(g.serialize()), { ok: true, where: "localStorage" });
    same(await store.read(), g.serialize());
  }
  // full: the old autosave is kept rather than lost for nothing
  const old = JSON.stringify(new HubGame({ seed: 4 }).serialize()), tight = fakeLs(old.length + LEGACY_KEY.length + 100);
  tight.setItem(LEGACY_KEY, old);
  const full = createSaveStore({ indexedDB: null, localStorage: tight });
  const r = await full.write(g.serialize());
  assert.equal(r.ok, false);
  assert.equal(tight.getItem(LEGACY_KEY), old, "the old autosave is still there");
  // no storage at all: no throw, a clear answer
  const none = createSaveStore({ indexedDB: null, localStorage: null });
  assert.equal(await none.read(), null);
  assert.equal((await none.write(g.serialize())).ok, false);
  assert.equal(none.writeClosing(g.serialize()), false);
});

test("a damaged copy is skipped for the next good one", async () => {
  const g = new HubGame({ seed: 4 }); run(g, 2);
  const ls = fakeLs(), idb = fakeIdb();
  ls.setItem(LEGACY_KEY, JSON.stringify(g.serialize()));
  ls.setItem(SPARE_KEY, JSON.stringify({ stamp: 5, save: { ozbot: "save", pack: 1, data: { eco: { "\u0001t": [["a"]], r: [[3, 1]] } } } }));
  same(await createSaveStore({ indexedDB: idb, localStorage: ls }).read(), g.serialize());
});
