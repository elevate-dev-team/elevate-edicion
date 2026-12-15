# Plan de la estructura AAL 26-11: hook a cámara (1014) con inserto del muelle, cuerpo en off (VOZ/Audio26ok) sobre stock
# de Bariloche, consejo a cámara (1016) y cierre/CTA a cámara (1018). Tiempos de las partes = cortes al habla (segs.json).
import json
FPS=30; S=json.load(open('segs.json'))
parts=[]; t=0.0
def add(k,segs):
    global t
    out=[]
    for a,b in segs:
        f0=round(t*FPS); parts.append([k,a,b,f0]); out.append((a,b,f0)); t+=b-a
    return out
H=add('1014',S['1014']); hookF=round(t*FPS)
V=add('voz',S['voz']); vozF=round(t*FPS)
C=add('1016',S['1016']); c2=round(t*FPS)
K=add('1018',S['1018']); total=round(t*FPS)
def tl(segs,src):  # tiempo de la fuente -> frame del timeline
    for a,b,f0 in segs:
        if a-0.3<=src<=b+0.3: return f0+round((min(max(src,a),b)-a)*FPS)
    raise Exception(src)
clips=[]
# hook: tres tramos de 1014 (punches en los cortes) + muelle en "para invertir en Bariloche"
ins_a,ins_b=tl(H,6.53),tl(H,7.95)
for i,(a,b,f0) in enumerate(H):
    f1=f0+round((b-a)*FPS) if i<len(H)-1 else hookF
    f1=H[i+1][2] if i<len(H)-1 else hookF
    if f0<ins_a<f1:
        clips.append(['c1014.mp4',f0,ins_a,a,'h',1,1]); clips.append(['b_31661119.mp4',ins_a,ins_b,0.5,'b',1,1])
        clips.append(['c1014.mp4',ins_b,f1,a+(ins_b-f0)/FPS,'h',1,1])
    else: clips.append(['c1014.mp4',f0,f1,a,'h',1,1])
# cuerpo: un plano por frase (y dos en las frases que nombran dos cosas)
def w(s): return tl(V,s)
voz_cuts=[  # (inicio en la voz fuente, archivo, entrada en el clip)
 (1.08,'b_33665907.mp4',0.5),   # ¿Por qué Bariloche sigue siendo una apuesta interesante?  (centro cívico)
 (4.33,'b_13705060.mp4',2.0),   # Primero, la oferta de tierra es limitada  (ciudad contra el lago)
 (6.95,'b_13705249.mp4',3.0),   # rodeados de lagos, montañas y áreas protegidas
 (10.08,'b_39634607.mp4',9.0),  # no podemos crecer indefinidamente  (bosque / parque)
 (13.95,'b_29346713.mp4',2.0),  # Segundo, la demanda todo el año  (catedral desde el lago)
 (17.11,'b_20604647.mp4',0.5),  # en invierno la nieve  (base del cerro con gente)
 (18.33,'b_28760815.mp4',14.0), # en verano los lagos y la naturaleza  (playa)
 (20.62,'b_29346258.mp4',1.0),  # Bariloche atrae visitantes  (aerosilla)
 (22.06,'b_35638909.mp4',0.3),  # personas que eligen vivir acá  (casa frente al lago)
 (24.41,'b_13705251.mp4',8.0),  # Y tercero, la ciudad sigue creciendo  (puente con autos)
 (26.96,'b_29346107.mp4',3.0),  # no es solamente un destino turístico  (mirador con turistas)
 (28.85,'b_13705241.mp4',4.0),  # cada vez más personas necesitan una vivienda  (barrio sobre el lago)
 (32.95,'b_13705250.mp4',6.0),  # Por eso, cuando hablamos de invertir en Bariloche
 (35.39,'b_29663342.mp4',2.0),  # ubicación con atractivos que trascienden cualquier coyuntura
]
P=60/112.0  # grilla medida de Gimme that Groove (tema desde 4,287 s = video 0)
def snap(fr): return round(round(fr/FPS/P)*P*FPS)
cuts=[hookF]+[snap(w(s)) for s,_,_ in voz_cuts[1:]]+[vozF]
for j,(s,fn,inn) in enumerate(voz_cuts):
    clips.append([fn,cuts[j],cuts[j+1],inn,'b',1,1.08])
    print('corte',fn,'frase',w(s),'->',cuts[j])
for segs,fn,end in ((C,'c1016.mp4',c2),(K,'c1018.mp4',total)):
    for i,(a,b,f0) in enumerate(segs):
        f1=segs[i+1][2] if i<len(segs)-1 else end
        clips.append([fn,f0,f1,a,'h',1,1])
ESC={("c1014.mp4",0):(1.0,1.03),("c1014.mp4",123):(1.10,1.12),("c1014.mp4",162):(1.0,1.02),("c1014.mp4",206):(1.12,1.16),
     ("c1016.mp4",1383):(1.0,1.03),("c1016.mp4",1501):(1.08,1.10),("c1016.mp4",1611):(1.0,1.02),
     ("c1018.mp4",1665):(1.0,1.03),("c1018.mp4",1817):(1.07,1.09)}
for c in clips:
    if (c[0],c[1]) in ESC: c[5],c[6]=ESC[(c[0],c[1])]
json.dump({'total':total,'hookF':hookF,'vozF':vozF,'c2':c2,'clips':clips,'parts':parts},open('plan.json','w'))
print('total',total,total/FPS,'hookF',hookF,'vozF',vozF,'c2',c2)
for c in clips: print(c[0],c[1],c[2],round((c[2]-c[1])/FPS,2),c[3])
