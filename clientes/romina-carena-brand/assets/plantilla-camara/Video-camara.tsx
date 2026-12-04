import React from 'react';
import {
  AbsoluteFill, Audio, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring,
  staticFile, useCurrentFrame, Easing,
} from 'remotion';
import data from './data.json';
import subs from './subs.json';

// ROC 15-12 "Florida no te cobra impuesto estatal a los ingresos" — a cámara junto a la escultura de Art Basel (Miami Beach) + B-roll
export const FPS = 30;
export const ROC1512_FRAMES = data.total;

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
  new FontFace(fam, `url(${staticFile('roc1512/fonts/' + file)})`, {weight, style}).load().then((ff) => document.fonts.add(ff))))
  .then(() => continueRender(fontHandle));

// ---------- planos ----------
type Clip = [string, number, number, number, string, number, number];
const CLIPS = data.clips as unknown as Clip[];
const EYES = data.eyes as unknown as Record<string, [number, number]>;
const TOP = data.top as unknown as Record<string, number>;
const LEAKS = [145, 551, 905];
const CORTES = [70, 217, 336, 680, 728, 840];
const transE = (fr: number) => {
  let e = 0;
  for (const c of CORTES) e = Math.max(e, 1 - Math.abs(fr - c + 0.5) / 3.5);
  return Math.max(0, e);
};
const srcOf = (name: string) => `roc1512/${/^\d{4}$/.test(name) ? 'v' + name : name}.mp4`;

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
// sobre la esfera de Art Basel (cielo): "eventos internacionales como el ART BASEL"
const ArtBasel: React.FC<{dur: number; t0: number}> = ({dur, t0}) => (
  <Bloque y={470} dur={dur}>
    <div style={{fontFamily: BS, fontSize: 92, lineHeight: 0.75}}>eventos como el</div>
    <Tarde d={191 - t0}>
      <div style={{fontWeight: 900, fontSize: 132, lineHeight: 1.05, whiteSpace: 'nowrap', ...fuerte}}>ART BASEL</div>
    </Tarde>
  </Bloque>
);
// pedido de edición: "Sin impuesto estatal a los ingresos", en el cielo sobre su cabeza
const Impuesto: React.FC<{dur: number; t0: number}> = ({dur, t0}) => (
  <Bloque y={TOP.impuesto - 26} anchor="bottom" dur={dur}>
    <div style={{fontFamily: BS, fontSize: 84, lineHeight: 0.75}}>sin impuesto</div>
    <Tarde d={397 - t0}>
      <div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 104, lineHeight: 1.0, whiteSpace: 'nowrap', ...glow}}>ESTATAL</div>
    </Tarde>
    <Tarde d={436 - t0}>
      <div style={{fontWeight: 900, fontSize: 46, lineHeight: 1.0, color: MENTA, whiteSpace: 'nowrap'}}>A LOS INGRESOS</div>
    </Tarde>
  </Bloque>
);
// "ni sobre las herencias, ni las donaciones"
const Herencia: React.FC<{dur: number; t0: number}> = ({dur, t0}) => (
  <Bloque y={TOP.herencia - 26} anchor="bottom" dur={dur}>
    <div style={{fontFamily: BS, fontSize: 80, lineHeight: 0.75}}>ni sobre las</div>
    <Tarde d={494 - t0}>
      <div style={{fontWeight: 900, fontStyle: 'italic', fontSize: 96, lineHeight: 1.0, whiteSpace: 'nowrap', ...glow}}>HERENCIAS</div>
    </Tarde>
    <Tarde d={524 - t0}>
      <div style={{fontWeight: 900, fontSize: 46, lineHeight: 1.0, color: MENTA, whiteSpace: 'nowrap'}}>NI LAS DONACIONES</div>
    </Tarde>
  </Bloque>
);
const Golpe: React.FC<{dur: number; y?: number; arriba: string; abajo: string; size?: number; d?: number; caja?: boolean}> = ({dur, y = 960, arriba, abajo, size = 120, d = 0, caja}) => {
  const inner = (
    <>
      <div style={{fontFamily: BS, fontSize: 88, lineHeight: 0.75}}>{arriba}</div>
      <Tarde d={d}>
        <div style={{fontWeight: 900, fontSize: size, lineHeight: 1.02, whiteSpace: 'nowrap', ...(caja ? {fontStyle: 'italic', ...glow} : fuerte)}}>{abajo}</div>
      </Tarde>
    </>
  );
  return (
    <Bloque y={y} dur={dur}>
      {caja ? (
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <div style={{padding: '30px 40px 22px', borderRadius: 28, background: 'rgba(60,123,101,0.82)'}}>{inner}</div>
        </div>
      ) : inner}
    </Bloque>
  );
};
// CTA al pecho, debajo del mentón: CONTÁCTAME + y exploramos juntos tus OPCIONES
const Cta: React.FC<{dur: number; t0: number}> = ({dur, t0}) => (
  <Bloque y={CTA_Y} anchor="top" dur={dur}>
    <div style={{display: 'flex', justifyContent: 'center'}}><div style={{fontWeight: 900, fontSize: 96, lineHeight: 0.95, whiteSpace: 'nowrap', ...grad}}>CONTÁCTAME</div></div>
    <Tarde d={983 - t0}>
      <div style={{fontWeight: 500, fontSize: 46, lineHeight: 1.1, marginTop: 8}}>y exploramos <span style={{fontWeight: 900}}>JUNTOS</span></div>
    </Tarde>
    <Tarde d={1018 - t0}>
      <div style={{fontWeight: 500, fontSize: 46, lineHeight: 1.05}}>tus <span style={{fontWeight: 900, fontStyle: 'italic', color: MENTA}}>OPCIONES</span></div>
    </Tarde>
  </Bloque>
);
const CTA_Y = (subs as unknown as {a: number; y: number}[]).filter((s) => s.a >= 955).reduce((m, s) => Math.max(m, s.y), 0);

const TITULOS: [number, number, (d: number, t0: number) => React.ReactNode][] = [
  [145, 217, (d, t0) => <ArtBasel dur={d} t0={t0} />],
  [354, 479, (d, t0) => <Impuesto dur={d} t0={t0} />],
  [479, 551, (d, t0) => <Herencia dur={d} t0={t0} />],
  [628, 680, (d, t0) => <Golpe dur={d} y={1150} arriba="hora de elegir" abajo="DÓNDE VIVIR" size={112} d={653 - t0} />],
  [680, 728, (d) => <Golpe dur={d} y={520} arriba="planificar tu" abajo="PATRIMONIO" size={100} caja />],
  [797, 840, (d, t0) => <Golpe dur={d} y={500} arriba="no solo una decisión" abajo="INMOBILIARIA" size={104} d={812 - t0} />],
  [840, 905, (d, t0) => <Golpe dur={d} y={560} arriba="también es" abajo="FINANCIERA" size={120} d={881 - t0} />],
  [957, 1040, (d, t0) => <Cta dur={d + 30} t0={t0} />],
];
const TAGS: [number, number, (d: number, t0: number) => React.ReactNode][] = [];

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

export const ROC1512: React.FC<{guias?: boolean; audio?: boolean}> = ({guias, audio = true}) => (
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
    {audio && <Audio src={staticFile('roc1512/mix.wav')} />}
  </AbsoluteFill>
);
