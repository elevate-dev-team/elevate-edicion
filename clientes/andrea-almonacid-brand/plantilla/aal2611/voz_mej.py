# Voz mejorada de Tomi (Adobe Podcast, 0 ms de desfase con la cruda montada). Hook, consejo y CTA con voz_cadena.py mejorada;
# el cuerpo (VO ya comprimida de origen) con cadena suave: highpass, EQ de caja, compresor 1,8:1, ganancia y limitador lento
# sobremuestreado (con la cadena estándar el limitador trabajaba 6,4 dB). Se arma voz_final.wav y se compensa el retardo medido.
import sys,subprocess,re,json,numpy as np
W='~/work-aal2611'; SRC=sys.argv[1]
p=json.load(open(W+'/plan.json')); a,b=p['hookF']/30,p['vozF']/30; total=p['total']/30
def ff(*x): subprocess.run(['ffmpeg','-v','error','-y',*x],check=True)
def lufs(f,s=None,e=None):
    t=['-ss',str(s),'-to',str(e)] if s is not None else []
    o=subprocess.run(['ffmpeg','-nostats',*t,'-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1]),float(re.findall(r'Peak:\s+(-?[\d.]+)',o)[-1])
ff('-i',SRC,'-ss',str(a),'-to',str(b),'-c:a','pcm_f32le',W+'/wav/cuerpo_mej.wav')
I0,_=lufs(W+'/wav/cuerpo_mej.wav')
ch=(f"volume={-20-I0:.2f}dB,highpass=f=80,equalizer=f=300:t=o:w=1:g=-2,"
    "acompressor=threshold=-24dB:ratio=1.8:attack=20:release=200:knee=6:makeup=1")
ff('-i',W+'/wav/cuerpo_mej.wav','-af',ch,'-c:a','pcm_f32le',W+'/wav/cuerpo_c.wav')
I1,_=lufs(W+'/wav/cuerpo_c.wav')
lim="aresample=192000,alimiter=limit=0.89:attack=5:release=150:level=disabled,aresample=48000"
ff('-i',W+'/wav/cuerpo_c.wav','-af',f"volume={-12.3-I1:.2f}dB,{lim}",'-c:a','pcm_f32le',W+'/wav/cuerpo_l.wav')
I2,pk=lufs(W+'/wav/cuerpo_l.wav')
ff('-i',W+'/wav/cuerpo_l.wav','-af',f"volume={-12.3-I2:.2f}dB,{lim}",'-c:a','pcm_f32le',W+'/wav/cuerpo_p.wav')
# reducción del limitador: diferencia de pico/RMS entre antes y después
x=lambda f: np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
pre=x(W+'/wav/cuerpo_c.wav')*10**((-12.3-I1)/20); post=x(W+'/wav/cuerpo_p.wav')
print('cuerpo',I0,'→',lufs(W+'/wav/cuerpo_p.wav'),'· limitador', round(20*np.log10(np.abs(pre).max()/max(1e-9,np.abs(post).max())),1),'dB')
# retardo de la cadena por correlación de envolventes
def env(v): h=48; n=len(v)//h; e=np.sqrt((v[:n*h].reshape(n,h)**2).mean(1)); return e-e.mean()
e0,e1=env(x(W+'/wav/cuerpo_mej.wav')),env(post); n=min(len(e0),len(e1))
d=max(range(0,30),key=lambda k: np.dot(e0[:n-k],e1[k:n])); print('retardo cuerpo',d,'ms')
# montar: tramos de voz_mej_proc (ya compensados por voz_cadena) + cuerpo compensado, con fundidos de 10 ms
fl=(f"[0:a]atrim=0:{a},asetpts=PTS-STARTPTS,afade=t=out:st={a-0.01}:d=0.01[h];"
    f"[1:a]atrim={d/1000}:{d/1000+b-a},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={b-a-0.01}:d=0.01,adelay={int(a*1000)}[c];"
    f"[0:a]atrim={b}:{total},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,adelay={int(b*1000)}[r];"
    f"[h][c][r]amix=inputs=3:normalize=0,apad,atrim=0:{total}[o]")
ff('-i',W+'/wav/voz_mej_proc.wav','-i',W+'/wav/cuerpo_p.wav','-filter_complex',fl,'-map','[o]','-c:a','pcm_f32le',W+'/voz_final.wav')
for nm,s,e in (('hook',0,a),('cuerpo',a,b),('consejo',b,p['c2']/30),('cta',p['c2']/30,total)): print(nm,lufs(W+'/voz_final.wav',s,e))
