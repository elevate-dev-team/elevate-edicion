# Carrusel REB 10-12 "De alquilar a propio" (aprobado 2026-12-10). Mismo sistema que carrusel_1012.py.
import os, random, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

# uso: python3 carrusel_1012b.py <carpeta_salida> <carpeta_imagenes>
S = sys.argv[2] if len(sys.argv) > 2 else "."
S2 = S
FD = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../francisco-moya-brand/assets/fonts")  # Montserrat del repo
OUT = sys.argv[1] if len(sys.argv) > 1 else "out"
os.makedirs(OUT, exist_ok=True)
W, H = 1080, 1350
BG = (43, 74, 61)
YEL = (226, 201, 58)
WHITE = (255, 255, 255)
MX = 84  # margen lateral, como en los anteriores

def F(w, s): return ImageFont.truetype(f"{FD}/Montserrat-{w}.ttf", s)

random.seed(7)
def grain_bg():
    im = Image.new("RGB", (W, H), BG)
    n = Image.effect_noise((W, H), 18).convert("L")
    tint = Image.merge("RGB", [n, n, n])
    im = Image.blend(im, Image.composite(Image.new("RGB", (W, H), (60, 95, 80)), Image.new("RGB", (W, H), (30, 55, 45)), n), 0.18)
    return im

def cover(path, w, h, ay=0.5, ax=0.5):
    im = Image.open(path).convert("RGB")
    sc = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * sc), round(im.height * sc)), Image.LANCZOS)
    x = round((im.width - w) * ax); y = round((im.height - h) * ay)
    im = im.crop((x, y, x + w, y + h))
    if sc > 1.05: im = im.filter(ImageFilter.UnsharpMask(1.6, 60, 2))
    return im

def fade(base, photo, y0, h, fade_from, fade_to, direction="down"):
    """pega la foto y la funde con el verde"""
    base.paste(photo, (0, y0))
    g = Image.new("L", (W, h), 0); d = ImageDraw.Draw(g)
    for y in range(h):
        yy = y0 + y
        if direction == "down":
            a = 0 if yy < fade_from else min(1, (yy - fade_from) / (fade_to - fade_from))
        else:
            a = 0 if yy > fade_from else min(1, (fade_from - yy) / (fade_from - fade_to))
        d.line([(0, y), (W, y)], fill=int(255 * (a ** 1.4)))
    bg = grain_bg().crop((0, y0, W, y0 + h))
    base.paste(bg, (0, y0), g)

def rich(draw, x, y, runs, maxw, lh, shadow=False):
    """runs: lista de (texto, fuente, color). Ajusta por palabras. Devuelve y final."""
    words = []
    for t, f, c in runs:
        for i, wd in enumerate(t.split(" ")):
            if wd == "": continue
            words.append((wd, f, c))
    lines, cur, cw = [], [], 0
    for wd, f, c in words:
        sp = f.getlength(" ")
        ww = f.getlength(wd)
        if cur and cw + sp + ww > maxw:
            lines.append(cur); cur, cw = [], 0
        cw = cw + (sp if cur else 0) + ww
        cur.append((wd, f, c))
    if cur: lines.append(cur)
    for ln in lines:
        xx = x
        for i, (wd, f, c) in enumerate(ln):
            if i: xx += f.getlength(" ")
            if shadow:
                sh = Image.new("RGBA", draw.im.size if False else (1, 1))
                draw.text((xx + 2, y + 3), wd, font=f, fill=(0, 0, 0, 90))
            draw.text((xx, y), wd, font=f, fill=c)
            xx += f.getlength(wd)
        y += lh
    return y

def pager(d, n, arrow=False, color=WHITE):
    f = F("SemiBold", 28)
    t = f"0{n}/04"
    tw = f.getlength(t)
    x = W - MX - tw - (70 if arrow else 0)
    d.text((x, H - 96), t, font=f, fill=color)
    if arrow:
        ax = W - MX - 52; ay = H - 96 + 17
        d.line([(ax, ay), (ax + 52, ay)], fill=YEL, width=4)
        d.line([(ax + 38, ay - 13), (ax + 52, ay)], fill=YEL, width=4)
        d.line([(ax + 38, ay + 13), (ax + 52, ay)], fill=YEL, width=4)

def rounded(im, r):
    m = Image.new("L", im.size, 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, im.width - 1, im.height - 1], r, fill=255)
    return m


def band(n, foto, h, ay=0.5, ax=0.5, arrow=False):
    im = grain_bg()
    fade(im, cover(foto, W, h, ay=ay, ax=ax), 0, h, h - 250, h)
    return im

# ---------- 1 ----------
im = band(1, S + "/narvaja_int3.jpg", 860)
d = ImageDraw.Draw(im, "RGBA")
fb = F("ExtraBold", 76)
y = rich(d, MX, 850, [("De alquilar a", fb, WHITE), ("pagar su propio apartamento,", fb, YEL)], W - 2 * MX, 86)
rich(d, MX, y + 18, [("y hoy te contamos cómo.", F("Medium", 52), WHITE)], W - 2 * MX, 62)
pager(d, 1, arrow=True)
im.save(f"{OUT}/1.png")

# ---------- 2 ----------
im = band(2, S2 + "/pexels_5505119.jpg", 640, ay=0.45)
d = ImageDraw.Draw(im, "RGBA")
d.text((MX, 600), "Lucía · caso típico", font=F("SemiBold", 34), fill=YEL)
y = rich(d, MX, 656, [("Ese fue el cambio de Lucía.", F("ExtraBold", 66), WHITE)], W - 2 * MX, 76)
y += 34
lab = F("Black", 34); col = MX + 170; fm, fbo = F("Medium", 48), F("Bold", 48)
d.text((MX, y + 8), "ANTES", font=lab, fill=(255, 255, 255, 150))
y2 = rich(d, col, y, [("alquilaba en", fm, WHITE), ("Cordón.", fbo, WHITE)], W - MX - col, 60)
d.line([(MX, y2 + 22), (W - MX, y2 + 22)], fill=(242, 235, 199, 90), width=2)
y = y2 + 50
d.text((MX, y + 8), "HOY", font=lab, fill=YEL)
rich(d, col, y, [("paga", fm, WHITE), ("en cuotas", fbo, YEL), ("un monoambiente que se está construyendo.", fm, WHITE)], W - MX - col, 60)
pager(d, 2)
im.save(f"{OUT}/2.png")

# ---------- 3 ----------
im = grain_bg(); d = ImageDraw.Draw(im, "RGBA")
d.text((MX, 260), "LA CLAVE", font=F("Black", 112), fill=YEL)
d.line([(MX, 415), (MX + 120, 415)], fill=YEL, width=8)
fn = F("ExtraBold", 90); fm, fbo = F("Medium", 54), F("Bold", 54); col = MX + 150
items = [
    [("Compró en pozo", fbo, WHITE), ("y va pagando", fm, WHITE), ("en cuotas", fbo, YEL), ("mientras dura la obra.", fm, WHITE)],
    [("El saldo lo paga", fm, WHITE), ("contra entrega,", fbo, YEL), ("con crédito bancario o con financiación directa.", fm, WHITE)],
]
y = 540
for i, runs in enumerate(items):
    d.text((MX, y - 8), f"0{i+1}", font=fn, fill=YEL)
    y = rich(d, col, y, runs, W - MX - col, 70) + 90
pager(d, 3)
im.save(f"{OUT}/3.png")

# ---------- 4 ----------
im = band(4, S + "/propios_int5.jpeg", 860, ay=0.55)
d = ImageDraw.Draw(im, "RGBA")
fb = F("ExtraBold", 68)
y = rich(d, MX, 870, [("¿Querés saber cómo", fb, WHITE)], W, 80)
y = rich(d, MX, y, [("quedaría tu plan de pago?", fb, WHITE)], W, 80)
rich(d, MX, y + 22, [("Escribinos.", F("ExtraBold", 84), YEL)], W - 2 * MX, 90)
pager(d, 4)
im.save(f"{OUT}/4.png")
print("ok")
