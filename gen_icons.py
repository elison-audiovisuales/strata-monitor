"""Genera iconos PWA del Strata Monitor: glyph neuronal sobre fondo oscuro con brillos."""
from PIL import Image, ImageDraw, ImageFilter
import os

HERE = os.path.dirname(os.path.abspath(__file__))
S = 512

def glow(base, color, cx, cy, r, alpha):
    layer = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color + (alpha,))
    return Image.alpha_composite(base, layer.filter(ImageFilter.GaussianBlur(90)))

img = Image.new("RGBA", (S, S), (7, 10, 20, 255))
img = glow(img, (139, 124, 255), 110, 90, 190, 110)   # violeta arriba-izq
img = glow(img, (56, 225, 255), 420, 430, 200, 100)   # cian abajo-der

d = ImageDraw.Draw(img)
# glyph neuronal: capas [3,5,5,3]
layers = [3, 5, 5, 3]
xs = [128, 238, 348, 458]
pts = []
for li, n in enumerate(layers):
    col = []
    y0, y1 = 256 - (n - 1) * 44, 256 + (n - 1) * 44
    for i in range(n):
        y = y0 if n == 1 else y0 + i * (y1 - y0) / (n - 1)
        col.append((xs[li], y))
    pts.append(col)
# conexiones
for a, b in zip(pts, pts[1:]):
    for p in a:
        for q in b:
            d.line([p, q], fill=(160, 180, 255, 46), width=3)
# nodos
for li, col in enumerate(pts):
    for (x, y) in col:
        r = 15
        d.ellipse([x - r, y - r, x + r, y + r], fill=(235, 242, 255, 235))
# pulso cian en un nodo central
x, y = pts[2][2]
d.ellipse([x - 22, y - 22, x + 22, y + 22], fill=(56, 225, 255, 90))
d.ellipse([x - 15, y - 15, x + 15, y + 15], fill=(120, 240, 255, 255))

img = img.convert("RGB")
img.save(os.path.join(HERE, "icon-512.png"))
img.resize((192, 192), Image.LANCZOS).save(os.path.join(HERE, "icon-192.png"))
img.resize((180, 180), Image.LANCZOS).save(os.path.join(HERE, "apple-touch-icon.png"))
print("iconos ok:", os.path.getsize(os.path.join(HERE, "icon-512.png")), "bytes")