# REB 06-01 portada aprobada = opción C (render de la fachada de Charrúa a sangre). A (fachada arriba/cocina abajo) y B (partida) descartadas.
# Portada REB 06-01 "Lo que trae un apartamento de Site Charrúa" — sin persona, sobre el tema (sistema de las portadas de Tomi 05-12/26-12):
# dos imágenes del tema (fachada de Charrúa del brochure + cocina), degradé mostaza desde arriba a la izquierda,
# "Lo que trae un / apartamento de" Bold Italic blanco + "SITE CHARRÚA" Black Italic verde salvia con contorno blanco grueso.
# Uso: python portada.py <A|B> [guias|solotexto|final] [salida.jpg]
#   A: fachada arriba y cocina abajo (fundidas)   B: pantalla partida fachada | cocina con divisor crema
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
F = os.path.expanduser('~/remotion-local/public/fonts/')
W, H = 1080, 1920
WHITE = (255, 255, 255); VERDE = (93, 135, 118); OSC = (30, 45, 40); CREMA = (242, 235, 199)
MOST = np.array([205, 188, 49], np.float32)
OPC = sys.argv[1]; MODE = sys.argv[2] if len(sys.argv) > 2 else ''; OUT = sys.argv[3] if len(sys.argv) > 3 else f'portada_{OPC}.jpg'
TT = int(os.environ.get('TT', 560))
A = lambda im: np.asarray(im, np.float32)
yy, xx = np.mgrid[0:H, 0:W]
REN = Image.open('../dl/img01.png').convert('RGB').crop((1935, 0, 3840, 2160))  # render de la fachada (sin el panel del brochure)
COC = Image.open('cocina.jpg').convert('RGB')
def cover(im, w, h, fx=0.5, fy=0.5, z=1.0):
    s = max(w / im.width, h / im.height) * z
    im = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    x0 = int((im.width - w) * fx); y0 = int((im.height - h) * fy)
    return im.crop((x0, y0, x0 + w, y0 + h))
if OPC == 'A':
    top = cover(REN, W, 1150, 0.62, 0.0, 1.0)
    bot = cover(COC, W, 770, 0.5, 0.72, 1.0)
    img = np.zeros((H, W, 3), np.float32); img[:1150] = A(top); img[1150:] = A(bot)
elif OPC == 'C':
    img = A(cover(REN, W, H, 0.37, 0.0, 1.0))
else:
    L = cover(REN, 540, H, 0.40, 0.0, 1.0)
    R = cover(COC, 540, H, 0.40, 0.5, 1.0)
    img = np.zeros((H, W, 3), np.float32); img[:, :540] = A(L); img[:, 540:] = A(R)
img = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
img = ImageEnhance.Contrast(ImageEnhance.Brightness(img).enhance(1.03)).enhance(1.05)
img = A(img)
# degradé mostaza desde la esquina superior izquierda + oscuro abajo
dg = np.clip(1 - np.sqrt((xx / 1300) ** 2 + (yy / 1250) ** 2), 0, 1) ** 1.1 * 0.82
img = img * (1 - dg[..., None]) + MOST * dg[..., None]
bo = np.clip((yy - 1480) / 440, 0, 1) ** 1.3 * 0.7
img = img * (1 - bo[..., None]) + np.array(OSC, np.float32) * bo[..., None]
img = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).convert('RGBA')
d = ImageDraw.Draw(img)
if OPC == 'B': d.rectangle((537, 0, 542, H), fill=CREMA + (255,))
elif OPC == "A": d.rectangle((0, 1147, W, 1152), fill=CREMA + (255,))

def render(txt, fn, sz, col, stroke=0, track=-0.03):
    f = ImageFont.truetype(F + fn, sz); tr = track * sz
    tw = sum(f.getlength(c) for c in txt) + tr * (len(txt) - 1); asc = f.getmetrics()[0]
    im = Image.new('RGBA', (int(tw) + 120, int(sz * 1.9)), (0, 0, 0, 0)); dd = ImageDraw.Draw(im); x = 60
    for c in txt:
        dd.text((x, 60 + asc), c, font=f, fill=col, anchor='ls', stroke_width=stroke, stroke_fill=WHITE); x += f.getlength(c) + tr
    bb = im.getbbox(); base_y = 60 + asc
    top_glyph = min(f.getbbox(c, anchor='ls')[1] for c in txt if c.strip())
    return im.crop(bb), base_y - bb[1], base_y + top_glyph - bb[1]
l1 = render('Lo que trae un', 'Montserrat-BoldItalic.ttf', 82, WHITE)
l2 = render('apartamento de', 'Montserrat-BoldItalic.ttf', 82, WHITE)
l3 = render('SITE CHARRÚA', 'Montserrat-BlackItalic.ttf', 108, VERDE, stroke=12, track=-0.045)
print('anchos', l1[0].width, l2[0].width, l3[0].width)
b1 = 0
b2 = b1 + 18 + (l2[1] - l2[2])
b3 = b2 + 14 + (l3[1] - l3[2])   # la Ú del golpe apoya ~14 px bajo la base de "apartamento de" (colas p)
pos = [b1 - l1[1], b2 - l2[1], b3 - l3[1]]
shift = TT - min(pos)
block = Image.new('RGBA', (W, H), (0, 0, 0, 0))
for s, p in zip((l1, l2, l3), pos):
    block.alpha_composite(s[0], (int(540 - s[0].width / 2), int(p + shift)))
a = block.split()[3].point(lambda v: int(v * 0.75)); sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sh.putalpha(a)
sh = sh.filter(ImageFilter.GaussianBlur(12)); txt = Image.new('RGBA', (W, H), (0, 0, 0, 0))
txt.alpha_composite(sh, (0, 6)); txt.alpha_composite(block)
print('bloque', block.getbbox())
if MODE == 'solotexto':
    out = Image.new('RGBA', (W, H), (0, 0, 0, 255)); out.alpha_composite(txt); out.convert('RGB').save(f'solo_texto_{OPC}.png'); sys.exit()
bb = block.getbbox(); cy = (bb[1] + bb[3]) / 2
halo = np.exp(-(((xx - 540) / 600) ** 2 + ((yy - cy) / 240) ** 4)) * 0.32
ha = np.zeros((H, W, 4), np.float32); ha[..., :3] = OSC; ha[..., 3] = halo * 255
img.alpha_composite(Image.fromarray(ha.astype(np.uint8)))
img.alpha_composite(txt)
if MODE == 'guias':
    d = ImageDraw.Draw(img); d.rectangle((0, 420, 1079, 1500), outline=(0, 255, 0, 255), width=4); d.rectangle((100, 520, 980, 1400), outline=(255, 220, 0, 255), width=3)
    img.convert('RGB').save(f'guias_{OPC}.jpg', quality=92); sys.exit()
img.convert('RGB').save(OUT, quality=95)
