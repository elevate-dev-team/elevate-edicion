import os
import json,subprocess,re,numpy as np,sys
W=os.environ['RECAP_W']; SR=48000; D=json.load(open(os.environ['RECAP_DATA'])); N=D['total']*1920
MU=os.environ['RECAP_MUSICA']
SL=os.environ['RECAP_SFX']; SA=os.environ['RECAP_SFX2']
def rd(p,af='anull'): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-af',af+',aformat=channel_layouts=stereo','-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
def lufs(y):
    r=subprocess.run(['ffmpeg','-nostdin','-hide_banner','-f','f32le','-ar','48000','-ac','2','-i','-','-af','ebur128=peak=true','-f','null','-'],input=y.astype(np.float32).tobytes(),capture_output=True).stderr.decode(); return float(re.findall(r'I:\s+(-?[\d.]+)',r)[-1]),float(re.findall(r'Peak:\s+(-?[\d.]+)',r)[-1])
def wr(p,y,af='anull'): subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar','48000','-ac','2','-i','-','-af',af+',aformat=channel_layouts=stereo','-c:a','pcm_f32le',p],input=y.astype(np.float32).tobytes())
P={p['id']:p for p in D['planos'] if p.get('pl')}; s=lambda f:f/25
# ---------- música por tramos
m=rd(MU); g=m.mean(1)
def afina(i,j):   # ajusta el punto de entrada por correlación de la forma de onda
    a=g[int((i-.35)*SR):int((i+.35)*SR)]; best=(-1,0)
    for d in range(-2400,2401,6):
        k=int(round((j-.35)*SR))+d; b=g[k:k+len(a)]; c=float((a*b).sum()/np.sqrt((a*a).sum()*(b*b).sum()))
        if c>best[0]: best=(c,d)
    return j+best[1]/SR,best
drop=s(P['PB']['f'])+.03
i1,j1,i2,j2=172.00,50.08,86.03,160.31
j1+=.015; j2+=.006; b1=b2="golpes alineados"; print('empalmes',round(j1,3),b1,round(j2,3),b2)
seg=[(125.67-drop,i1),(j1,i2),(j2,190.5)]; mus=np.zeros((N,2),np.float32); o=0; X=int(.03*SR)
for q,(a,b) in enumerate(seg):
    y=m[int(a*SR)-(X if q else 0):int(b*SR)+X].copy(); r=np.sin(np.linspace(0,np.pi/2,X*(2 if q else 1)))[:,None]
    y[:len(r)]*=r; e=np.cos(np.linspace(0,np.pi/2,2*X))[:,None]; y[-2*X:]*=e
    st=o-(X if q else 0); y=y[:N-st]; mus[st:st+len(y)]+=y; o+=int(b*SR)-int(a*SR)
print('acorde final en',round(o/SR-(190.5-186.2),2),'  "2027" en',round(s(P['PF']['f'])+2.65,2))
# nivela los tramos suaves/fuertes del tema (sin aplastar): media lenta
h=2400; rms=np.sqrt((mus[:N//h*h].reshape(-1,h,2)**2).mean((1,2)))+1e-6; db=20*np.log10(rms); k=np.ones(61)/61; ln=10*np.log10(np.convolve(np.pad(10**(db/10),30,'edge'),k,'valid'))
fin=int((o/SR-(190.5-186.0))*20); gan=np.clip(-14-ln,-9,5)*.8; gan[fin-20:]=gan[fin-20]
mus*=(10**(np.interp(np.arange(N),np.arange(len(gan))*h+h/2,gan)/20))[:,None]
eq=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-f','f32le','-ar','48000','-ac','2','-i','-','-af','equalizer=f=2200:t=o:w=1.6:g=-5,equalizer=f=350:t=o:w=1:g=-2','-f','f32le','-'],input=mus.tobytes(),capture_output=True).stdout,np.float32).reshape(-1,2)[:N]
v=rd(W+'voz_v2.wav')[:N]; hab=np.ones(N,bool)
for p in P.values(): hab[p['f']*1920:(p['f']+p['n'])*1920]=False
LV=lufs(v[hab])[0]; LE=lufs(eq[hab])[0]; LP=lufs(mus[~hab])[0]
BAJO=float(sys.argv[1]) if len(sys.argv)>1 else 12.5
gv=10**((LV-BAJO-LE)/20); gp=10**((-14.5-LP)/20)
# 0 = placa, 1 = hablan; la música baja 0,25 s antes de que hablen y vuelve al terminar
e=np.ones(N//480+1); 
for p in P.values():
    a,b=p['f']/25,s(p['f']+p['n']); t=np.arange(len(e))/100; e=np.minimum(e,1-np.clip(np.minimum((t-a+.10)/.18,(b-.02-t)/.28),0,1))
e=np.interp(np.arange(N),np.arange(len(e))*480,e)[:,None]
mm=eq*gv*e+mus*gp*(1-e)
print(f'voz {LV:.1f}  musica hablando {lufs(mm[hab])[0]:.1f}  en placas {lufs(mm[~hab])[0]:.1f}')
# ---------- efectos: el pico del archivo cae en el evento; nivel por los 200 ms más fuertes
F={'whoosh':SL+'whoosh slide.mp3','swipe':SL+'swipe swoosh.mp3','pop':SL+'pop.mp3','click':SL+'CLICK.mp3','check':SL+'check mark.mp3','riser':SL+'SFX- Riser Bell Reverse.mp3','shim':SA+'shimmer.wav','boom':SA+'logo_boom.wav','wl':SA+'whoosh_largo.wav','imp':SA+'impacto.wav','w2':SA+'whoosh.wav','tick':SA+'tick.wav'}
B={}
for n,p in F.items():
    y=rd(p,'highpass=f=45'); q=np.abs(y).max(1); 
    c=np.sqrt(np.convolve((y**2).mean(1),np.ones(9600)/9600,'valid')) if len(y)>9600 else np.array([np.sqrt((y**2).mean())]); B[n]=(y/c.max(),int(q.argmax()),20*np.log10(q.max()/c.max()))
    print(n,f'{len(y)/SR:.2f}s pico@{q.argmax()/SR:.2f} cresta {B[n][2]:.0f}')
sf=np.zeros((N,2),np.float32); C=[]
def put(n,t,db,mx=2.6):
    y,k,cr=B[n]; pre=min(k,int(.9*SR)); y=y[k-pre:k+int(mx*SR)].copy(); f=min(len(y),int(.25*SR)); y[-f:]*=np.linspace(1,0,f)[:,None]; y[:240]*=np.linspace(0,1,240)[:,None]
    db=min(db,-7-cr); st=int(t*SR)-pre
    if st<0: y=y[-st:]; st=0
    y=y[:N-st]; sf[st:st+len(y)]+=y*10**(db/20); C.append((round(t,2),n))
f=s(P['PI']['f']); put('wl',f+.55,-23); put('boom',f+1.35,-18,2.4); put('shim',f+1.6,-26); put('pop',f+1.7,-24); put('w2',f+1.98,-25)
for i in ('PA','PB','PC'):
    f=s(P[i]['f']); put('whoosh',f+.02,-20); put('shim',f+.45,-28)
put('imp',s(P['PA']['f'])+.42,-20,1.8); put('imp',s(P['PB']['f'])+.30,-19,1.8); put('imp',s(P['PC']['f'])+.80,-20,1.8)
f=s(P['PF']['f']); put('wl',f+.45,-24); put('boom',f+1.3,-19,2.4); put('w2',f+2.3,-25); put('imp',f+2.75,-18); put('shim',f+2.9,-26)
ini=[n['a'] for n in D['nombres']]
for q,a in enumerate(ini): put('whoosh' if q%2 else 'swipe',s(a),-25,.5); put('pop',s(a)+.24,-27,.5)
for p in D['planos']:
    if p.get('ini')==1 and False: pass
fines=[n['b'] for n in D['nombres']]
for b in fines:
    if b not in ini and b not in [p['f'] for p in P.values()]: put('w2',s(b),-25)
for c in D['cards']:
    put('w2',s(c['a'])+.06,-27,.6)
    for l in c['L']:
        for w in l:
            if w['w']==900: put('pop',s(w['a'])+.10,-21,.5); put('shim',s(w['a'])+.12,-28,1.6)
            elif w['w']==800: put('click',s(w['a'])+.06,-29,.3)
            if w['t']=='78 %':
                for z in np.arange(0,.5,.07): put('tick',s(w['a'])+z,-33,.1)
acc=0
for x in D['subs']:   # golpe suave en los bloques que son todo palabra clave
    if x['t'].startswith('*') and x['t'].count('*')==2 and x['t'].endswith('*') and x['a']-acc>30: put('click',s(x['a'])+.06,-31,.3); acc=x['a']
print(len(C),'efectos')
mix=v+mm+sf
lo,hi=-6.,6.
for _ in range(7):
    gd=(lo+hi)/2; wr(W+'mez/master.wav',mix,f'volume={gd}dB,aresample=192000,alimiter=limit=0.83:attack=5:release=150:level=disabled:latency=1,aresample=48000'); L,PK=lufs(rd(W+'mez/master.wav'))
    if L<-11: lo=gd
    else: hi=gd
print(f'ganancia {gd:.2f}  master {L} LUFS  pico {PK} dBTP  muestras {len(rd(W+"mez/master.wav"))} de {N}')
wr(W+'mez/musica.wav',mm); wr(W+'mez/sfx.wav',sf)
r=lambda y:20*np.log10(np.sqrt((y**2).mean())+1e-9)
print('por tramo  id: voz / musica / sfx (dB rms)'); print(' '.join(f"{n['id']}:{r(v[n['a']*1920:n['b']*1920]):.0f}/{r(mm[n['a']*1920:n['b']*1920]):.0f}/{r(sf[n['a']*1920:n['b']*1920]):.0f}" for n in D['nombres']))
