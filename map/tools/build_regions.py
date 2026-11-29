"""Bake ABS SA4 regions into data/ozregions.js for the territory grooves (option D).

Input: ABS ASGS Edition 3 (2021) SA4 boundaries as GeoJSON (CC BY 4.0), a simplified copy
(SA4_2021_AUST_GDA2020.json, ~86 KB) taken from github.com/sglkc/ardd-data-warehouse/docs/geojson.

Capital-city SA4s are merged into one territory per Greater Capital City (Greater Sydney etc.),
so each capital reads as one province on the board, the way Istanbul does in Vassalia.
Set MERGE_CAPITALS = False to keep every SA4.

SA3 mode: python3 -I tools/build_regions.py SA3.geojson data/ozdata.js data/ozregions-sa3.js [debug.png] --sa3 SA4.json
uses ABS SA3 (2021, ~340 areas, simplified copy from github.com/ben-gy/au-mortality public/data/sa3.geojson,
itself fetched from geo.abs.gov.au). Capital-city SA3s are still merged per Greater Capital City, using the
SA4 file to know which SA3s are in a capital (SA3 code = SA4 code + 2 digits). Ids are uint16.

Output: window.OZ_REGIONS = { names, field (signed distance to the nearest internal region edge,
int16 in 0.1 km, per map-grid vertex), region (uint8 id per vertex) }.
"""
import json, sys, base64, math, os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

args = [a for a in sys.argv[1:]]
SA3_MODE = "--sa3" in args
if SA3_MODE: i = args.index("--sa3"); SA4_FOR_GCC = args[i + 1]; del args[i:i + 2]
SA4, DATA, OUT = args[0], args[1], args[2]
DEBUG = args[3] if len(args) > 3 else None
MERGE_CAPITALS = True

# the map grid, read from the main data file so both stay in step
txt = open(DATA).read(); D = json.loads(txt[txt.index("{"):txt.rstrip().rstrip(";").rindex("}") + 1])
g = D["grid"]; LON0, LAT0, STEP, NX, NY = g["lon0"], g["lat0"], g["step"], g["nx"], g["ny"]
mask = np.frombuffer(base64.b64decode(D["mask"]), np.uint8).reshape(NY, NX)
state = np.frombuffer(base64.b64decode(D["state"]), np.uint8).reshape(NY, NX)
codes = [s["code"] for s in D["states"]]
STE = {"1": "NSW", "2": "VIC", "3": "QLD", "4": "SA", "5": "WA", "6": "TAS", "7": "NT", "8": "ACT"}

# projection used by the app (km), for exact distances
LONC, LATC = 133.35, -26.65
KX, KZ = 111.32 * math.cos(math.radians(LATC)), 110.9
def xz(lon, lat): return (lon - LONC) * KX, -(lat - LATC) * KZ
lons = LON0 + np.arange(NX) * STEP; lats = LAT0 - np.arange(NY) * STEP
GX = (lons - LONC) * KX; GZ = -(lats - LATC) * KZ

gj = json.load(open(SA4))
regions, polys = [], []          # regions: {name, state, sa4: [...]}
key_of = {}
if SA3_MODE:
    gcc_of = {f["properties"]["SA4_CODE21"]: f["properties"].get("GCC_NAME21", "") for f in json.load(open(SA4_FOR_GCC))["features"]}
    feats = []
    for f in gj["features"]:
        c = f["properties"]["sa3_code_2021"]
        feats.append({"geometry": f["geometry"], "properties": {"STE_CODE21": c[0], "GCC_NAME21": gcc_of.get(c[:3], ""),
                      "SA4_NAME21": f["properties"]["sa3_name_2021"], "SA4_CODE21": c}})
    gj = {"features": feats}
for f in gj["features"]:
    p = f["properties"]; geo = f.get("geometry")
    if not geo or p.get("STE_CODE21") not in STE: continue
    st = STE[p["STE_CODE21"]]
    gcc = p.get("GCC_NAME21", "")
    key = gcc if (MERGE_CAPITALS and gcc.startswith("Greater")) else p["SA4_NAME21"]
    name = gcc if key == gcc else p["SA4_NAME21"]
    if key not in key_of:
        key_of[key] = len(regions) + 1
        regions.append({"name": name, "state": st, "sa4": []})
    rid = key_of[key]; regions[rid - 1]["sa4"].append(p["SA4_CODE21"])
    for poly in (geo["coordinates"] if geo["type"] == "MultiPolygon" else [geo["coordinates"]]):
        polys.append((rid, poly))
print("territories", len(regions))

# rasterise (supersampled) and take the majority per vertex
SS = 4; W, H = NX * SS, NY * SS
img = Image.new("I", (W, H), 0); dr = ImageDraw.Draw(img)
pt = lambda lon, lat: ((lon - LON0) / STEP * SS + SS / 2, (LAT0 - lat) / STEP * SS + SS / 2)
for rid, poly in polys:
    for i, ring in enumerate(poly): dr.polygon([pt(x, y) for x, y in ring], fill=(rid if i == 0 else 0))
R = np.asarray(img)[SS // 2::SS, SS // 2::SS][:NY, :NX].astype(np.int32)
# make every land vertex belong to a territory of its own state (fixes coast gaps and state-line slivers)
reg_state = np.array([0] + [codes.index(r["state"]) + 1 for r in regions])
land = mask >= 40
good = (R > 0) & (reg_state[R] == state)
out = np.where(good, R, 0)
for s in range(1, len(codes) + 1):
    src = good & (state == s)
    if not src.any(): continue
    need = land & (state == s) & ~good
    if not need.any(): continue
    _, (iy, ix) = ndimage.distance_transform_edt(~src, return_indices=True)
    out[need] = R[iy[need], ix[need]]
R = out

# internal edges between territories of the SAME state (state lines are drawn from the state borders)
def region_at(lon, lat):
    i = int(round((lon - LON0) / STEP)); j = int(round((LAT0 - lat) / STEP))
    return int(R[j, i]) if 0 <= i < NX and 0 <= j < NY else 0
segs = []
for rid, poly in polys:
    ring = poly[0]
    for (x1, y1), (x2, y2) in zip(ring[:-1], ring[1:]):
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        dx, dy = y2 - y1, -(x2 - x1); l = math.hypot(dx, dy) or 1
        o = STEP * 0.9
        a = region_at(mx + dx / l * o, my + dy / l * o); b = region_at(mx - dx / l * o, my - dy / l * o)
        other = b if a == rid else a if b == rid else (a if a != rid else b)
        if other == 0 or other == rid: continue
        if regions[other - 1]["state"] != regions[rid - 1]["state"]: continue
        segs.append((xz(x1, y1), xz(x2, y2), min(rid, other), max(rid, other)))
print("edge segments", len(segs))

# exact signed distance: + on the lower-id side of the nearest edge, - on the other, so the zero line interpolates cleanly
REACH = 60.0
best = np.full((NY, NX), 1e4, np.float32); sign = np.ones((NY, NX), np.float32)
dxs = abs(GX[1] - GX[0]); dzs = abs(GZ[1] - GZ[0])
for (ax, az), (bx, bz), lo, hi in segs:
    i0 = max(0, int((min(ax, bx) - REACH - GX[0]) / dxs)); i1 = min(NX, int((max(ax, bx) + REACH - GX[0]) / dxs) + 2)
    j0 = max(0, int((min(az, bz) - REACH - GZ[0]) / dzs)); j1 = min(NY, int((max(az, bz) + REACH - GZ[0]) / dzs) + 2)
    if i0 >= i1 or j0 >= j1: continue
    X, Z = np.meshgrid(GX[i0:i1], GZ[j0:j1])
    vx, vz = bx - ax, bz - az; L = vx * vx + vz * vz or 1
    t = np.clip(((X - ax) * vx + (Z - az) * vz) / L, 0, 1)
    d = np.hypot(X - ax - vx * t, Z - az - vz * t).astype(np.float32)
    sub = best[j0:j1, i0:i1]; m = d < sub
    sub[m] = d[m]
    rr = R[j0:j1, i0:i1]
    sg = np.where(rr == lo, 1.0, np.where(rr == hi, -1.0, 1.0)).astype(np.float32)
    sign[j0:j1, i0:i1][m] = sg[m]
field = np.clip(np.round(best * sign * 10), -32000, 32000).astype(np.int16)
field[~land] = 32000

b64 = lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
res = {
    "names": regions, "mergeCapitals": MERGE_CAPITALS,
    "field": b64(field), "region": b64(R.astype("<u2" if SA3_MODE else np.uint8)), "idBytes": 2 if SA3_MODE else 1, "level": "SA3" if SA3_MODE else "SA4",
    "source": ("ABS ASGS Edition 3 (2021) Statistical Areas Level 3, CC BY 4.0; simplified GeoJSON via github.com/ben-gy/au-mortality" if SA3_MODE else
               "ABS ASGS Edition 3 (2021) Statistical Areas Level 4, CC BY 4.0; simplified GeoJSON via github.com/sglkc/ardd-data-warehouse"),
}
VAR = "OZ_REGIONS_SA3" if SA3_MODE else "OZ_REGIONS"
with open(OUT, "w") as f:
    f.write("/* Generated by tools/build_regions.py - ABS territories for the map. */\nwindow." + VAR + " = ")
    json.dump(res, f, separators=(",", ":")); f.write(";\n")
print("wrote", OUT, os.path.getsize(OUT) // 1024, "KB")
if DEBUG:
    pal = np.random.RandomState(3).randint(60, 255, (1024, 3)).astype(np.uint8); pal[0] = 0
    im = pal[R]; im[np.abs(field) < 25] = 0
    Image.fromarray(im).save(DEBUG)
