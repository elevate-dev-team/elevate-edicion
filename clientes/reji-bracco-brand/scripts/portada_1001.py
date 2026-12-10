# Portada REB 10-01 "¿Tienen algo para mudarse ya?" — diseñada (sin persona), sistema de la 16-10:
# foto del tema con velo verde oscuro arriba + degradé oscuro abajo; "¿Tienen algo para" Light blanco, "mudarse" Black degradé
# mostaza→crema, "YA?" Black Italic verde salvia con contorno blanco. Uso: python portada_1001.py <A|B> [guias|solotexto|final] [salida.jpg]
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
F = os.path.expanduser('~/remotion-local/public/fonts/')
W, H = 1080, 1920
WHITE = (255, 255, 255); VERDE = (93, 135, 118); OSC = (30, 45, 40); VOSC = (58, 82, 72)
MOSTAZA = np.array([205, 188, 49], np.float32); CREMA = np.array([242, 235, 199], np.float32)
OPC = sys.argv[1]; MODE = sys.argv[2] if len(sys.argv) > 2 else ''; OUT = sys.argv[3] if len(sys.argv) > 3 else f'portada_{OPC}.jpg'
TT = int(os.environ.get('TT', 560))
A = lambda im: np.asarray(im, np.float32)
yy, xx = np.mgrid[0:H, 0:W]

def cover(path, fx=0.5, fy=0.5, z=1.0):
    im = Image.open(path).convert('RGB'); s = max(W / im.width, H / im.height) * z
    im = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    x0 = int((im.width - W) * fx); y0 = int((im.height - H) * fy)
    return im.crop((x0, y0, x0 + W, y0 + H))
if OPC == 'A':
    base = cover('propios_fachada.jpg', 0.5, 0.0, 1.0)
else:
    base = cover('propios_int4.jpeg', 0.47, 0.5, 1.0)
base = ImageEnhance.Contrast(ImageEnhance.Brightness(base).enhance(1.04)).enhance(1.05)
img = A(base)
top = np.where(yy < 900, 0.9 - 0.28 * yy / 900, np.clip(0.62 * (1 - (yy - 900) / 230), 0, 1))
bot = np.clip((yy - 1450) / 470, 0, 1) ** 1.2 * 0.85
img = img * (1 - top[..., None]) + np.array(VOSC, np.float32) * top[..., None]
img = img * (1 - bot[..., None]) + np.array(OSC, np.float32) * bot[..., None]
img = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).convert('RGBA')

def render(txt, fn, sz, col, stroke=0, grad=False, track=-0.04):
    f = ImageFont.truetype(F + fn, sz); tr = track * sz
    tw = sum(f.getlength(c) for c in txt) + tr * (len(txt) - 1); asc = f.getmetrics()[0]
    im = Image.new('RGBA', (int(tw) + 80, int(sz * 1.8)), (0, 0, 0, 0)); d = ImageDraw.Draw(im); x = 40
    for c in txt:
        d.text((x, 40 + asc), c, font=f, fill=col if not grad else WHITE, anchor='ls', stroke_width=stroke, stroke_fill=WHITE); x += f.getlength(c) + tr
    if grad:
        a = A(im)[..., 3]; g = np.linspace(0, 1, im.width)[None, :, None]
        rgb = MOSTAZA * (1 - g) + CREMA * g; rgb = np.repeat(rgb, im.height, 0)
        im = Image.fromarray(np.dstack([rgb, a]).astype(np.uint8))
    bb = im.getbbox(); base_y = 40 + asc
    capH = f.getbbox('H', anchor='ls')[1]
    return im.crop(bb), base_y - bb[1], base_y + capH - bb[1]   # imagen, línea de base, tope de mayúsculas (relativos)
l1 = render('¿Tienen algo para', 'Montserrat-Light.ttf', 92, WHITE, track=-0.03)
l2 = render('mudarse', 'Montserrat-Black.ttf', 178, None, grad=True)
l3 = render('YA?', 'Montserrat-BlackItalic.ttf', 230, VERDE, stroke=10)
print('anchos', l1[0].width, l2[0].width, l3[0].width)
# por línea de base: la bajada apoya ~8 px sobre el tope del golpe; la siguiente arranca cerca de la base de arriba
b1 = 0
b2 = b1 + 8 + (l2[1] - l2[2])
b3 = b2 + 22 + (l3[1] - l3[2])
pos = [b1 - l1[1], b2 - l2[1], b3 - l3[1]]
shift = TT - min(pos)
block = Image.new('RGBA', (W, H), (0, 0, 0, 0))
for s, p in zip((l1, l2, l3), pos):
    block.alpha_composite(s[0], (int(540 - s[0].width / 2), int(p + shift)))
a = block.split()[3].point(lambda v: int(v * 0.8)); sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sh.putalpha(a)
sh = sh.filter(ImageFilter.GaussianBlur(14)); txt = Image.new('RGBA', (W, H), (0, 0, 0, 0))
txt.alpha_composite(sh, (0, 7)); txt.alpha_composite(block)
print('bloque', block.getbbox())
if MODE == 'solotexto':
    out = Image.new('RGBA', (W, H), (0, 0, 0, 255)); out.alpha_composite(txt); out.convert('RGB').save(f'solo_texto_{OPC}.png'); sys.exit()
bb = block.getbbox(); cy = (bb[1] + bb[3]) / 2
halo = np.exp(-(((xx - 540) / 560) ** 2 + ((yy - cy) / 260) ** 4)) * 0.45
ha = np.zeros((H, W, 4), np.float32); ha[..., :3] = OSC; ha[..., 3] = halo * 255
img.alpha_composite(Image.fromarray(ha.astype(np.uint8)))
img.alpha_composite(txt)
if MODE == 'guias':
    d = ImageDraw.Draw(img); d.rectangle((0, 420, 1079, 1500), outline=(0, 255, 0, 255), width=4); d.rectangle((100, 520, 980, 1400), outline=(255, 220, 0, 255), width=3)
    img.convert('RGB').save(f'guias_{OPC}.jpg', quality=92); sys.exit()
img.convert('RGB').save(OUT, quality=95)
