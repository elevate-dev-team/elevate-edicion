import React from 'react';
import {
  AbsoluteFill, Audio, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring,
  staticFile, useCurrentFrame, Easing,
} from 'remotion';
import data from './data.json';
import subs from './subs.json';

// ROC 10-12 "Weston para los que salimos a correr" — a cámara corriendo en Weston + B-roll propio del Regional Park, con motion de marca
export const FPS = 30;
export const ROC1012_FRAMES = data.total;

const SALVIA = '#397B69', MENTA = '#94D0C0', PIEDRA = '#D2CFC8', BOSQUE = '#002E20';
const OS = 'Open Sauce One', BS = 'Birthstone';
const SOMBRA = 'drop-shadow(0 2px 3px rgba(0,0,0,0.55)) drop-shadow(0 6px 12px rgba(0,0,0,0.45)) drop-shadow(0 12px 34px rgba(0,0,0,0.4))';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const FONTS: [string, string, string, string][] = [
  [OS, 'OpenSauceOne-Medium.ttf', '500', 'normal'], [OS, 'OpenSauceOne-ExtraBoldItalic.ttf', '800', 'italic'],
  [OS, 'OpenSauceOne-Black.ttf', '900', 'normal'], [OS, 'OpenSauceOne-BlackItalic.ttf', '900', 'italic'],
  [BS, 'Birthstone-Regular.ttf', '400', 'normal'],
];
const fontHandle = delayRender('fuentes');
Promise.all(FONTS.map(([fam, file, weight, style]) =>
  new FontFace(fam, `url(${staticFile('roc1012/fonts/' + file)})`, {weight, style}).load().then((ff) => document.fonts.add(ff))))
  .then(() => continueRender(fontHandle));

// ---------- planos ----------
type Clip = [string, number, number, number, string, number, number];
const CLIPS = data.clips as unknown as Clip[];
const EYES = data.eyes as unknown as Record<string, [number, number]>;
const TOP = data.top as unknown as Record<string, number>;
const LEAKS = [208, 409, 533, 637, 852];
const CORTES = [257, 300, 339, 567, 702, 764, 798, 957];
const transE = (fr: number) => {
  let e = 0;
  for (const c of CORTES) e = Math.max(e, 1 - Math.abs(fr - c + 0.5) / 3.5);
  return Math.max(0, e);
};
const srcOf = (name: string) => `roc1012/${/^\d{4}$/.test(name) ? 'v' + name : name}.mp4`;

const Plano: React.FC<{clip: Clip}> = ({clip}) => {
  const frame = useCurrentFrame();
  const [name, a, b, srcIn, kind, s0, s1] = clip;
  const fr = a + frame;
  const e = transE(fr);
  const src = srcOf(name);
  if (kind === 'card') {
    // fondo del motion: su propio plano desenfocado y teñido de verde
    const [ex, ey] = [300, 890];
    return (
      <AbsoluteFill style={{filter: e > 0.05 ? `blur(${16 * e}px)` : undefined}}>
        <AbsoluteFill style={{transform: `scale(${interpolate(frame, [0, b - a], [s0, s1]) * 1.12 * (1 + 0.25 * e)})`, transformOrigin: `${ex}px ${ey}px`, filter: 'blur(26px) saturate(0.8)'}}>
          <OffthreadVideo src={staticFile(src)} startFrom={Math.round(srcIn * FPS)} muted />
        </AbsoluteFill>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 70% at 50% 45%, rgba(28,110,80,0.74), rgba(0,46,32,0.92) 100%)'}} />
      </AbsoluteFill>
    );
  }
  let transform: string, origin: string;
  if (kind === 'cam') {
    const [ex, ey] = EYES[String(fr)] ?? [290, 886];
    const s = interpolate(frame, [0, b - a - 1], [s0, s1], clamp) * (1 + 0.25 * e);
    transform = `scale(${s})`; origin = `${ex}px ${ey}px`;
  } else {
    const z = interpolate(frame, [0, b - a], kind === 'placa' ? [1.0, 1.04] : [1.03, 1.1]) * (1 + 0.25 * e);
    transform = `scale(${z})`; origin = '540px 960px';
  }
  return (
    <AbsoluteFill style={{transform, transformOrigin: origin, filter: e > 0.05 ? `blur(${16 * e}px)` : undefined}}>
      <OffthreadVideo src={staticFile(src)} startFrom={Math.round(srcIn * FPS)} muted playbackRate={kind === 'placa' ? 0.55 : 1} />
      {kind === 'placa' && <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,46,32,0.5) 100%)'}} />}
    </AbsoluteFill>
  );
};

const LightLeak: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <>
      {LEAKS.map((c) => {
        const k = interpolate(fr, [c - 13, c, c + 14], [0, 1, 0], clamp);
        if (k <= 0) return null;
        const p = (fr - c + 13) / 27;
        return (
          <AbsoluteFill key={c} style={{mixBlendMode: 'screen', opacity: k}}>
            <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 55% at ${10 + 80 * p}% ${30 + 25 * p}%, rgba(255,150,60,0.95), rgba(255,90,60,0.55) 45%, rgba(0,0,0,0) 75%)`}} />
            <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 45% at ${90 - 70 * p}% ${75 - 30 * p}%, rgba(255,120,170,0.8), rgba(0,0,0,0) 70%)`}} />
            <AbsoluteFill style={{backgroundColor: `rgba(255,220,180,${0.35 * k})`}} />
          </AbsoluteFill>
        );
      })}
    </>
  );
};

// ---------- utilidades ----------
const useIO = (dur: number, inF = 7, outF = 4) => {
  const fr = useCurrentFrame();
  const sp = spring({frame: fr, fps: FPS, config: {damping: 13, stiffness: 170}});
  const o = Math.min(outF, Math.max(1, dur - 4));
  const op = interpolate(fr, [0, 3, Math.max(4, dur - o), Math.max(5, dur)], [0, 1, 1, 0], clamp);
  return {fr, sp, op, sc: interpolate(sp, [0, 1], [0.82, 1]), blur: Math.max(0, interpolate(fr, [0, inF], [8, 0], clamp))};
};
const pop = (fr: number, d: number, damping = 12) => spring({frame: Math.max(0, fr - d), fps: FPS, config: {damping, stiffness: 180}}) * (fr >= d ? 1 : 0);
const grad: React.CSSProperties = {
  background: `linear-gradient(180deg, #FFFFFF 25%, ${PIEDRA} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
  paddingTop: '0.3em', marginTop: '-0.3em', paddingBottom: '0.1em', marginBottom: '-0.1em',
};
const fuerte: React.CSSProperties = {color: SALVIA, WebkitTextStroke: '8px white', paintOrder: 'stroke fill'};
const salida = (fr: number, dur: number, n = 5) => interpolate(fr, [0, 3, dur - n, dur], [0, 1, 1, 0], clamp);

const Bloque: React.FC<{y: number; dur: number; anchor?: 'top' | 'mid' | 'bottom'; children: React.ReactNode}> = ({y, dur, anchor = 'mid', children}) => {
  const {op, sc, blur} = useIO(dur);
  const ty = anchor === 'top' ? 0 : anchor === 'bottom' ? -100 : -50;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 180, width: 720, top: y, transform: `translateY(${ty}%) scale(${sc})`,
        transformOrigin: anchor === 'top' ? '50% 0%' : anchor === 'bottom' ? '50% 100%' : '50% 50%', opacity: op,
        filter: `${SOMBRA}${blur > 0.05 ? ` blur(${blur}px)` : ''}`, textAlign: 'center', fontFamily: OS, color: 'white', letterSpacing: '-0.02em'}}>
        {children}
      </div>
    </AbsoluteFill>
  );
};
const Tarde: React.FC<{d: number; children: React.ReactNode}> = ({d, children}) => {
  const fr = useCurrentFrame() - d;
  const sp = spring({frame: Math.max(0, fr), fps: FPS, config: {damping: 13, stiffness: 170}});
  return <div style={{opacity: fr < 0 ? 0 : Math.min(1, sp * 1.4), transform: `translateY(${interpolate(sp, [0, 1], [24, 0])}px)`}}>{children}</div>;
};

const ICON: Record<string, string> = {
  check: 'M12 25l8 8 16-18',
  pin: 'M24 44s13-13.5 13-24a13 13 0 0 0-26 0c0 10.5 13 24 13 24z M24 25a5 5 0 1 0 0-10a5 5 0 0 0 0 10z',
  correr: 'M31 5.5a3.5 3.5 0 1 1-.1 0 M17 17l8-4 6 6 6 2 M25 13l-5 13 8 5-2 12 M20 26l-6 6-8-1',
  caminar: 'M24 5.5a3.5 3.5 0 1 1-.1 0 M24 13l-2 14-5 15 M22 27l6 4 2 11 M23 15l-7 9 M24 15l7 8',
  bici: 'M11 34a7 7 0 1 0 0.01 0 M37 34a7 7 0 1 0 0.01 0 M11 34l7-13h13l6 13 M18 21l6 13h-13 M24 34l7-13 M16 15h6 M29 15h5l-3 6',
  deporte: 'M5 20v8 M11 14v20 M37 14v20 M43 20v8 M11 24h26',
  hoja: 'M9 39C9 19 21 9 40 8c0 19-11 31-31 31z M9 39L27 21',
  corazon: 'M24 40S8 30 8 18a8 8 0 0 1 16-4a8 8 0 0 1 16 4c0 12-16 22-16 22z',
  casa: 'M5 23L24 8l19 15 M10 19v22h28V19 M20 41V29h8v12',
  flecha: 'M24 6v34 M12 28l12 12 12-12',
};
const Icono: React.FC<{k: string; size: number; draw?: number; stroke?: string; w?: number}> = ({k, size, draw = 1, stroke = 'white', w = 3}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={{display: 'block'}}>
    <path d={ICON[k]} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
  </svg>
);

// ---------- títulos ----------
const glow: React.CSSProperties = {textShadow: '0 0 18px rgba(255,255,255,0.75), 0 0 42px rgba(255,255,255,0.45)'};

// ---- hook: "Corro MARATONES" en el cielo, sobre la cabeza
const Maratones: React.FC<{dur: number}> = ({dur}) => (
  <Bloque y={TOP.hook - 30} anchor="bottom" dur={dur}>
    <div style={{fontFamily: BS, fontSize: 92, lineHeight: 0.75}}>corro</div>
    <Tarde d={9}>
      <div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 120, lineHeight: 1.0, whiteSpace: 'nowrap', ...glow}}>MARATONES</div>
    </Tarde>
  </Bloque>
);
// tag de ubicación (convive con los subtítulos): pin salvia que cae + WESTON + FLORIDA
const PinWeston: React.FC<{dur: number}> = ({dur}) => {
  const fr = useCurrentFrame();
  const op = salida(fr, dur, 6);
  const p = pop(fr, 0, 10), t = pop(fr, 5), u = pop(fr, 10);
  return (
    <AbsoluteFill style={{opacity: op}}>
      <div style={{position: 'absolute', left: 180, width: 720, top: TOP.hook - 40, transform: 'translateY(-100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', filter: SOMBRA}}>
        <div style={{transform: `translateY(${interpolate(p, [0, 1], [-60, 0])}px) scale(${interpolate(p, [0, 1], [0.6, 1])})`, opacity: Math.min(1, p * 2)}}>
          <svg width={86} height={86} viewBox="0 0 48 48"><path d={ICON.pin} fill={SALVIA} stroke="white" strokeWidth={2.4} strokeLinejoin="round" /></svg>
        </div>
        <div style={{fontFamily: OS, fontWeight: 900, fontSize: 104, lineHeight: 0.95, color: 'white', letterSpacing: '-0.02em', opacity: Math.min(1, t * 1.4), transform: `scale(${interpolate(t, [0, 1], [0.85, 1])})`}}>WESTON</div>
        <div style={{fontFamily: OS, fontWeight: 900, fontSize: 40, lineHeight: 1.05, color: MENTA, letterSpacing: '0.18em', opacity: Math.min(1, u * 1.4)}}>FLORIDA</div>
      </div>
    </AbsoluteFill>
  );
};
// íconos en fila (correr · caminar · bici), arriba del subtítulo centrado: bloque gráfico + subtítulo
const Fila: React.FC<{dur: number; t0: number; y: number; items: [string, string, number][]; size?: number}> = ({dur, t0, y, items, size = 118}) => {
  const fr = useCurrentFrame();
  const op = salida(fr, dur, 5);
  return (
    <AbsoluteFill style={{opacity: op}}>
      <div style={{position: 'absolute', left: 180, width: 720, top: y, transform: 'translateY(-100%)', display: 'flex', justifyContent: 'center', gap: 26, filter: SOMBRA}}>
        {items.map(([k, label, at], i) => {
          const p = pop(fr, at - t0);
          return (
            <div key={i} style={{width: 210, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, p * 1.5), transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px) scale(${interpolate(p, [0, 1], [0.7, 1])})`}}>
              <div style={{width: size + 26, height: size + 26, borderRadius: '50%', background: 'rgba(57,123,105,0.88)', border: '4px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icono k={k} size={size - 18} draw={Math.min(1, Math.max(0, (fr - (at - t0)) / 10))} w={3.2} />
              </div>
              <div style={{fontFamily: OS, fontWeight: 900, fontSize: 38, color: 'white', marginTop: 12, letterSpacing: '-0.01em'}}>{label}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
// "+100 ACRES de espacios verdes": contador sobre los campos (cubre lo que dice)
const Acres: React.FC<{dur: number; t0: number}> = ({dur, t0}) => {
  const fr = useCurrentFrame();
  const n = Math.round(interpolate(fr, [589 - t0 - 4, 589 - t0 + 18], [0, 100], {...clamp, easing: Easing.out(Easing.cubic)}));
  return (
    <Bloque y={900} dur={dur}>
      <div style={{fontFamily: BS, fontSize: 84, lineHeight: 0.8}}>más de</div>
      <Tarde d={584 - t0}>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <div style={{fontWeight: 900, fontSize: 210, lineHeight: 0.95, letterSpacing: '-0.04em', ...grad}}>{n}</div>
        </div>
      </Tarde>
      <Tarde d={598 - t0}>
        <div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 92, lineHeight: 0.95, ...glow}}>ACRES</div>
      </Tarde>
      <Tarde d={614 - t0}>
        <div style={{fontWeight: 900, fontSize: 46, lineHeight: 1.2, color: MENTA}}>DE ESPACIOS VERDES</div>
      </Tarde>
    </Bloque>
  );
};
// "lo que hace ESPECIAL a WESTON" sobre el pilar con el escudo
const Especial: React.FC<{dur: number; t0: number}> = ({dur, t0}) => (
  <Bloque y={560} dur={dur}>
    <div style={{fontFamily: BS, fontSize: 92, lineHeight: 0.75}}>lo que hace</div>
    <Tarde d={670 - t0}>
      <div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 132, lineHeight: 1.0, whiteSpace: 'nowrap', ...glow}}>ESPECIAL</div>
    </Tarde>
    <Tarde d={683 - t0}>
      <div style={{fontWeight: 900, fontSize: 56, lineHeight: 1.05, color: MENTA, whiteSpace: 'nowrap'}}>A WESTON</div>
    </Tarde>
  </Bloque>
);
// deporte + naturaleza + bienestar → a tu vida COTIDIANA (arriba: abajo corre ella en el último plano)
const Tres: React.FC<{dur: number; t0: number}> = ({dur, t0}) => {
  const fr = useCurrentFrame();
  const op = salida(fr, dur, 5);
  const last = pop(fr, 823 - t0);
  const items: [string, string, number][] = [['deporte', 'DEPORTE', 742], ['hoja', 'NATURALEZA', 769], ['corazon', 'BIENESTAR', 802]];
  return (
    <AbsoluteFill style={{opacity: op}}>
      <div style={{position: 'absolute', left: 120, width: 840, top: 470, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', filter: SOMBRA}}>
        {items.map(([k, label, at], i) => {
          const p = pop(fr, at - t0);
          return (
            <React.Fragment key={i}>
              {i > 0 && <div style={{fontFamily: OS, fontWeight: 900, fontSize: 64, color: MENTA, margin: '34px 4px 0', opacity: Math.min(1, p * 1.5)}}>+</div>}
              <div style={{width: 210, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, p * 1.5), transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px) scale(${interpolate(p, [0, 1], [0.7, 1])})`}}>
                <div style={{width: 128, height: 128, borderRadius: '50%', background: 'rgba(57,123,105,0.88)', border: '4px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Icono k={k} size={88} draw={Math.min(1, Math.max(0, (fr - (at - t0)) / 10))} w={3.2} />
                </div>
                <div style={{fontFamily: OS, fontWeight: 900, fontSize: 34, color: 'white', marginTop: 12}}>{label}</div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 180, width: 720, top: 745, textAlign: 'center', fontFamily: OS, color: 'white', filter: SOMBRA,
        opacity: Math.min(1, last * 1.4), transform: `translateY(${interpolate(last, [0, 1], [24, 0])}px)`}}>
        <span style={{fontFamily: BS, fontSize: 84}}>a tu vida </span>
        <span style={{fontWeight: 900, fontStyle: 'italic', fontSize: 84, ...glow}}>COTIDIANA</span>
      </div>
    </AbsoluteFill>
  );
};
// "el REGIONAL PARK" en el cielo, sobre la cabeza
const Park: React.FC<{dur: number; t0: number}> = ({dur, t0}) => (
  <Bloque y={TOP.park - 30} anchor="bottom" dur={dur}>
    <div style={{fontFamily: BS, fontSize: 88, lineHeight: 0.75}}>el</div>
    <Tarde d={444 - t0}>
      <div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 84, lineHeight: 1.0, whiteSpace: 'nowrap', ...glow}}>REGIONAL PARK</div>
    </Tarde>
  </Bloque>
);
// CTA: "también es elegir CÓMO QUERÉS VIVIR" sobre la cabeza
const Como: React.FC<{dur: number; t0: number}> = ({dur, t0}) => (
  <Bloque y={TOP.cta - 30} anchor="bottom" dur={dur}>
    <div style={{fontFamily: BS, fontSize: 88, lineHeight: 0.75}}>también es elegir</div>
    <Tarde d={931 - t0}>
      <div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 88, lineHeight: 1.02, whiteSpace: 'nowrap', ...glow}}>CÓMO QUERÉS</div>
    </Tarde>
    <Tarde d={947 - t0}>
      <div style={{fontWeight: 900, fontSize: 64, lineHeight: 1.0, color: MENTA, whiteSpace: 'nowrap'}}>VIVIR</div>
    </Tarde>
  </Bloque>
);
// ESCRIBIME al pecho + "me encantaría AYUDARTE"
const Cta: React.FC<{dur: number; t0: number}> = ({dur, t0}) => (
  <Bloque y={CTA_Y} anchor="top" dur={dur}>
    <div style={{display: 'flex', justifyContent: 'center'}}><div style={{fontWeight: 900, fontSize: 104, lineHeight: 0.95, whiteSpace: 'nowrap', ...grad}}>ESCRIBIME</div></div>
    <Tarde d={1041 - t0}>
      <div style={{fontWeight: 500, fontSize: 48, lineHeight: 1.1, marginTop: 8}}>me encantaría <span style={{fontWeight: 900, fontStyle: 'italic', color: MENTA}}>AYUDARTE</span></div>
    </Tarde>
  </Bloque>
);
const CTA_Y = (subs as unknown as {a: number; y: number}[]).filter((s) => s.a >= 1000).reduce((m, s) => Math.max(m, s.y), 0);

const TITULOS: [number, number, (d: number, t0: number) => React.ReactNode][] = [
  [0, 32, (d) => <Maratones dur={d + 2} />],
  [441, 473, (d, t0) => <Park dur={d} t0={t0} />],
  [572, 637, (d, t0) => <Acres dur={d} t0={t0} />],
  [655, 702, (d, t0) => <Especial dur={d} t0={t0} />],
  [740, 852, (d, t0) => <Tres dur={d} t0={t0} />],
  [895, 957, (d, t0) => <Como dur={d} t0={t0} />],
  [1018, 1071, (d, t0) => <Cta dur={d + 30} t0={t0} />],
];
// motion que convive con los subtítulos
const TAGS: [number, number, (d: number, t0: number) => React.ReactNode][] = [
  [41, 150, (d) => <PinWeston dur={d} />],
  [257, 339, (d, t0) => <Fila dur={d} t0={t0} y={905} items={[['correr', 'CORRER', 264], ['caminar', 'CAMINAR', 278], ['bici', 'BICI', 303]]} />],
];

// ---------- subtítulos ----------
type Sub = {a: number; b: number; ws: [string, string][]; y: number; cam: boolean};
const palabra = (w: string, st: string, i: number) => {
  const base: React.CSSProperties = {display: 'inline-block', margin: '0 0.12em', letterSpacing: '-0.02em'};
  if (st === 'm') return <span key={i} style={{...base, fontWeight: 500, color: 'white'}}>{w}</span>;
  if (st === 'b') return <span key={i} style={{...base, fontWeight: 900, fontStyle: 'italic', color: 'white'}}>{w}</span>;
  if (st === 't') return <span key={i} style={{...base, fontWeight: 900, fontStyle: 'italic', color: MENTA}}>{w}</span>;
  return <span key={i} style={{...base, fontWeight: 900, fontSize: '1.2em', ...fuerte, WebkitTextStroke: '6px white'}}>{w}</span>;
};
const Subtitulo: React.FC<{s: Sub}> = ({s}) => {
  const {op, sc} = useIO(s.b - s.a, 5, 2);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 180, width: 720, top: s.y, transform: `translateY(${s.cam ? 0 : -50}%) scale(${sc})`,
        transformOrigin: s.cam ? '50% 0%' : '50% 50%', opacity: op, textAlign: 'center', fontFamily: OS, fontSize: 66, lineHeight: 1.0, filter: SOMBRA}}>
        {s.ws.map(([w, st], i) => palabra(w, st, i))}
      </div>
    </AbsoluteFill>
  );
};
const SUBS = (subs as unknown as Sub[]).map((s) => {
  let b = s.b;
  for (const [ta] of TITULOS) if (ta > s.a && ta < b) b = ta;
  return {...s, b};
}).filter((s) => s.b - s.a >= 4 && !TITULOS.some(([ta, tb]) => s.a >= ta - 2 && s.a < tb));

const Guias: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 1170, border: '3px solid rgba(255,0,0,0.8)'}} />
    <div style={{position: 'absolute', left: 539, top: 0, width: 2, height: 1920, background: 'rgba(0,200,255,0.6)'}} />
  </AbsoluteFill>
);

export const ROC1012: React.FC<{guias?: boolean; audio?: boolean}> = ({guias, audio = true}) => (
  <AbsoluteFill style={{backgroundColor: 'black'}}>
    {CLIPS.map((c, i) => (
      <Sequence key={i} from={c[1]} durationInFrames={c[2] - c[1]}>
        <Plano clip={c} />
      </Sequence>
    ))}
    <LightLeak />
    {SUBS.map((s, i) => (
      <Sequence key={'s' + i} from={s.a} durationInFrames={s.b - s.a}>
        <Subtitulo s={s} />
      </Sequence>
    ))}
    {[...TITULOS, ...TAGS].map(([a, b, el], i) => (
      <Sequence key={'t' + i} from={a} durationInFrames={b - a}>
        {el(b - a, a)}
      </Sequence>
    ))}
    {guias && <Guias />}
    {audio && <Audio src={staticFile('roc1012/mix.wav')} />}
  </AbsoluteFill>
);
