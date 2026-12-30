# Plantilla carrusel orgánico 4:5 (1080x1350) — ejemplo aprobado: ISM 09-12 "¿No tienes el down payment?"
# Fotos en assets/: casa.jpg (Pexels 28962898), ahorro.jpg (Pexels 20376766), isledys_circulo2.png (= 02. FOTOS PERFIL/2.png)
import os
here = os.path.dirname(os.path.abspath(__file__))
css = open(os.path.join(here, 'estilo.css.html')).read().replace('height:1080px', 'height:1350px')
WA = '''<div class="wa"><div><svg width="72" height="72" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 1 1-4.2 15.3l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8zm-3.3 4.3c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.4 2.5 1 3 .8 3.5.7.6 0 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4l-.5-.3-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.4-1.8-.2-.3 0-.4.1-.5l.4-.5.3-.4v-.5l-.8-2c-.2-.5-.4-.5-.6-.5z"/></svg></div></div>'''
WA_ICON = WA[WA.index('<svg'):WA.index('</svg>') + 6]

ICO = {  # íconos de línea blancos 24x24
 'casa': '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.8V20h13V9.8"/><path d="M10 20v-5.5h4V20"/>',
 'doc': '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M9.5 12h6M9.5 15.5h6M9.5 9h2.5"/>',
}
def ico(n, s=60):
    return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">{ICO[n]}</svg>'

extra = '''<style>
.curva-a{left:-1180px;top:-1080px;width:1520px;height:1520px}
.filete-a{left:-1120px;top:-1020px;width:1540px;height:1540px}
.cont.c{left:90px;right:90px;text-align:center}
.caja{margin-left:0}
.linea.c{margin:36px auto 30px}
.eho{bottom:70px}.pio{bottom:60px}
.ante{display:inline-block;font:700 30px/1 M;letter-spacing:7px;color:#fff;background:var(--navy);padding:13px 22px 13px 29px;border-radius:40px;border-bottom:4px solid var(--oro);margin-bottom:30px}
.foto.f1::after{background:linear-gradient(180deg,var(--hueso) 0%,var(--hueso) 55%,rgba(247,243,234,.55) 68%,rgba(247,243,234,.06) 86%,rgba(247,243,234,0) 100%)}
.foto.f2::after{background:linear-gradient(180deg,var(--hueso) 0%,rgba(247,243,234,.4) 14%,rgba(247,243,234,0) 34%)}
.big{font-weight:600;font-size:58px;line-height:1.1;letter-spacing:-1px}
.big strong{font-weight:900;font-style:italic;color:var(--azul)}
.flechita{display:inline-block;width:46px;height:46px;border-radius:50%;background:linear-gradient(180deg,#F1C24A,#D99A00);vertical-align:-8px;margin-left:10px;position:relative}
.flechita::after{content:"";position:absolute;left:11px;top:15px;width:13px;height:13px;border:solid #fff;border-width:5px 5px 0 0;transform:rotate(45deg)}
.paso{display:flex;gap:26px;align-items:center;background:#fff;border-radius:22px;padding:26px 34px 28px 26px;margin-bottom:22px;border-bottom:6px solid var(--oro);box-shadow:0 12px 30px rgba(7,40,110,.12);text-align:left}
.paso .n{flex:none;width:84px;height:84px;border-radius:50%;background:linear-gradient(180deg,#0E47B8,#073FA7);color:#fff;font:800 44px/84px M;text-align:center}
.paso p{font:500 37px/1.25 M;letter-spacing:-.5px;color:var(--navy)}
.paso strong{font-weight:800;color:var(--azul)}
.op{display:flex;gap:30px;align-items:center;background:#fff;color:var(--navy);border-radius:24px;padding:38px 36px 40px 32px;margin-bottom:30px;border-bottom:7px solid var(--oro);box-shadow:0 16px 36px rgba(0,0,0,.25);text-align:left}
.op .ic{flex:none;width:124px;height:124px;border-radius:50%;background:linear-gradient(180deg,#0E47B8,#073FA7);display:grid;place-items:center;border:4px solid var(--oro)}
.op .lab{font:800 26px/1 M;letter-spacing:5px;color:#B07D05;margin-bottom:12px}
.op .l1{font:500 40px/1.15 M;letter-spacing:-.5px}
.op .l1 strong{font:900 italic 60px/1 M;color:var(--azul);letter-spacing:-1px}
.op .l2{font:500 38px/1.2 M;letter-spacing:-.5px;margin-top:6px}
.op .l2 strong{font-weight:800;color:var(--azul)}
.nota{font:500 italic 34px/1.3 M;color:#F5F5F0;margin-top:22px}
.recorte{position:absolute;z-index:4;left:-60px;bottom:0;height:1040px;filter:brightness(1.06) drop-shadow(0 20px 30px rgba(7,40,110,.25))}
.halo{position:absolute;z-index:2;left:-180px;bottom:-220px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(205,229,244,.95),rgba(205,229,244,0) 68%)}
.btnwa{display:inline-flex;white-space:nowrap;align-items:center;gap:14px;background:linear-gradient(180deg,#0E47B8,#073FA7);color:#fff;border:4px solid var(--oro);border-radius:60px;padding:10px 24px 10px 10px;font:800 26px/1 M;box-shadow:0 14px 30px rgba(7,40,110,.3)}
.btnwa .wi{width:56px;height:56px;border-radius:50%;background:#25D366;display:grid;place-items:center}
.firma{font:600 27px/1.35 M;color:var(--navy);margin-top:48px;letter-spacing:.2px}
.firma b{font-weight:800;font-size:31px;display:block;color:var(--azul)}
.legal{position:absolute;z-index:6;left:120px;right:120px;bottom:205px;font:500 21px/1.35 M;color:#4b5a75;text-align:center}
</style>'''

html = f'''<!DOCTYPE html><html><head><meta charset="utf-8">{css}{extra}</head><body>

<!-- 1 · Portada -->
<section class="placa" id="p1">
  <div class="foto f1" style="background-image:url(assets/casa.jpg);background-position:center 85%"></div>
  <div class="curva-a"></div><div class="filete-a"></div><div class="curva-b"></div><div class="filete-b"></div>
  <div class="cont c" style="top:120px">
    <div class="ante">NUEVO PROGRAMA</div>
    <div class="t" style="font-size:74px">¿No tienes el</div>
    <div class="caja oro" style="font-size:90px;margin-top:10px">down payment?</div>
    <div class="big" style="margin-top:44px">Compra casa con <strong>0% de down</strong></div>
    <div class="linea c" style="width:360px"></div>
    <div class="b" style="font-size:38px">Préstamo <strong>FHA</strong> con asistencia para el<br>pago inicial. Te explico cómo funciona<span class="flechita"></span></div>
  </div>
  <img class="eho" src="assets/eho_blanco.png"><img class="pio" src="assets/pioneer_nmls.png">
</section>

<!-- 2 · Cómo funciona -->
<section class="placa" id="p2">
  <div class="foto f2" style="top:1020px;background-image:url(assets/ahorro.jpg);background-position:center 22%"></div>
  <div class="curva-a"></div><div class="filete-a"></div><div class="curva-b"></div><div class="filete-b"></div>
  <div class="cont c" style="top:220px;left:100px;right:100px">
    <div class="t" style="font-size:76px;padding-left:110px;white-space:nowrap">¿Cómo es <span class="caja" style="font-size:78px;margin:0 0 0 14px">posible?</span></div>
    <div style="margin-top:44px">
      <div class="paso"><div class="n">1</div><p>Un préstamo <strong>FHA</strong> normalmente te pide <strong>3.5% de down payment.</strong></p></div>
      <div class="paso"><div class="n">2</div><p>Con este programa, ese dinero te lo cubre una <strong>asistencia (DPA)</strong> que funciona como un <strong>segundo préstamo.</strong></p></div>
      <div class="paso"><div class="n">3</div><p>Así puedes llegar a la compra <strong>sin poner el down payment de tu bolsillo.</strong></p></div>
    </div>
  </div>
  <img class="eho" src="assets/eho_blanco.png"><img class="pio" src="assets/pioneer_nmls.png">
</section>

<!-- 3 · Opciones (azul) -->
<section class="placa azul" id="p3">
  <div class="curva-a"></div><div class="filete-a"></div><div class="curva-b"></div><div class="filete-b"></div>
  <div class="cont c" style="top:300px;left:100px;right:100px">
    <div class="t" style="font-size:66px">Dos formas de recibir la</div>
    <div class="caja oro" style="font-size:84px;margin-top:12px">asistencia</div>
    <div style="margin-top:62px">
      <div class="op"><div class="ic">{ico('casa',66)}</div><div>
        <div class="lab">OPCIÓN 1</div>
        <div class="l1"><strong>3.5%</strong> de asistencia,</div>
        <div class="l2">perdonable a los <strong>3 años.</strong></div></div></div>
      <div class="op"><div class="ic">{ico('doc',66)}</div><div>
        <div class="lab">OPCIÓN 2</div>
        <div class="l1"><strong>3.5% o 5%</strong> de asistencia,</div>
        <div class="l2">que se paga en <strong>10 años.</strong></div></div></div>
    </div>
    <div class="nota">Los gastos de cierre pueden aplicar aparte.</div>
  </div>
  <img class="eho" src="assets/eho_blanco.png"><img class="pio" src="assets/pioneer_nmls.png">
</section>

<!-- 4 · CTA -->
<section class="placa" id="p4">
  <img src="assets/isledys_circulo2.png" style="position:absolute;z-index:4;left:45px;top:420px;width:470px;height:470px;border-radius:50%;box-shadow:0 22px 44px rgba(7,40,110,.3)">
  <div class="curva-a"></div><div class="filete-a"></div><div class="curva-b"></div><div class="filete-b"></div>
  <div class="cont" style="top:200px;left:540px;right:55px;text-align:center">
    <div class="t" style="font-size:54px">¿Quieres saber si</div>
    <div class="caja oro" style="font-size:76px;margin-top:12px">calificas?</div>
    <div class="linea c" style="width:280px"></div>
    <div class="b" style="font-size:38px">Revisamos tu caso y te digo <strong>con claridad</strong> qué opción te conviene.</div>
    <div style="margin-top:56px"><span class="btnwa"><span class="wi">{WA_ICON.replace('width="72" height="72"','width="40" height="40"')}</span>Escríbeme por WhatsApp</span></div>
    <div class="firma"><b>Isledys Hernandez</b>Mortgage Loan Originator<br>NMLS# 1924019</div>
  </div>
  <div class="legal">Sujeto a aprobación de crédito y a los requisitos del programa. Aplican términos y condiciones.</div>
  <img class="eho" src="assets/eho_negro.png" style="opacity:.85"><img class="pio" src="assets/pioneer_nmls.png">
</section>
</body></html>'''
open(os.path.join(here, 'placas.html'), 'w').write(html)
print('ok')
