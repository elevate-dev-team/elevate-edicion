# Ajustar las rutas (están las de la máquina de Tomi) antes de usarlo.
# REB 06-01: mapa de Cordón (INE) + una calle de OSM (Av. Constituyente) + pin en la dirección del proyecto.
# Calles: Overpass (way["name"="Constituyente"]["highway"](bbox);out geom;) → calles.json; si da 502, reintentar con espera
# (overpass-api.de / maps.mail.ru / overpass.private.coffee). Salida: mapa.json que lee plantillas/Video-0601-terminaciones.tsx.
# Mapa REB 06-01: Cordón (INE) + Constituyente (OSM) + pin en Charrúa entre Jackson y Eduardo Acevedo
import json, math, struct, sys
sys.argv=['x','/Users/tomisepul25/.claude/skills/reji-bracco-brand/assets/mapa-montevideo/ine_barrios_mvd_nbi85.shp','/Users/tomisepul25/.claude/skills/reji-bracco-brand/assets/mapa-montevideo/ine_barrios_mvd_nbi85.dbf','/Users/tomisepul25/.claude/skills/reji-bracco-brand/assets/mapa-montevideo/av18.json','x']
src=open('/Users/tomisepul25/.claude/skills/reji-bracco-brand/scripts/mapa_barrios.py').read()
# reutiliza utm21s y la lectura del shp/dbf (hasta 'CLAVE =')
exec(src[src.index('import json'):src.index('CLAVE =')])
C = B['Cordon']
xs=[x for r in C for x,_ in r]; ys=[y for r in C for _,y in r]
X0,X1,Y0,Y1=min(xs),max(xs),min(ys),max(ys)
ESC=640/(X1-X0); CX,CY=(X0+X1)/2,(Y0+Y1)/2; SCY=1060
tr=lambda x,y:(540+(x-CX)*ESC, SCY-(y-CY)*ESC)
def path(rings): return ' '.join('M'+' L'.join(f'{a:.1f},{b:.1f}' for a,b in (tr(x,y) for x,y in ring))+' Z' for ring in rings)
def bb(rings):
    q=[tr(x,y) for r in rings for x,y in r]; return min(a for a,_ in q),min(b for _,b in q),max(a for a,_ in q),max(b for _,b in q)
contexto=[{'n':k,'d':path(r)} for k,r in B.items() if (lambda a,b,c,e: c>-200 and a<1280 and e>-200 and b<2120)(*bb(r))]
d=json.load(open('calles.json'))['elements']+json.load(open('jackson.json'))['elements']
def scr(lat,lon): return tr(*utm21s(lat,lon))
def pl(pts): return 'M'+' L'.join(f'{a:.1f},{b:.1f}' for a,b in pts)
cons=sorted({(p['lon'],p['lat']) for e in d if e['tags']['name']=='Constituyente' for p in e['geometry']})
cons_s=[scr(lat,lon) for lon,lat in cons]
otras=[{'n':e['tags']['name'],'d':pl([scr(p['lat'],p['lon']) for p in e['geometry']])} for e in d if e['tags']['name']!='Constituyente']
g=json.load(open(sys.argv[3])); av=sorted({(p['lon'],p['lat']) for e in g['elements'] for p in e['geometry']})
otras.append({'n':'18 de Julio','d':pl([scr(lat,lon) for lon,lat in av])})
# pin: Charrúa entre Jackson y Eduardo Acevedo → punto medio entre las dos esquinas
def nodes(name): return [(p['lat'],p['lon']) for e in d if e['tags']['name']==name for p in e['geometry']]
ch=nodes('Charrúa')
def esquina(name):
    best=None
    for a in ch:
        for b in nodes(name):
            dd=(a[0]-b[0])**2+((a[1]-b[1])*0.82)**2
            if best is None or dd<best[0]: best=(dd,a,b)
    return best
ej,ea=esquina('Juan D. Jackson'),esquina('Eduardo Acevedo')
print('esquina Jackson',ej[1],'dist m',math.sqrt(ej[0])*111000,' E.Acevedo',ea[1],math.sqrt(ea[0])*111000)
pin=scr((ej[1][0]+ea[1][0])/2,(ej[1][1]+ea[1][1])/2)
# ¿el pin cae dentro de Cordón?
def inside(pt,rings):
    x,y=pt;c=False
    for r in rings:
        q=[tr(a,b) for a,b in r]
        for (x1,y1),(x2,y2) in zip(q,q[1:]+q[:1]):
            if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1: c=not c
    return c
print('pin',[round(v) for v in pin],'dentro de Cordón',inside(pin,C),'bbox Cordón',[round(v) for v in bb(C)],'px/km',round(ESC*1000))
# centro de Cordón
ring=max(C,key=len);A=cx=cy=0
for (x1,y1),(x2,y2) in zip(ring,ring[1:]+ring[:1]):
    k=x1*y2-x2*y1;A+=k;cx+=(x1+x2)*k;cy+=(y1+y2)*k
cc=tr(cx/(3*A),cy/(3*A))
json.dump({'contexto':contexto,'cordon':path(C),'cordonC':[round(v,1) for v in cc],'constituyente':pl(cons_s),'pin':[round(v,1) for v in pin],'otras':otras},open('/Users/tomisepul25/remotion-local/src/reb0601/mapa.json','w'))
print('constituyente en pantalla',[tuple(round(v) for v in p) for p in cons_s[::6]])
