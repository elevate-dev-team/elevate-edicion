import React from 'react';
import {
  AbsoluteFill, Img, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring,
  staticFile, useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';
import WJ from './words.json';

// REB 10-01 "¿Tienen algo para mudarse ya?" — acabado (voz en off de Regina; el audio se mezcla aparte y se pega con ffmpeg)
export const FPS = 30;
export const REB1001_FRAMES = 508;
const P = (f: string) => staticFile('reb1001/' + f);
const VERDE = '#5D8776', MOSTAZA = '#CDBC31', CREMA = '#F2EBC7', OSCURO = 'rgba(30,45,40,0.88)', VOSC = '#3A5248';
const MS = 'Montserrat';

const FONTS: [string, string][] = [
  ['Montserrat-Light.ttf', '300'], ['Montserrat-Medium.ttf', '500'], ['Montserrat-SemiBold.ttf', '600'], ['Montserrat-Bold.ttf', '700'], ['Montserrat-Black.ttf', '900'],
];
const fontHandle = delayRender('fuentes');
Promise.all(FONTS.map(([file, weight]) =>
  new FontFace(MS, `url(${staticFile('fonts/' + file)})`, {weight}).load().then((ff) => document.fonts.add(ff))))
  .then(() => continueRender(fontHandle));

const WORDS = WJ as [string, number, number][];
const ws = (i: number) => WORDS[i][1];

// ---------- cortes (frames), de las palabras alineadas ----------
const C = {chat: 0, pozo: 83, cha: 124, split: 142, cajas: 225, n2: 264, nfach: 307, n3: 337, pro: 369, cta: 419, fin: REB1001_FRAMES};
const T = (f: number) => f / FPS;
const T_SPLIT = T(C.split);

// ---------- transiciones ----------
type Corte = [number, 'zoom' | 'whip'];
const CORTES: Corte[] = [
  [T(C.pozo), 'zoom'], [T(C.cha), 'whip'], [T(C.cajas), 'whip'], [T(C.n2), 'whip'],
  [T(C.nfach), 'whip'], [T(C.n3), 'whip'], [T(C.pro), 'whip'], [T(C.cta), 'zoom'],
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
  return {transform: `scale(${1 + 0.22 * e})`, transformOrigin: '540px 960px', filter: `blur(${12 * e}px)`};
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
const Plano: React.FC<{from: number; children: React.ReactNode}> = ({from, children}) => {
  const t = (from + useCurrentFrame()) / FPS;
  return <AbsoluteFill style={transStyle(t)}>{children}</AbsoluteFill>;
};

// ---------- imágenes ----------
type Rect = {src: string; W: number; H: number; sx: number; sy: number; sw: number; sh: number};
const Crop: React.FC<{r: Rect; w: number; h: number; z0?: number; z1?: number; dur: number; dx?: number}> = ({r, w, h, z0 = 1, z1 = 1.06, dur, dx = 0}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, dur], [z0, z1], {extrapolateRight: 'clamp'});
  const s = (w / r.sw) * z;
  const cx = r.sx + r.sw / 2, cy = r.sy + r.sh / 2;
  return (
    <div style={{position: 'absolute', width: w, height: h, overflow: 'hidden'}}>
      <Img src={P(r.src)} style={{position: 'absolute', width: r.W * s, height: r.H * s, left: w / 2 - cx * s + dx, top: h / 2 - cy * s}} />
    </div>
  );
};
const CARD_Y = 900;
const Card: React.FC<{src: string; ar: number; dur: number; zIn?: boolean; cw?: number}> = ({src, ar, dur, zIn = true, cw = 960}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, dur], zIn ? [1, 1.05] : [1.05, 1], {extrapolateRight: 'clamp'});
  const ch = cw / ar;
  return (
    <AbsoluteFill style={{backgroundColor: '#1e2d28'}}>
      <Img src={P(src)} style={{position: 'absolute', height: 1920, width: 1920 * ar, left: 540 - 960 * ar, top: 0, filter: 'blur(40px) brightness(0.5)', transform: 'scale(1.15)'}} />
      <div style={{position: 'absolute', left: 540 - cw / 2, top: CARD_Y - ch / 2, width: cw, height: ch, borderRadius: 28, overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.55)', outline: `3px solid ${CREMA}`, transform: `scale(${z})`}}>
        <Img src={P(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
    </AbsoluteFill>
  );
};
const CHA_FULL: Rect = {src: 'charrua_p1.jpg', W: 3840, H: 2160, sx: 2296, sy: 0, sw: 1215, sh: 2160};
const GAR_HALF: Rect = {src: 'garibaldi_frente.jpg', W: 1540, H: 2000, sx: 489, sy: 0, sw: 562, sh: 2000};
const PRO_FULL: Rect = {src: 'propios_fachada.jpg', W: 1281, H: 1937, sx: 96, sy: 0, sw: 1089, sh: 1937};

// Charrúa a pantalla completa → se corre a la izquierda cuando entra Garibaldi desde la derecha
const Renders: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const dur = C.cajas - C.cha;
  const sp = spring({frame: frame - (C.split - C.cha) + 2, fps, config: {damping: 18, stiffness: 160}});
  return (
    <AbsoluteFill>
      <Crop r={CHA_FULL} w={1080} h={1920} dur={dur} z1={1.05} dx={-260 * sp} />
      <div style={{position: 'absolute', left: 540 + 560 * (1 - sp), top: 0, width: 540, height: 1920, overflow: 'hidden', boxShadow: '-10px 0 30px rgba(0,0,0,.35)'}}>
        <Crop r={GAR_HALF} w={540} h={1920} dur={dur} />
        <div style={{position: 'absolute', left: 0, top: 0, width: 6, height: 1920, background: CREMA}} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- tipografía ----------
const SOMBRA = '0 0 3px rgba(0,0,0,.75), 0 2px 6px rgba(0,0,0,.7), 0 3px 20px rgba(0,0,0,.65), 0 0 40px rgba(0,0,0,.45)';
const verde = (size: number): React.CSSProperties => ({
  fontFamily: MS, fontWeight: 900, fontSize: size, color: VERDE, letterSpacing: '-0.05em', lineHeight: 0.98,
  WebkitTextStroke: '9px white', paintOrder: 'stroke fill', textShadow: '0 4px 18px rgba(0,0,0,.45)', whiteSpace: 'nowrap',
});
const light = (size: number): React.CSSProperties => ({fontFamily: MS, fontWeight: 300, fontSize: size, color: 'white', textShadow: SOMBRA, lineHeight: 1, whiteSpace: 'nowrap'});
const degrade = (size: number): React.CSSProperties => ({
  fontFamily: MS, fontWeight: 900, fontSize: size, letterSpacing: '-0.05em', lineHeight: 1, whiteSpace: 'nowrap',
  background: `linear-gradient(90deg, ${MOSTAZA}, ${CREMA})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
  paddingTop: '0.3em', marginTop: '-0.3em', paddingBottom: '0.15em', marginBottom: '-0.15em', paddingLeft: 8, paddingRight: 8,
  filter: 'drop-shadow(0 3px 10px rgba(0,0,0,.6))', display: 'inline-block',
});
const Halo: React.FC<{y: number; w?: number; h?: number; a?: number}> = ({y, w = 760, h = 170, a = 0.42}) => (
  <div style={{position: 'absolute', left: 540 - w / 2, top: y - h / 2, width: w, height: h,
    background: `radial-gradient(ellipse at center, rgba(0,0,0,${a}) 0%, rgba(0,0,0,0) 70%)`}} />
);
const VeloArriba: React.FC<{hasta: number; a?: number}> = ({hasta, a = 0.86}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: hasta + 170,
    background: `linear-gradient(180deg, rgba(58,82,72,${a}) 0px, rgba(58,82,72,${a - 0.08}) ${hasta}px, rgba(58,82,72,0) ${hasta + 170}px)`}} />
);
const VeloAbajo: React.FC<{desde: number; a?: number}> = ({desde, a = 0.8}) => (
  <div style={{position: 'absolute', left: 0, top: desde - 200, width: 1080, height: 1920 - desde + 200,
    background: `linear-gradient(0deg, rgba(30,45,40,${a}) 0px, rgba(30,45,40,${a - 0.1}) ${1920 - desde}px, rgba(30,45,40,0) ${1920 - desde + 200}px)`}} />
);

// ---------- entradas ----------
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
  return <div style={{position: 'absolute', left: 0, width: 1080, top: y, display: 'flex', justifyContent: 'center', ...st}}>{children}</div>;
};
const Destello: React.FC<{at: number; y: number}> = ({at, y}) => {
  const t = useCurrentFrame() / FPS;
  const o = interpolate(t, [at - 0.1, at + 0.08, at + 0.6], [0, 0.8, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  const x = interpolate(t, [at - 0.1, at + 0.6], [1150, 650]);
  return <AbsoluteFill style={{mixBlendMode: 'screen', opacity: o,
    background: `radial-gradient(circle 700px at ${x}px ${y}px, rgba(255,190,110,0.95), rgba(255,140,60,0.45) 45%, rgba(255,120,40,0) 75%)`}} />;
};
const ramp = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const visible = (t: number, a: number, b: number) => t >= a && t < b;

// ---------- HOOK: la pregunta como mensaje de chat, que se repite ----------
const BW = 700, BH = 196;
const Burbuja: React.FC<{at: number; y: number; texto: React.ReactNode; s?: number; o?: number}> = ({at, y, texto, s = 1, o = 1}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const p = spring({frame: frame - Math.round(at * fps), fps, config: {damping: 12, stiffness: 210}});
  if (frame / FPS < at - 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 540 - BW / 2, top: y, width: BW, height: BH, opacity: Math.min(1, p * 1.6) * o,
      transform: `scale(${interpolate(p, [0, 1], [0.55, 1]) * s})`, transformOrigin: '8% 100%'}}>
      <svg width={BW} height={BH + 26} style={{position: 'absolute', overflow: 'visible'}}>
        <path d={`M 44 0 H ${BW - 44} A 44 44 0 0 1 ${BW} 44 V ${BH - 44} A 44 44 0 0 1 ${BW - 44} ${BH} H 76 L 0 ${BH + 24} L 10 ${BH - 6} A 44 44 0 0 1 0 ${BH - 44} V 44 A 44 44 0 0 1 44 0 Z`}
          fill={CREMA} stroke="white" strokeWidth={4} style={{filter: 'drop-shadow(0 10px 24px rgba(0,0,0,.4))'}} />
      </svg>
      <div style={{position: 'absolute', left: 0, width: BW, top: 0, height: BH, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
        fontFamily: MS, fontWeight: 700, fontSize: 58, lineHeight: '68px', letterSpacing: '-0.03em', color: '#22322B'}}>
        <div>{texto}</div>
      </div>
    </div>
  );
};
const Pregunta: React.FC<{t: number}> = ({t}) => {
  const pal = ['¿Tienen', 'algo', 'para', 'mudarse', 'ya?'];
  return (
    <>
      {pal.map((w, i) => (
        <React.Fragment key={i}>
          <span style={{opacity: t >= ws(i) - 0.04 ? 1 : 0}}>{w}</span>{i === 2 ? <br /> : ' '}
        </React.Fragment>
      ))}
    </>
  );
};
const Hook: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t >= T(C.pozo)) return null;
  const sube = ramp(t, ws(5) - 0.1, ws(5) + 0.25, 0, 1);
  const yMain = interpolate(sube, [0, 1], [660, 600]);
  const full = <>¿Tienen algo para<br />mudarse ya?</>;
  return (
    <AbsoluteFill>
      <VeloArriba hasta={interpolate(sube, [0, 1], [880, 1060])} a={0.62} />
      <Burbuja at={ws(6)} y={yMain - 300} texto={full} s={0.74} o={0.5} />
      <Burbuja at={ws(8)} y={yMain - 160} texto={full} s={0.86} o={0.75} />
      <Burbuja at={0} y={yMain} texto={<Pregunta t={t} />} />
      {t >= ws(5) - 0.05 && <>
        <Halo y={975} w={980} h={330} a={0.5} />
        <Line at={ws(5) - 0.05} y={872}><span style={light(56)}>Es de lo que <b style={{fontWeight: 700}}>más</b></span></Line>
        <Line at={ws(10) - 0.05} kind="pop" y={944}><span style={verde(92)}>NOS PREGUNTAN</span></Line>
      </>}
    </AbsoluteFill>
  );
};

// ---------- POZO ----------
const Pozo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (!visible(t, T(C.pozo), T(C.cha))) return null;
  return (
    <AbsoluteFill>
      <Halo y={950} w={980} h={360} a={0.5} />
      <Line at={ws(12) - 0.05} y={838}><span style={light(60)}>Nuestros <b style={{fontWeight: 700}}>proyectos</b></span></Line>
      <Line at={ws(14) - 0.05} kind="pop" y={912}><span style={verde(130)}>EN POZO</span></Line>
    </AbsoluteFill>
  );
};

// ---------- pastillas ----------
const Pin: React.FC<{size?: number}> = ({size = 34}) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 30 39" style={{marginRight: 12, flexShrink: 0}}>
    <path d="M15 0 C6.7 0 0 6.6 0 14.8 C0 25.5 15 39 15 39 C15 39 30 25.5 30 14.8 C30 6.6 23.3 0 15 0 Z" fill={MOSTAZA} stroke="white" strokeWidth={2.5} />
    <circle cx={15} cy={14.5} r={5.5} fill={VOSC} />
  </svg>
);
const Pastilla: React.FC<{at: number; x: number; y: number; nombre: string; fs?: number; hasta?: number}> = ({at, x, y, nombre, fs = 44, hasta = 99}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / FPS;
  if (t < at - 0.01 || t >= hasta) return null;
  const p = spring({frame: frame - Math.round(at * fps), fps, config: {damping: 12, stiffness: 200}});
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${interpolate(p, [0, 1], [0.4, 1])})`, opacity: Math.min(1, p * 1.6)}}>
      <div style={{display: 'flex', alignItems: 'center', background: OSCURO, border: `2px solid ${CREMA}`, borderRadius: 40, padding: '14px 30px 14px 22px',
        boxShadow: '0 10px 30px rgba(0,0,0,.4)', whiteSpace: 'nowrap'}}>
        <Pin size={fs * 0.7} />
        <span style={{fontFamily: MS, fontWeight: 300, fontSize: fs * 0.82, color: 'white', marginRight: 10}}>Site</span>
        <span style={{fontFamily: MS, fontWeight: 900, fontSize: fs, color: CREMA, letterSpacing: '-0.03em'}}>{nombre}</span>
      </div>
    </div>
  );
};
const Cama: React.FC<{w?: number}> = ({w = 54}) => (
  <svg width={w} height={w * 0.66} viewBox="0 0 54 36">
    <rect x={2} y={4} width={5} height={30} rx={2} fill={CREMA} />
    <rect x={7} y={18} width={45} height={10} rx={3} fill={CREMA} />
    <rect x={47} y={14} width={5} height={20} rx={2} fill={CREMA} />
    <rect x={10} y={10} width={13} height={8} rx={3} fill={MOSTAZA} />
  </svg>
);
const Dorm: React.FC<{at: number; x: number; y: number; n: number; hasta?: number}> = ({at, x, y, n, hasta = 99}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / FPS;
  if (t < at - 0.01 || t >= hasta) return null;
  const p = spring({frame: frame - Math.round(at * fps), fps, config: {damping: 11, stiffness: 210}});
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${interpolate(p, [0, 1], [0.4, 1])})`, opacity: Math.min(1, p * 1.6)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, background: VERDE, border: '4px solid white', borderRadius: 40, padding: '10px 30px 10px 24px',
        boxShadow: '0 10px 30px rgba(0,0,0,.4)', whiteSpace: 'nowrap'}}>
        {Array.from({length: n}, (_, i) => {
          const q = spring({frame: frame - Math.round((at + 0.08 + i * 0.12) * fps), fps, config: {damping: 10, stiffness: 230}});
          return <div key={i} style={{transform: `scale(${q})`}}><Cama /></div>;
        })}
        <span style={{fontFamily: MS, fontWeight: 900, fontSize: 60, color: CREMA, letterSpacing: '-0.04em', marginLeft: 4}}>{n}</span>
        <span style={{fontFamily: MS, fontWeight: 600, fontSize: 40, color: 'white'}}>{n === 1 ? 'dormitorio' : 'dormitorios'}</span>
      </div>
    </div>
  );
};

// ---------- CHARRÚA / GARIBALDI / ENTREGA 2028 ----------
const PAST_Y = 1240;
const Entrega: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (!visible(t, T(C.cha), T(C.cajas))) return null;
  const sp = ramp(t, T_SPLIT - 0.05, T_SPLIT + 0.25, 0, 1);
  const veil = ramp(t, ws(22) - 0.2, ws(22) + 0.15, 0, 1);
  return (
    <AbsoluteFill>
      <VeloAbajo desde={1100} a={0.7} />
      <div style={{position: 'absolute', inset: 0, background: `rgba(20,30,26,${0.42 * veil})`}} />
      <Pastilla at={ws(16) - 0.05} x={interpolate(sp, [0, 1], [540, 290])} y={PAST_Y} nombre="CHARRÚA" fs={interpolate(sp, [0, 1], [50, 40])} />
      <Pastilla at={ws(19) - 0.02} x={735} y={PAST_Y} nombre="GARIBALDI" fs={40} />
      {t >= ws(22) - 0.05 && <>
        <Halo y={930} w={1000} h={420} a={0.45} />
        <Line at={ws(22) - 0.05} y={760}><span style={light(66)}>Entrega</span></Line>
        <Line at={ws(24) - 0.05} kind="pop" y={830}><span style={degrade(250)}>2028</span></Line>
      </>}
    </AbsoluteFill>
  );
};

// ---------- MUDARTE YA ----------
const Mudarte: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (!visible(t, T(C.cajas), T(C.n2))) return null;
  return (
    <AbsoluteFill>
      <Halo y={900} w={980} h={330} a={0.45} />
      <Line at={ws(27) - 0.04} y={800}><span style={light(62)}>Si <b style={{fontWeight: 700}}>necesitás</b></span></Line>
      <Line at={ws(28) + 0.38} kind="pop" y={876}><span style={verde(98)}>MUDARTE YA</span></Line>
    </AbsoluteFill>
  );
};

// ---------- TERMINADOS: Narvaja y Propios ----------
const Terminados: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (!visible(t, T(C.n2), T(C.cta))) return null;
  const enPropios = t >= T(C.pro);
  return (
    <AbsoluteFill>
      {enPropios && <VeloArriba hasta={540} a={0.8} />}
      {enPropios && <VeloAbajo desde={1150} a={0.75} />}
      <Line at={ws(31) - 0.05} y={355}><span style={light(56)}>tenemos <b style={{fontWeight: 700}}>apartamentos</b></span></Line>
      <Line at={ws(33) - 0.05} kind="pop" y={428}><span style={degrade(104)}>TERMINADOS</span></Line>
      <Pastilla at={ws(35) - 0.05} x={540} y={PAST_Y} nombre="NARVAJA" hasta={T(C.pro)} />
      <Dorm at={ws(38) - 0.05} x={540} y={PAST_Y + 110} n={1} hasta={T(C.pro)} />
      <Pastilla at={ws(42) - 0.05} x={540} y={PAST_Y} nombre="PROPIOS" />
      <Dorm at={ws(45) - 0.05} x={540} y={PAST_Y + 110} n={2} />
    </AbsoluteFill>
  );
};

// ---------- CTA ----------
const Cta: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < T(C.cta)) return null;
  return (
    <AbsoluteFill>
      <Halo y={880} w={1000} h={360} a={0.55} />
      <Line at={ws(47) - 0.04} kind="pop" y={770}><span style={verde(98)}>ESCRIBINOS</span></Line>
      <Line at={ws(48) - 0.05} y={890}><span style={light(50)}>y te pasamos qué <b style={{fontWeight: 700}}>unidades</b></span></Line>
      <Line at={ws(53) - 0.05} y={954}><span style={light(50)}>quedan <b style={{fontWeight: 700}}>disponibles</b></span></Line>
    </AbsoluteFill>
  );
};

const Guias: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 1170, outline: '3px dashed rgba(255,0,0,.8)'}} />
    <div style={{position: 'absolute', left: 180, top: 270, width: 720, height: 1170, outline: '2px dashed rgba(255,255,0,.6)'}} />
    <div style={{position: 'absolute', left: 539, top: 0, width: 2, height: 1920, background: 'rgba(0,255,255,.6)'}} />
  </AbsoluteFill>
);

const S: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => (
  <Sequence from={a} durationInFrames={b - a}><Plano from={a}>{children}</Plano></Sequence>
);

export const REB1001: React.FC<{guias?: boolean}> = ({guias}) => (
  <AbsoluteFill style={{backgroundColor: 'black'}}>
    <WhipFilters />
    <S a={C.chat} b={C.pozo}><OffthreadVideo src={P('chat.mp4')} muted playbackRate={0.5} /></S>
    <S a={C.pozo} b={C.cha}><AbsoluteFill style={{transform: 'scale(1.04)'}}><OffthreadVideo src={P('pozo.mp4')} muted /></AbsoluteFill></S>
    <S a={C.cha} b={C.cajas}><Renders /></S>
    <S a={C.cajas} b={C.n2}><OffthreadVideo src={P('cajas.mp4')} muted /></S>
    <S a={C.n2} b={C.nfach}><Card src="n2.jpg" ar={1600 / 940} dur={C.nfach - C.n2} /></S>
    <S a={C.nfach} b={C.n3}><Card src="narvaja_fachada.jpg" ar={314 / 524} dur={C.n3 - C.nfach} zIn={false} cw={370} /></S>
    <S a={C.n3} b={C.pro}><Card src="n3.jpg" ar={1600 / 940} dur={C.pro - C.n3} /></S>
    <S a={C.pro} b={C.cta}><Crop r={PRO_FULL} w={1080} h={1920} dur={C.cta - C.pro} /></S>
    <S a={C.cta} b={C.fin}><OffthreadVideo src={P('cta.mp4')} muted /></S>
    <Hook />
    <Pozo />
    <Entrega />
    <Mudarte />
    <Terminados />
    <Cta />
    <Destello at={ws(24)} y={960} />
    {guias && <Guias />}
  </AbsoluteFill>
);
