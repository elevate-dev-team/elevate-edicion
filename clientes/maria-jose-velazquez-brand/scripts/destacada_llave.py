import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
src, out = sys.argv[1], sys.argv[2]
base = np.asarray(Image.open(src).convert('RGB')).astype(float)
S=2; W=1080*S
cx, cy, R = 519.5*S, 539.5*S, 253.5*S
# 1) fondo: tapar el disco original con el azul del centro
yy, xx = np.mgrid[0:1080, 0:1080]
hole = (xx-519.5)**2+(yy-539.5)**2 < 268**2
base[hole] = [33,60,141]
# 2) máscara: disco con la llave calada
m = Image.new('L',(W,W),0); d = ImageDraw.Draw(m)
d.ellipse([cx-R,cy-R,cx+R,cy+R], fill=255)
k = Image.new('L',(W,W),0); kd = ImageDraw.Draw(k)
# llave horizontal centrada, después se rota -45°
u = 1.22*S
bx, by, br = cx-105*u, cy, 72*u          # cabeza
kd.ellipse([bx-br,by-br,bx+br,by+br], fill=255)
sh = 19*u                                # mitad del grosor del vástago
kd.rounded_rectangle([bx+40*u, by-sh, cx+170*u, by+sh], radius=6*u, fill=255)
# dientes
kd.rectangle([cx+95*u, by+sh-2*u, cx+125*u, by+sh+38*u], fill=255)
kd.rectangle([cx+138*u, by+sh-2*u, cx+170*u, by+sh+56*u], fill=255)
# agujero de la cabeza (vuelve a ser cobre)
hr = 26*u
kd.ellipse([bx-hr-12*u,by-hr,bx+hr-12*u,by+hr], fill=0)
k = k.rotate(45, resample=Image.BICUBIC, center=(cx,cy))
mask = np.asarray(m).astype(float)/255 * (1-np.asarray(k).astype(float)/255)
mask = np.asarray(Image.fromarray((mask*255).astype('uint8')).resize((1080,1080),Image.LANCZOS)).astype(float)/255
# 3) cobre: degradé diagonal medido en 03-info
t = ((xx+yy) - 950)/1.0
peak, ul, lr = np.array([255,162,140]), np.array([255,126,102]), np.array([205,93,89])
a = np.clip(-t/260,0,1)[...,None]; b = np.clip(t/400,0,1)[...,None]
cop = peak*(1-a-b) + ul*a + lr*b
# cepillado fino
rng = np.random.default_rng(3)
n = Image.fromarray((rng.normal(128,40,(1080,1080))).clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))
n = n.rotate(30).filter(ImageFilter.BoxBlur(0))
cop += ((np.asarray(n).astype(float)-128)/128*6)[...,None]
# 4) bisel: luz desde arriba a la izquierda
mb = np.asarray(Image.fromarray((mask*255).astype('uint8')).filter(ImageFilter.GaussianBlur(4))).astype(float)/255
gy, gx = np.gradient(mb)
shade = (-gx*0.7 - gy*0.7)
cop += (np.clip(shade,0,None)*900)[...,None]*np.array([1,0.85,0.8]) - (np.clip(-shade,0,None)*700)[...,None]*np.array([0.5,0.6,0.6])
cop = cop.clip(0,255)
outp = base*(1-mask[...,None]) + cop*mask[...,None]
Image.fromarray(outp.clip(0,255).astype('uint8')).save(out)
