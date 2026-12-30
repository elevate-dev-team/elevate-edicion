# ISM 13-01 VIDEO GRÁFICO (bancarrota / foreclosure) — mezcla música + SFX (sin voz).
# Uso: ~/venvs/align/bin/python mezcla.py <sfx_dir> <Mixkit 1190 Dude.mp3> <salida.wav> [ganancia_sfx]
# Cada SFX con su PICO en el cuadro del evento (30 fps). El golpe final del tema (104,791 s) cae en el tiempo 40.
import sys, subprocess, numpy as np, soundfile as sf
SR, FPS, P = 48000, 30, 0.5991
fb = lambda b: int(b * P * FPS + 0.5)
SC = [fb(b) for b in [0, 7, 12.5, 19, 28, 35]]
HIT = fb(40); FRAMES = HIT + 27
MUSIC_FROM = 104.791 - 40 * P
BT = [3, 2, 2.5, 3, 4]
SFX_GAIN = float(sys.argv[4]) if len(sys.argv) > 4 else 7
sfxdir, music, out = sys.argv[1:4]
ev = [(SC[i] - 1, 'wslide', -16) for i in range(1, 6)]
for i in range(5):
    ev += [(SC[i] + 8, 'swoosh', -14), (SC[i] + fb(BT[i]) + 5, 'swoosh', -14)]
a, b, c, d, e, g = SC
ev += [
    (a + fb(4) + 3, 'pop', -13), (a + fb(4) + 14, 'click', -9),                                     # candado cae / cierra
    (b + fb(2.5) - 1, 'click', -9), (b + fb(2.5) + 16, 'whoosh', -13), (b + fb(2.5) + 34, 'ding', -17),  # picaporte / abre / luz
    (c + 5, 'pop', -17), (c + 13, 'pop', -19), (c + fb(1) + 3, 'click', -11),  # calendario: un solo clic, en el primer cambio de mes (Tomi 30-12)
    (d + 7, 'whoosh', -16), (d + fb(1.5) + 3, 'pop', -15), (d + fb(4) + 5, 'swsw', -13), (d + fb(5.5) + 6, 'wslide', -15), (d + fb(5.5) + 14, 'check', -10),  # documento / ? / tacha / círculo / tilde
    (e + 5, 'pop', -17), *[(e + fb(i) + 3, 'check', -12) for i in (1, 2, 3, 4)], (e + fb(4.6) + 5, 'whoosh', -15),  # pagos / lupa
    (fb(36), 'pop', -13), (fb(37.5), 'swoosh', -16), (fb(38.5), 'swoosh', -14), (HIT, 'wink', -12),   # CTA
]
n = int(FRAMES / FPS * SR)
dec = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{MUSIC_FROM:.4f}', '-i', music, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
m = np.frombuffer(dec, dtype=np.float32).reshape(-1, 2).copy()
m = np.pad(m, ((0, max(0, n - len(m))), (0, 0)))[:n]
fi = int(0.02 * SR); m[:fi] *= np.linspace(0, 1, fi)[:, None]
m *= 10 ** (-6 / 20)
mix = m.copy(); cache = {}
rm = lambda s: 20 * np.log10(np.sqrt((s ** 2).mean()) + 1e-9)
for fr, k, pk in sorted(ev):
    if k not in cache:
        x, sr = sf.read(f'{sfxdir}/{k}.wav', dtype='float32'); assert sr == SR, (k, sr)
        x = np.stack([x, x], 1) if x.ndim == 1 else x
        cache[k] = (x, np.argmax(np.abs(x).max(1)) / SR)
    x, peak = cache[k]
    x = x * 10 ** ((pk + SFX_GAIN) / 20) / np.abs(x).max()
    st = int((fr / FPS - peak) * SR); lo, hi = max(0, st), min(n, st + len(x))
    pa = int(fr / FPS * SR); w = slice(max(0, pa - 2400), min(n, pa + 4800))
    capa = np.zeros((n, 2), np.float32); capa[lo:hi] = x[lo - st:hi - st]
    print(f'{fr:4d} {k:7s} {rm(capa[w]) - rm(m[w]):+.1f}', end=' | ')
    mix += capa
fo = int(0.25 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
sf.write(out, mix, SR, subtype='FLOAT')
print('\n', len(ev), 'SFX', FRAMES, 'cuadros', round(n / SR, 3), 's; pico', round(20 * np.log10(np.abs(mix).max()), 1))
