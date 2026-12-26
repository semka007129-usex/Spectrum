"""Реалистичная карта мира для раздела «Глобус» (web/img/globe/tiles/{z}/{x}/{y}.jpg).

    python tools/make_globe.py <папка с исходниками> [test]

Исходники (все — общественное достояние):
  bm_ocean.jpg            NASA Blue Marble «Whole world - land and oceans 12000» (Wikimedia Commons, 24000×12000)
  sr/SR_HR.tif            Natural Earth: отмывка рельефа суши (21600×10800)
  ob/OB_LR.tif            Natural Earth: рельеф дна океана (16200×8100)
Скачать: commons.wikimedia.org/wiki/File:Whole_world_-_land_and_oceans_12000.jpg,
         naciscdn.org/naturalearth/10m/raster/SR_HR.zip и OB_LR.zip.

Суша = цвета Blue Marble × светотень рельефа (горы выглядят объёмными), океан — оттенки синего по глубине и рельефу дна.
Проекция — Web Mercator (как у онлайн-карт), плитки 512×512, уровни 0–6 (на 6-м уровне мир — 32768 px).
С параметром test вместо плиток сохраняет несколько фрагментов в build/globe_test для проверки цвета.
"""
import math, os, sys
import numpy as np
from PIL import Image, ImageFilter

Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "web", "img", "globe", "tiles")
TILE = 512
ZMAX = 6
Q = 80


def load(src):
    bm = Image.open(os.path.join(src, "bm_ocean.jpg")).convert("RGB")
    sr = Image.open(os.path.join(src, "sr", "SR_HR.tif")).convert("L")
    ob = Image.open(os.path.join(src, "ob", "OB_LR.tif")).convert("RGB")
    return bm, sr, ob


def rows(img, lat, width):
    """Строки растра (равнопромежуточная проекция) для широт lat, растянутые до ширины width → float32 (n, width, C)."""
    W, H = img.size
    fy = np.clip((90.0 - lat) / 180.0 * H - 0.5, 0, H - 1)
    r0, r1 = int(np.floor(fy.min())), min(H - 1, int(np.ceil(fy.max())) + 1)
    strip = img.crop((0, r0, W, r1 + 1)).resize((width, r1 - r0 + 1), Image.LANCZOS if W > width else Image.BICUBIC)
    a = np.asarray(strip, dtype=np.float32)
    if a.ndim == 2:
        a = a[:, :, None]
    y = fy - r0
    i0 = np.floor(y).astype(int); i1 = np.minimum(i0 + 1, a.shape[0] - 1); t = (y - i0)[:, None, None]
    return a[i0] * (1 - t) + a[i1] * t


def compose(bm, sr, ob, lat, width):
    land = rows(bm, lat, width)
    shade = rows(sr, lat, width)[:, :, 0] / 206.0          # 206 — равнина без тени
    oc = rows(ob, lat, width)
    r, g, b = land[:, :, 0], land[:, :, 1], land[:, :, 2]
    # вода в Blue Marble — ровный тёмно-синий (11, 10, 50); мелководья (Багамы) остаются как на снимке
    water = (r < 34) & (g < 34) & (b > r + 14) & (b < 90)
    wm = np.asarray(Image.fromarray((water * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)), dtype=np.float32)[:, :, None] / 255.0
    # суша: тени рельефа затемняют, освещённые склоны чуть высветляют
    s = shade[:, :, None]
    lit = np.where(s < 1, land * (0.18 + 0.82 * s ** 1.15), land + (255 - land) * np.clip(s - 1, 0, 1) * 0.55)
    # лёгкое повышение насыщенности и контраста суши
    grey = lit.mean(axis=2, keepdims=True)
    lit = grey + (lit - grey) * 1.12
    # океан: голубой канал рельефа дна (≈180…222) → от глубокого синего к шельфу
    t = np.clip((oc[:, :, 2:3] - 178.0) / 46.0, 0, 1)
    deep = np.array([6, 26, 66], np.float32); shelf = np.array([34, 104, 150], np.float32)
    sea = deep + (shelf - deep) * t ** 1.35
    out = lit * (1 - wm) + sea * wm
    return np.clip(out, 0, 255).astype(np.uint8)


def merc_lat(y, world):
    return np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (y + 0.5) / world))))


def save(img, z, x, y):
    d = os.path.join(OUT, str(z), str(x))
    os.makedirs(d, exist_ok=True)
    img.save(os.path.join(d, f"{y}.jpg"), "JPEG", quality=Q, optimize=True, progressive=True)


def main():
    src = sys.argv[1]
    bm, sr, ob = load(src)
    if len(sys.argv) > 2 and sys.argv[2] == "test":
        out = os.path.join(ROOT, "build", "globe_test"); os.makedirs(out, exist_ok=True)
        for name, (lon0, lat0, lon1, lat1) in {"himalaya": (80, 25, 95, 35), "norway": (4, 58, 14, 64), "carib": (-85, 15, -65, 27),
                                               "caucasus": (36, 40, 50, 46), "world": (-180, -80, 180, 84)}.items():
            w = 2400 if name == "world" else 1400
            full = int(w * 360 / (lon1 - lon0))
            world = full
            y0 = (1 - math.log(math.tan(math.pi / 4 + math.radians(lat1) / 2)) / math.pi) / 2 * world
            y1 = (1 - math.log(math.tan(math.pi / 4 + math.radians(lat0) / 2)) / math.pi) / 2 * world
            lat = merc_lat(np.arange(int(y0), int(y1)), world)
            a = compose(bm, sr, ob, lat, full)
            x0 = int((lon0 + 180) / 360 * full)
            Image.fromarray(a[:, x0:x0 + w]).save(os.path.join(out, name + ".jpg"), quality=85)
            print(name)
        return
    world = TILE << ZMAX
    n = world // TILE
    half = None   # уровень ZMAX-1 собирается целиком, остальные — из него
    hw = world // 2
    half = np.zeros((hw, hw, 3), np.uint8)
    for ty in range(n):
        lat = merc_lat(np.arange(ty * TILE, (ty + 1) * TILE), world)
        band = compose(bm, sr, ob, lat, world)
        for tx in range(n):
            save(Image.fromarray(band[:, tx * TILE:(tx + 1) * TILE]), ZMAX, tx, ty)
        small = Image.fromarray(band).resize((hw, TILE // 2), Image.LANCZOS)
        half[ty * TILE // 2:(ty + 1) * TILE // 2] = np.asarray(small)
        print(f"z{ZMAX}: полоса {ty + 1}/{n}", flush=True)
    img = Image.fromarray(half)
    for z in range(ZMAX - 1, -1, -1):
        k = (TILE << z) // TILE
        if img.size[0] != TILE << z:
            img = img.resize((TILE << z, TILE << z), Image.LANCZOS)
        for ty in range(k):
            for tx in range(k):
                save(img.crop((tx * TILE, ty * TILE, (tx + 1) * TILE, (ty + 1) * TILE)), z, tx, ty)
        print(f"z{z}: {k * k} плиток", flush=True)


if __name__ == "__main__":
    main()
