# Voz CRUDA montada con los cortes del video aprobados (para Adobe Podcast): mismas posiciones que voz_final.wav, sin cadena,
# solo ganancia por toma a -16 LUFS, fundidos de 12/15 ms, WAV 48 kHz 24 bit con la duración exacta del video.
import json,subprocess,re
W='~/work-aal2611'; FPS=30
D='{CARPETA_CLIENTE}/01 REELS/12 DICIEMBRE/26-11 AAL Por qué Bariloche no se cae/VOZ/'
p=json.load(open(W+'/plan.json')); total=p['total']/FPS
SRC={k:f'{W}/wav/{k}.wav' for k in ('1014','voz','1016','1018')}
def lufs(f):
    o=subprocess.run(['ffmpeg','-nostats','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1])
G={k:-16-lufs(f) for k,f in SRC.items()}
ins=[];idx={}
for i,k in enumerate(SRC): ins+=['-i',SRC[k]]; idx[k]=i
fl=[];lab=[]
for j,(k,a,b,fr) in enumerate(p['parts']):
    fl.append(f"[{idx[k]}:a]aformat=channel_layouts=mono,atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b-a-0.015}:d=0.015,volume={G[k]:.2f}dB,adelay={round(fr/FPS*1000)}[p{j}]"); lab.append(f'[p{j}]')
fl.append(''.join(lab)+f"amix=inputs={len(lab)}:normalize=0,apad,atrim=0:{total},alimiter=limit=0.95:level=disabled[o]")
out=D+'26-11 AAL VOZ CRUDA MONTADA.wav'
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl),'-map','[o]','-ar','48000','-c:a','pcm_s24le',out],check=True)
print({k:round(v,1) for k,v in G.items()}); print(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out],capture_output=True,text=True).stdout.strip(), lufs(out))
