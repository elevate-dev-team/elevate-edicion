# Carrusel TA 15-12 "Te pasaron un presupuesto llave en mano" — placas HTML renderizadas con Chrome headless.
# Sistema de la skill TA §9 (01-12 / 07-12): Gibson, café/beige, caja café al 84 %.
# Uso: /usr/bin/python3 build.py   (salida en ../EXPORT/1.png … 4.png)
import os, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(HERE, '..', 'IMAGENES')
OUT = os.path.join(HERE, '..', 'EXPORT')
TMP = os.path.join(HERE, 'html')
os.makedirs(OUT, exist_ok=True); os.makedirs(TMP, exist_ok=True)
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

CSS = r"""
@font-face{font-family:G;src:local('Gibson-Light');font-weight:300}
@font-face{font-family:G;src:local('Gibson-Regular');font-weight:400}
@font-face{font-family:G;src:local('Gibson-Medium');font-weight:500}
@font-face{font-family:G;src:local('Gibson-SemiBold');font-weight:600}
@font-face{font-family:G;src:local('Gibson-Bold');font-weight:700}
@font-face{font-family:G;src:local('Gibson-Heavy');font-weight:800}
:root{--cafe:#462F22;--arena:#9A886F;--beige:#D2C3B7;--lino:#E8E0D9}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden;background:#000}
.s{position:relative;width:1080px;height:1350px;overflow:hidden;font-family:G;color:#fff}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.warm{position:absolute;inset:0;background:rgba(232,200,170,.10);mix-blend-mode:soft-light}
.gt{position:absolute;left:0;right:0;top:0;height:640px;background:linear-gradient(rgba(58,40,29,.62),rgba(58,40,29,.30) 55%,rgba(58,40,29,0))}
.gb{position:absolute;left:0;right:0;bottom:0;height:620px;background:linear-gradient(rgba(58,40,29,0),rgba(58,40,29,.35) 55%,rgba(58,40,29,.62))}
.shadow{text-shadow:0 4px 18px rgba(30,20,14,.55),0 2px 4px rgba(30,20,14,.35)}
.grad{background:linear-gradient(180deg,#fff 0%,#F3ECE5 45%,#D2C3B7 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 5px 14px rgba(30,20,14,.55))}
.box{position:absolute;left:90px;right:90px;background:rgba(70,47,34,.84);border-radius:30px;padding:46px 54px;
     box-shadow:0 18px 50px rgba(20,12,8,.35);backdrop-filter:blur(6px)}
.box p{font-weight:400;font-size:46px;line-height:1.22;letter-spacing:-.005em}
.box b{font-weight:700;color:var(--beige)}
.arrow{position:absolute;right:70px;bottom:70px;width:104px;height:104px;border-radius:50%;background:var(--beige);
       display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(20,12,8,.35)}
.num{display:inline-flex;align-items:center;justify-content:center;width:132px;height:132px;border-radius:50%;
     background:var(--beige);color:var(--cafe);font-weight:800;font-size:84px;line-height:1;box-shadow:0 10px 30px rgba(20,12,8,.4)}
.ttl{font-weight:800;text-transform:uppercase;letter-spacing:-.02em;line-height:.96}
/* lista en dos columnas (placa 3) */
.cols .st{height:60px;font-size:44px}.cols .st i::after{display:none}
.st{display:flex;align-items:center;gap:28px;height:68px;position:relative;font-weight:700;font-size:48px;color:var(--beige);letter-spacing:-.005em}
.st i{flex:none;width:26px;height:26px;border-radius:50%;background:var(--beige)}
.st:not(:last-child) i::after{content:'';position:absolute;left:12px;top:51px;width:2px;height:34px;background:rgba(210,195,183,.6)}
.rule{height:2px;background:rgba(210,195,183,.35);margin:26px 0 28px}
"""

ARROW = '<div class="arrow"><svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#462F22" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div>'

def icon(path):
    return ('<span class="num"><svg width="76" height="76" viewBox="0 0 24 24" fill="none" stroke="#462F22" stroke-width="2.6" '
            f'stroke-linecap="round" stroke-linejoin="round"><path d="{path}"/></svg></span>')

ESCALERA = 'M3 20h5v-5h5v-5h5V5h3'
CAPAS = 'M12 3.5l9 4.6-9 4.6-9-4.6 9-4.6zM3 12.6l9 4.6 9-4.6M3 17l9 4.6 9-4.6'
TILDE = 'M5 12.6l4.6 4.6L19 7.4'

def bg(f, pos='center', extra=''):
    return f'<img class="bg" src="file://{os.path.join(IMG, f)}" style="object-position:{pos};{extra}"><div class="warm"></div>'

def item(head, img, pos, title, body, size=92, extra='', bottom=220):
    head = f'<span class="num">{head}</span>' if isinstance(head, int) else head
    return f"""{bg(img, pos, extra)}<div class="gt"></div><div class="gb"></div>
<div style="position:absolute;left:90px;right:90px;top:150px">
  {head}
  <div class="ttl grad" style="font-size:{size}px;margin-top:34px">{title}</div>
</div>
<div class="box" style="bottom:{bottom}px">{body}</div>
{ARROW}"""


slides = {
1: f"""{bg('pexels-29094497.jpg','center 55%','filter:saturate(.45) sepia(.25)')}<div class="gt" style="height:760px;background:linear-gradient(rgba(58,40,29,.78),rgba(58,40,29,.45) 60%,rgba(58,40,29,0))"></div>
<div class="gb" style="height:560px;background:linear-gradient(rgba(58,40,29,0),rgba(58,40,29,.5) 50%,rgba(58,40,29,.78))"></div>
<div style="position:absolute;left:50px;right:50px;top:130px;text-align:center">
  <div class="ttl shadow" style="font-size:66px;font-weight:600;letter-spacing:.01em;line-height:1.05">TE PASARON UN PRESUPUESTO</div>
  <div class="ttl grad" style="font-size:176px;line-height:.88;margin-top:16px;white-space:nowrap">“LLAVE<br>EN MANO”</div>
</div>
<div style="position:absolute;left:80px;right:80px;bottom:210px;text-align:center"><span class="box" style="position:static;display:inline-block;padding:32px 50px;border-radius:40px">
  <p style="font-size:48px;line-height:1.2">para tu lote. Antes de firmar, fijate bien <b>qué entra en ese precio y qué no…</b></p></span></div>
{ARROW}""",
2: item(1, 'pexels-5921494.jpg', 'center 50%', 'El precio',
   '<p>Que sea <b>final, no estimado.</b></p><p style="margin-top:22px">Y que diga si incluye <b>honorarios, permisos de obra</b> y la <b>conexión de los servicios.</b></p>'),
3: item(2, 'pexels-37639780.jpg', 'center 70%', 'Lo que se<br>suele olvidar',
   '<div class="cols">' + ''.join(f'<div class="st"><i></i>{e}</div>' for e in ['Placares por dentro','Iluminación','Nivelación del terreno','Riego','Parquización','Cerco']) + '</div>'
   '<div class="rule"></div><p>Si no figura en el contrato, <b>no está incluido.</b></p>', bottom=200),
4: item(3, 'pexels-6082416.jpg', 'center 50%', 'Plazos y<br>materiales',
   '<p><b>Fecha de entrega,</b> qué pasa <b>si se atrasa</b> y cada material <b>detallado por escrito.</b></p><div class="rule"></div><p>Si estás pensando en construir en el corredor, <b>escribime.</b></p>', bottom=130).replace(ARROW, ''),
}

for n, body in slides.items():
    p = os.path.join(TMP, f'{n}.html')
    open(p, 'w').write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><div class="s">{body}</div>')
    out = os.path.join(OUT, f'{n}.png')
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
                    '--force-device-scale-factor=1', '--window-size=1080,1350', '--virtual-time-budget=3000',
                    f'--screenshot={out}', 'file://' + p], check=True, capture_output=True)
    print('ok', out)

from PIL import Image
ims = [Image.open(os.path.join(OUT, f'{n}.png')).convert('RGB').resize((540, 675)) for n in slides]
sheet = Image.new('RGB', (540 * len(ims) + 20 * (len(ims) - 1), 675), 'white')
for k, im in enumerate(ims): sheet.paste(im, (k * 560, 0))
sheet.save(os.path.join(HERE, 'vista_general.jpg'), quality=88)
