import React from 'react';
import {
  AbsoluteFill, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring,
  staticFile, useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';
import WJ from './words.json';
import MAPAJ from './mapa.json';

// REB 06-01 "Lo que trae un apartamento de Site Charrúa" — acabado (audio aparte, se pega con ffmpeg)
export const FPS = 30;
export const REB0601_FRAMES = 1218;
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
const f = (s: number) => Math.round(s * FPS);

// ---------- planos (estructura aprobada) ----------
const F = [0, 43, 106, 224, 293, 350, 433, 508, 571, 663, 727, 800, 898, 956, 1032, 1118, REB0601_FRAMES];
const T = F.map((x) => x / FPS);
type Clip = {src: string; a: number; b: number; z0: number; z1: number; ox: number; oy: number};
const OJO_H: [number, number] = [493, 823];
const CTA_Z = 1.2; // CTA: encuadre subido (anclado abajo) para que entren título y subtítulos debajo del mentón
const CLIPS: Clip[] = [
  {src: 'p00_cam', a: F[0], b: F[1], z0: 1.0, z1: 1.04, ox: OJO_H[0], oy: OJO_H[1]},
  {src: 'p01_render', a: F[1], b: F[2], z0: 1.0, z1: 1.0, ox: 540, oy: 960},
  {src: 'p02_coc', a: F[2], b: F[3], z0: 1.0, z1: 1.05, ox: 540, oy: 700},
  {src: 'p03_gra', a: F[3], b: F[4], z0: 1.04, z1: 1.0, ox: 540, oy: 960},
  {src: 'p04_pil', a: F[4], b: F[5], z0: 1.0, z1: 1.06, ox: 540, oy: 700},
  {src: 'p05_ban', a: F[5], b: F[6], z0: 1.0, z1: 1.04, ox: 540, oy: 800},
  {src: 'p06_pis', a: F[6], b: F[7], z0: 1.0, z1: 1.05, ox: 540, oy: 1100},
  {src: 'p07_arm', a: F[7], b: F[8], z0: 1.0, z1: 1.04, ox: 540, oy: 900},
  {src: 'p08_lav', a: F[8], b: F[9], z0: 1.0, z1: 1.04, ox: 540, oy: 1000},
  {src: 'p09_aire', a: F[9], b: F[10], z0: 1.0, z1: 1.06, ox: 760, oy: 380},
  {src: 'p10_ev', a: F[10], b: F[11], z0: 1.0, z1: 1.04, ox: 540, oy: 900},
  {src: 'p11_pat', a: F[11], b: F[12], z0: 1.0, z1: 1.05, ox: 540, oy: 1000},
  {src: 'p12_azo', a: F[12], b: F[13], z0: 1.0, z1: 1.05, ox: 540, oy: 1000},
  {src: 'p13_par', a: F[13], b: F[14], z0: 1.0, z1: 1.06, ox: 540, oy: 800},
  {src: 'p14_drone', a: F[14], b: F[15], z0: 1.0, z1: 1.04, ox: 540, oy: 960},
  {src: 'p15_cam', a: F[15], b: F[16], z0: CTA_Z, z1: CTA_Z + 0.04, ox: 480, oy: 1920},
];

// ---------- transiciones: zoom-blur en la vocera (anclado a los ojos), whip en el B-roll ----------
const OJO_CTA: [number, number] = [468, 1920 - (1920 - 824) * CTA_Z];
const CORTES: [number, 'zoom' | 'whip', number, number][] = [
  [T[1], 'zoom', OJO_H[0], OJO_H[1]],
  ...[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((i) => [T[i], 'whip', 540, 960] as [number, 'whip', number, number]),
  [T[15], 'zoom', OJO_CTA[0], OJO_CTA[1]],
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
        <OffthreadVideo src={staticFile(`reb0601/${c.src}.mp4`)} muted style={{width: 1080, height: 1920}} />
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
// degradé oscuro desde abajo (los bloques van en el tercio de abajo del B-roll)
const PisoOscuro: React.FC<{o: number; desde?: number}> = ({o, desde = 980}) => (
  <div style={{position: 'absolute', left: 0, top: desde, width: 1080, height: 1920 - desde, opacity: o,
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 40%, rgba(0,0,0,0.62) 100%)'}} />
);

const vis = (t: number, a: number, b: number) => t >= a && t < b;
const fadeOut = (t: number, b: number) => interpolate(t, [b - 0.12, b], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const usePop = (at: number, damping = 12, stiffness = 200) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return spring({frame: frame - Math.round(at * fps), fps, config: {damping, stiffness}});
};

// ---------- subtítulos karaoke (solo en los planos a cámara) ----------
type Chunk = {a: number; b: number; y: number};
const CHUNKS: Chunk[] = [
  {a: 0, b: 4, y: 1388}, {a: 5, b: 6, y: 1388},
];
const chunkEnd = (i: number) => {
  const c = CHUNKS[i];
  const next = i + 1 < CHUNKS.length ? ws(CHUNKS[i + 1].a) - 0.04 : 99;
  const sec = T.slice(1).find((s) => s > ws(c.a) + 0.01)!;
  return Math.min(next, we(c.b) + 0.45, sec);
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
      <div style={{position: 'absolute', left: 90, width: 900, top: c.y - 38, textAlign: 'center',
        fontFamily: MS, fontWeight: 600, fontSize: 54, lineHeight: '76px', whiteSpace: 'nowrap', textShadow: SOMBRA,
        opacity: p, transform: `translateY(${(1 - p) * 14}px)`}}>
        {words}
      </div>
    </AbsoluteFill>
  );
};

// ---------- líneas que entran con la palabra (el espacio se reserva desde el principio: el bloque no salta) ----------
const Ln: React.FC<{at: number; kind?: 'pop' | 'up'; children: React.ReactNode}> = ({at, kind = 'up', children}) => {
  const p = usePop(at - 0.05, 13, 190);
  const t = useCurrentFrame() / FPS;
  const on = t >= at - 0.06;
  return (
    <div style={{display: 'flex', justifyContent: 'center', whiteSpace: 'nowrap', opacity: on ? Math.min(1, Math.max(0, p * 1.6)) : 0,
      transform: kind === 'pop' ? `scale(${interpolate(p, [0, 1], [0.5, 1])})` : `translateY(${interpolate(p, [0, 1], [36, 0])}px)`}}>
      {children}
    </div>
  );
};
const Destello: React.FC<{at: number; y: number}> = ({at, y}) => {
  const t = useCurrentFrame() / FPS;
  const o = interpolate(t, [at - 0.1, at + 0.08, at + 0.6], [0, 0.8, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  const x = interpolate(t, [at - 0.1, at + 0.6], [1150, 650]);
  return <AbsoluteFill style={{mixBlendMode: 'screen', opacity: o,
    background: `radial-gradient(circle 700px at ${x}px ${y}px, rgba(255,190,110,0.95), rgba(255,140,60,0.45) 45%, rgba(255,120,40,0) 75%)`}} />;
};

// ---------- íconos de terminaciones (crema sobre el círculo verde) ----------
type IP = {s: number; k: number}; // s = tamaño, k = tiempo local del ícono (s) para animarlo
const Ico: React.FC<{s: number; children: React.ReactNode}> = ({s, children}) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{overflow: 'visible'}}>{children}</svg>
);
const IcoCocina: React.FC<IP> = ({s, k}) => {
  const o = interpolate(k, [0.3, 0.8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <Ico s={s}>
      <rect x={12} y={14} width={76} height={20} rx={4} fill={CREMA} />
      <line x1={50} y1={14} x2={50} y2={34} stroke={VERDE} strokeWidth={3} />
      <rect x={10} y={50} width={80} height={6} rx={2} fill={MOSTAZA} />
      <rect x={12} y={56} width={76} height={32} rx={4} fill={CREMA} />
      <line x1={38} y1={56} x2={38} y2={88} stroke={VERDE} strokeWidth={3} />
      <line x1={64} y1={56} x2={64} y2={88} stroke={VERDE} strokeWidth={3} />
      <rect x={24} y={44} width={14} height={6} rx={2} fill={CREMA} opacity={0.9} />
      <path d={`M 66 44 q 3 -${6 * o} 0 -${10 * o} q -3 -4 0 -8`} stroke={CREMA} strokeWidth={2.5} fill="none" opacity={o} strokeLinecap="round" />
    </Ico>
  );
};
const IcoGranito: React.FC<IP> = ({s, k}) => {
  const pts = [[22, 30], [40, 22], [62, 34], [78, 26], [30, 52], [52, 48], [72, 58], [24, 74], [46, 70], [66, 78], [82, 44], [36, 38], [58, 64]];
  return (
    <Ico s={s}>
      <path d="M 10 40 L 50 22 L 90 40 L 50 58 Z" fill={CREMA} />
      <path d="M 10 40 L 10 52 L 50 70 L 50 58 Z" fill="#d8cfa6" />
      <path d="M 90 40 L 90 52 L 50 70 L 50 58 Z" fill="#c4bb93" />
      {pts.map(([x, y], i) => {
        const X = 10 + (x / 100) * 80, Y = 22 + (y / 100) * 36 + (X < 50 ? (50 - X) * 0 : 0);
        const o = interpolate(k, [0.1 + i * 0.04, 0.3 + i * 0.04], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return <circle key={i} cx={X} cy={Y + 6} r={2.6} fill={i % 3 === 0 ? VOSC : i % 3 === 1 ? '#7a7f75' : MOSTAZA} opacity={o} />;
      })}
    </Ico>
  );
};
const IcoPileta: React.FC<IP> = ({s, k}) => {
  const d = (k * 1.6) % 1;
  return (
    <Ico s={s}>
      <path d="M 40 30 L 40 18 Q 40 10 50 10 L 66 10 Q 72 10 72 16 L 72 22" stroke={CREMA} strokeWidth={6} fill="none" strokeLinecap="round" />
      <rect x={34} y={28} width={14} height={8} rx={2} fill={CREMA} />
      {[0, 1, 2].map((i) => {
        const y = 30 + ((d + i / 3) % 1) * 26;
        return <circle key={i} cx={72} cy={y} r={2.8} fill="#cfe3ef" opacity={0.9} />;
      })}
      <path d="M 12 56 L 88 56 L 80 86 Q 79 90 74 90 L 26 90 Q 21 90 20 86 Z" fill="#c9cfd2" stroke="white" strokeWidth={3} strokeLinejoin="round" />
      <path d="M 24 62 L 76 62" stroke="white" strokeWidth={3} opacity={0.7} strokeLinecap="round" />
    </Ico>
  );
};
const IcoBaldosas: React.FC<IP> = ({s, k}) => (
  <Ico s={s}>
    {[0, 1, 2, 3].map((i) => {
      const x = 14 + (i % 2) * 37, y = 14 + Math.floor(i / 2) * 37;
      const o = interpolate(k, [0.08 * i, 0.08 * i + 0.25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      return <rect key={i} x={x} y={y} width={33} height={33} rx={4} fill={i === 1 || i === 2 ? CREMA : '#e2dcbb'} opacity={o}
        transform={`translate(${x + 16} ${y + 16}) scale(${0.6 + 0.4 * o}) translate(${-x - 16} ${-y - 16})`} />;
    })}
    <path d="M 22 24 L 36 38" stroke="white" strokeWidth={3} opacity={0.6} strokeLinecap="round" />
  </Ico>
);
const IcoMadera: React.FC<IP> = ({s, k}) => (
  <Ico s={s}>
    {[0, 1, 2, 3].map((i) => {
      const o = interpolate(k, [0.08 * i, 0.08 * i + 0.25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const off = i % 2 ? 30 : 0;
      return (
        <g key={i} opacity={o} transform={`translate(${(1 - o) * -20} 0)`}>
          <rect x={10} y={16 + i * 18} width={80} height={15} rx={3} fill={i % 2 ? '#c99a62' : '#dcb37c'} />
          <line x1={40 + off} y1={16 + i * 18} x2={40 + off} y2={31 + i * 18} stroke="#8a6238" strokeWidth={2} />
          <path d={`M ${16 + off / 2} ${23 + i * 18} q 10 -3 20 0`} stroke="#a77a48" strokeWidth={1.5} fill="none" />
        </g>
      );
    })}
  </Ico>
);
const IcoArmario: React.FC<IP> = ({s, k}) => {
  const a = interpolate(k, [0.4, 0.9], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <Ico s={s}>
      <rect x={18} y={8} width={64} height={84} rx={4} fill={VOSC} stroke={CREMA} strokeWidth={3} />
      <line x1={26} y1={22} x2={74} y2={22} stroke={CREMA} strokeWidth={3} />
      {[32, 42, 52, 62].map((x) => <path key={x} d={`M ${x} 22 l -5 8 l 10 0 z`} fill="none" stroke={MOSTAZA} strokeWidth={2} />)}
      <rect x={20} y={10} width={30} height={80} rx={3} fill={CREMA} transform={`translate(20 0) scale(${1 - 0.85 * a} 1) translate(-20 0)`} />
      <rect x={50} y={10} width={30} height={80} rx={3} fill={CREMA} transform={`translate(80 0) scale(${1 - 0.85 * a} 1) translate(-80 0)`} />
      <circle cx={46 - 25 * a} cy={50} r={2.5} fill={VERDE} />
      <circle cx={54 + 25 * a} cy={50} r={2.5} fill={VERDE} />
    </Ico>
  );
};
const IcoLavarropas: React.FC<IP> = ({s, k}) => (
  <Ico s={s}>
    <rect x={16} y={8} width={68} height={84} rx={8} fill={CREMA} />
    <rect x={16} y={8} width={68} height={16} rx={6} fill="#ddd5ae" />
    <circle cx={30} cy={16} r={3} fill={VERDE} /><rect x={58} y={13} width={18} height={6} rx={3} fill={MOSTAZA} />
    <circle cx={50} cy={58} r={24} fill="#b8cfd8" stroke={VERDE} strokeWidth={5} />
    <g transform={`rotate(${k * 420} 50 58)`}>
      <path d="M 36 62 q 7 -10 14 0 q 7 10 14 0" stroke="white" strokeWidth={3} fill="none" />
      <circle cx={50} cy={44} r={3} fill="white" />
    </g>
  </Ico>
);
const IcoAire: React.FC<IP> = ({s, k}) => (
  <Ico s={s}>
    <rect x={8} y={14} width={84} height={30} rx={8} fill={CREMA} />
    <rect x={18} y={34} width={64} height={4} rx={2} fill={VOSC} opacity={0.5} />
    <circle cx={80} cy={24} r={2.5} fill={VERDE} />
    {[0, 1, 2].map((i) => {
      const d = ((k * 1.4) + i / 3) % 1;
      return <path key={i} d={`M ${26 + i * 24} ${50 + d * 30} q 6 6 0 12`} stroke="#cfe3ef" strokeWidth={4} fill="none" strokeLinecap="round" opacity={1 - d} />;
    })}
  </Ico>
);
const IcoAuto: React.FC<IP> = ({s, k}) => {
  const b = 0.5 + 0.5 * Math.sin(k * 9);
  return (
    <Ico s={s}>
      <path d="M 14 62 L 20 44 Q 23 36 32 36 L 66 36 Q 74 36 78 44 L 86 62 L 86 74 L 14 74 Z" fill={CREMA} />
      <path d="M 28 46 L 32 40 L 66 40 L 72 46 Z" fill={VOSC} opacity={0.7} />
      <circle cx={30} cy={76} r={9} fill={VOSC} stroke={CREMA} strokeWidth={3} />
      <circle cx={70} cy={76} r={9} fill={VOSC} stroke={CREMA} strokeWidth={3} />
      <path d="M 54 6 L 42 26 L 52 26 L 46 42 L 62 20 L 52 20 Z" fill={MOSTAZA} stroke="white" strokeWidth={2} strokeLinejoin="round" opacity={0.7 + 0.3 * b} />
    </Ico>
  );
};
const IcoTerraza: React.FC<IP> = ({s, k}) => (
  <Ico s={s}>
    <g transform={`rotate(${k * 40} 72 24)`}>
      {Array.from({length: 8}, (_, i) => <line key={i} x1={72} y1={10} x2={72} y2={4} stroke={MOSTAZA} strokeWidth={3} strokeLinecap="round" transform={`rotate(${i * 45} 72 24)`} />)}
    </g>
    <circle cx={72} cy={24} r={9} fill={MOSTAZA} />
    <rect x={10} y={56} width={80} height={5} rx={2} fill={CREMA} />
    {[16, 30, 44, 58, 72, 84].map((x) => <rect key={x} x={x} y={60} width={4} height={24} fill={CREMA} />)}
    <rect x={10} y={84} width={80} height={6} rx={2} fill={CREMA} />
    <path d="M 22 56 Q 16 40 26 30 Q 32 42 22 56 Z" fill="#9fc28d" /><path d="M 26 56 Q 36 42 30 34" stroke="#9fc28d" strokeWidth={3} fill="none" />
  </Ico>
);
const IcoParrilla: React.FC<IP> = ({s, k}) => (
  <Ico s={s}>
    {[0, 1, 2].map((i) => {
      const d = ((k * 0.9) + i / 3) % 1;
      return <path key={i} d={`M ${36 + i * 14} ${40 - d * 34} q -6 -6 0 -12 q 6 -6 0 -12`} stroke="white" strokeWidth={3} fill="none" opacity={(1 - d) * 0.8} strokeLinecap="round" />;
    })}
    <rect x={14} y={44} width={72} height={6} rx={3} fill={CREMA} />
    {[24, 36, 48, 60, 72].map((x) => <line key={x} x1={x} y1={44} x2={x} y2={50} stroke={VOSC} strokeWidth={2} />)}
    <path d="M 18 52 L 82 52 L 76 72 L 24 72 Z" fill="#c9714a" />
    {[28, 42, 56, 70].map((x, i) => <circle key={x} cx={x} cy={62} r={3} fill={MOSTAZA} opacity={0.6 + 0.4 * Math.sin(k * 7 + i)} />)}
    <rect x={20} y={72} width={60} height={20} rx={2} fill={CREMA} />
    {[0, 1, 2].map((r) => <line key={r} x1={20} y1={78 + r * 6} x2={80} y2={78 + r * 6} stroke="#d8cfa6" strokeWidth={1.5} />)}
  </Ico>
);

// ---------- encabezado del checklist: "LO QUE YA VIENE" + 11 puntos que se van tildando ----------
type Item = {a: number; b: number; check: number; Icon: React.FC<IP>; lines: {at: number; kind?: 'pop' | 'up'; el: React.ReactNode}[]};
const ITEMS: Item[] = [
  {a: T[2], b: T[3], check: ws(19), Icon: IcoCocina, lines: [
    {at: ws(12), el: <span style={light(54)}>cocina</span>},
    {at: ws(13), kind: 'pop', el: <span style={degrade(112)}>INTEGRADA</span>},
    {at: ws(15), el: <span style={light(46)}>muebles <B>bajo mesada</B> y <B>aéreos</B></span>}]},
  {a: T[3], b: T[4], check: ws(22), Icon: IcoGranito, lines: [
    {at: ws(20), el: <span style={light(54)}>mesada de</span>},
    {at: ws(22), kind: 'pop', el: <span style={verde(124)}>GRANITO</span>},
    {at: ws(23), el: <span style={light(46)}>o similar</span>}]},
  {a: T[4], b: T[5], check: ws(29), Icon: IcoPileta, lines: [
    {at: ws(26), el: <span style={light(54)}>pileta de</span>},
    {at: ws(28), kind: 'pop', el: <span style={degrade(140)}>ACERO</span>},
    {at: ws(29), el: <span style={bold(54)}>inoxidable</span>}]},
  {a: T[5], b: T[6], check: ws(34), Icon: IcoBaldosas, lines: [
    {at: ws(30), kind: 'pop', el: <span style={verde(98)}>PORCELANATO</span>},
    {at: ws(31), el: <span style={light(50)}>en <B>baño</B> y <B>cocina</B></span>}]},
  {a: T[6], b: T[7], check: ws(39), Icon: IcoMadera, lines: [
    {at: ws(36), el: <span style={light(54)}>piso <B>vinílico</B></span>},
    {at: ws(38), kind: 'pop', el: <span style={degrade(100)}>SÍMIL MADERA</span>}]},
  {a: T[7], b: T[8], check: ws(44), Icon: IcoArmario, lines: [
    {at: ws(40), kind: 'pop', el: <span style={verde(124)}>ARMARIO</span>},
    {at: ws(41), el: <span style={light(46)}>completo en el <B>dormitorio</B></span>}]},
  {a: T[8], b: T[9], check: ws(52), Icon: IcoLavarropas, lines: [
    {at: ws(45), el: <span style={light(50)}>y otro para el</span>},
    {at: ws(49), kind: 'pop', el: <span style={degrade(110)}>LAVARROPAS</span>},
    {at: ws(50), el: <span style={light(50)}>y el <B>calefón</B></span>}]},
  {a: T[9], b: T[10], check: ws(56), Icon: IcoAire, lines: [
    {at: ws(53), el: <span style={light(54)}>previsión para</span>},
    {at: ws(55), kind: 'pop', el: <span style={verde(130)}>AIRE</span>},
    {at: ws(56), el: <span style={bold(54)}>acondicionado</span>}]},
  {a: T[10], b: T[11], check: ws(62), Icon: IcoAuto, lines: [
    {at: ws(57), el: <span style={light(50)}>y para cargar un</span>},
    {at: ws(61), kind: 'pop', el: <span style={degrade(92)}>AUTO ELÉCTRICO</span>}]},
  {a: T[11], b: T[12], check: ws(70), Icon: IcoTerraza, lines: [
    {at: ws(63), el: <span style={light(50)}>cada unidad con su</span>},
    {at: ws(67), kind: 'pop', el: <span style={verde(124)}>TERRAZA</span>},
    {at: ws(68), el: <span style={light(50)}>o su <B>patio</B></span>}]},
  {a: T[12], b: T[14], check: ws(79), Icon: IcoParrilla, lines: [
    {at: ws(72), el: <span style={light(50)}>en la <B>azotea</B></span>},
    {at: ws(79), kind: 'pop', el: <span style={degrade(110)}>PARRILLERO</span>},
    {at: ws(80), el: <span style={light(48)}>para <B>todo el edificio</B></span>}]},
];
const LISTA: [number, number] = [T[2], T[14]];

const Encabezado: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / FPS;
  if (!vis(t, LISTA[0], LISTA[1])) return null;
  const ent = spring({frame: frame - f(LISTA[0]), fps, config: {damping: 15, stiffness: 170}});
  const o = Math.min(1, ent * 1.5) * fadeOut(t, LISTA[1]);
  const N = ITEMS.length, D = 22, G = 12;
  return (
    <div style={{position: 'absolute', left: 540, top: 300, transform: `translate(-50%, ${(1 - ent) * -30}px)`, opacity: o,
      display: 'flex', alignItems: 'center', gap: 22, padding: '16px 30px', borderRadius: 40, background: OSCURO,
      border: `2px solid ${CREMA}`, boxShadow: '0 8px 26px rgba(0,0,0,.35)', whiteSpace: 'nowrap'}}>
      <span style={{fontFamily: MS, fontWeight: 300, fontSize: 30, color: 'white', letterSpacing: 1}}>lo que <b style={{fontWeight: 900, color: CREMA}}>YA VIENE</b></span>
      <div style={{display: 'flex', gap: G}}>
        {ITEMS.map((it, i) => {
          const q = spring({frame: frame - f(it.check), fps, config: {damping: 9, stiffness: 230}});
          const on = t >= it.check;
          const cur = t >= it.a && t < it.b;
          return <div key={i} style={{width: D, height: D, borderRadius: D / 2, boxSizing: 'border-box',
            background: on ? MOSTAZA : 'transparent', border: `3px solid ${on ? 'white' : cur ? CREMA : 'rgba(242,235,199,.45)'}`,
            transform: `scale(${on ? interpolate(q, [0, 1], [1.8, 1]) : cur ? 1.15 : 1})`}} />;
        })}
      </div>
    </div>
  );
};

// ---------- bloque de cada terminación: ícono + líneas, abajo (deja ver la imagen), anclado al estado final ----------
const BASE = 1405; // borde inferior del bloque (zona segura ≤ 1440)
const Ficha: React.FC<{it: Item}> = ({it}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / FPS;
  if (!vis(t, it.a, it.b)) return null;
  const ent = spring({frame: frame - f(it.a + 0.02), fps, config: {damping: 11, stiffness: 200}});
  const chk = spring({frame: frame - f(it.check), fps, config: {damping: 9, stiffness: 240}});
  const o = fadeOut(t, it.b);
  const k = t - it.a;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <PisoOscuro o={Math.min(1, ent * 1.4)} />
      <div style={{position: 'absolute', left: 0, width: 1080, bottom: 1920 - BASE, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
        <div style={{position: 'relative', width: 136, height: 136, borderRadius: 68, background: VERDE, border: '6px solid white', boxSizing: 'border-box',
          display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 18px rgba(0,0,0,.4)', marginBottom: 10,
          transform: `scale(${ent}) rotate(${(1 - ent) * -25}deg)`, opacity: Math.min(1, ent * 1.6)}}>
          <it.Icon s={88} k={k} />
          {t >= it.check - 0.02 && (
            <div style={{position: 'absolute', right: -14, top: -10, width: 54, height: 54, borderRadius: 27, background: MOSTAZA, border: '4px solid white',
              display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${chk})`, boxShadow: '0 3px 10px rgba(0,0,0,.35)'}}>
              <svg width={30} height={30} viewBox="0 0 30 30"><path d="M 6 16 L 12 22 L 24 8" stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray={30} strokeDashoffset={30 * (1 - Math.min(1, chk))} /></svg>
            </div>
          )}
        </div>
        {it.lines.map((l, i) => <Ln key={i} at={l.at} kind={l.kind}>{l.el}</Ln>)}
      </div>
    </AbsoluteFill>
  );
};

// ---------- hook sobre el render: "cada apartamento en SITE CHARRÚA" (abajo, sobre la vereda: deja ver la fachada) ----------
const HookRender: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (!vis(t, T[1], T[2])) return null;
  return (
    <AbsoluteFill style={{opacity: fadeOut(t, T[2])}}>
      <PisoOscuro o={1} desde={1050} />
      <div style={{position: 'absolute', left: 0, width: 1080, bottom: 1920 - 1400, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
        <Ln at={ws(7)}><span style={light(56)}>cada <B>apartamento</B> en</span></Ln>
        <Ln at={ws(10)} kind="pop"><span style={verde(118)}>SITE CHARRÚA</span></Ln>
      </div>
    </AbsoluteFill>
  );
};

// ---------- mapa real: Cordón + Av. Constituyente + pin de Site Charrúa ----------
type MapaJ = {contexto: {n: string; d: string}[]; cordon: string; cordonC: number[]; constituyente: string; pin: number[]; otras: {n: string; d: string}[]};
const MJ = MAPAJ as unknown as MapaJ;
const Mapa: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = T[14] + frame / FPS;
  const cam = interpolate(t, [T[14], T[15]], [1.0, 1.06]);
  const entra = interpolate(t, [T[14], T[14] + 0.4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const aC = ws(86), aK = ws(91), aPin = ws(87);
  const pC = spring({frame: frame - f(aC - 0.05 - T[14]), fps, config: {damping: 12, stiffness: 190, mass: 0.6}});
  const brillo = interpolate(t, [aC - 0.05, aC + 0.08, aC + 0.5], [0, 1, 0.45], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const dK = interpolate(t, [aK - 0.1, aK + 0.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const pPin = spring({frame: frame - f(aPin - T[14]), fps, config: {damping: 9, stiffness: 220}});
  const [px, py] = MJ.pin;
  const O: [number, number] = [px, py];
  const X = (x: number) => O[0] + (x - O[0]) * cam, Y = (y: number) => O[1] + (y - O[1]) * cam;
  return (
    <AbsoluteFill style={{...transStyle(t), background: 'linear-gradient(180deg, #1f2e29 0%, #172520 100%)'}}>
      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: `${O[0]}px ${O[1]}px`}}>
        <svg width={1080} height={1920}>
          <g opacity={entra}>
            {MJ.contexto.map((b) => (
              <path key={b.n} d={b.d} fill="rgb(42,63,55)" stroke="rgba(242,235,199,0.22)" strokeWidth={1.6} strokeLinejoin="round" />
            ))}
            {MJ.otras.map((c, i) => <path key={i} d={c.d} fill="none" stroke="rgba(242,235,199,0.28)" strokeWidth={3} strokeLinecap="round" />)}
          </g>
          {t >= aC - 0.07 && (
            <g opacity={Math.min(1, pC * 1.4)}>
              <path d={MJ.cordon} fill={VERDE} stroke="white" strokeWidth={5} strokeLinejoin="round" />
              <path d={MJ.cordon} fill={MOSTAZA} opacity={brillo * 0.55} />
            </g>
          )}
          {dK > 0 && (
            <path d={MJ.constituyente} fill="none" stroke={MOSTAZA} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round"
              pathLength={1} strokeDasharray={1} strokeDashoffset={1 - dK} style={{filter: 'drop-shadow(0 0 6px rgba(0,0,0,.6))'}} />
          )}
        </svg>
      </AbsoluteFill>
      {/* pin de Site Charrúa (fuera de la cámara: no crece) */}
      {t >= aPin - 0.02 && (
        <div style={{position: 'absolute', left: X(px), top: Y(py), transform: `translate(-50%, -100%) translateY(${(1 - pPin) * -60}px)`, opacity: Math.min(1, pPin * 1.6)}}>
          <svg width={70} height={92} viewBox="-17 -46 34 48" style={{overflow: 'visible', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,.5))'}}>
            <path d="M 0 0 C -16 -2 -20 -26 0 -42 C 20 -26 16 -2 0 0 Z" fill={MOSTAZA} stroke="white" strokeWidth={3.5} />
            <circle cx={0} cy={-26} r={6} fill="white" />
          </svg>
        </div>
      )}
      {t >= aPin + 0.1 && (
        <div style={{position: 'absolute', left: X(px) + 46, top: Y(py) - 70, opacity: Math.min(1, pPin * 1.4),
          display: 'flex', alignItems: 'center', gap: 10, padding: '10px 22px', borderRadius: 30, background: OSCURO, border: `2px solid ${CREMA}`,
          whiteSpace: 'nowrap', transform: `scale(${interpolate(pPin, [0, 1], [0.6, 1])})`, transformOrigin: 'left center'}}>
          <span style={{fontFamily: MS, fontWeight: 300, fontSize: 32, color: 'white'}}>Site</span>
          <span style={{fontFamily: MS, fontWeight: 900, fontSize: 34, color: CREMA}}>CHARRÚA</span>
        </div>
      )}
      {dK > 0.2 && (
        <div style={{position: 'absolute', left: X(MJ.cordonC[0]), top: Y(MJ.cordonC[1]), transform: 'translate(-50%, -50%)', opacity: 0}} />
      )}
    </AbsoluteFill>
  );
};
const MapaTitulo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (!vis(t, T[14], T[15])) return null;
  return (
    <AbsoluteFill style={{opacity: fadeOut(t, T[15])}}>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
        <Ln at={ws(84)}><span style={light(56)}>está en</span></Ln>
        <Ln at={ws(86)} kind="pop"><span style={verde(132)}>CORDÓN</span></Ln>
        <Ln at={ws(87)}><span style={light(50)}>a <B>una cuadra</B> de</span></Ln>
        <Ln at={ws(91)} kind="pop"><span style={degrade(92)}>CONSTITUYENTE</span></Ln>
      </div>
    </AbsoluteFill>
  );
};

// ---------- CTA: ESCRIBINOS / y te contamos (debajo del mentón, con el encuadre subido) ----------
const Cta: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const b = T[16];
  if (!vis(t, T[15], b)) return null;
  return (
    <AbsoluteFill>
      <Halo y={1352} w={980} h={300} a={0.55} />
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1274, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2}}>
        <Ln at={ws(92)} kind="pop"><span style={verde(80)}>ESCRIBINOS</span></Ln>
        <div style={{display: 'flex', justifyContent: 'center', gap: 12}}>
          <Ln at={ws(93)}><span style={light(42)}>y te <B>contamos</B></span></Ln>
          <Ln at={ws(96)}><span style={light(42)}>qué <B>unidades</B></span></Ln>
        </div>
        <Ln at={ws(98)}><span style={light(42)}>tenemos <B>disponibles</B></span></Ln>
      </div>
    </AbsoluteFill>
  );
};

const Guias: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 1170, outline: '3px dashed rgba(255,0,0,.8)'}} />
    <div style={{position: 'absolute', left: 539, top: 0, width: 2, height: 1920, background: 'rgba(0,255,255,.6)'}} />
  </AbsoluteFill>
);

export const REB0601: React.FC<{guias?: boolean}> = ({guias}) => (
  <AbsoluteFill style={{background: 'black'}}>
    <WhipFilters />
    {CLIPS.map((c) => (
      <Sequence key={c.src} from={c.a} durationInFrames={c.b - c.a}><Plano c={c} /></Sequence>
    ))}
    <Sequence from={F[14]} durationInFrames={F[15] - F[14]}><Mapa /></Sequence>
    <Subs />
    <HookRender />
    {ITEMS.map((it, i) => <Ficha key={i} it={it} />)}
    <Encabezado />
    <MapaTitulo />
    <Cta />
    <Destello at={ws(10)} y={1300} />
    <Destello at={ws(86)} y={500} />
    {guias && <Guias />}
  </AbsoluteFill>
);
