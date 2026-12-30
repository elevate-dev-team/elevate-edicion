import os
# arma tl.json y renderiza los segmentos (25 fps, cuadros exactos). uso: video.py plan | video.py seg <i>
import json,sys,os,math,subprocess
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from plan2 import P
W=os.environ['RECAP_W']; V=os.environ['RECAP_VIDEOS']
F={l.split('|')[0]:l.split('|')[1] for l in open(W+'py/src.txt')}
# verticales: x0,y0,ancho y punto de la cara (en 1080x1920)
VE={'BN':(0,500,620,(260,900)),'A0':(58,60,964,(540,850)),'A1':(0,500,620,(260,900)),'A3':(10,200,640,(330,590)),'A4':(460,300,600,(705,660)),
'A6':(0,280,600,(240,625)),'A8':(480,365,600,(870,715)),'B0':(60,100,982,(540,600)),'B1':(480,370,600,(840,725)),
'B6':(30,320,620,(335,690)),'B7':(20,260,640,(345,645)),'B8':(465,275,600,(720,632)),'B9':(0,290,610,(235,650)),
'C0':(80,250,900,(540,600)),'C2':(430,360,620,(745,725)),'C3':(8,440,600,(352,812)),'C4':(0,350,600,(280,725)),'C6':(480,450,600,(860,810))}
# videollamadas: x0,y0,w,h de la ventana del cliente y cara
VI={'pat':(1247,222,490,501,(1492,395)),'and':(1292,330,372,381,(1478,520)),'mat':(1258,336,388,397,(1445,560)),'ram':(709,232,503,515,(945,470)),'liu':(690,272,496,507,(955,560))}
WW,WH,WY=860,880,350
def tl():
    T=[]; f=0; pl=0
    for id,bl,k,rs,q in P:
        if k=='PL': T.append(dict(i=len(T),id=id,bl=bl,k=k,q=q,j=0,a=pl,b=0,f=f,n=rs)); f+=rs; pl+=rs; continue
        for j,(a,b) in enumerate(rs):
            n=math.ceil((b-a)*25-.15); T.append(dict(i=len(T),id=id,bl=bl,k=k,q=q,j=j,a=a,b=b,f=f,n=n)); f+=n
    json.dump(T,open(W+'tl2.json','w'),indent=0); print(len(T),'segmentos',f,'cuadros',f/25,'s'); return T
def mask():
    from PIL import Image,ImageDraw,ImageFilter
    s=3; m=Image.new('L',(WW*s,WH*s),0); ImageDraw.Draw(m).rounded_rectangle((0,0,WW*s-1,WH*s-1),44*s,fill=255); m.resize((WW,WH),Image.LANCZOS).save(W+'v/mask.png')
    b=Image.new('RGBA',(1080,1920),(0,0,0,0)); g=Image.new('RGBA',(1080*2,1920*2),(0,0,0,0)); x=(1080-WW)//2;y=WY
    ImageDraw.Draw(g).rounded_rectangle((x*2,y*2,(x+WW)*2,(y+WH)*2),88,outline=(214,228,245,215),width=5); g.resize((1080,1920),Image.LANCZOS).save(W+'v/borde.png')
def seg(t):
    if t['k']=='PL':
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',W+'placas.mp4','-vf',f"trim=start_frame={t['a']}:end_frame={t['a']+t['n']},setpts=N/25/TB,format=yuv420p",'-frames:v',str(t['n']),'-c:v','libx264','-preset','veryfast','-crf','14','-video_track_timescale','12800',W+f"seg3/{t['i']:02d}.mp4"],check=True); return
    p=V+F[t['k']]; ss=t['a']
    if t['k']=='mca': p=W+'v/mca_sdr.mov'; ss-=43
    z=1.1 if t['j']%2 else 1.0
    enc=['-frames:v',str(t['n']),'-an','-c:v','libx264','-preset','veryfast','-crf','16','-g','12','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-video_track_timescale','12800',W+f"seg3/{t['i']:02d}.mp4"]
    base=['ffmpeg','-nostdin','-v','error','-y','-ss',f'{ss:.3f}','-i',p]
    def z_(x,y,w,h,c): return (c[0]-(c[0]-x)/z, c[1]-(c[1]-y)/z, w/z, h/z)
    e=lambda v:int(round(v/2)*2)
    if t['k'] in ('pat','pat2','and','and2','and3','mat','mat2','ram','liu'):
        x,y,w,h,c=VI[t['k'].rstrip('23')]; x,y,w,h=z_(x,y,w,h,c)
        fc=(f"[0:v]fps=25,format=yuv420p,crop={e(w)}:{e(h)}:{e(x)}:{e(y)},split[p][q];[q]scale=270:480:force_original_aspect_ratio=increase,crop=270:480,gblur=sigma=22,scale=1080:1920,colorchannelmixer=rr=.42:gg=.50:bb=.64[bg];"
            f"[p]scale={WW}:{WH}:flags=lanczos,unsharp=5:5:0.5,format=rgba[w];[1:v]format=gray[m];[w][m]alphamerge[wa];[bg][wa]overlay={(1080-WW)//2}:{WY}[o];[o][2:v]overlay=0:0,format=yuv420p[v]")
        cmd=base+['-loop','1','-i',W+'v/mask.png','-loop','1','-i',W+'v/borde.png','-filter_complex',fc,'-map','[v]']+enc
    else:
        x,y,w,c=VE[t['id']]; h=w*16/9; x,y,w,h=z_(x,y,w,h,c)
        x=max(0,min(1080-w,x)); y=max(0,min(1920-h,y))
        cmd=base+['-vf',f'fps=25,scale=1080:1920,crop={e(w)}:{e(h)}:{e(x)}:{e(y)},scale=1080:1920:flags=lanczos,unsharp=5:5:0.4,setsar=1,format=yuv420p']+enc
    subprocess.run(cmd,check=True)
if sys.argv[1]=='plan': tl(); mask()
else: seg(json.load(open(W+'tl2.json'))[int(sys.argv[2])])
