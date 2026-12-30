import os
# arma data.json para Remotion: planos, subtítulos, nombres y tarjetas
import json,itertools,re,unicodedata,difflib,subprocess,sys,numpy as np,os
from PIL import ImageFont
W=os.environ['RECAP_W']; T=json.load(open(W+'tl2.json')); FPS=25
F=os.environ['RECAP_FONTS']+'/Montserrat-%s.ttf'
G={i:list(g) for i,g in itertools.groupby(T,key=lambda t:t['id'])}
S={
'A2':['Un desorden *total.*','Un desorden *total,*','sí, porque es que','no tenía','una *estructura*'],
'A3':['Estaba *solo,*','que eso es lo más *duro*'],
'A4':['Antes era,','siempre lo he dicho,','de *referidos,*','de algo *incierto*','en mi negocio'],
'A5':['Y yo me sentía','*estancada.*','Tenía meses por ahí','que tenía','dos, tres *ventas*','y pasaban meses','que *no pasaba nada*','y así'],
'A6':['Y antes estábamos','bastante','*desordenados,*','*preocupados*'],
'A7':['No sé si','dos o tres *cierres*','*por año*'],
'A8':['Antes de comenzar','a trabajar','con ustedes,','yo *no sabía*','de dónde iba a venir','mi próximo *lead,*','de cómo lo iba','a trabajar'],
'BN':['*Elevate* lo que vino','a aportar a mi vida','es una *estructura*','y una *organización*'],
'B1':['Ahora tengo','*tantos leads*','que tengo que','buscar el *balance,*','pero eso es una cosa','*muy buena* de tener'],
'B2':[dict(say='De pasar a tres cierres por año a tener doce trece cierres anuales',L=[[('De pasar a',500,3),('3 cierres',800,2),('por año,',500,2)],[('a tener',500,2),('12, 13',900,2)],[('cierres',500,1),('anuales',800,1)]],big=1),'Entonces, bueno,','eso ha sido','*muy importante*','para nosotros'],
'B3':['Bueno, hoy en día',dict(say='tengo ocho propiedades bajo contrato',L=[[('tengo',500,1)],[('8',900,1)],[('propiedades',800,1),('bajo contrato,',500,2)]],big=1),'ya *una se cerró*'],
'B4':[dict(say='Catorce en un mes catorce reservas',L=[[('en un mes,',500,(1,4))],[('14',900,(0,1))],[('reservas',800,(4,6))]],big=1)],
'B5':['Hubo un mes que',dict(say='vendí nueve lotes a través de los anuncios',L=[[('vendí',500,1)],[('9 lotes',900,2)],[('a través de los',500,4),('anuncios',800,1)]],big=1),'y creo que fueron','en *dos semanas,*','por una promoción','que había sacado,','¿viste?','una *locura*'],
'B6':[dict(say='Este mes de agosto son cinco propiedades',L=[[('Este mes de agosto son',500,5)],[('5',900,1)],[('propiedades',800,1)]],big=1)],
'B7':['Comparamos el *Q1*','con el *Q1 del 25,*',dict(say='estamos hablando de un 78%',L=[[('estamos hablando de un',500,4)],[('78 %',900,1)]],big=1),'eso lo analizamos','el lunes'],
'B8':['Por hoy me siento','*segura*','y en *confianza*'],
'B9':['Estamos *felices,*','*contentos*','porque logramos','esa *estabilidad,*','ese *orden*','que nos impulsó','a empezar a *crecer*','como nosotros','queremos *crecer*'],
'C1':['No, no se lo piensen','*dos veces.*','O sea, van a trabajar','con *los mejores*'],
'C2':['No es lo que gastas','en la *inversión,*','sino cuánto te estás','*dejando de ganar*','si no haces','esa *inversión*'],
'C3':['Que tomen','la *decisión,*','es el camino','hacia donde va','el *mercado* hoy'],
'C4':['No les dé *susto,*','van a *vender más*'],
'C5':['Que lo *intente,*','que *pruebe,*','que deje de lado','los *miedos*','y que va a tener','*resultados*'],
'C6':['Que tomen *el paso*','y *pierdan el miedo*','porque yo estaba','en esa situación','hace *dos meses* atrás','y si no fuera','porque *me lancé*','y tomé *ese paso,*','no estuviera en','la situación','que estoy *hoy,*','que es algo que','no lo puedo','ni *describir*'],
}
num={'12':'doce','13':'trece','14':'catorce','8':'ocho','9':'nueve','5':'cinco'}
def nz(w):
    w=''.join(c for c in unicodedata.normalize('NFD',w.lower()) if c.isalnum()); return num.get(w,w)
def wav(p): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
V=wav(W+'voz_v2.wav'); h=160; nn=len(V)//h; E=20*np.log10(np.sqrt((V[:nn*h].reshape(nn,h)**2).mean(1))+1e-6)
def ancho(txt,s):
    w=0
    for i,p in enumerate(txt.split('*')):
        if p: w+=ImageFont.truetype(F%('ExtraBold' if i%2 else 'Medium'),200).getlength(p)/200*s - .03*s*len(p)
    return w

def silabas(x):
    D={'12':2,'13':2,'14':3,'8':2,'9':2,'5':2,'q1':2,'78%':8,'25':4}
    k=''.join(c for c in x.lower() if c.isalnum() or c=='%')
    if k in D: return D[k]
    k=''.join(c for c in unicodedata.normalize('NFD',k) if c.isalpha()); return max(1,len(re.findall(r'[iu]?[aeo]+[iuy]?|[iu]+',k)))
def alinea(ws,tm,e,p95,first):
    """programación dinámica cada 20 ms: duración por sílabas (sin contar pausas) + valle de energía en el borde + tiempo DTW como guía"""
    q=2; n=len(e)//q; x=e[:n*q].reshape(n,q).mean(1)-p95; hab=(x>-24).astype(float); cs=np.r_[0,np.cumsum(hab)]*.02
    sy=np.array([silabas(w) for w in ws],float); f0=int(first*50); fin=n-1
    while fin>0 and not hab[fin]: fin-=1
    rate=(cs[fin+1]-cs[f0])/sy.sum(); N=len(ws); INF=1e9
    bor=np.array([ (x[max(0,t-2):t+1].min()+8)/9 for t in range(n)]); bor=np.clip(bor,-2.2,1.2)
    C=np.full((N+1,n+1),INF); P=np.zeros((N+1,n+1),int); C[0,f0]=0
    for i in range(1,N+1):
        lo=f0 if i<N else fin+1; hi=n if i<N else fin+2
        esp=sy[i-1]*rate
        for t in range(max(lo,f0+i*3),min(hi,n+1)):
            a=np.arange(max(f0,t-90),t-2); du=cs[t]-cs[a]; r=np.log((du+.03)/(esp+.03))
            c=C[i-1,a]+2.2*r*r
            guia=(tm[i-1]-(a*.02+.65*(t-a)*.02)); c=c+.5*np.minimum((guia/.25)**2,6)
            if i<N: c=c+1.1*bor[t]
            k=int(c.argmin()); C[i,t]=c[k]; P[i,t]=a[k]
    t=int(C[N,:n+1].argmin()); o=[]
    for i in range(N,0,-1): t=P[i,t]; o.append(t)
    o=o[::-1]; r=[]
    for t in o:
        u=t
        while u<n-1 and x[u]<-20 and u-t<60: u+=1   # si cae en una pausa, el arranque es donde vuelve la voz
        r.append(u*.02)
    return r
subs=[];cards=[];planos=[];nombres=[];avisos=[];palabras=[]
for id,g in G.items():
    if g[0]['k']=='PL': planos.append(dict(id=id,pl=1,f=g[0]['f'],n=g[0]['n'])); continue
    f0=g[0]['f']; n=sum(t['n'] for t in g); t0=f0/FPS; d=n/FPS
    caras=[]
    for t in g:
        R=[[float(v) for v in l.split()] for l in open(W+f"caras/{t['i']:02d}.txt") if len(l.split())>=7]; R=np.array(R); caras.append(R)
        planos.append(dict(id=id,j=t['j'],f=t['f'],n=t['n'],ex=float(np.median(R[:,5])),ey=float(np.median(R[:,6])),win=int(t['k'].rstrip('23') in('pat','and','mat','ram','liu')),ini=int(t is g[0]),fin=int(t is g[-1])))
    R=np.vstack(caras); win=planos[-1]['win']; cx=540 if win else float(np.median(R[:,1])); chin=float(np.percentile(R[:,3],97)); ey=float(np.median(R[:,6])); chin+= (chin-ey)*(.02 if win else .045)
    # palabras de whisper con tiempo
    J=json.load(open(W+f'dtw/{id}.json',encoding='utf-8',errors='ignore')); w=[]
    for s in J['transcription']:
        for t in s['tokens']:
            x=t['text']
            if x.startswith('[_'): continue
            if x.startswith(' ') or not w: w.append([x.strip(),t['t_dtw']/100-.3])
            else: w[-1][0]+=x
    mine=[]
    for b in S[id]:
        for x in (b['say'] if isinstance(b,dict) else b.replace('*','')).split(): mine.append(x)
    A=[nz(x) for x in mine]; B=[nz(x[0]) for x in w]; tm=[None]*len(A)
    for a,b,k in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks():
        for i in range(k): tm[a+i]=w[b+i][1]
    if any(v is None for v in tm): avisos.append((id,[mine[i] for i,v in enumerate(tm) if v is None]))
    kn=[(-1,0.0)]+[(i,v) for i,v in enumerate(tm) if v is not None]+[(len(tm),d-.15)]
    tm=[v if v is not None else float(np.interp(i,[k[0] for k in kn],[k[1] for k in kn])) for i,v in enumerate(tm)]
    e=E[int(t0*100):int((t0+d)*100)]; p95=np.percentile(e,95); on=[i for i in range(len(e)-3) if e[i:i+3].min()>p95-22]; first=on[0]/100 if on else .05
    st=alinea(mine,tm,e,p95,first)
    for i,x in enumerate(mine): palabras.append((id,x,round(t0+st[i],2)))
    k=0; ev=[]
    for b in S[id]:
        m=len((b['say'] if isinstance(b,dict) else b.replace('*','')).split()); ev.append((b,k,m)); k+=m
    for q,(b,k,m) in enumerate(ev):
        a=f0+max(0,round((st[k]-.04)*FPS)); z=f0+(max(0,round((st[ev[q+1][1]]-.04)*FPS)) if q+1<len(ev) else n-1)
        if isinstance(b,dict):
            L=[];c=k
            for ln in b['L']:
                o=[]
                for tx,wt,nw in ln:
                    if isinstance(nw,tuple): i0=k+nw[0]
                    else: i0=c; c+=nw
                    o.append(dict(t=tx,w=wt,a=f0+max(0,round((st[i0]-.04)*FPS))))
                L.append(o)
            cards.append(dict(id=id,a=a,b=z,L=L,big=b['big'],top=round(chin+(22 if win else 60)),cx=540))
        else:
            s=58; wd=ancho(b,s); mx=720
            if wd>mx: s=s*mx/wd; wd=mx
            x=min(max(cx,82+wd/2),892-wd/2) if not win else 540
            subs.append(dict(id=id,a=a,b=z,t=b,s=round(s,1),x=round(x),y=round(chin+24+s*.55)))
    q=g[0]['q'].split(' ',1); nombres.append(dict(id=id,a=f0,b=f0+n,n=q[0],ap=q[1]))
tot=T[-1]['f']+T[-1]['n']
json.dump(dict(total=tot,planos=planos,subs=subs,cards=cards,nombres=nombres),open(os.environ['RECAP_DATA'],'w'),ensure_ascii=False,indent=0)
json.dump(palabras,open(W+'palabras.json','w'),ensure_ascii=False)
print('total',tot,tot/25,'sin tiempo directo:',avisos)
print('subs cortos (<8 cuadros):',[(s['id'],s['t'],s['b']-s['a']) for s in subs if s['b']-s['a']<8]); print('achicados:',[(s['t'],s['s']) for s in subs if s['s']<58]); print('y subs:',{s['id']:(s['x'],s['y']) for s in subs}); print('cards:',[(c['id'],c['a']/25,c['b']/25,c['top'],[[(o['t'],round(o['a']/25,2)) for o in l] for l in c['L']]) for c in cards])
for id in ('A3','B1','B9','C6'): print(id,[(s['t'],round(s['a']/25-G[id][0]['f']/25,2)) for s in subs if s['id']==id])
