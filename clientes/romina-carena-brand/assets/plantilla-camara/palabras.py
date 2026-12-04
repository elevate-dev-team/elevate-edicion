"""Palabras alineadas (tiempo de fuente) → línea de tiempo del video según cortes.json → palabras.json (de 10-11)"""
import json, os
S = os.path.dirname(os.path.abspath(__file__)); W = os.path.expanduser('~/work-roc1512'); c = json.load(open(f'{S}/cortes.json')); F = c['fps']
out = []
for s in c['seg']:
    for w in json.load(open(f'{W}/tr/al{s["toma"]}.json')):
        if w['s'] >= s['src0'] - 0.04 and w['e'] <= s['src1'] + 0.06:
            out.append(dict(w=w['w'], s=round(s['f0'] / F + max(0, w['s'] - s['src0']), 3), e=round(s['f0'] / F + min(w['e'], s['src1']) - s['src0'], 3)))
json.dump(out, open(f'{S}/palabras.json', 'w'), ensure_ascii=False)
print(' '.join(f"{w['w']}@{round(w['s']*F)}" for w in out))
