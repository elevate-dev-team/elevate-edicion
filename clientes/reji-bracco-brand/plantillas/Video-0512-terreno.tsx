import React from 'react';
import {
  AbsoluteFill, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring,
  staticFile, useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';
import WJ from './words.json';

// REB 05-12 "Antes de firmar, te muestro el terreno" — acabado (audio aparte, se pega con ffmpeg)
export const FPS = 30;
export const REB0512_FRAMES = 549;
const DUR = REB0512_FRAMES / FPS;
const VERDE = '#5D8776', MOSTAZA = '#CDBC31', CREMA = '#F2EBC7', VOSC = '#3A5248', OSCURO = 'rgba(30,45,40,0.88)';
const MS = 'Montserrat';

const FONTS: [string, string][] = [
  ['Montserrat-Light.ttf', '300'], ['Montserrat-SemiBold.ttf', '600'], ['Montserrat-Bold.ttf', '700'], ['Montserrat-Black.ttf', '900'],
];
const fontHandle = delayRender('fuentes');
Promise.all(FONTS.map(([file, weight]) =>
  new FontFace(MS, `url(${staticFile('fonts/' + file)})`, {weight}).load().then((ff) => document.fonts.add(ff))))
  .then(() => continueRender(fontHandle));

const WORDS = WJ as [string, number, number][];
const ws = (i: number) => WORDS[i][1];
const we = (i: number) => WORDS[i][2];

// ---------- tramos ----------
const F = [0, 69, 129, 200, 252, 282, 337, 374, 445, REB0512_FRAMES];
const T = F.map((f) => f / FPS);
type Clip = {a: number; b: number; z0: number; z1: number; ox: number; oy: number};
const OJOS0: [number, number] = [486, 657], OJOS8: [number, number] = [540, 775];
const CLIPS: Clip[] = [
  {a: F[0], b: F[1], z0: 1.0, z1: 1.06, ox: OJOS0[0], oy: OJOS0[1]},
  ...[1, 2, 3, 4, 5, 6, 7].map((i) => ({a: F[i], b: F[i + 1], z0: 1, z1: 1, ox: 540, oy: 960})),
  {a: F[8], b: F[9], z0: 1.0, z1: 1.04, ox: OJOS8[0], oy: OJOS8[1]},
];
const CORTES: [number, 'zoom' | 'whip', number, number][] = [
  [T[1], 'zoom', 540, 960], [T[2], 'whip', 540, 960], [T[3], 'whip', 540, 960], [T[4], 'zoom', 540, 960],
  [T[5], 'whip', 540, 960], [T[6], 'whip', 540, 960], [T[7], 'whip', 540, 960], [T[8], 'zoom', ...OJOS8],
];
const RADIO = 3.5;
const trans = (t: number) => {
  let e = 0, c = CORTES[0];
  for (const k of CORTES) {
    const v = 1 - Math.abs(t - k[0]) * FPS / RADIO;
    if (v > e) { e = v; c = k; }
  }
  return {e: Math.max(0, e), side: t < c[0] ? -1 : 1, c};
};
const transStyle = (t: number): React.CSSProperties => {
  const {e, side, c} = trans(t);
  if (e <= 0) return {};
  if (c[1] === 'whip') return {transform: `translateX(${-side * 150 * e}px) scale(${1 + 0.32 * e})`, filter: `url(#whip${Math.round(e * 10)})`};
  return {transform: `scale(${1 + 0.22 * e})`, transformOrigin: `${c[2]}px ${c[3]}px`, filter: `blur(${12 * e}px)`};
};
const WhipFilters: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    {Array.from({length: 11}, (_, i) => (
      <filter key={i} id={`whip${i}`} x="-10%" y="0" width="120%" height="100%">
        <feGaussianBlur stdDeviation={`${i * 4} 0`} edgeMode="duplicate" />
      </filter>
    ))}
  </svg>
);

const Plano: React.FC<{c: Clip}> = ({c}) => {
  const frame = useCurrentFrame();
  const t = c.a / FPS + frame / FPS;
  const s = interpolate(frame, [0, c.b - c.a], [c.z0, c.z1], {easing: Easing.inOut(Easing.sin)});
  return (
    <AbsoluteFill style={transStyle(t)}>
      <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: `${c.ox}px ${c.oy}px`}}>
        <OffthreadVideo src={staticFile('reb0512/base.mp4')} startFrom={c.a} muted style={{width: 1080, height: 1920}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- tipografía ----------
const SOMBRA = '0 0 3px rgba(0,0,0,.75), 0 2px 6px rgba(0,0,0,.7), 0 3px 20px rgba(0,0,0,.65), 0 0 40px rgba(0,0,0,.45)';
const verde = (size: number): React.CSSProperties => ({
  fontFamily: MS, fontWeight: 900, fontSize: size, color: VERDE, letterSpacing: '-0.05em', lineHeight: 0.98,
  WebkitTextStroke: '9px white', paintOrder: 'stroke fill', textShadow: '0 4px 18px rgba(0,0,0,.45)',
});
const light = (size: number): React.CSSProperties => ({fontFamily: MS, fontWeight: 300, fontSize: size, color: 'white', textShadow: SOMBRA, lineHeight: 1});
const bold = (size: number): React.CSSProperties => ({fontFamily: MS, fontWeight: 700, fontSize: size, color: 'white', textShadow: SOMBRA, lineHeight: 1});
const degrade = (size: number): React.CSSProperties => ({
  fontFamily: MS, fontWeight: 900, fontSize: size, letterSpacing: '-0.05em', lineHeight: 1,
  background: `linear-gradient(90deg, ${MOSTAZA}, ${CREMA})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
  paddingTop: '0.3em', marginTop: '-0.3em', paddingBottom: '0.15em', marginBottom: '-0.15em', paddingLeft: 8, paddingRight: 8,
  filter: 'drop-shadow(0 3px 10px rgba(0,0,0,.6))', display: 'inline-block',
});
const B: React.FC<{children: React.ReactNode}> = ({children}) => <b style={{fontWeight: 700}}>{children}</b>;

const Halo: React.FC<{y: number; w?: number; h?: number; a?: number}> = ({y, w = 760, h = 170, a = 0.42}) => (
  <div style={{position: 'absolute', left: 540 - w / 2, top: y - h / 2, width: w, height: h,
    background: `radial-gradient(ellipse at center, rgba(0,0,0,${a}) 0%, rgba(0,0,0,0) 70%)`}} />
);

// ---------- subtítulos karaoke ----------
type Chunk = {a: number; b: number; y: number; hasta?: number};
const CHUNKS: Chunk[] = [
  {a: 4, b: 7, y: 945}, {a: 8, b: 9, y: 960}, {a: 10, b: 13, y: 960},
  {a: 14, b: 15, y: 960}, {a: 16, b: 18, y: 960, hasta: 19},
  {a: 22, b: 25, y: 960}, {a: 26, b: 27, y: 960, hasta: 28},
  {a: 32, b: 33, y: 1372}, {a: 34, b: 37, y: 1372}, {a: 38, b: 39, y: 1372},
  {a: 40, b: 42, y: 1235},
  {a: 43, b: 46, y: 662}, {a: 47, b: 49, y: 662}, {a: 50, b: 52, y: 662},
];
const SECC = T.slice(1).filter((x) => x !== T[1]);
const chunkEnd = (i: number) => {
  const c = CHUNKS[i];
  const next = i + 1 < CHUNKS.length ? ws(CHUNKS[i + 1].a) - 0.04 : 99;
  const sec = SECC.find((s) => s > ws(c.a) + 0.01)!;
  return Math.min(next, we(c.b) + 0.3, c.hasta !== undefined ? ws(c.hasta) - 0.05 : 99, sec);
};
const Subs: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const i = CHUNKS.findIndex((c, k) => t >= ws(c.a) - 0.05 && t < chunkEnd(k));
  if (i < 0) return null;
  const c = CHUNKS[i];
  const p = Math.min(1, (t - (ws(c.a) - 0.05)) * FPS / 3);
  const words = [];
  for (let k = c.a; k <= c.b; k++) {
    const on = t >= ws(k) - 0.02 && (k === c.b || t < ws(k + 1) - 0.02);
    words.push(
      <span key={k} style={{display: 'inline-block', margin: '0 13px',
        ...(on ? {color: VERDE, WebkitTextStroke: '9px white', paintOrder: 'stroke fill', transform: 'scale(1.06)', textShadow: '0 2px 4px rgba(0,0,0,.35), 0 4px 16px rgba(0,0,0,.35)'} : {color: 'white'})}}>
        {WORDS[k][0]}
      </span>,
    );
  }
  return (
    <AbsoluteFill>
      <Halo y={c.y} a={0.5} />
      <div style={{position: 'absolute', left: 90, width: 900, top: c.y - 40, textAlign: 'center',
        fontFamily: MS, fontWeight: 600, fontSize: 54, lineHeight: '76px', whiteSpace: 'nowrap', textShadow: SOMBRA,
        opacity: p, transform: `translateY(${(1 - p) * 14}px)`}}>
        {words}
      </div>
    </AbsoluteFill>
  );
};

// ---------- entrada de líneas ----------
const useIn = (at: number, kind: 'pop' | 'up') => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const p = spring({frame: frame - Math.round(at * fps), fps, config: {damping: 13, stiffness: 190}});
  return {opacity: Math.min(1, Math.max(0, p * 1.6)),
    transform: kind === 'pop' ? `scale(${interpolate(p, [0, 1], [0.5, 1])})` : `translateY(${interpolate(p, [0, 1], [40, 0])}px)`};
};
const Line: React.FC<{at: number; kind?: 'pop' | 'up'; y: number; children: React.ReactNode}> = ({at, kind = 'up', y, children}) => {
  const st = useIn(at, kind);
  const t = useCurrentFrame() / FPS;
  if (t < at - 0.01) return null;
  return <div style={{position: 'absolute', left: 0, width: 1080, top: y, textAlign: 'center', whiteSpace: 'nowrap', ...st}}>{children}</div>;
};
const Destello: React.FC<{at: number; y: number}> = ({at, y}) => {
  const t = useCurrentFrame() / FPS;
  const o = interpolate(t, [at - 0.1, at + 0.08, at + 0.6], [0, 0.8, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  const x = interpolate(t, [at - 0.1, at + 0.6], [1150, 650]);
  return <AbsoluteFill style={{mixBlendMode: 'screen', opacity: o,
    background: `radial-gradient(circle 700px at ${x}px ${y}px, rgba(255,190,110,0.95), rgba(255,140,60,0.45) 45%, rgba(255,120,40,0) 75%)`}} />;
};
const vis = (t: number, a: number, b: number) => t >= a && t < b;
const fadeOut = (t: number, b: number) => interpolate(t, [b - 0.12, b], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ---------- línea de etapas ----------
const PW = 720, PH = 290, PY = 296, TY = 158;
const NODOS = [110, 360, 610];
const Icono: React.FC<{n: number; on: number; g: number}> = ({n, on, g}) => {
  const col = on > 0.5 ? CREMA : 'rgba(242,235,199,0.42)';
  const acc = on > 0.5 ? MOSTAZA : 'rgba(205,188,49,0.42)';
  if (n === 0) return ( // fundación con hierros
    <g transform={`scale(${g})`}>
      <rect x={-52} y={22} width={104} height={12} rx={3} fill={col} />
      {[-40, -14, 14, 40].map((x) => (
        <g key={x}><rect x={x - 5} y={-8} width={10} height={32} fill={acc} /><line x1={x - 3} y1={-20} x2={x - 3} y2={-8} stroke={col} strokeWidth={3} /><line x1={x + 3} y1={-20} x2={x + 3} y2={-8} stroke={col} strokeWidth={3} /></g>
      ))}
    </g>
  );
  if (n === 1) return ( // obra con grúa
    <g transform={`scale(${g})`}>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-34} y={20 - i * 16} width={68} height={12} rx={2} fill={col} />)}
      {[-28, 0, 28].map((x) => <rect key={x} x={x - 3} y={-28} width={6} height={60} fill={col} opacity={0.75} />)}
      <rect x={38} y={-44} width={6} height={78} fill={acc} />
      <rect x={-8} y={-46} width={78} height={6} fill={acc} />
      <line x1={8} y1={-40} x2={8} y2={-24} stroke={acc} strokeWidth={3} />
    </g>
  );
  return ( // edificio terminado con tilde
    <g transform={`scale(${g})`}>
      <rect x={-34} y={-44} width={68} height={78} rx={4} fill={col} />
      {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-26 + c * 20} y={-36 + r * 17} width={12} height={10} fill="#2E443B" />))}
      <circle cx={36} cy={-40} r={19} fill={acc} stroke="white" strokeWidth={3} />
      <path d="M 27 -40 L 34 -33 L 46 -48" stroke="#22322B" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
const LABELS = [['RECIÉN', 'ARRANCA'], ['OBRA', 'AVANZADA'], ['ENTREGA', '']];

const Etapas: React.FC<{a: number; b: number; pops: number; prog: (t: number) => number; on: (t: number) => number[]}> = ({a, b, pops, prog, on}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / FPS;
  if (t < a || t >= b) return null;
  const ent = spring({frame: frame - Math.round(a * fps), fps, config: {damping: 15, stiffness: 170}});
  const sal = interpolate(t, [b - 0.14, b], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const p = prog(t);
  const act = on(t);
  const x0 = NODOS[0], x2 = NODOS[2];
  return (
    <div style={{position: 'absolute', left: 540 - PW / 2, top: PY, width: PW, height: PH, opacity: Math.min(1, ent * 1.5) * sal,
      transform: `translateY(${(1 - ent) * 46}px) scale(${interpolate(ent, [0, 1], [0.92, 1])})`, transformOrigin: '50% 50%'}}>
      <svg width={PW} height={PH} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={0} width={PW} height={PH} rx={34} fill={OSCURO} stroke={CREMA} strokeWidth={2} />
        <line x1={x0} y1={TY} x2={x2} y2={TY} stroke="rgba(242,235,199,0.3)" strokeWidth={8} strokeLinecap="round" />
        {p > 0 && <line x1={x0} y1={TY} x2={x0 + (x2 - x0) * p} y2={TY} stroke={MOSTAZA} strokeWidth={8} strokeLinecap="round" />}
        {NODOS.map((x, i) => {
          const q = spring({frame: frame - Math.round((pops + i * 0.18) * fps), fps, config: {damping: 11, stiffness: 210}});
          const hit = act[i] > 0.5 ? 1 : 0;
          return (
            <g key={i} opacity={Math.min(1, q * 1.6)}>
              <g transform={`translate(${x} 78)`}><Icono n={i} on={act[i]} g={q} /></g>
              <circle cx={x} cy={TY} r={(hit ? 19 : 14) * q} fill={hit ? MOSTAZA : '#3A5248'} stroke="white" strokeWidth={5} />
            </g>
          );
        })}
      </svg>
      {NODOS.map((x, i) => {
        const q = interpolate(t, [pops + i * 0.18 + 0.05, pops + i * 0.18 + 0.25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <div key={i} style={{position: 'absolute', left: x - 115, width: 230, top: 192, textAlign: 'center', opacity: q,
            fontFamily: MS, fontWeight: act[i] > 0.5 ? 900 : 600, fontSize: 31, lineHeight: '36px', letterSpacing: '-0.01em', color: act[i] > 0.5 ? CREMA : 'rgba(255,255,255,0.72)'}}>
            {LABELS[i][0]}<br />{LABELS[i][1]}
          </div>
        );
      })}
    </div>
  );
};

const ramp = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});


// ---------- hook ----------
const Hook: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const b = ws(4) - 0.05;
  if (t >= b) return null;
  return (
    <AbsoluteFill style={{opacity: fadeOut(t, b)}}>
      <Halo y={1000} w={960} h={320} a={0.5} />
      <Line at={0} y={900}><span style={light(62)}>Si comprás</span></Line>
      <Line at={ws(2) - 0.08} kind="pop" y={966}><span style={verde(128)}>EN POZO</span></Line>
    </AbsoluteFill>
  );
};

// ---------- pin ----------
const Pin: React.FC<{x: number; y: number; at: number; s: number}> = ({x, y, at, s}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / FPS;
  if (t < at) return null;
  const q = spring({frame: frame - Math.round(at * fps), fps, config: {damping: 9, stiffness: 190}});
  const on = interpolate(t, [at + 0.12, at + 0.7], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', filter: 'drop-shadow(0 6px 14px rgba(0,0,0,.45))'}}>
      <ellipse cx={x} cy={y} rx={20 + 110 * on} ry={7 + 36 * on} fill="none" stroke={CREMA} strokeWidth={5} opacity={1 - on} />
      <g transform={`translate(${x} ${y - (1 - q) * 160}) scale(${s})`} opacity={Math.min(1, q * 2)}>
        <path d="M 0 0 C -24 -24 -38 -42 -38 -64 A 38 38 0 1 1 38 -64 C 38 -42 24 -24 0 0 Z" fill={MOSTAZA} stroke="white" strokeWidth={6} />
        <circle cx={0} cy={-64} r={14} fill="white" />
      </g>
    </svg>
  );
};
const Montevideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (!vis(t, ws(19) - 0.05, T[3])) return null;
  return (
    <AbsoluteFill>
      <Halo y={985} w={1000} h={380} a={0.5} />
      <Pin x={540} y={880} at={ws(19) - 0.05} s={1.35} />
      <Line at={ws(19) - 0.05} y={915}><span style={light(60)}>acá en</span></Line>
      <Line at={ws(21) - 0.12} kind="pop" y={984}><span style={verde(98)}>MONTEVIDEO</span></Line>
    </AbsoluteFill>
  );
};
const Terreno: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (!vis(t, ws(28) - 0.04, T[5])) return null;
  return (
    <AbsoluteFill>
      <Halo y={970} w={1000} h={360} a={0.55} />
      <Line at={ws(28) - 0.04} y={872}><span style={light(64)}>te llevo al</span></Line>
      <Line at={ws(29) - 0.02} kind="pop" y={946}><span style={verde(124)}>TERRENO</span></Line>
    </AbsoluteFill>
  );
};

// ---------- el edificio que va a estar parado ahí (trazo sobre el terreno) ----------
const EdificioTrazo: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / FPS;
  const a = ws(33) - 0.1, b = T[6];
  if (!vis(t, a, b)) return null;
  const base = interpolate(t, [a, a + 0.35], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const x0 = 360, x1 = 720, y0 = 1230, PH_ = 78, N = 7;
  return (
    <AbsoluteFill style={{opacity: fadeOut(t, b + 0.04)}}>
      <svg width={1080} height={1920} style={{position: 'absolute', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,.55))'}}>
        <g opacity={base}>
          <path d="M 300 1245 L 540 1185 L 780 1245 L 540 1305 Z" fill="rgba(205,188,49,0.28)" stroke={MOSTAZA} strokeWidth={6} strokeDasharray="22 14" strokeDashoffset={-frame * 1.5} strokeLinejoin="round" />
        </g>
        {Array.from({length: N}, (_, i) => {
          const at = ws(34) + i * 0.13;
          const q = spring({frame: frame - Math.round(at * fps), fps, config: {damping: 14, stiffness: 220}});
          if (t < at) return null;
          const top = y0 - (i + 1) * PH_;
          return (
            <g key={i} transform={`translate(0 ${(1 - q) * -46})`} opacity={Math.min(1, q * 1.5)}>
              <rect x={x0} y={top} width={x1 - x0} height={PH_} fill="rgba(58,82,72,0.62)" stroke={CREMA} strokeWidth={5} />
              {i === 0
                ? <><rect x={505} y={top + 18} width={70} height={60} fill={MOSTAZA} /><rect x={388} y={top + 20} width={84} height={36} fill="rgba(242,235,199,.35)" /><rect x={608} y={top + 20} width={84} height={36} fill="rgba(242,235,199,.35)" /></>
                : [0, 1, 2].map((c) => <rect key={c} x={x0 + 24 + c * 112} y={top + 16} width={88} height={44} rx={4} fill={(i * 2 + c) % 5 === 0 ? 'rgba(205,188,49,.85)' : 'rgba(242,235,199,.45)'} stroke={CREMA} strokeWidth={2} />)}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

// ---------- qué tiene alrededor: radar sobre el barrio ----------
const ICON: Record<string, React.ReactNode> = {
  bus: <g><rect x={-20} y={-20} width={40} height={34} rx={6} fill="white" /><rect x={-15} y={-14} width={30} height={14} fill={VOSC} /><circle cx={-11} cy={16} r={5} fill="white" /><circle cx={11} cy={16} r={5} fill="white" /></g>,
  canasta: <g stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M -22 -6 H 22 L 16 18 H -16 Z" fill="white" /><path d="M -12 -8 L -4 -22 M 12 -8 L 4 -22" /></g>,
  arbol: <g><circle cx={0} cy={-9} r={16} fill="white" /><rect x={-3.5} y={4} width={7} height={18} fill="white" /></g>,
};
const PTS: [string, number, number][] = [['bus', 285, 880], ['canasta', 795, 850], ['arbol', 730, 1085]];
const Radar: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / FPS;
  const a = T[6] + 0.04, b = T[7];
  if (!vis(t, a, b)) return null;
  return (
    <AbsoluteFill style={{opacity: fadeOut(t, b)}}>
      <svg width={1080} height={1920} style={{position: 'absolute', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,.5))'}}>
        {[0, 1, 2].map((i) => {
          const p = interpolate(t, [a + i * 0.12, a + i * 0.12 + 0.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
          return <ellipse key={i} cx={540} cy={985} rx={(120 + i * 100) * p} ry={(54 + i * 45) * p} fill={i === 0 ? 'rgba(205,188,49,.28)' : 'none'} stroke={i === 0 ? MOSTAZA : CREMA} strokeWidth={5} strokeDasharray={i ? '20 14' : undefined} strokeDashoffset={-frame * 1.4} opacity={p} />;
        })}
        {PTS.map(([k, x, y], i) => {
          const at = ws(41) + i * 0.16;
          const q = spring({frame: frame - Math.round(at * fps), fps, config: {damping: 10, stiffness: 220}});
          return t < at ? null : (
            <g key={k} transform={`translate(${x} ${y}) scale(${q})`}>
              <circle r={50} fill={VERDE} stroke="white" strokeWidth={6} /><g transform="scale(1.15)">{ICON[k]}</g>
            </g>
          );
        })}
      </svg>
      <Pin x={540} y={990} at={a} s={1.2} />
    </AbsoluteFill>
  );
};

const scan = (t: number) => ramp(t, ws(45), we(51), 0, 1);
const EtapasObra: React.FC = () => (
  <Etapas a={T[7] + 0.02} b={T[8]} pops={T[7] + 0.06} prog={scan}
    on={(t) => { const s = scan(t); return t < ws(45) ? [0, 0, 0] : [s < 0.4 ? 1 : 0, s >= 0.4 && s < 0.9 ? 1 : 0, s >= 0.9 ? 1 : 0]; }} />
);

const Cta: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < T[8]) return null;
  return (
    <AbsoluteFill>
      <Halo y={1330} w={1000} h={340} a={0.6} />
      <Line at={ws(53) - 0.02} kind="pop" y={1212}><span style={verde(98)}>ESCRIBINOS</span></Line>
      <Line at={ws(54) - 0.05} y={1322}><span style={light(48)}>y te contamos qué <B>tenemos</B></span></Line>
      <Line at={ws(59) - 0.05} y={1380}><span style={light(48)}>hoy en esa <B>zona</B></span></Line>
    </AbsoluteFill>
  );
};


const Guias: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 1170, outline: '3px dashed rgba(255,0,0,.8)'}} />
    <div style={{position: 'absolute', left: 539, top: 0, width: 2, height: 1920, background: 'rgba(0,255,255,.6)'}} />
  </AbsoluteFill>
);

export const REB0512: React.FC<{guias?: boolean}> = ({guias}) => (
  <AbsoluteFill style={{background: 'black'}}>
    <WhipFilters />
    {CLIPS.map((c) => (
      <Sequence key={c.a} from={c.a} durationInFrames={c.b - c.a}><Plano c={c} /></Sequence>
    ))}
    <Destello at={ws(3)} y={1000} />
    <Destello at={ws(31) - 0.2} y={1000} />
    <EdificioTrazo />
    <Radar />
    <EtapasObra />
    <Subs />
    <Hook />
    <Montevideo />
    <Terreno />
    <Cta />
    {guias && <Guias />}
  </AbsoluteFill>
);
