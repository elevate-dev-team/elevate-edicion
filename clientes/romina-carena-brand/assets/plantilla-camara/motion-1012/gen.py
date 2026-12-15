"""ROC 10-12: planos, ojos/mentón/tope por frame y subtítulos → data.json / subs.json para Remotion (30 fps, fuente 1080×1920). De 15-12."""
import json, os, statistics
S = os.path.dirname(os.path.abspath(__file__)); W = os.path.expanduser('~/work-roc1012')
OUT = os.path.expanduser('~/remotion-local/src/roc1012/'); os.makedirs(OUT, exist_ok=True)
FPS = 30; C = json.load(open(f'{S}/cortes.json')); SEG = C['seg']; TOTAL = C['frames']
words = json.load(open(f'{S}/palabras.json'))
# [nombre, a, b, entrada (s) | None = de los cortes, tipo, escala inicial, escala final]
CLIPS = [
 ['8163', 0, 208, None, 'cam', 1.25, 1.4],
 ['ssenderos', 208, 257, 0.0, 'broll', 1, 1],
 ['scorrer', 257, 300, 0.0, 'broll', 1, 1],
 ['sbici', 300, 339, 0.0, 'broll', 1, 1],
 ['slago', 339, 409, 0.0, 'broll', 1, 1],
 ['8166', 409, 533, None, 'cam', 1.45, 1.2],
 ['sfutbol', 533, 567, 0.0, 'broll', 1, 1],
 ['sacres', 567, 637, 0.0, 'broll', 1, 1],
 ['sweston', 637, 702, 0.0, 'broll', 1, 1],
 ['spileta', 702, 764, 0.0, 'broll', 1, 1],
 ['sarbol', 764, 798, 0.0, 'broll', 1, 1],
 ['scorre', 798, 852, 0.0, 'broll', 1, 1],
 ['8174', 852, 957, None, 'cam', 1.6, 1.68],
 ['8174', 957, TOTAL, None, 'cam', 1.8, 1.86],
]
def src_t(fr):
    for s in SEG:
        if s['f0'] <= fr < s['f1']: return s['toma'], s['src0'] + (fr - s['f0']) / FPS
for c in CLIPS:
    if c[3] is None:
        tk, t = src_t(c[1]); assert tk == c[0], (c, tk); c[3] = round(t, 4)
tracks = {tk: [list(map(float, l.split())) for l in open(f'{W}/trk/tr_{tk}.txt') if len(l.split()) >= 7] for tk in ['8163', '8166', '8174']}
def look(tk, t): return min(tracks[tk], key=lambda r: abs(r[0] - t))
raw = {}
for c in CLIPS:
    if c[4] != 'cam': continue
    for fr in range(c[1], c[2]):
        tk, t = src_t(fr); raw[fr] = (tk, look(tk, t))
frs = sorted(raw)
def sm(key):
    o1 = {fr: statistics.median([raw[f][1][key] for f in range(fr - 1, fr + 2) if f in raw and raw[f][0] == raw[fr][0]]) for fr in frs}
    o2 = {}
    for fr in frs:
        nb = [o1[f] for f in range(fr - 2, fr + 3) if f in o1 and raw[f][0] == raw[fr][0]]; o2[fr] = sum(nb) / len(nb)
    return o2
ex, ey, cb, ct, cw = sm(5), sm(6), sm(3), sm(2), sm(4)
EYES = {str(fr): [round(ex[fr], 1), round(ey[fr], 1)] for fr in frs}
def clip_at(fr):
    for c in CLIPS:
        if c[1] <= fr < c[2]: return c
    return CLIPS[-1]
def scale_at(fr):
    c = clip_at(fr)
    if c[4] != 'cam': return None
    return c[5] + (c[6] - c[5]) * (fr - c[1]) / max(1, c[2] - c[1] - 1)
def chin_screen(fr):
    s = scale_at(fr); return None if s is None else ey[fr] + (cb[fr] - ey[fr]) * s + 14
def top_screen(fr):  # tope del pelo ≈ tope de la caja de la cara − 0,4 × ancho de la cara
    s = scale_at(fr); return None if s is None else ey[fr] + (ct[fr] - 0.4 * cw[fr] - ey[fr]) * s
NUM = {}
ws = list(words)
EST = {'maratones,': 't', 'weston': 'b', 'ideal': 'b', 'activa.': 't', 'kilómetros': 'b', 'senderos': 't', 'correr,': 'b', 'caminar': 'b',
       'bicicleta,': 'b', 'naturaleza,': 't', 'lagos': 't', 'verdes,': 't', 'regional': 'b', 'park': 'b', 'familia,': 't',
       'deportivas': 't', 'especial': 'b', 'weston,': 'b', 'cotidiana.': 't', 'dónde': 'b', 'cómo': 't', 'mudarte': 'b', 'escribime,': 's'}
for w in ws:
    if w['w'] == 'cien': w['w'] = '100'
fw = [(w['w'], max(0, round((w['s'] - 0.04) * FPS)), round(w['e'] * FPS)) for w in ws]
fw = [(w, max(f, clip_at(min(f + 2, TOTAL - 1))[1]), e) for (w, f, e) in fw]
def kind(f): return clip_at(f)[4]
groups = []; cur = []
for (w, f, e) in fw:
    if cur and (len(cur) >= 3 or sum(len(x[0]) for x in cur) + len(w) > 17 or cur[-1][0][-1] in ',.?' or kind(f) != kind(cur[0][1])
                or clip_at(f + 2) is not clip_at(cur[0][1] + 2)):
        groups.append(cur); cur = []
    cur.append((w, f, e))
groups.append(cur)
subs = []
for gi, g in enumerate(groups):
    a = g[0][1]; b = groups[gi + 1][0][1] if gi + 1 < len(groups) else TOTAL
    b = min(b, g[-1][2] + 12)
    out = []
    for w, _, _ in g:
        k = w.strip('¿').lower(); st = EST.get(k, 'm'); w = w.rstrip(',.')
        out.append([w.upper() if st in 'bst' else w, st])
    cc = [chin_screen(f) for f in range(a, b) if chin_screen(f) is not None]
    cam = len(cc) > (b - a) / 2
    y = min(1360, round(max(cc) + 20)) if cam else 960
    subs.append(dict(a=a, b=b, ws=out, y=y, cam=cam))
def top_min(a, b): return round(min(x for x in (top_screen(f) for f in range(a, b)) if x is not None))
TOP = {'hook': top_min(1, 208), 'park': top_min(430, 533), 'cta': top_min(852, TOTAL)}
json.dump(dict(total=TOTAL, clips=CLIPS, eyes=EYES, top=TOP), open(OUT + 'data.json', 'w'))
json.dump(subs, open(OUT + 'subs.json', 'w'), ensure_ascii=False)
for s in subs: print(s['a'], s['b'], s['y'], s['cam'], ' '.join(w for w, _ in s['ws']))
print('tope del pelo en pantalla', TOP)
for fr in [1, 100, 207, 410, 470, 532, 853, 956, 958, 1070]:
    print(fr, 'ojos', EYES.get(str(fr)), 'mentón', round(chin_screen(fr) or 0), 'pelo', round(top_screen(fr) or 0))
