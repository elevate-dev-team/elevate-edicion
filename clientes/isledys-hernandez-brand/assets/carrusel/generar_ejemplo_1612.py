# PLANTILLA (ejemplo aprobado 16-12 ISM PAUTA, carrusel 1:1). Copiar a <pieza>/_trabajo/ junto con estilo.css.html y render.sh,
# poner las fotos en _trabajo/assets/ (Montserrat + logos: ver SKILL §9) y ajustar la ruta de florida-mapa.json si hace falta.
# Genera placas.html (6 placas 1080x1080) con el estilo aprobado + mapa real de Florida inline
import json, os
here = os.path.dirname(os.path.abspath(__file__))
css = open(os.path.join(here, 'estilo.css.html')).read()
# mapa real de Florida de la skill (land-50m recortado; mismas ciudades que la ref. M 05-11)
FL = json.load(open(os.path.join(here, '..', '..', 'references', 'florida-mapa.json')))
WA = '''<div><svg width="72" height="72" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 1 1-4.2 15.3l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8zm-3.3 4.3c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.4 2.5 1 3 .8 3.5.7.6 0 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4l-.5-.3-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.4-1.8-.2-.3 0-.4.1-.5l.4-.5.3-.4v-.5l-.8-2c-.2-.5-.4-.5-.6-.5z"/></svg></div>'''

# --- mapa (placa 2) ---
MW = 450; k = MW / FL['w']; MH = FL['h'] * k
MX, MY = 560, 400  # esquina sup-izq del mapa en la placa
def P(c):
    x, y = FL['cities'][c]; return MX + x * k, MY + y * k
paths = ''.join(f'<path d="{p}"/>' for p in FL['paths'])
mx, my = P('MIAMI'); ox, oy = P('ORLANDO'); tx, ty = P('TAMPA'); jx, jy = P('JACKSONVILLE'); ax, ay = P('TALLAHASSEE'); fx, fy = P('FORT MYERS')
def pin(x, y, big=False):
    s = 46 if big else 26
    return f'<div class="pin{" big" if big else ""}" style="left:{x - s/2:.0f}px;top:{y - s/2:.0f}px;width:{s}px;height:{s}px"></div>'
mapa = f'''
<svg class="fl" style="left:{MX}px;top:{MY}px;width:{MW}px;height:{MH:.0f}px" viewBox="0 0 {FL['w']} {FL['h']}">
  <defs><linearGradient id="g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#C98E00"/><stop offset=".55" stop-color="#E2A407"/><stop offset="1" stop-color="#F4CF5B"/></linearGradient></defs>
  <g fill="url(#g)" stroke="#fff" stroke-width="2" stroke-linejoin="round">{paths}</g>
</svg>
<svg class="ruta" width="1080" height="1080"><path d="M{mx:.0f},{my:.0f} C{mx - 70:.0f},{my - 90:.0f} {ox + 40:.0f},{oy + 120:.0f} {ox:.0f},{oy:.0f}" fill="none" stroke="#073FA7" stroke-width="6" stroke-dasharray="2 14" stroke-linecap="round"/></svg>
{pin(jx, jy)}{pin(ax, ay)}{pin(mx, my, True)}{pin(ox, oy, True)}
<div class="rot" style="right:{1080 - mx + 6:.0f}px;top:{my + 30:.0f}px"><b>MIAMI</b><span>TU LISTING</span></div>
<div class="rot" style="right:{1080 - ox + 34:.0f}px;top:{oy - 34:.0f}px"><b>ORLANDO</b><span>TU BUYER</span></div>
'''

extra = '''
<style>
.fl{position:absolute;z-index:4;clip-path:inset(0 0 0 3px)}
.ruta{position:absolute;left:0;top:0;z-index:5}
.pin{position:absolute;z-index:6;border-radius:50%;background:#073FA7;border:5px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,.25)}
.pin.big{border:7px solid #fff;background:radial-gradient(circle,#fff 0 22%,#073FA7 24%)}
.rot{position:absolute;z-index:7;background:#0B2A6F;color:#fff;border-radius:12px;padding:8px 16px 9px;text-align:right;box-shadow:0 8px 18px rgba(7,40,110,.3);border-bottom:4px solid #E2A407}
.rot b{display:block;font:800 30px/1 M;letter-spacing:.5px}
.rot span{display:block;font:600 17px/1 M;letter-spacing:3px;color:#F2C14E;margin-top:6px}
.t.ch{font-size:66px}
.sub{font-weight:500;font-size:44px;line-height:1.25;letter-spacing:-.5px}
.sub strong{font-weight:800;color:var(--azul)}
.azul .sub strong{color:#F2C14E}
.f3::after{background:linear-gradient(180deg,var(--hueso) 0%,var(--hueso) 60%,rgba(247,243,234,.55) 74%,rgba(247,243,234,.08) 96%)}
.f5::after{background:linear-gradient(180deg,#073FA7 0%,#073FA7 50%,rgba(7,63,167,.72) 66%,rgba(7,63,167,.15) 92%) !important}
.etq{display:none}
</style>'''

html = f'''<!DOCTYPE html><html><head><meta charset="utf-8">{css}{extra}</head><body>

<!-- 1 · Filtro + Hook -->
<section class="placa" id="p1">
  <div class="foto" style="background-image:url(assets/casa.jpg)"></div>
  <div class="curva-a"></div><div class="filete-a"></div><div class="curva-b"></div><div class="filete-b"></div>
  <div class="cont" style="top:140px">
    <div class="t ch">Tu listing está en Miami.</div>
    <div class="t ch">Tu buyer vive en Orlando</div>
    <div class="caja">y habla español.</div>
    <div class="linea"></div>
    <div class="sub">¿Con qué <strong>lender</strong> lo mandas?</div>
  </div>
  <img class="eho" src="assets/eho_blanco.png"><img class="pio" src="assets/pioneer_nmls.png">
</section>

<!-- 2 · Respuesta: licencia en toda Florida -->
<section class="placa" id="p2">
  <div class="curva-a"></div><div class="filete-a"></div><div class="curva-b"></div><div class="filete-b"></div>
  <div class="cont" style="top:140px">
    <div class="t ch">Licencia para financiar</div>
    <div class="t ch">en <span class="caja oro" style="margin:10px 0 0 12px">toda Florida</span></div>
    <div class="linea" style="width:300px"></div>
    <div class="sub" style="width:400px;font-size:40px">Da igual dónde esté tu <strong>listing</strong> y dónde viva tu <strong>buyer.</strong></div>
  </div>
  {mapa}
  <img class="eho" src="assets/eho_negro.png" style="opacity:.85"><img class="pio" src="assets/pioneer_nmls.png">
</section>

<!-- 3 · Remoto -->
<section class="placa" id="p3">
  <div class="foto f3" style="background-image:url(assets/remoto.jpg);background-position:center 60%"></div>
  <div class="curva-a"></div><div class="filete-a"></div><div class="curva-b"></div><div class="filete-b"></div>
  <div class="cont" style="top:130px">
    <div class="t ch">Todo se hace</div>
    <div class="caja">de forma remota</div>
    <div class="checks" style="margin-top:30px">
      <div><i></i><span><strong>Documentos</strong></span></div>
      <div><i></i><span><strong>Llamadas</strong></span></div>
      <div><i></i><span><strong>Seguimiento</strong></span></div>
    </div>
    <div class="sub" style="font-size:38px;margin-top:4px">Tu buyer no tiene que moverse de su<br>ciudad para avanzar.</div>
  </div>
  <img class="eho" src="assets/eho_blanco.png"><img class="pio" src="assets/pioneer_nmls.png">
</section>

<!-- 4 · Idioma (foto a cámara) -->
<section class="placa" id="p4">
  <div class="curva-a"></div><div class="filete-a"></div><div class="curva-b"></div><div class="filete-b"></div>
  <div class="cont" style="top:120px">
    <div class="t" style="font-size:80px">En español</div>
    <div class="caja oro">o en inglés</div>
    <div class="linea" style="width:300px;margin-top:120px"></div>
    <div class="sub" style="width:390px;font-size:40px">Atiendo a tu buyer en el idioma en el que se sienta <strong>cómodo.</strong></div>
  </div>
  <img src="assets/isledys_circulo.png" style="position:absolute;z-index:4;right:55px;top:320px;width:465px;height:465px;border-radius:50%;object-fit:cover;box-shadow:0 22px 44px rgba(7,40,110,.3)">
  <img class="eho" src="assets/eho_negro.png" style="opacity:.85"><img class="pio" src="assets/pioneer_nmls.png">
</section>

<!-- 5 · Rol del realtor (azul + foto) -->
<section class="placa azul" id="p5">
  <div style="position:absolute;z-index:4;left:540px;top:580px;width:470px;height:300px;border-radius:24px;border:6px solid var(--oro);background:url(assets/realtor2.jpg) 42% 30%/cover;box-shadow:0 20px 40px rgba(0,0,0,.35)"></div>
  <div class="curva-a"></div><div class="filete-a"></div><div class="curva-b"></div><div class="filete-b"></div>
  <div class="cont" style="top:140px">
    <div class="t ch">Tú sigues con</div>
    <div class="t ch">tu operación.</div>
    <div class="t ch" style="margin-top:18px">Yo me ocupo del</div>
    <div class="caja oro">financiamiento.</div>
    <div class="linea"></div>
    <div class="sub" style="width:360px">Y te aviso en <strong>qué etapa</strong> está.</div>
  </div>
  <img class="eho" src="assets/eho_blanco.png"><img class="pio" src="assets/pioneer_nmls.png">
</section>

<!-- 6 · CTA -->
<section class="placa azul" id="p6">
  <div class="curva-a"></div><div class="filete-a"></div><div class="curva-b"></div><div class="filete-b"></div>
  <div class="cont" style="top:120px;left:90px;right:90px;text-align:center">
    <div class="t ch">¿Tienes buyers en</div>
    <div class="t ch">cualquier punto</div>
    <div class="caja oro" style="margin-left:0;white-space:nowrap">de Florida?</div>
    <div class="wa" style="margin:44px auto 36px">WA</div>
    <div class="sub">Toca el botón y escríbeme por<br><strong>WhatsApp</strong> con el nombre de tu<br><strong>brokerage.</strong></div>
  </div>
  <div class="flecha"></div>
  <img class="eho" src="assets/eho_blanco.png"><img class="pio" src="assets/pioneer_nmls.png">
</section>
</body></html>'''

html = html.replace('>WA</div>', '>' + WA + '</div>')
open(os.path.join(here, 'placas.html'), 'w').write(html)
print('ok', round(MH))
