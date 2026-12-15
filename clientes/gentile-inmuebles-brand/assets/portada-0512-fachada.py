# Caso real GIN 05-12 PAUTA Llegaron las ventanas (aprobado 2026-12-15). Uso: copiar al proyecto con los cuadros 4K (ffmpeg -ss <t> -i IMG.MOV -frames:v 1 fXXXX.jpg) y ajustar TILES[0], CY y textos; FN = carpeta de Montserrat.
# Portada GIN 05-12 "Llegaron las ventanas" (v2 aprobada): una sola imagen de la propiedad (fachada) a pantalla completa,
# degradé negro→rojo arriba y negro abajo, lockup en el cielo arriba del edificio (dentro del cuadrado 1080×1080 con ≥100 px).
# La v1 (4 paños con cruz de carpintería) se descartó: en TILES solo se usa TILES[0].
# Uso: python portada.py [guias|solotexto]
import sys, os
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont
D = os.path.dirname(os.path.abspath(__file__)); FN = os.path.expanduser('~/.claude/skills/gentile-inmuebles-brand/assets/fonts/montserrat/')   # cuadros fXXXX.jpg en la carpeta del script
MODE = sys.argv[1] if len(sys.argv) > 1 else ''
W, H = 1080, 1920; ROJO = (225, 14, 28)
TILES = [('f5483.jpg', 0.60, 0.47, 1500), ('f5449.jpg', 0.50, 0.42, 1750), ('f5453.jpg', 0.64, 0.50, 1500), ('f5469.jpg', 0.42, 0.56, 1750)]
def tile(fn, cx, cy, cw):
    im = Image.open(os.path.join(D, fn)).convert('RGB'); sw, sh = im.size; ch = cw * 16 / 9
    x0 = min(max(cx * sw - cw / 2, 0), sw - cw); y0 = min(max(cy * sh - ch / 2, 0), sh - ch)
    t = im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((540, 960), Image.LANCZOS)
    t = ImageEnhance.Brightness(t).enhance(1.05); t = ImageEnhance.Contrast(t).enhance(1.06); return ImageEnhance.Color(t).enhance(1.1)
# v2 (15-12, pedido de Tomi): solo la fachada (el mismo recorte del paño de arriba a la izquierda), a pantalla completa
def full(fn, cx, cy, cw):
    im = Image.open(os.path.join(D, fn)).convert('RGB'); sw, sh = im.size; ch = cw * 16 / 9
    x0 = min(max(cx * sw - cw / 2, 0), sw - cw); y0 = min(max(cy * sh - ch / 2, 0), sh - ch)
    t = im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((W, H), Image.LANCZOS)
    t = ImageEnhance.Brightness(t).enhance(1.05); t = ImageEnhance.Contrast(t).enhance(1.06); return ImageEnhance.Color(t).enhance(1.1)
img = full(*TILES[0])
# degradés (arriba negro→rojo, abajo negro); no tocan el centro del cuadrado
ov = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(ov)
for y in range(0, 620):
    u = 1 - y / 620; a = int(255 * 0.78 * u ** 1.4); r = int(15 + (120 - 15) * (1 - u))
    d.line([(0, y), (W, y)], fill=(r, 10, 14, a))
for y in range(1320, H):
    u = (y - 1320) / (H - 1320); d.line([(0, y), (W, y)], fill=(15, 15, 15, int(255 * 0.8 * u ** 1.2)))
# halo oscuro suave detrás del lockup para que se lea (sin tapar la casa)
hal = Image.new('L', (W, H), 0); ImageDraw.Draw(hal).ellipse([150, 520, 930, 860], fill=90); hal = hal.filter(ImageFilter.GaussianBlur(90))
ov.alpha_composite(Image.merge('RGBA', [Image.new('L', (W, H), 10)] * 3 + [hal]))
img = Image.alpha_composite(img.convert('RGBA'), ov)
if MODE == 'solotexto': img = Image.new('RGBA', (W, H), (0, 0, 0, 255))
# texto
txt = Image.new('RGBA', (W, H)); td = ImageDraw.Draw(txt)
fM = ImageFont.truetype(FN + 'Montserrat-Medium.ttf', 74); fBI = ImageFont.truetype(FN + 'Montserrat-BlackItalic.ttf', 132); fS = ImageFont.truetype(FN + 'Montserrat-SemiBold.ttf', 42)
def width(s, f, tr): return sum(f.getlength(c) for c in s) + tr * (len(s) - 1)
def draw(s, f, x, y, tr, fill):  # y = línea de base
    asc = f.getmetrics()[0]
    for c in s: td.text((x, y - asc), c, font=f, fill=fill); x += f.getlength(c) + tr
L1, tr1 = 'Llegaron las', -2
L2, tr2 = 'VENTANAS', -4
L3, tr3 = 'OBRA GUARDIA NACIONAL', 1
w2 = width(L2, fBI, tr2); padx, pady = 34, 22
cap = fBI.getbbox('V')[1]; capb = fBI.getbbox('V')[3]          # tope y base de la mayúscula
CY = 694                                                          # v2: lockup en el cielo, arriba del edificio (tope del bloque ≥ y 540)
box_h = (capb - cap) + 2 * pady
b2 = CY + 30                                                      # base de VENTANAS
box = [540 - w2 / 2 - padx, b2 - (capb - cap) - pady - (fBI.getmetrics()[0] - capb) * 0, 540 + w2 / 2 + padx, b2 + pady]
asc2 = fBI.getmetrics()[0]; box = [540 - w2 / 2 - padx, b2 - asc2 + cap - pady, 540 + w2 / 2 + padx, b2 - asc2 + capb + pady]
sh = Image.new('RGBA', (W, H)); ImageDraw.Draw(sh).rounded_rectangle([box[0], box[1] + 10, box[2], box[3] + 10], 12, fill=(0, 0, 0, 140))
txt.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)))
td.rounded_rectangle(box, 12, fill=ROJO + (255,))
draw(L2, fBI, 540 - w2 / 2 - 6, b2, tr2, 'white')
b1 = box[1] - 16                                                   # "Llegaron las" apoyada sobre la caja (base ~16 px arriba)
draw(L1, fM, 540 - width(L1, fM, tr1) / 2, b1, tr1, 'white')
b3 = box[3] + 16 + fS.getbbox('O')[3] - fS.getbbox('O')[1]
pin_w = 30; w3 = width(L3, fS, tr3) + pin_w + 12; x3 = 540 - w3 / 2
ix, iy = x3, b3 - 34
td.ellipse([ix, iy, ix + pin_w, iy + pin_w], fill=ROJO + (255,), outline='white', width=4)
td.polygon([(ix + 5, iy + 22), (ix + pin_w - 5, iy + 22), (ix + pin_w / 2, iy + 42)], fill='white')
td.ellipse([ix + 10, iy + 10, ix + 20, iy + 20], fill='white')
draw(L3, fS, x3 + pin_w + 12, b3 + 6, tr3, 'white')
# sombra de los textos blancos (triple: corta + media + difusa), debajo de la caja
a = txt.split()[3]
def sombra(r, op, dy):
    s = Image.new('RGBA', (W, H), (0, 0, 0, 0)); s.putalpha(a.point(lambda v: int(v * op)).filter(ImageFilter.GaussianBlur(r))); return s.transform((W, H), Image.AFFINE, (1, 0, 0, 0, 1, -dy))
for r, op, dy in [(2, 0.7, 2), (7, 0.55, 4), (24, 0.45, 8)]: img.alpha_composite(sombra(r, op, dy))
img.alpha_composite(txt)
if MODE == 'guias':
    g = ImageDraw.Draw(img); g.rectangle([0, 420, 1079, 1500], outline='lime', width=4); g.rectangle([100, 520, 980, 1400], outline='yellow', width=3)
out = {'guias': 'guias.jpg', 'solotexto': 'solo_texto.png'}.get(MODE, 'portada.jpg')
img = img.convert('RGB'); img.save(os.path.join(D, out), quality=95); print(out)
