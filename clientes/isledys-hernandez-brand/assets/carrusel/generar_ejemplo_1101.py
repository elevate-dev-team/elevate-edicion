# ISM 11-01 carrusel orgánico 4:5 (1080x1350) — Estafa del correo antes del cierre
# Sistema: skill ISM §9 (4:5 orgánico, plantilla del 29-12). Autónomo: no depende de otras carpetas.
import os
here = os.path.dirname(os.path.abspath(__file__))
css = open(os.path.join(here, 'estilo.css.html')).read().replace('height:1080px', 'height:1350px')

ICO = {  # íconos de línea 24x24
 'correo': '<rect x="3" y="5.5" width="18" height="13.5" rx="2"/><path d="M3.6 7l8.4 6.4L20.4 7"/>',
 'casa': '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.8V20h13V9.8"/><path d="M10 20v-5.5h4V20"/>',
 'dolar': '<path d="M12 3v18"/><path d="M16.3 7.4c-.8-1.5-2.5-2.4-4.3-2.4-2.4 0-4.1 1.3-4.1 3.2 0 4.4 8.7 2.3 8.7 6.9 0 1.9-1.8 3.4-4.4 3.4-2.1 0-3.8-.9-4.7-2.5"/>',
 'titulo': '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M9.5 10h6M9.5 13h4"/><path d="M9.5 17.6c1-1.3 1.8-1.3 2.3 0s1.3 1.3 2.4-.3"/>',
 'fono': '<path d="M6.2 3.5h3l1.6 4.2-2 1.5a12 12 0 0 0 6 6l1.5-2 4.2 1.6v3c0 1.1-.9 2-2 2C11.200 19.800 4.200 12.800 4.200 5.500c0-1.100.900-2 2-2z"/>',
 'enlace': '<path d="M10 14a4.200 4.200 0 0 0 6 0l3.200-3.200a4.200 4.200 0 0 0-6-6L12 6"/><path d="M14 10a4.200 4.200 0 0 0-6 0l-3.200 3.200a4.200 4.200 0 0 0 6 6L12 18"/>',
 'enviar': '<path d="M21 3 10.500 13.500"/><path d="M21 3l-6.800 18-3.700-7.500L3 9.800z"/>',
}
def ico(n, s=60, c='#fff', w=1.9):
    return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round">{ICO[n]}</svg>'

# Pantalla del celular (390x844) proyectada sobre la foto: esquinas en px de celular.jpg (1620 de ancho)
def matriz(w, h, q):
    src = [(0,0),(w,0),(w,h),(0,h)]
    A = []
    for (x,y),(u,v) in zip(src, q):
        A.append([x,y,1,0,0,0,-u*x,-u*y,u]); A.append([0,0,0,x,y,1,-v*x,-v*y,v])
    n = 8
    for i in range(n):
        p = max(range(i,n), key=lambda r: abs(A[r][i])); A[i],A[p] = A[p],A[i]
        A[i] = [k/A[i][i] for k in A[i]]
        for r in range(n):
            if r != i: A[r] = [a-A[r][i]*b for a,b in zip(A[r],A[i])]
    a,b,c,d,e,f,g,k = [r[8] for r in A]
    return f'matrix3d({a},{d},0,{g},{b},{e},0,{k},0,0,1,0,{c},{f},0,1)'
OX, OY = 100, 1150
ESQ = [(731+OX,77+OY),(1089+OX,176+OY),(381+OX,1280+OY),(88+OX,1060+OY)]
M3D = matriz(390, 844, ESQ)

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


.foto.f1::after{background:linear-gradient(180deg,var(--hueso) 0%,var(--hueso) 47%,rgba(247,243,234,.75) 54%,rgba(247,243,234,.12) 63%,rgba(247,243,234,0) 100%)}
.sombra{position:absolute;z-index:2;left:0;bottom:0;width:380px;height:270px;background:radial-gradient(ellipse 230px 135px at 132px 145px,rgba(5,22,66,.72) 0%,rgba(5,22,66,.5) 45%,rgba(5,22,66,0) 100%)}
.mail{width:860px;margin:0 auto;background:#fff;border-radius:28px;border-bottom:8px solid var(--oro);box-shadow:0 22px 50px rgba(7,40,110,.2);text-align:left;padding:32px 44px 40px 36px;display:flex;gap:30px;align-items:flex-start}
.mail .ic{width:112px;height:112px;position:relative}
.mail .ic b{position:absolute;right:-8px;top:-8px;width:40px;height:40px;border-radius:50%;background:var(--oro);border:4px solid #fff;font:800 22px/32px M;color:var(--navy);text-align:center}
.mail p{font:600 53px/1.14 M;letter-spacing:-1.3px;color:var(--navy)}
.mail p strong{font-weight:900;font-style:italic;color:var(--azul)}
.fila3 .op{padding:19px 36px 21px 26px;margin-bottom:20px}
#p3 .curva-a{left:-1270px;top:-1170px}#p3 .filete-a{left:-1220px;top:-1120px}
.fila3 .op .ic{width:104px;height:104px}
.fila3 .op p{font:800 48px/1.1 M;letter-spacing:-1px;color:var(--azul)}
.tel{position:absolute;left:0;top:0;width:1620px;height:3072px;transform-origin:0 0;z-index:1}
.tel img.f{position:absolute;left:0;top:0;width:1620px}
.pant{position:absolute;left:0;top:0;width:390px;height:844px;transform-origin:0 0;border-radius:44px;overflow:hidden;background:linear-gradient(180deg,#0E47B8,#06308A);color:#fff;text-align:center}
.pant .notch{position:absolute;left:92px;top:-2px;width:206px;height:34px;background:#07090d;border-radius:0 0 22px 22px}
.pant .av{width:216px;height:216px;border-radius:50%;margin:92px auto 0;display:block;border:5px solid var(--oro)}
.pant h5{font:800 60px/1 M;margin-top:30px;letter-spacing:-1px}
.pant h6{font:600 30px/1 M;margin-top:18px;color:#F2C14E}
.pant .ll{width:150px;height:150px;border-radius:50%;background:#25D366;margin:84px auto 0;display:grid;place-items:center;box-shadow:0 10px 26px rgba(0,0,0,.3)}
.velo{position:absolute;inset:0;z-index:2;background:linear-gradient(180deg,var(--hueso) 0%,var(--hueso) 41%,rgba(247,243,234,.6) 45%,rgba(247,243,234,0) 51%)}
.nouses{display:flex;align-items:center;gap:26px;background:#fff;border-radius:24px;border-bottom:7px solid var(--oro);box-shadow:0 14px 34px rgba(7,40,110,.16);padding:22px 32px 24px 26px;text-align:left}
.nouses p{font:500 39px/1.24 M;letter-spacing:-.6px}
.nouses strong{font-weight:800;color:var(--azul)}
.xx{position:relative;flex:none;width:96px;height:96px;border-radius:50%;background:#E3EAF4;display:grid;place-items:center}
.xx::after{content:"";position:absolute;left:4px;right:4px;top:44px;height:8px;border-radius:4px;background:var(--oro);transform:rotate(-45deg);box-shadow:0 0 0 3px #fff}
.btnwa .wi.e{background:linear-gradient(180deg,#F1C24A,#D99A00)}
</style>'''

MARCO = '''<div class="curva-a"></div><div class="filete-a"></div><div class="curva-b"></div><div class="filete-b"></div>'''
LOGOS = '<img class="eho" src="assets/eho_blanco.png"><img class="pio" src="assets/pioneer_nmls.png">'
K = .68

html = f'''<!DOCTYPE html><html><head><meta charset="utf-8">{css}{extra}</head><body>

<!-- 1 · Portada: el correo -->
<section class="placa" id="p1">
  <div class="foto f1" style="background-image:url(assets/pareja.jpg);background-size:1080px auto;background-position:0 20px"></div><div class="sombra"></div>
  {MARCO}
  <div class="cont c" style="top:150px">
    <div class="mail"><div class="ic">{ico('correo',62)}<b>1</b></div>
      <p>“Cambió la cuenta<br>para el dinero de tu cierre. <strong>Transfiere&nbsp;hoy.”</strong></p></div>
    <div class="t" style="font-size:58px;margin-top:44px">Si te llega este correo,</div>
    <div class="caja oro" style="font-size:92px;margin-top:14px">no transfieras...</div>
  </div>
  {LOGOS}
</section>

<!-- 2 · Puede ser una estafa (azul) -->
<section class="placa azul" id="p2">
  {MARCO}
  <div class="cont c" style="top:140px">
    <div class="t" style="font-size:76px">Puede ser</div>
    <div class="caja oro" style="font-size:104px;margin-top:14px">una estafa.</div>
    <div class="b" style="font-size:46px;margin:36px 0 26px">Se hacen pasar por</div>
    <div class="fila3" style="width:800px;margin:0 auto">
      <div class="op"><div class="ic">{ico('casa',58)}</div><p>tu realtor,</p></div>
      <div class="op"><div class="ic">{ico('dolar',58)}</div><p>tu lender</p></div>
      <div class="op"><div class="ic">{ico('titulo',58)}</div><p>o la compañía de título,</p></div>
    </div>
    <div class="b" style="font-size:50px;margin-top:32px"><strong>justo antes del cierre.</strong></div>
  </div>
  {LOGOS}
</section>

<!-- 3 · Llama tú -->
<section class="placa" id="p3">
  <div class="tel" style="transform:translate(-20px,-190px) scale({K})"><img class="f" src="assets/celular.jpg">
    <div class="pant" style="transform:{M3D}"><div class="notch"></div><img class="av" src="assets/isledys_circulo2.png"><h5>Tu lender</h5><h6>Contacto guardado</h6><div class="ll"><svg width="88" height="88" viewBox="0 0 24 24" fill="#fff"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.500c.55 0 1 .45 1 1 0 1.250.2 2.450.57 3.570.11.350.030.740-.250 1.020z"/></svg></div></div>
  </div><div class="velo"></div><div class="sombra"></div>
  {MARCO}
  <div class="cont c" style="top:165px">
    <div class="t" style="font-size:68px"><span style="font-weight:800;color:var(--azul)">Llama tú,</span> al número</div>
    <div class="caja oro" style="font-size:64px;margin-top:14px;white-space:nowrap;padding:6px 24px 14px">que ya tenías guardado.</div>
    <div class="nouses" style="width:880px;margin:40px auto 0"><div class="xx">{ico('correo',54,'#0B2A6F')}</div>
      <p><strong>No uses</strong> el teléfono ni los enlaces<br>que vienen en el correo.</p></div>
  </div>
  {LOGOS}
</section>

<!-- 4 · Cierre: guardar y compartir -->
<section class="placa" id="p4">
  <img src="assets/isledys_circulo2.png" style="position:absolute;z-index:4;left:45px;top:420px;width:470px;height:470px;border-radius:50%;box-shadow:0 22px 44px rgba(7,40,110,.3)">
  {MARCO}
  <div class="cont" style="top:235px;left:535px;right:50px;text-align:center">
    <div class="t" style="font-size:54px">Guarda esos</div>
    <div class="caja oro" style="font-size:78px;margin-top:14px">teléfonos</div>
    <div class="b" style="font-size:42px;margin-top:24px">desde el <strong>principio</strong><br>del proceso.</div>
    <div class="linea c" style="width:280px;margin:36px auto 34px"></div>
    <div class="b" style="font-size:42px">Y <strong>compártele esto</strong><br>a alguien que esté<br>por comprar casa.</div>
    <div style="margin-top:38px"><span class="btnwa" style="padding-right:34px"><span class="wi e">{ico('enviar',32,'#0B2A6F',2.2)}</span>Comparte este post</span></div>
    <div class="firma" style="margin-top:40px"><b>Isledys Hernandez</b>Mortgage Loan Originator<br>NMLS# 1924019</div>
  </div>
  <img class="eho" src="assets/eho_negro.png" style="opacity:.85"><img class="pio" src="assets/pioneer_nmls.png">
</section>
</body></html>'''
open(os.path.join(here, 'placas.html'), 'w').write(html)
print('ok')
