// The adviser on screen: a small three.js stage of its own (separate from the map's renderer). Built
// as dist/advisors-3d.js and loaded only once the hub is up, so the map never waits for it. Models and
// clips arrive as scripts (see tools/build-advisors.mjs), one adviser at a time.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const ONCE = new Set(["bow", "cheer", "deny", "flop", "point", "argue", "talk", "dance", "shuffle"]);
const EMOTE = new Set(["dance", "shuffle", "flop"]);
const b64 = (s) => { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; };

export function createStage(canvas, { base, reducedMotion = false }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xfff4e0, 0x4a2a22, 1.9));
  const key = new THREE.DirectionalLight(0xfff1d6, 2.4); key.position.set(1.6, 2.6, 3); scene.add(key);
  const rim = new THREE.DirectionalLight(0xc9a65b, 1.6); rim.position.set(-2.5, 2, -2.5); scene.add(rim);
  const camera = new THREE.PerspectiveCamera(24, 1, 0.05, 50);
  const loader = new GLTFLoader(), texLoader = new THREE.TextureLoader();
  const assets = () => (window.OZ_ADVISOR_ASSETS = window.OZ_ADVISOR_ASSETS || {});
  const pending = {}, models = {}, packs = {};
  let current = null, wanted = null, raf = 0, last = 0, visible = true, disposed = false, dirty = true;

  /** Load hub/advisors/models/<name>.js by script tag: works from file:// and needs no fetch. */
  function script(name) {
    if (assets()[name]) return Promise.resolve(assets()[name]);
    return (pending[name] = pending[name] || new Promise((ok, fail) => {
      const el = document.createElement("script"); el.src = base + name + ".js"; el.async = true;
      el.onload = () => (assets()[name] ? ok(assets()[name]) : fail(new Error("Empty adviser file: " + name)));
      el.onerror = () => { delete pending[name]; fail(new Error("Could not load the adviser file: " + name)); };
      document.head.append(el);
    }));
  }
  async function pack(name) {
    if (packs[name]) return packs[name];
    const a = await script(name), gltf = await loader.parseAsync(b64(a.glb), "");
    return (packs[name] = { clips: Object.fromEntries(gltf.animations.map((c) => [c.name, c])), hips: a.hips || 1 });
  }
  async function model(id) {
    if (models[id]) return models[id];
    const [a, clips] = await Promise.all([script(id), pack("clips")]);
    const gltf = await loader.parseAsync(b64(a.glb), "");
    const tex = await texLoader.loadAsync(a.tex); tex.flipY = false; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    let hips = null;
    gltf.scene.traverse((o) => {
      if (o.isMesh) { o.material = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.82, metalness: 0, side: THREE.DoubleSide }); o.frustumCulled = false; }
      if (o.isBone && /hips/i.test(o.name)) hips = o;
    });
    const group = new THREE.Group(); group.add(gltf.scene);
    const m = { id, group, root: gltf.scene, mixer: new THREE.AnimationMixer(gltf.scene), hipsY: hips ? hips.position.y : clips.hips, actions: {}, mood: null, tex };
    m.mixer.addEventListener("finished", (e) => { if (m === current && e.action !== m.actions.idle) play("idle"); });
    delete assets()[id]; // the base64 copy is no longer needed
    return (models[id] = m);
  }
  /** A clip retargeted to this adviser: same bone rotations, hips' travel scaled to their height. */
  function action(m, name, source) {
    if (m.actions[name]) return m.actions[name];
    const src = source.clips[name]; if (!src) return null;
    const k = m.hipsY / source.hips;
    const clip = src.clone();
    for (const t of clip.tracks) {
      const bone = t.name.split(".")[0], travel = t.name.endsWith(".position");
      // Meshy's idle looks right round behind itself (hips, spine, neck and head all turn), and the cheer
      // spins: keep the adviser mostly facing the player
      const keep = travel ? 1 : name === "idle" ? (/hips|leg|foot|toe/i.test(bone) ? 0.15 : /spine|neck|head/i.test(bone) ? 0.3 : 1) : name === "cheer" && /hips/i.test(bone) ? 0.35 : 1;
      if (!travel && keep === 1) continue;
      t.values = t.values.slice();
      if (travel) {
        for (let i = 0; i < t.values.length; i++) t.values[i] *= k;
        // the cheer is a full jump; at a desk a small hop reads better and stays in frame
        if (name === "cheer") for (let i = 1; i < t.values.length; i += 3) t.values[i] = t.values[1] + (t.values[i] - t.values[1]) * 0.3;
      } else {
        const a = new THREE.Quaternion().fromArray(t.values, 0), q = new THREE.Quaternion();
        for (let i = 0; i < t.values.length; i += 4) { q.fromArray(t.values, i); if (q.dot(a) < 0) q.set(-q.x, -q.y, -q.z, -q.w); q.slerpQuaternions(a, q, keep).toArray(t.values, i); }
      }
    }
    const act = m.mixer.clipAction(clip);
    if (name === "idle") act.timeScale = 0.75;
    if (ONCE.has(name)) { act.setLoop(name === "flop" ? THREE.LoopOnce : THREE.LoopRepeat, name === "flop" ? 1 : name === "talk" || name === "argue" || name === "point" ? 2 : 1); act.clampWhenFinished = true; }
    return (m.actions[name] = act);
  }
  async function play(mood) {
    const m = current; if (!m) return;
    if (reducedMotion) mood = "idle";
    let source;
    try { source = await pack(EMOTE.has(mood) ? "emotes" : "clips"); } catch (e) { source = packs.clips; mood = "idle"; }
    if (m !== current) return;
    const next = action(m, mood, source) || action(m, "idle", packs.clips);
    if (!next) return;
    const prev = m.actions[m.mood];
    if (prev === next && next.isRunning()) { if (mood !== "idle") next.reset(); return; }
    next.reset().setEffectiveWeight(1).play();
    if (prev && prev !== next) prev.crossFadeTo(next, 0.35, false);
    m.mood = mood; dirty = true;
    if (reducedMotion) { m.mixer.update(0.6); }
  }

  const v = new THREE.Vector3();
  function frame() {
    // from the knees to just over the head, measured from the head bone so every adviser gets the same headroom
    current.group.updateMatrixWorld(true);
    let head = null; current.root.traverse((o) => { if (o.isBone && /^head$/i.test(o.name)) head = o; });
    const headY = head ? head.getWorldPosition(v).y : 1.5;
    const top = headY + 0.27, bottom = headY - 1.02, mid = (top + bottom) / 2;
    const dist = (top - bottom) / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.set(0.22, mid + 0.08, dist); camera.lookAt(0, mid, 0);
  }
  /** Put this adviser on the stage (loads them the first time). Resolves true once they are standing there. */
  async function show(id, mood = "idle") {
    wanted = id;
    const m = await model(id);
    if (wanted !== id || disposed) return false;
    if (current !== m) {
      if (current) { scene.remove(current.group); current.mixer.stopAllAction(); current.mood = null; }
      current = m; scene.add(m.group); m.group.rotation.y = 0.32;
      const idle = action(m, "idle", packs.clips); idle.reset().play(); m.mood = "idle"; m.mixer.update(0);
      frame();
    }
    await play(mood);
    dirty = true; kick();
    return true;
  }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix(); dirty = true;
  }
  function loop(t) {
    raf = 0;
    if (disposed || !visible || document.hidden) return;
    if (t - last >= 30) { // about 30 frames a second is plenty for one figure
      const dt = Math.min(0.1, (t - last) / 1000); last = t;
      if (current && (!reducedMotion || dirty)) { if (!reducedMotion) current.mixer.update(dt); renderer.render(scene, camera); dirty = false; }
    }
    if (!reducedMotion || dirty) raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf && !disposed) { last = performance.now() - 33; raf = requestAnimationFrame(loop); } }
  function setVisible(v) { visible = v; if (v) kick(); }
  document.addEventListener("visibilitychange", kick);
  const ro = new ResizeObserver(() => { resize(); kick(); }); ro.observe(canvas);
  resize();
  return {
    show, play, setVisible, preload: (id) => model(id).catch(() => null),
    get current() { return current && current.id; }, get mood() { return current && current.mood; },
    debug: () => ({ scene, camera, renderer, current, THREE }),
    dispose() { disposed = true; cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); },
  };
}
if (typeof window !== "undefined") window.OZ_ADVISOR_STAGE = { createStage };
