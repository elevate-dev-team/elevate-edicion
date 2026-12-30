# ISM 29-12 carrusel orgánico 4:5 (1080x1350) — ¿Se puede comprar casa sin historial de crédito?
# Sistema: skill ISM §9 (4:5 orgánico, plantilla del 16-12)
import os
here = os.path.dirname(os.path.abspath(__file__))
css = open(os.path.join(here, 'estilo.css.html')).read().replace('height:1080px', 'height:1350px')
WA_ICON = '''<svg width="72" height="72" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 1 1-4.2 15.3l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8zm-3.3 4.3c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.4 2.5 1 3 .8 3.5.7.6 0 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4l-.5-.3-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.4-1.8-.2-.3 0-.4.1-.5l.4-.5.3-.4v-.5l-.8-2c-.2-.5-.4-.5-.6-.5z"/></svg>'''

ICO = {  # íconos de línea blancos 24x24
 'luz': '<path d="M9.2 17.5h5.6"/><path d="M10 20.5h4"/><path d="M9.2 17.5c0-2.6-3-3.9-3-7.6a5.8 5.8 0 0 1 11.6 0c0 3.7-3 5-3 7.6"/>',
 'tel': '<rect x="7" y="2.8" width="10" height="18.4" rx="2.2"/><path d="M10.8 18.2h2.4"/>',
 'seguro': '<path d="M12 3l7.5 2.8v5.4c0 4.7-3.1 8-7.5 9.8-4.4-1.8-7.5-5.1-7.5-9.8V5.8z"/><path d="M8.8 11.8l2.3 2.3 4.2-4.5"/>',
 'casa': '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.8V20h13V9.8"/><path d="M10 20v-5.5h4V20"/>',
 'tasador': '<rect x="5.5" y="4.5" width="13" height="16.5" rx="2"/><path d="M9 4.5V3h6v1.5"/><path d="M8.5 10.5l1.4 1.4 2.6-2.8"/><path d="M14 10.8h2"/><path d="M8.5 15.5l1.4 1.4 2.6-2.8"/><path d="M14 15.8h2"/>',
 'contrato': '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M9.5 10h6M9.5 13h4"/><path d="M9.5 17.6c1-1.3 1.8-1.3 2.3 0s1.3 1.3 2.4-.3"/>',
 'dolar': '<path d="M12 3v18"/><path d="M16.3 7.4c-.8-1.5-2.5-2.4-4.3-2.4-2.4 0-4.1 1.3-4.1 3.2 0 4.4 8.7 2.3 8.7 6.9 0 1.9-1.8 3.4-4.4 3.4-2.1 0-3.8-.9-4.7-2.5"/>',
 'llave': '<circle cx="8" cy="15.5" r="4"/><path d="M10.9 12.6 20 3.5"/><path d="M17 6.5l2.5 2.5"/><path d="M14.6 8.9l2 2"/>',
}
def ico(n, s=60, c='#fff'):
    return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">{ICO[n]}</svg>'

extra = '''<style>
.curva-a{left:-1180px;top:-1080px;width:1520px;height:1520px}
.filete-a{left:-1120px;top:-1020px;width:1540px;height:1540px}
.cont.c{left:90px;right:90px;text-align:center}
.caja{margin-left:0}
.linea.c{margin:36px auto 30px}
.eho{bottom:70px}.pio{bottom:60px}
.ante{display:inline-block;font:700 30px/1 M;letter-spacing:7px;color:#fff;background:var(--navy);padding:13px 22px 13px 29px;border-radius:40px;border-bottom:4px solid var(--oro);margin-bottom:30px}
.foto.f1::after{background:linear-gradient(180deg,var(--hueso) 0%,rgba(247,243,234,.75) 9%,rgba(247,243,234,.2) 24%,rgba(247,243,234,0) 40%)}
.foto.f2::after{background:linear-gradient(180deg,var(--hueso) 0%,rgba(247,243,234,.5) 16%,rgba(247,243,234,0) 38%)}
.big{font-weight:600;font-size:60px;line-height:1.1;letter-spacing:-1px}
.big strong{font-weight:900;font-style:italic;color:var(--azul)}
.flechita{display:inline-block;width:50px;height:50px;border-radius:50%;background:linear-gradient(180deg,#F1C24A,#D99A00);vertical-align:-6px;margin-left:12px;position:relative}
.flechita::after{content:"";position:absolute;left:12px;top:17px;width:13px;height:13px;border:solid #fff;border-width:5px 5px 0 0;transform:rotate(45deg)}
.lab{font:800 27px/1 M;letter-spacing:6px;color:#B07D05}
.paso{display:flex;gap:28px;align-items:center;background:#fff;border-radius:22px;padding:24px 34px 26px 24px;margin-bottom:22px;border-bottom:6px solid var(--oro);box-shadow:0 12px 30px rgba(7,40,110,.12);text-align:left}
.ic{flex:none;width:100px;height:100px;border-radius:50%;background:linear-gradient(180deg,#0E47B8,#073FA7);display:grid;place-items:center;border:4px solid var(--oro)}
.paso p{font:500 38px/1.25 M;letter-spacing:-.5px;color:var(--navy)}
.paso strong{font-weight:800;color:var(--azul)}
.op{display:flex;gap:30px;align-items:center;background:#fff;color:var(--navy);border-radius:24px;padding:34px 38px 36px 32px;border-bottom:7px solid var(--oro);box-shadow:0 16px 36px rgba(0,0,0,.25);text-align:left}
.op .ic{width:124px;height:124px}
.op p{font:500 42px/1.22 M;letter-spacing:-.5px}
.op strong{font-weight:800;color:var(--azul)}
.flujo{display:flex;align-items:flex-start;justify-content:center;gap:0;margin-top:38px}
.nodo{width:250px;display:flex;flex-direction:column;align-items:center;gap:18px}
.nodo .ic{width:132px;height:132px;background:#fff}
.nodo span{font:800 26px/1.2 M;letter-spacing:4px;color:#fff;background:rgba(4,30,90,.55);border-bottom:3px solid var(--oro);padding:10px 16px 9px 20px;border-radius:12px}
.flechaH{position:relative;width:170px;height:132px}
.flechaH::before{content:"";position:absolute;left:6px;right:26px;top:63px;height:7px;border-radius:4px;background:linear-gradient(90deg,rgba(226,164,7,.5),#F2C14E)}
.flechaH::after{content:"";position:absolute;right:10px;top:52px;width:26px;height:26px;border:solid #F2C14E;border-width:7px 7px 0 0;border-radius:3px;transform:rotate(45deg)}
.txt{font:500 42px/1.28 M;letter-spacing:-.5px;color:#F5F5F0}
.txt strong{font-weight:800;color:#F2C14E}
.btnwa{display:inline-flex;white-space:nowrap;align-items:center;gap:14px;background:linear-gradient(180deg,#0E47B8,#073FA7);color:#fff;border:4px solid var(--oro);border-radius:60px;padding:10px 24px 10px 10px;font:800 26px/1 M;box-shadow:0 14px 30px rgba(7,40,110,.3)}
.btnwa .wi{width:56px;height:56px;border-radius:50%;background:#25D366;display:grid;place-items:center}
.firma{font:600 27px/1.35 M;color:var(--navy);margin-top:44px;letter-spacing:.2px}
.firma b{font-weight:800;font-size:31px;display:block;color:var(--azul)}
.legal{position:absolute;z-index:6;left:120px;right:120px;bottom:205px;font:500 21px/1.35 M;color:#4b5a75;text-align:center}

.foto.f1::after{background:linear-gradient(180deg,var(--hueso) 0%,rgba(247,243,234,.8) 10%,rgba(247,243,234,.2) 28%,rgba(247,243,234,0) 42%)}
.voto{display:flex;justify-content:center;gap:34px;margin-top:46px}
.voto div{width:270px;height:138px;border-radius:80px;display:grid;place-items:center;font:italic 900 78px/1 M;border:6px solid var(--oro);box-shadow:0 18px 38px rgba(7,40,110,.32)}
.voto .si{background:linear-gradient(180deg,#0E47B8,#073FA7);color:#fff}
.voto .no{background:#fff;color:var(--azul)}
.dos{display:flex;justify-content:center;align-items:center;margin-top:64px;position:relative;gap:124px}
.hoja{width:388px;background:#fff;border-radius:26px;border-bottom:8px solid var(--oro);box-shadow:0 18px 40px rgba(0,0,0,.28);padding:42px 32px 48px;color:var(--navy)}
.hoja h4{font:800 40px/1 M;letter-spacing:-.5px;text-align:center;margin-bottom:38px}
.fila{display:flex;align-items:center;gap:20px;height:60px;margin-top:24px}
.fila u{flex:none;width:50px;height:50px;border-radius:50%;display:grid;place-items:center}
.fila s{height:18px;border-radius:9px;flex:1}
.vacia u,.vacia s{border:3px dashed #A9B9CE}
.mala u{background:var(--navy)}.mala s{background:#CDD8E8}
.dif{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:112px;height:112px;border-radius:50%;background:linear-gradient(180deg,#F4CF5B,#D99A00);display:grid;place-items:center;border:6px solid #fff;box-shadow:0 12px 28px rgba(0,0,0,.3);z-index:2}
#p3 .curva-a{left:-1270px;top:-1170px}#p3 .filete-a{left:-1220px;top:-1120px}
.sombra{position:absolute;z-index:2;left:0;bottom:0;width:380px;height:270px;background:radial-gradient(ellipse 230px 135px at 132px 145px,rgba(5,22,66,.72) 0%,rgba(5,22,66,.5) 45%,rgba(5,22,66,0) 100%)}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:34px}
.pg{display:flex;align-items:center;gap:22px;background:#fff;border-radius:22px;padding:20px 22px 22px;border-bottom:6px solid var(--oro);box-shadow:0 12px 30px rgba(7,40,110,.12);font:800 40px/1 M;letter-spacing:-.5px;color:var(--azul)}
.pg .ic{width:92px;height:92px}
</style>'''

X = '''<svg width="26" height="26" viewBox="0 0 24 24" stroke="#fff" stroke-width="4.5" stroke-linecap="round"><path d="M4 4l16 16M20 4L4 20"/></svg>'''
MARCO = '''<div class="curva-a"></div><div class="filete-a"></div><div class="curva-b"></div><div class="filete-b"></div>'''
def filas(x): return ''.join(f'<div class="fila"><u>{x}</u><s style="margin-right:{m}px"></s></div>' for m in (0, 46, 20))
LOGOS = '<img class="eho" src="assets/eho_blanco.png"><img class="pio" src="assets/pioneer_nmls.png">'

html = f'''<!DOCTYPE html><html><head><meta charset="utf-8">{css}{extra}</head><body>

<!-- 1 · Portada -->
<section class="placa" id="p1">
  <div class="foto f1" style="top:690px;background-image:url(assets/casa.jpg);background-position:center 52%"></div><div class="sombra"></div>
  {MARCO}
  <div class="cont c" style="top:215px">
    <div class="t" style="font-size:74px">¿Se puede<br>comprar casa</div>
    <div class="caja oro" style="font-size:100px;margin-top:16px">sin historial</div>
    <div class="t" style="font-size:74px;margin-top:16px">de crédito?</div>
    <div class="voto"><div class="si">SÍ</div><div class="no">NO</div></div>
  </div>
  {LOGOS}
</section>

<!-- 2 · No es lo mismo (azul) -->
<section class="placa azul" id="p2">
  {MARCO}
  <div class="cont c" style="top:225px">
    <div class="t" style="font-size:72px">No tener historial</div>
    <div class="caja oro" style="font-size:88px;margin-top:14px">no es lo mismo</div>
    <div class="t" style="font-size:72px;margin-top:14px">que tener mal crédito.</div>
    <div class="dos">
      <div class="hoja vacia"><h4>Sin historial</h4>{filas('')}</div>
      <div class="dif"><svg width="62" height="62" viewBox="0 0 24 24" stroke="#0B2A6F" stroke-width="3.4" stroke-linecap="round"><path d="M4 9h16M4 15.5h16M16 3.5 8 21"/></svg></div>
      <div class="hoja mala"><h4>Mal crédito</h4>{filas(X)}</div>
    </div>
  </div>
  {LOGOS}
</section>

<!-- 3 · FHA: otros pagos -->
<section class="placa" id="p3">
  <div class="foto f2" style="top:1010px;background-image:url(assets/recibos.jpg);background-position:center 88%"></div><div class="sombra"></div>
  {MARCO}
  <div class="cont c" style="top:190px">
    <div class="t" style="font-size:66px;padding-left:60px">En un préstamo <span class="caja" style="font-size:72px;margin:0 0 0 14px;padding:2px 26px 10px 24px">FHA,</span></div>
    <div class="b" style="font-size:44px;margin-top:34px">el lender puede <strong>armar tu historial</strong><br>con <strong>otros pagos:</strong></div>
    <div class="grid">
      <div class="pg"><div class="ic">{ico('casa',50)}</div>la renta</div>
      <div class="pg"><div class="ic">{ico('luz',50)}</div>la luz</div>
      <div class="pg"><div class="ic">{ico('tel',50)}</div>el teléfono</div>
      <div class="pg"><div class="ic">{ico('seguro',50)}</div>el seguro</div>
    </div>
    <div class="linea c" style="width:320px;margin:40px auto 28px"></div>
    <div class="t" style="font-size:46px;letter-spacing:-1px">Lo que importa es que los hayas</div>
    <div class="caja oro" style="font-size:66px;margin-top:12px;padding:4px 28px 13px">pagado a tiempo.</div>
  </div>
  {LOGOS}
</section>

<!-- 4 · CTA -->
<section class="placa" id="p4">
  <img src="assets/isledys_circulo2.png" style="position:absolute;z-index:4;left:45px;top:420px;width:470px;height:470px;border-radius:50%;box-shadow:0 22px 44px rgba(7,40,110,.3)">
  {MARCO}
  <div class="cont" style="top:255px;left:540px;right:55px;text-align:center">
    <div class="t" style="font-size:54px">Si nunca tuviste</div>
    <div class="caja oro" style="font-size:86px;margin-top:14px">tarjeta,</div>
    <div class="b" style="font-size:42px;margin-top:28px"><strong>escríbeme</strong> y vemos<br>qué <strong>pagos tuyos</strong><br>pueden servir.</div>
    <div class="linea c" style="width:280px;margin:36px auto 0"></div>
    <div style="margin-top:44px"><span class="btnwa"><span class="wi">{WA_ICON.replace('width="72" height="72"','width="40" height="40"')}</span>Escríbeme por WhatsApp</span></div>
    <div class="firma"><b>Isledys Hernandez</b>Mortgage Loan Originator<br>NMLS# 1924019</div>
  </div>
  <div class="legal">Sujeto a aprobación de crédito y a los requisitos del programa. Aplican términos y condiciones.</div>
  <img class="eho" src="assets/eho_negro.png" style="opacity:.85"><img class="pio" src="assets/pioneer_nmls.png">
</section>
</body></html>'''
open(os.path.join(here, 'placas.html'), 'w').write(html)
print('ok')
