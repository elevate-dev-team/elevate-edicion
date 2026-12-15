# Mezcla AAL 26-11: voz final + Gimme that Groove (112,0 BPM medidos; tema desde 4,287 s = video 0, así los cortes del stock
# caen en tiempo) a -16 dB bajo la voz (-17 en el hook) con hueco de EQ, SFX con el pico en el evento, master -11 LUFS / <= -1 dBTP.
import json, subprocess, re
W='~/work-aal2611'; FPS=30
M='{CARPETA_CLIENTE}/01 REELS/12 DICIEMBRE/26-11 AAL Por qué Bariloche no se cae/MUSICA/Gimme that Groove (Mixkit 872).mp3'
d=json.load(open('~/remotion-local/src/aal2611/data.json')); p=json.load(open(W+'/plan.json'))
total=d['total']/FPS; hookT=p['hookF']/FPS; vozT=p['vozF']/FPS
def ff(*a): subprocess.run(['ffmpeg','-v','error','-y',*a],check=True)
def lufs(f,a=None,b=None):
    t=['-ss',str(a),'-to',str(b)] if a is not None else []
    o=subprocess.run(['ffmpeg','-nostats',*t,'-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+)',o)[-1])
O=4.287
ff('-ss',str(O),'-t',str(total+0.5),'-i',M,'-ac','2','-ar','48000','-af','equalizer=f=2200:t=o:w=1.6:g=-5,equalizer=f=350:t=o:w=1:g=-2','-c:a','pcm_f32le',W+'/wav/mus_eq.wav')
vh,_=lufs(W+'/voz_final.wav',0,hookT); vb,_=lufs(W+'/voz_final.wav',hookT,total)
mh,_=lufs(W+'/wav/mus_eq.wav',0,hookT); mb,_=lufs(W+'/wav/mus_eq.wav',hookT,total)
gh=(vh-17)-mh; gb=(vb-16)-mb
a,b=10**(gh/20),10**(gb/20)
vol=f"volume='if(lt(t,{hookT-0.3:.3f}),{a:.4f},if(lt(t,{hookT:.3f}),{a:.4f}+({b:.4f}-{a:.4f})*(t-{hookT-0.3:.3f})/0.3,{b:.4f}))':eval=frame"
ff('-i',W+'/wav/mus_eq.wav','-af',f"{vol},afade=t=in:d=0.05,afade=t=out:st={total-0.5:.3f}:d=0.5,atrim=0:{total}",'-c:a','pcm_f32le',W+'/wav/mus.wav')
SF={'whoosh':('whoosh_slide',0.34,-7),'zb':('swipe_swoosh',0.32,-15),'pop':('pop',0.15,-13),'click':('click-mouse',0.09,-16),
    'check':('check_mark',0.38,-15),'riser':('SFX__Riser_Bell_Reverse',5.74,-14),'stamp':('stamp',0.71,-15)}
T=d['titles']; ev=[]
W_=lambda n,i: T[n]['a']+T[n]['w'][i]
ev.append(('whoosh',0.05))
for c in d['whips']: ev.append(('whoosh',c/FPS))
for c in d['clips']:
    if c[1]>0 and c[1] not in d['whips']: ev.append(('zb',c[1]/FPS))
for n,t in T.items(): ev.append(('pop',t['a']+0.1))
# barridos y revelados de cada título
for n,i in (('TTRANQ',3),('TOPORT',2),('TPORQUE',3),('TR1',3),('TLIMITE',3),('TR3',3),('TVIVIENDA',5),('TUBIC',1),('TCONSEJO',2),('TAHORA',3),('TCTA',3)):
    ev.append(('pop',W_(n,i)+0.12))
# íconos que entran
for n,i in (('TRODEADOS',1),('TRODEADOS',2),('TRODEADOS',3),('TTEMP',1),('TTEMP',4),('TVIVIR',1),('TVIVIR',3)): ev.append(('click',W_(n,i)))
ev.append(('stamp',W_('TLIMITE',3)+0.33))           # casita que choca contra el límite
for k in range(0,10,3): ev.append(('click',W_('TVIVIENDA',1)+(T['TVIVIENDA']['w'][3]-T['TVIVIENDA']['w'][1])*k/10+0.05))
ev.append(('check',W_('TR2',3)))                     # aro completo: TODO EL AÑO
ev.append(('riser',hookT))                           # sube hasta el ¿Por qué Bariloche?
for r in ('r1','r2','r3'): ev.append(('pop',d['razones'][r][0]+0.15))
ev=sorted(e for e in ev if 0<=e[1]<total)
ins=['-i',W+'/voz_final.wav','-i',W+'/wav/mus.wav']; fl=['[0:a]aformat=channel_layouts=stereo[v]','[1:a]anull[m]']
for k,(n,t) in enumerate(ev):
    fn,pk,g=SF[n]; st=max(0,t-pk); cut=max(0,pk-t)
    ins+=['-i',f'{W}/sfx/{fn}.wav']
    fl.append(f"[{k+2}:a]atrim={cut:.3f},asetpts=PTS-STARTPTS,volume={g}dB,adelay={int(st*1000)}|{int(st*1000)}[s{k}]")
fl.append('[v][m]'+''.join(f'[s{k}]' for k in range(len(ev)))+f"amix=inputs={len(ev)+2}:normalize=0,atrim=0:{total}[o]")
open(W+'/mix_fc.txt','w').write(';'.join(fl))
ff(*ins,'-/filter_complex',W+'/mix_fc.txt','-map','[o]','-c:a','pcm_f32le',W+'/wav/premix.wav')
I,_=lufs(W+'/wav/premix.wav'); g=-11-I+0.3
ff('-i',W+'/wav/premix.wav','-af',f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.84:attack=5:release=150:level=disabled,aresample=48000','-ar','48000','-c:a','pcm_f32le',W+'/wav/mix.wav')
I2,_=lufs(W+'/wav/mix.wav'); ff('-i',W+'/wav/mix.wav','-af',f'volume={-11-I2:.2f}dB','-c:a','pcm_s24le','~/remotion-local/pub_aal2611/aal2611/mix.wav')
print('ganancia música hook',round(gh,1),'resto',round(gb,1),'|',len(ev),'SFX')
for nm,a_,b_ in (('hook',0,hookT),('cuerpo',hookT,vozT),('consejo',vozT,p['c2']/FPS),('cta',p['c2']/FPS,total)):
    print(nm,'voz',lufs(W+'/voz_final.wav',a_,b_)[0],'música',lufs(W+'/wav/mus.wav',a_,b_)[0])
print('master',lufs('~/remotion-local/pub_aal2611/aal2611/mix.wav'))
