# Carrusel TA 07-12 "Construir por etapas" — genera placas HTML y las renderiza con Chrome headless.
# Mismo sistema que el 01-12 "Compraste el lote" (Gibson, café/beige, caja café al 84 %).
# Uso: /usr/bin/python3 build.py   (salida en ../EXPORT/1.png … 9.png)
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
/* etapas (placa 3) */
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

ETAPAS = ''.join(f'<div class="st"><i></i>{e}</div>' for e in ['Platea', 'Estructura', 'Techo', 'Cerramientos', 'Terminaciones'])

slides = {
1: f"""{bg('pexels-29293748.jpg','center 100%')}<div class="gt" style="height:980px;background:linear-gradient(rgba(58,40,29,.74),rgba(58,40,29,.42) 60%,rgba(58,40,29,0))"></div>
<div class="gb" style="height:420px"></div>
<div style="position:absolute;left:60px;right:60px;top:190px;text-align:center">
  <div class="ttl shadow" style="font-size:100px;font-weight:600;letter-spacing:.01em">CONSTRUIR</div>
  <div class="ttl grad" style="font-size:226px;line-height:.86;margin-top:8px">POR<br>ETAPAS</div>
  <div style="margin-top:44px"><span class="box" style="position:static;display:inline-block;padding:28px 50px;border-radius:44px">
    <p style="font-size:50px;line-height:1.16">Cómo funciona la <b>financiación<br>por avance de obra</b></p></span></div>
</div>
{ARROW}""",
2: item(icon(ESCALERA), 'pexels-39356670.jpg', 'center 100%', 'La obra se divide<br>en etapas',
   '<p>Y pagás (o se libera la plata) <b>a medida que cada una se termina.</b></p>',
   extra='transform:scale(1.15);transform-origin:60% 0%'),
3: item(icon(CAPAS), 'pexels-19370588.jpg', 'center 100%', 'Las etapas<br>más comunes',
   f'{ETAPAS}<div class="rule"></div><p>Las define <b>el contrato.</b></p>', bottom=200),
4: item(icon(TILDE), 'pexels-7937685.jpg', 'center 0%', '¿Quién<br>verifica<br>el avance?',
   '<p>Lo certifica el <b>director de obra</b> o, si es un crédito, el <b>tasador del banco.</b></p><p style="margin-top:26px"><b>Recién ahí</b> se paga la etapa siguiente.</p>',
   extra='transform:translateY(-50px) scale(1.2);transform-origin:0% 12%', size=88, bottom=200),
5: f"""{bg('pexels-7681200.jpg','center 30%','transform:scale(1.12);transform-origin:0% 0%')}<div class="gt" style="height:1350px;background:linear-gradient(rgba(58,40,29,.72),rgba(58,40,29,.5) 50%,rgba(58,40,29,.42))"></div>
<div style="position:absolute;left:60px;right:60px;top:330px;text-align:center">
  <div class="ttl shadow" style="font-size:84px;font-weight:600;letter-spacing:.01em">ANTES DE FIRMAR,</div>
  <div class="ttl grad" style="font-size:150px;line-height:.9;margin-top:12px">HACÉ 3<br>PREGUNTAS</div>
</div>
{ARROW}""",
6: item(1, 'pexels-8297030.jpg', 'center 60%', '¿Con qué índice<br>se ajusta?',
   '<p>Si es en pesos, lo habitual es el <b style="white-space:nowrap">índice CAC.</b><br><br><b>Que quede por escrito.</b></p>'),
7: item(2, 'pexels-29278168.jpg', 'center 60%', '¿Qué pasa si la<br>obra se atrasa?',
   '<p>Preguntá por <b>plazos, penalidades</b> y <b>quién absorbe los aumentos.</b></p>'),
8: item(3, 'pexels-29871587.jpg', 'center 30%', '¿Qué incluye<br>el presupuesto<br>y qué no?',
   '<p><b>Aberturas, instalaciones, terminaciones:</b> que no haya <b>sorpresas al final.</b></p>', size=88),
9: f"""{bg('pexels-6474501.jpg','center 12%')}<div class="gt" style="height:300px"></div><div class="gb" style="height:900px;background:linear-gradient(rgba(58,40,29,0),rgba(58,40,29,.62) 38%,rgba(58,40,29,.9))"></div>
<div style="position:absolute;left:70px;right:70px;bottom:130px;text-align:center">
  <div class="ttl grad" style="font-size:88px">Nunca pagás por<br>algo que todavía<br>no existe.</div>
  <div class="box" style="position:static;margin-top:44px;display:inline-block;padding:34px 60px">
    <p style="font-size:52px">¿Tenés el lote?<br><b>Pedime asesoramiento.</b></p></div>
</div>""",
}

for n, body in slides.items():
    p = os.path.join(TMP, f'{n}.html')
    open(p, 'w').write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><div class="s">{body}</div>')
    out = os.path.join(OUT, f'{n}.png')
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
                    '--force-device-scale-factor=1', '--window-size=1080,1350', '--virtual-time-budget=3000',
                    f'--screenshot={out}', 'file://' + p], check=True, capture_output=True)
    print('ok', out)
