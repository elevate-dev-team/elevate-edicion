"""ROC 15-12 — export de estructura: montaje + B-roll en su lugar (sin subs, títulos, música ni motion)."""
import subprocess, os
S = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(S); W = os.path.expanduser('~/work-roc1512'); F = 30
B = '/Users/tomisepul25/Desktop/ELEVATE/PERSONAL/BANCO DE VIDEOS REAL STATE'
V14 = '/Users/tomisepul25/Desktop/ELEVATE/ROMINA CARENA/01 REELS/12 DICIEMBRE/14-12 ROC Título pendiente/VIDEOS/14'
BROLL = [  # nombre, archivo, desde (s del clip), frame inicio, frame fin
 ('artbasel', f'{V14}/IMG_7605.MOV', 5.0, 150, 219),        # "eventos internacionales como el Art Basel" → esfera de Art Basel (propio, 01-12)
 ('casa', f'{B}/FLORIDA CASA.mp4', 2.0, 553, 652),          # "factor muy interesante a la hora de elegir dónde vivir" → drone casa con pileta
 ('patrimonio', f'{B}/REAL STATE DINERO.mp4', 2.5, 652, 730),  # "y planificar tu patrimonio" → casitas sobre monedas
 ('miami', f'{B}/MIAMI.mp4', 8.0, 730, 842),                # "no es solamente una decisión inmobiliaria" → Miami con palmeras
 ('calculadora', f'{B}/CALCULADORA 2.mp4', 1.0, 842, 907),  # "también es una decisión financiera" → calculadora y dólares
]
os.makedirs(f'{W}/stock', exist_ok=True)
for n, src, a, f0, f1 in BROLL:
    o = f'{W}/stock/{n}.mp4'
    if not os.path.exists(o):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-i', src, '-t', str((f1 - f0) / F + 1.5), '-an', '-vf',
          'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p', o], check=True)
ins = ['-i', f'{W}/montaje.mov']; fc = []; last = '0:v'
for k, (n, src, a, f0, f1) in enumerate(BROLL):
    ins += ['-i', f'{W}/stock/{n}.mp4']
    fc.append(f'[{k+1}:v]setpts=PTS-STARTPTS+{f0 / F}/TB[b{k}];[{last}][b{k}]overlay=enable=\'between(n,{f0},{f1 - 1})\':eof_action=pass[o{k}];')
    last = f'o{k}'
open(f'{W}/fc_est.txt', 'w').write(''.join(fc)[:-1].rsplit(f'[{last}]', 1)[0] + '[v]')
if __name__ == '__main__':
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-/filter_complex', f'{W}/fc_est.txt', '-map', '[v]', '-map', '0:a',
      '-c:v', 'libx264', '-crf', '23', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'aac_at', '-b:a', '192k',
      f'{P}/EXPORT/15-12 ROC estructura.mp4'], check=True)
