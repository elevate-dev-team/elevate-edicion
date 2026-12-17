# ARO 17-12 GRÁFICO — mezcla música + SFX (sin voz). Uso: ~/venvs/align/bin/python mezcla.py <sfx_dir> <musica.mp3> <salida.wav>
# Cada SFX con su PICO (medido acá) en el cuadro del evento visual (25 fps). Música −6 dB, SFX +7 dB (ref. C 15-12, skill ARO §9).
import sys, subprocess, numpy as np, soundfile as sf
SR, FPS, P = 48000, 25, 0.5991
fb = lambda b: round(2 + b * P * FPS)
SC = [fb(b) for b in [0, 8, 18, 24, 31, 36]]
HIT = fb(40)
FRAMES = HIT + 20
SC.append(FRAMES)
MUSIC_FROM = 104.791 - 40 * P - 2 / FPS
BOX2 = [42, 60, 38, 46, 26, 18]
SFX_GAIN = 7
sfxdir, music, out = sys.argv[1:4]
ev = []
for i in range(1, 6):
    ev.append((SC[i] - 1, 'swoosh', -10))
for i in range(6):
    ev.append((SC[i] + 8, 'tc14', -19))
    ev.append((SC[i] + BOX2[i] + 5, 'tc14', -20))
a, b, c, d, e, g = SC[:6]
ev += [
    # 1 cae el acuerdo encima de la llave
    (a + 30, 'wslide', -16), (a + 36, 'flip', -13), (a + 38, 'pop', -17), (a + 44, 'wink', -16),
    # 2 firma → check → candado → puerta
    (b + 3, 'pop', -19), (b + 8, 'pop', -19), (b + 16, 'swoosh', -24), (b + 34, 'check', -14), (b + 40, 'click', -14), (b + 47, 'whoosh', -17), (b + 54, 'success', -15),
    # 3 lupa
    (c + 3, 'pop', -19), (c + 10, 'whoosh', -21), (c + 22, 'click', -15), (c + 28, 'wink', -15),
    # 4 manos + desliza
    (d + 5, 'pop', -19), (d + 10, 'pop', -19), (d + 32, 'wslide', -13), (d + 52, 'click', -14), (d + 54, 'ding', -18),
    # 5 calendario
    (e + 3, 'pop', -19), (e + 7, 'check', -15), (e + 12, 'swoosh', -22), (e + 33, 'ding', -15),
    # 6 acuerdo sin firmar + chat
    (g + 3, 'pop', -19), (g + 13, 'bubbles', -15), (g + 22, 'wink', -16),
]
n = int(FRAMES / FPS * SR)
dec = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', f'{MUSIC_FROM:.4f}', '-t', f'{FRAMES / FPS:.4f}', '-i', music,
                      '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
m = np.frombuffer(dec, dtype=np.float32).reshape(-1, 2).copy()
m = np.pad(m, ((0, max(0, n - len(m))), (0, 0)))[:n]
fi = int(0.04 * SR); m[:fi] *= np.linspace(0, 1, fi)[:, None]
m *= 10 ** (-6 / 20)
mix = m.copy(); cache = {}
for fr, k, pk in ev:
    if k not in cache:
        x, _ = sf.read(f'{sfxdir}/{k}.wav', dtype='float32')
        x = np.stack([x, x], 1) if x.ndim == 1 else x
        cache[k] = (x, np.argmax(np.abs(x).max(1)) / SR)
    x, peak = cache[k]
    gg = 10 ** ((pk + SFX_GAIN) / 20) / np.abs(x).max()
    st = int((fr / FPS - peak) * SR)
    lo, hi = max(0, st), min(n, st + len(x))
    if hi > lo:
        mix[lo:hi] += x[lo - st:hi - st] * gg
fo = int(0.5 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
sf.write(out, mix, SR, subtype='FLOAT')
print(f'{len(ev)} SFX, {FRAMES} frames, {n / SR:.3f} s, pico {20*np.log10(np.abs(mix).max()):.1f} dBFS')
