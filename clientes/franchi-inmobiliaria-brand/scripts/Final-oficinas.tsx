// FRI L (14-11 Oficinas a estrenar): plantilla de acabado con Conecta (pastillas de lugares), Ambientes (ficha compacta), Mapa con varios destinos y Alquiler tachado. Va en src/<video>/ junto a Video.tsx, data.json y textos.json.
import React from 'react';
import {
  AbsoluteFill, Audio, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, Easing,
} from 'remotion';
import {DATA, FPS, camTransform} from './Video';
import tx from './textos.json';

// FRI 14-11 Oficinas a estrenar (Complejo Lamas) — acabado. Base: 15-11 Complejo Lamas. 30 fps, pauta: contenido hasta y = 1250
type Clip = [string, number, number, number, string, number];
type Sub = {a: number; b: number; t: string; y: number; cam: boolean};
type Tit = {type: string; a: number; b: number; y?: number; lines: Record<string, number>};
const T = tx as unknown as {subs: Sub[]; titulos: Tit[]; leaks: number[]};

const ROJO = '#C21137', ROJO2 = '#E8436A', BEIGE = '#D2C3B7', NAVY = '#17416B', NAVY2 = '#3E7CC4';
const INTER = 'Inter';
const SOMBRA_SUB = 'drop-shadow(0 2px 3px rgba(0,0,0,0.8)) drop-shadow(0 4px 16px rgba(0,0,0,0.65))';
const SOMBRA = 'drop-shadow(0 2px 4px rgba(0,0,0,0.55)) drop-shadow(0 6px 20px rgba(0,0,0,0.45))';

const FONTS: [string, string, string][] = [
  ['Inter-Medium.ttf', '500', 'normal'], ['Inter-MediumItalic.ttf', '500', 'italic'], ['Inter-Black.ttf', '900', 'normal'],
  ['Inter-BlackItalic.ttf', '900', 'italic'], ['Inter-LightItalic.ttf', '300', 'italic'], ['Inter-Bold.ttf', '700', 'normal'],
];
const fontHandle = delayRender('fuentes');
Promise.all(FONTS.map(([file, weight, style]) =>
  new FontFace(INTER, `url(${staticFile('fri1411/fonts/' + file)})`, {weight, style}).load().then((ff) => document.fonts.add(ff))))
  .then(() => continueRender(fontHandle));

// ---------- transiciones ----------
type Corte = {f: number; tipo: 'zoom' | 'whip'; dir: number};
export const CORTES: Corte[] = (() => {
  const bloques = new Set(T.leaks);
  const out: Corte[] = [];
  DATA.clips.forEach((c, i) => {
    if (i === 0) return;
    const p = DATA.clips[i - 1];
    out.push({f: c[1], tipo: bloques.has(c[1]) || c[4] === 'cam' || p[4] === 'cam' ? 'zoom' : 'whip', dir: i % 2 ? 1 : -1});
  });
  return out;
})();
const efecto = (fr: number) => {
  for (const c of CORTES) {
    const d = fr - c.f + 0.5;
    if (Math.abs(d) < 4) return {c, e: 1 - Math.abs(d) / 4, antes: d < 0};
  }
  return null;
};
const src = (n: string) => staticFile(`fri1411/${n.startsWith('s_') ? n : 'v' + n}.mp4`);

const Plano: React.FC<{i: number}> = ({i}) => {
  const frame = useCurrentFrame();
  const [name, a, b, srcIn, kind, rate] = DATA.clips[i] as Clip;
  const fr = a + frame;
  const cam = kind === 'cam';
  let z = 1, ox = 540, oy = 960;
  const camT = cam ? camTransform(name, srcIn + frame / FPS, Math.min(1, frame / Math.max(1, b - a))) : null;
  if (camT) {
    ox = camT.tx; oy = camT.ty;   // el zoom-blur crece desde los ojos (quedan quietos)
  } else {
    z = interpolate(frame, [0, b - a], [1.03, 1.09]);
  }
  const ef = efecto(fr);
  let tX = 0, hb = 0, blur = 0;
  if (ef) {
    const e = ef.e * ef.e;
    if (ef.c.tipo === 'zoom') {
      z *= 1 + 0.3 * e; blur = 14 * e;
    } else {
      tX = (ef.antes ? -1 : 1) * ef.c.dir * 260 * e; z *= 1 + 0.5 * e; hb = 40 * e;
    }
  }
  const fid = `hb${fr}`;
  const video = cam ? (
    <OffthreadVideo src={src(name)} startFrom={Math.round(srcIn * FPS)} muted
      style={{position: 'absolute', left: 0, top: 0, width: 2160, height: 3840, transformOrigin: '0 0',
        transform: camT!.css}} />
  ) : (
    <OffthreadVideo src={src(name)} startFrom={Math.round(srcIn * FPS)} playbackRate={rate} muted />
  );
  return (
    <AbsoluteFill style={{
      transform: `translateX(${tX}px) scale(${z})`, transformOrigin: `${ox}px ${oy}px`, overflow: 'hidden',
      filter: hb > 0.5 ? `url(#${fid})` : blur > 0.3 ? `blur(${blur}px)` : undefined,
    }}>
      {hb > 0.5 && (
        <svg width={0} height={0} style={{position: 'absolute'}}>
          <filter id={fid} x="-10%" y="0" width="120%" height="100%"><feGaussianBlur stdDeviation={`${hb} 0`} /></filter>
        </svg>
      )}
      {video}
    </AbsoluteFill>
  );
};

const LightLeak: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <>
      {T.leaks.map((c) => {
        const k = interpolate(fr, [c - 12, c, c + 14], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        if (k <= 0) return null;
        const p = (fr - c + 12) / 26;
        return (
          <AbsoluteFill key={c} style={{mixBlendMode: 'screen', opacity: k}}>
            <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 55% at ${10 + 80 * p}% ${25 + 30 * p}%, rgba(255,150,60,0.95), rgba(255,90,70,0.55) 45%, rgba(0,0,0,0) 75%)`}} />
            <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 45% at ${90 - 70 * p}% ${75 - 30 * p}%, rgba(255,110,160,0.8), rgba(0,0,0,0) 70%)`}} />
            <AbsoluteFill style={{backgroundColor: `rgba(255,220,180,${0.3 * k})`}} />
          </AbsoluteFill>
        );
      })}
    </>
  );
};

// ---------- texto ----------
const gradText = (from: string, to: string): React.CSSProperties => ({
  background: `linear-gradient(180deg, ${from} 20%, ${to} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
  paddingTop: '0.3em', marginTop: '-0.3em', paddingBottom: '0.12em', marginBottom: '-0.12em',
});
const BEIGE_G = gradText('#FFFFFF', BEIGE);
const ROJO_G = gradText(ROJO2, ROJO);
const GLOW = 'drop-shadow(0 0 2px #fff) drop-shadow(0 0 3px rgba(255,255,255,0.9))';
const golpe: React.CSSProperties = {fontWeight: 900, fontStyle: 'normal', textTransform: 'uppercase', color: 'white',
  WebkitTextStroke: '9px black', paintOrder: 'stroke fill', fontSize: '1.12em'};

const rich = (t: string) => t.split(/(\*[^*]+\*|\^[^^]+\^|#[^#]+#)/).filter(Boolean).map((p, i) => {
  if (p.startsWith('*')) return <span key={i} style={{fontWeight: 900}}>{p.slice(1, -1)}</span>;
  if (p.startsWith('^')) return <span key={i} style={{fontWeight: 900, ...ROJO_G, filter: GLOW}}>{p.slice(1, -1)}</span>;
  if (p.startsWith('#')) return <span key={i} style={golpe}>{p.slice(1, -1)}</span>;
  return <span key={i}>{p}</span>;
});

const Subtitulo: React.FC<{s: Sub}> = ({s}) => {
  const fr = useCurrentFrame(); const dur = s.b - s.a;
  const sp = spring({frame: fr, fps: FPS, config: {damping: 12, stiffness: 190}});
  const op = interpolate(fr, [0, 2, Math.max(3, dur - 3), Math.max(4, dur)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 180, width: 720, top: s.y, transform: `translateY(${s.cam ? 0 : -50}%) scale(${interpolate(sp, [0, 1], [0.78, 1])})`,
      transformOrigin: s.cam ? '50% 0%' : '50% 50%', opacity: op, textAlign: 'center', fontFamily: INTER, fontWeight: 500,
      fontStyle: 'italic', fontSize: 74, lineHeight: 1.0, letterSpacing: '-0.045em', color: 'white', filter: SOMBRA_SUB}}>
      {rich(s.t)}
    </div>
  );
};

const Linea: React.FC<{d: number; children: React.ReactNode; style?: React.CSSProperties; from?: 'up' | 'pop' | 'slam'}> = ({d, children, style, from = 'pop'}) => {
  const fr = useCurrentFrame() - d;
  if (fr < 0) return <div style={{...style, visibility: 'hidden'}}>{children}</div>;
  const sp = spring({frame: fr, fps: FPS, config: {damping: 11, stiffness: 200}});
  const tr = from === 'up' ? `translateY(${interpolate(sp, [0, 1], [28, 0])}px)`
    : from === 'slam' ? `scale(${interpolate(sp, [0, 1], [1.6, 1])}) rotate(${interpolate(sp, [0, 1], [-8, -2])}deg)`
      : `scale(${interpolate(sp, [0, 1], [0.6, 1])})`;
  return <div style={{...style, opacity: Math.min(1, sp * 1.6), transform: tr}}>{children}</div>;
};

const Pastilla: React.FC<{d: number; size?: number; children: React.ReactNode}> = ({d, size = 100, children}) => (
  <Linea d={d} style={{display: 'flex', justifyContent: 'center', marginTop: 16}}>
    <div style={{background: `linear-gradient(135deg, ${ROJO2} 0%, ${ROJO} 70%)`, borderRadius: 26, padding: '4px 34px 12px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.35)'}}>
      <span style={{fontWeight: 900, fontSize: size, letterSpacing: '-0.05em', lineHeight: 1, display: 'inline-block', ...gradText('#FFF6EE', BEIGE)}}>{children}</span>
    </div>
  </Linea>
);

// bloque de título: "y" es el tope, o la base si bottom (anclado sobre la cabeza de la vocera)
const Bloque: React.FC<{y: number; dur: number; mid?: boolean; bottom?: boolean; children: React.ReactNode}> = ({y, dur, mid, bottom, children}) => {
  const fr = useCurrentFrame();
  const op = interpolate(fr, [0, 2, dur - 4, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 180, width: 720, top: y, transform: mid ? 'translateY(-50%)' : bottom ? 'translateY(-100%)' : undefined, opacity: op,
      textAlign: 'center', fontFamily: INTER, color: 'white', letterSpacing: '-0.045em', filter: SOMBRA}}>
      {children}
    </div>
  );
};
const bajada = (size = 56): React.CSSProperties => ({fontWeight: 500, fontStyle: 'italic', fontSize: size, lineHeight: 1.0});

const Contador: React.FC<{d: number; to: number}> = ({d, to}) => {
  const fr = useCurrentFrame() - d;
  const v = Math.round(interpolate(fr, [0, 16], [0, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}));
  return <>{v}</>;
};

const Check: React.FC<{k: number; size?: number}> = ({k, size = 50}) => (
  <div style={{transform: `scale(${k})`, width: size, height: size, borderRadius: size / 2, background: `linear-gradient(135deg, ${ROJO2}, ${ROJO})`,
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    <svg width={size * 0.6} height={size * 0.6} viewBox="-15 -15 30 30"><path d="M-8 0 L-2 7 L9 -7" fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
);

// ---------- motion 1: "conecta" Chacras · Luján · Centro (pastillas unidas por una línea punteada) ----------
const Lugar: React.FC<{d: number; children: React.ReactNode}> = ({d, children}) => {
  const fr = useCurrentFrame() - d;
  const sp = spring({frame: fr, fps: FPS, config: {damping: 10, stiffness: 220}});
  return (
    <div style={{opacity: fr < 0 ? 0 : Math.min(1, sp * 1.6), transform: `scale(${fr < 0 ? 0.5 : interpolate(sp, [0, 1], [0.5, 1])})`,
      background: 'white', borderRadius: 40, padding: '8px 24px 12px', boxShadow: '0 10px 28px rgba(0,0,0,0.35)', whiteSpace: 'nowrap',
      fontWeight: 900, fontStyle: 'italic', fontSize: 46, color: NAVY, letterSpacing: '-0.045em', lineHeight: 1}}>{children}</div>
  );
};
const Conecta: React.FC<{t: Tit}> = ({t}) => {
  const fr = useCurrentFrame(); const dur = t.b - t.a;
  const L = (n: string) => t.lines[n] - t.a;
  const linea = interpolate(fr, [L('chacras'), L('centro') + 4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <Bloque y={t.y ?? 669} bottom dur={dur}>
      <Linea d={L('l1')} from="up" style={bajada(52)}>es el punto que <b style={{fontWeight: 900}}>conecta</b></Linea>
      <div style={{position: 'relative', display: 'flex', justifyContent: 'center', gap: 22, marginTop: 22}}>
        <div style={{position: 'absolute', left: 120, right: 120, top: '50%', height: 0, borderTop: '6px dotted rgba(255,255,255,0.95)',
          clipPath: `inset(0 ${100 - linea * 100}% 0 0)`}} />
        <Lugar d={L('chacras')}>CHACRAS</Lugar>
        <Lugar d={L('lujan')}>LUJÁN</Lugar>
        <Lugar d={L('centro')}>CENTRO</Lugar>
      </div>
      <Linea d={L('min')} from="up" style={{...bajada(56), marginTop: 18}}>en <b style={{fontWeight: 900, ...ROJO_G, filter: GLOW}}>minutos</b></Linea>
    </Bloque>
  );
};

// ---------- motion 2: ficha de ambientes (tarjetas compactas arriba, sobre el techo / la franja libre) ----------
const ICO: Record<string, React.ReactNode> = {
  bano: <g><path d="M-14 -16 L-14 4 Q-14 16 0 16 Q14 16 14 4 L14 -4 L-8 -4 L-8 -16 Z" fill="#fff" /><rect x={-6} y={14} width={12} height={8} rx={2} fill="#fff" /><circle cx={4} cy={-14} r={4} fill={ROJO} /></g>,
  kit: <g><rect x={-18} y={-6} width={32} height={22} rx={5} fill="#fff" /><path d="M14 0 Q24 0 24 6 Q24 12 14 12" fill="none" stroke="#fff" strokeWidth={4} /><path d="M-8 -12 Q-4 -18 -8 -24 M2 -12 Q6 -18 2 -24" fill="none" stroke={ROJO} strokeWidth={3.5} strokeLinecap="round" /></g>,
  balcon: <g><rect x={-22} y={-20} width={44} height={6} rx={3} fill="#fff" /><rect x={-22} y={14} width={44} height={6} rx={3} fill="#fff" />{[-16, -6, 4, 14].map((x) => <rect key={x} x={x - 2} y={-14} width={4} height={28} fill="#fff" />)}<circle cx={0} cy={-27} r={5} fill={ROJO} /></g>,
  auto: <g><path d="M-22 6 L-18 -6 Q-16 -12 -10 -12 L10 -12 Q16 -12 18 -6 L22 6 L22 14 L-22 14 Z" fill="#fff" /><circle cx={-12} cy={14} r={6} fill={NAVY} stroke="#fff" strokeWidth={3} /><circle cx={12} cy={14} r={6} fill={NAVY} stroke="#fff" strokeWidth={3} /><rect x={-12} y={-8} width={24} height={8} rx={2} fill={ROJO} /></g>,
};
const Ficha: React.FC<{d: number; icon: string; children: React.ReactNode}> = ({d, icon, children}) => {
  const fr = useCurrentFrame() - d;
  const sp = spring({frame: fr, fps: FPS, config: {damping: 12, stiffness: 190}});
  const ck = spring({frame: fr - 4, fps: FPS, config: {damping: 10, stiffness: 230}});
  return (
    <div style={{height: 84, marginBottom: 14, display: 'flex', justifyContent: 'center', opacity: fr < 0 ? 0 : Math.min(1, sp * 1.6),
      transform: `translateX(${fr < 0 ? -60 : interpolate(sp, [0, 1], [-60, 0])}px)`}}>
      <div style={{width: 600, height: 84, borderRadius: 24, background: 'white', display: 'flex', alignItems: 'center', gap: 20, padding: '0 20px',
        boxShadow: '0 12px 34px rgba(0,0,0,0.35)'}}>
        <div style={{width: 60, height: 60, borderRadius: 30, background: `linear-gradient(135deg, ${NAVY2}, ${NAVY})`, display: 'flex', alignItems: 'center',
          justifyContent: 'center', flexShrink: 0}}>
          <svg width={50} height={50} viewBox="-30 -30 60 60">{ICO[icon]}</svg>
        </div>
        <div style={{flex: 1, textAlign: 'left', fontFamily: INTER, color: NAVY, letterSpacing: '-0.045em', lineHeight: 1, whiteSpace: 'nowrap'}}>{children}</div>
        <Check k={fr < 4 ? 0 : ck} size={46} />
      </div>
    </div>
  );
};
const Ambientes: React.FC<{t: Tit}> = ({t}) => {
  const fr = useCurrentFrame(); const dur = t.b - t.a;
  const L = (n: string) => t.lines[n] - t.a;
  const op = interpolate(fr, [0, 3, dur - 4, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const big = {fontWeight: 900, fontSize: 40} as const; const small = {fontWeight: 500, fontStyle: 'italic', fontSize: 34} as const;
  return (
    <AbsoluteFill style={{opacity: op}}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,18,34,0.15) 10%, rgba(8,18,34,0.5) 22%, rgba(8,18,34,0.45) 36%, rgba(8,18,34,0) 46%)'}} />
      <div style={{position: 'absolute', left: 0, width: 1080, top: 300}}>
        <Ficha d={L('bano')} icon="bano"><span style={big}>BAÑO</span> <span style={small}>propio</span></Ficha>
        <Ficha d={L('kit')} icon="kit"><span style={big}>KITCHENETTE</span></Ficha>
        <Ficha d={L('balcon')} icon="balcon"><span style={big}>BALCÓN</span></Ficha>
        <Ficha d={L('cochera')} icon="auto"><span style={big}>COCHERA</span> <span style={small}>propia</span></Ficha>
      </div>
    </AbsoluteFill>
  );
};

// ---------- motion 3: mapa esquemático Complejo Lamas → Chacras · Centro · Luján (sobre el drone de Mendoza) ----------
const Pin: React.FC<{x: number; y: number; k: number; color: string; s?: number}> = ({x, y, k, color, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <ellipse cx={0} cy={4} rx={16} ry={6} fill="rgba(0,0,0,0.3)" />
    <path d="M0 0 C-10 -14 -26 -26 -26 -46 A26 26 0 1 1 26 -46 C26 -26 10 -14 0 0 Z" fill={color} stroke="#fff" strokeWidth={5} />
    <circle cx={0} cy={-46} r={10} fill="#fff" />
  </g>
);
const Mapa: React.FC<{t: Tit}> = ({t}) => {
  const fr = useCurrentFrame(); const dur = t.b - t.a;
  const L = (n: string) => t.lines[n] - t.a;
  const op = interpolate(fr, [0, 4, dur - 4, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const calle = interpolate(fr, [0, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const sp = (d: number) => spring({frame: fr - d, fps: FPS, config: {damping: 10, stiffness: 210}});
  const lbl = (d: number) => (fr < d ? 0 : Math.min(1, spring({frame: fr - d, fps: FPS, config: {damping: 12, stiffness: 200}}) * 1.6));
  const prog = (d0: number, d1: number) => interpolate(fr, [d0, d1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const A = {x: 60, y: 60};
  const DEST = [
    {x: -240, y: -150, d0: L('ruta'), d1: L('chacras') + 2, c: NAVY2},
    {x: 210, y: -330, d0: L('otros') - 4, d1: L('otros') + 10, c: NAVY2},
    {x: -150, y: 290, d0: L('otros'), d1: L('otros') + 14, c: NAVY2},
  ];
  return (
    <AbsoluteFill style={{opacity: op}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 85% 55% at 50% 48%, rgba(23,65,107,0.74), rgba(23,65,107,0.5) 70%, rgba(23,65,107,0.3))`}} />
      <svg width={1080} height={1920} viewBox="-540 -900 1080 1920" style={{position: 'absolute', inset: 0}}>
        <defs><clipPath id="calle"><rect x={-540} y={-900 + 1920 * (1 - calle)} width={1080} height={1920} /></clipPath></defs>
        <g clipPath="url(#calle)">
          <path d="M-40 360 C 20 200, 80 -80, 230 -440" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth={30} strokeLinecap="round" />
          <path d="M-40 360 C 20 200, 80 -80, 230 -440" fill="none" stroke={NAVY} strokeWidth={4} strokeDasharray="22 22" strokeLinecap="round" />
        </g>
        {DEST.map((D0, i) => {
          const r = prog(D0.d0, D0.d1); const rx = A.x + (D0.x - A.x) * r, ry = A.y + (D0.y - A.y) * r;
          return (
            <g key={i}>
              {r > 0 && <line x1={A.x} y1={A.y} x2={rx} y2={ry} stroke={ROJO2} strokeWidth={9} strokeDasharray="2 18" strokeLinecap="round" />}
              {r > 0.02 && r < 0.98 && <circle cx={rx} cy={ry} r={11} fill="#fff" stroke={ROJO} strokeWidth={5} />}
              <Pin x={D0.x} y={D0.y} k={fr < D0.d1 - 2 ? 0 : sp(D0.d1 - 2)} color={D0.c} s={i ? 0.8 : 1} />
            </g>
          );
        })}
        <Pin x={A.x} y={A.y} k={sp(6)} color={ROJO} />
      </svg>
      <div style={{position: 'absolute', left: 540 + 105, top: 900 + 40, fontFamily: INTER, color: 'white', letterSpacing: '-0.04em',
        lineHeight: 0.95, opacity: lbl(10), filter: SOMBRA}}>
        <div style={{fontWeight: 500, fontStyle: 'italic', fontSize: 32}}>Complejo</div>
        <div style={{fontWeight: 900, fontSize: 46}}>LAMAS</div>
      </div>
      <div style={{position: 'absolute', left: 540 + 135, top: 900 - 175, width: 220, fontFamily: INTER, color: 'white', letterSpacing: '-0.03em',
        transform: 'rotate(-67deg)', transformOrigin: '0 0', fontWeight: 900, fontStyle: 'italic', fontSize: 30, opacity: lbl(4), filter: SOMBRA, whiteSpace: 'nowrap'}}>
        SAN MARTÍN
      </div>
      <div style={{position: 'absolute', left: 540 - 240 - 170, top: 900 - 150 - 150, width: 340, textAlign: 'center', fontFamily: INTER,
        letterSpacing: '-0.045em', lineHeight: 0.88, opacity: lbl(DEST[0].d1), filter: SOMBRA}}>
        <div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 64, ...BEIGE_G}}>CHACRAS</div>
      </div>
      <div style={{position: 'absolute', left: 540 + 210 - 150, top: 900 - 330 - 120, width: 300, textAlign: 'center', fontFamily: INTER,
        letterSpacing: '-0.045em', opacity: lbl(DEST[1].d1), filter: SOMBRA}}>
        <div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 52, ...BEIGE_G}}>CENTRO</div>
      </div>
      <div style={{position: 'absolute', left: 540 - 150 + 34, top: 900 + 290 - 52, fontFamily: INTER, letterSpacing: '-0.045em', opacity: lbl(DEST[2].d1), filter: SOMBRA}}>
        <div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 52, ...BEIGE_G}}>LUJÁN</div>
      </div>
      <div style={{position: 'absolute', left: 540 - 420, top: 900 + 40, width: 300, textAlign: 'right', fontFamily: INTER, color: 'white',
        letterSpacing: '-0.04em', opacity: lbl(L('ruta') + 4), filter: SOMBRA_SUB}}>
        <span style={{fontWeight: 500, fontStyle: 'italic', fontSize: 40}}>a </span><span style={{fontWeight: 900, fontSize: 48}}>minutos</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- motion 4: dejar de pagar ALQUILER (tachón rojo) ----------
const Alquiler: React.FC<{t: Tit}> = ({t}) => {
  const fr = useCurrentFrame(); const dur = t.b - t.a;
  const L = (n: string) => t.lines[n] - t.a;
  const op = interpolate(fr, [0, 3, dur - 4, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const tach = interpolate(fr, [L('alq') + 7, L('alq') + 15], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const meses = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  return (
    <AbsoluteFill style={{opacity: op}}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,18,34,0) 28%, rgba(8,18,34,0.62) 40%, rgba(8,18,34,0.62) 62%, rgba(8,18,34,0) 74%)'}} />
      <div style={{position: 'absolute', left: 180, width: 720, top: 960, transform: 'translateY(-50%)', textAlign: 'center', fontFamily: INTER, color: 'white',
        letterSpacing: '-0.045em', filter: SOMBRA}}>
        <Linea d={L('l1')} from="up" style={bajada(56)}>y dejar de <b style={{fontWeight: 900}}>pagar</b></Linea>
        <Linea d={L('alq')} style={{marginTop: 8}}>
          <div style={{position: 'relative', display: 'inline-block'}}>
            <div style={{fontWeight: 900, fontSize: 128, lineHeight: 0.95}}>ALQUILER</div>
            <div style={{position: 'absolute', left: -14, right: -14, top: '52%', height: 16, borderRadius: 8, background: `linear-gradient(90deg, ${ROJO2}, ${ROJO})`,
              transform: `rotate(-4deg) scaleX(${tach})`, transformOrigin: '0 50%', boxShadow: '0 4px 14px rgba(0,0,0,0.4)'}} />
          </div>
        </Linea>
        <Linea d={L('meses')} from="up" style={{...bajada(50), marginTop: 10}}>todos los <b style={{fontWeight: 900}}>meses</b></Linea>
        <div style={{display: 'flex', justifyContent: 'center', gap: 10, marginTop: 22}}>
          {meses.map((m, i) => {
            const d = L('meses') + 2 + i * 2; const k = fr < d ? 0 : spring({frame: fr - d, fps: FPS, config: {damping: 11, stiffness: 230}});
            const x = fr >= L('alq') + 15 + i ? 1 : 0;
            return (
              <div key={i} style={{width: 44, height: 50, borderRadius: 10, background: 'white', transform: `scale(${k})`, position: 'relative',
                display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 4, boxShadow: '0 6px 14px rgba(0,0,0,0.3)', overflow: 'hidden'}}>
                <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 12, background: NAVY}} />
                <span style={{fontWeight: 900, fontSize: 24, color: NAVY, letterSpacing: 0}}>{m}</span>
                {x > 0 && <svg width={44} height={50} style={{position: 'absolute', inset: 0}}><path d="M10 14 L34 44 M34 14 L10 44" stroke={ROJO} strokeWidth={5} strokeLinecap="round" /></svg>}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- títulos ----------
const Titulo: React.FC<{t: Tit}> = ({t}) => {
  const dur = t.b - t.a;
  const L = (n: string) => t.lines[n] - t.a;
  switch (t.type) {
    case 'hook': // frente del edificio, sobre la cabeza del agente (cruza el corte a la toma 2)
      return (
        <Bloque y={t.y ?? 740} bottom dur={dur}>
          <Linea d={L('l1')} from="up" style={bajada(56)}>Comprar una</Linea>
          <Linea d={L('l2')} style={{marginTop: 6, display: 'flex', justifyContent: 'center'}}><div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 150, lineHeight: 0.9, whiteSpace: 'nowrap', ...BEIGE_G}}>OFICINA</div></Linea>
          <Linea d={L('l3')} from="up" style={{...bajada(62), marginTop: 4}}>a <b style={{fontWeight: 900}}>estrenar</b></Linea>
          <Linea d={L('l4')} from="up" style={{...bajada(50), marginTop: 18}}>es <b style={{fontWeight: 900}}>invertir bien</b></Linea>
          <Linea d={L('l5')} from="up" style={{...bajada(50), marginTop: 4}}>tu <b style={{fontWeight: 900, ...ROJO_G, filter: GLOW}}>capital</b></Linea>
        </Bloque>
      );
    case 'barrio':
      return (
        <Bloque y={t.y ?? 737} bottom dur={dur}>
          <Linea d={L('l1')} from="up" style={bajada(50)}>sobre calle <b style={{fontWeight: 900}}>San Martín</b>, en</Linea>
          <Linea d={L('barrio')} style={{marginTop: 8, display: 'flex', justifyContent: 'center'}}><div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 104, lineHeight: 0.9, whiteSpace: 'nowrap', ...BEIGE_G}}>CARRODILLA</div></Linea>
        </Bloque>
      );
    case 'conecta': return <Conecta t={t} />;
    case 'precio':
      return (
        <Bloque y={t.y ?? 700} bottom dur={dur}>
          <Linea d={L('l1')} from="up" style={bajada(52)}>por</Linea>
          <Pastilla d={L('precio')} size={92}>USD 110.000</Pastilla>
        </Bloque>
      );
    case 'm2': // arriba: techo del ambiente / franja libre de las tomas horizontales
      return (
        <Bloque y={470} mid dur={dur}>
          <Linea d={L('num')}><div style={{fontWeight: 900, fontSize: 210, lineHeight: 0.9, ...BEIGE_G}}><Contador d={L('num')} to={48} /><span style={{fontSize: 106}}> m²</span></div></Linea>
          <Linea d={L('l2')} from="up" style={{...bajada(60), marginTop: 10}}>un ambiente <b style={{fontWeight: 900}}>amplio</b></Linea>
          <Linea d={L('l3')} from="up" style={{...bajada(60), marginTop: 4}}>y <b style={{fontWeight: 900}}>luminoso</b></Linea>
        </Bloque>
      );
    case 'ambientes': return <Ambientes t={t} />;
    case 'lamas':
      return (
        <Bloque y={455} mid dur={dur}>
          <Linea d={L('l1')} from="up" style={bajada(56)}>Es parte del</Linea>
          <Linea d={L('barrio')} style={{marginTop: 8}}><div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 124, lineHeight: 0.88, ...BEIGE_G}}>COMPLEJO<br />LAMAS</div></Linea>
        </Bloque>
      );
    case 'mapa': return <Mapa t={t} />;
    case 'alquiler': return <Alquiler t={t} />;
    case 'sola':
      return (
        <Bloque y={460} mid dur={dur}>
          <Linea d={L('l1')} from="up" style={bajada(60)}>se <b style={{fontWeight: 900}}>alquila</b></Linea>
          <Linea d={L('sola')} from="slam" style={{marginTop: 4}}><div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 180, lineHeight: 0.9, ...BEIGE_G}}>SOLA</div></Linea>
        </Bloque>
      );
    case 'cta':
      return (
        <Bloque y={t.y ?? 646} bottom dur={dur}>
          <Linea d={L('l1')} style={{display: 'flex', justifyContent: 'center'}}><div style={{fontWeight: 900, fontSize: 108, lineHeight: 0.92, whiteSpace: 'nowrap', ...BEIGE_G}}>ESCRIBIME</div></Linea>
          <div style={{...bajada(50), marginTop: 10, display: 'flex', justifyContent: 'center', gap: 12, whiteSpace: 'nowrap'}}>
            <Linea d={L('wa')} from="up">por <b style={{fontWeight: 900}}>WhatsApp</b></Linea>
            <Linea d={L('coord')} from="up">y <b style={{fontWeight: 900}}>coordinamos</b></Linea>
          </div>
          <Pastilla d={L('semana')} size={76}>ESTA SEMANA</Pastilla>
        </Bloque>
      );
  }
  return null;
};

const Guias: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 980, border: '3px solid rgba(255,0,0,0.8)'}} />
    <div style={{position: 'absolute', left: 539, top: 0, width: 2, height: 1920, background: 'rgba(0,200,255,0.6)'}} />
  </AbsoluteFill>
);

export const FRI1411: React.FC<{guias?: boolean; audio?: string}> = ({guias, audio = 'fri1411/mix.wav'}) => (
  <AbsoluteFill style={{backgroundColor: 'black'}}>
    {DATA.clips.map((c, i) => (
      <Sequence key={i} from={c[1]} durationInFrames={c[2] - c[1]}><Plano i={i} /></Sequence>
    ))}
    <LightLeak />
    {T.subs.map((s, i) => (
      <Sequence key={'s' + i} from={s.a} durationInFrames={s.b - s.a}><Subtitulo s={s} /></Sequence>
    ))}
    {T.titulos.map((t, i) => (
      <Sequence key={'t' + i} from={t.a} durationInFrames={t.b - t.a}><Titulo t={t} /></Sequence>
    ))}
    {guias && <Guias />}
    <Audio src={staticFile(audio)} />
  </AbsoluteFill>
);
