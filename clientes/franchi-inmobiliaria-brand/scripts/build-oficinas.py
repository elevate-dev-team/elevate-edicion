# FRI L (14-11 Oficinas): plantilla de estructura con tomas a cámara que caminan hacia cámara (ojos por cuadro de track_cara). Ajustar ORDEN, LUFS y PLAN.
# FRI 14-11 Oficinas a estrenar — línea de tiempo de la estructura -> data.json (Remotion) + voz montada
# Uso: ~/venvs/align/bin/python build.py <work> <src/fri1411> <public/fri1411> [procesada]
# Basado en 15-11 Complejo Lamas. Cortes al habla: alineación forzada + energía. Tomas a cámara con tracking de ojos (track_cara, 10 fps).
import json, subprocess, sys, wave
import numpy as np

W, OUT, PUB = sys.argv[1:4]
PROC = len(sys.argv) > 4
FPS = 30
TAIL, ATK = 0.08, 0.04
ORDEN = ['h1', 'h2', 'h3', 'h4', 'c1', 'c2', 'c3', 'c4', 'cta']
LUFS = {'h1': -18.1, 'h2': -17.8, 'h3': -25.2, 'h4': -24.2, 'cta': -20.5, 'c1': -17.2, 'c2': -18.6, 'c3': -18.2, 'c4': -19.1}

def energia(k):
    w = wave.open(f'{W}/{k}_16k.wav'); a = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.
    e = 20 * np.log10(np.array([np.sqrt(np.mean(a[i:i + 320] ** 2)) + 1e-9 for i in range(0, len(a) - 320, 160)]))
    th = max(np.percentile(e, 5) + 10, np.percentile(e, 99) - 30)
    return e > th

def tramos(k):
    words = json.load(open(f'{W}/al_{k}.json')); on = energia(k); n = len(on)
    fi = lambda t: min(n - 1, max(0, int(t * 100)))
    def cola(t, lim):
        i = fi(t)
        while i < fi(lim) and on[i]: i += 1
        return i / 100
    def ataque(t, lim):
        i = fi(t)
        while i > fi(lim) and on[i - 1]: i -= 1
        return i / 100
    segs = []; a = ataque(words[0]['s'], max(0, words[0]['s'] - 0.4)) - ATK
    for w0, w1 in zip(words, words[1:]):
        if w1['s'] - w0['e'] > 0.2:
            c = cola(w0['e'], w1['s']); s = ataque(w1['s'], c)
            if (s - ATK) - (c + TAIL) > 0.05:
                segs.append((a, c + TAIL)); a = s - ATK
    last = words[-1]['e']; segs.append((a, cola(last, last + 0.5) + TAIL))
    return [(round(max(0, x), 3), round(y, 3)) for x, y in segs], words

# (índice de palabra que dispara el plano, clip, entrada en la fuente)
PLAN = {
    'h1': [(0, 'h1', None)], 'h2': [(0, 'h2', None)], 'h3': [(0, 'h3', None)], 'h4': [(0, 'h4', None)],
    'c1': [(0, '6960', 0.1), (4, '6999', 0.2), (9, '7041', 1.6), (11, '6959', 0.2), (13, '7047', 0.3)],
    'c2': [(0, '7043', 0.2), (5, '7045', 0.0), (10, 's_mendoza', 1.0)],
    'c3': [(0, '6960', 1.3), (7, '6999', 2.4)],
    'c4': [(0, '7046', 0.2), (6, '6959', 1.2), (13, '6999', 3.6)],
    'cta': [(0, 'cta', None)],
}
CAM = {'h1', 'h2', 'h3', 'h4', 'cta'}

def dur(n):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{PUB}/{n if n.startswith("s_") else "v" + n}.mp4'],
                                capture_output=True, text=True).stdout)

t = 0.0; voice = []; clips = []; words_out = []; marks = {}
for k in ORDEN:
    segs, words = tramos(k); marks[k] = t; place = []
    for a, b in segs:
        voice.append([k, a, b, round(t, 3)]); place.append((a, b, t)); t += b - a
    def m(x):
        for a, b, ts in place:
            if x <= b: return ts + max(0, x - a)
        return place[-1][2] + place[-1][1] - place[-1][0]
    for w in words: words_out.append([k, w['w'], round(m(w['s']), 3), round(m(w['e']), 3)])
    for j, (wi, n, src) in enumerate(PLAN[k]):
        ts = place[0][2] if wi == 0 else m(words[wi]['s']) - 0.04
        if n in CAM:
            for a, b, ts2 in place:   # un plano por tramo de voz: mismo cuadro y mismo segundo de la toma (regla 4.1)
                clips.append([n, ts2, a, 'cam'])
        else:
            clips.append([n, ts, src, 'broll'])
total = t
clips = [c for i, c in enumerate(clips) if i + 1 == len(clips) or round(clips[i + 1][1] * FPS) > round(c[1] * FPS)]
out = []
for i, c in enumerate(clips):
    end = clips[i + 1][1] if i + 1 < len(clips) else total
    fa, fb = round(c[1] * FPS), round(end * FPS)
    need = (fb - fa) / FPS; have = dur(c[0]) - c[2] - 0.05
    rate = 1.0 if have >= need else round(have / need - 0.005, 3)
    if rate < 0.8: print('OJO lento', c, f'necesita {need:.2f} tiene {have:.2f}', rate)
    out.append([c[0], fa, fb, round(c[2], 3), c[3], rate])

# ojos por toma (px 1080 = 4K/2), mediana 3 + media 5
eyes = {}
for k in CAM:
    rows = [l.split() for l in open(f'{W}/tc_{k}.txt')]
    rows = [(float(r[0]), float(r[5]) / 2, float(r[6]) / 2) for r in rows if r[1] != 'nan']
    ar = np.array(rows)
    for col in (1, 2):
        x = ar[:, col].copy(); med = np.array([np.median(x[max(0, i - 1):i + 2]) for i in range(len(x))])
        ar[:, col] = np.array([med[max(0, i - 2):i + 3].mean() for i in range(len(x))])
    eyes[k] = [[round(a, 2), round(b, 1), round(c, 1)] for a, b, c in ar]

data = {'total': round(total * FPS), 'clips': out, 'voice': voice, 'words': words_out, 'marks': {k: round(v * FPS) for k, v in marks.items()}, 'eyes': eyes}
json.dump(data, open(f'{OUT}/data.json', 'w'), indent=0, ensure_ascii=False)

sr = 48000; mix = np.zeros(int(total * sr) + sr)
for k, a, b, ts in voice:
    src, g = (f'{W}/vp/{k}.wav', 1.0) if PROC else (f'{W}/src_{k}.wav', 10 ** ((-16 - LUFS[k]) / 20))
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-to', str(b), '-i', src, '-f', 'f32le', '-ac', '1',
                                      '-ar', '48000', '-'], capture_output=True).stdout, np.float32).copy() * g
    fd = int(0.01 * sr); x[:fd] *= np.linspace(0, 1, fd); x[-fd:] *= np.linspace(1, 0, fd)
    i0 = int(round(ts * sr)); mix[i0:i0 + len(x)] += x
mix = mix[:int(total * sr)].astype(np.float32)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', '48000', '-ac', '1', '-i', '-', '-c:a', 'pcm_f32le', f'{W}/voz.wav'], input=mix.tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{W}/voz.wav', '-c:a', 'pcm_s16le', f'{PUB}/voz.wav'])
print('total', round(total, 2), 's', data['total'], 'frames · marcas', data['marks'])
for k in ORDEN: print(k, [(a, b) for kk, a, b, _ in voice if kk == k])
for c in out: print('  ', c)
