// --- water agent ---
// The water layer: rivers, coastline detail, reefs, shipping and wildlife. main.js only talks to this class.
// Draw calls: river/estuary ribbon 1, reef patches 1-2, StaticKit tiles in view (riverside, coastal and fauna
// props, islands, cays; usually 1-4), Movers 1 (every ship, boat, whale, dolphin, turtle and penguin).
import * as THREE from "three";
import { Rivers } from "./rivers.js";
import { Coast } from "./coast.js";
import { Ships } from "./ships.js";
import { Wildlife } from "./wildlife.js";
import { StaticKit, Movers } from "./waterkit.js";
import * as MD from "./watermodels.js";

export class Water {
  constructor(scene, terrain, ocean) {
    this.scene = scene; this.T = terrain; this.ocean = ocean;
    this.rivers = new Rivers(scene, terrain, ocean);    // writes terrain.water (valleys + riparian tint) before the first heights()
    this.coast = new Coast(scene, terrain, ocean);
    this.kit = new StaticKit(scene, { tileKm: 700, name: "water" });
    this.farKit = new StaticKit(scene, { tileKm: 1600, name: "water-far" });   // islands, cays, lighthouses: seen from further out
    this.farKit.mat = this.kit.mat; this.farKit.u = this.kit.u;
    this.movers = new Movers(scene, {
      bulk: MD.bulkCarrierGeo(), bulkA: MD.bulkCarrierGeo(false), tankerA: MD.tankerGeo(false), container: MD.containerShipGeo(), tanker: MD.tankerGeo(), ferry: MD.ferryGeo(), cat: MD.catGeo(), carferry: MD.carFerryGeo(),
      trawler: MD.trawlerGeo(), yacht: MD.yachtGeo(), tug: MD.tugGeo(), steamer: MD.paddleSteamerGeo(), houseboat: MD.houseboatGeo(),
      whale: MD.whaleGeo(), spout: MD.spoutGeo(), splash: MD.splashGeo(), dolphin: MD.dolphinGeo(), turtle: MD.turtleGeo(), penguin: MD.penguinGeo(),
    }, 3000);
    this.ships = new Ships(terrain, this.coast, this.rivers, this.movers);
    this.wildlife = new Wildlife(terrain, this.coast, this.rivers, this.movers);
    this.counts = {}; this.ms = 0; this._acc = 0; this._n = 0; this.moverKey = "";
  }
  // after terrain heights change (valleys are carved into them)
  rebuildHeights(S) { this.rivers.rebuild(S); }
  // after biomes / props: riverside, coastal and fauna props, and all the movers
  rebuild(S) {
    const t0 = performance.now();
    this.kit.clear(); this.farKit.clear();
    if (!this.rivers.samples.length) this.rivers.rebuild(S);
    const c = { ...this.rivers.props(this.kit, S), ...this.coast.props(this.kit, S, this.farKit), ...this.wildlife.props(this.kit, S) };
    this.kit.build(); this.farKit.build();
    this._movers(S, true);
    this.counts = { ...c, ...this.ships.counts, ...this.wildlife.counts, kitTris: Math.round(this.kit.tris + this.farKit.tris), kitTiles: this.kit.meshes.length + this.farKit.meshes.length, reefPatches: (window.OZ_WATER?.reefs.length || 0) / 6, reefTris: this.coast.reefTris, riverTris: this.rivers.tris, buildMs: Math.round(performance.now() - t0) };
  }
  _movers(S, force) {
    const W = S.water || {}, F = S.wildlife || {};
    const key = JSON.stringify([W.ships, W.boats, W.ferries, W.paddleSteamers, W.sydneyHobart, W.rivers, W.estuaries, F.enabled, F.whales, F.dolphins, F.turtles, F.penguins]);
    if (!force && key === this.moverKey) return;
    this.moverKey = key;
    this.movers.reset();
    this.ships.build(S); this.wildlife.build(S);
  }
  apply(S) {
    this.rivers.apply(S); this.coast.apply(S);
    const W = S.water || {};
    this.kit.u.uScale.value = W.propScale ?? 1; this.kit.u.uFadeMul.value = W.propFadeMul ?? 1;
    if (this.ships.V) this._movers(S, false);
    this.movers.mesh.visible = W.vessels !== false || S.wildlife?.enabled !== false;
  }
  update(dt, camPos, dist, S, time, env) {
    const t0 = performance.now();
    this.rivers.update(dist, S, time);
    this.kit.update(camPos, time); this.farKit.update(camPos, time);
    if (S.water?.vessels !== false) this.ships.update(dt, camPos, dist, S, time);
    else for (const v of this.ships.V) this.movers.hide(v.id);
    this.wildlife.update(dt, camPos, dist, S, time, env);
    this._acc += performance.now() - t0; if (++this._n >= 60) { this.ms = this._acc / this._n; this._acc = 0; this._n = 0; }
  }
  stats() { return { ...this.counts, movers: this.movers.n, visibleKitTiles: this.kit.meshes.filter((m) => m.visible).length + this.farKit.meshes.filter((m) => m.visible).length, updateMs: +this.ms.toFixed(3) }; }
}
