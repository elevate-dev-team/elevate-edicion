import React from 'react';
import {
  AbsoluteFill, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring,
  staticFile, useCurrentFrame,
} from 'remotion';
import data from './data.json';
import subs from './subs.json';

// ROC 11-12 "Si tu familia te ayuda con el anticipo" — acabado: subtítulos, títulos, light leaks y motion que sigue la narración.
// A cámara el motion va DEBAJO del subtítulo (torso/piernas); los golpes grandes, sobre B-roll. El audio se une después (mezcla.py).
export const FPS = 30;
export const ROC1112_FRAMES = data.total;
const SALVIA = '#397B69', MENTA = '#94D0C0', PIEDRA = '#D2CFC8';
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
  new FontFace(fam, `url(${staticFile('roc1112/fonts/' + file)})`, {weight, style}).load().then((ff) => document.fonts.add(ff))))
  .then(() => continueRender(fontHandle));

// ---------- planos ----------
type Clip = [string, number, number, string, number, number, number];
const CLIPS = data.clips as unknown as Clip[];
const EYES = data.eyes as unknown as Record<string, [number, number]>;
const Y = data.y as unknown as Record<string, number>;
const TIT = data.tit as unknown as Record<string, [number, number]>;
const LEAKS = [147, 317, 558, 820];
const CORTES = [369, 411, 478, 717, 760];
const transE = (fr: number) => Math.max(0, ...CORTES.map((c) => 1 - Math.abs(fr - c + 0.5) / 3.5));
const Plano: React.FC<{clip: Clip}> = ({clip}) => {
  const frame = useCurrentFrame();
  const [name, a, b, kind, s0, s1, src] = clip;
  const e = transE(a + frame);
  const s = interpolate(frame, [0, Math.max(1, b - a - 1)], [s0, s1], clamp) * (1 + 0.25 * e);
  const [ex, ey] = kind === 'cam' ? EYES[String(a + frame)] : name === 'sobre' ? [430, 900] : [540, 960];
  return (
    <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: `${ex}px ${ey}px`, filter: e > 0.05 ? `blur(${14 * e}px)` : undefined}}>
      <OffthreadVideo src={staticFile(`roc1112/${name}.mp4`)} startFrom={Math.round(src * FPS)} muted />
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
  familia: 'M16 20a6 6 0 1 0-.1 0 M33 21a5 5 0 1 0-.1 0 M5 40c0-10 5-14 11-14s11 4 11 14 M29 27c9-3 14 4 14 13',
  casa: 'M5 23L24 8l19 15 M10 19v22h28V19 M20 41V29h8v12',
  banco: 'M6 18L24 7l18 11z M11 22v14 M20 22v14 M28 22v14 M37 22v14 M6 41h36',
  dolar: 'M32 15c-2-4-15-5-15 2 0 8 15 5 15 13 0 7-14 7-16 1 M24 7v34',
  cal: 'M8 12h32v29H8z M8 20h32 M16 7v8 M32 7v8 M17 31l5 5 10-10',
  pregunta: 'M15 17c0-13 19-12 19 0 0 8-10 7-10 16 M24 41v.5',
  equis: 'M12 12l24 24 M36 12L12 36',
  doc: 'M11 5h19l8 8v30H11z M29 5v9h9 M17 19h12 M17 25h15',
  firma: 'M16 36c3-8 6-7 5-2s4 3 5 0 3 3 6 0',
  vuelta: 'M17 9L7 19l10 10 M8 19h20a11 11 0 0 1 0 21H16',
  envio: 'M6 17h34 M32 9l8 8-8 8 M42 33H8 M16 25l-8 8 8 8',
  check: 'M12 25l8 8 16-18',
};
const Icono: React.FC<{k: string; size: number; draw?: number; stroke?: string; w?: number}> = ({k, size, draw = 1, stroke = 'white', w = 3}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={{display: 'block'}}>
    <path d={ICON[k]} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
  </svg>
);

// ---------- motion (debajo del subtítulo, centrado) ----------
const Circulo: React.FC<{k: string; at: number; size?: number; label?: string; relleno?: string}> = ({k, at, size = 124, label, relleno = 'rgba(57,123,105,0.92)'}) => {
  const fr = useCurrentFrame(); const p = pop(fr, at);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, p * 1.5), transform: `scale(${interpolate(p, [0, 1], [0.7, 1])})`}}>
      <div style={{width: size, height: size, boxSizing: 'border-box', borderRadius: '50%', background: relleno, border: '4px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Icono k={k} size={size * 0.62} draw={Math.min(1, Math.max(0, (fr - at) / 10))} w={3.2} />
      </div>
      {label && <div style={{fontFamily: OS, fontWeight: 900, fontSize: 34, lineHeight: 1, color: 'white', marginTop: 12, whiteSpace: 'nowrap'}}>{label}</div>}
    </div>
  );
};
const Fila: React.FC<{y: number; dur: number; gap?: number; children: React.ReactNode}> = ({y, dur, gap = 26, children}) => (
  <AbsoluteFill style={{opacity: salida(useCurrentFrame(), dur)}}>
    <div style={{position: 'absolute', left: 180, width: 720, top: y, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap, filter: SOMBRA}}>{children}</div>
  </AbsoluteFill>
);
// línea punteada con una moneda que viaja de un ícono al otro
const Viaje: React.FC<{at: number; w: number; t: number; h?: number}> = ({at, w, t, h = 124}) => {
  const fr = useCurrentFrame() - at;
  const x = interpolate(fr, [2, 2 + t], [0, w - 58], {...clamp, easing: (q) => q * q * (3 - 2 * q)});
  return (
    <div style={{position: 'relative', width: w, height: h, opacity: interpolate(fr, [0, 4], [0, 1], clamp)}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - 3, height: 6, backgroundImage: 'radial-gradient(circle, white 2.8px, transparent 3.2px)', backgroundSize: '18px 6px'}} />
      <div style={{position: 'absolute', left: x, top: h / 2 - 29, width: 58, height: 58, borderRadius: '50%', background: MENTA, border: '3px solid white', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Icono k="dolar" size={38} stroke="#0C3428" w={4.4} />
      </div>
    </div>
  );
};
// hook: la familia le pasa la plata a la casa
const Ayuda: React.FC<{dur: number}> = ({dur}) => (
  <Fila y={Y['0'] + 112} dur={dur} gap={14}>
    <Circulo k="familia" at={0} /><Viaje at={18} w={190} t={26} /><Circulo k="casa" at={30} />
  </Fila>
);
// dos meses de cuenta: dos hojas de calendario
const Meses: React.FC<{dur: number; t: [number, number]}> = ({dur, t}) => (
  <Fila y={Y['147'] + 112} dur={dur} gap={34}>
    <Circulo k="cal" at={t[0]} label="MES 1" /><Circulo k="cal" at={t[1]} label="MES 2" />
  </Fila>
);
// resumen de cuenta: movimientos chicos y un depósito grande que salta (montos ocultos)
const Resumen: React.FC<{dur: number; just: number}> = ({dur, just}) => {
  const fr = useCurrentFrame(); const p = pop(fr, 0, 14), g = pop(fr, 7), q = pop(fr, just, 10);
  const barra = (w: number, h: number, c: string) => <div style={{width: w, height: h, borderRadius: h / 2, background: c}} />;
  return (
    <AbsoluteFill style={{opacity: salida(fr, dur)}}>
      <div style={{position: 'absolute', left: 270, width: 540, top: Y['232'] + 112, opacity: Math.min(1, p * 1.5), transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})`}}>
        <div style={{background: 'white', borderRadius: 26, padding: '22px 24px', boxShadow: '0 6px 14px rgba(0,0,0,0.4), 0 14px 38px rgba(0,0,0,0.35)'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', padding: '0 18px'}}>{barra(190, 16, PIEDRA)}{barra(70, 16, PIEDRA)}</div>
          <div style={{margin: '16px 0', borderRadius: 18, background: SALVIA, padding: '18px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transform: `scale(${interpolate(g, [0, 1], [0.92, 1])})`}}>
            <div style={{fontFamily: OS, fontWeight: 900, fontSize: 34, color: 'white', letterSpacing: '-0.01em'}}>DEPÓSITO</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 8}}><Icono k="dolar" size={42} stroke={MENTA} w={5} />{barra(interpolate(g, [0, 1], [30, 150]), 26, MENTA)}</div>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', padding: '0 18px'}}>{barra(150, 16, PIEDRA)}{barra(90, 16, PIEDRA)}</div>
        </div>
      </div>
      {fr >= just && (
        <div style={{position: 'absolute', left: 786, top: Y['232'] + 72, width: 92, height: 92, boxSizing: 'border-box', borderRadius: '50%', background: MENTA, border: '4px solid white', boxShadow: '0 4px 12px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, q * 1.6), transform: `scale(${interpolate(q, [0, 1], [1.7, 1])})`}}>
          <Icono k="pregunta" size={62} stroke="#0C3428" w={5} />
        </div>
      )}
    </AbsoluteFill>
  );
};
// lo que sí funciona: transferencia de cuenta a cuenta
const Transfer: React.FC<{dur: number}> = ({dur}) => (
  <Fila y={Y['558'] + 112} dur={dur} gap={14}>
    <Circulo k="familia" at={0} label="SU CUENTA" /><Viaje at={8} w={150} t={24} /><Circulo k="banco" at={20} label="TU CUENTA" />
  </Fila>
);
const NoDevolver: React.FC<{dur: number}> = ({dur}) => {
  const fr = useCurrentFrame(); const d = Math.min(1, Math.max(0, (fr - 9) / 6));
  return (
    <Fila y={Y['760'] + 112} dur={dur}>
      <div style={{position: 'relative'}}>
        <Circulo k="vuelta" at={0} size={140} />
        <svg width={140} height={140} viewBox="0 0 140 140" style={{position: 'absolute', left: 0, top: 0}}>
          {d > 0 && <line x1={24} y1={24} x2={24 + 92 * d} y2={24 + 92 * d} stroke="white" strokeWidth={9} strokeLinecap="round" />}
        </svg>
      </div>
    </Fila>
  );
};
const Dolar: React.FC<{dur: number}> = ({dur}) => <Fila y={Y['820'] + 112} dur={dur}><Circulo k="dolar" at={0} size={140} /></Fila>;
const CuandoComo: React.FC<{dur: number; como: number}> = ({dur, como}) => (
  <Fila y={Y['934'] + 112} dur={dur + 20} gap={60}>
    <Circulo k="cal" at={0} label="CUÁNDO" /><Circulo k="envio" at={como} label="CÓMO" />
  </Fila>
);

// ---------- títulos ----------
const glow: React.CSSProperties = {textShadow: '0 0 18px rgba(255,255,255,0.75), 0 0 42px rgba(255,255,255,0.45)'};
const Bs: React.FC<{s?: number; children: React.ReactNode}> = ({s = 96, children}) => <div style={{fontFamily: BS, fontSize: s, lineHeight: 0.85, whiteSpace: 'nowrap', textShadow: '0 0 10px rgba(0,0,0,0.55), 0 2px 4px rgba(0,0,0,0.6)'}}>{children}</div>;
const Golpe: React.FC<{s: number; children: React.ReactNode}> = ({s, children}) => <div style={{display: 'flex', justifyContent: 'center'}}><div style={{fontWeight: 900, fontStyle: 'italic', fontSize: s, lineHeight: 1.02, whiteSpace: 'nowrap', ...glow}}>{children}</div></div>;
const Men: React.FC<{s?: number; children: React.ReactNode}> = ({s = 58, children}) => <div style={{fontWeight: 900, fontSize: s, lineHeight: 1.08, color: MENTA, whiteSpace: 'nowrap'}}>{children}</div>;
const Centro: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{display: 'flex', justifyContent: 'center', marginBottom: 22}}>{children}</div>;
type T = {dur: number; t0: number};
const Envia: React.FC<T> = ({dur, t0}) => (
  <Bloque y={Y['92']} anchor="top" dur={dur}><Bs s={90}>fijate cómo te</Bs><Tarde d={124 - t0}><Golpe s={72}>ENVÍA EL DINERO</Golpe></Tarde></Bloque>
);
const DeGolpe: React.FC<T> = ({dur, t0}) => (
  <Bloque y={960} dur={dur}><Bs>y lo depositás</Bs><Tarde d={394 - t0}><Golpe s={128}>DE GOLPE</Golpe></Tarde></Bloque>
);
const Donde: React.FC<T> = ({dur, t0}) => (
  <Bloque y={960} dur={dur}><Centro><Circulo k="pregunta" at={3} size={150} /></Centro><Bs>sin poder mostrar</Bs><Tarde d={446 - t0}><Golpe s={80}>DE DÓNDE SALIÓ</Golpe></Tarde></Bloque>
);
const NoCuenta: React.FC<T> = ({dur, t0}) => (
  <Bloque y={960} dur={dur}><Centro><Circulo k="equis" at={500 - t0} size={150} /></Centro><Bs>ese dinero</Bs><Tarde d={500 - t0}><Golpe s={90}>NO LO CUENTA</Golpe></Tarde><Tarde d={530 - t0}><Men>PARA TU COMPRA</Men></Tarde></Bloque>
);
const Regalo: React.FC<T> = ({dur, t0}) => {
  const fr = useCurrentFrame(); const p = pop(fr, 1);
  return (
    <Bloque y={960} dur={dur}>
      <Centro>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, background: 'white', borderRadius: 24, padding: '16px 30px 16px 20px', opacity: Math.min(1, p * 1.5)}}>
          <div style={{position: 'relative', width: 104, height: 104}}>
            <Icono k="doc" size={104} stroke={SALVIA} w={2.8} />
            <div style={{position: 'absolute', left: 0, top: 0}}><Icono k="firma" size={104} stroke="#0C3428" w={2.8} draw={Math.min(1, Math.max(0, (fr - 5) / 14))} /></div>
          </div>
          <div style={{textAlign: 'left', fontWeight: 900, fontSize: 42, lineHeight: 1.02, color: SALVIA}}>CARTA<br />FIRMADA</div>
        </div>
      </Centro>
      <Bs>que diga que es</Bs><Tarde d={735 - t0}><Golpe s={112}>UN REGALO</Golpe></Tarde>
    </Bloque>
  );
};
const Lender: React.FC<T> = ({dur, t0}) => (
  <Bloque y={Y['897']} anchor="top" dur={dur}><Bs s={90}>hablalo con</Bs><Tarde d={911 - t0}><Golpe s={104}>TU LENDER</Golpe></Tarde></Bloque>
);
const EL: Record<string, React.FC<T>> = {envia: Envia, golpe: DeGolpe, donde: Donde, nocuenta: NoCuenta, regalo: Regalo, lender: Lender};
const TAGS: [number, number, (d: number) => React.ReactNode][] = [
  [10, 92, (d) => <Ayuda dur={d} />],
  [194, 232, (d) => <Meses dur={d} t={[0, 8]} />],
  [247, 317, (d) => <Resumen dur={d} just={54} />],
  [609, 665, (d) => <Transfer dur={d} />],
  [782, 820, (d) => <NoDevolver dur={d} />],
  [864, 897, (d) => <Dolar dur={d} />],
  [958, 1028, (d) => <CuandoComo dur={d} como={19} />],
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
      <div style={{position: 'absolute', left: 180, width: 720, top: s.y, whiteSpace: 'nowrap', transform: `translateY(${s.cam ? 0 : -50}%) scale(${sc})`,
        transformOrigin: s.cam ? '50% 0%' : '50% 50%', opacity: op, textAlign: 'center', fontFamily: OS, fontSize: s.ws.length > 1 && s.ws.some(([, t]) => t === 's') ? 54 : 66, lineHeight: 1.0, filter: SOMBRA}}>
        {s.ws.map(([w, st], i) => palabra(w, st, i))}
      </div>
    </AbsoluteFill>
  );
};
const SUBS = subs as unknown as Sub[];
const Guias: React.FC = () => (
  <AbsoluteFill>
    <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 1170, boxSizing: 'border-box', border: '3px solid red'}} />
    <div style={{position: 'absolute', left: 539, top: 0, width: 2, height: 1920, background: 'cyan'}} />
  </AbsoluteFill>
);
export const ROC1112: React.FC<{guias?: boolean}> = ({guias}) => (
  <AbsoluteFill style={{backgroundColor: 'black'}}>
    {CLIPS.map((c, i) => <Sequence key={i} from={c[1]} durationInFrames={c[2] - c[1]}><Plano clip={c} /></Sequence>)}
    <LightLeak />
    {SUBS.map((s, i) => <Sequence key={'s' + i} from={s.a} durationInFrames={s.b - s.a}><Subtitulo s={s} /></Sequence>)}
    {TAGS.map(([a, b, el], i) => <Sequence key={'m' + i} from={a} durationInFrames={b - a}>{el(b - a)}</Sequence>)}
    {Object.entries(TIT).map(([k, [a, b]]) => { const C = EL[k]; return <Sequence key={k} from={a} durationInFrames={b - a}><C dur={b - a} t0={a} /></Sequence>; })}
    {guias && <Guias />}
  </AbsoluteFill>
);
