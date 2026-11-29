"""Build data/oztransport.js (window.OZ_TRANSPORT): highways, main railway lines and named
vehicle routes for the animated traffic layer.

Source (public domain):
  Natural Earth 1:10m Cultural Vectors - Roads and Railroads (v5)
  https://www.naturalearthdata.com/  via  https://github.com/nvkelso/natural-earth-vector
  ne_10m_roads.geojson, ne_10m_railroads.geojson

Usage:
  python3 -I tools/build_transport.py <folder with ne_10m_roads.geojson + ne_10m_railroads.geojson> data/oztransport.js
  (also writes the Australian subset to data/sources/au_transport_ne10m.geojson)

What it does:
  - clips both layers to mainland Australia + Tasmania (drops PNG / ferries / tracks)
  - keeps Major + Secondary highways, and all NE railroads (NE 10m only holds main lines)
  - builds a node graph and finds named routes (Hume, Pacific, Ghan, Indian Pacific, Pilbara ore lines...)
    between real waypoints with Dijkstra, so vehicles get long continuous paths to drive on
  - simplifies everything (Douglas-Peucker) and writes compact [lon,lat] arrays (3 decimals)
"""
import json, math, sys, os, heapq

SRC, OUT = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
SUBSET = os.path.join(HERE, "..", "data", "sources", "au_transport_ne10m.geojson")

def lines_of(g):
    if not g: return []
    return g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]

def in_au(c):
    return all(112 < x < 154.5 and -44.5 < y < -10.4 for x, y in c)

def load(fn, keep):
    d = json.load(open(os.path.join(SRC, fn)))
    out, feats = [], []
    for f in d["features"]:
        p = f["properties"]
        for c in lines_of(f["geometry"]):
            if len(c) < 2 or not in_au(c) or not keep(p): continue
            out.append((p, [(float(x), float(y)) for x, y in c]))
            feats.append({"type": "Feature", "properties": {k: p.get(k) for k in ("featurecla", "type", "scalerank", "expressway", "category", "natlscale")},
                          "geometry": {"type": "LineString", "coordinates": [[round(x, 5), round(y, 5)] for x, y in c]}})
    return out, feats

roads, rf = load("ne_10m_roads.geojson", lambda p: p.get("type") in ("Major Highway", "Secondary Highway") and p.get("featurecla") == "Road")
rails, lf = load("ne_10m_railroads.geojson", lambda p: p.get("featurecla") in ("Railroad", None))  # the Alice-Darwin extension has no featurecla
print("roads", len(roads), "rails", len(rails))
os.makedirs(os.path.dirname(SUBSET), exist_ok=True)
json.dump({"type": "FeatureCollection", "name": "Australia subset of Natural Earth 10m roads (Major/Secondary Highway) and railroads (public domain)",
           "features": rf + lf}, open(SUBSET, "w"), separators=(",", ":"))

KX = 111.32 * math.cos(math.radians(26.65)); KZ = 110.9
def km(a, b): return math.hypot((a[0] - b[0]) * KX, (a[1] - b[1]) * KZ)

def rdp(pts, eps):
    if len(pts) < 3: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True
    st = [(0, len(pts) - 1)]
    while st:
        i0, i1 = st.pop()
        ax, ay = pts[i0]; bx, by = pts[i1]
        dx, dy = (bx - ax) * KX, (by - ay) * KZ; L = math.hypot(dx, dy) or 1e-9
        best, bi = -1, -1
        for i in range(i0 + 1, i1):
            qx, qy = (pts[i][0] - ax) * KX, (pts[i][1] - ay) * KZ
            d = abs(dx * qy - dy * qx) / L
            if d > best: best, bi = d, i
        if best > eps:
            keep[bi] = True; st += [(i0, bi), (bi, i1)]
    return [p for p, k in zip(pts, keep) if k]

# ---------- graph ----------
GAPS = {}   # healed gaps: frozenset(node ids) -> (p, q); the ones routes use get drawn too
def build_graph(lines, snap_km):
    GAPS.clear()
    key = lambda p: (round(p[0], 4), round(p[1], 4))
    nodes, adj = {}, {}
    def nid(p):
        k = key(p)
        if k not in nodes: nodes[k] = len(nodes); adj[nodes[k]] = []
        return nodes[k]
    coords = {}
    for _, c in lines:
        prev = None
        for p in c:
            i = nid(p); coords[i] = p
            if prev is not None and prev != i:
                w = km(coords[prev], p); adj[prev].append((i, w)); adj[i].append((prev, w))
            prev = i
    # heal small gaps: connect line endpoints to any node within snap_km (grid hash)
    cell = snap_km / 100.0
    grid = {}
    for i, p in coords.items(): grid.setdefault((int(p[0] / cell), int(p[1] / cell)), []).append(i)
    ends = set()
    for _, c in lines: ends.add(nodes[key(c[0])]); ends.add(nodes[key(c[-1])])
    added = 0
    for e in ends:
        p = coords[e]; gx, gy = int(p[0] / cell), int(p[1] / cell)
        best = None
        for ix in (gx - 1, gx, gx + 1):
            for iy in (gy - 1, gy, gy + 1):
                for j in grid.get((ix, iy), []):
                    if j == e or any(n == j for n, _ in adj[e]): continue
                    d = km(p, coords[j])
                    if d < snap_km and (best is None or d < best[1]): best = (j, d)
        if best:
            adj[e].append((best[0], best[1] * 1.5)); adj[best[0]].append((e, best[1] * 1.5)); added += 1
            GAPS[frozenset((e, best[0]))] = (coords[e], coords[best[0]])
    print("  graph nodes", len(coords), "gap links", added)
    return coords, adj

def nearest(coords, p):
    return min(coords, key=lambda i: km(coords[i], p))

def dijkstra(coords, adj, a, b):
    dist, prev, pq = {a: 0}, {}, [(0, a)]
    while pq:
        d, u = heapq.heappop(pq)
        if u == b: break
        if d > dist[u]: continue
        for v, w in adj[u]:
            nd = d + w
            if nd < dist.get(v, 1e18): dist[v] = nd; prev[v] = u; heapq.heappush(pq, (nd, v))
    if b not in dist: return None
    path = [b]
    while path[-1] != a: path.append(prev[path[-1]])
    for u, v in zip(path[:-1], path[1:]):
        g = GAPS.get(frozenset((u, v)))
        if g and km(*g) > 0.5: USED_GAPS.add(g)
    return [coords[i] for i in reversed(path)]
USED_GAPS = set()

def route(coords, adj, waypoints, name):
    out = []
    for (pa, pb) in zip(waypoints[:-1], waypoints[1:]):
        a, b = nearest(coords, pa), nearest(coords, pb)
        if km(coords[a], pa) > 40 or km(coords[b], pb) > 40:
            print("   !", name, "waypoint far from network", pa if km(coords[a], pa) > 40 else pb)
        seg = dijkstra(coords, adj, a, b)
        if not seg: print("   ! no path for", name, pa, pb); return None
        out += seg if not out else seg[1:]
    L = sum(km(p, q) for p, q in zip(out[:-1], out[1:]))
    direct = sum(km(p, q) for p, q in zip(waypoints[:-1], waypoints[1:]))
    print(f"   {name:28s} {L:7.0f} km (direct {direct:5.0f})")
    return out

C = {  # waypoints (lon, lat)
    "Sydney": (151.21, -33.87), "Melbourne": (144.96, -37.81), "Brisbane": (153.03, -27.47), "Adelaide": (138.60, -34.93),
    "Perth": (115.86, -31.95), "Darwin": (130.84, -12.46), "Port Augusta": (137.77, -32.49), "Kalgoorlie": (121.47, -30.75),
    "Broken Hill": (141.45, -31.95), "Alice Springs": (133.88, -23.70), "Katherine": (132.26, -14.46), "Tennant Creek": (134.19, -19.65),
    "Rockhampton": (150.51, -23.38), "Townsville": (146.80, -19.26), "Cairns": (145.77, -16.92), "Mount Isa": (139.49, -20.73),
    "Port Hedland": (118.60, -20.31), "Newman": (119.73, -23.36), "Dampier": (116.72, -20.66), "Tom Price": (117.79, -22.69),
    "Cape Lambert": (117.17, -20.59), "Newcastle": (151.78, -32.93), "Muswellbrook": (150.89, -32.27), "Gladstone": (151.25, -23.84),
    "Emerald": (148.16, -23.52), "Albury": (146.92, -36.08), "Eden": (149.90, -37.07), "Ceduna": (133.68, -32.13),
    "Norseman": (121.78, -32.20), "Broome": (122.24, -17.96), "Kununurra": (128.74, -15.77), "Geraldton": (114.61, -28.78),
    "Mount Gambier": (140.78, -37.83), "Dubbo": (148.60, -32.25), "Moree": (149.85, -29.47), "Shepparton": (145.40, -36.38),
    "Wollongong": (150.89, -34.42), "Geelong": (144.36, -38.15), "Coffs Harbour": (153.11, -30.30), "Mackay": (149.19, -21.14),
    "Canberra": (149.13, -35.28), "Goulburn": (149.72, -34.75), "Carnarvon": (113.66, -24.88), "Hobart": (147.33, -42.88),
    "Launceston": (147.14, -41.43), "Devonport": (146.35, -41.18), "Bunbury": (115.64, -33.33), "Albany": (117.88, -35.02),
    "Toowoomba": (151.95, -27.56), "Roma": (148.79, -26.57), "Ballarat": (143.85, -37.56), "Mildura": (142.16, -34.19),
    "Bendigo": (144.28, -36.76), "Wagga Wagga": (147.37, -35.12), "Tamworth": (150.93, -31.09),
}
W = lambda *ns: [C[n] for n in ns]

RAIL_ROUTES = [  # name, kind, waypoints
    ("Indian Pacific", "ip", W("Sydney", "Broken Hill", "Port Augusta", "Kalgoorlie", "Perth")),
    ("The Ghan", "ghan", W("Adelaide", "Port Augusta", "Alice Springs", "Katherine", "Darwin")),
    ("North Coast line", "passenger", W("Sydney", "Newcastle", "Coffs Harbour", "Brisbane")),
    ("Main South line", "passenger", W("Sydney", "Goulburn", "Wagga Wagga", "Albury", "Melbourne")),
    ("North Coast (Qld)", "passenger", W("Brisbane", "Rockhampton", "Mackay", "Townsville", "Cairns")),
    ("Overland", "freight", W("Melbourne", "Ballarat", "Adelaide")),
    ("Adelaide - Port Augusta", "freight", W("Adelaide", "Port Augusta")),
    ("Mount Isa line", "freight", W("Townsville", "Mount Isa")),
    ("Trans-Australian freight", "freight", W("Perth", "Kalgoorlie", "Port Augusta")),
    ("Melbourne - Sydney freight", "freight", W("Melbourne", "Albury", "Sydney")),
    ("Brisbane - Sydney freight", "freight", W("Brisbane", "Sydney")),
    ("Darwin freight", "freight", W("Darwin", "Alice Springs", "Port Augusta")),
    ("Geraldton freight", "freight", W("Perth", "Geraldton")),
    ("Hunter Valley coal", "coal", W("Newcastle", "Muswellbrook")),
    ("Blackwater coal", "coal", W("Gladstone", "Emerald")),
    ("Mount Newman line", "ore", W("Port Hedland", "Newman")),
    ("Hamersley line", "ore", W("Dampier", "Tom Price")),
    ("Robe River line", "ore", W("Cape Lambert", "Tom Price")),
    ("Tasmanian main line", "freight", W("Hobart", "Launceston", "Devonport")),
]
ROAD_ROUTES = [  # name, outback?, waypoints
    ("Hume Highway", 0, W("Sydney", "Goulburn", "Albury", "Melbourne")),
    ("Pacific Highway", 0, W("Sydney", "Newcastle", "Coffs Harbour", "Brisbane")),
    ("Bruce Highway", 0, W("Brisbane", "Rockhampton", "Mackay", "Townsville", "Cairns")),
    ("Princes Highway (east)", 0, W("Sydney", "Wollongong", "Eden", "Melbourne")),
    ("Princes Highway (west)", 0, W("Melbourne", "Geelong", "Mount Gambier", "Adelaide")),
    ("Western / Dukes Hwy", 0, W("Melbourne", "Ballarat", "Adelaide")),
    ("Newell Highway", 0, W("Shepparton", "Dubbo", "Moree", "Brisbane")),
    ("Federal Highway", 0, W("Goulburn", "Canberra")),
    ("Stuart Highway", 1, W("Port Augusta", "Alice Springs", "Tennant Creek", "Katherine", "Darwin")),
    ("Eyre Highway", 1, W("Port Augusta", "Ceduna", "Norseman")),
    ("Great Eastern / Coolgardie", 1, W("Norseman", "Kalgoorlie", "Perth")),
    ("Great Northern Highway", 1, W("Perth", "Newman", "Port Hedland", "Broome", "Kununurra", "Katherine")),
    ("North West Coastal Hwy", 1, W("Perth", "Geraldton", "Carnarvon", "Port Hedland")),
    ("Barkly / Flinders Hwy", 1, W("Tennant Creek", "Mount Isa", "Townsville")),
    ("Barrier Highway", 1, W("Dubbo", "Broken Hill", "Port Augusta")),
    ("Sturt / Mallee Hwy", 1, W("Wagga Wagga", "Mildura", "Adelaide")),
    ("Warrego Highway", 0, W("Brisbane", "Toowoomba", "Roma")),
    ("South Western Hwy", 0, W("Perth", "Bunbury", "Albany")),
    ("Midland Highway", 0, W("Hobart", "Launceston", "Devonport")),
    ("Calder Highway", 0, W("Melbourne", "Bendigo", "Mildura")),
    ("New England Hwy", 0, W("Newcastle", "Tamworth", "Brisbane")),
    ("Adelaide - Port Augusta", 0, W("Adelaide", "Port Augusta")),
]

def q(pts): return [[round(x, 3), round(y, 3)] for x, y in pts]

def bake(lines, eps, minlen):
    out = []
    for p, c in lines:
        s = c  # already simplified above
        if sum(km(a, b) for a, b in zip(s[:-1], s[1:])) < minlen: continue
        out.append(q(s))
    return out

# simplify first, then route on the simplified lines, so vehicles follow exactly the drawn geometry
EPS = {"Major Highway": 0.25, "Secondary Highway": 0.3}
rails = [(p, rdp(c, 0.25)) for p, c in rails]
roads = [(p, rdp(c, EPS[p["type"]])) for p, c in roads]
print("rail graph"); rc, ra = build_graph(rails, 20)
rail_routes = []
for name, kind, wp in RAIL_ROUTES:
    r = route(rc, ra, wp, name)
    if r: rail_routes.append({"name": name, "kind": kind, "line": q(r)})
rail_gaps = [[list(p), list(q)] for p, q in USED_GAPS]; USED_GAPS.clear()
print("  rail gap links drawn", len(rail_gaps))
print("road graph"); dc, da = build_graph(roads, 8)
road_routes = []
for name, ob, wp in ROAD_ROUTES:
    r = route(dc, da, wp, name)
    if r: road_routes.append({"name": name, "outback": ob, "line": q(r)})

road_gaps = [[list(p), list(q)] for p, q in USED_GAPS]
print("  road gap links drawn", len(road_gaps))
# a railway line is "main" when most of it lies under one of the named routes (others are branch lines)
route_cells = set()
for r in rail_routes:
    for (x1, y1), (x2, y2) in zip(r["line"][:-1], r["line"][1:]):
        n = max(1, int(km((x1, y1), (x2, y2)) / 1.5))
        for i in range(n + 1):
            t = i / n; route_cells.add((int((x1 + (x2 - x1) * t) / 0.03), int((y1 + (y2 - y1) * t) / 0.03)))
def on_route(line):
    hit = sum(1 for x, y in line if any((int(x / 0.03) + dx, int(y / 0.03) + dy) in route_cells for dx in (-1, 0, 1) for dy in (-1, 0, 1)))
    return 1 if hit >= 0.5 * len(line) else 0
rail_lines = bake(rails, 0.25, 3) + [q(g) for g in rail_gaps]
rail_main = [on_route(l) for l in rail_lines]
print("main rail lines", sum(rail_main), "of", len(rail_lines))
data = {
    "highways": bake([l for l in roads if l[0].get("type") == "Major Highway"], 0.25, 3) + [q(g) for g in road_gaps],
    "secondary": bake([l for l in roads if l[0].get("type") == "Secondary Highway"], 0.3, 3),
    "rail": rail_lines,
    "railMain": rail_main,
    "railRoutes": rail_routes,
    "roadRoutes": road_routes,
    "sources": [
        "Natural Earth 1:10m Cultural Vectors - Roads and Railroads v5 (public domain) https://www.naturalearthdata.com/ via https://github.com/nvkelso/natural-earth-vector",
        "Route waypoints (town coordinates) hand-entered; routes found along the Natural Earth network",
    ],
}
for k in ("highways", "secondary", "rail"):
    print(k, len(data[k]), "lines", sum(len(l) for l in data[k]), "pts")
with open(OUT, "w") as f:
    f.write("/* Generated by tools/build_transport.py - do not edit by hand.\n   Source: Natural Earth 1:10m roads + railroads (public domain). */\nwindow.OZ_TRANSPORT = ")
    json.dump(data, f, separators=(",", ":"))
    f.write(";\n")
print("wrote", OUT, os.path.getsize(OUT) // 1024, "KB")
