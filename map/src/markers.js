import * as THREE from "three";
import { toXZ } from "./geo.js";
import { absRegions, regionIdArray } from "./terrain.js";

export const SITE_STYLE = {
  kurrajong:    { colour: "#f2b632", icon: "🌾", short: "Kurrajong Downs", blurb: "Farm management. Two-year story, four endings. Relocated to the Darling Downs, QLD." },
  mountainside: { colour: "#7cc8ff", icon: "🏔", short: "Mountainside", blurb: "Property developer in Jindabyne NSW. Five acts, 16 chapters." },
  restaurants:  { colour: "#ff6f59", icon: "🍽", short: "Coastal Restaurants", blurb: "New: fine dining, high-volume mid-tier and a bar on Victoria's Surf Coast." },
  mine:         { colour: "#ff9f1c", icon: "⛏", short: "Pilbara Mine", blurb: "New: iron ore in the Hamersley Range, WA. China demand, AUD, cyclone season." },
  vineyard:     { colour: "#b04a8c", icon: "🍇", short: "Barossa Vineyard", blurb: "New: wine oversupply, falling demand and the legacy of China tariffs, SA." },
};

// Sub-game sites: floating token on a pole with a pulsing ground ring. Sized in screen-ish units
// (they grow with camera distance) so they stay clickable at every zoom.
export class Markers {
  constructor(scene, terrain, sites) {
    this.group = new THREE.Group(); scene.add(this.group);
    this.items = [];
    const tokenGeo = new THREE.CylinderGeometry(1, 1, 0.35, 6).rotateX(Math.PI / 2);
    const poleGeo = new THREE.CylinderGeometry(0.06, 0.06, 1, 6).translate(0, 0.5, 0);
    const ringGeo = new THREE.RingGeometry(0.8, 1, 40).rotateX(-Math.PI / 2);
    for (const s of sites) {
      const st = SITE_STYLE[s.id] || { colour: "#ffffff", short: s.name };
      const [x, z] = toXZ(s.lon, s.lat);
      const y = Math.max(0, terrain.heightAt(x, z));
      const g = new THREE.Group(); g.position.set(x, y, z);
      const col = new THREE.Color(st.colour);
      const token = new THREE.Mesh(tokenGeo, new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.4, metalness: 0.2 }));
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.25, 6).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#fff6e0", roughness: 0.5 }));
      const pole = new THREE.Mesh(poleGeo, new THREE.MeshStandardMaterial({ color: "#fff6e0" }));
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.8, depthWrite: false }));
      ring.renderOrder = 3;
      const head = new THREE.Group(); head.add(rim, token);
      g.add(pole, head, ring);
      token.userData.site = s; rim.userData.site = s;
      this.group.add(g);
      this.items.push({ site: s, style: st, group: g, head, pole, ring, token, rim, base: new THREE.Vector3(x, y, z) });
    }
    this.pickables = this.items.flatMap((i) => [i.token, i.rim]);
    this.selected = null;
  }
  update(S, cam, dist, time) {
    const M = S.markers;
    const s = M.scale * THREE.MathUtils.clamp(dist / 55, 2.0, 60);
    for (const it of this.items) {
      const sel = this.selected === it.site.id;
      const hs = s * (sel ? 1.25 : 1);
      it.pole.scale.set(hs, hs * 3.2, hs);
      it.head.position.y = hs * 3.2 + hs * 0.9;
      it.head.scale.setScalar(hs);
      it.head.lookAt(cam.position.x, it.base.y + it.head.position.y, cam.position.z);
      it.head.position.y += Math.sin(time * 2 + it.base.x) * hs * 0.15 * M.pulse;
      const p = (time * 0.6 * Math.max(0.2, M.pulse) + it.base.x * 0.01) % 1;
      it.ring.scale.setScalar(hs * (1 + p * 2.2));
      it.ring.material.opacity = (1 - p) * 0.85 * (M.pulse > 0 ? 1 : 0.5);
      it.ring.position.y = 0.4;
    }
  }
}

// HTML labels for states, cities and sites, projected each frame.
export class Labels {
  constructor(root, terrain, G) {
    this.root = root; this.list = [];
    const T = terrain;
    // state label at the centroid of its land cells (with manual nudges where the centroid looks odd)
    const nudge = { NSW: [0.6, 0.6], QLD: [1.2, 1.5], WA: [0.8, 0], TAS: [0, 0.1], VIC: [0.3, 0.15], NT: [0, 0], SA: [-0.3, 0.6], ACT: [0, 0] };
    const acc = G.states.map(() => [0, 0, 0]);
    for (let k = 0; k < T.N; k++) if (G.mask[k] > 200) { const a = acc[G.state[k] - 1]; a[0] += T.lon[k]; a[1] += T.lat[k]; a[2]++; }
    G.states.forEach((s, i) => {
      if (s.code === "ACT") return;
      const a = acc[i]; if (!a[2]) return;
      const [nl, nt] = nudge[s.code] || [0, 0];
      this._add("state", s.name.toUpperCase(), a[0] / a[2] + nl, a[1] / a[2] + nt, T);
    });
    // territory names for each ABS set (merged capitals are already named by their city)
    for (const src of ["abs", "sa3"]) {
      const RG = absRegions(src);
      if (!RG || (src === "sa3" && RG === window.OZ_REGIONS)) continue;
      const rid = regionIdArray(RG), n = RG.names.length, a = Array.from({ length: n + 1 }, () => [0, 0, 0]);
      for (let k = 0; k < rid.length; k++) { const r = rid[k]; if (r && G.mask[k] > 200) { a[r][0] += T.lon[k]; a[r][1] += T.lat[k]; a[r][2]++; } }
      RG.names.forEach((r, i) => {
        const c = a[i + 1]; if (!c[2] || r.name.startsWith("Greater") || r.name === "Australian Capital Territory") return;
        const short = r.name.replace(/^(Western Australia|South Australia|Northern Territory|Queensland) - /, "").replace(" exc Newcastle", "");
        const l = this._add("region", short, c[0] / c[2], c[1] / c[2] - (src === "sa3" ? 0.1 : 0.35), T);
        l.src = src; l.cells = c[2];
      });
    }
    for (const p of G.places || []) {
      const kind = p.tier === "metropolis" ? "metro" : p.tier === "capital" ? "capital" : p.tier === "city" ? "city" : "town";
      this._add(kind, p.name, p.lon, p.lat, T);
    }
  }
  _add(kind, text, lon, lat, T) {
    const el = document.createElement("div");
    el.className = "lbl lbl-" + kind; el.textContent = text;
    this.root.appendChild(el);
    const [x, z] = toXZ(lon, lat);
    const l = { kind, el, pos: new THREE.Vector3(x, Math.max(0, T.heightAt(x, z)) + 0.5, z) };
    this.list.push(l); return l;
  }
  addSite(it, onClick) {
    const el = document.createElement("div");
    el.className = "lbl lbl-site";
    el.innerHTML = `<span class="dot" style="background:${it.style.colour}"></span>${it.style.icon || ""} ${it.style.short}`;
    el.addEventListener("click", (e) => { e.stopPropagation(); onClick(it.site); });
    this.root.appendChild(el);
    const l = { kind: "site", el, pos: it.base, item: it };
    this.list.push(l);
  }
  update(S, cam, dist, W, H) {
    const Lb = S.labels, v = new THREE.Vector3();
    for (const l of this.list) {
      let op = 1;
      if (l.kind === "state") op = Lb.states ? THREE.MathUtils.smoothstep(dist, Lb.stateFadeKm * 0.6, Lb.stateFadeKm) : 0;
      else if (l.kind === "metro") op = Lb.cities ? 1 - THREE.MathUtils.smoothstep(dist, Lb.cityFadeKm * 2.2, Lb.cityFadeKm * 3) : 0;
      else if (l.kind === "capital") op = Lb.cities ? 1 - THREE.MathUtils.smoothstep(dist, Lb.cityFadeKm, Lb.cityFadeKm * 1.4) : 0;
      else if (l.kind === "city") op = Lb.cities ? 1 - THREE.MathUtils.smoothstep(dist, Lb.cityFadeKm * 0.45, Lb.cityFadeKm * 0.6) : 0;
      else if (l.kind === "town") op = Lb.cities ? 1 - THREE.MathUtils.smoothstep(dist, Lb.cityFadeKm * 0.18, Lb.cityFadeKm * 0.25) : 0;
      else if (l.kind === "site") op = S.markers.showLabels ? 1 : 0;
      else if (l.kind === "region") {
        // SA3 names: big outback areas show from far away, small ones only once zoomed in
        const far = l.src === "sa3" ? THREE.MathUtils.clamp(Math.sqrt(l.cells) * 90, 500, 3000) : 3000;
        op = S.terrain.regions && S.terrain.regionSource === l.src && Lb.regions !== false ? THREE.MathUtils.smoothstep(dist, 120, 250) * (1 - THREE.MathUtils.smoothstep(dist, far * 0.8, far)) : 0;
      }
      if (l.kind === "site") v.copy(l.item.base).setY(l.item.base.y + l.item.head.position.y + l.item.head.scale.y * 1.6);
      else v.copy(l.pos);
      v.project(cam);
      if (op < 0.02 || v.z > 1 || v.x < -1.1 || v.x > 1.1 || v.y < -1.1 || v.y > 1.1) { l.el.style.display = "none"; continue; }
      l.el.style.display = "block";
      l.el.style.opacity = op.toFixed(2);
      l.el.style.transform = `translate(-50%, -100%) translate(${((v.x + 1) / 2) * W}px, ${((1 - v.y) / 2) * H}px)`;
    }
  }
}
