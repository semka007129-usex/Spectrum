"""Границы и подписи стран для раздела «Глобус» → web/js/globe-data.js

    python tools/make_globe_data.py <папка с исходниками>

Исходники — Natural Earth (общественное достояние), github.com/nvkelso/natural-earth-vector/geojson:
  b10.geojson  ne_10m_admin_0_boundary_lines_land.geojson  — сухопутные границы
  c50.geojson  ne_50m_admin_0_countries.geojson            — контуры стран (для нажатия) и места подписей
Границы рисуются так, как их показывает российская школьная программа (поле FCLASS_RU: Крым — в составе России),
так же, как на остальных картах программы (tools/make_maps.py).
"""
import json, math, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "web", "js", "globe-data.js")
SKIP = {"Unrecognized", "Admin-1 boundary", "Map unit boundary", "Overlay limit", "Lease limit"}
# короткие русские названия для подписей на карте
NAMES = {"RUS": "Россия", "USA": "США", "GBR": "Великобритания", "ARE": "ОАЭ", "CAF": "ЦАР", "COD": "ДР Конго", "COG": "Республика Конго",
         "DOM": "Доминиканская Респ.", "BIH": "Босния и Герцеговина", "PRK": "КНДР", "KOR": "Республика Корея", "CZE": "Чехия",
         "MKD": "Северная Македония", "SSD": "Южный Судан", "TLS": "Восточный Тимор", "VAT": "Ватикан",
         "CHN": "Китай", "HTI": "Гаити", "ZAF": "ЮАР", "ATF": "Франц. Южные территории", "HMD": "о-ва Херд и Макдональд",
         "ATC": "о-ва Ашмор и Картье", "PNG": "Папуа — Нов. Гвинея", "LAO": "Лаос", "SYR": "Сирия", "IRN": "Иран", "VEN": "Венесуэла",
         "BOL": "Боливия", "TZA": "Танзания", "MDA": "Молдавия", "KGZ": "Киргизия", "TKM": "Туркмения", "BLR": "Белоруссия"}
CRIMEA = [33.6, 46.1, 34.4, 46.0, 35.1, 45.6, 35.4, 45.3, 36.1, 45.45, 36.6, 45.4, 36.4, 45.0, 35.5, 45.1, 35.0, 44.8, 34.4, 44.5,
          33.7, 44.4, 33.4, 44.6, 33.6, 45.0, 32.9, 45.3, 32.5, 45.4, 33.2, 45.8]


def dp(pts, tol):
    if len(pts) < 3:
        return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True
    st = [(0, len(pts) - 1)]
    while st:
        a, b = st.pop()
        (ax, ay), (bx, by) = pts[a], pts[b]
        dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy)
        best, bi = -1, -1
        for i in range(a + 1, b):
            px, py = pts[i]
            # замкнутый контур (первая точка = последней): считаем расстояние до точки, а не до «отрезка» нулевой длины
            d = abs(dy * px - dx * py + bx * ay - by * ax) / L if L > 1e-9 else math.hypot(px - ax, py - ay)
            if d > best:
                best, bi = d, i
        if best > tol:
            keep[bi] = True; st += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]


def flat(pts, nd=3):
    return [round(v, nd) for p in pts for v in p]


def main():
    src = sys.argv[1]
    b = json.load(open(os.path.join(src, "b10.geojson"), encoding="utf-8"))
    borders = []
    for f in b["features"]:
        pr = f["properties"]
        cls = pr.get("FCLASS_RU") or pr["FEATURECLA"]
        if cls in SKIP:
            continue
        g = f["geometry"]
        lines = [g["coordinates"]] if g["type"] == "LineString" else g["coordinates"]
        for ln in lines:
            s = dp(ln, 0.008)
            if len(s) >= 2:
                borders.append(flat(s))
    c = json.load(open(os.path.join(src, "c50.geojson"), encoding="utf-8"))
    countries = []
    for f in c["features"]:
        pr = f["properties"]
        a3 = pr["ADM0_A3"]
        g = f["geometry"]
        polys = [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]
        rings = [flat(dp(p[0], 0.02), 2) for p in polys if len(p[0]) > 3]
        if a3 == "RUS":
            rings.append(CRIMEA)
        name = NAMES.get(a3) or pr.get("NAME_RU") or pr["NAME"]
        countries.append({"a": a3, "n": name, "ll": [round(pr["LABEL_X"], 2), round(pr["LABEL_Y"], 2)],
                          "z": pr.get("MIN_LABEL") or 5, "r": pr.get("LABELRANK") or 5, "p": rings})
    countries.sort(key=lambda x: x["a"] != "RUS")   # Россия первой: Крым находится по её контуру
    with open(OUT, "w", encoding="utf-8") as fo:
        fo.write("/* Глобус: сухопутные границы и подписи стран. Natural Earth (naturalearthdata.com), общественное достояние.\n"
                 "   Сгенерировано tools/make_globe_data.py */\n")
        fo.write("SP.GLOBE_BORDERS = " + json.dumps(borders, separators=(",", ":")) + ";\n")
        fo.write("SP.GLOBE_COUNTRIES = " + json.dumps(countries, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print(len(borders), "линий,", len(countries), "стран,", os.path.getsize(OUT) // 1024, "КБ")


if __name__ == "__main__":
    main()
