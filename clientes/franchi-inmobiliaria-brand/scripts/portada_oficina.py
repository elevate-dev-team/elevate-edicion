# Portada FRI 14-11 Oficinas a estrenar: interior de la oficina (IMG_6960, 720p) + lockup de pauta FRI (pedido de Tomi 03-12: fondo de la propiedad, sin agente)
# (barrio en Black Italic → línea de la casa Medium + Black → precio en pastilla roja), como 08-11 ANUAR y 21-09 V2.
# Uso: ~/venvs/align/bin/python portada_oficina.py <frame.jpg> <salida.jpg> [final|guias|solotexto]
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
base, out, modo = sys.argv[1], sys.argv[2], (sys.argv[3] if len(sys.argv) > 3 else 'final')
import os; F = os.path.expanduser('~/.claude/skills/franchi-inmobiliaria-brand/assets/fonts/inter/')
W, H = 1080, 1920; X0, TOP, MAXW = 110, 545, 860
ZOOM = 1.10   # anclado arriba al centro: baja los ventanales para que el lockup quede sobre el techo
src = Image.open(base).convert('RGB').resize((W, H), Image.LANCZOS)
cw, ch = W / ZOOM, H / ZOOM
img = src.crop((int((W - cw) / 2), 0, int((W + cw) / 2), int(ch))).resize((W, H), Image.LANCZOS)
# fuente 720p (B-roll de WhatsApp): agrandada con LANCZOS + unsharp suave
img = img.filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2))
img = ImageEnhance.Contrast(ImageEnhance.Color(ImageEnhance.Brightness(img).enhance(1.04)).enhance(1.10)).enhance(1.06)
# degradé navy arriba (sobre el techo claro, detrás del texto) y suave abajo
grad = Image.new('L', (1, H))
for y in range(H):
    a = 0.80 * max(0, 1 - y / 1020) ** 1.15 + 0.40 * max(0, (y - 1520) / 400) ** 1.5
    grad.putpixel((0, y), int(255 * min(1, a)))
img = Image.composite(Image.new('RGB', (W, H), (14, 30, 52)), img, grad.resize((W, H)))
if modo == 'solotexto': img = Image.new('RGB', (W, H), 'black')
txt = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(txt)
def tracked(draw, xy, s, font, fill, tr):
    x, y = xy
    for c in s:
        draw.text((x, y), c, font=font, fill=fill); x += draw.textlength(c, font=font) + tr
    return x
def width(s, font, tr): return sum(d.textlength(c, font=font) + tr for c in s) - tr
# línea 1: barrio
s1 = 66; f1 = ImageFont.truetype(F + 'Inter-BlackItalic.ttf', s1)
l1 = 'Carrodilla · Sobre San Martín'
while width(l1, f1, -0.05 * s1) > MAXW: s1 -= 1; f1 = ImageFont.truetype(F + 'Inter-BlackItalic.ttf', s1)
y1 = TOP - f1.getbbox('C')[1]
tracked(d, (X0, y1), l1, f1, 'white', -0.05 * s1)
base1 = y1 + f1.getbbox('C')[3]
# línea 2: "Dúplex con" Medium + "HORMIGÓN VISTO" Black, mismo cuerpo, ajustada al ancho
a2, b2 = 'Oficinas a ', 'ESTRENAR'; s2 = 104
while True:
    fm = ImageFont.truetype(F + 'Inter-Medium.ttf', s2); fb = ImageFont.truetype(F + 'Inter-Black.ttf', s2)
    if width(a2, fm, -0.05 * s2) + width(b2, fb, -0.05 * s2) <= MAXW: break
    s2 -= 1
y2 = base1 + 22 - fb.getbbox('E')[1]
x = tracked(d, (X0, y2), a2, fm, 'white', -0.05 * s2)
tracked(d, (x, y2), b2, fb, 'white', -0.05 * s2)
base2 = y2 + fb.getbbox('E')[3]
# pastilla: arranca bajo la línea de base (la cola de la "p" de Dúplex cae sobre el rojo, como en las aprobadas)
pr = 'USD 110.000'; s3 = 116; f3 = ImageFont.truetype(F + 'Inter-Black.ttf', s3); tr3 = -0.06 * s3; w3 = width(pr, f3, tr3)
c0, c1 = f3.getbbox('U')[1], f3.getbbox('U')[3]
px0, py0 = X0, base2 + 18; pw, ph = w3 + 56, (c1 - c0) + 44
pill = Image.new('RGBA', (int(pw), int(ph)))
for xx in range(int(pw)):
    t = xx / pw; r = int(232 + (194 - 232) * t); g = int(67 + (17 - 67) * t); b = int(106 + (55 - 106) * t)
    ImageDraw.Draw(pill).line([(xx, 0), (xx, ph)], fill=(r, g, b, 240))
m = Image.new('L', pill.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, pw - 1, ph - 1], 30, fill=255)
pill.putalpha(Image.composite(pill.getchannel('A'), m, m))
sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sh.paste((0, 0, 0, 110), (int(px0), int(py0) + 10), m)
sh = sh.filter(ImageFilter.GaussianBlur(18))
tl = Image.new('L', (W, H), 0); tracked(ImageDraw.Draw(tl), (X0 + 26, py0 + 22 - c0), pr, f3, 255, tr3)
gb = Image.new('RGB', (1, H))
for y in range(H):
    t = min(1, max(0, (y - py0) / ph)); gb.putpixel((0, y), (int(255 + (210 - 255) * t), int(246 + (195 - 246) * t), int(238 + (183 - 238) * t)))
precio = Image.new('RGBA', (W, H), (0, 0, 0, 0)); precio.paste(gb.resize((W, H)), (0, 0), tl)
sd = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sd.paste((0, 0, 0, 150), (0, 4), txt.getchannel('A')); sd = sd.filter(ImageFilter.GaussianBlur(10))
o = img.convert('RGBA')
for layer in (sh, sd, txt): o = Image.alpha_composite(o, layer)
L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); L.paste(pill, (int(px0), int(py0)), pill); o = Image.alpha_composite(o, L)
o = Image.alpha_composite(o, precio)
if modo == 'guias':
    g = ImageDraw.Draw(o); g.rectangle([0, 420, 1079, 1500], outline=(0, 255, 0), width=4); g.rectangle([100, 520, 980, 1400], outline=(255, 220, 0), width=3)
o.convert('RGB').save(out, quality=95)
print('l1', s1, 'px · l2', s2, 'px · pastilla', int(px0), int(py0), int(pw), int(ph), '· fin', int(py0 + ph))
