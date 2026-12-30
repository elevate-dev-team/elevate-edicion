"""ROC 11-12 — voz_fin.wav (voz.py) + Sounds Good (Mixkit 1077) con hueco de EQ + SFX con el pico alineado. Master -11 LUFS. -> mix.wav
  python mezcla.py [dB musica bajo la voz=-16] [ganancia master dB]"""
import os, re, subprocess, sys
W = os.path.expanduser('~/work-roc1112') + '/'; P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MUS = f'{P}/MUSICA/Sounds Good (Mixkit 1077).mp3'; T = 1028 / 30; MUS_IN = 94.1 - T   # el final natural del tema cae en el cierre
REL = float(sys.argv[1]) if len(sys.argv) > 1 else -16.0; MASTER = float(sys.argv[2]) if len(sys.argv) > 2 else 2.0; VOZ = W + 'voz_fin.wav'
EQ = 'equalizer=f=2200:t=o:w=1.6:g=-4,equalizer=f=350:t=o:w=1:g=-2'
PK = {'whoosh_slide': 0.339, 'swipe_swoosh': 0.684, 'pop': 0.15, 'Mouse_Click_Sound_Effect': 0.569, 'check_mark': 0.387, 'stamp': 0.746, 'CLICK': 0.02, 'DINERO': 0.623, 'ding': 0.174}
EV = [('swipe_swoosh', c, -13) for c in (147, 317, 558, 820)] + [('whoosh_slide', c, -15) for c in (369, 411, 478, 717, 760)]
EV += [('pop', 11, -17), ('whoosh_slide', 40, -21), ('pop', 41, -17), ('CLICK', 92, -17), ('stamp', 126, -17),
       ('CLICK', 195, -15), ('CLICK', 203, -15), ('pop', 248, -17), ('DINERO', 256, -19), ('stamp', 302, -17), ('pop', 352, -17),
       ('stamp', 396, -15), ('pop', 415, -18), ('stamp', 448, -16), ('stamp', 502, -15), ('CLICK', 531, -16),
       ('check_mark', 569, -18), ('pop', 610, -17), ('whoosh_slide', 628, -21), ('pop', 630, -17), ('CLICK', 666, -17), ('CLICK', 684, -17),
       ('pop', 719, -18), ('stamp', 737, -15), ('pop', 783, -17), ('CLICK', 792, -14), ('DINERO', 866, -18), ('CLICK', 898, -17), ('stamp', 913, -16),
       ('pop', 959, -16), ('pop', 978, -16)]
def I(p, af='anull'):
    o = subprocess.run(['ffmpeg', '-nostdin', '-nostats', '-i', p, '-af', af + ',ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', o)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+)', o)[-1])
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-ss', str(MUS_IN), '-t', str(T), '-i', MUS, '-af', f'aresample=48000,{EQ}', '-c:a', 'pcm_f32le', W + 'mus_eq.wav'], check=True)
vI, mI = I(VOZ)[0], I(W + 'mus_eq.wav')[0]; g = vI + REL - mI
inp = ['-i', VOZ, '-i', W + 'mus_eq.wav']; fc = []; mix = ''
for i, (n, c, gg) in enumerate(EV):
    ms = int(max(0, c / 30 - PK[n]) * 1000); corte = max(0, PK[n] - c / 30); inp += ['-i', W + f'sfx/{n}.wav']
    fc.append(f'[{i + 2}:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=start={corte:.3f},asetpts=PTS-STARTPTS,volume={gg}dB,adelay=delays={ms}:all=1,apad,atrim=0:{T}[s{i}]'); mix += f'[s{i}]'
fc += [f'[1:a]aformat=channel_layouts=stereo,volume={g:.2f}dB,afade=t=in:d=0.2,afade=t=out:st={T - 0.25}:d=0.25,apad,atrim=0:{T}[mus]', '[0:a]aformat=sample_rates=48000:channel_layouts=stereo[v]',
       f'[v][mus]{mix}amix=inputs={len(EV) + 2}:normalize=0:duration=first[m]',
       f'[m]volume={MASTER}dB,aresample=192000,alimiter=limit=0.84:attack=5:release=150:level=disabled:latency=1,aresample=48000,atrim=0:{T}[o]']
open(W + 'fc.txt', 'w').write(';'.join(fc))
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', *inp, '-/filter_complex', W + 'fc.txt', '-map', '[o]', '-c:a', 'pcm_f32le', W + 'mix.wav'], check=True)
print(f'voz {vI} | musica {mI + g:.1f} LUFS | {len(EV)} SFX | master', I(W + 'mix.wav'))
for a, b, n in ((0, 147, 'hook'), (147, 820, 'cuerpo'), (820, 1028, 'cta')):
    t = f'atrim={a / 30}:{b / 30},asetpts=PTS-STARTPTS'; print(n, 'voz', I(VOZ, t)[0], 'mus', round(I(W + 'mus_eq.wav', t)[0] + g, 1), 'mix', I(W + 'mix.wav', t)[0])
