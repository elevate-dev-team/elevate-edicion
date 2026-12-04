"""ROC 15-12 — cortes de la estructura (de 10-11): silencios ≥ 0,18 s fuera (0,03 de cola / 0,03 antes de la palabra),
cada toma entra 0,03 s antes de la voz y sale 0,04 s después. Tomas recortadas por palabras (7566 solo la 1.ª frase).
EXPORT=1 → ~/work-roc1512/montaje.mov + VOZ/15-12 ROC voz cruda montada.wav"""
import json, math, subprocess, os, wave
import numpy as np
S = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(S); V = f'{P}/VIDEOS'; W = os.path.expanduser('~/work-roc1512')
# toma, primera palabra, última palabra (índices de la alineación, incluidos)
ORDEN = [('7566', 0, 8), ('7567', 0, None), ('7569', 0, None), ('7570', 0, None), ('7571', 0, None), ('7573', 0, None)]
OFF = {'7570', '7571'}  # tomas en off (lente tapada): ahí se corta todo silencio ≥ 0,18; a cámara solo ≥ 0,22 (un salto por 0,15 s no vale)
F = 30; MIN = 0.18; COLA = 0.03; PRE = 0.03
def env(n):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{W}/wav/{n}_16k.wav', '-af', 'highpass=f=200,lowpass=f=4000', '-c:a', 'pcm_s16le', f'{W}/tr/b_{n}.wav'], check=True)
    w = wave.open(f'{W}/tr/b_{n}.wav'); d = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
    st = 160; k = len(d) // st; r = np.sqrt((d[:k * st].reshape(k, st) ** 2).mean(1)); return 20 * np.log10(r + 1e-9)
raw = []; words = []
for n, i0, i1 in ORDEN:
    a = json.load(open(f'{W}/tr/al{n}.json')); a = a[i0:(i1 + 1 if i1 is not None else None)]; db = env(n)
    j0, j1 = int((a[0]['s'] - 0.3) * 100), min(len(db), int((a[-1]['e'] + 0.5) * 100))
    loc = np.sort(db[max(0, j0):j1]); fl = loc[len(loc) // 10]; pk = loc[int(len(loc) * 0.9)]
    v = db > fl + 0.45 * (pk - fl)
    rng = range(max(0, j0), j1); s = next(i for i in rng if v[i]) / 100; e = (max(i for i in rng if v[i]) + 1) / 100
    # no pasar de la última palabra elegida (7566 sigue hablando)
    if i1 is not None: e = min(e, a[-1]['e'] + 0.08)
    st = s if a[0]['s'] - s < 0.15 else a[0]['s'] - 0.04
    en = max(min(e, a[-1]['e'] + 0.25), a[-1]['e']) + 0.04
    sil = []; k = int(st * 100)
    while k < int(e * 100):
        if not v[k]:
            j = k
            while j < int(e * 100) and not v[j]: j += 1
            x, y = k / 100, j / 100
            # solo silencios entre palabras alineadas (una "s" suave no es silencio) y antes de la última palabra
            dentro = any(w['s'] + 0.08 < y and w['e'] - 0.08 > x for w in a)
            if y - x >= (MIN if n in OFF else 0.22) and not dentro and y < a[-1]['s']: sil.append((x, y))
            k = j
        else: k += 1
    s0 = st - PRE
    for x, y in sil:
        if x < s0 + 0.1: continue
        raw.append((n, s0, x + COLA)); s0 = y - PRE
    raw.append((n, s0, en))
    print(n, 'voz', round(st, 2), round(en, 2), 'sil', [(x, y) for x, y in sil])
seg = []; t = 0
for n, a, b in raw:
    fa, fb = round(a * F), round(b * F); seg.append(dict(toma=n, src0=fa / F, src1=fb / F, f0=t, f1=t + fb - fa)); t += fb - fa
json.dump(dict(fps=F, frames=t, seg=seg), open(f'{S}/cortes.json', 'w'), indent=1)
print('frames', t, 's', round(t / F, 2), len(seg), 'tramos')
if os.environ.get('EXPORT'):
    fc = []; ins = []
    for i, s in enumerate(seg):
        ins += ['-i', f'{V}/IMG_{s["toma"]}.MOV']; d = s['src1'] - s['src0']
        fc.append(f'[{i}:v]trim={s["src0"]}:{s["src1"]},setpts=PTS-STARTPTS,fps=30,scale=1080:1920,setsar=1[v{i}];'
                  f'[{i}:a]atrim={s["src0"]}:{s["src1"]},asetpts=PTS-STARTPTS,aformat=sample_fmts=flt:sample_rates=48000:channel_layouts=mono,afade=t=in:d=0.012,afade=t=out:st={d-0.012:.3f}:d=0.012[a{i}];')
    fc.append(''.join(f'[v{i}][a{i}]' for i in range(len(seg))) + f'concat=n={len(seg)}:v=1:a=1[v][a]')
    open(f'{W}/fc.txt', 'w').write(''.join(fc))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-/filter_complex', f'{W}/fc.txt', '-map', '[v]', '-map', '[a]',
      '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'pcm_f32le', f'{W}/montaje.mov'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{W}/montaje.mov', '-vn', '-c:a', 'pcm_s24le', '-ar', '48000', '-ac', '1',
      f'{P}/VOZ/15-12 ROC voz cruda montada.wav'], check=True)
