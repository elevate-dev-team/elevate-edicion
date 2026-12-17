import React from 'react';
import {
  AbsoluteFill, Audio, OffthreadVideo, Sequence, continueRender, delayRender, getInputProps, interpolate, spring,
  staticFile, useCurrentFrame,
} from 'remotion';
import {CLIPS, SUBS, TOPS} from './datos';

// DAE 03-12 PAUTA "A tu casa le llegan visitas, no curiosos" — asesora en la oficina, captación en Lambaré
export const FPS = 30;
export const DAE0312_FRAMES = 841;
const f = (s: number) => Math.round(s * FPS);
const dd = (s: number) => Math.round(s * FPS);
const GUIAS = Boolean((getInputProps() as {guias?: boolean}).guias);

const NAVY = '#0A1D38', CELESTE = '#349FE2';
const OW = 'Owners Text';
const REG = 400, MED = 500, BLACK = 900;
const SOMBRA = 'drop-shadow(0 2px 4px rgba(0,0,0,0.5)) drop-shadow(0 6px 18px rgba(0,0,0,0.35))';
const CONTORNO = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${NAVY}`, paintOrder: 'stroke fill'});

const FONTS: [string, number][] = [['OwnersText-Regular.ttf', REG], ['OwnersText-Medium.ttf', MED], ['OwnersText-Black.ttf', BLACK]];
const fontHandle = delayRender('fuentes');
Promise.all(FONTS.map(([file, weight]) =>
  new FontFace(OW, `url(${staticFile('fonts/' + file)})`, {weight: String(weight)}).load().then((ff) => document.fonts.add(ff))))
  .then(() => continueRender(fontHandle));

// ---------- planos (datos.py): [archivo, desde, hasta, entrada en la fuente, zoom inicial, zoom final, anclaX, anclaY, toma] ----------
type Clip = [string, number, number, number, number, number, number, number, string];
const LEAKS = [7.7, 19.1333, 23.7333].map(f);
const ZBLUR = [1.2667, 4.6333, 9.7, 11.6, 13.7333, 16.1667, 17.2, 20.7333, 22.3].map(f);
const pulso = (fr: number, c: number) => Math.max(0, 1 - Math.abs(fr - c + 0.5) / 3.5);

const Plano: React.FC<{clip: Clip}> = ({clip}) => {
  const frame = useCurrentFrame();
  const [name, a, b, srcIn, s0, s1, ex, ey] = clip;
  const g = f(a) + frame;
  let zb = 0;
  for (const c of ZBLUR) zb = Math.max(zb, pulso(g, c));
  const s = interpolate(frame, [0, f(b) - f(a)], [s0, s1]) * (1 + 0.16 * zb);
  return (
    <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: `${ex}px ${ey}px`, filter: zb > 0.05 ? `blur(${12 * zb}px)` : undefined}}>
      <OffthreadVideo src={staticFile(`dae0312/${name}.mp4`)} startFrom={Math.round(srcIn * FPS)} muted style={{width: 1080, height: 1920}} />
    </AbsoluteFill>
  );
};

const LightLeak: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <>
      {LEAKS.map((c) => {
        const k = interpolate(fr, [c - 9, c, c + 13], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        if (k <= 0) return null;
        const p = (fr - c + 9) / 22;
        return (
          <AbsoluteFill key={c} style={{mixBlendMode: 'screen', opacity: k}}>
            <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 55% at ${10 + 80 * p}% ${30 + 25 * p}%, rgba(255,170,70,0.95), rgba(255,100,60,0.5) 45%, rgba(0,0,0,0) 75%)`}} />
            <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 45% at ${90 - 65 * p}% ${75 - 30 * p}%, rgba(255,105,170,0.8), rgba(0,0,0,0) 70%)`}} />
            <AbsoluteFill style={{backgroundColor: `rgba(255,228,200,${0.3 * k})`}} />
          </AbsoluteFill>
        );
      })}
    </>
  );
};

const useIO = (dur: number, outF = 3) => {
  const fr = useCurrentFrame();
  const sp = spring({frame: fr, fps: FPS, config: {damping: 13, stiffness: 190}});
  const op = interpolate(fr, [0, 1, Math.max(2, dur - outF), Math.max(3, dur)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return {fr, sp, op};
};

// ---------- íconos en cuadrado celeste ----------
type IconoN = 'pin' | 'check' | 'chat' | 'casa' | 'edificio' | 'red' | 'campana' | 'tasar' | 'camara' | 'laptop';
const Glifo: React.FC<{n: IconoN}> = ({n}) => (
  <>
    {n === 'pin' && <><path d="M24 44C24 44 38 30 38 19A14 14 0 0 0 10 19C10 30 24 44 24 44Z" fill="white" stroke="none" /><circle cx={24} cy={19} r={5} fill={CELESTE} stroke="none" /></>}
    {n === 'check' && <path d="M9 25 L20 36 L40 13" strokeWidth={7} />}
    {n === 'chat' && <><path d="M7 9H41V33H22L12 41V33H7Z" fill="white" stroke="none" /><circle cx={16} cy={21} r={2.6} fill={CELESTE} stroke="none" /><circle cx={24} cy={21} r={2.6} fill={CELESTE} stroke="none" /><circle cx={32} cy={21} r={2.6} fill={CELESTE} stroke="none" /></>}
    {n === 'casa' && <><path d="M5 23L24 7L43 23" /><path d="M11 20V41H37V20" /><rect x={20} y={28} width={8} height={13} fill="white" stroke="none" /></>}
    {n === 'edificio' && <><rect x={12} y={6} width={24} height={36} /><path d="M18 14H22M26 14H30M18 21H22M26 21H30M18 28H22M26 28H30" strokeWidth={3.5} /><path d="M6 42H42" /></>}
    {n === 'red' && <><path d="M24 12L10 34M24 12L38 34M10 34H38" strokeWidth={3.5} /><circle cx={24} cy={11} r={6} fill="white" stroke="none" /><circle cx={10} cy={35} r={6} fill="white" stroke="none" /><circle cx={38} cy={35} r={6} fill="white" stroke="none" /></>}
    {n === 'campana' && <><path d="M12 34V22A12 12 0 0 1 36 22V34L40 38H8Z" fill="white" stroke="none" /><circle cx={24} cy={42} r={4} fill="white" stroke="none" /><path d="M24 6V10" /></>}
    {n === 'tasar' && <><rect x={10} y={8} width={28} height={34} /><path d="M18 6H30V12H18Z" fill="white" stroke="none" /><path d="M16 22L21 27L32 17" strokeWidth={4} /><path d="M16 34H32" strokeWidth={3.5} /></>}
    {n === 'camara' && <><path d="M5 15H15L19 9H29L33 15H43V39H5Z" fill="white" stroke="none" /><circle cx={24} cy={27} r={8} fill={CELESTE} stroke="none" /><circle cx={24} cy={27} r={4} fill="white" stroke="none" /></>}
    {n === 'laptop' && <><rect x={9} y={10} width={30} height={20} /><path d="M3 38H45L41 31H7Z" fill="white" stroke="none" /></>}
  </>
);
const Icono: React.FC<{n: IconoN; size?: number}> = ({n, size = 84}) => (
  <div style={{width: size, height: size, backgroundColor: CELESTE, display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 8px 24px rgba(0,0,0,0.35)', flexShrink: 0}}>
    <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 48 48" fill="none" stroke="white" strokeWidth={4.5} strokeLinecap="square" strokeLinejoin="round">
      <Glifo n={n} />
    </svg>
  </div>
);

const Rich: React.FC<{txt: string}> = ({txt}) => (
  <>{txt.split(/(\*[^*]+\*)/).filter(Boolean).map((p, i) => p.startsWith('*')
    ? <span key={i} style={{fontWeight: BLACK}}>{p.slice(1, -1)}</span>
    : <span key={i} style={{fontWeight: REG}}>{p}</span>)}</>
);

// ---------- subtítulos: Owners Regular + palabra clave en Black, caja navy que entra como resaltador ----------
const Subtitulo: React.FC<{txt: string; y: number; dur: number}> = ({txt, y, dur}) => {
  const {fr, op} = useIO(dur, 2);
  const w = interpolate(fr, [0, 4], [0, 100], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, width: 1080, top: y, transform: 'translateY(-50%)', opacity: op, display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'relative', padding: '4px 14px 8px', fontFamily: OW, fontSize: 60, lineHeight: 1.0, color: 'white', letterSpacing: '-0.02em', whiteSpace: 'nowrap'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${w}%`, backgroundColor: NAVY, opacity: 0.85}} />
          <span style={{position: 'relative'}}><Rich txt={txt} /></span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- piezas de títulos ----------
const Bloque: React.FC<{y: number; dur: number; children: React.ReactNode; sombra?: boolean}> = ({y, dur, children, sombra = true}) => {
  const {op} = useIO(dur);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, width: 1080, top: y, opacity: op, filter: sombra ? SOMBRA : undefined,
        display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: OW, color: 'white', letterSpacing: '-0.02em'}}>
        {children}
      </div>
    </AbsoluteFill>
  );
};
const Pop: React.FC<{d: number; children: React.ReactNode; from?: number}> = ({d, children, from = 0.6}) => {
  const fr = useCurrentFrame() - d;
  const sp = spring({frame: Math.max(0, fr), fps: FPS, config: {damping: 10, stiffness: 210}});
  return <div style={{opacity: fr < 0 ? 0 : Math.min(1, sp * 1.6), transform: `scale(${fr < 0 ? from : interpolate(sp, [0, 1], [from, 1])})`}}>{children}</div>;
};
const Sube: React.FC<{d: number; children: React.ReactNode}> = ({d, children}) => {
  const fr = useCurrentFrame() - d;
  const sp = spring({frame: Math.max(0, fr), fps: FPS, config: {damping: 14, stiffness: 180}});
  return <div style={{opacity: fr < 0 ? 0 : Math.min(1, sp * 1.4), transform: `translateY(${interpolate(sp, [0, 1], [24, 0])}px)`}}>{children}</div>;
};
type Tipo = [string, number, number][];
const Maquina: React.FC<{words: Tipo; size: number}> = ({words, size}) => {
  const t = useCurrentFrame() / FPS;
  const lines: React.ReactNode[][] = [[]];
  words.forEach(([w, a, b], i) => {
    if (w === '\n') { lines.push([]); return; }
    const n = Math.round(interpolate(t, [a, a + Math.min(0.32, Math.max(0.12, b - a))], [0, w.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
    lines[lines.length - 1].push(
      <span key={i} style={{display: 'inline-block', margin: '0 0.12em'}}>
        <span>{w.slice(0, n)}</span><span style={{opacity: 0}}>{w.slice(n)}</span>
      </span>);
  });
  const st: React.CSSProperties = {fontWeight: BLACK, fontSize: size, lineHeight: 1.0, color: CELESTE, whiteSpace: 'nowrap', ...CONTORNO(Math.round(size / 11))};
  return <>{lines.map((l, i) => <div key={i} style={st}>{l}</div>)}</>;
};
// revelado izquierda→derecha sin clipPath (clipPath + drop-shadow del padre parpadeaba en Chrome)
const Revela: React.FC<{w: number; children: React.ReactNode}> = ({w, children}) => (
  <div style={{overflow: 'hidden', transform: `translateX(${w - 100}%)`}}>
    <div style={{transform: `translateX(${100 - w}%)`}}>{children}</div>
  </div>
);
const Caja: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 58}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', backgroundColor: 'rgba(10,29,56,0.85)', padding: '4px 14px 8px',
    fontWeight: REG, fontSize: size, lineHeight: 1, whiteSpace: 'nowrap'}}>{children}</div>
);
// tarjeta navy con ícono que se completa al decirse
const Tarjeta: React.FC<{d: number; icono: IconoN; children: React.ReactNode; w?: number; h?: number; fs?: number; extra?: React.ReactNode}> = ({d, icono, children, w: ancho = 640, h = 104, fs = 52, extra}) => {
  const fr = useCurrentFrame() - d;
  if (fr < 0) return <div style={{height: h, marginTop: 14}} />;
  const w = interpolate(fr, [0, 6], [0, 100], {extrapolateRight: 'clamp'});
  const sp = spring({frame: Math.max(0, fr - 3), fps: FPS, config: {damping: 11, stiffness: 210}});
  const k = interpolate(fr, [4, 9], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const isz = h - 32;
  return (
    <div style={{position: 'relative', width: ancho, height: h, marginTop: 14}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${w}%`, backgroundColor: NAVY, opacity: 0.92}} />
      <div style={{position: 'absolute', left: 16, top: 16, transform: `scale(${interpolate(sp, [0, 1], [0.3, 1])})`}}>
        <Icono n={icono} size={isz} />
      </div>
      <div style={{position: 'absolute', left: isz + 36, right: 20, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        fontSize: fs, lineHeight: 1, whiteSpace: 'nowrap', opacity: k, transform: `translateX(${(1 - k) * 16}px)`}}>
        <span>{children}</span>{extra}
      </div>
    </div>
  );
};
const Chip: React.FC<{d: number; icono: IconoN; children: React.ReactNode; h?: number; fs?: number}> = ({d, icono, children, h = 80, fs = 50}) => {
  const fr = useCurrentFrame() - d;
  if (fr < 0) return <div style={{height: h, marginTop: 12}} />;
  const sp = spring({frame: fr, fps: FPS, config: {damping: 12, stiffness: 200}});
  const w = interpolate(fr, [2, 8], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{display: 'flex', alignItems: 'center', height: h, marginTop: 12, opacity: Math.min(1, sp * 1.5),
      transform: `translateX(${interpolate(sp, [0, 1], [-30, 0])}px)`}}>
      <div style={{transform: `scale(${interpolate(sp, [0, 1], [0.4, 1])})`}}><Icono n={icono} size={h} /></div>
      <Revela w={w}><div style={{backgroundColor: 'rgba(10,29,56,0.9)', height: h, display: 'flex', alignItems: 'center', padding: '0 22px 4px',
        fontSize: fs, whiteSpace: 'nowrap'}}>{children}</div></Revela>
    </div>
  );
};
const PinFila: React.FC<{d: number; l1: string; l2?: string; size?: number}> = ({d, l1, l2, size = 110}) => {
  const fr = useCurrentFrame() - d;
  if (fr < 0) return <div style={{height: size}} />;
  const sp = spring({frame: fr, fps: FPS, config: {damping: 12, stiffness: 200}});
  const w = interpolate(fr, [3, 10], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{display: 'flex', alignItems: 'center', transform: `translateY(${interpolate(sp, [0, 1], [24, 0])}px)`, opacity: Math.min(1, sp * 1.5)}}>
      <div style={{transform: `scale(${interpolate(sp, [0, 1], [0.4, 1])})`}}><Icono n="pin" size={size} /></div>
      <Revela w={w}><div style={{backgroundColor: 'rgba(10,29,56,0.9)', height: size, display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '0 28px 4px', whiteSpace: 'nowrap'}}>
        <div style={{fontWeight: BLACK, fontSize: 60, lineHeight: 1}}>{l1}</div>
        {l2 && <div style={{fontWeight: REG, fontSize: 38, lineHeight: 1.05}}>{l2}</div>}
      </div></Revela>
    </div>
  );
};
// paso de la lista horizontal: ícono + palabra debajo; la flecha entra con el paso
const Paso: React.FC<{d: number; icono: IconoN; txt: string; flecha?: boolean}> = ({d, icono, txt, flecha}) => {
  const fr = useCurrentFrame() - d;
  const sp = spring({frame: Math.max(0, fr), fps: FPS, config: {damping: 10, stiffness: 210}});
  const on = fr >= 0;
  const fw = interpolate(fr, [0, 5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{display: 'flex', alignItems: 'flex-start'}}>
      {flecha && (
        <svg width={56} height={92} viewBox="0 0 56 92" style={{opacity: on ? 1 : 0}}>
          <path d={`M6 46H${6 + 38 * fw}`} stroke="white" strokeWidth={6} strokeLinecap="square" />
          {fw > 0.8 && <path d="M34 34L46 46L34 58" stroke="white" strokeWidth={6} fill="none" strokeLinecap="square" />}
        </svg>
      )}
      <div style={{width: 160, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: on ? Math.min(1, sp * 1.6) : 0,
        transform: `scale(${on ? interpolate(sp, [0, 1], [0.5, 1]) : 0.5})`}}>
        <Icono n={icono} size={92} />
        <div style={{marginTop: 8, backgroundColor: 'rgba(10,29,56,0.9)', padding: '2px 12px 6px', fontWeight: BLACK, fontSize: 44, lineHeight: 1}}>{txt}</div>
      </div>
    </div>
  );
};

// ---------- títulos ----------
const THook: React.FC<{dur: number}> = ({dur}) => (
  <Bloque y={TOPS.hook} dur={dur}>
    <Maquina size={86} words={[['Todos', 0.04, 0.24], ['los', 0.28, 0.40], ['días', 0.44, 0.68]]} />
    <div style={{height: 12}} />
    <Sube d={dd(0.70)}><Caja>nos&nbsp;<span style={{fontWeight: BLACK}}>ingresan</span></Caja></Sube>
  </Bloque>
);
// sobre el dron: consultas que entran (arriba, sobre el cielo y el río)
const TConsultas: React.FC<{dur: number}> = ({dur}) => (
  <Bloque y={300} dur={dur} sombra={false}>
    {[0.02, 0.40, 0.80].map((d, i) => (
      <Tarjeta key={i} d={dd(d)} icono="chat" w={620} h={100} fs={50}
        extra={<span style={{fontWeight: REG, fontSize: 30, opacity: 0.75}}>ahora</span>}>
        <span style={{fontWeight: REG}}>Nueva&nbsp;</span><span style={{fontWeight: BLACK}}>consulta</span>
      </Tarjeta>
    ))}
  </Bloque>
);
const TPin: React.FC<{dur: number}> = ({dur}) => (
  <Bloque y={860} dur={dur} sombra={false}>
    <Sube d={0}><Caja size={54}>una&nbsp;<span style={{fontWeight: BLACK}}>propiedad</span>&nbsp;en</Caja></Sube>
    <div style={{height: 16}} />
    <PinFila d={dd(0.45)} l1="Lambaré" l2="Paraguay" />
  </Bloque>
);
const TVos: React.FC<{dur: number}> = ({dur}) => (
  <Bloque y={TOPS.vos} dur={dur}>
    <Sube d={0}><Caja size={50}>este&nbsp;<span style={{fontWeight: BLACK}}>reel</span>&nbsp;es</Caja></Sube>
    <div style={{height: 6}} />
    <Pop d={dd(0.80)}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 18, whiteSpace: 'nowrap', lineHeight: 1}}>
        <span style={{fontWeight: MED, fontSize: 62, ...CONTORNO(5)}}>para</span>
        <span style={{fontWeight: BLACK, fontSize: 112, color: CELESTE, ...CONTORNO(9)}}>VOS.</span>
      </div>
    </Pop>
  </Bloque>
);
const TIdeal: React.FC<{dur: number}> = ({dur}) => (
  <Bloque y={TOPS.ideal} dur={dur}>
    <Sube d={0}><Caja size={54}>hoy es el</Caja></Sube>
    <div style={{height: 10}} />
    <Maquina size={88} words={[['momento', 0.42, 0.74], ['\n', 0, 0], ['IDEAL', 0.81, 1.07]]} />
  </Bloque>
);
// sobre la calle de Lambaré: arriba, en el cielo
const TCasa: React.FC<{dur: number}> = ({dur}) => (
  <Bloque y={400} dur={dur}>
    <Sube d={0}><Caja size={54}>para&nbsp;<span style={{fontWeight: BLACK}}>vender</span>&nbsp;o&nbsp;<span style={{fontWeight: BLACK}}>alquilar</span></Caja></Sube>
    <div style={{height: 8}} />
    <Chip d={dd(0.49)} icono="casa"><span style={{fontWeight: REG}}>tu&nbsp;</span><span style={{fontWeight: BLACK}}>casa</span></Chip>
    <Chip d={dd(1.06)} icono="edificio"><span style={{fontWeight: REG}}>o&nbsp;</span><span style={{fontWeight: BLACK}}>departamento</span></Chip>
  </Bloque>
);
const TRed: React.FC<{dur: number}> = ({dur}) => (
  <Bloque y={TOPS.red} dur={dur}>
    <Sube d={0}><Caja size={54}>tenemos una</Caja></Sube>
    <div style={{height: 10}} />
    <Pop d={dd(0.98)}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
        <Icono n="red" size={104} />
        <span style={{fontWeight: BLACK, fontSize: 116, lineHeight: 0.9, ...CONTORNO(9)}}>RED</span>
      </div>
    </Pop>
    <div style={{height: 10}} />
    <Sube d={dd(1.31)}><Caja size={54}>de&nbsp;<span style={{fontWeight: BLACK}}>compradores</span></Caja></Sube>
  </Bloque>
);
// sobre la pareja con la laptop: arriba, en el techo (las caras están en y 800–1150)
const TListos: React.FC<{dur: number}> = ({dur}) => (
  <Bloque y={330} dur={dur} sombra={false}>
    <Tarjeta d={dd(0.06)} icono="check"><span style={{fontWeight: REG}}>ya están&nbsp;</span><span style={{fontWeight: BLACK}}>buscando</span></Tarjeta>
    <Tarjeta d={dd(1.43)} icono="check"><span style={{fontWeight: REG}}>ya están&nbsp;</span><span style={{fontWeight: BLACK, color: CELESTE}}>listos</span></Tarjeta>
  </Bloque>
);
// campana arriba del subtítulo en "avisemos"
const TAviso: React.FC<{dur: number}> = ({dur}) => (
  <Bloque y={300} dur={dur}><Pop d={dd(0.03)}><Icono n="campana" size={92} /></Pop></Bloque>
);
const TPasos: React.FC<{dur: number}> = ({dur}) => (
  <Bloque y={TOPS.pasos} dur={dur}>
    <Sube d={dd(0.03)}><Caja size={50}>solamente hay que</Caja></Sube>
    <div style={{height: 14}} />
    <div style={{display: 'flex', alignItems: 'flex-start'}}>
      <Paso d={dd(0.87)} icono="tasar" txt="tasar" />
      <Paso d={dd(1.57)} icono="camara" txt="grabar" flecha />
      <Paso d={dd(2.38)} icono="laptop" txt="armar" flecha />
    </div>
  </Bloque>
);
// sobre el apretón de manos: abajo, sobre el piso desenfocado
const TRapido: React.FC<{dur: number}> = ({dur}) => (
  <Bloque y={1000} dur={dur}>
    <Sube d={dd(0.04)}><Caja size={54}>para que se&nbsp;<span style={{fontWeight: BLACK}}>venda</span></Caja></Sube>
    <div style={{height: 8}} />
    <Pop d={dd(0.53)}><span style={{display: 'block', fontWeight: BLACK, fontSize: 118, lineHeight: 1.05, paddingTop: 6, color: CELESTE, ...CONTORNO(9)}}>RÁPIDO.</span></Pop>
  </Bloque>
);
// CTA arriba de la cabeza (con el zoom, bajo el mentón no entra en la zona de pauta)
const CTA_H = 86 + 12 + 66;
const TCta: React.FC<{dur: number}> = ({dur}) => (
  <Bloque y={TOPS.ctaBottom - CTA_H} dur={dur}>
    <Maquina size={86} words={[['Escribinos', 0.04, 0.87]]} />
    <div style={{height: 12}} />
    <Sube d={dd(1.19)}><Caja size={56}>y vemos tu&nbsp;<span style={{fontWeight: BLACK}}>propiedad</span></Caja></Sube>
  </Bloque>
);

export const TITULOS: [number, number, (d: number) => React.ReactNode][] = [
  [0.0, 1.2667, (d) => <THook dur={d} />],
  [1.30, 3.29, (d) => <TConsultas dur={d} />],
  [3.29, 4.6333, (d) => <TPin dur={d} />],
  [6.24, 7.95, (d) => <TVos dur={d} />],
  [7.98, 9.70, (d) => <TIdeal dur={d} />],
  [9.70, 11.60, (d) => <TCasa dur={d} />],
  [11.62, 13.7333, (d) => <TRed dur={d} />],
  [13.7333, 16.1667, (d) => <TListos dur={d} />],
  [17.20, 19.1333, (d) => <TAviso dur={d} />],
  [19.20, 22.30, (d) => <TPasos dur={d} />],
  [22.32, 23.7333, (d) => <TRapido dur={d} />],
  [25.50, 28.0333, (d) => <TCta dur={d} />],
];

const Guias: React.FC = () => (
  <AbsoluteFill>
    <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 980, border: '3px dashed #00ff66'}} />
    <div style={{position: 'absolute', left: 539, top: 0, width: 2, height: 1920, backgroundColor: 'rgba(0,255,255,0.5)'}} />
  </AbsoluteFill>
);

export const DAE0312: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: 'black'}}>
    {(CLIPS as Clip[]).map((c, i) => (
      <Sequence key={i} from={f(c[1])} durationInFrames={f(c[2]) - f(c[1])}>
        <Plano clip={c} />
      </Sequence>
    ))}
    <LightLeak />
    {SUBS.map(([a, b, txt, y], i) => (
      <Sequence key={'s' + i} from={f(a)} durationInFrames={f(b) - f(a)}>
        <Subtitulo txt={txt} y={y} dur={f(b) - f(a)} />
      </Sequence>
    ))}
    {TITULOS.map(([a, b, el], i) => (
      <Sequence key={'t' + i} from={f(a)} durationInFrames={f(b) - f(a)}>
        {el(f(b) - f(a))}
      </Sequence>
    ))}
    {GUIAS && <Guias />}
    {!GUIAS && <Audio src={staticFile('dae0312/mix.wav')} />}
  </AbsoluteFill>
);
