# Plantilla de portada de ORGÁNICO de AAL (paisaje del tema + degradé negro→rojo + lockup con caja roja). Para reusarla: cambiar P (carpeta PORTADA), la foto, DY (cuánto se baja la foto), TEXT_BOTTOM y los textos de L1/L2/L3; medir con portadas-reels/scripts/medir_texto.py.
# Portada AAL 26-11 v2 (pedido de Tomi 15-12): solo el paisaje (Pexels 29663342, lago Nahuel Huapi con el cerro nevado, nítido),
# sin Andrea; degradé negro→rojo arriba como las portadas de Gentile y lockup en el cielo, arriba del cerro. Modos: guias | solotexto
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
F='~/remotion-local/pub_aal2611/fonts/'
W,H=1080,1920; ROJO=(219,27,46); WHITE=(255,255,255); NEG=(12,12,14)
MODE=sys.argv[1] if len(sys.argv)>1 else ''
P='{CARPETA_CLIENTE}/01 REELS/12 DICIEMBRE/26-11 AAL Por qué Bariloche no se cae/PORTADA/'
TEXT_BOTTOM=862          # el pico del cerro queda en y≈935
A=lambda im: np.asarray(im,np.float32); yy,xx=np.mgrid[0:H,0:W]
src=Image.open(P+'BARILOCHE 1 lago y cerro nevado.png').convert('RGB').resize((W,H))
# foto bajada 220 px para que el cerro quede debajo del lockup dentro del cuadrado; arriba se estira el cielo liso
DY=220; img=Image.new('RGB',(W,H)); img.paste(src.crop((0,0,W,40)).resize((W,DY+40)),(0,0)); img.paste(src.crop((0,0,W,H-DY)),(0,DY))
img=ImageEnhance.Contrast(ImageEnhance.Color(img).enhance(1.06)).enhance(1.04)
bg=A(img)
top_n=np.clip(1-yy/600,0,1)**1.3*0.85
red=np.exp(-((yy-700)/260)**2)*0.5*np.clip(1-np.abs(xx-540)/900,0.4,1)
for gr,col in ((red,ROJO),(top_n,NEG)): bg=bg*(1-gr[...,None])+np.array(col,np.float32)*gr[...,None]
bot=np.clip((yy-1500)/420,0,1)**1.2*0.7; bg=bg*(1-bot[...,None])+np.array(NEG,np.float32)*bot[...,None]
img=Image.fromarray(np.clip(bg,0,255).astype(np.uint8)).convert('RGBA')
SH=0.19
def line(parts,tr=-0.02,italic=False):
    fs=[(t,ImageFont.truetype(F+fn,sz),c,sz) for t,fn,sz,c in parts]
    tw=sum(sum(f.getlength(ch) for ch in t)+tr*sz*(len(t)-1) for t,f,c,sz in fs)
    asc=max(f.getmetrics()[0] for _,f,_,_ in fs)
    im=Image.new('RGBA',(int(tw)+200,480),(0,0,0,0)); d=ImageDraw.Draw(im); x=60
    for t,f,c,sz in fs:
        for ch in t: d.text((x,80+asc),ch,font=f,fill=c,anchor='ls'); x+=f.getlength(ch)+tr*sz
    if italic: im=im.transform(im.size,Image.AFFINE,(1,SH,-SH*(80+asc),0,1,0),Image.BICUBIC)
    return im.crop(im.getbbox())
L1=line([('¿Por qué','AcuminPro-Medium.otf',82,WHITE)])
L2=line([('BARILOCHE','AcuminPro-UltraBlack.otf',134,WHITE)],tr=-0.025,italic=True)
L3=line([('NO SE CAE?','AcuminPro-UltraBlack.otf',112,WHITE)],tr=-0.02,italic=True)
pad=(30,18); box=Image.new('RGBA',(L3.width+2*pad[0],L3.height+2*pad[1]+4),ROJO+(245,)); box.alpha_composite(L3,(pad[0],pad[1]+2))
y1=-L1.height-8; y2=0; y3=L2.height+20
shift=TEXT_BOTTOM-(y3+box.height)
block=Image.new('RGBA',(W,H),(0,0,0,0))
for sp,y in ((L1,y1),(L2,y2),(box,y3)): block.alpha_composite(sp,(int(540-sp.width/2),int(y+shift)))
a=block.split()[3].point(lambda v:int(v*0.6)); s=Image.new('RGBA',(W,H),(0,0,0,0)); s.putalpha(a); s=s.filter(ImageFilter.GaussianBlur(14))
txt=Image.new('RGBA',(W,H),(0,0,0,0)); txt.alpha_composite(s,(0,7)); txt.alpha_composite(block)
if MODE=='solotexto':
    o=Image.new('RGBA',(W,H),(0,0,0,255)); o.alpha_composite(txt); o.convert('RGB').save('solo_texto.png'); sys.exit()
img.alpha_composite(txt)
if MODE=='guias':
    d=ImageDraw.Draw(img); d.rectangle((0,420,1079,1500),outline=(0,255,0,255),width=4); img.convert('RGB').save('guias.jpg',quality=92); sys.exit()
img.convert('RGB').save(P+'26-11 AAL Por qué Bariloche no se cae.jpg',quality=95); print('ok')
