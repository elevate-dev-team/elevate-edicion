import React from 'react';
import {
  AbsoluteFill, Audio, OffthreadVideo, Sequence, continueRender, delayRender, getInputProps, interpolate, spring,
  staticFile, useCurrentFrame,
} from 'remotion';
import data from './data.json';

// AAL 26-11 — "Por qué Bariloche no se cae" (orgánico educativo). Hook a cámara frente al lago (inserto del muelle en
// "en Bariloche"), cuerpo en off sobre stock de Bariloche con las 3 razones, consejo a cámara frente a la catedral y CTA en el
// balcón. Zona segura orgánica: hasta y = 1440. Cortes del stock en la grilla de Gimme that Groove (112,0 BPM medidos).
// Motion: marcador RAZÓN 1·2·3, íconos lago/montaña/bosque, casitas contra el límite, aro de 12 meses, invierno/verano,
// visitantes + vivir acá, flecha de crecimiento y casitas que se multiplican. Títulos a cámara debajo del mentón.
export const FPS = 30;
export const AAL2611_FRAMES = data.total;
const f = (s: number) => Math.round(s * FPS);
const IP = getInputProps() as {guias?: boolean; mudo?: boolean};
const GUIAS = Boolean(IP.guias), SIN_AUDIO = Boolean(IP.mudo);

const ROJO = '#DB1B2E', ROJO_P = '#D21824', AZUL = '#335CA9';
const AC = 'acumin-pro', BS = 'Brittany Signature';
const MED = 500, BLACK = 800, ULTRA = 900;
const SOMBRA = 'drop-shadow(0 0 3px rgba(0,0,0,0.55)) drop-shadow(0 2px 5px rgba(0,0,0,0.55)) drop-shadow(0 8px 24px rgba(0,0,0,0.5))';
const SOMBRA_SUB = 'drop-shadow(0 0 3px rgba(0,0,0,0.7)) drop-shadow(0 2px 4px rgba(0,0,0,0.55)) drop-shadow(0 6px 20px rgba(0,0,0,0.45))';

const FONTS: [string, string, number][] = [
  [AC, 'AcuminPro-Medium.otf', MED], [AC, 'AcuminPro-Black.otf', BLACK], [AC, 'AcuminPro-UltraBlack.otf', ULTRA],
  [BS, 'BrittanySignature.ttf', 400],
];
const fontHandle = delayRender('fuentes');
Promise.all(FONTS.map(([fam, file, weight]) =>
  new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {weight: String(weight)}).load().then((ff) => document.fonts.add(ff))))
  .then(() => continueRender(fontHandle));

// ---------- planos ----------
type Clip = [string, number, number, number, string, number, number];
const CLIPS = data.clips as unknown as Clip[];
const EYES = data.eyes as unknown as Record<string, [number, number][]>;
export const WHIPS = data.whips as number[];
const SIN = data.sin as number[];
export const ZBLUR = CLIPS.map((c) => c[1]).filter((c) => !WHIPS.includes(c) && !SIN.includes(c));
const pulso = (fr: number, c: number) => Math.max(0, 1 - Math.abs(fr - c + 0.5) / 3.5);

const Plano: React.FC<{clip: Clip}> = ({clip}) => {
  const frame = useCurrentFrame();
  const [file, a, b, srcIn, tipo, s0, s1] = clip;
  const g = a + frame, dur = b - a;
  let tx = 0, hblur = 0, zb = 0;
  for (const c of [...WHIPS, 0]) {
    const e = c === 0 ? Math.max(0, 1 - (g + 0.5) / 4.5) : pulso(g, c);
    if (e > 0) { tx += (g < c ? -1 : 1) * 220 * e * e; hblur = Math.max(hblur, 46 * e); }
  }
  for (const c of ZBLUR) zb = Math.max(zb, pulso(g, c));
  const sw = 1 + (2 * Math.abs(tx) + 3 * hblur) / 1080 + 0.5 * Math.min(1, Math.abs(tx) / 220) * 0.2;
  const p = interpolate(frame, [0, Math.max(1, dur - 1)], [0, 1], {extrapolateRight: 'clamp'});
  const pe = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const s = (s0 + (s1 - s0) * (tipo === 'b' ? pe : p)) * (1 + 0.22 * zb);
  let origin = '540px 960px';
  if (tipo !== 'b') {
    const ey = EYES[String(a)];
    const [ex, eyy] = ey[Math.min(ey.length - 1, frame)];
    origin = `${ex}px ${eyy}px`;
  }
  const fid = `wb${a}`;
  return (
    <AbsoluteFill style={{transform: `translateX(${tx}px) scale(${sw})`, transformOrigin: '540px 960px', filter: hblur > 0.5 ? `url(#${fid})` : undefined}}>
      <svg width="0" height="0" style={{position: 'absolute'}}>
        <filter id={fid} x="-20%" y="0" width="140%" height="100%"><feGaussianBlur stdDeviation={`${hblur} 0`} edgeMode="duplicate" /></filter>
      </svg>
      <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: origin, filter: zb > 0.05 ? `blur(${14 * zb}px)` : undefined}}>
        <OffthreadVideo src={staticFile(`aal2611/${file}`)} startFrom={Math.round(srcIn * FPS)} muted style={{width: 1080, height: 1920}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const LightLeak: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <>
      {WHIPS.map((c) => {
        const k = interpolate(fr, [c - 10, c, c + 14], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        if (k <= 0) return null;
        const p = (fr - c + 10) / 24;
        return (
          <AbsoluteFill key={c} style={{mixBlendMode: 'screen', opacity: k}}>
            <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 55% at ${8 + 84 * p}% ${25 + 30 * p}%, rgba(255,190,70,0.95), rgba(255,110,50,0.55) 45%, rgba(0,0,0,0) 75%)`}} />
            <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 45% at ${92 - 70 * p}% ${78 - 35 * p}%, rgba(255,110,160,0.8), rgba(0,0,0,0) 70%)`}} />
            <AbsoluteFill style={{backgroundColor: `rgba(255,225,185,${0.3 * k})`}} />
          </AbsoluteFill>
        );
      })}
    </>
  );
};

// ---------- animación ----------
const useIO = (dur: number, outF = 4) => {
  const fr = useCurrentFrame();
  const sp = spring({frame: fr, fps: FPS, config: {damping: 13, stiffness: 180}});
  const o = Math.min(outF, Math.max(1, dur - 4));
  const op = interpolate(fr, [0, 2, Math.max(3, dur - o), Math.max(4, dur)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return {fr, sp, op, sc: interpolate(sp, [0, 1], [0.84, 1])};
};

// ---------- subtítulos ----------
type Sub = [number, number, string, number];
const Palabra: React.FC<{w: string; st: string}> = ({w, st}) => {
  const base: React.CSSProperties = {display: 'inline-block', margin: '0 0.11em', letterSpacing: '-0.01em'};
  if (st === 'm') return <span style={{...base, fontWeight: MED, color: 'white'}}>{w}</span>;
  if (st === 'b') return <span style={{...base, fontWeight: BLACK, color: 'white'}}>{w}</span>;
  const col = st === 'r' ? ROJO : AZUL;
  return <span style={{...base, fontWeight: BLACK, fontSize: '1.12em', color: col, WebkitTextStroke: '7px white', paintOrder: 'stroke fill'}}>{w}</span>;
};
const Subtitulo: React.FC<{txt: string; y: number; dur: number}> = ({txt, y, dur}) => {
  const {op, sc} = useIO(dur, 2);
  const ws = txt.split(' ').map((t) => t.split('/'));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 180, width: 720, top: y, transform: `translateY(-50%) scale(${sc})`, opacity: op,
        textAlign: 'center', fontFamily: AC, fontSize: 62, lineHeight: 1.0, filter: SOMBRA_SUB}}>
        {ws.map(([w, st], i) => <Palabra key={i} w={w} st={st ?? 'm'} />)}
      </div>
    </AbsoluteFill>
  );
};
const SUBS = data.subs as unknown as Sub[];

// ---------- piezas de los títulos ----------
type Tit = {a: number; b: number; w: number[]};
const TT = data.titles as unknown as Record<string, Tit>;
const fit = (txt: string, base: number, k = 0.74) => Math.min(base, Math.floor(700 / (txt.length * k)));
const rojoBrillo = (p: number): React.CSSProperties => ({
  backgroundImage: `linear-gradient(100deg, ${ROJO_P} ${p - 30}%, #FFD6DC ${p}%, ${ROJO_P} ${p + 22}%)`,
  WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
  paddingTop: '0.12em', marginTop: '-0.12em',
});
const Bloque: React.FC<{y: number; dur: number; children: React.ReactNode}> = ({y, dur, children}) => {
  const {op, sc} = useIO(dur);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 180, width: 720, top: y, transform: `translateY(-50%) scale(${sc})`, opacity: op,
        filter: SOMBRA, textAlign: 'center', fontFamily: AC, color: 'white', letterSpacing: '-0.015em'}}>
        {children}
      </div>
    </AbsoluteFill>
  );
};
const Tarde: React.FC<{d: number; children: React.ReactNode}> = ({d, children}) => {
  const fr = useCurrentFrame() - d;
  const sp = spring({frame: Math.max(0, fr), fps: FPS, config: {damping: 13, stiffness: 180}});
  return <div style={{opacity: fr < 0 ? 0 : Math.min(1, sp * 1.4), transform: `translateY(${interpolate(sp, [0, 1], [22, 0])}px)`}}>{children}</div>;
};
const Barrido: React.FC<{d?: number; size: number; children: React.ReactNode}> = ({d = 0, size, children}) => {
  const fr = useCurrentFrame() - d;
  if (fr < 0) return <div style={{height: size * 0.86}} />;
  const w = interpolate(fr, [0, 5], [0, 100], {extrapolateRight: 'clamp'});
  const l = interpolate(fr, [5, 10], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const p = interpolate(fr, [6, 26], [-20, 130], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'relative', display: 'inline-block'}}>
      <div style={{fontWeight: ULTRA, fontSize: size, lineHeight: 0.86, whiteSpace: 'nowrap', opacity: fr >= 5 ? 1 : 0, ...rojoBrillo(p)}}>{children}</div>
      <div style={{position: 'absolute', top: '4%', bottom: '4%', left: `${l}%`, width: `${Math.max(0, w - l)}%`, backgroundColor: ROJO}} />
    </div>
  );
};
const conBorde = (col: string, px = 9): React.CSSProperties => ({color: col, WebkitTextStroke: `${px}px white`, paintOrder: 'stroke fill'});
const M2: React.FC = () => <span style={{fontSize: '0.46em', verticalAlign: '0.95em', marginLeft: '0.04em'}}>2</span>;
const Script: React.FC<{size: number; children: React.ReactNode}> = ({size, children}) => (
  <div style={{fontFamily: BS, fontSize: size, lineHeight: 1.15, whiteSpace: 'nowrap', filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.75))'}}>{children}</div>
);
const w = (t: Tit, i: number) => f(t.w[i]);
const dibujo = (d = 0, n = 16) => interpolate(useCurrentFrame() - d, [0, n], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const PlanoIcono: React.FC = () => {
  const k = dibujo();
  return (
    <svg width="132" height="112" viewBox="0 0 132 112" style={{display: 'block', margin: '0 auto 12px'}} fill="none" stroke="white" strokeWidth="5" strokeLinejoin="round">
      <path d="M14 14 H118 V98 H14 Z M14 58 H62 M62 14 V42 M86 58 V98" strokeDasharray="420" strokeDashoffset={420 * (1 - k)} />
    </svg>
  );
};
const Lote: React.FC<{grande?: boolean}> = ({grande}) => {
  const k = dibujo(0, 18);
  const W0 = grande ? 220 : 150;
  return (
    <svg width={W0} height={W0 * 0.69} viewBox="0 0 150 104" style={{display: 'block', margin: '0 auto 14px'}}>
      <path d="M12 14 L138 6 L144 92 L6 98 Z" fill="rgba(219,27,46,0.18)" stroke="white" strokeWidth={grande ? 4 : 5} strokeLinejoin="round" strokeDasharray="480" strokeDashoffset={480 * (1 - k)} fillOpacity={k} />
      {/* casita dentro del lote */}
      <path d="M28 76 V58 L44 46 L60 58 V76 Z" fill="white" opacity={k} />
    </svg>
  );
};
const Pin: React.FC<{size?: number}> = ({size = 96}) => {
  const k = dibujo(0, 14);
  return (
    <svg width={size} height={size * 1.29} viewBox="0 0 24 31" style={{display: 'block', margin: '0 auto 10px', transform: `translateY(${(1 - k) * -30}px)`, opacity: k}}>
      <path d="M12 1.2C6 1.2 1.2 6 1.2 11.8 1.2 19.8 12 29.8 12 29.8s10.8-10 10.8-18C22.8 6 18 1.2 12 1.2z" fill="none" stroke="white" strokeWidth="1.9"
        strokeDasharray="80" strokeDashoffset={80 * (1 - k)} />
      <circle cx="12" cy="11.8" r="3.8" fill={ROJO} opacity={k} />
    </svg>
  );
};
const PinChico: React.FC = () => {
  const k = dibujo(0, 10);
  return (
    <svg width="34" height="44" viewBox="0 0 24 31" style={{transform: `translateY(${(1 - k) * -16}px)`, opacity: k}}>
      <path d="M12 1.2C6 1.2 1.2 6 1.2 11.8 1.2 19.8 12 29.8 12 29.8s10.8-10 10.8-18C22.8 6 18 1.2 12 1.2z" fill={ROJO} stroke="white" strokeWidth="2.2" />
      <circle cx="12" cy="11.8" r="3.6" fill="white" />
    </svg>
  );
};
// ---------- piezas propias de 26-11 ----------
const SOMBRA_F = 'drop-shadow(0 0 3px rgba(0,0,0,0.7)) drop-shadow(0 2px 6px rgba(0,0,0,0.65)) drop-shadow(0 10px 30px rgba(0,0,0,0.6))';
const BloqueF: React.FC<{y: number; dur: number; children: React.ReactNode}> = ({y, dur, children}) => {
  const {op, sc} = useIO(dur);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 180, width: 720, top: y, transform: `translateY(-50%) scale(${sc})`, opacity: op,
        filter: SOMBRA_F, textAlign: 'center', fontFamily: AC, color: 'white', letterSpacing: '-0.015em'}}>
        {children}
      </div>
    </AbsoluteFill>
  );
};
const pop = (d: number, damping = 11) => {
  const fr = useCurrentFrame() - d;
  const sp = spring({frame: Math.max(0, fr), fps: FPS, config: {damping, stiffness: 200}});
  return {vis: fr >= 0, s: fr < 0 ? 0 : interpolate(sp, [0, 1], [0.3, 1]), sp, fr};
};
// círculo rojo con borde blanco y un ícono de línea que se dibuja
const Circulo: React.FC<{d: number; size?: number; children: React.ReactNode}> = ({d, size = 140, children}) => {
  const {vis, s, sp, fr} = pop(d);
  const k = interpolate(fr, [3, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{width: size, height: size, borderRadius: size / 2, margin: '0 auto', backgroundColor: ROJO, boxShadow: '0 0 0 6px white',
      display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: vis ? 1 : 0,
      transform: `scale(${s}) rotate(${interpolate(sp, [0, 1], [-25, 0])}deg)`}}>
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 48 48" fill="none" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="200" strokeDashoffset={200 * (1 - k)}>{children}</svg>
    </div>
  );
};
const IC: Record<string, React.ReactNode> = {
  lago: <><path d="M6 20 C10 16 14 16 18 20 C22 24 26 24 30 20 C34 16 38 16 42 20" /><path d="M6 30 C10 26 14 26 18 30 C22 34 26 34 30 30 C34 26 38 26 42 30" /></>,
  montana: <><path d="M4 40 L18 16 L26 28 L32 20 L44 40 Z" /><path d="M14 23 L18 16 L22 23 L19 21 L17 23 Z" /></>,
  pino: <><path d="M24 6 L34 20 H28 L36 31 H27 V40 H21 V31 H12 L20 20 H14 Z" /></>,
  copo: <><path d="M24 6 V42 M8.4 15 L39.6 33 M8.4 33 L39.6 15" /><path d="M20 9 L24 13 L28 9 M20 39 L24 35 L28 39 M9 20 L14 19 L12 14 M39 28 L34 29 L36 34 M9 28 L14 29 L12 34 M39 20 L34 19 L36 14" /></>,
  sol: <><circle cx="24" cy="24" r="8" /><path d="M24 6 V11 M24 37 V42 M6 24 H11 M37 24 H42 M11.3 11.3 L14.8 14.8 M33.2 33.2 L36.7 36.7 M11.3 36.7 L14.8 33.2 M33.2 14.8 L36.7 11.3" /></>,
  valija: <><rect x="8" y="16" width="32" height="22" rx="3" /><path d="M18 16 V11 H30 V16 M18 22 V32 M30 22 V32" /></>,
  casa: <><path d="M8 24 L24 10 L40 24 M12 21 V40 H36 V21" /><path d="M24 35 C24 35 17 30.5 17 26.5 C17 24.3 18.7 23 20.4 23 C22 23 23.3 24 24 25.3 C24.7 24 26 23 27.6 23 C29.3 23 31 24.3 31 26.5 C31 30.5 24 35 24 35 Z" /></>,
};
const Etiqueta: React.FC<{d: number; children: React.ReactNode; size?: number}> = ({d, children, size = 36}) => (
  <Tarde d={d}><div style={{fontWeight: BLACK, fontSize: size, lineHeight: 1.0, marginTop: 18, whiteSpace: 'nowrap'}}>{children}</div></Tarde>
);
// número de razón: círculo rojo con el número
const Numero: React.FC<{n: number}> = ({n}) => {
  const {vis, s} = pop(0, 10);
  return (
    <div style={{width: 128, height: 128, borderRadius: 64, margin: '0 auto 18px', backgroundColor: ROJO, boxShadow: '0 0 0 6px white',
      display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: vis ? 1 : 0, transform: `scale(${s})`,
      fontWeight: ULTRA, fontSize: 92, lineHeight: 1, color: 'white', paddingTop: 8}}>{n}</div>
  );
};

// ---------- títulos ----------
const shake = (d: number) => {
  const fr = useCurrentFrame() - d;
  if (fr < 8) return 0;
  return Math.sin(fr * 1.9) * 3 * Math.max(0.35, 1 - (fr - 8) / 30);
};
// hook (debajo del mentón: el mentón llega a y≈920)
const TTRANQ: React.FC<{t: Tit; dur: number}> = ({t, dur}) => (
  <Bloque y={1068} dur={dur}>
    <div style={{fontWeight: MED, fontSize: 52, lineHeight: 1, marginBottom: 8}}>que la <span style={{fontWeight: BLACK}}>ARGENTINA</span> esté</div>
    <div style={{transform: `translateX(${shake(w(t, 3) + 5)}px)`}}><Barrido d={w(t, 3) - 6} size={fit('TRANQUILA', 150, 0.76)}>TRANQUILA</Barrido></div>
  </Bloque>
);
const TBARI: React.FC<{t: Tit; dur: number}> = ({t, dur}) => (
  <BloqueF y={880} dur={dur}>
    <div style={{fontWeight: BLACK, fontSize: 64, lineHeight: 1}}>INVERTIR EN</div>
    <Tarde d={Math.max(0, w(t, 3) - 4)}><Script size={160}>Bariloche</Script></Tarde>
  </BloqueF>
);
const TOPORT: React.FC<{t: Tit; dur: number}> = ({t, dur}) => (
  <Bloque y={1080} dur={dur}>
    <div style={{fontWeight: MED, fontSize: 48, lineHeight: 1, marginBottom: 8}}>las <span style={{fontWeight: BLACK}}>OPORTUNIDADES</span></div>
    <Barrido d={w(t, 2)} size={fit('NO ESPERAN', 130, 0.76)}>NO ESPERAN</Barrido>
    <Tarde d={w(t, 4)}><div style={{fontWeight: MED, fontSize: 46, lineHeight: 1.05, marginTop: 10}}>a que todo esté <span style={{fontWeight: ULTRA, ...conBorde(ROJO, 7)}}>PERFECTO</span></div></Tarde>
  </Bloque>
);
// cuerpo en off (centrado)
const YV = 900;
const TPORQUE: React.FC<{t: Tit; dur: number}> = ({t, dur}) => (
  <BloqueF y={YV} dur={dur}>
    <div style={{fontWeight: BLACK, fontSize: 70, lineHeight: 1}}>¿POR QUÉ</div>
    <Tarde d={Math.max(0, w(t, 1) - 3)}><Script size={150}>Bariloche</Script></Tarde>
    <Tarde d={w(t, 2)}><div style={{fontWeight: MED, fontSize: 48, lineHeight: 1, marginTop: 4}}>sigue siendo una</div></Tarde>
    <div style={{marginTop: 10}}><Barrido d={w(t, 3) - 2} size={fit('APUESTA', 150, 0.76)}>APUESTA</Barrido></div>
    <Tarde d={w(t, 4)}><div style={{fontWeight: BLACK, fontSize: 56, lineHeight: 1, marginTop: 10, ...conBorde(AZUL, 7)}}>INTERESANTE?</div></Tarde>
  </BloqueF>
);
const TR1: React.FC<{t: Tit; dur: number}> = ({t, dur}) => (
  <BloqueF y={YV} dur={dur}>
    <Numero n={1} />
    <Tarde d={w(t, 1)}><div style={{fontWeight: BLACK, fontSize: 60, lineHeight: 1}}>LA OFERTA DE TIERRA</div></Tarde>
    <div style={{marginTop: 12}}><Barrido d={w(t, 3) - 2} size={fit('ES LIMITADA', 140, 0.76)}>ES LIMITADA</Barrido></div>
  </BloqueF>
);
const TRODEADOS: React.FC<{t: Tit; dur: number}> = ({t, dur}) => (
  <BloqueF y={YV} dur={dur}>
    <div style={{fontWeight: BLACK, fontSize: 62, lineHeight: 1, marginBottom: 34}}>RODEADOS DE</div>
    <div style={{display: 'flex', justifyContent: 'center', gap: 34}}>
      {([['lago', 1, 'LAGOS'], ['montana', 2, 'MONTAÑAS'], ['pino', 3, 'ÁREAS']] as [string, number, string][]).map(([ic, i, lab]) => (
        <div key={ic} style={{width: 200}}>
          <Circulo d={w(t, i) - 2}>{IC[ic]}</Circulo>
          <Etiqueta d={w(t, i)}>{lab}</Etiqueta>
          {ic === 'pino' && <Tarde d={w(t, 4)}><div style={{fontWeight: MED, fontSize: 32, lineHeight: 1, marginTop: 4}}>protegidas</div></Tarde>}
        </div>
      ))}
    </div>
  </BloqueF>
);
// casitas que avanzan y chocan con el límite
const Casita: React.FC<{d: number; x: number; rebote?: number}> = ({d, x, rebote}) => {
  const {vis, s} = pop(d, 10);
  const fr = useCurrentFrame();
  let dx = 0;
  if (rebote !== undefined) {
    const r = fr - rebote;
    dx = r < 0 ? 0 : -40 * Math.exp(-r / 6) * Math.abs(Math.cos(r / 2.2));
  }
  return (
    <svg width="96" height="90" viewBox="0 0 66 62" style={{position: 'absolute', left: x + dx, bottom: 0, opacity: vis ? 1 : 0, transform: `scale(${s})`, transformOrigin: '50% 100%'}}>
      <path d="M6 30 L33 6 L60 30 V58 H6 Z" fill="rgba(255,255,255,0.14)" stroke="white" strokeWidth="4.5" strokeLinejoin="round" />
      <rect x="27" y="40" width="12" height="18" fill="white" />
    </svg>
  );
};
const TLIMITE: React.FC<{t: Tit; dur: number}> = ({t, dur}) => {
  const fr = useCurrentFrame();
  const kw = interpolate(fr - w(t, 3), [0, 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <BloqueF y={YV - 20} dur={dur}>
      <div style={{position: 'relative', width: 640, height: 150, margin: '0 auto 30px'}}>
        <Casita d={w(t, 1) - 3} x={10} />
        <Casita d={w(t, 1) + 2} x={120} />
        <Casita d={w(t, 2)} x={230} />
        <Casita d={w(t, 2) + 5} x={340} />
        <Casita d={w(t, 3) + 4} x={440} rebote={w(t, 3) + 10} />
        {/* límite rojo */}
        <div style={{position: 'absolute', left: 560, bottom: -14, width: 12, height: 170 * kw, backgroundColor: ROJO, boxShadow: '0 0 0 4px white', borderRadius: 6}} />
        <div style={{position: 'absolute', left: -10, right: 60, bottom: -10, height: 5, backgroundColor: 'white', borderRadius: 3}} />
      </div>
      <div style={{fontWeight: BLACK, fontSize: 60, lineHeight: 1}}>NO PODEMOS CRECER</div>
      <div style={{marginTop: 10}}><Barrido d={w(t, 3) - 2} size={fit('INDEFINIDAMENTE', 120, 0.74)}>INDEFINIDAMENTE</Barrido></div>
      <Tarde d={w(t, 4)}><div style={{fontWeight: MED, fontSize: 44, lineHeight: 1.05, marginTop: 12}}>ni construir en <span style={{fontWeight: BLACK}}>CUALQUIER LUGAR</span></div></Tarde>
    </BloqueF>
  );
};
// aro de 12 meses que se completa
const Aro: React.FC<{d: number}> = ({d}) => {
  const fr = useCurrentFrame() - d;
  const n = 12;
  return (
    <svg width="320" height="320" viewBox="-160 -160 320 320" style={{display: 'block', margin: '0 auto'}}>
      {Array.from({length: n}).map((_, i) => {
        const on = interpolate(fr - i * 1.6, [0, 5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const a0 = (i / n) * 2 * Math.PI - Math.PI / 2 + 0.05, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2 - 0.05;
        const R = 140, r = 112;
        const pt = (a: number, rr: number) => `${rr * Math.cos(a)} ${rr * Math.sin(a)}`;
        return (
          <path key={i} d={`M ${pt(a0, R)} A ${R} ${R} 0 0 1 ${pt(a1, R)} L ${pt(a1, r)} A ${r} ${r} 0 0 0 ${pt(a0, r)} Z`}
            fill={on > 0.5 ? ROJO : 'rgba(255,255,255,0.18)'} stroke="white" strokeWidth={3} transform={`scale(${1 + 0.08 * Math.sin(Math.PI * on)})`} />
        );
      })}
    </svg>
  );
};
const TR2: React.FC<{t: Tit; dur: number}> = ({t, dur}) => (
  <BloqueF y={YV - 10} dur={dur}>
    <Numero n={2} />
    <Tarde d={w(t, 1)}><div style={{fontWeight: BLACK, fontSize: 60, lineHeight: 0.98, marginBottom: 20}}>LA DEMANDA<br />SE MANTIENE</div></Tarde>
    <div style={{position: 'relative'}}>
      <Aro d={w(t, 2)} />
      <div style={{position: 'absolute', left: 0, right: 0, top: '50%', transform: 'translateY(-50%)'}}>
        <Tarde d={w(t, 3)}><div style={{fontWeight: ULTRA, fontSize: 54, lineHeight: 0.92}}>TODO<br />EL AÑO</div></Tarde>
      </div>
    </div>
  </BloqueF>
);
const TTEMP: React.FC<{t: Tit; dur: number}> = ({t, dur}) => (
  <BloqueF y={YV} dur={dur}>
    <div style={{display: 'flex', justifyContent: 'center', gap: 70}}>
      <div style={{width: 260}}>
        <Circulo d={w(t, 1) - 2} size={170}>{IC.copo}</Circulo>
        <Etiqueta d={w(t, 1)} size={50}>INVIERNO</Etiqueta>
        <Tarde d={w(t, 2)}><div style={{fontWeight: MED, fontSize: 42, lineHeight: 1, marginTop: 6}}>la <span style={{fontWeight: BLACK, ...conBorde(AZUL, 6)}}>NIEVE</span></div></Tarde>
      </div>
      <div style={{width: 260}}>
        <Circulo d={w(t, 4) - 2} size={170}>{IC.sol}</Circulo>
        <Etiqueta d={w(t, 4)} size={50}>VERANO</Etiqueta>
        <Tarde d={w(t, 5)}><div style={{fontWeight: MED, fontSize: 42, lineHeight: 1, marginTop: 6}}>los <span style={{fontWeight: BLACK, ...conBorde(AZUL, 6)}}>LAGOS</span></div></Tarde>
      </div>
    </div>
  </BloqueF>
);
const TVIVIR: React.FC<{t: Tit; dur: number}> = ({t, dur}) => {
  const {vis, s} = pop(w(t, 2));
  return (
    <BloqueF y={YV} dur={dur}>
      <div style={{fontWeight: MED, fontSize: 50, lineHeight: 1, marginBottom: 30}}><Script size={110}>Bariloche</Script>atrae</div>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 20}}>
        <div style={{width: 270}}>
          <Circulo d={w(t, 1) - 2} size={160}>{IC.valija}</Circulo>
          <Etiqueta d={w(t, 1)} size={44}>VISITANTES</Etiqueta>
        </div>
        <div style={{fontWeight: ULTRA, fontSize: 90, lineHeight: 1, marginTop: 30, opacity: vis ? 1 : 0, transform: `scale(${s})`}}>+</div>
        <div style={{width: 270}}>
          <Circulo d={w(t, 3) - 2} size={160}>{IC.casa}</Circulo>
          <Etiqueta d={w(t, 4)} size={44}>GENTE QUE</Etiqueta>
          <Tarde d={w(t, 5)}><div style={{fontWeight: ULTRA, fontSize: 52, lineHeight: 1, marginTop: 6, ...conBorde(ROJO, 7)}}>VIVE ACÁ</div></Tarde>
        </div>
      </div>
    </BloqueF>
  );
};
const Flecha: React.FC<{d: number}> = ({d}) => {
  const k = interpolate(useCurrentFrame() - d, [0, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const e = 1 - Math.pow(1 - k, 3);
  return (
    <svg width="420" height="190" viewBox="0 0 420 190" style={{display: 'block', margin: '0 auto 16px'}} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 170 L120 120 L190 140 L300 60 L380 22" stroke="white" strokeWidth="12" strokeDasharray="460" strokeDashoffset={460 * (1 - e)} />
      <path d="M340 18 L388 18 L388 66" stroke={ROJO} strokeWidth="14" opacity={k > 0.85 ? 1 : 0} />
    </svg>
  );
};
const TR3: React.FC<{t: Tit; dur: number}> = ({t, dur}) => (
  <BloqueF y={YV} dur={dur}>
    <Numero n={3} />
    <Flecha d={w(t, 2) - 4} />
    <Tarde d={w(t, 2)}><div style={{fontWeight: BLACK, fontSize: 60, lineHeight: 1, marginBottom: 10}}>LA CIUDAD SIGUE</div></Tarde>
    <Barrido d={w(t, 3) - 2} size={fit('CRECIENDO', 150, 0.76)}>CRECIENDO</Barrido>
  </BloqueF>
);
const TVIVIENDA: React.FC<{t: Tit; dur: number}> = ({t, dur}) => {
  const d0 = w(t, 1), d1 = w(t, 3);
  const N = 10;
  return (
    <BloqueF y={YV} dur={dur}>
      <div style={{fontWeight: MED, fontSize: 50, lineHeight: 1, marginBottom: 22}}>cada vez <span style={{fontWeight: BLACK}}>MÁS PERSONAS</span></div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 110px)', justifyContent: 'center', rowGap: 14, marginBottom: 26}}>
        {Array.from({length: N}).map((_, i) => {
          const {vis, s} = pop(d0 + Math.round(((d1 - d0) / N) * i), 10);
          return (
            <svg key={i} width="96" height="88" viewBox="0 0 66 62" style={{margin: '0 auto', opacity: vis ? 1 : 0, transform: `scale(${s})`}}>
              <path d="M6 30 L33 6 L60 30 V58 H6 Z" fill={i % 3 === 1 ? ROJO : 'rgba(255,255,255,0.14)'} stroke="white" strokeWidth="4.5" strokeLinejoin="round" />
              <rect x="27" y="40" width="12" height="18" fill="white" />
            </svg>
          );
        })}
      </div>
      <Tarde d={w(t, 4)}><div style={{fontWeight: BLACK, fontSize: 58, lineHeight: 1, marginBottom: 10}}>NECESITAN UNA</div></Tarde>
      <Barrido d={w(t, 5) - 2} size={fit('VIVIENDA', 150, 0.76)}>VIVIENDA</Barrido>
    </BloqueF>
  );
};
const TUBIC: React.FC<{t: Tit; dur: number}> = ({t, dur}) => (
  <BloqueF y={YV} dur={dur}>
    <Pin size={92} />
    <div style={{fontWeight: MED, fontSize: 50, lineHeight: 1, marginBottom: 8}}>una</div>
    <Barrido d={w(t, 1) - 2} size={fit('UBICACIÓN', 150, 0.78)}>UBICACIÓN</Barrido>
    <Tarde d={w(t, 2)}><div style={{fontWeight: MED, fontSize: 50, lineHeight: 1.05, marginTop: 14}}>con <span style={{fontWeight: BLACK}}>ATRACTIVOS</span></div></Tarde>
    <Tarde d={w(t, 3)}><div style={{fontWeight: MED, fontSize: 44, lineHeight: 1.05, marginTop: 10}}>que trascienden</div></Tarde>
    <Tarde d={w(t, 4)}><div style={{fontWeight: ULTRA, fontSize: 56, lineHeight: 1.05, marginTop: 6, whiteSpace: 'nowrap', ...conBorde(AZUL, 7)}}>CUALQUIER COYUNTURA</div></Tarde>
  </BloqueF>
);
// consejo y CTA (debajo del mentón)
const TCONSEJO: React.FC<{t: Tit; dur: number}> = ({t, dur}) => (
  <Bloque y={1190} dur={dur}>
    <Barrido size={fit('MI CONSEJO', 130, 0.76)}>MI CONSEJO</Barrido>
    <Tarde d={w(t, 2)}><div style={{fontWeight: MED, fontSize: 56, lineHeight: 1, marginTop: 12}}>no <span style={{fontWeight: ULTRA, ...conBorde(ROJO, 7)}}>ESPERES</span></div></Tarde>
  </Bloque>
);
const TAHORA: React.FC<{t: Tit; dur: number}> = ({t, dur}) => (
  <Bloque y={1150} dur={dur}>
    <div style={{fontWeight: MED, fontSize: 44, lineHeight: 1, marginBottom: 10}}>el momento de <span style={{fontWeight: BLACK}}>ANALIZARLA</span> es</div>
    <Barrido d={w(t, 3) - 3} size={150}>AHORA</Barrido>
  </Bloque>
);
const TCTA: React.FC<{t: Tit; dur: number}> = ({t, dur}) => (
  <Bloque y={1270} dur={dur}>
    <Barrido size={fit('ESCRIBIME', 124, 0.76)}>ESCRIBIME</Barrido>
    <Tarde d={w(t, 1)}><div style={{fontWeight: MED, fontSize: 46, lineHeight: 1.05, marginTop: 10}}>y encontremos <span style={{fontWeight: BLACK}}>JUNTOS</span></div></Tarde>
    <Tarde d={w(t, 3)}><div style={{fontWeight: MED, fontSize: 46, lineHeight: 1.05, marginTop: 2}}>tu <span style={{fontWeight: ULTRA, ...conBorde(ROJO, 6)}}>PRÓXIMA INVERSIÓN</span></div></Tarde>
  </Bloque>
);
const COMP: Record<string, React.FC<{t: Tit; dur: number}>> = {
  TTRANQ, TBARI, TOPORT, TPORQUE, TR1, TRODEADOS, TLIMITE, TR2, TTEMP, TVIVIR, TR3, TVIVIENDA, TUBIC, TCONSEJO, TAHORA, TCTA,
};

// marcador RAZÓN 1·2·3 arriba durante el desarrollo
const RZ = data.razones as unknown as Record<string, [number, number]>;
const Marcador: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const ent = Object.entries(RZ).find(([, [a, b]]) => t >= a && t < b);
  if (!ent) return null;
  const a0 = RZ.r1[0], b0 = RZ.r3[1];
  const k = Math.max(0, Math.min(1, (t - a0) / 0.25, (b0 - t) / 0.2));
  const cur = Number(ent[0].slice(-1));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 300, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14,
        opacity: k, transform: `translateY(${(1 - k) * -20}px)`, filter: SOMBRA_F, fontFamily: AC}}>
        <div style={{fontWeight: BLACK, fontSize: 40, color: 'white', letterSpacing: '0.02em', marginRight: 6}}>RAZÓN</div>
        {[1, 2, 3].map((i) => (
          <div key={i} style={{width: 58, height: 58, borderRadius: 29, display: 'flex', alignItems: 'center', justifyContent: 'center',
            backgroundColor: i === cur ? ROJO : i < cur ? 'rgba(219,27,46,0.45)' : 'rgba(255,255,255,0.12)', boxShadow: `0 0 0 ${i === cur ? 4 : 3}px white`,
            fontWeight: ULTRA, fontSize: 34, color: 'white', paddingTop: 4, transform: `scale(${i === cur ? 1.12 : 0.9})`}}>{i}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Guias: React.FC = () => (
  <AbsoluteFill>
    <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 1170, border: '3px dashed #00ff66'}} />
    <div style={{position: 'absolute', left: 539, top: 0, width: 2, height: 1920, backgroundColor: 'rgba(0,255,255,0.5)'}} />
  </AbsoluteFill>
);

export const AAL2611: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: 'black'}}>
    {CLIPS.map((c, i) => (
      <Sequence key={i} from={c[1]} durationInFrames={c[2] - c[1]}>
        <Plano clip={c} />
      </Sequence>
    ))}
    <LightLeak />
    <Marcador />
    {SUBS.map(([a, b, txt, y], i) => (
      <Sequence key={'s' + i} from={f(a)} durationInFrames={Math.max(1, f(b) - f(a))}>
        <Subtitulo txt={txt} y={y} dur={f(b) - f(a)} />
      </Sequence>
    ))}
    {Object.entries(TT).map(([n, t]) => {
      const El = COMP[n];
      return (
        <Sequence key={n} from={f(t.a)} durationInFrames={Math.max(1, f(t.b) - f(t.a))}>
          <El t={t} dur={f(t.b) - f(t.a)} />
        </Sequence>
      );
    })}
    {GUIAS && <Guias />}
    {!SIN_AUDIO && <Audio src={staticFile('aal2611/mix.wav')} />}
  </AbsoluteFill>
);
