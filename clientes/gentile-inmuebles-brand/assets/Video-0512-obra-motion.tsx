import React from 'react';
import {
  AbsoluteFill, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring, Easing,
  staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import data from './data.json';

// GIN 05-12 PAUTA Llegaron las ventanas — acabado (el audio se mezcla aparte y se pega con ffmpeg)
export const FPS = 25;
const f = (s: number) => Math.round(s * FPS);
export const GIN0512_FRAMES = data.frames;
const DUR = data.frames / FPS;

const ROJO = '#E10E1C';
const MS = 'Montserrat';
const FONTS: [string, string, string?][] = [
  ['Montserrat-Regular.ttf', '400'], ['Montserrat-Medium.ttf', '500'], ['Montserrat-SemiBold.ttf', '600'],
  ['Montserrat-Bold.ttf', '700'], ['Montserrat-ExtraBold.ttf', '800'], ['Montserrat-Black.ttf', '900'], ['Montserrat-BlackItalic.ttf', '900', 'italic'],
];
const fontHandle = delayRender('fuentes');
Promise.all(FONTS.map(([file, weight, style]) =>
  new FontFace(MS, `url(${staticFile('fonts/' + file)})`, {weight, style: style ?? 'normal'}).load().then((ff) => document.fonts.add(ff))))
  .then(() => continueRender(fontHandle));

type Spk = {i: number; src: string; v0: number; v1: number; cam0: number; z: number[][]; ex: number[]; ey: number[]; hair: number; chin: number};
const SPK = data.spk as Spk[];
const BR = data.broll as [string, number, number, number, number][];
const WORDS = data.words as [string, number, number][];
const wAt = (w: string, desde = 0) => WORDS.find((x) => x[0].replace(/[,.?¿]/g, '').toLowerCase() === w.toLowerCase() && x[1] >= desde - 0.05)![1];

const escala = (z: number[][], t: number) => {
  if (t <= z[0][0]) return z[0][1];
  for (let k = 0; k < z.length - 1; k++) {
    const [a, sa] = z[k], [b, sb] = z[k + 1];
    if (t >= a && t <= b) {
      if (b - a < 1e-6) return sb;
      const u = (t - a) / (b - a);
      return b - a <= 0.15 ? sa + (sb - sa) * Easing.out(Easing.cubic)(u) : sa + (sb - sa) * (0.5 - 0.5 * Math.cos(Math.PI * u));
    }
  }
  return z[z.length - 1][1];
};
const ojo = (sp: Spk, t: number) => {
  const k = Math.max(0, Math.min(sp.ex.length - 1, Math.round((t - sp.v0) * FPS)));
  return [sp.ex[k], sp.ey[k]] as [number, number];
};
// ojos en PANTALLA (con el zoom anclado quedan donde están a 1×)
const e0 = (i: number) => ojo(SPK[i], SPK[i].v0);
const e1 = (i: number) => ojo(SPK[i], SPK[i].v1 - 0.04);

// ---------- transiciones (2–3 cuadros a cada lado del corte) ----------
type Corte = [number, 'zoom' | 'whip', number, number];
export const CORTES: Corte[] = [
  [1.44, 'whip', 540, 960], [4.32, 'zoom', ...e0(1)], [7.24, 'whip', 540, 960], [8.76, 'whip', 540, 960], [11.40, 'zoom', 540, 960],
  [13.84, 'whip', 540, 960], [15.48, 'zoom', 540, 960], [17.80, 'whip', 540, 960], [19.84, 'whip', 540, 960], [21.96, 'zoom', ...e0(4)],
  [23.88, 'whip', 540, 960], [25.60, 'zoom', 540, 960], [28.24, 'whip', 540, 960],
];
const RADIO = 3.5;
const transStyle = (t: number): React.CSSProperties => {
  let e = 0, c = CORTES[0];
  for (const k of CORTES) {
    const v = 1 - Math.abs(t - k[0]) * FPS / RADIO;
    if (v > e) { e = v; c = k; }
  }
  if (e <= 0) return {};
  const side = t < c[0] ? -1 : 1;
  if (c[1] === 'whip') return {transform: `translateX(${-side * 160 * e}px) scale(${1 + 0.34 * e})`, filter: `url(#whip${Math.round(e * 10)})`};
  return {transform: `scale(${1 + 0.24 * e})`, transformOrigin: `${c[2]}px ${c[3]}px`, filter: `blur(${12 * e}px)`};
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

const Speaker: React.FC<{sp: Spk}> = ({sp}) => {
  const t = sp.v0 + useCurrentFrame() / FPS;
  const s = escala(sp.z, t);
  const [ex, ey] = ojo(sp, t);
  const ox = Math.min(Math.max(ex * (1 - 1 / s), 0), 1080 - 1080 / s);
  const oy = Math.min(Math.max(ey * (1 - 1 / s), 0), 1920 - 1920 / s);
  return (
    <AbsoluteFill style={transStyle(t)}>
      <AbsoluteFill style={{transform: `scale(${s}) translate(${-ox}px, ${-oy}px)`, transformOrigin: '0 0'}}>
        <OffthreadVideo src={staticFile(`gin0512/${sp.src}.mp4`)} startFrom={f(sp.cam0)} muted style={{width: 1080, height: 1920}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const Broll: React.FC<{b: (typeof BR)[number]}> = ({b}) => {
  const [src, v0, v1, desde, vel] = b;
  const t = v0 + useCurrentFrame() / FPS;
  const z = interpolate(t, [v0, v1], [1.0, 1.07]);
  return (
    <AbsoluteFill style={transStyle(t)}>
      <AbsoluteFill style={{transform: `scale(${z})`}}>
        <OffthreadVideo src={staticFile(`gin0512/${src}.mp4`)} startFrom={f(desde)} playbackRate={vel} muted />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- tipografía ----------
const SOMBRA = '0 0 3px rgba(0,0,0,0.8), 0 2px 6px rgba(0,0,0,0.7), 0 3px 20px rgba(0,0,0,0.6), 0 0 40px rgba(0,0,0,0.45)';
const med = (size: number, weight = 500): React.CSSProperties => ({fontFamily: MS, fontWeight: weight, fontSize: size, color: 'white',
  textShadow: SOMBRA, lineHeight: 1, letterSpacing: -size * 0.02});
const hook = (size: number, c = 'white'): React.CSSProperties => ({fontFamily: MS, fontWeight: 900, fontStyle: 'italic', fontSize: size, color: c,
  lineHeight: 0.9, letterSpacing: -size * 0.03, textShadow: '0 4px 14px rgba(0,0,0,0.6), 0 0 30px rgba(0,0,0,0.45)'});
const rojo = (size: number, stroke = 14, italic = false): React.CSSProperties => ({fontFamily: MS, fontWeight: 900, fontStyle: italic ? 'italic' : 'normal',
  fontSize: size, color: ROJO, lineHeight: 0.9, letterSpacing: -size * 0.03, WebkitTextStroke: `${stroke}px white`, paintOrder: 'stroke fill',
  filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5))'});
const Caja: React.FC<{children: React.ReactNode; size: number; italic?: boolean; a?: number}> = ({children, size, italic, a = 0.9}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: size * 0.18, background: `rgba(225,14,28,${a})`, padding: `${size * 0.1}px ${size * 0.2}px ${size * 0.06}px`,
    borderRadius: size * 0.08, fontFamily: MS, fontWeight: 900, fontStyle: italic ? 'italic' : 'normal', fontSize: size, color: 'white', lineHeight: 1,
    letterSpacing: -size * 0.02, boxShadow: '0 6px 18px rgba(0,0,0,0.35)'}}>{children}</span>
);

const useIn = (at: number, out: number, kind: 'pop' | 'up' | 'zoom') => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / FPS;
  const p = spring({frame: frame - f(at), fps, config: {damping: kind === 'up' ? 16 : 11, stiffness: kind === 'zoom' ? 240 : 180, mass: 0.7}});
  const o = interpolate(t, [out - 0.16, out], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const vis = t >= at - 0.001 && t < out;
  const blur = Math.max(0, interpolate(p, [0, 1], [kind === 'zoom' ? 16 : 10, 0], {extrapolateRight: 'clamp'})) +
    interpolate(t, [out - 0.16, out], [0, 8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const transform = kind === 'pop' ? `scale(${interpolate(p, [0, 1], [0.5, 1])})`
    : kind === 'zoom' ? `scale(${interpolate(p, [0, 1], [1.8, 1])})`
    : `translateY(${interpolate(p, [0, 1], [30, 0])}px)`;
  return {opacity: vis ? Math.min(1, p * 1.6) * o : 0, transform, filter: blur > 0.05 ? `blur(${blur}px)` : undefined} as React.CSSProperties;
};
const Line: React.FC<{at: number; out: number; kind?: 'pop' | 'up' | 'zoom'; children: React.ReactNode}> = ({at, out, kind = 'up', children}) => {
  const st = useIn(at, out, kind);
  return <div style={{...st, display: 'flex', justifyContent: 'center', whiteSpace: 'nowrap'}}>{children}</div>;
};
const Bloque: React.FC<{top?: number; center?: number; bottom?: number; gap?: number; children: React.ReactNode}> = ({top, center, bottom, gap = 6, children}) => (
  <div style={{position: 'absolute', left: 0, width: 1080, top: bottom === undefined ? center ?? top : undefined,
    bottom: bottom !== undefined ? 1920 - bottom : undefined, transform: center !== undefined ? 'translateY(-50%)' : undefined,
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap}}>{children}</div>
);
// velo negro→rojo desde arriba, solo sobre las tomas a cámara (techo claro); el B-roll va sin velo
const Velo: React.FC<{at: number; out: number; y: number}> = ({at, out, y}) => {
  const t = useCurrentFrame() / FPS;
  const o = interpolate(t, [at - 0.12, at + 0.1, out - 0.15, out], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  return <AbsoluteFill style={{opacity: o, background: `linear-gradient(180deg, rgba(15,15,15,0.72) 0px, rgba(60,8,12,0.5) ${y - 220}px, rgba(120,10,18,0.2) ${y}px, rgba(0,0,0,0) ${y + 120}px)`}} />;
};
const prog = (t: number, a: number, b: number, ease = Easing.out(Easing.cubic)) =>
  interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
const salida = (t: number, out: number) => interpolate(t, [out - 0.16, out], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ---------- MOTION 1: pin chico dentro de la caja (Guardia Nacional) ----------
const PinIcon: React.FC<{at: number; size: number}> = ({at, size}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - f(at), fps, config: {damping: 8, stiffness: 170, mass: 0.7}});
  return (
    <svg width={size * 0.72} height={size} viewBox="0 0 100 130" style={{transform: `translateY(${interpolate(p, [0, 1], [-60, 0])}px)`, opacity: Math.min(1, p * 2)}}>
      <path d="M50 6 C25 6 8 24 8 48 C8 80 50 122 50 122 C50 122 92 80 92 48 C92 24 75 6 50 6 Z" fill="white" />
      <circle cx={50} cy={48} r={16} fill={ROJO} />
    </svg>
  );
};

// ---------- MOTION 2: ventana corrediza que se dibuja + tilde ----------
const VentanaIcon: React.FC<{at: number; tick: number; out: number}> = ({at, tick, out}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / FPS;
  const u = prog(t, at, at + 0.5, Easing.inOut(Easing.cubic));
  const slide = prog(t, at + 0.35, at + 0.8, Easing.inOut(Easing.cubic));
  const p = spring({frame: frame - f(tick), fps, config: {damping: 10, stiffness: 200, mass: 0.6}});
  const tk = prog(t, tick + 0.08, tick + 0.32);
  const vis = t >= at && t < out;
  return (
    <svg width={190} height={150} viewBox="0 0 190 150" style={{opacity: vis ? salida(t, out) : 0, overflow: 'visible', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.55))'}}>
      <rect x={8} y={8} width={150} height={124} rx={6} fill="none" stroke="white" strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - u} />
      {/* hoja fija y hoja corrediza que se cierra */}
      <rect x={18} y={18} width={64} height={104} rx={3} fill="rgba(255,255,255,0.18)" stroke="white" strokeWidth={5} opacity={u} />
      <rect x={84 - 64 * (1 - slide) * 0 + 0} y={18} width={64} height={104} rx={3} fill="rgba(255,255,255,0.28)" stroke="white" strokeWidth={5}
        opacity={u} transform={`translate(${-50 * (1 - slide)} 0)`} />
      <path d="M 30 34 L 52 56 M 96 34 L 124 62" stroke="white" strokeWidth={4} strokeLinecap="round" opacity={u * 0.8} />
      {t >= tick && <g transform={`translate(160 118) scale(${Math.min(1.15, p)})`}>
        <circle r={30} fill={ROJO} stroke="white" strokeWidth={5} />
        <path d="M -13 1 L -3 11 L 14 -9" fill="none" stroke="white" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={40} strokeDashoffset={40 * (1 - tk)} />
      </g>}
    </svg>
  );
};

// ---------- MOTION 3: flecha doble (espacios ↔ exterior) ----------
const FlechaDoble: React.FC<{at: number; out: number}> = ({at, out}) => {
  const t = useCurrentFrame() / FPS;
  const u = prog(t, at, at + 0.4, Easing.inOut(Easing.cubic));
  const vis = t >= at && t < out;
  const pulse = 1 + 0.06 * Math.sin((t - at) * Math.PI * 3);
  return (
    <svg width={90} height={110} viewBox="0 0 90 110" style={{opacity: vis ? salida(t, out) : 0, transform: `scale(${pulse})`, filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.6))'}}>
      <path d="M 45 14 L 45 96" stroke="white" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - u} />
      {u > 0.9 && <>
        <path d="M 22 36 L 45 12 L 68 36" fill="none" stroke={ROJO} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 22 74 L 45 98 L 68 74" fill="none" stroke={ROJO} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      </>}
    </svg>
  );
};

// ---------- MOTION 4: sol con rayos + barrido de luz ----------
const Sol: React.FC<{at: number; out: number}> = ({at, out}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / FPS;
  const p = spring({frame: frame - f(at), fps, config: {damping: 10, stiffness: 170, mass: 0.7}});
  const rot = (t - at) * 40;
  const vis = t >= at && t < out;
  return (
    <svg width={150} height={150} viewBox="-75 -75 150 150" style={{opacity: vis ? Math.min(1, p * 1.6) * salida(t, out) : 0, filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.5))'}}>
      <g transform={`rotate(${rot}) scale(${p})`}>
        {Array.from({length: 10}, (_, i) => (
          <line key={i} x1={0} y1={-44} x2={0} y2={-66} stroke="white" strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 36})`} />
        ))}
      </g>
      <circle r={32 * Math.min(1.1, p)} fill={ROJO} stroke="white" strokeWidth={6} />
    </svg>
  );
};
const BarridoLuz: React.FC<{at: number; dur: number}> = ({at, dur}) => {
  const t = useCurrentFrame() / FPS;
  if (t < at || t > at + dur) return null;
  const u = (t - at) / dur;
  const x = interpolate(u, [0, 1], [-900, 1500]);
  const o = Math.sin(Math.PI * u);
  return <AbsoluteFill style={{mixBlendMode: 'screen', opacity: 0.55 * o,
    background: `linear-gradient(115deg, rgba(255,255,255,0) ${x - 260}px, rgba(255,244,214,0.75) ${x}px, rgba(255,255,255,0) ${x + 260}px)`}} />;
};
const Flash: React.FC<{at: number; max?: number}> = ({at, max = 0.7}) => {
  const t = useCurrentFrame() / FPS;
  const o = interpolate(t, [at - 0.08, at, at + 0.24], [0, max, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return o > 0 ? <AbsoluteFill style={{background: 'white', opacity: o}} /> : null;
};

// ---------- MOTION 5: visor (esquinas que encuadran la vista) ----------
const Visor: React.FC<{at: number; out: number; x0: number; y0: number; x1: number; y1: number}> = ({at, out, x0, y0, x1, y1}) => {
  const t = useCurrentFrame() / FPS;
  if (t < at || t >= out) return null;
  const u = prog(t, at, at + 0.45, Easing.out(Easing.back(1.4)));
  const g = interpolate(u, [0, 1], [70, 0]);
  const L = 90, sw = 9;
  const c = (x: number, y: number, dx: number, dy: number) => `M ${x} ${y + dy * L} L ${x} ${y} L ${x + dx * L} ${y}`;
  const rec = Math.floor((t - at) * 2.4) % 2 === 0;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: Math.min(1, u * 2) * salida(t, out), filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.55))'}}>
      {[[x0 - g, y0 - g, 1, 1], [x1 + g, y0 - g, -1, 1], [x0 - g, y1 + g, 1, -1], [x1 + g, y1 + g, -1, -1]].map(([x, y, dx, dy], i) => (
        <path key={i} d={c(x, y, dx, dy)} fill="none" stroke="white" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      <circle cx={x0 + 48} cy={y0 + 46} r={13} fill={ROJO} stroke="white" strokeWidth={4} opacity={rec ? 1 : 0.25} />
      {/* cruz central */}
      <path d={`M ${(x0 + x1) / 2 - 22} ${(y0 + y1) / 2} L ${(x0 + x1) / 2 + 22} ${(y0 + y1) / 2} M ${(x0 + x1) / 2} ${(y0 + y1) / 2 - 22} L ${(x0 + x1) / 2} ${(y0 + y1) / 2 + 22}`}
        stroke="white" strokeWidth={4} strokeLinecap="round" opacity={0.75} />
    </svg>
  );
};

// ---------- MOTION 6: barra de avance de obra (sin porcentaje: no se dijo) ----------
const BarraAvance: React.FC<{at: number; out: number}> = ({at, out}) => {
  const t = useCurrentFrame() / FPS;
  const vis = t >= at && t < out;
  const u = prog(t, at, at + 0.7, Easing.inOut(Easing.cubic));
  const W = 560, H = 34, fill = 0.72 * u;
  const stripes = ((t - at) * 60) % 28;
  return (
    <svg width={W + 20} height={H + 20} style={{opacity: vis ? Math.min(1, u * 3) * salida(t, out) : 0, filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.5))'}}>
      <defs>
        <pattern id="rayas" width={28} height={H} patternUnits="userSpaceOnUse" patternTransform={`translate(${stripes} 0) skewX(-30)`}>
          <rect width={14} height={H} fill="rgba(255,255,255,0.22)" />
        </pattern>
        <clipPath id="barraClip"><rect x={10} y={10} width={W} height={H} rx={H / 2} /></clipPath>
      </defs>
      <rect x={10} y={10} width={W} height={H} rx={H / 2} fill="rgba(15,15,15,0.45)" stroke="white" strokeWidth={4} />
      <g clipPath="url(#barraClip)">
        <rect x={10} y={10} width={W * fill} height={H} fill={ROJO} />
        <rect x={10} y={10} width={W * fill} height={H} fill="url(#rayas)" />
      </g>
      <rect x={10} y={10} width={W} height={H} rx={H / 2} fill="none" stroke="white" strokeWidth={4} />
    </svg>
  );
};

// ---------- títulos ----------
const AIRE = 25;
const HB = 700, HH = 700 - 54 - 8 - 119 - 8 - 102;   // bloque del hook en la fachada: base en y 700 (cielo); HH = tope del bloque
const Subir: React.FC<{y0: number; at: number; children: React.ReactNode}> = ({y0, at, children}) => {
  const t = useCurrentFrame() / FPS;
  // y0 = base deseada del renglón antes de subir; el renglón vive en su lugar final (base HH + 54) y se corre hacia abajo hasta "at"
  const dy = (y0 - (HH + 54 + 0)) ;
  const u = prog(t, at, at + 0.22, Easing.inOut(Easing.cubic));
  return <div style={{transform: `translateY(${dy * (1 - u)}px)`}}>{children}</div>;
};
const Titulos: React.FC = () => {
  const obra = wAt('obra'), guardia = wAt('guardia'), nacional = wAt('nacional');
  const como = wAt('cómo', 5.0), espacios = wAt('espacios', 6.0);
  const ya = wAt('ya'), ventanas = wAt('ventanas');
  const comoR = wAt('cómo', 11.0), los = wAt('los', 12.0), con = wAt('con', 12.8), exterior = wAt('exterior');
  const ingresa = wAt('ingresa'), luz = wAt('luz'), natural = wAt('natural');
  const cuales = wAt('cuáles'), visuales = wAt('visuales'), desde = wAt('desde');
  const cada = wAt('cada', 19.5), depto = wAt('departamento'), final = wAt('final');
  const les = wAt('les'), avances = wAt('avances'), deLa = wAt('de', 27.5);
  const pueden = wAt('pueden'), escr = wAt('escribirnos'), para = wAt('para', 31.0), visita = wAt('visita');
  const T0 = SPK[0].hair - AIRE, T1 = SPK[1].hair - AIRE, T2 = SPK[2].hair - AIRE, T5 = SPK[5].hair - AIRE;
  const OUT0 = 2.95, OUT_V = 9.2, OUT_E = 14.08, OUT_L = 15.6, OUT_D = 22.3, OUT_A = 28.3;
  return (
    <>
      {/* HOOK: "estamos acá en la obra de" pegado arriba de la cabeza; en la fachada sube y se suman GUARDIA / [pin] NACIONAL en el cielo */}
      <Velo at={0} out={1.44} y={T0} />
      <Bloque bottom={HB} gap={8}>
        <Subir y0={T0} at={1.40}><Line at={0} out={OUT0}><span style={med(54)}>estamos acá en la <b style={{fontWeight: 900}}>obra</b> de</span></Line></Subir>
        <Line at={guardia - 0.06} out={OUT0} kind="zoom"><span style={hook(132)}>GUARDIA</span></Line>
        <Line at={nacional - 0.06} out={OUT0} kind="pop"><Caja size={88} italic><PinIcon at={nacional - 0.02} size={70} />NACIONAL</Caja></Line>
      </Bloque>
      {/* cómo se perciben los ESPACIOS (arriba de la cabeza) */}
      <Velo at={como - 0.06} out={7.24} y={T1} />
      <Bloque bottom={T1} gap={6}>
        <Line at={como - 0.06} out={7.26}><span style={med(56)}>cómo se perciben los</span></Line>
        <Line at={espacios - 0.06} out={7.26} kind="zoom"><span style={hook(126)}>ESPACIOS</span></Line>
      </Bloque>
      {/* ya colocamos las VENTANAS + ventana que se dibuja y tilde */}
      <Velo at={7.24} out={8.76} y={T2} />
      <Bloque bottom={T2} gap={6}>
        <Line at={ya - 0.08} out={OUT_V} kind="pop"><VentanaIcon at={ya - 0.08} tick={ventanas + 0.2} out={OUT_V} /></Line>
        <Line at={ya - 0.04} out={OUT_V}><span style={med(56)}>ya colocamos las</span></Line>
        <Line at={ventanas - 0.06} out={OUT_V} kind="zoom"><span style={rojo(118, 14, true)}>VENTANAS</span></Line>
      </Bloque>
      {/* cómo se relacionan LOS ESPACIOS ↕ con el EXTERIOR */}
      <Bloque center={930} gap={10}>
        <Line at={comoR - 0.04} out={OUT_E}><span style={med(54)}>cómo se relacionan</span></Line>
        <Line at={los - 0.06} out={OUT_E}><span style={med(72, 900)}>LOS ESPACIOS</span></Line>
        <Line at={con - 0.1} out={OUT_E} kind="pop"><FlechaDoble at={con - 0.1} out={OUT_E} /></Line>
        <Line at={exterior - 0.06} out={OUT_E} kind="zoom"><span style={{display: 'flex', alignItems: 'center', gap: 14}}><span style={med(54)}>con el</span><Caja size={92} italic>EXTERIOR</Caja></span></Line>
      </Bloque>
      {/* LUZ NATURAL: sol + barrido de luz (sobre la pared clara) */}
      <BarridoLuz at={luz - 0.1} dur={0.9} />
      <Bloque center={800} gap={8}>
        <Line at={ingresa - 0.1} out={OUT_L} kind="pop"><Sol at={ingresa - 0.1} out={OUT_L} /></Line>
        <Line at={ingresa - 0.06} out={OUT_L}><span style={med(56)}>cómo ingresa la</span></Line>
        <Line at={luz - 0.06} out={OUT_L} kind="zoom"><span style={hook(160)}>LUZ</span></Line>
        <Line at={natural - 0.06} out={OUT_L} kind="pop"><Caja size={90} italic>NATURAL</Caja></Line>
      </Bloque>
      {/* VISUALES: visor sobre la vista a los árboles */}
      <Visor at={cuales - 0.08} out={17.82} x0={190} y0={520} x1={890} y1={1240} />
      <Bloque center={880} gap={8}>
        <Line at={cuales - 0.04} out={17.82}><span style={med(56)}>cuáles son las</span></Line>
        <Line at={visuales - 0.06} out={17.82} kind="zoom"><span style={hook(122)}>VISUALES</span></Line>
        <Line at={desde - 0.06} out={17.82}><span style={med(54)}>desde <b style={{fontWeight: 900}}>cada</b> espacio</span></Line>
      </Bloque>
      {/* cada vez más al DEPARTAMENTO [FINAL] — en el techo del living */}
      <Bloque bottom={SPK[4].hair - AIRE} gap={8}>
        <Line at={cada - 0.04} out={OUT_D}><span style={med(56)}>cada vez más al</span></Line>
        <Line at={depto - 0.06} out={OUT_D} kind="zoom"><span style={hook(90)}>DEPARTAMENTO</span></Line>
        <Line at={final - 0.06} out={OUT_D} kind="pop"><Caja size={96} italic>FINAL</Caja></Line>
      </Bloque>
      {/* les vamos a seguir compartiendo los AVANCES de la obra + barra */}
      <Bloque top={320} gap={10}>
        <Line at={les - 0.04} out={OUT_A}><span style={med(52)}>les vamos a seguir</span></Line>
        <Line at={wAt('compartiendo') - 0.04} out={OUT_A}><span style={med(52)}>compartiendo los</span></Line>
        <Line at={avances - 0.06} out={OUT_A} kind="zoom"><span style={rojo(124, 14, true)}>AVANCES</span></Line>
        <Line at={deLa - 0.06} out={OUT_A}><span style={{display: 'flex', alignItems: 'center', gap: 16}}><span style={med(52, 800)}>DE LA OBRA</span></span></Line>
        <Line at={deLa - 0.02} out={OUT_A}><BarraAvance at={deLa - 0.02} out={OUT_A} /></Line>
      </Bloque>
      {/* CTA grabado: ESCRIBINOS / para coordinar una [VISITA] arriba de la cabeza */}
      <Velo at={pueden - 0.1} out={DUR + 1} y={T5} />
      <Bloque bottom={T5} gap={8}>
        <Line at={pueden - 0.06} out={DUR + 1}><span style={med(52)}>pueden</span></Line>
        <Line at={escr - 0.06} out={DUR + 1} kind="zoom"><span style={rojo(96, 12)}>ESCRIBIRNOS</span></Line>
        <Line at={para - 0.06} out={DUR + 1}><span style={{display: 'flex', alignItems: 'center', gap: 14}}><span style={med(52)}>para coordinar una</span></span></Line>
        <Line at={visita - 0.08} out={DUR + 1} kind="pop"><Caja size={86} italic>VISITA</Caja></Line>
      </Bloque>
    </>
  );
};

// ---------- subtítulos ----------
type Sub = {t: string; s: number; e: number; y: number};
const Pieza: React.FC<{p: string}> = ({p}) => {
  if (p.startsWith('*')) return <span style={{fontFamily: MS, fontWeight: 900, fontSize: p.length > 13 ? 60 : p.length > 11 ? 66 : 74, color: ROJO, WebkitTextStroke: '11px white', paintOrder: 'stroke fill',
    letterSpacing: -1.6, filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.5))'}}>{p.replace(/\*/g, '')}</span>;
  if (p.startsWith('[')) return <span style={{background: 'rgba(225,14,28,0.85)', padding: '4px 14px 2px', borderRadius: 6, fontFamily: MS, fontWeight: 900, fontSize: 66,
    color: 'white', letterSpacing: -1, boxShadow: '0 4px 14px rgba(0,0,0,0.3)'}}>{p.replace(/[[\]]/g, '')}</span>;
  return <span style={{fontFamily: MS, fontWeight: 500, fontSize: 66, color: 'white', letterSpacing: -1, textShadow: SOMBRA}}>{p}</span>;
};
const Subs: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const b = (data.subs as Sub[]).find((s) => t >= s.s && t < s.e);
  if (!b) return null;
  const k = frame - f(b.s);
  const op = interpolate(k, [0, 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sc = interpolate(k, [0, 3], [0.9, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const partes = b.t.match(/\*[^*]+\*|\[[^\]]+\]|[^*[]+/g)!.map((p) => p.trim()).filter(Boolean);
  const top = b.y === 960 || b.y === 600 ? b.y - 40 : b.y;
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 16,
      whiteSpace: 'nowrap', opacity: op, transform: `scale(${sc})`, transformOrigin: '540px 40px'}}>
      {partes.map((p, i) => <Pieza key={i} p={p} />)}
    </div>
  );
};

export const GIN0512: React.FC<{guias?: boolean}> = ({guias}) => (
  <AbsoluteFill style={{backgroundColor: 'black'}}>
    <WhipFilters />
    {SPK.map((s) => <Sequence key={s.i} from={f(s.v0)} durationInFrames={f(s.v1) - f(s.v0)}><Speaker sp={s} /></Sequence>)}
    {BR.map((b, i) => <Sequence key={i} from={f(b[1])} durationInFrames={f(b[2]) - f(b[1])}><Broll b={b} /></Sequence>)}
    <Flash at={13.84} max={0.6} />
    <Titulos />
    <Subs />
    {guias && <>
      <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 980, border: '3px solid lime', boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: 180, top: 270, width: 720, height: 980, border: '2px dashed yellow', boxSizing: 'border-box'}} />
    </>}
  </AbsoluteFill>
);
