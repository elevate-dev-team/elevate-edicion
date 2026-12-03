# PLANTILLA de carrusel LUL (aprobado 03-12 "Vivís ahí hace treinta años"). Uso:
#   1. Copiar a <carpeta del carrusel>/PROYECTO/build.py
#   2. Copiar los .ttf de ../assets/fonts/montserrat/ (de esta skill) a PROYECTO/fonts/
#   3. Fotos en <carpeta>/IMAGENES/, cambiar el dict `slides` con el guion y correr `python3 build.py [n ...]`
#   Salida: <carpeta>/EXPORT/1.png… (1080x1350). Requiere Google Chrome.
# Carrusel LUL 03-12 "Vivís ahí hace treinta años" — sistema del carrusel 30-11 en Montserrat (marca LUL), rojo/índigo, pastillas).
# Genera html/N.html y los renderiza con Chrome headless a ../EXPORT/N.png (1080x1350).
import os, subprocess, sys
from urllib.parse import quote
fu = lambda p: 'file://' + quote(os.path.abspath(p))

HERE = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(HERE, '..', 'IMAGENES')
OUT = os.path.join(HERE, '..', 'EXPORT')
HTML = os.path.join(HERE, 'html')
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
os.makedirs(HTML, exist_ok=True); os.makedirs(OUT, exist_ok=True)

FONTS = ''.join(
    f"@font-face{{font-family:'P';src:url('{fu(HERE+'/fonts/Montserrat-'+n+'.ttf')}');font-weight:{w};font-style:{s}}}"
    for n, w, s in [('Light', 300, 'normal'), ('Regular', 400, 'normal'), ('Medium', 500, 'normal'),
                    ('ExtraBold', 700, 'normal'), ('ExtraBold', 800, 'normal'), ('Black', 900, 'normal'),
                    ('ExtraBoldItalic', 700, 'italic'), ('ExtraBoldItalic', 800, 'italic'), ('BlackItalic', 900, 'italic')])

CSS = FONTS + """
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden;background:#1D1F37}
body{font-family:'P';position:relative;color:#fff;-webkit-font-smoothing:antialiased}
.bg{position:absolute;inset:0;background-size:cover}
.top{position:absolute;left:0;right:0;top:0;height:820px;
     background:linear-gradient(rgba(45,42,120,.93),rgba(45,42,120,.80) 38%,rgba(45,42,120,.35) 72%,rgba(45,42,120,0))}
.bot{position:absolute;left:0;right:0;bottom:0;height:480px;background:linear-gradient(rgba(29,31,55,0),rgba(29,31,55,.55))}
.head{position:absolute;left:60px;right:60px;top:96px;text-align:center}
.sh{text-shadow:0 5px 0 rgba(29,31,55,.55),0 8px 24px rgba(0,0,0,.35)}
.it{font-weight:900;font-style:italic;font-size:66px;line-height:1.02;letter-spacing:-1.5px}
.cap{font-weight:800;font-style:italic;font-size:46px;line-height:1.04;letter-spacing:-.5px;text-transform:uppercase}
.red{color:#ED2738}
.big{font-weight:900;text-transform:uppercase;font-size:118px;line-height:1.0;letter-spacing:-3px}
.mid{font-weight:900;text-transform:uppercase;font-size:88px;line-height:1.02;letter-spacing:-2px}
.sub{font-weight:700;font-size:50px;line-height:1.08;letter-spacing:-1px}
.pill{position:absolute;font-weight:400;font-size:40px;line-height:1.2;letter-spacing:-.4px;padding:30px 52px}
.pill b{font-weight:800}
.p-ind{background:#2D2A78;color:#fff}
.p-wh{background:#fff;color:#2D2A78}
.left{left:0;border-radius:0 70px 70px 0}
.right{right:0;border-radius:70px 0 0 70px;text-align:right}
.float{left:70px;right:70px;border-radius:60px;text-align:center}
.arrow{position:absolute;right:56px;bottom:52px;width:190px;height:80px;border:5px solid #fff;border-radius:40px}
.arrow:after{content:'';position:absolute;right:30px;top:21px;width:28px;height:28px;border-right:6px solid #fff;border-top:6px solid #fff;transform:rotate(45deg)}
.step{background:#fff;color:#2D2A78;border-radius:44px;padding:26px 40px;font-size:37px;line-height:1.2;letter-spacing:-.4px;margin-bottom:22px;text-align:left}
.step b{font-weight:800;color:#ED2738}
.cta{display:inline-block;background:#ED2738;color:#fff;font-weight:900;font-style:italic;font-size:58px;letter-spacing:-1px;
     padding:24px 64px;border-radius:70px;box-shadow:0 10px 30px rgba(0,0,0,.35)}
"""

def bg(f, pos='center center'):
    return f'<div class="bg" style="background-image:url(\'{fu(os.path.join(IMG,f))}\');background-position:{pos}"></div><div class="top"></div><div class="bot"></div>'

slides = {
1: f"""{bg('pexels-6975192.jpg','center 70%')}
<div class="head sh">
  <div class="it">Vivís ahí hace</div>
  <div class="big red" style="margin-top:14px">treinta<br>años</div>
  <div class="sub" style="margin-top:22px">y nunca escrituraste.</div>
</div>
<div class="pill p-ind left" style="bottom:190px">Todavía <b>no sos el dueño.</b></div>
<div class="arrow"></div>""",

2: f"""{bg('pexels-618158.jpg','62% center')}
<div class="head sh">
  <div class="cap">El boleto de compraventa</div>
  <div class="mid red" style="margin-top:12px">es un contrato<br>válido</div>
  <div class="sub" style="margin-top:20px;font-size:44px">y obliga a las dos partes<br>a escriturar.</div>
</div>
<div class="pill p-wh left" style="bottom:120px;max-width:960px">Pero la propiedad se transfiere recién con la <b>escritura inscripta en el Registro.</b></div>""",

3: f"""{bg('pexels-39036386.jpg','center 60%')}
<div class="head sh">
  <div class="it">Sin escritura</div>
  <div class="mid red" style="margin-top:12px">no se puede<br>vender,</div>
  <div class="sub" style="margin-top:20px;font-size:46px">ni hipotecar, ni dejarla<br>ordenada en una sucesión.</div>
</div>
<div class="pill p-ind right" style="bottom:120px;max-width:960px">Sigue figurando <b>a nombre de otra persona,</b> aunque hayas pagado todo.</div>""",

4: f"""{bg('pexels-6077447.jpg','40% center')}
<div class="head sh" style="top:86px">
  <div class="big red" style="font-size:112px">Hay salida,</div>
  <div class="cap" style="margin-top:14px;font-size:42px;text-transform:none">y depende de dónde esté el vendedor.</div>
</div>
<div style="position:absolute;left:70px;right:70px;top:430px">
  <div class="step"><b>Si aparece,</b> se escritura ahora.</div>
  <div class="step"><b>Si se niega,</b> existe el juicio de escrituración: <b>la firma la pone el juez.</b></div>
  <div class="step"><b>Y si pasaron veinte años de posesión,</b> está la prescripción adquisitiva.</div>
</div>""",

5: f"""{bg('pexels-4792286.jpg','center center')}
<div class="head sh">
  <div class="it" style="font-size:56px">Ninguno de los tres<br>caminos es rápido,</div>
  <div class="cap" style="margin-top:24px">pero todos empiezan igual:</div>
  <div class="mid red" style="margin-top:10px">juntando<br>los papeles<br>que tengas.</div>
</div>
<div style="position:absolute;left:0;right:0;bottom:150px;text-align:center">
  <div class="cta">Escribime</div>
  <div class="sub sh" style="margin-top:26px;font-size:44px">y vemos con qué contás.</div>
</div>""",
}

only = [int(a) for a in sys.argv[1:]] or sorted(slides)
for n in only:
    p = os.path.join(HTML, f'{n}.html')
    open(p, 'w').write(f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{slides[n]}</body></html>')
    out = os.path.join(OUT, f'{n}.png')
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
                    '--force-device-scale-factor=1', '--window-size=1080,1350', '--virtual-time-budget=3000',
                    f'--screenshot={out}', fu(p)], check=True, capture_output=True)
    print('ok', out)
