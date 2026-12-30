// ISM 04-11 PAUTA "REALTOR: ¿y con qué LENDER trabajas?" — ACABADO v1.
// Sistema de Isledys (skill isledys-hernandez-brand §4): golpes crema con glow y barra dorada, subtítulos chicos en pastilla navy
// DEBAJO del mentón (selfie con la cara alta, blusa blanca con franja negra), azul Pioneer / celeste / dorado / crema, Bodoni URW + Montserrat.
// Motion: M1 burbuja "¿Con qué lender trabajas?" → tarjeta TU LENDER de confianza (azul), M2 búsqueda con el primer resultado tachado
// (su plano desenfocado), M3 mapa de Florida + remoto + español/inglés (celeste), flujo TÚ → CLIENTE → YO debajo del subtítulo.
// Audio: se mezcla aparte (mezcla.py) y se muxea.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import data from './data.json';
import SUBS from './subs.json';
import {Logos} from '../ism/Logos';
import {TituloBarra} from '../ism/TituloBarra';

export const FPS = 30;
export const ISM0411_FRAMES = 809;
const f = (s: number) => Math.round(s * FPS);
const AZUL = '#073FA7', CELESTE = '#CDE5F4', DORADO = '#E2A407', CREMA = '#F3E3A9', HUESO = '#F5F5F0';
const MON = 'Montserrat', BOD = 'Bodoni URW';
const GLOW = '0 0 6px rgba(226,164,7,0.95), 0 0 18px rgba(226,164,7,0.75), 0 0 34px rgba(226,164,7,0.4)';
const SOMBRA = '0 2px 10px rgba(0,10,40,0.65), 0 0 2px rgba(0,10,40,0.6)';
const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const FONTS: [string, string, string, string][] = [
  [MON, 'Montserrat-Medium.ttf', '500', 'normal'], [MON, 'Montserrat-SemiBold.ttf', '600', 'normal'],
  [MON, 'Montserrat-Bold.ttf', '700', 'normal'], [MON, 'Montserrat-ExtraBold.ttf', '800', 'normal'], [MON, 'Montserrat-Black.ttf', '900', 'normal'],
  [MON, 'Montserrat-BlackItalic.ttf', '900', 'italic'], [MON, 'Montserrat-BoldItalic.ttf', '700', 'italic'],
  [BOD, 'BodoniURW-BolObl.otf', '700', 'italic'], [BOD, 'BodoniURW-Bol.otf', '700', 'normal'], [BOD, 'BodoniURW-Med.otf', '500', 'normal'],
  [BOD, 'BodoniURW-RegObl.otf', '400', 'italic'],
];
const fontHandle = delayRender('fuentes');
Promise.all(FONTS.map(([fam, file, weight, style]) =>
  new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {weight, style}).load().then((ff) => document.fonts.add(ff))))
  .then(() => continueRender(fontHandle));

// ---------- tiempos (s de salida) ----------
const BR = [3.76, 6.45];
const M1 = [6.45, 10.5], M2 = [10.5, 12.18], M3 = [15.55, 19.15];
const CORTES = [2.0, 3.76, 12.18, 19.15, 21.61]; // zoom-blur
const LEAKS = [6.45, 12.18];
const ZT = 1205; // tope de la zona de texto (debajo del mentón)

type Seg = {a: number; b: number; o: number};
const SEGS = data.segs as Seg[];
const OJOS = data.ojos as number[][]; // [t base, ojoX, ojoY, mentón]
const PLANOS = data.planos as number[][];
const ojo = (t: number): [number, number] => {
  const i = Math.max(0, Math.min(OJOS.length - 1, Math.round(t * 10)));
  return [OJOS[i][1], OJOS[i][2]];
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

const Ella: React.FC = () => {
  const s = useCurrentFrame() / FPS;
  const {k, ex, ey} = encuadre(s);
  const desenf = s >= M2[0] && s < M2[1];
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: 'black'}}>
      {SEGS.map((x, i) => (
        <Sequence key={i} from={f(x.o)} durationInFrames={f(x.o + x.b - x.a) - f(x.o)}>
          <AbsoluteFill style={{transform: `scale(${desenf ? k * 1.08 : k})`, transformOrigin: `${ex}px ${ey}px`,
            filter: desenf ? 'blur(16px) brightness(0.8)' : undefined}}>
            <OffthreadVideo src={staticFile('ism0411/base1080.mp4')} startFrom={f(x.a)} muted />
          </AbsoluteFill>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const Broll: React.FC<{src: string; dur: number; zoom?: [number, number]}> = ({src, dur, zoom = [1.0, 1.08]}) => {
  const g = useCurrentFrame();
  return (
    <AbsoluteFill style={{transform: `scale(${interpolate(g, [0, f(dur)], zoom)})`}}>
      <OffthreadVideo src={staticFile('ism0411/' + src)} muted />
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
type Sub = {s: number; e: number; w: string[]; k: string[]; m: string; y: number | null};
const Subtitulos: React.FC = () => {
  const g = useCurrentFrame();
  const t = g / FPS;
  const b = (SUBS as Sub[]).find((x) => t >= x.s && t < x.e);
  if (!b) return null;
  const d = g - f(b.s);
  const op = interpolate(d, [0, 4], [0, 1], CL), dy = interpolate(d, [0, 4], [14, 0], {...CL, easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: b.y != null ? b.y : 920, display: 'flex', justifyContent: 'center',
      opacity: op, transform: `translateY(${dy}px)`}}>
      <div style={{fontFamily: MON, fontSize: 52, fontWeight: 500, color: 'white', lineHeight: 1.15, padding: '6px 20px 9px',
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
      fontFamily: MON, fontWeight: 600, fontSize: size, color, textShadow: sombra ? SOMBRA : undefined, lineHeight: 1}}>
      {children}
    </div>
  );
};
// palabra que aparece cuando la dice (dentro de una Linea)
const Ap: React.FC<{d: number; children: React.ReactNode}> = ({d, children}) => {
  const g = useCurrentFrame();
  return <span style={{opacity: interpolate(g - d, [0, 4], [0, 1], CL)}}>{children}</span>;
};
const pop = (g: number, d: number, damping = 12, stiffness = 160) => (g >= d ? spring({frame: g - d, fps: FPS, config: {damping, stiffness}}) : 0);
const Bod: React.FC<{size: number; children: React.ReactNode; color?: string; glow?: boolean}> = ({size, children, color = CREMA, glow = true}) => (
  <span style={{fontFamily: BOD, fontStyle: 'italic', fontWeight: 700, fontSize: size, color, textShadow: glow ? GLOW : undefined, display: 'inline-block',
    transform: 'scaleX(0.88)', letterSpacing: '-0.02em'}}>{children}</span>
);
const Fuerte: React.FC<{size: number; children: React.ReactNode}> = ({size, children}) => (
  <span style={{fontFamily: MON, fontWeight: 900, fontSize: size, color: AZUL, WebkitTextStroke: `${Math.round(size / 12)}px white`, paintOrder: 'stroke fill',
    filter: 'drop-shadow(0 4px 10px rgba(0,10,40,0.45))', lineHeight: 1}}>{children}</span>
);
// velo navy detrás de los textos que van sobre la blusa blanca
const Velo: React.FC<{top: number; h: number; o?: number}> = ({top, h, o = 0.55}) => {
  const g = useCurrentFrame();
  return <div style={{position: 'absolute', left: 0, right: 0, top, height: h, opacity: interpolate(g, [0, 6], [0, 1], CL),
    background: `radial-gradient(ellipse 66% 50% at 50% 50%, rgba(4,22,64,${o}), rgba(4,22,64,0) 100%)`}} />;
};
const FondoAzul: React.FC = () => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 48%, #0E55D0 0%, #073FA7 45%, #04245F 100%)'}} />
    <AbsoluteFill style={{opacity: 0.07, background: 'repeating-linear-gradient(135deg, white 0 2px, transparent 2px 26px)'}} />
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
      {tipo === 'lupa' && <><circle cx="21" cy="21" r="12" {...k} /><path d="M30 30 L41 41" {...k} /></>}
      {tipo === 'laptop' && <><rect x="9" y="11" width="30" height="20" rx="2.5" {...k} /><path d="M4 37 h40 l-3 -6 h-34 z" {...k} /></>}
      {tipo === 'campana' && <><path d="M12 33 v-11 a12 12 0 0 1 24 0 v11 l3 4 h-30 z" {...k} /><path d="M20 41 a4 4 0 0 0 8 0" {...k} /></>}
      {tipo === 'maletin' && <><rect x="6" y="15" width="36" height="25" rx="3" {...k} /><path d="M17 15 v-5 h14 v5 M6 26 h36" {...k} /></>}
    </svg>
  );
};
const Check: React.FC<{t: number; s?: number}> = ({t, s = 58}) => {
  const k = spring({frame: t, fps: FPS, config: {damping: 11, stiffness: 160}});
  return (
    <div style={{width: s, height: s, borderRadius: s / 2, background: DORADO, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${k})`, flexShrink: 0,
      boxShadow: '0 4px 10px rgba(0,0,0,0.3)'}}>
      <svg width={s * 0.58} height={s * 0.58} viewBox="0 0 34 34"><path d="M7 18 l7 7 l13 -15" stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
  );
};

// ---------- hook: "Si sacaste tu licencia de / REAL ESTATE" ----------
const Hook: React.FC = () => (
  <>
    <Velo top={ZT - 60} h={330} />
    <Linea d={f(0.08)} top={ZT} size={46}>Si sacaste tu <b style={{fontWeight: 900, fontStyle: 'italic'}}>licencia</b> de</Linea>
    <TituloBarra d={f(1.35) - 5} top={ZT + 118} size={116}>REAL ESTATE</TituloBarra>
  </>
);

// ---------- "o te cambiaste de / BROKERAGE" ----------
const Brokerage: React.FC = () => {
  const g = useCurrentFrame();
  const base = f(2.0);
  const p = pop(g, f(3.27) - base - 1, 10, 190);
  return (
    <>
      {g >= f(2.65) - base && <Velo top={ZT - 40} h={300} />}
      <Linea d={f(2.65) - base} top={ZT + 10} size={46}>o te <b style={{fontWeight: 900, fontStyle: 'italic'}}>cambiaste</b> de</Linea>
      {g >= f(3.27) - base - 1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: ZT + 78, textAlign: 'center', transform: `scale(${0.8 + 0.2 * p})`, opacity: Math.min(1, p * 1.5)}}>
          <Fuerte size={104}>BROKERAGE</Fuerte>
        </div>
      )}
    </>
  );
};

// ---------- M1 (azul): "¿Con qué lender trabajas?" → "En ese momento necesitas un nombre que confíes" ----------
const MotionPregunta: React.FC = () => {
  const g = useCurrentFrame();
  const base = f(M1[0]);
  const rel = (s: number) => f(s) - base;
  const ent = interpolate(g, [0, 7], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  const sal = interpolate(g, [f(M1[1]) - base - 5, f(M1[1]) - base], [0, 1], CL);
  const burb = pop(g, rel(6.47), 13, 170);
  const card = pop(g, rel(9.17), 13, 140);
  const ts = rel(9.85) - 2;
  const sl = g >= ts ? interpolate(g - ts, [0, 6], [2.3, 1], {...CL, easing: Easing.in(Easing.cubic)}) : 0;
  const shake = g >= ts + 6 && g < ts + 14 ? Math.sin((g - ts - 6) * 2.6) * (14 - (g - ts)) * 1.2 : 0;
  const W = (w: string, t: number, st?: React.CSSProperties) => (
    <span style={{opacity: interpolate(g - rel(t) + 1, [0, 3], [0, 1], CL), ...st}}>{w}</span>
  );
  return (
    <AbsoluteFill style={{transform: `scale(${(1.12 - 0.12 * ent) * (1 + 0.15 * sal)})`, filter: `blur(${(1 - ent) * 10 + sal * 12}px)`, opacity: 1 - sal}}>
      <FondoAzul />
      {/* burbuja del cliente */}
      <div style={{position: 'absolute', left: 215, top: 400, display: 'flex', alignItems: 'flex-end', gap: 18, transform: `scale(${burb})`, transformOrigin: '60px 220px'}}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
          <div style={{width: 112, height: 112, borderRadius: 56, background: '#8298AC', border: `4px solid ${DORADO}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Ico tipo="persona" s={70} />
          </div>
          <div style={{fontFamily: MON, fontWeight: 700, fontSize: 22, letterSpacing: '0.18em', color: CELESTE}}>CLIENTE</div>
        </div>
        <div style={{background: 'white', borderRadius: '34px 34px 34px 8px', padding: '26px 36px 30px', boxShadow: '0 16px 36px rgba(0,0,0,0.35)', width: 520, boxSizing: 'border-box',
          borderBottom: `7px solid ${DORADO}`, marginBottom: 40}}>
          <div style={{fontFamily: MON, fontWeight: 700, fontSize: 54, color: AZUL, lineHeight: 1.1}}>
            {W('¿Con ', 6.50)}{W('qué', 6.66)}
          </div>
          <div style={{lineHeight: 1.05, marginTop: 4}}>
            {W('lender', 6.78, {fontFamily: BOD, fontStyle: 'italic', fontWeight: 700, fontSize: 86, color: AZUL, display: 'inline-block', transform: 'scaleX(0.9)', transformOrigin: 'left'})}
          </div>
          <div style={{fontFamily: MON, fontWeight: 900, fontSize: 54, color: AZUL, lineHeight: 1.1}}>{W('trabajas?', 7.08)}</div>
        </div>
      </div>
      {/* "En ese momento necesitas un nombre" */}
      <Linea d={rel(7.82)} top={850} size={46} color={HUESO}>En ese <b style={{fontWeight: 900, fontStyle: 'italic'}}>momento</b></Linea>
      <Linea d={rel(8.59)} top={918} size={46} color={HUESO}>necesitas <Ap d={rel(9.17)}>un </Ap><Ap d={rel(9.33)}><b style={{fontWeight: 900, fontStyle: 'italic'}}>nombre</b></Ap></Linea>
      {/* tarjeta de contacto TU LENDER */}
      <div style={{position: 'absolute', left: 540 - 320, top: 1010, width: 640, height: 190, borderRadius: 26, background: 'white',
        borderBottom: `7px solid ${DORADO}`, boxShadow: '0 16px 36px rgba(0,0,0,0.35)', transform: `scale(${card})`}}>
        <div style={{position: 'absolute', left: 30, top: 30, width: 124, height: 124, borderRadius: 62, background: AZUL, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Ico tipo="persona" s={74} />
        </div>
        <div style={{position: 'absolute', left: 184, top: 42, fontFamily: MON, fontWeight: 800, fontSize: 30, letterSpacing: '0.16em', color: AZUL}}>TU LENDER</div>
        <div style={{position: 'absolute', left: 184, top: 94, width: 300, height: 20, borderRadius: 10, background: '#dbe5f0'}} />
        <div style={{position: 'absolute', left: 184, top: 128, width: 210, height: 20, borderRadius: 10, background: '#e6edf5'}} />
      </div>
      {g >= ts && (
        <div style={{position: 'absolute', left: 540 + 250, top: 976, transform: `translate(${shake}px, 0) scale(${sl})`}}>
          <Check t={99} s={96} />
        </div>
      )}
      <Linea d={rel(9.73)} top={1262} size={50} color={HUESO}>que <Ap d={rel(9.85)}><Bod size={98}>confíes</Bod></Ap></Linea>
    </AbsoluteFill>
  );
};

// ---------- M2 (su plano desenfocado): "no el primero que aparezca en Google" ----------
const RES = [{t: 10.79, w: [380, 250]}, {t: 10.88, w: [330, 280]}, {t: 10.97, w: [400, 220]}];
const MotionBusqueda: React.FC = () => {
  const g = useCurrentFrame();
  const base = f(M2[0]);
  const rel = (s: number) => f(s) - base;
  const ent = interpolate(g, [0, 7], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  const barra = pop(g, rel(10.52), 14, 170);
  const TXT = 'lender en Florida';
  const n = Math.round(interpolate(g, [rel(10.56), rel(10.95)], [0, TXT.length], CL));
  const tach = interpolate(g, [rel(11.25), rel(11.25) + 7], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{opacity: ent}}>
      <AbsoluteFill style={{background: 'rgba(4,22,64,0.72)'}} />
      <Linea d={rel(10.59)} top={470} size={50} color={HUESO}>no el <Ap d={rel(10.79)}><Bod size={100}>primero</Bod></Ap></Linea>
      {/* barra de búsqueda genérica */}
      <div style={{position: 'absolute', left: 540 - 350, top: 620, width: 700, height: 100, borderRadius: 50, background: 'white', display: 'flex', alignItems: 'center', gap: 18,
        padding: '0 30px', boxSizing: 'border-box', transform: `scale(${barra})`, boxShadow: '0 12px 30px rgba(0,0,0,0.35)'}}>
        <Ico tipo="lupa" s={50} c={AZUL} />
        <div style={{fontFamily: MON, fontWeight: 600, fontSize: 40, color: '#33415c', whiteSpace: 'nowrap'}}>
          {TXT.slice(0, n)}<span style={{opacity: Math.floor(g / 8) % 2 ? 0 : 1, color: AZUL}}>|</span>
        </div>
      </div>
      {/* resultados */}
      {RES.map((r, i) => {
        const p = pop(g, rel(r.t), 14, 170);
        const dim = i === 0 ? 1 - 0.45 * tach : 1;
        return (
          <div key={i} style={{position: 'absolute', left: 540 - 350, top: 760 + i * 124, width: 700, height: 106, borderRadius: 20, background: 'rgba(255,255,255,0.94)',
            transform: `translateY(${(1 - p) * 40}px)`, opacity: Math.min(1, p * 1.5) * dim, boxShadow: '0 8px 18px rgba(0,0,0,0.25)'}}>
            <div style={{position: 'absolute', left: 24, top: 23, width: 60, height: 60, borderRadius: 30, background: i === 0 ? DORADO : CELESTE, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontFamily: MON, fontWeight: 900, fontSize: 30, color: i === 0 ? 'white' : AZUL}}>{i + 1}</div>
            <div style={{position: 'absolute', left: 108, top: 28, width: r.w[0], height: 20, borderRadius: 10, background: '#6f8fc9'}} />
            <div style={{position: 'absolute', left: 108, top: 62, width: r.w[1], height: 16, borderRadius: 8, background: '#cfd8e6'}} />
          </div>
        );
      })}
      {/* tachado dorado sobre el primero */}
      <div style={{position: 'absolute', left: 540 - 380, top: 760 + 50, height: 8, width: 760 * tach, background: DORADO, borderRadius: 4,
        transform: 'rotate(-4deg)', transformOrigin: 'left center', boxShadow: '0 2px 8px rgba(0,0,0,0.35)'}} />
      <Linea d={rel(11.19)} top={1160} size={48} color={HUESO}>que aparezca en <Ap d={rel(11.59)}><b style={{fontWeight: 900, fontStyle: 'italic'}}>Google</b></Ap></Linea>
    </AbsoluteFill>
  );
};

// ---------- "Yo fui / REALTOR" ----------
const YoFui: React.FC = () => {
  const base = f(12.18);
  return (
    <>
      <Velo top={ZT - 60} h={330} />
      <Linea d={f(12.30) - base} top={ZT} size={48}>Yo <b style={{fontWeight: 900, fontStyle: 'italic'}}>fui</b></Linea>
      <TituloBarra d={f(12.62) - base - 5} top={ZT + 118} size={124}>REALTOR</TituloBarra>
    </>
  );
};

// ---------- "SIN MIEDO" con slam ----------
const SinMiedo: React.FC = () => {
  const g = useCurrentFrame();
  const sl = interpolate(g, [0, 5], [1.9, 1], {...CL, easing: Easing.in(Easing.cubic)});
  const shake = g >= 5 && g < 13 ? Math.sin((g - 5) * 2.6) * (13 - g) * 1.4 : 0;
  return (
    <>
      <Velo top={ZT - 40} h={260} o={0.35} />
      <div style={{position: 'absolute', left: 0, right: 0, top: ZT + 20, textAlign: 'center', transform: `translateX(${shake}px) scale(${sl})`, opacity: interpolate(g, [0, 2], [0, 1], CL)}}>
        <Fuerte size={112}>SIN MIEDO</Fuerte>
      </div>
    </>
  );
};

// ---------- M3 (celeste): "Trabajo de toda la Florida, de manera remota, en español o en inglés" ----------
const FL: [number, number][] = [[-87.6, 30.99], [-85.0, 31.0], [-84.86, 30.7], [-82.2, 30.57], [-81.45, 30.7], [-81.3, 29.9], [-80.9, 29.0], [-80.6, 28.4], [-80.4, 27.5],
  [-80.05, 26.8], [-80.1, 25.8], [-80.4, 25.2], [-81.1, 25.15], [-81.8, 26.1], [-82.1, 26.7], [-82.6, 27.4], [-82.8, 27.9], [-82.65, 28.6], [-82.8, 29.1], [-83.4, 29.7],
  [-84.0, 30.1], [-84.4, 29.9], [-85.0, 29.65], [-85.4, 29.7], [-86.3, 30.4], [-87.2, 30.35], [-87.5, 30.3]];
const MK = 80, MW = 7.8 * MK, MH = 6.1 * MK * 1.15;
const px = ([lon, lat]: [number, number]) => [(lon + 87.8) * MK, (31.2 - lat) * MK * 1.15];
const FL_D = 'M' + FL.map((p) => px(p).map((v) => v.toFixed(1)).join(' ')).join(' L') + ' Z';
const PINES: {ll: [number, number]; t: number; big?: boolean}[] = [
  {ll: [-82.35, 27.95], t: 16.56, big: true}, {ll: [-81.38, 28.54], t: 16.66}, {ll: [-80.25, 25.85], t: 16.76}, {ll: [-84.28, 30.44], t: 16.86}, {ll: [-81.66, 30.33], t: 16.96},
];
const Pin: React.FC<{p: number; big?: boolean}> = ({p, big}) => {
  const s = big ? 62 : 46;
  return (
    <svg width={s} height={s * 1.3} viewBox="0 0 40 52" style={{transform: `scale(${p})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 4px 6px rgba(4,30,80,0.4))'}}>
      <path d="M20 2 a17 17 0 0 1 17 17 c0 12 -17 31 -17 31 c0 0 -17 -19 -17 -31 a17 17 0 0 1 17 -17 z" fill={DORADO} stroke="white" strokeWidth={3} />
      <circle cx="20" cy="19" r="6.5" fill="white" />
    </svg>
  );
};
const Pastilla: React.FC<{p: number; children: React.ReactNode; bg?: string}> = ({p, children, bg = AZUL}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '12px 30px 14px', borderRadius: 44, background: bg, border: `4px solid ${DORADO}`,
    boxShadow: '0 10px 22px rgba(7,40,100,0.3)', transform: `scale(${p})`, opacity: Math.min(1, p * 1.5)}}>{children}</div>
);
const MotionFlorida: React.FC = () => {
  const g = useCurrentFrame();
  const base = f(M3[0]);
  const rel = (s: number) => f(s) - base;
  const cort = interpolate(g, [0, 7], [1920, 0], {...CL, easing: Easing.out(Easing.cubic)});
  const sal = interpolate(g, [f(M3[1]) - base - 5, f(M3[1]) - base], [0, 1], CL);
  const dib = interpolate(g, [rel(15.68), rel(16.45)], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const rel1 = interpolate(g, [rel(16.3), rel(16.7)], [0, 1], CL);
  const rem = pop(g, rel(17.18) - 1, 13, 170);
  const es = pop(g, rel(18.18) - 1, 11, 190), en = pop(g, rel(18.76) - 1, 11, 190);
  const MX = 540 - MW / 2, MY = 500;
  return (
    <AbsoluteFill style={{transform: `translateY(${cort}px) scale(${1 + 0.15 * sal})`, filter: sal > 0 ? `blur(${sal * 12}px)` : undefined, opacity: 1 - sal}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #E6F2FB 0%, #CDE5F4 55%, #A8CAE3 100%)'}} />
      <AbsoluteFill style={{opacity: 0.07, background: `repeating-linear-gradient(135deg, ${AZUL} 0 2px, transparent 2px 28px)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, height: 6, background: DORADO}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1470, height: 6, background: DORADO}} />
      <Linea d={rel(15.65)} top={340} size={48} color={AZUL} sombra={false}>Trabajo <Ap d={rel(16.07)}>de </Ap><Ap d={rel(16.19)}><b style={{fontWeight: 900}}>toda</b></Ap></Linea>
      <Linea d={rel(16.44)} top={404} size={60} color={AZUL} sombra={false}>
        <span style={{fontFamily: BOD, fontStyle: 'italic', fontWeight: 400, fontSize: 64}}>la </span>
        <span style={{fontFamily: BOD, fontStyle: 'italic', fontWeight: 700, fontSize: 96, display: 'inline-block', transform: 'scaleX(0.9)'}}>Florida</span>
      </Linea>
      {/* mapa */}
      <svg style={{position: 'absolute', left: MX, top: MY}} width={MW} height={MH} viewBox={`0 0 ${MW} ${MH}`}>
        <defs>
          <linearGradient id="flg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E55D0" /><stop offset="1" stopColor="#073FA7" /></linearGradient>
        </defs>
        <path d={FL_D} fill="url(#flg)" fillOpacity={rel1} stroke={AZUL} strokeWidth={5} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - dib} />
      </svg>
      {PINES.map((pn, i) => {
        const [x, y] = px(pn.ll);
        const p = pop(g, rel(pn.t), 10, 200);
        const s = pn.big ? 62 : 46;
        return <div key={i} style={{position: 'absolute', left: MX + x - s / 2, top: MY + y - s * 1.3 + 4}}><Pin p={p} big={pn.big} /></div>;
      })}
      {/* remoto */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1150, display: 'flex', justifyContent: 'center'}}>
        <Pastilla p={rem}><Ico tipo="laptop" s={52} /><span style={{fontFamily: MON, fontWeight: 600, fontSize: 40, color: 'white', whiteSpace: 'nowrap'}}>
          de manera <b style={{fontWeight: 900}}>remota</b></span></Pastilla>
      </div>
      {/* español o inglés */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1290, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
        <Pastilla p={es}><span style={{fontFamily: MON, fontWeight: 900, fontSize: 42, color: 'white'}}>ESPAÑOL</span></Pastilla>
        <span style={{fontFamily: BOD, fontStyle: 'italic', fontWeight: 700, fontSize: 64, color: AZUL, opacity: interpolate(g - rel(18.6), [0, 4], [0, 1], CL)}}>o</span>
        <Pastilla p={en} bg="white"><span style={{fontFamily: MON, fontWeight: 900, fontSize: 42, color: AZUL}}>INGLÉS</span></Pastilla>
      </div>
    </AbsoluteFill>
  );
};

// ---------- flujo debajo del subtítulo: TÚ → CLIENTE → YO (+ campana en "al tanto") ----------
const NODOS = [{t: 19.22, ico: 'persona', l: 'TÚ'}, {t: 19.96, ico: 'casa', l: 'CLIENTE'}, {t: 20.56, ico: 'maletin', l: 'YO'}];
const Flujo: React.FC = () => {
  const g = useCurrentFrame();
  const base = f(19.15);
  const rel = (s: number) => f(s) - base;
  const X = [290, 540, 790], TOP = 1318, D = 112;
  const camp = pop(g, rel(21.17) - 1, 8, 200);
  const ring = g >= rel(21.17) ? Math.sin((g - rel(21.17)) * 1.4) * Math.max(0, 12 - (g - rel(21.17))) * 2.2 : 0;
  return (
    <AbsoluteFill>
      <Velo top={TOP - 40} h={260} o={0.4} />
      {[0, 1].map((i) => {
        const a = interpolate(g, [rel(NODOS[i + 1].t) - 6, rel(NODOS[i + 1].t)], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
        const x0 = X[i] + D / 2 + 12, x1 = X[i + 1] - D / 2 - 12;
        return (
          <div key={i} style={{position: 'absolute', left: x0, top: TOP + D / 2 - 3, width: (x1 - x0) * a, height: 6, background: DORADO, borderRadius: 3}}>
            {a > 0.95 && <div style={{position: 'absolute', right: -4, top: -9, width: 0, height: 0, borderTop: '12px solid transparent', borderBottom: '12px solid transparent',
              borderLeft: `16px solid ${DORADO}`}} />}
          </div>
        );
      })}
      {NODOS.map((n, i) => {
        const p = pop(g, rel(n.t) - 1, 11, 180);
        return (
          <div key={i} style={{position: 'absolute', left: X[i] - 90, width: 180, top: TOP, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
            transform: `scale(${p})`, opacity: Math.min(1, p * 1.5)}}>
            <div style={{width: D, height: D, borderRadius: D / 2, background: AZUL, border: `4px solid ${DORADO}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 18px rgba(0,10,40,0.4)'}}><Ico tipo={n.ico} s={60} /></div>
            <div style={{fontFamily: MON, fontWeight: 900, fontSize: 28, color: 'white', letterSpacing: '0.08em', background: 'rgba(7,24,70,0.75)', borderRadius: 10, padding: '4px 14px'}}>{n.l}</div>
          </div>
        );
      })}
      {g >= rel(21.17) - 1 && (
        <div style={{position: 'absolute', left: X[2] + 30, top: TOP - 30, transform: `scale(${camp}) rotate(${ring}deg)`, transformOrigin: '50% 10%'}}>
          <div style={{width: 62, height: 62, borderRadius: 31, background: DORADO, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.35)'}}>
            <Ico tipo="campana" s={40} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- CTA 1: "y no tienes tu lender / DE CONFIANZA" ----------
const Confianza: React.FC = () => {
  const base = f(22.50);
  return (
    <>
      <Velo top={ZT - 60} h={330} />
      <Linea d={0} top={ZT} size={46}>y no tienes tu <b style={{fontWeight: 900, fontStyle: 'italic'}}>lender</b></Linea>
      <TituloBarra d={f(23.40) - base - 5} top={ZT + 116} size={106}>DE CONFIANZA</TituloBarra>
    </>
  );
};

// ---------- CTA 2: "escribe / la palabra [REALTOR] / y el nombre de tu brokerage" ----------
const Escribe: React.FC = () => {
  const g = useCurrentFrame();
  const base = f(24.10);
  const r = (t: number) => f(t) - base;
  const p = pop(g, r(24.14) - 1, 10, 180);
  const pc = pop(g, r(25.13) - 1, 10, 190);
  const brillo = interpolate(g - (r(25.13) + 6), [0, 16], [-30, 130], CL);
  return (
    <AbsoluteFill>
      <Velo top={ZT - 70} h={420} />
      <div style={{position: 'absolute', left: 0, right: 0, top: ZT - 14, textAlign: 'center', transform: `scale(${p})`}}>
        <span style={{fontFamily: MON, fontWeight: 900, fontSize: 96, lineHeight: 1.25, background: `linear-gradient(180deg, #FFFFFF 0%, ${HUESO} 60%, #DCD8C8 100%)`,
          WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 4px 10px rgba(0,10,40,0.6))'}}>ESCRIBE</span>
      </div>
      {g >= r(24.57) && (
        <div style={{position: 'absolute', left: 0, right: 0, top: ZT + 112, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18}}>
          <span style={{fontFamily: MON, fontWeight: 600, fontSize: 44, color: 'white', textShadow: SOMBRA, opacity: interpolate(g - r(24.57), [0, 4], [0, 1], CL)}}>la palabra</span>
          {g >= r(25.13) - 1 && (
            <div style={{position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 14, padding: '8px 30px 10px 22px', borderRadius: 44,
              background: AZUL, border: `4px solid ${DORADO}`, boxShadow: '0 10px 24px rgba(0,10,40,0.45)', transform: `scale(${pc})`}}>
              <svg width={50} height={50} viewBox="0 0 48 48"><path d="M8 9 h32 a4 4 0 0 1 4 4 v18 a4 4 0 0 1 -4 4 h-18 l-9 8 v-8 h-5 a4 4 0 0 1 -4 -4 v-18 a4 4 0 0 1 4 -4 z" {...st} /></svg>
              <span style={{fontFamily: MON, fontWeight: 900, fontSize: 52, color: 'white', lineHeight: 1.1}}>REALTOR</span>
              <div style={{position: 'absolute', top: 0, bottom: 0, left: `${brillo}%`, width: '22%', transform: 'skewX(-20deg)',
                background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.35), rgba(255,255,255,0))'}} />
            </div>
          )}
        </div>
      )}
      <Linea d={r(25.69)} top={ZT + 214} size={42}>y el nombre de tu <Ap d={r(26.29)}><Bod size={70}>brokerage</Bod></Ap></Linea>
    </AbsoluteFill>
  );
};

const Pie: React.FC = () => {
  const g = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1512, display: 'flex', justifyContent: 'center', opacity: interpolate(g, [0, 6], [0, 1], CL)}}>
        <div style={{fontFamily: MON, fontWeight: 500, fontSize: 28, color: 'white', letterSpacing: '0.04em', background: 'rgba(7,30,80,0.6)', borderRadius: 8, padding: '6px 16px'}}>
          Mortgage Loan Originator NMLS# 1924019
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Q = (a: number, b: number, el: React.ReactNode, k?: string) => <Sequence key={k} from={f(a)} durationInFrames={f(b) - f(a)}>{el}</Sequence>;
const FIN = ISM0411_FRAMES / FPS;

export const ISM0411: React.FC<{guias?: boolean}> = ({guias}) => (
  <AbsoluteFill style={{backgroundColor: 'black'}}>
    <FX>
      <Ella />
      {Q(BR[0], BR[1], <Broll src="br_showing.mp4" dur={BR[1] - BR[0]} zoom={[1.0, 1.07]} />)}
    </FX>
    {Q(0, 2.0, <Hook />)}
    {Q(2.0, BR[0], <Brokerage />)}
    {Q(M2[0], M2[1], <MotionBusqueda />)}
    {Q(12.18, 13.13, <YoFui />)}
    {Q(14.97, M3[0], <SinMiedo />)}
    {Q(19.15, 21.61, <Flujo />)}
    {Q(22.50, 24.10, <Confianza />)}
    {Q(24.10, FIN, <Escribe />)}
    {Q(M1[0], M1[1] + 0.17, <MotionPregunta />)}
    {Q(M3[0], M3[1] + 0.17, <MotionFlorida />)}
    <Subtitulos />
    {Q(FIN - 1.2, FIN, <Pie />)}
    {LEAKS.map((l, i) => Q(l - 0.13, l + 0.3, <Leak />, 'lk' + i))}
    <Logos oscuros={[[f(M1[0]), f(M1[1])], [f(M2[0]), f(M2[1])]]} />
    {guias && (
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 980, border: '3px solid lime'}} />
        <div style={{position: 'absolute', left: 180, top: 0, width: 720, height: 1920, border: '2px solid orange'}} />
        <div style={{position: 'absolute', left: 539, top: 0, width: 2, height: 1920, background: 'red', opacity: 0.6}} />
      </AbsoluteFill>
    )}
  </AbsoluteFill>
);
