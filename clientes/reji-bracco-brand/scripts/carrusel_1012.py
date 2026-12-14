# Carrusel REB 10-12 "Dos zonas" (aprobado 2026-12-10). 4:5, Montserrat, verde con grano + amarillo.
import os, random, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

# uso: python3 carrusel_1012.py <carpeta_salida> <carpeta_imagenes>
S = sys.argv[2] if len(sys.argv) > 2 else "."
FD = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../francisco-moya-brand/assets/fonts")  # Montserrat del repo
OUT = sys.argv[1] if len(sys.argv) > 1 else S + "/out"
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

# ---------- 1 ----------
im = grain_bg(); d = ImageDraw.Draw(im, "RGBA")
fb = F("ExtraBold", 84)
y = MX + 30
for runs in ([("Dos zonas", fb, YEL)], [("donde estamos", fb, WHITE)], [("construyendo hoy.", fb, WHITE)]):
    y = rich(d, MX, y, runs, W, 92)
y = rich(d, MX, y + 26, [("¿Cuál te queda mejor?", F("Medium", 54), WHITE)], W - 2 * MX, 64)
cw, ch, gap = 441, 640, 30
cy = 590
for i, (p, ay) in enumerate([(S + "/narvaja_fachada.jpeg", 0.35), (S + "/propios_fachada.jpeg", 0.30)]):
    card = cover(p, cw, ch, ay=ay)
    x = MX + i * (cw + gap)
    sh = Image.new("RGBA", (cw + 60, ch + 60), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle([30, 36, cw + 30, ch + 36], 26, fill=(0, 0, 0, 110))
    im.paste(sh.filter(ImageFilter.GaussianBlur(14)), (x - 30, cy - 30), sh.filter(ImageFilter.GaussianBlur(14)))
    im.paste(card, (x, cy), rounded(card, 26))
d = ImageDraw.Draw(im, "RGBA")
pager(d, 1, arrow=True)
im.save(f"{OUT}/1.png")

# ---------- 2 y 3 ----------
def zona(n, foto, ay, ax, titulo, cuerpo):
    im = grain_bg()
    ph = cover(foto, W, 860, ay=ay, ax=ax)
    fade(im, ph, 0, 860, 610, 860)
    d = ImageDraw.Draw(im, "RGBA")
    ft = F("Black", 104)
    # mismo cuerpo para las dos zonas: lo fija PARQUE BATLLE
    while F("Black", ft.size).getlength("PARQUE BATLLE") > W - 2 * MX: ft = F("Black", ft.size - 2)
    d.text((MX, 880), titulo, font=ft, fill=YEL)
    rich(d, MX, 880 + ft.size + 44, cuerpo, W - 2 * MX, 66)
    pager(d, n)
    im.save(f"{OUT}/{n}.png")

fm, fbo = F("Medium", 50), F("Bold", 50)
zona(2, S + "/narvaja_int2.jpg", 0.5, 0.5, "CORDÓN",
     [("Cerca de", fm, WHITE), ("Parque Rodó, 18 de Julio", fbo, WHITE), ("y las", fm, WHITE), ("facultades.", fbo, WHITE)])
zona(3, S + "/propios_int4.jpeg", 0.55, 0.5, "PARQUE BATLLE",
     [("Sobre", fm, WHITE), ("8 de Octubre,", fbo, WHITE), ("a minutos de", fm, WHITE), ("Tres Cruces,", fbo, WHITE),
      ("el", fm, WHITE), ("Hospital Militar", fbo, WHITE), ("y las", fm, WHITE), ("facultades.", fbo, WHITE)])

# ---------- 4 ----------
im = grain_bg()
ph = cover(S + "/propios_terraza.jpeg", W, 900, ay=0.45, ax=0.42)
fade(im, ph, 0, 900, 640, 900)
d = ImageDraw.Draw(im, "RGBA")
fb = F("ExtraBold", 80)
rich(d, MX, 925, [("Contanos en comentarios", fb, YEL), ("cuál elegirías y por qué.", fb, WHITE)], W - 2 * MX, 90)
pager(d, 4)
im.save(f"{OUT}/4.png")
print("ok", OUT)
