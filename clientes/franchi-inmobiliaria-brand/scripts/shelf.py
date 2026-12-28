# FRI L (14-11 Oficinas): copiar a <work>/scripts y ajustar G por toma después de medir agudos procesada vs cruda (objetivo ≤ +3 dB).
# Baja los agudos que sube la cadena (highshelf 3,5 kHz por toma). Lee vp/<k>_noshelf.wav (lo crea la primera vez) y escribe vp/<k>.wav
import os, shutil, subprocess
G = {'h1': -1.5, 'h3': -1.5, 'h4': -6.5, 'c1': -1.5, 'c2': -2.2, 'c3': -2.2, 'cta': -1}
for k, g in G.items():
    ns = f'vp/{k}_noshelf.wav'
    if not os.path.exists(ns): shutil.copy(f'vp/{k}.wav', ns)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ns, '-af', f'highshelf=f=3500:g={g}:t=s:w=0.7' + (',volume=1.8dB,aresample=192000,alimiter=limit=0.89:attack=5:release=150:level=disabled,aresample=48000' if k == 'h3' else ''), '-c:a', 'pcm_f32le', f'vp/{k}.wav'], check=True)
