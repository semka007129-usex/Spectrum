# Генерирует иконку Spectrum (планета Земля) -> assets/spectrum.ico и web/img/logo.png
# Запуск: python tools/make_icon.py
from PIL import Image, ImageDraw, ImageFilter
import math, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = 1024  # рисуем крупно, потом уменьшаем


def globe():
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    cx = cy = S // 2
    r = int(S * 0.44)

    # океан: радиальный градиент
    ocean = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    od = ImageDraw.Draw(ocean)
    for i in range(r, 0, -2):
        t = i / r
        col = (int(30 + 40 * (1 - t)), int(110 + 90 * (1 - t)), int(200 + 45 * (1 - t)), 255)
        od.ellipse((cx - i - int(r * 0.18 * (1 - t)), cy - i - int(r * 0.18 * (1 - t)),
                    cx + i - int(r * 0.18 * (1 - t)), cy + i - int(r * 0.18 * (1 - t))), fill=col)
    mask = Image.new("L", (S, S), 0)
    ImageDraw.Draw(mask).ellipse((cx - r, cy - r, cx + r, cy + r), fill=255)

    # материки (стилизованные: Европа/Африка/Азия)
    land = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ld = ImageDraw.Draw(land)
    green = (88, 186, 110, 255)

    def poly(points):
        ld.polygon([(cx + x * r, cy + y * r) for x, y in points], fill=green)

    # Африка
    poly([(-0.18, -0.12), (0.12, -0.16), (0.30, -0.02), (0.26, 0.12), (0.14, 0.24),
          (0.10, 0.48), (0.00, 0.66), (-0.10, 0.52), (-0.14, 0.30), (-0.30, 0.16), (-0.34, 0.00)])
    # Европа
    poly([(-0.28, -0.24), (-0.10, -0.40), (0.10, -0.50), (0.30, -0.46), (0.36, -0.30),
          (0.18, -0.22), (0.02, -0.24), (-0.10, -0.18)])
    # Азия
    poly([(0.30, -0.46), (0.60, -0.62), (0.90, -0.40), (0.98, -0.10), (0.80, 0.08),
          (0.62, 0.10), (0.50, 0.26), (0.40, 0.06), (0.30, -0.04), (0.36, -0.30)])
    # Америка (край)
    poly([(-0.98, -0.30), (-0.72, -0.54), (-0.56, -0.40), (-0.62, -0.14), (-0.74, 0.02),
          (-0.66, 0.20), (-0.72, 0.50), (-0.90, 0.40), (-0.99, 0.10)])
    # Австралия
    poly([(0.56, 0.42), (0.78, 0.36), (0.86, 0.52), (0.70, 0.62), (0.54, 0.56)])
    land = land.filter(ImageFilter.GaussianBlur(2))

    globe_l = Image.alpha_composite(ocean, land)

    # меридианы / параллели
    grid = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    w = max(4, S // 160)
    for k in (-0.66, -0.33, 0, 0.33, 0.66):
        y = cy + k * r
        half = math.sqrt(max(0, r * r - (k * r) ** 2))
        gd.ellipse((cx - half, y - half * 0.12, cx + half, y + half * 0.12), outline=(255, 255, 255, 70), width=w)
    for k in (0.35, 0.7):
        gd.ellipse((cx - r * k, cy - r, cx + r * k, cy + r), outline=(255, 255, 255, 70), width=w)
    gd.line((cx, cy - r, cx, cy + r), fill=(255, 255, 255, 70), width=w)
    globe_l = Image.alpha_composite(globe_l, grid)

    # блик
    hl = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(hl).ellipse((cx - r * 0.75, cy - r * 0.85, cx + r * 0.05, cy - r * 0.15), fill=(255, 255, 255, 60))
    hl = hl.filter(ImageFilter.GaussianBlur(40))
    globe_l = Image.alpha_composite(globe_l, hl)

    out = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    out.paste(globe_l, (0, 0), mask)

    # орбита-кольцо «спектра»
    ring = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    rd = ImageDraw.Draw(ring)
    colors = [(239, 83, 80), (255, 167, 38), (255, 213, 79), (102, 187, 106), (66, 165, 245), (126, 87, 194)]
    box = (cx - r * 1.12, cy - r * 0.34, cx + r * 1.12, cy + r * 0.34)
    for i, c in enumerate(colors):
        rd.arc(box, 180 + i * 30 - 175, 180 + (i + 1) * 30 - 175 + 2, fill=c + (255,), width=S // 40)
    # передняя половина кольца поверх, задняя — под планетой
    back = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    bd = ImageDraw.Draw(back)
    for i, c in enumerate(colors):
        bd.arc(box, i * 30 + 5, (i + 1) * 30 + 7, fill=c + (150,), width=S // 50)
    final = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    final = Image.alpha_composite(final, ring.transpose(Image.FLIP_TOP_BOTTOM) if False else Image.new("RGBA", (S, S)))
    final = Image.alpha_composite(final, out)
    final = Image.alpha_composite(final, ring)
    return final


img = globe()
os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
os.makedirs(os.path.join(ROOT, "web", "img"), exist_ok=True)
img.resize((512, 512), Image.LANCZOS).save(os.path.join(ROOT, "web", "img", "logo.png"))
img.save(os.path.join(ROOT, "assets", "spectrum.ico"),
         sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
print("ok")
