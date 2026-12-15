import json,subprocess,re
W='~/work-aal2611'; FPS=30
p=json.load(open(W+'/plan.json')); total=p['total']/FPS
SRC={'1014':W+'/wav/1014_proc.wav','voz':W+'/wav/voz_proc2.wav','1016':W+'/wav/1016_proc.wav','1018':W+'/wav/1018_proc.wav'}
OFF={'voz':0.035}; G={'voz':0.7}
def med(f,a=None,b=None):
    t=['-ss',str(a),'-to',str(b)] if a is not None else []
    o=subprocess.run(['ffmpeg','-nostats',*t,'-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1]),float(re.findall(r'Peak:\s+(-?[\d.]+)',o)[-1])
ins=[];idx={}
for i,k in enumerate(SRC): ins+=['-i',SRC[k]]; idx[k]=i
fl=[];lab=[]
for j,(k,a,b,fr) in enumerate(p['parts']):
    o=OFF.get(k,0)
    fl.append(f"[{idx[k]}:a]atrim={a+o}:{b+o},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b-a-0.015}:d=0.015,volume={G.get(k,0)}dB,adelay={round(fr/FPS*1000)}[p{j}]"); lab.append(f'[p{j}]')
fl.append(''.join(lab)+f"amix=inputs={len(lab)}:normalize=0,apad,atrim=0:{total}[o]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','[o]','-c:a','pcm_f32le',W+'/voz_final.wav'],check=True)
for nm,a,b in (('hook',0,p['hookF']/FPS),('cuerpo',p['hookF']/FPS,p['vozF']/FPS),('consejo',p['vozF']/FPS,p['c2']/FPS),('cta',p['c2']/FPS,total)):
    print(nm,med(W+'/voz_final.wav',a,b))
subprocess.run(['ffmpeg','-v','error','-y','-i',W+'/voz_final.wav','-ac','1','-ar','16000','-c:a','pcm_s16le',W+'/voz_final16k.wav'],check=True)
