"""ROC 11-12 — voz mejorada por Tomi: nivel y dinámica por toma, sin reductor ni EQ (base §3.2). -> ~/work-roc1112/voz_fin.wav"""
import json, os, re, subprocess, numpy as np
S = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(S); W = os.path.expanduser('~/work-roc1112')
SRC = f'{P}/VOZ/11-12 ROC voz mejorada (Tomi).wav'; OBJ = -13.0
def run(x, af):
    r = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-f', 'f32le', '-ar', '48000', '-ac', '1', '-i', '-', '-af', af, '-f', 'f32le', '-ar', '48000', '-ac', '1', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).copy()
def med(x):   # medido en estereo duplicado, como entra a la mezcla
    o = subprocess.run(['ffmpeg', '-nostdin', '-nostats', '-f', 'f32le', '-ar', '48000', '-ac', '1', '-i', '-', '-af', 'pan=stereo|c0=c0|c1=c0,ebur128=peak=true', '-f', 'null', '-'], input=x.astype(np.float32).tobytes(), capture_output=True).stderr.decode()
    return [float(re.findall(p, o)[-1]) for p in (r'I:\s+(-?[\d.]+)', r'LRA:\s+(-?[\d.]+)', r'Peak:\s+(-?[\d.]+)')]
def ag(x):
    r = lambda y: 20 * np.log10(np.sqrt((y ** 2).mean())); return r(run(x, 'highpass=f=3000')) - r(x)
x = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', SRC, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).copy()
B = [0, 147, 317, 558, 820, 1028]; out = np.zeros(1028 * 1600, np.float32); x = np.pad(x, (0, max(0, len(out) - len(x))))
for a, b in zip(B, B[1:]):
    y = x[a * 1600:b * 1600]; m0 = med(y); n = len(y); pad = np.concatenate([y, np.zeros(4800, np.float32)])
    z = run(pad * 10 ** ((-20 - m0[0]) / 20), 'highpass=f=70,acompressor=threshold=-26dB:ratio=2.2:attack=15:release=160:knee=6:makeup=1')
    z = z * 10 ** ((OBJ - med(z[:n])[0]) / 20)
    z = run(z, 'aresample=192000,acompressor=threshold=-9dB:ratio=4:attack=2:release=120:knee=4:detection=peak:makeup=1,aresample=48000')
    z = z * 10 ** ((OBJ - med(z[:n])[0]) / 20)
    z = run(z, 'aresample=192000,alimiter=limit=0.89:attack=5:release=150:level=disabled:latency=1,aresample=48000')[:n]
    out[a * 1600:a * 1600 + len(z)] = z
    print(a, b, 'antes', m0, 'despues', med(z), 'agudos %.1f -> %.1f' % (ag(y), ag(z)))
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'f32le', '-ar', '48000', '-ac', '1', '-i', '-', '-af', 'pan=stereo|c0=c0|c1=c0', '-c:a', 'pcm_f32le', f'{W}/voz_fin.wav'], input=out.tobytes(), check=True)
print('total', med(out))
