"""Palabras con tiempo de video sin MMS: el t_dtw de whisper-cli (large-v3-turbo) marca el FINAL de cada token -> una palabra
arranca donde termina la anterior; se ajusta al minimo de energia mas cercano (+-70 ms) y a los cortes de toma. -> palabras.json"""
import json, os, wave, numpy as np
S = os.path.dirname(os.path.abspath(__file__)); W = os.path.expanduser('~/work-roc1112')
d = json.load(open(f'{W}/dtw.json')); w = wave.open(f'{W}/v16.wav')
x = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.; h = 80
e = 20 * np.log10(np.sqrt(np.convolve(x ** 2, np.ones(320) / 320, 'same')[::h]) + 1e-5)   # cada 5 ms
CORT = [s['f0'] / 30 for s in json.load(open(f'{S}/cortes.json'))['seg']]
ws = []; prev = 0.0
for s in d['transcription']:
    t = s['text'].strip(); tk = [k for k in s['tokens'] if not k['text'].startswith('[')]
    if not t or not tk: continue
    tk = [k for k in tk if k['text'].strip() not in ',.?'] or tk; ws.append([t, prev, tk[-1]['t_dtw'] / 100]); prev = ws[-1][2]
PRIM = {}
for q in CORT:   # primera palabra de cada toma = la primera que termina despues del corte
    i = next(i for i, p in enumerate(ws) if p[2] > q + 0.06); PRIM[i] = q
raw = [p[1] for p in ws]
for i, p in enumerate(ws):
    s = p[1]; c = [PRIM[i]] if i in PRIM else []
    if c: s = c[0] + 0.04
    else:
        a, b = max(0, int((s - .07) * 200)), int((s + .07) * 200); k = a + int(np.argmin(e[a:b + 1])); s = k / 200
        while k < len(e) - 1 and e[k] < -42: k += 1
        s = max(s, k / 200 - 0.01)
    if i and not c and s < ws[i - 1][1] + 0.07: s = max(raw[i], ws[i - 1][1] + 0.07)
    if p[0].lower().replace('í', 'i').startswith('fij'): s = 92 / 30 + .02   # arranca con el punch
    p[1] = round(s, 3)
    if i: ws[i - 1][2] = round(max(ws[i - 1][1] + .04, min(ws[i - 1][2], s)), 3)
FIX = {'fíjate': 'fijate'}
out = [dict(w=FIX.get(a, a), s=b, e=c) for a, b, c in ws]
json.dump(out, open(f'{S}/palabras.json', 'w'), ensure_ascii=False)
print(' '.join(f"{w['w']}@{round(w['s'] * 30)}" for w in out))
