# parpadeo.py <mp4>: bloques que aparecen/desaparecen un solo cuadro (distintos de los dos vecinos, y los vecinos iguales entre si)
import subprocess,sys,numpy as np
W,H=135,240;b=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',sys.argv[1],'-vf',f'scale={W}:{H}:flags=area,format=rgb24','-f','rawvideo','-'],capture_output=True).stdout
v=np.frombuffer(b,np.uint8).reshape(-1,H,W,3).astype(np.int16);n=0
for i in range(1,len(v)-1):
    a=np.abs(v[i]-v[i-1]).max(2);c=np.abs(v[i]-v[i+1]).max(2);d=np.abs(v[i+1]-v[i-1]).max(2)
    m=(np.minimum(a,c)>45)&(d<np.minimum(a,c)*.4)
    if m.sum()>60: n+=1;ys,xs=np.where(m);print('cuadro',i,'px',m.sum(),'x',xs.min()*8,xs.max()*8,'y',ys.min()*8,ys.max()*8)
print(len(v),'cuadros, sospechosos:',n)
