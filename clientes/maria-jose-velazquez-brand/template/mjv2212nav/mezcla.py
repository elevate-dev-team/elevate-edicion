# MJV 22-12 carrusel Navidad — música (Mixkit 862, 110 BPM) + SFX por placa. Uso: python mezcla.py <sfx_dir> <862.mp3> <dir_salida>
import sys,subprocess,numpy as np,soundfile as sf
SR,FPS,P=48000,30,60/110
sfx,mus,out=sys.argv[1:4]
fb=lambda b:int(b*P*FPS+.5)
FR=[fb(16),fb(32),fb(25.5)]; INI=[59,75,211]          # tiempo del tema donde arranca cada placa
marcas=[fb(4+i*2 if i<8 else 12+i) for i in range(16)]
ev=[
 [(4+i*5,'pop',-10) for i in range(5)]+[(fb(2)+3,'swoosh',-9),(fb(3)+3,'swoosh',-9),(fb(4.5)+3,'click',-1)],
 [(m+3,'click',-1) for m in marcas]+[(m+4,'pop',-10) for m in marcas]+[(fb(28)+3,'success',-9),(fb(28),'whoosh',-9)],
 [(fb(1)+3,'swoosh',-9),(fb(2)+2,'click',-1),(fb(2)+7,'click',-3),(fb(3),'click',0),(fb(4)+5,'whoosh',-8),*[(fb(5)+i*4,'pop',-11) for i in range(5)],
  (fb(8)+2,'success',-10),(fb(8),'whoosh',-9),(fb(9)+3,'swoosh',-11),(fb(12)+8,'wslide',-10),(fb(24),'ding',-8)],
]
raw=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',mus,'-ar',str(SR),'-ac','2','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
for k in range(3):
    n=int(FR[k]/FPS*SR); a=int((.511+INI[k]*P)*SR)
    mix=np.zeros((n,2),np.float32); m=raw[a:a+n]*10**(-5/20); mix[:len(m)]=m
    q=int(.006*SR); mix[:q]*=np.linspace(0,1,q)[:,None]
    mm=mix.copy()
    for fr,s,db in ev[k]:
        x,sr=sf.read(f'{sfx}/{s}.wav',dtype='float32'); assert sr==SR,(s,sr)
        if x.ndim==1:x=np.stack([x,x],1)
        pk=np.abs(x).max(1).argmax(); x=x*10**(db/20)/np.abs(x).max()
        st=int(fr/FPS*SR)-pk; lo,hi=max(0,st),min(n,st+len(x)); mix[lo:hi]+=x[lo-st:hi-st]
        w=slice(max(0,int(fr/FPS*SR)-2400),int(fr/FPS*SR)+4800); rm=lambda z:20*np.log10(np.sqrt((z**2).mean())+1e-9)
        print(k+1,fr,s,f'SFX-música {rm((mix-mm)[w])-rm(mm[w]):+.1f}')
    e=int((.03 if k<2 else .25)*SR); mix[-e:]*=np.linspace(1,0,e)[:,None]
    sf.write(f'{out}/a{k+1}.wav',mix,SR,subtype='FLOAT')
