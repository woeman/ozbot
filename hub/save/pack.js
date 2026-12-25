// A smaller way to write a save, with nothing lost. Pure and DOM-free.
//
// Most of a save is long lists of records with the same fields: 30 years of monthly history, 3,600
// Jindabyne properties, the ledgers. Written as plain JSON, every record repeats every field name.
// pack() writes each such list as a table: the field names once, then one row of values per record.
// unpack() gives back exactly what went in, field order included (a field set to undefined is left
// out, as JSON leaves it out). A long game comes out at less
// than half the size.
//
// A packed save is { ozbot: "save", pack: 1, data }. openSave() also takes a save from before
// packing existed (the plain object HubGame.serialize() returns) and hands it straight back.

const TABLE = "\u0001t";      // marks a packed list: { [TABLE]: [fields, fields, ...], r: [[shape, ...values], ...] }
const MIN_ROWS = 4;
const plain = (x) => x !== null && typeof x === "object" && !Array.isArray(x);

export function pack(x) {
  if (Array.isArray(x)) {
    if (x.length >= MIN_ROWS && x.every(plain)) {
      const shapes = [], seen = new Map(), rows = [];
      for (const rec of x) {
        const keys = Object.keys(rec).filter((k) => rec[k] !== undefined), id = keys.join("\u0000");
        let s = seen.get(id);
        if (s === undefined) { s = shapes.length; seen.set(id, s); shapes.push(keys); }
        const row = [s];
        for (const k of keys) row.push(pack(rec[k]));
        rows.push(row);
      }
      // a list where nearly every record is its own shape gains nothing as a table
      if (shapes.length * 2 <= x.length) return { [TABLE]: shapes, r: rows };
    }
    return x.map(pack);
  }
  if (plain(x)) {
    const out = {};
    for (const k of Object.keys(x)) {
      if (k === TABLE) throw new Error("This save uses the packer's own marker as a field name.");
      if (x[k] !== undefined) out[k] = pack(x[k]);
    }
    return out;
  }
  return x;
}

export function unpack(x) {
  if (Array.isArray(x)) return x.map(unpack);
  if (plain(x)) {
    if (Array.isArray(x[TABLE])) {
      const shapes = x[TABLE];
      return x.r.map((row) => {
        const keys = shapes[row[0]], rec = {};
        if (!keys || row.length !== keys.length + 1) throw new Error("This save is damaged.");
        for (let i = 0; i < keys.length; i++) rec[keys[i]] = unpack(row[i + 1]);
        return rec;
      });
    }
    const out = {};
    for (const k of Object.keys(x)) out[k] = unpack(x[k]);
    return out;
  }
  return x;
}

/** Wrap what HubGame.serialize() returned for storing or downloading. Falls back to the plain save if it cannot be packed. */
export function sealSave(save) {
  try { return { ozbot: "save", pack: 1, v: save.v, savedAt: save.savedAt, data: pack(save) }; }
  catch (e) { return save; }
}
/** The plain save inside anything sealSave() made, or the plain save itself if it was never packed. */
export function openSave(stored) {
  if (!stored || typeof stored !== "object") throw new Error("This is not an OzBot save.");
  if (stored.ozbot !== "save") return stored;
  if (stored.pack !== 1) throw new Error("This save was written by a newer version of OzBot.");
  return unpack(stored.data);
}
