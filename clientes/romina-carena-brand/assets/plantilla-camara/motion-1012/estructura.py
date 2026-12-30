"""ROC 10-12 — export de estructura: montaje + B-roll propio en su lugar (sin subs, títulos, música ni motion)."""
import subprocess, os
S = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(S); W = os.path.expanduser('~/work-roc1012'); F = 30
V = f'{P}/VIDEOS/10'
BROLL = [  # nombre, toma, desde (s del clip), frame inicio, frame fin
 ('senderos', '8167', 0.3, 209, 257),    # "Tenemos kilómetros de senderos" → vereda con palmeras
 ('correr', '8175', 7.0, 257, 303),      # "para correr, caminar" → corredor en el sendero
 ('bici', '8169', 0.0, 303, 339),        # "o andar en bicicleta" → ciclista en la entrada
 ('lago', '8163', 0.3, 339, 409),        # "rodeados de naturaleza, lagos y espacios verdes" → sendero con lago, ella a lo lejos
 ('futbol', '8176', 1.5, 533, 567),      # "actividades deportivas" → canchas de fútbol con gente
 ('acres', '8177', 2.0, 567, 637),       # "y más de cien acres de espacios verdes" → campos abiertos
 ('weston', '8169', 2.8, 637, 702),      # "y eso es lo que hace especial a Weston" → pilares con el escudo de Weston
 ('pileta', '8178', 0.5, 702, 764),      # "la posibilidad de incorporar el deporte" → pileta olímpica
 ('arbol', '8170', 2.0, 764, 798),       # "la naturaleza" → árbol y canchas
 ('corre', '8163', 2.6, 798, 852),       # "y el bienestar a tu vida cotidiana" → ella corriendo hacia cámara (antes de hablar)
]
os.makedirs(f'{W}/stock', exist_ok=True)
for n, t, a, f0, f1 in BROLL:
    o = f'{W}/stock/{n}.mp4'
    if not os.path.exists(o):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-i', f'{V}/IMG_{t}.MOV', '-t', str((f1 - f0) / F + 1.0), '-an', '-vf',
          'scale=1080:1920,fps=30,setsar=1', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p', o], check=True)
ins = ['-i', f'{W}/montaje.mov']; fc = []; last = '0:v'
for k, (n, t, a, f0, f1) in enumerate(BROLL):
    ins += ['-i', f'{W}/stock/{n}.mp4']
    fc.append(f'[{k+1}:v]setpts=PTS-STARTPTS+{f0 / F}/TB[b{k}];[{last}][b{k}]overlay=enable=\'between(n,{f0},{f1 - 1})\':eof_action=pass[o{k}];')
    last = f'o{k}'
open(f'{W}/fc_est.txt', 'w').write(''.join(fc)[:-1].rsplit(f'[{last}]', 1)[0] + '[v]')
if __name__ == '__main__':
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-/filter_complex', f'{W}/fc_est.txt', '-map', '[v]', '-map', '0:a', '-af', "volume='if(between(t,6.95,13.633)+between(t,21.233,28.4),2.11,if(gte(t,28.4),1.48,1))':eval=frame,aresample=192000,alimiter=limit=0.89:attack=5:release=150:level=disabled,aresample=48000",
      '-c:v', 'libx264', '-crf', '23', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'aac_at', '-b:a', '192k',
      f'{P}/EXPORT/10-12 ROC estructura.mp4'], check=True)
