import os
import json,subprocess,re,numpy as np,wave
W=os.environ['RECAP_W']; T=json.load(open(W+'tl2.json')); SR=48000
s0={l.split('|')[0]:float(l.split('|')[2]) for l in open(W+'py/src.txt')}
L=lambda p,ac=1:np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
def lufs(y):
    r=subprocess.run(['ffmpeg','-nostdin','-hide_banner','-f','f32le','-ar','48000','-ac','1','-i','-','-af','apad=pad_dur=0.5,ebur128','-f','null','-'],input=y.astype(np.float32).tobytes(),capture_output=True).stderr.decode(); return float(re.findall(r'I:\s+(-?[\d.]+)',r)[-1])
A={k:L(W+f'vz/{k}.wav') for k in {t['k'] for t in T if t['k']!='PL'}}
N=T[-1]['f']+T[-1]['n']; out=np.zeros(N*1920,np.float32); ids={}
for t in T:
    if t['k']=='PL': continue
    a=int(round((t['a']-s0[t['k']])*SR)); n=min(t['n']*1920,int(round((t['b']-t['a'])*SR))); y=A[t['k']][a:a+n].copy()
    f=480; g=2400; y[:f]*=np.linspace(0,1,f); y[-g:]*=np.cos(np.linspace(0,np.pi/2,g)); o=t['f']*1920; out[o:o+len(y)]=y; ids.setdefault(t['id'],[o,0])[1]=o+t['n']*1920
for i,(o,e) in ids.items():
    l=lufs(out[o:e]); out[o:e]*=10**((-14-l)/20); ids[i]=(o,e,l)
raw=out.tobytes()
r=subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar','48000','-ac','1','-i','-','-af','aresample=192000,alimiter=limit=0.84:attack=5:release=150:level=disabled:latency=1,aresample=48000,pan=stereo|c0=c0|c1=c0,aformat=channel_layouts=stereo','-c:a','pcm_f32le',W+'voz_v2.wav'],input=raw)
z=L(W+'voz_v2.wav'); print('muestras',len(z),len(out)); print(' '.join(f'{i}:{l:.1f}->{lufs(z[o:e]):.1f}' for i,(o,e,l) in ids.items()))
