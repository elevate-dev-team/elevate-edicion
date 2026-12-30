"""ROC 11-12 — subtitulos, ventanas de titulos y posiciones -> data.json / subs.json. Los cortes no se tocan (cortes.py)."""
import json, os
S = os.path.dirname(os.path.abspath(__file__)); W = os.path.expanduser('~/work-roc1112'); SRC = os.path.expanduser('~/remotion-local/src/roc1112')
D = json.load(open(f'{SRC}/data.json')); CL = D['clips']; TOTAL = D['total']; EY = D['eyes']
T = {n: [list(map(float, l.split())) for l in open(f'{W}/tr_{n}.txt') if len(l.split()) >= 7] for n in ('23A6', 'FF0B', '1D63', '8BC4')}
def clip(f): return next(c for c in CL if c[1] <= f < c[2])
def menton(f):
    c = clip(f)
    if c[3] != 'cam': return None
    t = c[6] + (f - c[1]) / 30; r = min(T[c[0]], key=lambda q: abs(q[0] - t)); z = c[4] + (c[5] - c[4]) * (f - c[1]) / max(1, c[2] - c[1] - 1)
    return EY[str(f)][1] + (r[3] - r[6]) * 1.5 * z
Y = {}
for c in CL:
    v = [menton(f) for f in range(c[1], c[2])]
    if c[3] == 'cam': Y[c[1]] = round(max(v) + 26)      # una altura por plano: el renglon no salta
ws = json.load(open(f'{S}/palabras.json'))
TIT = dict(envia=[92, 147], golpe=[369, 411], donde=[411, 478], nocuenta=[478, 558], regalo=[717, 760], lender=[897, 934])
EST = {'familia': 'b', 'anticipo': 't', 'banco': 'b', 'dos': 'b', 'meses': 't', 'depósito': 'b', 'grande': 't', 'justificar.': 's', 'efectivo': 's', 'sí': 'b',
       'funciona': 't', 'transferencia': 's', 'amigo': 'b', 'familiar': 't', 'devolver.': 's', 'antes': 'b', 'solo': 'b', 'dólar,': 't', 'cuándo': 'b', 'cómo': 'b', 'transferencia.': 's', 'ayudar': 'b'}
fw = []
for w in ws:
    f = max(0, round((w['s'] + .02) * 30)); c = clip(min(f + 2, TOTAL - 1)); f = c[1] if abs(f - c[1]) < 4 else f; fw.append([w['w'], f, round(w['e'] * 30)])
FR = """Si tu familia|te va a ayudar|con el anticipo|de la casa,|fijate cómo te envía el dinero.|El banco revisa|los últimos|dos meses|de cuenta|y cualquier|depósito grande|te lo va a pedir|justificar.|Si la ayuda|llega en|efectivo|y lo depositás de golpe|sin poder mostrar de dónde salió,|ese dinero no lo cuenta para tu compra.|Lo que sí|funciona es una|transferencia|a tu cuenta|de un amigo|o un familiar|que diga que es un regalo|y ese dinero|no lo tenés que|devolver.|Así que antes|de mover un|solo dólar,|hablalo con tu lender,|él te dice|cuándo|y cómo|conviene hacer|la transferencia."""
G = []; k = 0
for fr in FR.split('|'):
    n = len(fr.split()); G.append(fw[k:k + n]); assert ' '.join(w[0] for w in G[-1]) == fr, (fr, G[-1]); k += n
assert k == len(fw)
subs = []
for i, g in enumerate(G):
    a = g[0][1]; b = G[i + 1][0][1] if i + 1 < len(G) else TOTAL; b = min(b, max(g[-1][2] + 14, a + 8)) if i + 1 < len(G) else TOTAL
    if any(x - 3 <= a < y for x, y in TIT.values()): continue
    for x, y in TIT.values():
        if a < x < b: b = x
    c = clip(a); cam = c[3] == 'cam'
    out = []
    for w, _, _ in g:
        st = EST.get(w.lower(), 'm'); w = w.strip(',.'); out.append([w.upper() if st != 'm' else w, st])
    subs.append(dict(a=a, b=b, ws=out, y=max(Y.get(clip(f)[1], 0) for f in range(a, max(a + 1, b))) if cam else (1290 if c[0] == 'sobre' else 960), cam=cam))
for s, n in zip(subs, subs[1:]):
    if 0 < n['a'] - s['b'] < 8 and not any(s['b'] <= x < n['a'] for x, _ in TIT.values()): s['b'] = n['a']
for s in subs:
    for x, y in TIT.values():
        if 0 < x - s['b'] < 8: s['b'] = x
D['y'] = {str(k): v for k, v in Y.items()}; D['tit'] = TIT
json.dump(D, open(f'{SRC}/data.json', 'w')); json.dump(subs, open(f'{SRC}/subs.json', 'w'), ensure_ascii=False)
json.dump({w[0] + '@' + str(w[1]): w[1] for w in fw}, open(f'{W}/fw.json', 'w'), ensure_ascii=False)
for s in subs: print(s['a'], s['b'], s['y'], ' '.join(w for w, _ in s['ws']))
falta = [(w, f) for w, f, e in fw for q in range(f + 1, max(f + 2, e - 1)) if not (any(s['a'] <= q < s['b'] for s in subs) or any(x <= q < y for x, y in TIT.values()))]
print('Y', Y, '\nPALABRAS SIN TEXTO:', sorted(set(falta), key=lambda q: q[1]))
