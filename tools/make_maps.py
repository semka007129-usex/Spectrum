"""Готовит подложку для карт (web/js/mapdata.js) из открытых данных Natural Earth (public domain).
Запуск: python tools/make_maps.py  (нужен интернет). Результат — упрощённые контуры суши, озёр и рек
в градусах (долгота, широта) для нескольких регионов; рисует их виджет MAP в widgets-map.js."""
import json, os, urllib.request, math

BASE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/"
CACHE = os.path.join(os.path.dirname(__file__), "_ne_cache")
OUT = os.path.join(os.path.dirname(__file__), "..", "web", "js", "mapdata.js")

# регион: (запад, юг, восток, север), допуск упрощения в градусах, масштаб данных
REGIONS = {
    "europe": ((-12, 33, 70, 71), 0.12, "50m"),     # Русь, Европа, войны
    "rus": ((18, 42, 62, 66), 0.06, "50m"),         # Древняя Русь, Московское государство крупно
    "med": ((-11, 22, 50, 50), 0.08, "50m"),        # Античность: Египет, Греция, Рим
    "eurasia": ((-12, 5, 180, 78), 0.25, "50m"),    # Монгольская империя, Россия целиком, Азия
    "russia": ((19, 40, 180, 78), 0.2, "50m"),      # Россия: реки, озёра, Байкал
    "world": ((-180, -60, 180, 84), 0.5, "110m"),   # Мир: открытия, материки
}


def get(name):
    os.makedirs(CACHE, exist_ok=True)
    p = os.path.join(CACHE, name)
    if not os.path.exists(p):
        print("download", name)
        urllib.request.urlretrieve(BASE + name, p)
    with open(p, encoding="utf-8") as f:
        return json.load(f)


def dp(pts, tol):
    if len(pts) < 3:
        return pts
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        ax, ay = pts[a]; bx, by = pts[b]
        dx, dy = bx - ax, by - ay
        L = math.hypot(dx, dy) or 1e-12
        best, bi = -1, -1
        for i in range(a + 1, b):
            px, py = pts[i]
            d = abs(dy * px - dx * py + bx * ay - by * ax) / L if (dx or dy) else math.hypot(px - ax, py - ay)
            if d > best:
                best, bi = d, i
        if best > tol:
            keep[bi] = True
            stack += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]


def clip_ok(ring, box, pad=6):
    w, s, e, n = box
    return any(w - pad <= x <= e + pad and s - pad <= y <= n + pad for x, y in ring)


def rings(geom):
    t = geom["type"]
    if t == "Polygon":
        return geom["coordinates"]
    if t == "MultiPolygon":
        return [r for poly in geom["coordinates"] for r in poly]
    if t == "LineString":
        return [geom["coordinates"]]
    if t == "MultiLineString":
        return geom["coordinates"]
    return []


def pack(lines, box, tol, min_pts=3, area_min=0.0):
    out = []
    for ring in lines:
        if not clip_ok(ring, box):
            continue
        r = dp([(round(x, 2), round(y, 2)) for x, y in ring], tol)
        if len(r) < min_pts:
            continue
        if area_min:
            a = abs(sum(r[i][0] * r[i - 1][1] - r[i - 1][0] * r[i][1] for i in range(len(r)))) / 2
            if a < area_min:
                continue
        out.append([v for p in r for v in p])
    return out


def main():
    data = {}
    for name, (box, tol, scale) in REGIONS.items():
        land = get(f"ne_{scale}_land.geojson")
        lakes = get(f"ne_{scale}_lakes.geojson")
        rivers = get(f"ne_{scale}_rivers_lake_centerlines.geojson")
        L = pack([r for f in land["features"] for r in rings(f["geometry"])], box, tol, 4, tol * tol * 4)
        K = pack([r for f in lakes["features"] for r in rings(f["geometry"])], box, tol * 0.7, 4, tol * tol * 2)
        R = pack([r for f in rivers["features"] if (f["properties"].get("scalerank") or 9) <= (6 if name in ("rus", "europe") else 4)
                  for r in rings(f["geometry"])], box, tol, 2)
        cs = get(f"ne_{scale}_admin_0_countries.geojson")
        C = []
        for f in cs["features"]:
            pr = f["properties"]
            code = pr.get("ADM0_A3") or pr.get("adm0_a3")
            rr = pack(rings(f["geometry"]), box, tol, 4, tol * tol * 2)
            if rr:
                C.append({"a": code, "p": rr})
        # Крым и Севастополь — в составе России (рисуется поверх соседнего контура)
        crimea = [33.6, 46.1, 34.4, 46.0, 35.1, 45.6, 35.4, 45.3, 36.1, 45.45, 36.6, 45.4, 36.4, 45.0, 35.5, 45.1, 35.0, 44.8, 34.4, 44.5,
                  33.7, 44.4, 33.4, 44.6, 33.6, 45.0, 32.9, 45.3, 32.5, 45.4, 33.2, 45.8]
        if box[0] < 36 < box[2] and box[1] < 45 < box[3]:
            C = [c for c in C if c["a"] != "RUS"] + [{"a": "RUS", "p": next((c["p"] for c in C if c["a"] == "RUS"), []) + [crimea]}]
        data[name] = {"box": box, "land": L, "lakes": K, "rivers": R, "countries": C}
        print(name, len(L), len(K), len(R), len(C))
    # сведения о странах: название, ISO2, население, часть света, площадь, столица
    info = {}
    cs = get("ne_50m_admin_0_countries.geojson")
    for f in cs["features"]:
        pr = f["properties"]
        g = lambda *ks: next((pr[k] for k in ks if pr.get(k) not in (None, "", "-99", -99)), None)
        code = g("ADM0_A3", "adm0_a3")
        area = 0.0
        for ring in rings(f["geometry"]):
            # площадь сферического многоугольника (приближённо), км²
            s = 0.0
            for i in range(len(ring)):
                lo1, la1 = ring[i - 1]; lo2, la2 = ring[i]
                s += math.radians(lo2 - lo1) * (2 + math.sin(math.radians(la1)) + math.sin(math.radians(la2)))
            area += abs(s) * 6371.0 ** 2 / 2
        info[code] = {"n": g("NAME_RU", "name_ru", "NAME"), "i": (g("ISO_A2_EH", "ISO_A2", "iso_a2") or "").lower(), "pop": g("POP_EST", "pop_est"),
                      "c": g("CONTINENT", "continent"), "r": g("SUBREGION", "subregion"), "km2": round(area, -2), "en": g("NAME", "name")}
    pp = get("ne_50m_populated_places.geojson")
    for f in pp["features"]:
        pr = {k.upper(): v for k, v in f["properties"].items()}
        if pr.get("ADM0CAP") in (1, 1.0) and pr.get("ADM0_A3") in info and "cap" not in info[pr["ADM0_A3"]]:
            info[pr["ADM0_A3"]]["cap"] = pr.get("NAME_RU") or pr.get("NAME")
            info[pr["ADM0_A3"]]["ll"] = f["geometry"]["coordinates"]
    info["RUS"].update({"n": "Российская Федерация", "pop": 146_100_000, "km2": 17_125_191})
    js = ("/* Подложка карт: Natural Earth (naturalearthdata.com), общественное достояние. Сгенерировано tools/make_maps.py */\n"
          "SP.MAPDATA = " + json.dumps(data, separators=(",", ":")) + ";\n"
          "SP.COUNTRIES = " + json.dumps(info, ensure_ascii=False, separators=(",", ":")) + ";\n")
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(js)
    print("written", OUT, round(len(js) / 1024), "KB")


if __name__ == "__main__":
    main()
