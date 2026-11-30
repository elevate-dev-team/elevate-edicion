// ISM 05-11 PAUTA "REALTOR: ¿con qué lender lo mandas?" — ACABADO.
// Sistema de Isledys (skill isledys-hernandez-brand §4): golpes crema con glow y barra dorada arriba del pelo (v2: sin rotoscopia, pedido del editor),
// subtítulos chicos en pastilla navy debajo del mentón (blusa a rayas), azul Pioneer / celeste / dorado / crema, Bodoni URW + Montserrat.
// Motion: M1 mapa de Florida MIAMI → ORLANDO (azul) · M2 licencia + Florida que se pinta (su plano desenfocado)
//         M3 tarjetas seguimientos / documentos / llamadas (azul) · M4 estado del préstamo (celeste).
// Audio: se mezcla aparte (mezcla.py) y se muxea.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import data from './data.json';
import SUBS from './subs.json';
import FL from './florida-mapa.json'; // mapa real: land-50m recortado a lon −87,65…−79,9 / lat 24,45…31,0 (560 px de ancho, ciudades proyectadas)
import {Logos} from '../ism/Logos';
import {TituloBarra} from '../ism/TituloBarra';

export const FPS = 30;
export const ISM0511_FRAMES = 825;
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
const M1 = [1.33, 4.92], M2 = [6.30, 8.7667], M3 = [10.0667, 12.3667], M4 = [18.80, 21.5667];
const BR1 = [12.3667, 14.70];
const IDI = [15.41, 17.5333];
const CTA1 = [21.5667, 23.35];
const BLUR = [M2, IDI, CTA1];
const CORTES = [1.33, 4.92, 6.30, 8.7667, 10.0667, 12.3667, 14.70, 17.5333, 18.80, 21.5667, 23.35];
const LEAKS = [6.30, 18.80];
const LAY = data.lay as Record<string, number>;

type Seg = {a: number; b: number; o: number};
const SEGS = data.segs as Seg[];
const OJOS = data.ojos as number[][];
const PLANOS = data.planos as number[][];
const ojo = (t: number): [number, number] => {
  const v = OJOS.filter((r) => Math.abs(r[0] - t) <= 0.2);
  if (!v.length) return [480, 780];
  return [v.reduce((s, r) => s + r[1], 0) / v.length, v.reduce((s, r) => s + r[2], 0) / v.length];
};
const srcDe = (s: number) => {
  const seg = SEGS.find((x) => s >= x.o && s < x.o + (x.b - x.a)) ?? SEGS[SEGS.length - 1];
  return {seg, src: seg.a + (s - seg.o)};
};
const encuadre = (s: number) => {
  const p = PLANOS.find(([a, b]) => s >= a && s < b) ?? PLANOS[PLANOS.length - 1];
  const k = interpolate(s, [p[0], p[1]], [p[2], p[3]], {...CL, easing: Easing.inOut(Easing.sin)});
  const [ex, ey] = ojo(srcDe(s).src);
  return {k, ex, ey};
};

// plano de ella + recorte con alfa (roto) encima de los golpes: `capa` = 'base' | 'roto'
const Ella: React.FC<{capa?: 'base' | 'roto'}> = ({capa = 'base'}) => {
  const s = useCurrentFrame() / FPS;
  const {k, ex, ey} = encuadre(s);
  const bl = BLUR.reduce((v, [a, b]) => (s >= a && s < b ? interpolate(s, [a, a + 0.2], [0, 1], CL) : v), 0);
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: capa === 'base' ? 'black' : undefined}}>
      {SEGS.map((x, i) => (
        <Sequence key={i} from={f(x.o)} durationInFrames={f(x.o + x.b - x.a) - f(x.o)}>
          <AbsoluteFill style={{transform: `scale(${k * (1 + 0.08 * bl)})`, transformOrigin: `${ex}px ${ey}px`,
            filter: bl > 0 ? `blur(${16 * bl}px) brightness(${1 - 0.2 * bl})` : undefined}}>
            {capa === 'base'
              ? <OffthreadVideo src={staticFile('ism0511/base1080.mp4')} startFrom={f(x.a)} muted />
              : <OffthreadVideo src={staticFile('ism0511/roto.webm')} startFrom={f(x.a)} muted transparent />}
          </AbsoluteFill>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const Broll: React.FC<{src: string; dur: number; zoom?: [number, number]; rate?: number}> = ({src, dur, zoom = [1.0, 1.08], rate = 1}) => {
  const g = useCurrentFrame();
  return (
    <AbsoluteFill style={{transform: `scale(${interpolate(g, [0, f(dur)], zoom)})`}}>
      <OffthreadVideo src={staticFile('ism0511/' + src)} muted playbackRate={rate} />
    </AbsoluteFill>
  );
};

const FX: React.FC<{children: React.ReactNode}> = ({children}) => {
  const g = useCurrentFrame();
  let e = 0;
  for (const c of CORTES) e = Math.max(e, 1 - Math.abs(g - f(c) + 0.5) / 3.5);
  e = Math.max(0, e);
  const [ex, ey] = ojo(srcDe(g / FPS).src);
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

// ---------- mapa de Florida (land 50m, recortado a la caja del estado) ----------
const Florida: React.FC<{fill?: string; stroke?: string; fillUp?: number}> = ({fill = CELESTE, stroke, fillUp}) => (
  <svg width={FL.w} height={FL.h} viewBox={`0 0 ${FL.w} ${FL.h}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <defs>
      {fillUp != null && (
        <linearGradient id="fl-pinta" x1="0" y1="1" x2="0" y2="0">
          <stop offset={fillUp} stopColor={DORADO} /><stop offset={Math.min(1, fillUp + 0.001)} stopColor={fill} />
        </linearGradient>
      )}
    </defs>
    {(FL.paths as string[]).map((p, i) => (
      <path key={i} d={p} fill={fillUp != null ? 'url(#fl-pinta)' : fill} stroke={stroke} strokeWidth={stroke ? 3 : 0} strokeLinejoin="round" />
    ))}
  </svg>
);
const CITY = FL.cities as Record<string, number[]>;

// golpe con barra en UNA fila con su prefijo chico (arriba de la cabeza hay ~150 px: no entran dos renglones)
const GolpeFila: React.FC<{dp: number; dg: number; top: number; size: number; pre: React.ReactNode; children: React.ReactNode}> = ({dp, dg, top, size, pre, children}) => {
  const g = useCurrentFrame();
  const t = g - dg;
  const der = interpolate(t, [0, 5], [0, 100], {...CL, easing: Easing.out(Easing.cubic)});
  const izq = interpolate(t, [5, 10], [0, 100], {...CL, easing: Easing.out(Easing.cubic)});
  const alto = size * 1.25;
  const po = interpolate(g - dp, [0, 5], [0, 1], CL);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: top - alto / 2, height: alto}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>
        <span style={{fontFamily: MON, fontWeight: 600, fontSize: 46, color: 'white', textShadow: SOMBRA, opacity: po, whiteSpace: 'nowrap', marginTop: size * 0.12}}>{pre}</span>
        <span style={{fontFamily: BOD, fontWeight: 700, fontStyle: 'italic', fontSize: size, lineHeight: 1, color: CREMA, letterSpacing: '-0.03em', display: 'inline-block',
          transform: 'scaleX(0.85)', transformOrigin: '0 50%', marginRight: '-0.15em', whiteSpace: 'nowrap', textShadow: GLOW, opacity: t >= 5 ? 1 : 0}}>{children}</span>
      </div>
      {t >= 0 && izq < 100 && <div style={{position: 'absolute', top: 0, bottom: 0, left: `${izq}%`, width: `${Math.max(0, der - izq)}%`, background: DORADO}} />}
    </div>
  );
};

// ---------- hook: "Tu listing está en / MIAMI" ----------
const Hook: React.FC = () => (
  <>
    <Velo top={LAY.hookTop - 70} h={300} />
    <Linea d={0} top={LAY.hookTop} size={44}>Tu <b style={{fontWeight: 900, fontStyle: 'italic'}}>listing</b> está en</Linea>
    <TituloBarra d={f(0.89) - 5} top={LAY.hookGolpe} size={LAY.hookSize}>MIAMI</TituloBarra>
  </>
);

// ---------- M1 (azul): el listing en Miami, el buyer en Orlando que habla español ----------
const MotionMapa: React.FC = () => {
  const g = useCurrentFrame();
  const base = f(M1[0]);
  const rel = (s: number) => f(s) - base;
  const ent = interpolate(g, [0, 7], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  const sal = interpolate(g, [f(M1[1]) - base - 5, f(M1[1]) - base], [0, 1], CL);
  const S = 1.08, MX = 540 - (FL.w * S) / 2 + 10, MY = 560;
  const P = (c: string) => [MX + CITY[c][0] * S, MY + CITY[c][1] * S];
  const [mx, my] = P('MIAMI'), [ox, oy] = P('ORLANDO');
  const pm = pop(g, rel(1.37), 11, 170), po = pop(g, rel(2.83) - 1, 11, 170);
  const viaje = interpolate(g, [rel(2.55), rel(3.05)], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const bub = pop(g, rel(4.08) - 1, 11, 170);
  const mapa = interpolate(g, [0, 10], [0.92, 1], {...CL, easing: Easing.out(Easing.cubic)});
  const Pin: React.FC<{x: number; y: number; p: number; ico: string; label: string; sub: string; lado: 'izq' | 'der'}> = ({x, y, p, ico, label, sub, lado}) => (
    <div style={{position: 'absolute', left: x - 44, top: y - 104, width: 88, transform: `scale(${p})`, transformOrigin: '50% 100%'}}>
      <div style={{width: 88, height: 88, borderRadius: 44, background: AZUL, border: `5px solid ${DORADO}`, boxSizing: 'border-box',
        display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 18px rgba(0,0,0,0.4)'}}><Ico tipo={ico} s={50} /></div>
      <div style={{width: 0, height: 0, margin: '-2px auto 0', borderLeft: '12px solid transparent', borderRight: '12px solid transparent', borderTop: `18px solid ${DORADO}`}} />
      <div style={{position: 'absolute', top: 6, [lado === 'izq' ? 'right' : 'left']: 100, whiteSpace: 'nowrap', textAlign: lado === 'izq' ? 'right' : 'left'}}>
        <div style={{fontFamily: MON, fontWeight: 900, fontSize: 40, color: 'white', lineHeight: 1, textShadow: SOMBRA}}>{label}</div>
        <div style={{fontFamily: MON, fontWeight: 700, fontSize: 24, letterSpacing: '0.18em', color: CREMA, marginTop: 6, textShadow: SOMBRA}}>{sub}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{transform: `scale(${(1.12 - 0.12 * ent) * (1 + 0.15 * sal)})`, filter: `blur(${(1 - ent) * 10 + sal * 12}px)`, opacity: Math.min(ent * 1.5, 1 - sal)}}>
      <FondoAzul />
      <Linea d={rel(1.37)} top={340} size={48} color={HUESO}>y el <b style={{fontWeight: 900, fontStyle: 'italic'}}>buyer</b> que te llamó</Linea>
      <div style={{position: 'absolute', left: MX, top: MY, width: FL.w * S, height: FL.h * S, transform: `scale(${mapa})`, transformOrigin: '50% 60%',
        filter: 'drop-shadow(0 14px 26px rgba(0,0,0,0.35))'}}>
        <div style={{transform: `scale(${S})`, transformOrigin: '0 0'}}><Florida fill="rgba(205,229,244,0.95)" /></div>
      </div>
      {/* ruta punteada Miami → Orlando */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M ${mx} ${my - 20} Q ${mx - 150} ${(my + oy) / 2 + 30} ${ox} ${oy - 20}`} stroke={DORADO} strokeWidth={6} fill="none" strokeLinecap="round"
          strokeDasharray="3 16" pathLength={100} style={{strokeDashoffset: 0}} opacity={viaje > 0 ? 1 : 0}
          clipPath="url(#ruta)" />
        <defs><clipPath id="ruta"><rect x={0} y={my - 20 - (my - oy) * viaje - 30} width={1080} height={(my - oy) * viaje + 60} /></clipPath></defs>
      </svg>
      <Pin x={mx} y={my} p={pm} ico="casa" label="MIAMI" sub="TU LISTING" lado="izq" />
      <Pin x={ox} y={oy} p={po} ico="persona" label="ORLANDO" sub="TU BUYER" lado="izq" />
      {/* burbuja: habla español */}
      {g >= rel(4.08) - 1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1170, display: 'flex', justifyContent: 'center', transform: `scale(${bub})`}}>
          <div style={{position: 'relative', padding: '12px 34px 16px', borderRadius: 30, background: 'white', borderBottom: `6px solid ${DORADO}`, boxShadow: '0 12px 26px rgba(0,0,0,0.35)',
            display: 'flex', alignItems: 'baseline', gap: 14}}>
            <span style={{fontFamily: MON, fontWeight: 600, fontSize: 44, color: AZUL}}>habla</span>
            <span style={{fontFamily: BOD, fontStyle: 'italic', fontWeight: 700, fontSize: 76, color: AZUL, display: 'inline-block', transform: 'scaleX(0.9)', lineHeight: 1}}>español</span>
            <div style={{position: 'absolute', left: 90, top: -20, width: 0, height: 0, borderLeft: '18px solid transparent', borderRight: '18px solid transparent', borderBottom: '22px solid white'}} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- "¿Con qué / LENDER / lo mandas?" ----------
const Lender: React.FC = () => {
  const base = f(M1[1]);
  return (
    <>
      <Velo top={LAY.lenGolpe - 150} h={300} />
      <GolpeFila dp={0} dg={f(5.26) - base - 5} top={LAY.lenGolpe} size={LAY.lenSize} pre={<>¿Con <b style={{fontWeight: 900, fontStyle: 'italic'}}>qué</b></>}>LENDER</GolpeFila>
    </>
  );
};
const Mandas: React.FC = () => (
  <Linea d={0} top={LAY.mandasTop} size={50}><span style={{padding: '4px 20px 8px', borderRadius: 14, background: 'rgba(7,24,70,0.62)'}}>
    lo <b style={{fontWeight: 900, fontStyle: 'italic'}}>mandas</b>?</span></Linea>
);

// ---------- M2 (su plano desenfocado): licencia en toda Florida ----------
const MotionLicencia: React.FC = () => {
  const g = useCurrentFrame();
  const base = f(M2[0]);
  const rel = (s: number) => f(s) - base;
  const ent = interpolate(g, [0, 7], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  const card = pop(g, rel(6.56) - 1, 13, 150);
  const mapa = pop(g, rel(7.84) - 2, 14, 120);
  const pinta = interpolate(g, [rel(7.94), rel(8.55)], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const S = 0.82, MX = 540 - (FL.w * S) / 2 + 95, MY = 790;
  return (
    <AbsoluteFill style={{opacity: ent}}>
      <AbsoluteFill style={{background: 'rgba(4,22,64,0.72)'}} />
      <Linea d={0} top={330} size={46} color={HUESO}>Tengo <b style={{fontWeight: 900, fontStyle: 'italic'}}>licencia</b></Linea>
      <Linea d={rel(7.12)} top={392} size={46}>para <Bod size={74}>financiar</Bod></Linea>
      {/* tarjeta de licencia */}
      <div style={{position: 'absolute', left: 540 - 340, top: 500, width: 680, height: 220, borderRadius: 26, background: 'white', borderBottom: `7px solid ${DORADO}`,
        boxShadow: '0 16px 36px rgba(0,0,0,0.35)', transform: `scale(${card})`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', boxSizing: 'border-box'}}>
        <div style={{width: 130, height: 130, borderRadius: 65, background: AZUL, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico tipo="licencia" s={78} /></div>
        <div style={{whiteSpace: 'nowrap'}}>
          <div style={{fontFamily: MON, fontWeight: 700, fontSize: 21, letterSpacing: '0.1em', color: '#5d7390'}}>MORTGAGE LOAN ORIGINATOR</div>
          <div style={{fontFamily: MON, fontWeight: 900, fontSize: 52, color: AZUL, lineHeight: 1.1, marginTop: 6}}>LICENCIA</div>
          <div style={{fontFamily: MON, fontWeight: 600, fontSize: 30, color: '#5d7390', marginTop: 4}}>NMLS #1924019</div>
        </div>
        <div style={{position: 'absolute', right: 16, top: -26}}><Check t={rel(7.32) - g < 0 ? g - rel(7.32) : -1} s={64} /></div>
      </div>
      {/* Florida que se pinta */}
      <div style={{position: 'absolute', left: MX, top: MY, width: FL.w * S, height: FL.h * S, transform: `scale(${mapa})`, transformOrigin: '50% 30%',
        filter: 'drop-shadow(0 12px 22px rgba(0,0,0,0.4))'}}>
        <div style={{transform: `scale(${S})`, transformOrigin: '0 0'}}><Florida fill="rgba(205,229,244,0.95)" fillUp={pinta} /></div>
      </div>
      {g >= rel(7.94) && (
        <div style={{position: 'absolute', left: 150, width: 420, top: 1040, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 14,
          transform: `scale(${pop(g, rel(7.94), 12, 180)})`}}>
          <span style={{fontFamily: MON, fontWeight: 600, fontSize: 46, color: 'white', textShadow: SOMBRA}}>en</span>
          <Bod size={104}>TODA</Bod>
        </div>
      )}
      {g >= rel(8.28) && <div style={{position: 'absolute', left: 150, width: 420, top: 1160, textAlign: 'center', fontFamily: MON, fontWeight: 600, fontSize: 52, color: 'white', textShadow: SOMBRA,
        opacity: interpolate(g - rel(8.28), [0, 5], [0, 1], CL), lineHeight: 1}}>la <b style={{fontWeight: 900}}>Florida</b></div>}
    </AbsoluteFill>
  );
};

// ---------- "y trabajo de manera / REMOTA" ----------
const Remota: React.FC = () => {
  const base = f(9.2);
  return (
    <>
      <Velo top={LAY.remGolpe - 150} h={300} />
      <GolpeFila dp={f(9.23) - base} dg={f(9.63) - base - 5} top={LAY.remGolpe} size={LAY.remSize} pre={<>de <b style={{fontWeight: 900, fontStyle: 'italic'}}>manera</b></>}>REMOTA</GolpeFila>
    </>
  );
};

// ---------- M3 (azul): seguimientos / documentos / llamadas ----------
const ITEMS = [{t: 10.19, ico: 'lista', l: 'SEGUIMIENTOS'}, {t: 10.85, ico: 'doc', l: 'DOCUMENTOS'}, {t: 11.61, ico: 'tel', l: 'LLAMADAS'}];
const MotionRemoto: React.FC = () => {
  const g = useCurrentFrame();
  const base = f(M3[0]);
  const rel = (s: number) => f(s) - base;
  const ent = interpolate(g, [0, 7], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  const sal = interpolate(g, [f(M3[1]) - base - 5, f(M3[1]) - base], [0, 1], CL);
  const H = 132, GAP = 34, TOP = 960 - (3 * H + 2 * GAP) / 2 + 40;
  return (
    <AbsoluteFill style={{transform: `scale(${(1.12 - 0.12 * ent) * (1 + 0.15 * sal)})`, filter: `blur(${(1 - ent) * 10 + sal * 12}px)`, opacity: Math.min(ent * 1.5, 1 - sal)}}>
      <FondoAzul />
      <Linea d={0} top={TOP - 150} size={48} color={HUESO}>todo <Bod size={80}>a distancia</Bod></Linea>
      {ITEMS.map((it, i) => {
        const t = g - (rel(it.t) - 2);
        if (t < 0) return null;
        const x = interpolate(t, [0, 8], [-120, 0], {...CL, easing: Easing.out(Easing.back(1.6))});
        return (
          <div key={it.l} style={{position: 'absolute', left: 540 - 360, top: TOP + i * (H + GAP), width: 720, height: H, borderRadius: 24, background: CELESTE,
            borderBottom: `6px solid ${DORADO}`, boxShadow: '0 12px 28px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', gap: 28, padding: '0 30px', boxSizing: 'border-box',
            transform: `translateX(${x}px)`, opacity: interpolate(t, [0, 4], [0, 1], CL)}}>
            <div style={{width: 92, height: 92, borderRadius: 46, background: AZUL, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico tipo={it.ico} s={54} /></div>
            <div style={{flex: 1, fontFamily: MON, fontWeight: 900, fontSize: 50, color: AZUL, whiteSpace: 'nowrap', letterSpacing: '0.01em'}}>{it.l}</div>
            <Check t={t - 6} s={56} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- B-roll laptop: "Tu buyer no necesita / trasladarse / para avanzar" ----------
const Trasladarse: React.FC = () => {
  const g = useCurrentFrame();
  const base = f(BR1[0]);
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: LAY.brTop - 90, height: 420, opacity: interpolate(g, [0, 5], [0, 1], CL),
        background: 'radial-gradient(ellipse 66% 50% at 50% 50%, rgba(4,22,64,0.62), rgba(4,22,64,0) 100%)'}} />
      <Linea d={0} top={LAY.brTop} size={48}>Tu <b style={{fontWeight: 900, fontStyle: 'italic'}}>buyer</b> no necesita</Linea>
      <Linea d={f(13.53) - base} top={LAY.brTop + 62} size={60}><Bod size={108}>trasladarse</Bod></Linea>
      <Linea d={f(14.09) - base} top={LAY.brTop + 190} size={46}>para <b style={{fontWeight: 900, fontStyle: 'italic'}}>avanzar</b></Linea>
    </>
  );
};

// ---------- motion chico (su plano desenfocado): "en el idioma" [ESPAÑOL ⇄ ENGLISH] "que él se sienta cómodo" ----------
const Idioma: React.FC = () => {
  const g = useCurrentFrame();
  const base = f(IDI[0]);
  const rel = (s: number) => f(s) - base;
  const ent = interpolate(g, [0, 7], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  const p1 = pop(g, rel(15.65) - 1, 11, 180), p2 = pop(g, rel(15.65) + 5, 11, 180);
  const act = g < rel(16.29) ? 0 : 1; // ENGLISH se enciende con "él"
  const Pill: React.FC<{p: number; t: string; on: boolean}> = ({p, t, on}) => (
    <div style={{padding: '12px 32px 15px', borderRadius: 46, background: on ? AZUL : 'rgba(255,255,255,0.12)', border: `4px solid ${on ? DORADO : 'rgba(255,255,255,0.55)'}`,
      transform: `scale(${p * (on ? 1.06 : 0.96)})`, fontFamily: MON, fontWeight: 900, fontSize: 50, color: 'white', letterSpacing: '0.04em', boxShadow: on ? '0 10px 24px rgba(0,10,40,0.45)' : undefined}}>{t}</div>
  );
  return (
    <AbsoluteFill style={{opacity: ent}}>
      <AbsoluteFill style={{background: 'rgba(4,22,64,0.72)'}} />
      <Linea d={rel(15.45)} top={700} size={50}>en el <Bod size={92}>idioma</Bod></Linea>
      <div style={{position: 'absolute', left: 0, right: 0, top: 850, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
        <Pill p={p1} t="ESPAÑOL" on={act === 0} />
        <svg width={60} height={44} viewBox="0 0 56 40" style={{opacity: p2, flexShrink: 0}}><path d="M6 13 h40 l-9 -8 M50 27 h-40 l9 8" stroke={CREMA} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <Pill p={p2} t="ENGLISH" on={act === 1} />
      </div>
      <Linea d={rel(16.03)} top={1010} size={48}>que <b style={{fontWeight: 900, fontStyle: 'italic'}}>él</b> se sienta</Linea>
      <Linea d={rel(17.09) - 1} top={1070} size={60}><Bod size={100}>cómodo</Bod></Linea>
    </AbsoluteFill>
  );
};

// ---------- M4 (celeste): yo me ocupo del financiamiento y te aviso en qué estado está ----------
const ETAPAS = ['PRE-APROBACIÓN', 'TASACIÓN', 'UNDERWRITING', 'CLEAR TO CLOSE'];
const MotionEstado: React.FC = () => {
  const g = useCurrentFrame();
  const base = f(M4[0]);
  const rel = (s: number) => f(s) - base;
  const cort = interpolate(g, [0, 7], [1920, 0], {...CL, easing: Easing.out(Easing.cubic)});
  const sal = interpolate(g, [f(M4[1]) - base - 5, f(M4[1]) - base], [0, 1], CL);
  const TOP = 790, H = 104, GAP = 26, X = 540 - 330;
  const etapasIn = (i: number) => rel(18.98) + i * 4;
  // el punto avanza: llega a TASACIÓN con "aviso" y a UNDERWRITING con "estado"
  const nivel = interpolate(g, [rel(19.70), rel(20.05), rel(20.41), rel(20.70), rel(21.01), rel(21.30)], [0, 0, 1, 1, 2, 2], {...CL, easing: Easing.inOut(Easing.cubic)});
  const notif = pop(g, rel(20.31) - 1, 12, 170);
  return (
    <AbsoluteFill style={{transform: `translateY(${cort}px) scale(${1 + 0.15 * sal})`, filter: sal > 0 ? `blur(${sal * 12}px)` : undefined, opacity: 1 - sal}}>
      <FondoCeleste />
      <Linea d={0} top={420} size={48} color={AZUL} sombra={false}>y <b style={{fontWeight: 900, fontStyle: 'italic'}}>yo</b> me ocupo del</Linea>
      <Linea d={rel(19.46)} top={480} size={60} color={AZUL} sombra={false}>
        <span style={{fontFamily: BOD, fontStyle: 'italic', fontWeight: 700, fontSize: 92, display: 'inline-block', transform: 'scaleX(0.88)'}}>financiamiento</span>
      </Linea>
      {/* notificación al Realtor */}
      {g >= rel(20.31) - 1 && (
        <div style={{position: 'absolute', left: 540 - 330, top: 640, width: 660, height: 100, borderRadius: 22, background: 'white', boxShadow: '0 10px 24px rgba(7,40,100,0.25)',
          display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', boxSizing: 'border-box', transform: `translateY(${(1 - notif) * -40}px) scale(${0.9 + 0.1 * notif})`, opacity: Math.min(1, notif * 1.5)}}>
          <div style={{width: 64, height: 64, borderRadius: 32, background: AZUL, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico tipo="comentario" s={40} /></div>
          <div style={{whiteSpace: 'nowrap'}}>
            <div style={{fontFamily: MON, fontWeight: 700, fontSize: 22, letterSpacing: '0.16em', color: '#5d7390'}}>TE AVISO · TU BUYER</div>
            <div style={{fontFamily: MON, fontWeight: 800, fontSize: 32, color: AZUL}}>¿En qué <span style={{fontWeight: 900, fontStyle: 'italic'}}>estado</span> está?</div>
          </div>
        </div>
      )}
      {/* etapas del préstamo */}
      {g >= etapasIn(0) && <div style={{position: 'absolute', left: X + 44, top: TOP + H / 2, width: 8, height: (H + GAP) * 3 * interpolate(g - etapasIn(0), [0, 14], [0, 1], CL), background: 'rgba(7,63,167,0.2)', borderRadius: 4}} />}
      <div style={{position: 'absolute', left: X + 44, top: TOP + H / 2, width: 8, height: (H + GAP) * nivel, background: DORADO, borderRadius: 4}} />
      {ETAPAS.map((e, i) => {
        const t = g - etapasIn(i);
        if (t < 0) return null;
        const on = nivel >= i - 0.05;
        const actual = Math.round(nivel) === i && g >= rel(20.05);
        return (
          <div key={e} style={{position: 'absolute', left: X, top: TOP + i * (H + GAP), width: 660, height: H, display: 'flex', alignItems: 'center', gap: 26,
            opacity: interpolate(t, [0, 5], [0, 1], CL), transform: `translateX(${interpolate(t, [0, 7], [-60, 0], {...CL, easing: Easing.out(Easing.cubic)})}px)`}}>
            <div style={{width: 96, height: 96, borderRadius: 48, background: on ? AZUL : 'white', border: `5px solid ${on ? DORADO : 'rgba(7,63,167,0.35)'}`, boxSizing: 'border-box',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: MON, fontWeight: 900, fontSize: 40, color: on ? 'white' : AZUL,
              transform: `scale(${actual ? 1.12 : 1})`, boxShadow: actual ? '0 0 0 10px rgba(226,164,7,0.25)' : undefined}}>{i + 1}</div>
            <div style={{flex: 1, height: H - 14, borderRadius: 20, background: actual ? AZUL : 'white', display: 'flex', alignItems: 'center', padding: '0 26px',
              fontFamily: MON, fontWeight: 900, fontSize: 40, color: actual ? 'white' : on ? AZUL : 'rgba(7,63,167,0.45)', whiteSpace: 'nowrap',
              borderBottom: `5px solid ${on ? DORADO : 'transparent'}`, boxShadow: '0 8px 18px rgba(7,40,100,0.15)'}}>{e}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- CTA 1: "Si eres / REALTOR" ----------
const CtaRealtor: React.FC = () => {
  const g = useCurrentFrame();
  const base = f(CTA1[0]);
  const ent = interpolate(g, [0, 7], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{opacity: ent}}>
      <AbsoluteFill style={{background: 'rgba(4,22,64,0.72)'}} />
      <Linea d={f(21.65) - base} top={790} size={50}>Si <b style={{fontWeight: 900, fontStyle: 'italic'}}>eres</b></Linea>
      <TituloBarra d={f(22.07) - base - 5} top={920} size={132}>REALTOR</TituloBarra>
      <Linea d={f(22.53) - base} top={1020} size={50}>y tienes <b style={{fontWeight: 900, fontStyle: 'italic'}}>buyers</b></Linea>
    </AbsoluteFill>
  );
};

// ---------- CTA 2: pastilla [REALTOR] debajo del mentón ("escribe la palabra" y "y el nombre de tu brokerage" van como subtítulos) ----------
const PillRealtor: React.FC = () => {
  const g = useCurrentFrame();
  const pc = pop(g, 0, 10, 190);
  const brillo = interpolate(g - 6, [0, 16], [-30, 130], CL);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: LAY.pillTop, display: 'flex', justifyContent: 'center'}}>
      <div style={{position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 14, padding: '6px 30px 8px 20px', borderRadius: 44,
        background: AZUL, border: `4px solid ${DORADO}`, boxShadow: '0 10px 24px rgba(0,10,40,0.45)', transform: `scale(${pc})`}}>
        <Ico tipo="comentario" s={46} />
        <span style={{fontFamily: MON, fontWeight: 900, fontSize: 50, color: 'white', letterSpacing: '0.02em', lineHeight: 1.1}}>REALTOR</span>
        <div style={{position: 'absolute', top: 0, bottom: 0, left: `${brillo}%`, width: '22%', transform: 'skewX(-20deg)',
          background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.35), rgba(255,255,255,0))'}} />
      </div>
    </div>
  );
};

const Pie: React.FC = () => {
  const g = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: Math.min(LAY.pieTop, 1212), display: 'flex', justifyContent: 'center', opacity: interpolate(g, [0, 6], [0, 1], CL)}}>
      <div style={{fontFamily: MON, fontWeight: 500, fontSize: 28, color: 'white', letterSpacing: '0.04em', background: 'rgba(7,30,80,0.6)', borderRadius: 8, padding: '6px 16px'}}>
        Mortgage Loan Originator NMLS# 1924019
      </div>
    </div>
  );
};

const Q = (a: number, b: number, el: React.ReactNode, k?: string) => <Sequence key={k} from={f(a)} durationInFrames={f(b) - f(a)}>{el}</Sequence>;
const FIN = ISM0511_FRAMES / FPS;

export const ISM0511: React.FC<{guias?: boolean}> = ({guias}) => (
  <AbsoluteFill style={{backgroundColor: 'black'}}>
    <FX>
      <Ella />
      {Q(BR1[0], BR1[1], <Broll src="br_laptop.mp4" dur={BR1[1] - BR1[0]} zoom={[1.0, 1.07]} />)}
    </FX>
    {Q(0, M1[0], <Hook />)}
    {Q(M1[1], M2[0], <Lender />)}
    {Q(9.2, M3[0], <Remota />)}
    {Q(CTA1[0], CTA1[1], <CtaRealtor />)}
    {Q(5.60, M2[0], <Mandas />)}
    {Q(BR1[0], BR1[1], <Trasladarse />)}
    {Q(IDI[0], IDI[1], <Idioma />)}
    {Q(25.66, 26.18, <PillRealtor />)}
    {Q(M1[0], M1[1] + 0.17, <MotionMapa />)}
    {Q(M2[0], M2[1], <MotionLicencia />)}
    {Q(M3[0], M3[1] + 0.17, <MotionRemoto />)}
    {Q(M4[0], M4[1] + 0.17, <MotionEstado />)}
    <Subtitulos />
    {Q(FIN - 1.1, FIN, <Pie />)}
    {LEAKS.map((l, i) => Q(l - 0.13, l + 0.3, <Leak />, 'lk' + i))}
    <Logos oscuros={[[f(M1[0]), f(M1[1])], [f(M2[0]), f(M2[1])], [f(M3[0]), f(M3[1])], [f(IDI[0]), f(IDI[1])], [f(CTA1[0]), f(CTA1[1])]]} />
    {guias && (
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 980, border: '3px solid lime'}} />
        <div style={{position: 'absolute', left: 539, top: 0, width: 2, height: 1920, background: 'red', opacity: 0.6}} />
      </AbsoluteFill>
    )}
  </AbsoluteFill>
);
