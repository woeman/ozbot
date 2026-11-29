// Builds the advisers' 3D files from the AGORA character pack (source .glb files, about 5 MB each, are
// not kept in this repo). Each adviser becomes hub/advisors/models/<id>.js: a small script that hands the
// page a quantised mesh (base64 .glb, no animations, no texture) and a 1024px WebP texture as a data URI.
// The animation clips are shared: every AGORA skeleton has the same 24 bones, so the clips are shipped
// once (clips.js from Keynes, emotes.js from the pack's shared_emotes.glb) and play on anyone.
// Scripts, not .glb files, so the hub still runs by double-click (no fetch) and inside the playable link
// (which does not serve .glb).
//
//   npm i --no-save @gltf-transform/core@4 @gltf-transform/functions@4 @gltf-transform/extensions@4 meshoptimizer sharp
//   node tools/build-advisors.mjs /path/to/AGORA_characters
import { NodeIO } from "@gltf-transform/core";
import { KHRMeshQuantization } from "@gltf-transform/extensions";
import { weld, simplify, quantize, prune, resample, dedup } from "@gltf-transform/functions";
import { MeshoptSimplifier } from "meshoptimizer";
import sharp from "sharp";
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";

const SRC = process.argv[2];
if (!SRC) { console.error("usage: node tools/build-advisors.mjs /path/to/AGORA_characters"); process.exit(1); }
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "hub", "advisors", "models");
export const TEAM = ["smith", "keynes", "hayek", "ricardo", "malthus", "luxemburg"];
const CLIPS = { Idle: "idle", Talk_with_Hands_Open: "talk", Talk_Passionately: "argue", Talk_with_Right_Hand_Open: "point", Finger_Wag_No: "deny", Formal_Bow: "bow", Cheer_with_One_Hand_Up: "cheer" };
const EMOTES = { dance1: "dance", dance3: "shuffle", flop: "flop" };
const io = new NodeIO().registerExtensions([KHRMeshQuantization]);
await MeshoptSimplifier.ready;
fs.mkdirSync(OUT, { recursive: true });
const b64 = (u8) => Buffer.from(u8).toString("base64");
const write = (name, key, obj) => {
  const file = path.join(OUT, name + ".js");
  fs.writeFileSync(file, `(window.OZ_ADVISOR_ASSETS=window.OZ_ADVISOR_ASSETS||{})[${JSON.stringify(key)}]=${JSON.stringify(obj)};\n`);
  console.log(name.padEnd(12), (fs.statSync(file).size / 1024).toFixed(0) + " KB");
};

for (const id of TEAM) {
  const doc = await io.read(path.join(SRC, "characters", id + ".glb"));
  const root = doc.getRoot();
  for (const a of root.listAnimations()) { for (const c of a.listChannels()) c.dispose(); for (const q of a.listSamplers()) q.dispose(); a.dispose(); }
  const texture = root.listTextures()[0];
  const tex = await sharp(Buffer.from(texture.getImage())).resize(1024, 1024).webp({ quality: 82 }).toBuffer();
  for (const m of root.listMaterials()) m.setBaseColorTexture(null);
  await doc.transform(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: 0.6, error: 0.0008 }), prune({ keepAttributes: true }), quantize({ quantizeWeight: 8 }));
  const tris = root.listMeshes()[0].listPrimitives()[0].getIndices().getCount() / 3;
  write(id, id, { glb: b64(await io.writeBinary(doc)), tex: "data:image/webp;base64," + tex.toString("base64"), tris });
}

async function clipPack(file, names, outName) {
  const doc = await io.read(file), root = doc.getRoot();
  for (const a of root.listAnimations()) {
    const to = names[a.getName()];
    if (!to) { a.dispose(); continue; }
    a.setName(to);
    // keep bone rotations and the hips' travel; bone lengths belong to each adviser's own skeleton
    for (const ch of a.listChannels()) {
      const p = ch.getTargetPath(), n = ch.getTargetNode();
      if (p === "rotation" || (p === "translation" && n && /hips/i.test(n.getName()))) continue;
      ch.getSampler()?.dispose(); ch.dispose();
    }
  }
  const hipsNode = root.listNodes().find((n) => /hips/i.test(n.getName()));
  const hips = hipsNode ? hipsNode.getTranslation()[1] : 1;
  for (const s of root.listSkins()) s.dispose();
  for (const n of root.listNodes()) n.setMesh(null);
  for (const m of root.listMeshes()) m.dispose();
  for (const m of root.listMaterials()) m.dispose();
  for (const t of root.listTextures()) t.dispose();
  await doc.transform(resample({ tolerance: 0.0004 }), dedup(), prune({ keepLeaves: true }));
  write(outName, outName, { glb: b64(await io.writeBinary(doc)), clips: root.listAnimations().map((a) => a.getName()), hips });
}
await clipPack(path.join(SRC, "characters", "keynes.glb"), CLIPS, "clips");
await clipPack(path.join(SRC, "shared_emotes.glb"), EMOTES, "emotes");
