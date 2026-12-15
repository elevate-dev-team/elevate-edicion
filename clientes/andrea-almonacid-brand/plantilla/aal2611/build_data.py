# Datos de Remotion AAL 26-11: planos, ojos por frame (tomas a cámara), subtítulos (pegados al mentón a cámara, centrados
# sobre stock), títulos con los tiempos de sus palabras, marcador de razones y transiciones.
import json
FPS=30; W='~/work-aal2611'
p=json.load(open(W+'/plan.json')); A=json.load(open(W+'/al_final.json'))
st=lambda i:A[i]['s']; en=lambda i:A[i]['e']
# ---- ojos / cara por frame del timeline (coordenadas 1080x1920) ----
cara={}
for n in ('1014','1016','1018'):
    rows=[list(map(float,l.split())) for l in open(f'{W}/cara/{n}.txt') if len(l.split())==7]
    cara[n]=rows
def at(n,t):
    r=min(cara[n],key=lambda x:abs(x[0]-t)); return [v*0.75 for v in r[1:]]  # cx top bot ancho ex ey
def smooth(v,k=5):
    import statistics
    m=[statistics.median(v[max(0,i-1):i+2]) for i in range(len(v))]
    return [sum(m[max(0,i-k//2):i+k//2+1])/len(m[max(0,i-k//2):i+k//2+1]) for i in range(len(m))]
eyes={}; chin={}  # chin: punto más bajo del mentón en pantalla por frame (con el zoom)
for c in p['clips']:
    fn,a,b,src,tipo,s0,s1=c
    if tipo!='h': continue
    n=fn[1:5]; xs=[];ys=[];bs=[]
    for k in range(b-a):
        r=at(n,src+k/FPS); xs.append(r[4]); ys.append(r[5]); bs.append(r[2])
    xs,ys=smooth(xs),smooth(ys)
    eyes[str(a)]=[[round(x,1),round(y,1)] for x,y in zip(xs,ys)]
    for k in range(b-a):
        s=s0+(s1-s0)*k/max(1,b-a-1)
        chin[a+k]=ys[k]+(bs[k]-ys[k])*s
# ---- subtítulos: grupos de palabras (índices) y estilo de la palabra clave ----
G=[(0,2),(3,5),(6,7),(8,11),(12,13),(14,15),(16,18),(19,22),(23,25),(26,28),(29,33),
   (34,36),(37,41),(42,44),(45,49),(50,53),(54,57),(58,61),(62,66),(67,70),(71,76),(77,80),(81,87),(88,90),(91,97),(98,104),
   (105,107),(108,110),(111,113),(114,118),(119,121),(122,123),(124,126),(127,129),(130,133),(134,136),(137,140),
   (141,142),(143,144),(145,147),(148,149),(150,151),(152,154),(155,156),(157,158),(159,160),(161,162),(163,165),(166,168),(169,171),(172,175),
   (176,178),(179,181),(182,184),(185,186),(187,188),(189,190),(191,192),(193,195),(196,197),(198,199),(200,202),(203,206)]
KEY={5:'b',7:'r',15:'r',22:'b',25:'b',33:'r',49:'r',61:'b',76:'r',80:'a',84:'a',90:'b',97:'r',104:'r',110:'a',121:'r',127:'b',133:'b',140:'r',
     144:'r',151:'b',158:'a',162:'b',171:'a',175:'r',181:'r',184:'a',186:'b',190:'r',199:'b',206:'r'}
UP=lambda w:w.upper()
def txt(i,j):
    out=[]
    for k in range(i,j+1):
        w=A[k]['w']; s=KEY.get(k,'m')
        if k==i and k in (0,16,23,34,42,50,58,67,77,88,98,105,122,130,141,143,159,182): w=w[0].upper()+w[1:]
        if s!='m': w=UP(w.rstrip('.,:?'))
        out.append(f'{w}/{s}')
    return ' '.join(out)
# ---- títulos: nombre -> (primera palabra, última palabra cubierta, palabras clave para los tiempos) ----
TIT={'TTRANQ':(3,7,[3,5,6,7]),'TBARI':(8,11,[8,9,10,11]),'TOPORT':(23,33,[23,25,27,28,29,33]),
     'TPORQUE':(34,41,[34,36,37,40,41]),'TR1':(42,49,[42,45,47,49]),'TRODEADOS':(50,57,[50,53,54,56,57]),
     'TLIMITE':(58,66,[58,59,60,61,62,63,66]),'TR2':(67,76,[67,70,72,74,76]),'TTEMP':(77,87,[77,78,80,81,82,84,87]),
     'TVIVIR':(88,97,[88,90,91,93,95,96,97]),'TR3':(98,104,[98,99,102,104]),'TVIVIENDA':(111,121,[111,113,115,118,119,121]),
     'TUBIC':(130,140,[130,133,135,137,139,140]),'TCONSEJO':(141,144,[141,142,143,144]),'TAHORA':(176,181,[176,177,179,181]),
     'TCTA':(200,206,[200,202,203,205,206])}
total=p['total']/FPS
titles={}; hidden=set()
for n,(i,j,ws) in TIT.items():
    a=st(i)-0.04; b=st(j+1)-0.02 if j+1<len(A) else total
    if n=='TBARI': a=p['clips'][1][1]/FPS; b=st(12)+0.12          # inserto del muelle
    if n=='TTRANQ': b=p['clips'][1][1]/FPS-0.01
    if n=='TCONSEJO': b=st(145)-0.04
    if n=='TAHORA': b=p['c2']/FPS-0.02
    if n=='TUBIC': b=p['vozF']/FPS-0.02
    if n=='TVIVIENDA': b=st(122)-0.02
    titles[n]={'a':round(a,3),'b':round(b,3),'w':[round(st(k)-a,3) for k in ws]}
    hidden.update(range(i,j+1))
hidden.discard(143); hidden.discard(144)   # "no esperes" va como sub debajo de MI CONSEJO? no: título sale en 143+0.6
hidden.update([143,144]) if False else None
subs=[]
def ysub(a,b):
    f0,f1=round(a*FPS),round(b*FPS)
    cs=[chin[f] for f in range(f0,f1) if f in chin]
    if not cs: return 960
    return round(min(1400,max(cs)+22+34))
for i,j in G:
    if all(k in hidden for k in range(i,j+1)): continue
    a=st(i)-0.04; nxt=[g for g in G if g[0]>j]
    b=st(nxt[0][0])-0.04 if nxt else total
    b=min(b,en(j)+0.6)
    tb=[titles[n]['b'] for n in titles if titles[n]['a']<a+0.05<titles[n]['b']]
    if tb:
        if tb[0]-a<0.5 and tb[0]<b-0.3: a=tb[0]
        else: continue
    subs.append([round(a,3),round(b,3),txt(i,j),ysub(a,b)])
# transiciones: whips en los cambios de bloque, zoom-blur en el resto
whips=[p['clips'][1][1],p['clips'][1][2],p['hookF'],659,948,p['vozF'],p['c2']]
razones={'r1':[st(42)-0.1,st(67)-0.1],'r2':[st(67)-0.1,st(98)-0.1],'r3':[st(98)-0.1,st(122)-0.1]}
json.dump({'total':p['total'],'clips':p['clips'],'eyes':eyes,'whips':whips,'sin':[],'subs':subs,'titles':titles,'razones':razones},
          open('~/remotion-local/src/aal2611/data.json','w'),ensure_ascii=False)
for s in subs: print(s)
for n,t in titles.items(): print(n,t['a'],t['b'],t['w'])
