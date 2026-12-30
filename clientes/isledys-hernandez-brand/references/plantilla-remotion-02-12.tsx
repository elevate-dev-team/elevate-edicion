// ISM 02-12 PAUTA "¿Ya es tarde para cambiar de lender?" — ACABADO (basado en el sistema del 05-11).
// La base (base.mp4) ya trae los cortes y punch-ins de la estructura aprobada: 1 clip = 1 línea de tiempo.
// Motion: M1 medidor de riesgo (azul) · M2 sin oferta / bajo contrato (celeste) · M3 se puede / no se puede (su plano desenfocado) · M4 en juego (azul).
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import data from './data.json';
import SUBS from './subs.json';
import {Logos} from '../ism/Logos';
import {TituloBarra} from '../ism/TituloBarra';

export const FPS = 30;
export const ISM0212_FRAMES = 917;
const f = (s: number) => Math.round(s * FPS);
const AZUL = '#073FA7', CELESTE = '#CDE5F4', DORADO = '#E2A407', CREMA = '#F3E3A9', HUESO = '#F5F5F0';
const MON = 'Montserrat', BOD = 'Bodoni URW';
const GLOW = '0 0 6px rgba(226,164,7,0.95), 0 0 18px rgba(226,164,7,0.75), 0 0 34px rgba(226,164,7,0.4)';
const SOMBRA = '0 2px 10px rgba(0,10,40,0.65), 0 0 2px rgba(0,10,40,0.6)';
const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const FONTS: [string, string, string, string][] = [
  [MON, 'Montserrat-Medium.ttf', '500', 'normal'], [MON, 'Montserrat-SemiBold.ttf', '600', 'normal'],
  [MON, 'Montserrat-Bold.ttf', '700', 'normal'], [MON, 'Montserrat-Black.ttf', '900', 'normal'],
  [MON, 'Montserrat-BlackItalic.ttf', '900', 'italic'], [MON, 'Montserrat-BoldItalic.ttf', '700', 'italic'],
  [BOD, 'BodoniURW-BolObl.otf', '700', 'italic'], [BOD, 'BodoniURW-Bol.otf', '700', 'normal'], [BOD, 'BodoniURW-Med.otf', '500', 'normal'],
  [BOD, 'BodoniURW-RegObl.otf', '400', 'italic'],
];
const fontHandle = delayRender('fuentes');
Promise.all(FONTS.map(([fam, file, weight, style]) =>
  new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {weight, style}).load().then((ff) => document.fonts.add(ff))))
  .then(() => continueRender(fontHandle));

// ---------- tiempos (s de salida) ----------
const M1 = [4.5, 7.0], M2 = [12.2, 16.1], M3 = [16.1, 18.8], M4 = [21.1667, 23.6];
const BR1 = [0.6333, 1.8667], BR2 = [24.0667, 26.0333];
const BLUR = [M3];
// cortes: los que tienen a Isledys de los dos lados llevan un pulso más corto para no pisar palabras
const CORTES: [number, number][] = [[0.6333, 3.5], [1.8667, 3.5], [3.0, 2.2], [4.5, 3.5], [7.0, 3.5], [8.3333, 2.2], [18.8, 3.5], [19.9333, 2.2], [21.1667, 3.5], [23.6, 3.5], [24.0667, 3.5], [26.0333, 3.5]];
const LEAKS = [4.5, 16.1, 21.1667];
const OJOS = data.ojos as number[][];
const PLANOS = data.planos as number[][];
const ojo = (t: number): [number, number] => {
  const v = OJOS.filter((r) => Math.abs(r[0] - t) <= 0.12);
  return v.length ? [v.reduce((s, r) => s + r[1], 0) / v.length, v.reduce((s, r) => s + r[2], 0) / v.length] : [540, 800];
};
const Ella: React.FC = () => {
  const s = useCurrentFrame() / FPS;
  const p = PLANOS.find(([a, b]) => s >= a && s < b) ?? PLANOS[PLANOS.length - 1];
  const k = interpolate(s, [p[0], p[1]], [p[2], p[3]], {...CL, easing: Easing.inOut(Easing.sin)});
  const [ex, ey] = ojo(s);
  const bl = BLUR.reduce((v, [a, b]) => (s >= a && s < b ? interpolate(s, [a, a + 0.2], [0.35, 1], CL) : v), 0);
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: 'black'}}>
      <AbsoluteFill style={{transform: `scale(${k * (1 + 0.08 * bl)})`, transformOrigin: `${ex}px ${ey}px`, filter: bl > 0 ? `blur(${16 * bl}px) brightness(${1 - 0.2 * bl})` : undefined}}>
        <OffthreadVideo src={staticFile('ism0212/base_v2.mp4')} muted />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Broll: React.FC<{src: string; dur: number; zoom?: [number, number]; rate?: number}> = ({src, dur, zoom = [1.0, 1.08], rate = 1}) => {
  const g = useCurrentFrame();
  return (
    <AbsoluteFill style={{transform: `scale(${interpolate(g, [0, f(dur)], zoom)})`}}>
      <OffthreadVideo src={staticFile('ism0212/' + src)} muted playbackRate={rate} />
    </AbsoluteFill>
  );
};

const FX: React.FC<{children: React.ReactNode}> = ({children}) => {
  const g = useCurrentFrame();
  let e = 0;
  for (const [c, w] of CORTES) e = Math.max(e, 1 - Math.abs(g - f(c) + 0.5) / w);
  e = Math.max(0, e);
  const [ex, ey] = ojo(g / FPS);
  return (
    <AbsoluteFill style={{transform: `scale(${1 + 0.14 * e})`, transformOrigin: `${ex}px ${ey}px`, filter: e > 0 ? `blur(${9 * e}px)` : undefined}}>
      {children}
    </AbsoluteFill>
  );
};

const Leak: React.FC = () => {
  const g = useCurrentFrame();
  const o = interpolate(g, [0, 4, 12], [0, 0.85, 0], CL);
  const x = interpolate(g, [0, 12], [20, 80]);
  return (
    <AbsoluteFill style={{mixBlendMode: 'screen', opacity: o,
      background: `radial-gradient(ellipse 70% 55% at ${x}% 40%, rgba(255,190,90,0.95), rgba(226,140,20,0.5) 45%, rgba(0,0,0,0) 75%)`}} />
  );
};

// ---------- subtítulos ----------
type Sub = {s: number; e: number; w: string[]; k: string[]; y: number | null};
const Subtitulos: React.FC = () => {
  const g = useCurrentFrame();
  const t = g / FPS;
  const b = (SUBS as Sub[]).find((x) => t >= x.s && t < x.e);
  if (!b) return null;
  const d = g - f(b.s);
  const op = interpolate(d, [0, 4], [0, 1], CL), dy = interpolate(d, [0, 4], [14, 0], {...CL, easing: Easing.out(Easing.cubic)});
  const centro = b.y == null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: centro ? 920 : b.y!, display: 'flex', justifyContent: 'center',
      opacity: op, transform: `translateY(${dy}px)`}}>
      <div style={{fontFamily: MON, fontSize: 50, fontWeight: 500, color: 'white', lineHeight: 1.15, padding: '5px 20px 8px',
        borderRadius: 14, background: 'rgba(7,24,70,0.62)', textShadow: '0 1px 6px rgba(0,0,0,0.35)', whiteSpace: 'nowrap', maxWidth: 720}}>
        {b.w.map((w, i) => (
          <span key={i} style={b.k.includes(w) ? {fontWeight: 900, fontStyle: 'italic'} : undefined}>{w}{i < b.w.length - 1 ? ' ' : ''}</span>
        ))}
      </div>
    </div>
  );
};

const Linea: React.FC<{d: number; top: number; size?: number; children: React.ReactNode; color?: string; sombra?: boolean}> = ({d, top, size = 50, children, color = 'white', sombra = true}) => {
  const g = useCurrentFrame();
  const t = g - d;
  if (t < 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: interpolate(t, [0, 5], [0, 1], CL),
      transform: `translateY(${interpolate(t, [0, 6], [16, 0], {...CL, easing: Easing.out(Easing.cubic)})}px)`,
      fontFamily: MON, fontWeight: 600, fontSize: size, color, textShadow: sombra ? SOMBRA : undefined, lineHeight: 1, whiteSpace: 'nowrap'}}>
      {children}
    </div>
  );
};
const pop = (g: number, d: number, damping = 12, stiffness = 160) => (g >= d ? spring({frame: g - d, fps: FPS, config: {damping, stiffness}}) : 0);
const Bod: React.FC<{size: number; children: React.ReactNode; color?: string; glow?: boolean}> = ({size, children, color = CREMA, glow = true}) => (
  <span style={{fontFamily: BOD, fontStyle: 'italic', fontWeight: 700, fontSize: size, color, textShadow: glow ? GLOW : undefined, display: 'inline-block',
    transform: 'scaleX(0.88)', letterSpacing: '-0.02em'}}>{children}</span>
);
// velo suave detrás de los textos que van sobre la pared clara
const Velo: React.FC<{top: number; h: number}> = ({top, h}) => {
  const g = useCurrentFrame();
  return <div style={{position: 'absolute', left: 0, right: 0, top, height: h, opacity: interpolate(g, [0, 6], [0, 1], CL),
    background: 'radial-gradient(ellipse 62% 50% at 50% 50%, rgba(4,22,64,0.45), rgba(4,22,64,0) 100%)'}} />;
};
const FondoAzul: React.FC = () => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 48%, #0E55D0 0%, #073FA7 45%, #04245F 100%)'}} />
    <AbsoluteFill style={{opacity: 0.07, background: 'repeating-linear-gradient(135deg, white 0 2px, transparent 2px 26px)'}} />
  </>
);
const FondoCeleste: React.FC = () => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #E6F2FB 0%, #CDE5F4 55%, #A8CAE3 100%)'}} />
    <AbsoluteFill style={{opacity: 0.07, background: `repeating-linear-gradient(135deg, ${AZUL} 0 2px, transparent 2px 28px)`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 290, height: 6, background: DORADO}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 1470, height: 6, background: DORADO}} />
  </>
);

// ---------- íconos ----------
const st = {stroke: 'white', strokeWidth: 4.5, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
const Ico: React.FC<{tipo: string; s?: number; c?: string}> = ({tipo, s = 54, c = 'white'}) => {
  const k = {...st, stroke: c};
  return (
    <svg width={s} height={s} viewBox="0 0 48 48">
      {tipo === 'casa' && <><path d="M6 22 L24 7 L42 22" {...k} /><path d="M11 19 v22 h26 v-22" {...k} /><rect x="20" y="28" width="8" height="13" {...k} /></>}
      {tipo === 'persona' && <><circle cx="24" cy="17" r="8" {...k} /><path d="M9 41 c2 -9 8 -13 15 -13 c7 0 13 4 15 13" {...k} /></>}
      {tipo === 'comentario' && <><path d="M8 9 h32 a4 4 0 0 1 4 4 v18 a4 4 0 0 1 -4 4 h-18 l-9 8 v-8 h-5 a4 4 0 0 1 -4 -4 v-18 a4 4 0 0 1 4 -4 z" {...k} /><path d="M15 20 h18 M15 27 h11" {...k} /></>}
      {tipo === 'doc' && <><path d="M12 5 h17 l9 9 v29 h-26 z" {...k} /><path d="M29 5 v9 h9 M18 24 h13 M18 31 h13" {...k} /></>}
      {tipo === 'tel' && <path d="M14 6 l6 0 l3 9 l-4 3 c2 5 6 9 11 11 l3 -4 l9 3 v6 c0 3 -2 5 -5 5 c-16 -1 -28 -13 -29 -29 c0 -3 2 -4 6 -4 z" {...k} />}
      {tipo === 'lista' && <><rect x="9" y="6" width="30" height="37" rx="4" {...k} /><path d="M15 17 l3 3 l5 -6 M27 17 h7 M15 29 l3 3 l5 -6 M27 29 h7" {...k} /></>}
      {tipo === 'licencia' && <><rect x="5" y="10" width="38" height="28" rx="4" {...k} /><circle cx="16" cy="22" r="5" {...k} /><path d="M9 33 c1 -4 4 -5 7 -5 c3 0 6 1 7 5 M27 19 h11 M27 26 h11" {...k} /></>}
      {tipo === 'pin' && <><path d="M24 44 c-9 -11 -14 -18 -14 -25 a14 14 0 0 1 28 0 c0 7 -5 14 -14 25 z" {...k} /><circle cx="24" cy="19" r="5" {...k} /></>}
      {tipo === 'sello' && <><path d="M24 5 l16 6 v12 c0 10 -7 17 -16 20 c-9 -3 -16 -10 -16 -20 v-12 z" {...k} /><path d="M17 24 l5 5 l9 -10" {...k} /></>}
    </svg>
  );
};
const Check: React.FC<{t: number; s?: number}> = ({t, s = 58}) => {
  const k = t >= 0 ? spring({frame: t, fps: FPS, config: {damping: 11, stiffness: 160}}) : 0;
  return (
    <div style={{width: s, height: s, borderRadius: s / 2, background: DORADO, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${k})`, flexShrink: 0,
      boxShadow: '0 4px 10px rgba(0,0,0,0.25)'}}>
      <svg width={s * 0.58} height={s * 0.58} viewBox="0 0 34 34"><path d="M7 18 l7 7 l13 -15" stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
  );
};

const Pie: React.FC = () => {
  const g = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1204, display: 'flex', justifyContent: 'center', opacity: interpolate(g, [0, 6], [0, 1], CL)}}>
      <div style={{fontFamily: MON, fontWeight: 500, fontSize: 28, color: 'white', letterSpacing: '0.04em', background: 'rgba(7,30,80,0.6)', borderRadius: 8, padding: '6px 16px'}}>
        Mortgage Loan Originator NMLS# 1924019
      </div>
    </div>
  );
};

// ---------- textos sobre ella: SIEMPRE enteros arriba del pelo ----------
const K: React.FC<{children: React.ReactNode}> = ({children}) => <b style={{fontWeight: 900, fontStyle: 'italic'}}>{children}</b>;
const MONst: React.CSSProperties = {fontFamily: MON, fontWeight: 600, color: 'white', textShadow: SOMBRA, marginBottom: 0};
const NEGRA = (size: number): React.CSSProperties => ({fontFamily: MON, fontWeight: 900, color: AZUL, WebkitTextStroke: `${Math.round(size / 6)}px white`, paintOrder: 'stroke fill',
  letterSpacing: '-0.01em', filter: 'drop-shadow(0 6px 14px rgba(0,10,40,0.45))'});
const CREMAst: React.CSSProperties = {fontFamily: BOD, fontWeight: 700, fontStyle: 'italic', color: CREMA, textShadow: GLOW, letterSpacing: '-0.03em'};

const Contesta: React.FC = () => (
  <>
    <Velo top={330} h={330} />
    <Linea d={-6} top={382} size={48}>pero el <K>lender</K></Linea>
    <TituloBarra d={f(2.23) - f(1.8667) - 5} top={504} size={100}>NO LE CONTESTA</TituloBarra>
  </>
);
const Tarde: React.FC = () => {
  const b = f(3.0);
  return (
    <>
      <Velo top={250} h={300} />
      <Linea d={f(3.05) - b - 1} top={318} size={48}>y <K>piensas</K> que es</Linea>
      <Fila2 top={386} h={76} gap={18}>
        <Pieza d={f(3.61) - b - 2} modo="slam"><span style={{...NEGRA(84), fontSize: 84, lineHeight: '76px'}}>TARDE</span></Pieza>
        <Pieza d={f(3.87) - b - 1}><span style={{...MONst, fontSize: 46, lineHeight: '92px'}}>para <K>cambiar</K></span></Pieza>
      </Fila2>
    </>
  );
};
// fila simple con altura fija y piezas animadas por separado
const Fila2: React.FC<{top: number; h: number; gap?: number; children: React.ReactNode}> = ({top, h, gap = 16, children}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top, height: h, display: 'flex', justifyContent: 'center', alignItems: 'center', gap, whiteSpace: 'nowrap'}}>{children}</div>
);
const Pieza: React.FC<{d: number; modo?: 'sube' | 'slam' | 'pop'; children: React.ReactNode}> = ({d, modo = 'sube', children}) => {
  const g = useCurrentFrame();
  const t = g - d;
  const tr = modo === 'slam' ? `scale(${interpolate(t, [0, 5], [1.7, 1], {...CL, easing: Easing.out(Easing.cubic)})})`
    : modo === 'pop' ? `scale(${0.6 + 0.4 * pop(g, d, 13, 190)})` : `translateY(${interpolate(t, [0, 6], [14, 0], {...CL, easing: Easing.out(Easing.cubic)})}px)`;
  return <div style={{opacity: interpolate(t, [0, 3], [0, 1], CL), transform: tr}}>{children}</div>;
};
const NoPreguntar: React.FC = () => (
  <>
    <Velo top={210} h={280} />
    <TituloBarra d={0} top={352} size={96}>NO PREGUNTAR</TituloBarra>
  </>
);
const DeCero: React.FC = () => {
  const g = useCurrentFrame();
  const b = f(9.1);
  const tac = interpolate(g, [f(10.09) - b, f(10.09) - b + 6], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  return (
    <>
      <Velo top={330} h={280} />
      <Linea d={f(9.13) - b - 1} top={392} size={48}><K>no</K> siempre es</Linea>
      <Fila2 top={450} h={72}>
        <div style={{position: 'relative'}}>
          <div style={{display: 'flex', gap: 18, fontFamily: MON, fontWeight: 900, fontSize: 66, lineHeight: '72px', color: HUESO, textShadow: SOMBRA, letterSpacing: '-0.01em'}}>
            <Pieza d={f(9.57) - b - 1}>EMPEZAR</Pieza><Pieza d={f(9.93) - b - 1}>DE CERO</Pieza>
          </div>
          <div style={{position: 'absolute', left: -12, top: 31, height: 11, width: `calc(${tac * 100}% + ${24 * tac}px)`, background: DORADO, borderRadius: 6, transform: 'rotate(-1.2deg)',
            transformOrigin: '0 50%', boxShadow: '0 3px 8px rgba(0,0,0,0.35)'}} />
        </div>
      </Fila2>
    </>
  );
};
const Etapa: React.FC = () => {
  const b = f(10.3667);
  return (
    <>
      <Velo top={260} h={310} />
      <Linea d={f(10.41) - b - 1} top={324} size={48}><K>Depende</K> en qué</Linea>
      <Fila2 top={394} h={90} gap={14}>
        <Pieza d={f(11.01) - b - 1} modo="pop"><span style={{...CREMAst, fontSize: 104, lineHeight: '90px', display: 'inline-block', transform: 'scaleX(0.88)'}}>ETAPA</span></Pieza>
        <Pieza d={f(11.29) - b - 1}><span style={{...MONst, fontSize: 44, lineHeight: '112px'}}>esté tu <K>cliente</K></span></Pieza>
      </Fila2>
    </>
  );
};
const Realtor: React.FC = () => {
  const b = f(18.8);
  return (
    <>
      <Velo top={250} h={320} />
      <Linea d={f(19.08) - b - 2} top={299} size={48}><K>Yo</K> fui</Linea>
      <TituloBarra d={f(19.4) - b - 8} top={432} size={112}>REALTOR</TituloBarra>
    </>
  );
};
const Juego: React.FC = () => {
  const b = f(19.9333);
  return (
    <>
      <Velo top={220} h={310} />
      <Linea d={f(20.02) - b - 1} top={294} size={46}>y <K>sé</K> qué es lo que está</Linea>
      <Fila2 top={350} h={76}><Pieza d={f(20.76) - b - 3} modo="slam"><span style={{...NEGRA(82), fontSize: 82, lineHeight: '76px'}}>EN JUEGO</span></Pieza></Fila2>
    </>
  );
};

// ---------- B-roll ----------
const Propiedad: React.FC = () => {
  const b = f(0.6333);
  const S = '0 2px 4px rgba(0,8,30,0.75), 0 4px 14px rgba(0,8,30,0.65), 0 0 36px rgba(0,8,30,0.6)';
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, filter: 'drop-shadow(0 3px 8px rgba(0,8,30,0.7))'}}>
        <Linea d={0} top={740} size={52}><span style={{textShadow: S}}><K>encontró</K> la</span></Linea>
        <Linea d={f(1.11) - b - 1} top={796} size={60}><span style={{fontFamily: BOD, fontStyle: 'italic', fontWeight: 700, fontSize: 132, color: CREMA, display: 'inline-block', transform: 'scaleX(0.88)',
          letterSpacing: '-0.02em', textShadow: `${S}, ${GLOW}`}}>propiedad</span></Linea>
      </div>
      <Linea d={f(1.65) - b - 1} top={944} size={50}><span style={{textShadow: S}}>pero el</span></Linea>
    </>
  );
};
const Trabado: React.FC = () => {
  const b = f(24.0667);
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 350, height: 460, background: 'radial-gradient(ellipse 66% 50% at 50% 50%, rgba(4,22,64,0.72), rgba(4,22,64,0) 100%)'}} />
      <Linea d={f(24.11) - b - 1} top={452} size={50}>algún <K>cliente</K></Linea>
      <TituloBarra d={f(24.8) - b - 6} top={570} size={122}>TRABADO</TituloBarra>
      <Linea d={f(25.22) - b - 1} top={644} size={50}>con algún <K>lender</K></Linea>
    </>
  );
};

// entrada/salida de los motion a pantalla completa: OPACOS desde el primer cuadro (sin fundido sobre ella)
const Marco: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
  const g = useCurrentFrame();
  const ent = interpolate(g, [0, 7], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  const sal = interpolate(g, [dur - 4, dur], [0, 1], CL);
  return <AbsoluteFill style={{transform: `scale(${(1.14 - 0.14 * ent) * (1 + 0.14 * sal)})`, filter: ent < 1 || sal > 0 ? `blur(${(1 - ent) * 10 + sal * 11}px)` : undefined}}>{children}</AbsoluteFill>;
};

// ---------- M1 (azul): "eso podría estar arriesgando la transacción" ----------
const polar = (a: number, r: number) => [Math.sin((a * Math.PI) / 180) * r, -Math.cos((a * Math.PI) / 180) * r];
const arco = (a0: number, a1: number, r: number) => {
  const [x0, y0] = polar(a0, r), [x1, y1] = polar(a1, r);
  return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`;
};
const MotionRiesgo: React.FC = () => {
  const g = useCurrentFrame();
  const b = f(M1[0]);
  const rel = (s: number) => f(s) - b;
  const r0 = rel(5.37);
  const sube = g >= r0 ? spring({frame: g - r0, fps: FPS, config: {damping: 9, stiffness: 70}}) : 0;
  const ang = -62 + 124 * sube + (g > r0 + 16 ? 2.2 * Math.sin((g - r0) * 0.9) : 0);
  const riesgo = interpolate(g, [r0 + 5, r0 + 11], [0, 1], CL);
  const amp = interpolate(g, [r0, r0 + 6, rel(6.95)], [0, 1, 0.55], CL);
  const gauge = pop(g, 2, 14, 150), card = pop(g, 5, 14, 150);
  const barra = interpolate(g, [6, r0], [8, 62], CL);
  return (
    <Marco dur={f(M1[1]) - b}>
      <FondoAzul />
      <Linea d={rel(4.55) - 1} top={366} size={50} color={HUESO}><K>eso</K> podría estar</Linea>
      {g >= r0 - 2 && <Fila2 top={424} h={110}><Pieza d={r0 - 2} modo="pop"><span style={{...CREMAst, fontSize: 118, lineHeight: '110px', display: 'inline-block', transform: 'scaleX(0.88)'}}>arriesgando</span></Pieza></Fila2>}
      {/* medidor */}
      <svg width={620} height={360} viewBox="-310 -270 620 360" style={{position: 'absolute', left: 230, top: 580, transform: `scale(${gauge})`, transformOrigin: '50% 75%', overflow: 'visible'}}>
        <path d={arco(-80, -30, 220)} stroke={CELESTE} strokeWidth={46} fill="none" />
        <path d={arco(-26, 26, 220)} stroke={CREMA} strokeWidth={46} fill="none" />
        <path d={arco(30, 80, 220)} stroke={DORADO} strokeWidth={46 + 10 * riesgo} fill="none" style={{filter: riesgo > 0 ? `drop-shadow(0 0 ${20 * riesgo}px rgba(226,164,7,0.95))` : undefined}} />
        <g transform={`rotate(${ang})`}><path d="M -11 0 L 0 -178 L 11 0 Z" fill="white" /></g>
        <circle r={25} fill="white" /><circle r={11} fill={AZUL} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 888, display: 'flex', justifyContent: 'center', transform: `scale(${gauge * (1 + 0.06 * riesgo)})`}}>
        <div style={{padding: '5px 28px 7px', borderRadius: 30, border: `4px solid ${riesgo > 0.5 ? DORADO : 'rgba(255,255,255,0.4)'}`, background: riesgo > 0.5 ? DORADO : 'rgba(4,22,64,0.55)',
          color: riesgo > 0.5 ? '#04245F' : 'white', fontFamily: MON, fontWeight: 900, fontSize: 34, letterSpacing: '0.14em', lineHeight: 1.15}}>RIESGO</div>
      </div>
      {/* la operación del cliente, que tambalea */}
      <div style={{position: 'absolute', left: 540 - 310, top: 976, width: 620, height: 128, borderRadius: 24, background: 'white', borderBottom: `7px solid ${DORADO}`, boxSizing: 'border-box',
        boxShadow: '0 16px 34px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px',
        transform: `scale(${card}) translateX(${amp * 6 * Math.sin(g * 1.7)}px) rotate(${amp * 3.4 * Math.sin(g * 0.95)}deg)`}}>
        <div style={{width: 84, height: 84, borderRadius: 42, background: AZUL, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico tipo="casa" s={52} /></div>
        <div style={{flex: 1}}>
          <div style={{fontFamily: MON, fontWeight: 900, fontSize: 38, color: AZUL, lineHeight: 1, whiteSpace: 'nowrap'}}>TU CLIENTE</div>
          <div style={{marginTop: 14, height: 16, borderRadius: 8, background: '#DCE6F2', overflow: 'hidden'}}><div style={{height: '100%', width: `${barra}%`, background: DORADO, borderRadius: 8}} /></div>
        </div>
      </div>
      <Linea d={rel(6.17) - 1} top={1128} size={50}>la <Bod size={112}>transacción</Bod></Linea>
    </Marco>
  );
};

// ---------- M2 (celeste): sin oferta / bajo contrato ----------
const MotionEtapas: React.FC = () => {
  const g = useCurrentFrame();
  const b = f(M2[0]);
  const rel = (s: number) => f(s) - b;
  const dur = f(M2[1]) - b;
  const cort = interpolate(g, [0, 7], [1920, 0], {...CL, easing: Easing.out(Easing.cubic)});
  const sal = interpolate(g, [dur - 4, dur], [0, 1], CL);
  const baja = interpolate(g, [rel(14.7), rel(15.1)], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const C1 = 640, H = 212, C2 = 960;
  const Tarj: React.FC<{y: number; d: number; dk: number; on: boolean; ico: React.ReactNode; a: React.ReactNode; k: string}> = ({y, d, dk, on, ico, a, k}) => {
    const t = g - d;
    if (t < 0) return null;
    const x = interpolate(t, [0, 8], [-110, 0], {...CL, easing: Easing.out(Easing.back(1.5))});
    return (
      <div style={{position: 'absolute', left: 180, top: y, width: 720, height: H, borderRadius: 28, boxSizing: 'border-box', background: on ? AZUL : 'white', borderBottom: `7px solid ${DORADO}`,
        boxShadow: on ? '0 18px 36px rgba(7,40,100,0.38)' : '0 10px 22px rgba(7,40,100,0.18)', display: 'flex', alignItems: 'center', gap: 28, padding: '0 30px',
        opacity: interpolate(t, [0, 4], [0, 1], CL), transform: `translateX(${x}px)`}}>
        <div style={{width: 122, height: 122, borderRadius: 61, flexShrink: 0, background: on ? 'white' : AZUL, border: `5px solid ${DORADO}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{ico}</div>
        <div style={{whiteSpace: 'nowrap'}}>
          <div style={{fontFamily: MON, fontWeight: 600, fontSize: 40, color: on ? 'white' : AZUL, lineHeight: 1.1}}>{a}</div>
          <div style={{height: 60, marginTop: 6}}>{g >= dk && <Pieza d={dk} modo="pop"><span style={{fontFamily: MON, fontWeight: 900, fontSize: 50, lineHeight: '60px', letterSpacing: '-0.02em', color: on ? CREMA : AZUL}}>{k}</span></Pieza>}</div>
        </div>
      </div>
    );
  };
  const uno = baja < 0.5;
  return (
    <AbsoluteFill style={{transform: `translateY(${cort}px) scale(${1 + 0.14 * sal})`, filter: sal > 0 ? `blur(${sal * 11}px)` : undefined}}>
      <FondoCeleste />
      <Linea d={rel(12.25) - 1} top={548} size={54} color={AZUL} sombra={false}>ya <K>sea</K> que</Linea>
      <Tarj y={C1} d={rel(12.87) - 2} dk={rel(13.95) - 1} on={uno} ico={<Ico2 tipo="oferta" c={uno ? AZUL : 'white'} />} a={<><b style={{fontWeight: 900}}>aún no</b> se haya hecho</>} k="NINGUNA OFERTA" />
      {/* recorrido de una etapa a la otra */}
      <div style={{position: 'absolute', left: 540 - 4, top: C1 + H, width: 8, height: (C2 - C1 - H) * interpolate(g, [rel(14.6), rel(14.85)], [0, 1], CL), background: DORADO}} />
      {g >= rel(14.78) - 1 && (
        <Fila2 top={C1 + H + 20} h={68}><Pieza d={rel(14.78) - 1} modo="pop"><span style={{display: 'inline-block', padding: '4px 30px 8px', borderRadius: 34, background: DORADO, color: '#04245F', fontFamily: MON, fontWeight: 900, fontStyle: 'italic', fontSize: 44, lineHeight: 1.15}}>o si</span></Pieza></Fila2>
      )}
      <Tarj y={C2} d={rel(15.04) - 2} dk={rel(15.44) - 1} on={!uno} ico={<Ico2 tipo="contrato" c={!uno ? AZUL : 'white'} firma={interpolate(g, [rel(15.6), rel(16.0)], [0, 1], CL)} />} a={<>ya <b style={{fontWeight: 900}}>está</b></>} k="BAJO CONTRATO" />
    </AbsoluteFill>
  );
};
const Ico2: React.FC<{tipo: 'oferta' | 'contrato' | 'dolar' | 'red'; s?: number; c?: string; firma?: number}> = ({tipo, s = 74, c = 'white', firma = 1}) => {
  const k = {...st, stroke: c, strokeWidth: 3.6};
  return (
    <svg width={s} height={s} viewBox="0 0 48 48">
      {tipo === 'oferta' && <><path d="M7 21 L22 8 L37 21" {...k} /><path d="M11 18 v19 h10" {...k} /><circle cx="33" cy="33" r="9" {...k} /><path d="M33 28.5 v5 M33 37.4 v0.2" {...k} /></>}
      {tipo === 'contrato' && <><path d="M11 5 h17 l9 9 v29 h-26 z" {...k} /><path d="M28 5 v9 h9 M17 21 h14 M17 27 h14" {...k} /><path d="M17 37 c3 -6 5 -4 5 -1 c0 3 3 -3 5 -3 c1 0 1 3 4 2" {...k} stroke={DORADO} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - firma} /></>}
      {tipo === 'dolar' && <><circle cx="24" cy="24" r="18" {...k} /><path d="M30 18 c-1 -3 -3.500 -4 -6 -4 c-3.500 0 -6 1.800 -6 4.700 c0 6.300 12.300 3.300 12.300 10 c0 3 -2.700 5 -6.300 5 c-3.300 0 -5.700 -1.500 -6.300 -4.700 M24 10.500 v27" {...k} /></>}
      {tipo === 'red' && <><circle cx="24" cy="12" r="6" {...k} /><circle cx="10" cy="35" r="6" {...k} /><circle cx="38" cy="35" r="6" {...k} /><path d="M21 17.500 L13 29.500 M27 17.500 L35 29.500 M17 35 h14" {...k} /></>}
    </svg>
  );
};

// ---------- M3 (su plano desenfocado): se pueden hacer / otras que no ----------
const Cruz: React.FC<{t: number; s?: number}> = ({t, s = 96}) => (
  <div style={{width: s, height: s, borderRadius: s / 2, background: '#04245F', border: '5px solid white', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    transform: `scale(${t >= 0 ? interpolate(t, [0, 5], [2.0, 1], {...CL, easing: Easing.out(Easing.cubic)}) : 0})`, boxShadow: '0 4px 10px rgba(0,0,0,0.3)'}}>
    <svg width={s * 0.5} height={s * 0.5} viewBox="0 0 34 34"><path d="M6 6 L28 28 M28 6 L6 28" stroke="white" strokeWidth={6} strokeLinecap="round" /></svg>
  </div>
);
const MotionPuede: React.FC = () => {
  const g = useCurrentFrame();
  const b = f(M3[0]);
  const rel = (s: number) => f(s) - b;
  const T = (d: number, y: number, h: React.ReactNode, no = false) => {
    const t = g - d;
    if (t < 0) return null;
    return (
      <div style={{position: 'absolute', left: 180, top: y, width: 720, height: 160, borderRadius: 26, boxSizing: 'border-box', background: no ? 'white' : CELESTE, borderBottom: `7px solid ${no ? '#8298AC' : DORADO}`,
        boxShadow: '0 16px 34px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', gap: 30, padding: '0 32px', opacity: interpolate(t, [0, 4], [0, 1], CL),
        transform: `translateX(${interpolate(t, [0, 8], [no ? 110 : -110, 0], {...CL, easing: Easing.out(Easing.back(1.5))})}px)`}}>{h}</div>
    );
  };
  const tx: React.CSSProperties = {fontFamily: MON, fontWeight: 600, fontSize: 46, color: AZUL, whiteSpace: 'nowrap', lineHeight: 1};
  const gr: React.CSSProperties = {fontWeight: 900, fontSize: 66, letterSpacing: '-0.01em'};
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(4,22,64,0.72)'}} />
      <Linea d={0} top={566} size={52} color={HUESO}>En <K>cada</K> caso</Linea>
      <Linea d={rel(16.82) - 1} top={618} size={60}><span style={{fontFamily: MON, fontWeight: 600, fontSize: 52}}>hay </span><Bod size={116}>cosas</Bod></Linea>
      {T(rel(17.24) - 2, 790, <><Check t={g - rel(17.62)} s={96} /><div style={tx}>que se pueden<br /><span style={{...gr, lineHeight: 1.12}}>HACER</span></div></>)}
      {T(rel(18.12) - 3, 984, <><Cruz t={g - rel(18.5)} /><div style={{...tx, display: 'flex', alignItems: 'baseline', gap: 16, transform: 'translateY(-8px)'}}>y otras que <span style={{...gr, fontSize: 84, opacity: interpolate(g - rel(18.4), [0, 3], [0, 1], CL)}}>NO</span></div></>, true)}
    </AbsoluteFill>
  );
};

// ---------- M4 (azul): lo que está en juego ----------
const JUEGO: {t: number; ico: React.ReactNode; a: string; k: string}[] = [
  {t: 21.2, ico: <Ico2 tipo="dolar" s={62} />, a: 'tu', k: 'COMISIÓN'}, {t: 21.96, ico: <Ico tipo="persona" s={60} />, a: 'tu', k: 'CLIENTE'}, {t: 22.6, ico: <Ico2 tipo="red" s={62} />, a: 'y tu próximo', k: 'REFERIDO'}];
const MotionJuego: React.FC = () => {
  const g = useCurrentFrame();
  const b = f(M4[0]);
  const rel = (s: number) => f(s) - b;
  const H = 158, GAP = 26, TOP = 690;
  return (
    <Marco dur={f(M4[1]) - b}>
      <FondoAzul />
      <Linea d={-10} top={548} size={60}><Bod size={126}>en juego</Bod></Linea>
      {JUEGO.map((it, i) => {
        const t = g - (rel(it.t) - (i === 0 ? 0 : 2));
        if (t < 0) return null;
        const x = interpolate(t, [0, 8], [i % 2 ? 130 : -130, 0], {...CL, easing: Easing.out(Easing.back(1.5))});
        const pul = interpolate(g - rel(23.14), [0, 5, 12], [0, 1, 0.55], CL);
        const flota = 3.5 * Math.sin((g + i * 9) * 0.22);
        return (
          <div key={it.k} style={{position: 'absolute', left: 180, top: TOP + i * (H + GAP), width: 720, height: H, borderRadius: 26, boxSizing: 'border-box', background: CELESTE, borderBottom: `7px solid ${DORADO}`,
            boxShadow: `0 14px 30px rgba(0,0,0,0.35), 0 0 ${34 * pul}px rgba(226,164,7,${0.9 * pul})`, display: 'flex', alignItems: 'center', gap: 30, padding: '0 32px',
            opacity: interpolate(t, [0, 4], [0, 1], CL), transform: `translate(${x}px, ${flota}px)`}}>
            <div style={{width: 108, height: 108, borderRadius: 54, background: AZUL, border: `5px solid ${DORADO}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{it.ico}</div>
            <div style={{fontFamily: MON, color: AZUL, whiteSpace: 'nowrap'}}>
              <div style={{fontWeight: 600, fontSize: 40, lineHeight: 1}}>{it.a}</div>
              <div style={{fontWeight: 900, fontSize: 72, lineHeight: 1.05, letterSpacing: '-0.01em'}}>{it.k}</div>
            </div>
          </div>
        );
      })}
    </Marco>
  );
};

// ---------- CTA ----------
const WA: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 48 48" style={{display: 'block'}}>
    <path d="M24 5 a19 19 0 0 0 -16.300 28.700 L5 43 l9.600 -2.600 A19 19 0 1 0 24 5 z" fill="none" stroke="white" strokeWidth={3.8} strokeLinejoin="round" />
    <path d="M17.500 14.500 c-1.500 0 -3.500 1.800 -3.300 4.800 c0.400 6.200 7.800 14 14.600 14.600 c3 0.200 5 -1.600 5.200 -3.400 c0.100 -0.900 -4.600 -3.300 -5.500 -3 c-0.900 0.300 -1.700 2.200 -2.500 2 c-2.600 -0.800 -5.800 -4 -6.700 -6.600 c-0.200 -0.800 1.700 -1.700 1.900 -2.600 c0.200 -0.900 -2 -5.800 -3.700 -5.800 z" fill="white" />
  </svg>
);
const Escribeme: React.FC = () => {
  const g = useCurrentFrame();
  const b = f(26.0333);
  const d = f(26.12) - b - 2;
  const wa = pop(g, d + 4, 11, 180);
  return (
    <>
      <Velo top={240} h={310} />
      <Fila2 top={296} h={104} gap={18}>
        <div style={{width: 88, height: 88, borderRadius: 44, background: AZUL, border: `4px solid ${DORADO}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${wa})`,
          boxShadow: '0 8px 20px rgba(0,10,40,0.45)'}}><WA s={56} /></div>
        <Pieza d={d} modo="pop"><span style={{fontFamily: MON, fontWeight: 900, fontSize: 84, lineHeight: '104px', letterSpacing: '-0.02em', backgroundImage: 'linear-gradient(180deg, #FFFFFF 35%, #F3E3A9 100%)',
          WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 4px 10px rgba(0,10,40,0.6))'}}>ESCRÍBEME</span></Pieza>
      </Fila2>
      <Linea d={f(26.6) - b - 1} top={400} size={48}>y <K>revisamos</K> su caso</Linea>
    </>
  );
};
const Conviene: React.FC = () => {
  const b = f(27.6333);
  return (
    <>
      <Velo top={230} h={310} />
      <Linea d={f(27.68) - b - 1} top={292} size={48}>y te digo si <K>conviene</K></Linea>
      <Fila2 top={374} h={90} gap={12}>
        <Pieza d={f(28.74) - b - 2} modo="pop"><span style={{...CREMAst, fontSize: 98, lineHeight: '90px', display: 'inline-block', transform: 'scaleX(0.88)'}}>CAMBIAR</span></Pieza>
        <Pieza d={f(29.16) - b - 2}><span style={{...MONst, fontSize: 48, lineHeight: '112px'}}>y <K>cómo</K></span></Pieza>
      </Fila2>
    </>
  );
};

const Q = (a: number, b: number, el: React.ReactNode, k?: string) => <Sequence key={k} from={f(a)} durationInFrames={f(b) - f(a)}>{el}</Sequence>;
const FIN = ISM0212_FRAMES / FPS;
export const ISM0212: React.FC<{guias?: boolean}> = ({guias}) => (
  <AbsoluteFill style={{backgroundColor: 'black'}}>
    <FX>
      <Ella />
      {Q(BR1[0], BR1[1], <Broll src="br1.mp4" dur={BR1[1] - BR1[0]} zoom={[1.0, 1.08]} />)}
      {Q(BR2[0], BR2[1], <Broll src="br2n.mp4" dur={BR2[1] - BR2[0]} zoom={[1.0, 1.08]} />)}
    </FX>
    {Q(BR1[0], BR1[1], <Propiedad />)}
    {Q(BR1[1], 3.0, <Contesta />)}
    {Q(3.0, M1[0], <Tarde />)}
    {Q(7.4667, 8.3333, <NoPreguntar />)}
    {Q(9.1, 10.3667, <DeCero />)}
    {Q(10.3667, M2[0], <Etapa />)}
    {Q(M3[1], 19.9333, <Realtor />)}
    {Q(19.9333, M4[0], <Juego />)}
    {Q(BR2[0], BR2[1], <Trabado />)}
    {Q(BR2[1], 27.6333, <Escribeme />)}
    {Q(27.6333, FIN, <Conviene />)}
    {Q(M1[0], M1[1], <MotionRiesgo />)}
    {Q(M2[0], M2[1], <MotionEtapas />)}
    {Q(M3[0], M3[1], <MotionPuede />)}
    {Q(M4[0], M4[1], <MotionJuego />)}
    <Subtitulos />
    {Q(BR2[1], FIN, <Pie />)}
    {LEAKS.map((l, i) => Q(l - 0.13, l + 0.3, <Leak />, 'lk' + i))}
    <Logos oscuros={[BR1, M1, M3, M4, BR2].map(([a, b]) => [f(a), f(b)] as [number, number])} />
    {guias && (
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 980, border: '3px solid lime'}} />
        <div style={{position: 'absolute', left: 539, top: 0, width: 2, height: 1920, background: 'red', opacity: 0.6}} />
      </AbsoluteFill>
    )}
  </AbsoluteFill>
);
