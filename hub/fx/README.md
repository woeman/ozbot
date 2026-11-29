# Map effects (`hub/fx/`)

Disasters and good news drawn on the 3D map, and arrows that show policy flowing out to the regions.
It draws only; it knows nothing about the economy. The shock engine tells it what to show.

## Interface

```js
import { createFx } from "./fx/index.js";
const fx = createFx(oz);            // oz = window.oz. Never throws: without WebGL it returns a do-nothing object (fx.ready === false).
fx.sync(events);                    // the FULL list of what should be on the map now. Diffed by key; things fade in and out over about a second.
fx.flow({ from, to: [..], colour, kind, label, ms });
fx.pulse({ lon, lat, colour, radiusKm });
fx.setQuality("low" | "high");      // low halves the particles
fx.setPaused(bool);                 // hides everything and stops the clock (use while the farm is open)
fx.clear(); fx.dispose();
fx.stats();                         // { ready, events, arcs, pulses, updateMs, quality, calm }
fx.warp(seconds);                   // tests only: run the layer's clock forward without waiting for frames
```

An event is `{ key, type, lon, lat, radiusKm, intensity (0..1), stage, heading (degrees, optional), label (optional) }`.

- `type`: `fire`, `megafire`, `flood`, `cyclone`, `drought`, `hail`, `quake`, `mice`, `locusts`, `blackout`, `port`, `disease`, `boom`, `frost`, `snow` (also exported as `FX_TYPES`). Anything else is skipped.
- `stage`: `warning` (a pulsing dashed outline and a sweeping ring), `active` (the full effect), `recovery` (what is left: scorched ground, mud, a fading tint).
- `flow.kind`: `money`, `rate`, `shock` or `trade`. It changes the dash rhythm and width; the colour is yours.
- Moving an event (a new `lon`/`lat` for the same key) re-lays it on the ground. Cyclones and locusts also drift a little along `heading` on their own.

`demo.js` exports `runDemo(fx, oz, name)` with every effect at a real place (`DEMO_NAMES`, plus `"all"`, `"flows"`, `"clear"`), for a menu item or a test.

## How it gets into the scene

The map does not hand out its scene and the hub does not edit `map/`. `createFx` wraps `renderer.render` for one frame, takes the scene and camera from that call, adds one group (`hubFx`), and puts the renderer's own function back. After that the layer is driven by an invisible mesh's `onBeforeRender`. If the farm screen swaps `render` out before the first frame, the wrapper is restored with it and the capture happens on the next real frame.

## What is drawn

- **Ground decals**: a disc of 1,585 vertices laid on the terrain (`terrain.heightAt`), one shader with a branch per type. Sea is masked out by height, so fires and droughts stop at the coast. Floods fill the lowest ground in the disc first and leave mud behind.
- **Weather sheets**: a flat sheet in the air for the cyclone (turns clockwise), the hail cell (with lightning) and smoke palls (stream east).
- **Particles**: 520 points per event (260 on low), all motion in the vertex shader, so there is no per-frame CPU work. Flames, smoke, rain, hail, dust devils, mice, locusts, gold glints, glitter.
- **Ships**: one instanced mesh, seven queued off each closed port, on the side with open water.
- **Arcs**: screen-space ribbons with an arrowhead and running pulses, a ring where each lands, and a label chip at the source.
- **Labels**: DOM chips in `#fxLabels` (styled from here, so `hub.css` is untouched).

Seen from far away, a small event is drawn larger than life (never smaller than about 2.6% of the camera distance), so a 40 km fire can still be found on the whole-continent view.

## Performance

- At most 22 internal pieces at once (a megafire uses five), 28 arcs, 14 pulses. All pooled; nothing is allocated per frame.
- CPU cost measured in headless Chromium: about 0.03 to 0.2 ms a frame with 12 to 21 events. GPU cost could not be measured in the cloud (software GL only). Each event is 1 to 3 draw calls with alpha blending; the fill-rate risk is several large decals overlapping on a high-DPI screen.
- `prefers-reduced-motion`: the clock is frozen, stages switch at once, arcs appear fully drawn.

## What is rough

- Mice and locusts are small specks and read weakly from far away.
- Fire fronts are circles with lobes, not real spread; a megafire is five of them and a pall.
- Decals are draped on a coarse grid, so in steep country trees and peaks poke through, and when enlarged at far zoom the heights are approximate (the decal is lifted to compensate).
- Effects ignore the map's night lighting and fog (deliberately, to stay readable), so they are a little bright at night.
- Flow arrowheads stretch when an arc is seen nearly end-on.
