# ARO 15-12 GRÁFICO — mezcla música + SFX (sin voz). Uso: ~/venvs/align/bin/python mezcla.py <sfx_dir> <musica.mp3> <salida.wav> [beep_frame]
# Cada SFX se ubica con su PICO en el frame del evento visual (25 fps) y con el pico a la altura indicada (dBFS, antes del master).
import sys, subprocess, numpy as np, soundfile as sf

SR = 48000
FPS = 25
P = 0.5715
fb = lambda b: round(2 + b * P * FPS)
SC = [fb(b) for b in [0, 7, 15, 21, 28, 37, 42]]
FRAMES = SC[6] + 16
MUSIC_FROM = 86.885 - 2 / FPS
BOX2 = [30, 50, 46, 40, 46, 22]
SFX_GAIN = 7  # dB sobre los picos de la lista (con +0 sumaban apenas 0,1–1 dB de RMS sobre la música)

sfxdir, music, out = sys.argv[1], sys.argv[2], sys.argv[3]
beep = int(sys.argv[4]) if len(sys.argv) > 4 else SC[0] + 40

PEAK = {'tc14': .300, 'SwipeSwooshT': .330, 'whooshslide': .339, 'pop': .149, 'checkmark': .325, 'CLICK': 1.245, 'success': .230,
        'stamp': .715, 'DingSoundEff': .174, 'ERROR': 1.001, 'bubbles': .458, 'MouseClickSo': .567}

ev = []  # (frame, sfx, peak dBFS)
for i in range(1, 6):
    ev.append((SC[i] - 1, 'SwipeSwooshT', -10))
for i in range(6):
    ev.append((SC[i] + 3 + 5, 'tc14', -19))
    ev.append((SC[i] + BOX2[i] + 5, 'tc14', -20))
ev += [
    (beep, 'DingSoundEff', -15),
    (SC[1] + 13, 'pop', -12), (SC[1] + 28, 'whooshslide', -21), (SC[1] + 41, 'whooshslide', -21), (SC[1] + 47, 'pop', -13),
    (SC[2] + 3, 'pop', -19), (SC[2] + 27, 'MouseClickSo', -10), (SC[2] + 28, 'success', -16), (SC[2] + 54, 'stamp', -13),
    (SC[3] + 16, 'whooshslide', -21), (SC[3] + 40, 'ERROR', -16), (SC[3] + 46, 'pop', -15),
    (SC[4] + 12, 'pop', -20), (SC[4] + 50, 'checkmark', -13), (SC[4] + 64, 'CLICK', -11),
    (SC[5] + 8, 'bubbles', -17), (SC[5] + 31, 'success', -14),
]

n = int(FRAMES / FPS * SR)
dec = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', f'{MUSIC_FROM:.4f}', '-t', f'{FRAMES / FPS:.4f}', '-i', music,
                      '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
m = np.frombuffer(dec, dtype=np.float32).reshape(-1, 2).copy()
m = np.pad(m, ((0, max(0, n - len(m))), (0, 0)))[:n]
fi = int(0.04 * SR)
m[:fi] *= np.linspace(0, 1, fi)[:, None]
m *= 10 ** (-6 / 20)  # música 6 dB abajo para que los SFX se escuchen (no hay voz)
mix = m.copy()
cache = {}
for fr, k, pk in ev:
    if k not in cache:
        x, sr = sf.read(f'{sfxdir}/{k}.wav', dtype='float32')
        if x.ndim == 1:
            x = np.stack([x, x], 1)
        cache[k] = x
    x = cache[k]
    g = 10 ** ((pk + SFX_GAIN) / 20) / np.abs(x).max()
    st = int((fr / FPS - PEAK[k]) * SR)
    a, b = max(0, st), min(n, st + len(x))
    if b > a:
        mix[a:b] += x[a - st:b - st] * g
sf.write(out, mix, SR, subtype='FLOAT')
print(f'{len(ev)} SFX, {FRAMES} frames, {n / SR:.3f} s')
