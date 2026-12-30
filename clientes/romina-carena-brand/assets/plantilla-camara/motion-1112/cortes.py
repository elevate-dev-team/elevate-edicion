"""ROC 11-12 — cortes de la estructura. Un tramo = [toma, entrada, salida] en segundos de la fuente (bordes medidos por energía).
IMG_8606 vino con la lente tapada: va en off sobre B-roll. Genera cortes.json, la voz cruda montada (VOZ/), voz.wav nivelada
por toma y los clips de Remotion. Uso: ~/venvs/align/bin/python cortes.py"""
import json, os, subprocess, wave, re
from concurrent.futures import ThreadPoolExecutor
import numpy as np
S = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(S); V = f'{P}/VIDEOS'; W = os.path.expanduser('~/work-roc1112')
PUB = os.path.expanduser('~/remotion-local/pub_roc1112/roc1112'); SRC = os.path.expanduser('~/remotion-local/src/roc1112')
for d in (PUB, SRC): os.makedirs(d, exist_ok=True)
STOCK = '{STOCK}'  # reemplazar por rutas.STOCK de ~/.claude/elevate/config.json
F = 30
FILES = {f[:4]: f for f in os.listdir(V) if not f.startswith('.')}
TRAMOS = [['23A6', 1.90, 6.80], ['FF0B', 0.60, 6.26], ['IMG_', 0.61, 5.97], ['IMG_', 6.35, 9.00],
          ['1D63', 0.58, 4.14], ['1D63', 4.37, 6.10], ['1D63', 6.41, 9.84],
          ['8BC4', 1.20, 3.76], ['8BC4', 3.89, 5.14], ['8BC4', 5.28, 8.40]]
seg = []; t = 0
for n, a, b in TRAMOS:
    fa, fb = round(a * F), round(b * F); seg.append(dict(toma=n, src0=fa / F, f0=t, f1=t + fb - fa)); t += fb - fa
TOTAL = t
def fr(i, s): return seg[i]['f0'] + round((s - seg[i]['src0']) * F)   # segundo de la fuente → cuadro del video
q1, q2, q3 = fr(2, 2.32), fr(2, 3.75), seg[3]['f0']; r1, r2 = seg[6]['f0'], fr(6, 7.85)
# [nombre, a, b, tipo, escala inicial, escala final, segundo de entrada en el clip]
C = [['23A6', seg[0]['f0'], fr(0, 4.96), 'cam', 1.04, 1.10, None], ['23A6', fr(0, 4.96), seg[0]['f1'], 'cam', 1.28, 1.32, None],
     ['FF0B', seg[1]['f0'], fr(1, 3.44), 'cam', 1.04, 1.10, None], ['FF0B', fr(1, 3.44), seg[1]['f1'], 'cam', 1.26, 1.32, None],
     ['sobre', seg[2]['f0'], q1, 'broll', 1.12, 1.18, 0], ['dinero', q1, q2, 'broll', 1.0, 1.06, 0],
     ['papeles', q2, q3, 'broll', 1.0, 1.08, 0], ['llave', q3, seg[3]['f1'], 'broll', 1.0, 1.08, 0],
     ['1D63', seg[4]['f0'], seg[4]['f1'], 'cam', 1.04, 1.12, None], ['1D63', seg[5]['f0'], seg[5]['f1'], 'cam', 1.28, 1.32, None],
     ['firma', r1, r2, 'broll', 1.0, 1.06, 0], ['1D63', r2, seg[6]['f1'], 'cam', 1.06, 1.12, None],
     ['8BC4', seg[7]['f0'], seg[7]['f1'], 'cam', 1.04, 1.09, None], ['8BC4', seg[8]['f0'], seg[8]['f1'], 'cam', 1.28, 1.30, None],
     ['8BC4', seg[9]['f0'], seg[9]['f1'], 'cam', 1.06, 1.14, None]]
for c in C:
    if c[6] is None:
        s = next(s for s in seg if s['f0'] <= c[1] < s['f1']); c[6] = s['src0'] + (c[1] - s['f0']) / F
assert C[0][1] == 0 and C[-1][2] == TOTAL and all(C[i][2] == C[i + 1][1] for i in range(len(C) - 1))
# ojos por cuadro (mediana 3 + media 5), fuente 720 → 1080
eyes = {}
for n, a, b, k, _, _, s0 in C:
    if k != 'cam': continue
    T = np.array([[float(x) for x in l.split()] for l in open(f'{W}/tr_{n}.txt') if len(l.split()) >= 7])
    ts = s0 + np.arange(b - a) / F; e = np.stack([np.interp(ts, T[:, 0], T[:, j]) for j in (5, 6)], 1) * 1.5
    p = np.pad(e, ((1, 1), (0, 0)), 'edge'); e = np.median(np.stack([p[:-2], p[1:-1], p[2:]]), 0)
    p = np.pad(e, ((2, 2), (0, 0)), 'edge'); e = sum(p[i:len(p) - 4 + i] for i in range(5)) / 5
    for i in range(b - a): eyes[str(a + i)] = [round(float(x), 1) for x in e[i]]
json.dump(dict(total=TOTAL, clips=C, eyes=eyes), open(f'{SRC}/data.json', 'w')); json.dump(dict(fps=F, frames=TOTAL, seg=seg), open(f'{S}/cortes.json', 'w'), indent=1)
def ff(*a): subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', *a], check=True)
ENC = ['-an', '-c:v', 'libx264', '-crf', '15', '-preset', 'fast', '-g', '15', '-pix_fmt', 'yuv420p']
def clip(out, src, ss, d, extra=''):
    ff('-ss', str(ss), '-t', str(d), '-i', src, '-vf', f'{extra}fps=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1', *ENC, f'{PUB}/{out}.mp4')
jobs = [(n, f'{V}/{FILES[n]}', 0, 60) for n in ('23A6', 'FF0B', '1D63', '8BC4')]
jobs += [('sobre', f'{V}/{FILES["37AF"]}', 1.35, 2.6, 'setpts=PTS/1.2,'), ('dinero', f'{STOCK}/DINERO 6.mp4', 9.0, 2.0),
         ('papeles', f'{STOCK}/FIRMA CONTRATOS.mp4', 2.0, 3.2), ('llave', f'{STOCK}/REAL STATE DINERO.mp4', 57.0, 3.4), ('firma', f'{STOCK}/FIRMA 3.mp4', 6.4, 1.7)]
with ThreadPoolExecutor(3) as ex: list(ex.map(lambda j: clip(*j), jobs))
# voz
def pcm(n):
    r = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', f'{V}/{FILES[n]}', '-vn', '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).copy()
def lufs(x):
    r = subprocess.run(['ffmpeg', '-nostdin', '-f', 'f32le', '-ar', '48000', '-ac', '1', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=x.astype(np.float32).tobytes(), capture_output=True).stderr.decode()
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
A = {n: pcm(n) for n in {s['toma'] for s in seg}}
def corte(s):
    n = (s['f1'] - s['f0']) * 1600; i = round(s['src0'] * 48000); x = A[s['toma']][i:i + n].copy(); x = np.pad(x, (0, n - len(x)))
    r = np.linspace(0, 1, 576); x[:576] *= r; x[-576:] *= r[::-1]; return x
partes = [corte(s) for s in seg]; cruda = np.concatenate(partes)
def save(x, path, *enc):
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'f32le', '-ar', '48000', '-ac', '1', '-i', '-', *enc, path], input=x.astype(np.float32).tobytes(), check=True)
save(cruda, f'{P}/VOZ/11-12 ROC voz cruda montada.wav', '-c:a', 'pcm_s24le')
g = {n: -17 - lufs(np.concatenate([p for p, s in zip(partes, seg) if s['toma'] == n])) for n in A}   # mono −17 = estéreo −14
niv = np.concatenate([p * 10 ** (g[s['toma']] / 20) for p, s in zip(partes, seg)])
save(niv, f'{PUB}/voz.wav', '-af', 'highpass=f=80,aresample=192000,alimiter=limit=0.84:attack=5:release=150:level=disabled:latency=1,aresample=48000,pan=stereo|c0=c0|c1=c0', '-c:a', 'pcm_s16le')
print('frames', TOTAL, round(TOTAL / F, 2), 's | ganancias', {k: round(v, 1) for k, v in g.items()})
for c in C: print(c)
