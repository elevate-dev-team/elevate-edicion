"""Mezcla ROC 10-12: voz mejorada de Tomi (voz_cadena mejorada) + Cherry on Top (Mixkit 983) con hueco de EQ suave + SFX con el pico alineado. Master −11 LUFS.
  python3 mezcla.py [dB música bajo la voz=-16] [ajuste master dB=0] [voz.wav]   (de 15-12)"""
import os, re, subprocess, sys
W = os.path.expanduser('~/work-roc1012') + '/'
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MUS = f'{P}/MUSICA/Cherry on Top (Mixkit 983).mp3'
MUS_IN = 0.0; T = 1071 / 30
REL = float(sys.argv[1]) if len(sys.argv) > 1 else -16.0
MASTER = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
VOZ = sys.argv[3] if len(sys.argv) > 3 else W + 'voz.wav'
EQ = 'equalizer=f=2200:t=o:w=1.6:g=-4,equalizer=f=350:t=o:w=1:g=-2'  # banda de voz 7,7 dB bajo el total: densidad media
PK = {'whoosh_slide': 0.339, 'swipe_swoosh': 0.684, 'pop': 0.15, 'wink': 0.395, 'Mouse_Click_Sound_Effect': 0.569, 'check_mark': 0.387,
      'stamp': 0.746, 'flip': 1.47, 'CLICK': 0.02, 'DINERO': 0.623, 'teclado': 0.006, 'ding': 0.174}
f = lambda fr: fr / 30
EV = []
for c in [257, 300, 339, 567, 702, 764, 798]: EV.append(('whoosh_slide', f(c), -15))
for c in [208, 409, 533, 637, 852]: EV.append(('swipe_swoosh', f(c), -13))
EV.append(('wink', f(957), -20))
EV += [('pop', f(9), -17), ('pop', f(42), -17), ('CLICK', f(47), -16),
       ('pop', f(264), -17), ('pop', f(278), -17), ('pop', f(303), -17),
       ('pop', f(444), -16),
       ('pop', f(584), -17), ('CLICK', f(589), -17), ('ding', f(607), -23), ('pop', f(598), -17),
       ('pop', f(670), -16), ('CLICK', f(683), -16),
       ('check_mark', f(742), -19), ('check_mark', f(769), -19), ('check_mark', f(802), -19), ('pop', f(823), -17),
       ('pop', f(931), -16), ('CLICK', f(947), -16),
       ('pop', f(1019), -16), ('Mouse_Click_Sound_Effect', f(1041), -18)]

def I(p, af=None):
    cmd = ['ffmpeg', '-nostats', '-i', p] + (['-af', af + ',ebur128=peak=true'] if af else ['-af', 'ebur128=peak=true']) + ['-f', 'null', '-']
    o = subprocess.run(cmd, capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', o)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+)', o)[-1])
voz_I = I(VOZ)[0]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(MUS_IN), '-t', str(T), '-i', MUS, '-af', f'aresample=48000,{EQ}', '-c:a', 'pcm_f32le', W + 'mus_eq.wav'], check=True)
mus_I = I(W + 'mus_eq.wav')[0]
g = voz_I + REL - mus_I
inp = ['-i', VOZ, '-i', W + 'mus_eq.wav']; fc = []; mix = []
for i, (n, t, gg) in enumerate(EV):
    st = max(0, t - PK[n]); inp += ['-i', W + f'sfx/{n}.wav']
    fc.append(f'[{i + 2}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={gg}dB,adelay={int(st * 1000)}|{int(st * 1000)},apad,atrim=0:{T}[s{i}]'); mix.append(f'[s{i}]')
fc.append(f'[1:a]aformat=channel_layouts=stereo,volume={g:.2f}dB,afade=t=in:d=0.25,afade=t=out:st={T - 0.7}:d=0.7,atrim=0:{T}[mus]')
fc.append('[0:a]aformat=sample_rates=48000:channel_layouts=stereo[v]')
fc.append('[v][mus]' + ''.join(mix) + f'amix=inputs={len(mix) + 2}:normalize=0:duration=first[m]')
fc.append(f'[m]volume={MASTER}dB,aresample=192000,alimiter=limit=0.84:attack=5:release=150:level=disabled,aresample=48000,atrim=0:{T}[o]')
open(W + 'fc_mix.txt', 'w').write(';'.join(fc))
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-/filter_complex', W + 'fc_mix.txt', '-map', '[o]', '-c:a', 'pcm_f32le', W + 'mix.wav'], check=True)
print(f'voz {voz_I} LUFS · música {mus_I + g:.1f} LUFS ({REL} dB bajo la voz) · {len(EV)} SFX · mezcla', I(W + 'mix.wav'))
for a, b, nm in [(0, f(208), 'hook'), (f(208), f(852), 'cuerpo'), (f(852), T, 'cta')]:
    print(nm, 'voz', I(VOZ, f'atrim={a}:{b}')[0], 'mix', I(W + 'mix.wav', f'atrim={a}:{b}')[0])
