// ARO 17-12 GRÁFICO "¿Vas a salir a ver casas con un realtor?" — video gráfico sin voz (música + SFX), 6 escenas.
// Sistema de la ref. C (skill ARO §9): caja blanca arriba + caja navy abajo, zoom-blur entre escenas. Sin Kling.
// Escenas 1 y 4 sobre una mesa con la llave generada con IA en Canva; 2, 3, 5 y 6 motion sobre navy.
// Música: Dude (Mixkit 1190), 100 BPM (período 0,5991 s); el golpe final del tema (104,79 s) cae en el tiempo 40.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, Easing, Sequence, random, spring, useVideoConfig} from 'remotion';

export const FPS = 25;
const P = 0.5991;
const fb = (b: number) => Math.round(2 + b * P * FPS);
export const BEATS = [0, 8, 18, 24, 31, 36];
export const HIT = fb(40); // golpe final del tema
export const SC = [...BEATS.map(fb), HIT + 20];
export const ARO1712_FRAMES = SC[6];
export const MUSIC_FROM = 104.791 - 40 * P - 2 / FPS;

const NAVY_BOX = '#224A81';
const NAVY_TXT = '#26447F';
const WHITE_BOX = '#F3F5F9';
const NAVY = '#2A3C54';
const AZUL = '#2D508F';
const GOLD = '#CD9C38';
const GOLD_HI = '#E2B85A';
const GREEN = '#2FA866';
const CARD = '#F7F8FB';

const fontCss = `
@font-face{font-family:'MontB';src:url('${staticFile('fonts/Montserrat-Bold.ttf')}');}
@font-face{font-family:'MontXB';src:url('${staticFile('fonts/Montserrat-ExtraBold.ttf')}');}
@font-face{font-family:'MontBk';src:url('${staticFile('fonts/Montserrat-Black.ttf')}');}
@font-face{font-family:'MontSB';src:url('${staticFile('fonts/Montserrat-SemiBold.ttf')}');}
@font-face{font-family:'MontM';src:url('${staticFile('fonts/Montserrat-Medium.ttf')}');}
`;

const ease = Easing.bezier(0.6, 0, 0.2, 1);
const outC = Easing.out(Easing.cubic);
const inC = Easing.in(Easing.cubic);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---------- Caja de texto (sistema loops ARO), centrada en x = 540 ----------
type BoxProps = {start: number; end?: number; top?: number; bottom?: number; light: boolean; size?: number; note?: string; children: React.ReactNode};
const Box: React.FC<BoxProps> = ({start, end, top, bottom, light, size = 56, note, children}) => {
  const fr = useCurrentFrame();
  const f = fr - start;
  if (f < 0) return null;
  if (end !== undefined && fr >= end) return null;
  const op = interpolate(f, [0, 3], [0, 1], cl);
  const blur = interpolate(f, [0, 4], [12, 0], cl);
  const sat = interpolate(f, [0, 4], [0.35, 1], cl);
  const grow = interpolate(f, [3, 7], [0, 1], {...cl, easing: ease});
  const shrink = interpolate(f, [7, 11], [0, 1], {...cl, easing: ease});
  const bg = light ? WHITE_BOX : NAVY_BOX;
  const fg = light ? NAVY_TXT : '#FFFFFF';
  const bar = light ? NAVY_BOX : '#FFFFFF';
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, bottom, display: 'flex', justifyContent: 'center', opacity: op, filter: `blur(${blur}px) saturate(${sat})`}}>
      <div
        style={{
          background: bg,
          borderRadius: 22,
          padding: '38px 40px 38px 34px',
          boxShadow: light ? '0 10px 34px rgba(0,0,0,0.42), 0 2px 6px rgba(0,0,0,0.25)' : '0 10px 34px rgba(0,0,0,0.5), 0 2px 6px rgba(0,0,0,0.3), inset 0 0 0 2px rgba(255,255,255,0.10)',
          maxWidth: 720,
        }}
      >
        <div style={{position: 'relative'}}>
          <div style={{fontFamily: 'MontB', fontSize: size, lineHeight: `${Math.round(size * 0.95)}px`, letterSpacing: '-0.05em', color: fg, visibility: f >= 7 ? 'visible' : 'hidden', whiteSpace: 'pre'}}>{children}</div>
          {note && <div style={{fontFamily: 'MontSB', fontSize: 27, lineHeight: '30px', marginTop: 16, letterSpacing: '-0.01em', color: fg, opacity: 0.72, visibility: f >= 7 ? 'visible' : 'hidden'}}>{note}</div>}
          {f >= 3 && shrink < 1 && <div style={{position: 'absolute', top: -6, bottom: -6, left: `${shrink * 100}%`, width: `${Math.max(0, grow - shrink) * 100}%`, background: bar}} />}
        </div>
      </div>
    </div>
  );
};

// ---------- Fondo navy con bokeh dorado ----------
const NavyBG: React.FC = () => {
  const f = useCurrentFrame();
  const dots = new Array(16).fill(0).map((_, i) => {
    const x = random(`x${i}`) * 1080;
    const y0 = random(`y${i}`) * 2100;
    const r = 30 + random(`r${i}`) * 90;
    const sp = 0.4 + random(`s${i}`) * 0.9;
    const y = ((y0 - f * sp) % 2100 + 2100) % 2100 - 90;
    const o = 0.05 + random(`o${i}`) * 0.12;
    return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: GOLD_HI, opacity: o, filter: `blur(${r * 0.35}px)`}} />;
  });
  return (
    <AbsoluteFill style={{background: 'radial-gradient(120% 75% at 50% 45%, #21406F 0%, #152A4A 50%, #0B1729 100%)', overflow: 'hidden'}}>
      {dots}
      <AbsoluteFill style={{background: 'radial-gradient(90% 60% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35) 100%)'}} />
    </AbsoluteFill>
  );
};

// ---------- Foto de escritorio con push-in lento (los objetos viajan con la foto) ----------
const Desk: React.FC<{src: string; dur: number; children: React.ReactNode; dark?: number; zoomTop?: boolean}> = ({src, dur, children, dark = 0.18, zoomTop}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, dur], [1.0, 1.06]);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#111'}}>
      <AbsoluteFill style={{transform: `scale(${z})`}}>
        <Img src={staticFile(src)} style={zoomTop ? {position: 'absolute', left: -243, top: -40, width: 1566, height: 2784} : {position: 'absolute', left: -54, top: -96, width: 1188, height: 2112}} />
        <AbsoluteFill style={{background: `radial-gradient(85% 60% at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,${dark + 0.22}) 100%)`}} />
        <AbsoluteFill style={{background: `rgba(10,20,40,${dark})`}} />
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Transición zoom-blur (sobre la imagen, no sobre las cajas) ----------
const ZoomT: React.FC<{dur: number; children: React.ReactNode; inT?: boolean; outT?: boolean}> = ({dur, children, inT = true, outT = true}) => {
  const f = useCurrentFrame();
  let s = 1;
  let b = 0;
  if (inT && f < 4) {
    const k = interpolate(f, [0, 4], [1, 0], {...cl, easing: outC});
    s = 1 + 0.22 * k;
    b = 16 * k;
  }
  if (outT && f >= dur - 3) {
    const k = interpolate(f, [dur - 3, dur], [0, 1], {...cl, easing: inC});
    s = 1 + 0.18 * k;
    b = 14 * k;
  }
  return <AbsoluteFill style={{transform: `scale(${s})`, filter: b > 0.01 ? `blur(${b}px)` : undefined}}>{children}</AbsoluteFill>;
};

const usePop = (start: number, d = 1) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - start, fps, config: {damping: 11, stiffness: 170, mass: 0.7}, durationInFrames: 18 * d});
};

// ---------- Íconos ----------
const CheckPath: React.FC<{p: number; size: number; color?: string; w?: number}> = ({p, size, color = '#fff', w = 6}) => {
  const L = 40;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <path d="M8 21 L17 30 L33 11" stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
    </svg>
  );
};


// ---------- Documento: el acuerdo ----------
// Hoja blanca con encabezado navy "ACUERDO", renglones, filas con etiqueta y la línea de firma.
export const ROWS_DOC = ['Agente', 'Compensación', 'Duración', 'Terminación'];
const Doc: React.FC<{w?: number; sign?: number; rows?: boolean; signLine?: number}> = ({w = 320, sign = 0, rows = false, signLine = 0}) => {
  const k = w / 320;
  const h = w * 1.32;
  const L = 300;
  return (
    <div style={{width: w, height: h, borderRadius: 10 * k, background: '#FDFDFB', position: 'relative', overflow: 'hidden'}}>
      <div style={{height: 64 * k, background: NAVY_BOX, display: 'flex', alignItems: 'center', paddingLeft: 24 * k}}>
        <div style={{fontFamily: 'MontXB', fontSize: 27 * k, color: '#fff', letterSpacing: '0.04em'}}>ACUERDO</div>
        <div style={{marginLeft: 'auto', marginRight: 22 * k, width: 26 * k, height: 26 * k, borderRadius: '50%', border: `${4 * k}px solid ${GOLD_HI}`}} />
      </div>
      <div style={{padding: `${18 * k}px ${24 * k}px 0`}}>
        <div style={{fontFamily: 'MontSB', fontSize: 12.5 * k, lineHeight: `${15 * k}px`, height: 15 * k, whiteSpace: 'nowrap', color: '#7A869C', marginBottom: 12 * k, letterSpacing: '0.01em'}}>REPRESENTACIÓN DEL COMPRADOR</div>
        {rows
          ? ROWS_DOC.map((r) => (
              <div key={r} style={{display: 'flex', alignItems: 'center', height: 34 * k}}>
                <div style={{fontFamily: 'MontB', fontSize: 15.5 * k, color: NAVY, width: 120 * k}}>{r}</div>
                <div style={{flex: 1, height: 8 * k, borderRadius: 4 * k, background: '#DCE2EB'}} />
              </div>
            ))
          : [92, 84, 96, 70, 0, 88, 78].map((p, i) => (p ? <div key={i} style={{height: 8 * k, width: `${p}%`, borderRadius: 4 * k, background: '#DCE2EB', marginBottom: 12 * k}} /> : <div key={i} style={{height: 8 * k}} />))}
      </div>
      {/* firma */}
      <div style={{position: 'absolute', left: 24 * k, right: 24 * k, bottom: 26 * k}}>
        <svg width={170 * k} height={52 * k} viewBox="0 0 170 52" style={{display: 'block', marginLeft: 10 * k, overflow: 'visible'}}>
          <path d="M4 36 C 16 4, 26 46, 40 24 S 60 8, 68 30 S 88 44, 100 18 S 126 34, 166 22" stroke={NAVY_TXT} strokeWidth={3.6} fill="none" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - sign)} />
        </svg>
        <div style={{height: 3 * k, background: signLine > 0 ? `rgba(205,156,56,${0.5 + 0.5 * signLine})` : '#C9D1DE', boxShadow: signLine > 0 ? `0 0 ${12 * signLine}px rgba(226,184,90,${signLine})` : 'none'}} />
        <div style={{display: 'flex', marginTop: 6 * k}}>
          <div style={{fontFamily: 'MontB', fontSize: 14 * k, color: signLine > 0 ? GOLD : '#9AA5B8'}}>✕ Firma</div>
        </div>
      </div>
    </div>
  );
};

// ---------- Puerta de casa (se abre con perspectiva) ----------
const Puerta: React.FC<{open: number; unlock: number; w?: number}> = ({open, unlock, w = 290}) => {
  const h = w * 1.62;
  const fr = 22;
  return (
    <div style={{width: w + fr * 2, height: h + fr, position: 'relative'}}>
      {/* luz cálida del interior */}
      <div style={{position: 'absolute', left: fr, top: fr, width: w, height: h, background: 'linear-gradient(180deg, #FFF1C9 0%, #F3CF7E 55%, #D9A54B 100%)', boxShadow: `inset 0 0 60px rgba(160,100,20,0.45)`}} />
      <div style={{position: 'absolute', left: fr - 40, top: fr - 40, width: w + 80, height: h + 80, borderRadius: 40, background: 'rgba(246,221,154,0.55)', filter: 'blur(40px)', opacity: open}} />
      {/* marco */}
      <div style={{position: 'absolute', inset: 0, borderRadius: '14px 14px 0 0', border: `${fr}px solid #F7F8FB`, borderBottom: 'none', boxShadow: '0 24px 50px rgba(0,0,0,0.5)'}} />
      {/* hoja de la puerta */}
      <div style={{position: 'absolute', left: fr, top: fr, width: w, height: h, perspective: 1100}}>
        <div style={{width: '100%', height: '100%', transformOrigin: '0% 50%', transform: `rotateY(${-78 * open}deg)`, background: `linear-gradient(135deg, #3A63AD 0%, ${AZUL} 50%, ${NAVY_BOX} 100%)`, boxShadow: `inset 0 0 0 3px rgba(255,255,255,0.12), ${open > 0 ? `${-30 * open}px 0 40px rgba(0,0,0,${0.5 * open})` : 'none'}`}}>
          {[0, 1].map((i) => (
            <div key={i} style={{position: 'absolute', left: w * 0.14, right: w * 0.14, top: i ? h * 0.52 : h * 0.1, height: i ? h * 0.36 : h * 0.34, borderRadius: 8, border: '4px solid rgba(255,255,255,0.18)'}} />
          ))}
          {/* manija */}
          <div style={{position: 'absolute', right: w * 0.07, top: h * 0.5, width: 16, height: 52, borderRadius: 8, background: GOLD_HI, boxShadow: '0 3px 6px rgba(0,0,0,0.4)'}} />
        </div>
      </div>
      {/* candado */}
      {unlock < 1 && (
        <div style={{position: 'absolute', left: fr + w * 0.5 - 50, top: fr + h * 0.44, width: 100, opacity: 1 - interpolate(unlock, [0.6, 1], [0, 1], cl), transform: `translateY(${unlock * -30}px) scale(${1 + 0.1 * unlock})`}}>
          <svg width={100} height={120} viewBox="0 0 100 120" style={{overflow: 'visible', filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.45))'}}>
            <path d={`M28 56 V36 C28 ${10 - unlock * 18}, 72 ${10 - unlock * 18}, 72 36 V${56 - unlock * 0}`} transform={`translate(0 ${-unlock * 16})`} stroke="#E9EDF4" strokeWidth={11} fill="none" strokeLinecap="round" />
            <rect x={14} y={52} width={72} height={60} rx={12} fill={GOLD} />
            <circle cx={50} cy={78} r={8} fill={NAVY_BOX} />
            <rect x={46} y={80} width={8} height={18} rx={3} fill={NAVY_BOX} />
          </svg>
        </div>
      )}
    </div>
  );
};

// ---------- Lupa ----------
const LupaMango: React.FC<{R: number}> = ({R}) => (
  <svg width={R * 2} height={R * 2} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none', filter: 'drop-shadow(0 10px 16px rgba(0,0,0,0.45))'}}>
    <line x1={R + R * 0.78} y1={R + R * 0.78} x2={R + R * 1.5} y2={R + R * 1.5} stroke={GOLD} strokeWidth={R * 0.26} strokeLinecap="round" />
    <circle cx={R} cy={R} r={R} fill="none" stroke="#F7F8FB" strokeWidth={R * 0.11} />
  </svg>
);

// ======================= ESCENAS =======================
const LEN = SC.slice(1).map((v, i) => v - SC[i]);

// Escena 1 — llave sobre la mesa; el acuerdo cae encima
export const S1 = {hand: 8, near: 26, drop: 30, back: 34};
const KEY = {x: 540, y: 938};
const Esc1: React.FC<{freeze?: number}> = ({freeze}) => {
  const fr = useCurrentFrame();
  const f = freeze ?? fr;
  const reach = interpolate(f, [S1.hand, S1.near], [0, 1], {...cl, easing: Easing.bezier(0.3, 0, 0.3, 1)});
  const back = interpolate(f, [S1.back, S1.back + 14], [0, 1], {...cl, easing: outC});
  const drop = interpolate(f, [S1.drop, S1.drop + 6], [0, 1], {...cl, easing: Easing.bezier(0.5, 0, 0.75, 1.4)});
  const settle = spring({frame: f - S1.drop - 5, fps: FPS, config: {damping: 12, stiffness: 200}});
  const hx = KEY.x + 330 - reach * 250 + back * 150;
  const hy = KEY.y + 380 - reach * 290 + back * 110;
  const glow = interpolate(f, [S1.drop + 8, S1.drop + 18], [0, 1], cl);
  return (
    <Desk src="mesa.jpg" dur={LEN[0]} dark={0.08}>
      {/* sombra que cae antes que el documento */}
      {f >= S1.drop - 2 && (
        <div style={{position: 'absolute', left: KEY.x - 190, top: KEY.y - 235, width: 380, height: 500, borderRadius: 20, background: 'rgba(0,0,0,0.35)', filter: 'blur(26px)', opacity: interpolate(f, [S1.drop - 2, S1.drop + 6], [0, 1], cl), transform: `translate(14px, 24px)`}} />
      )}
      {f >= S1.drop && (
        <div style={{position: 'absolute', left: KEY.x - 180, top: KEY.y - 236, transform: `scale(${1.35 - 0.35 * drop - 0.02 * (1 - settle) * (f > S1.drop + 6 ? 1 : 0)}) rotate(${-9 + 6 * drop}deg)`, opacity: Math.min(1, drop * 2.5), filter: `blur(${(1 - drop) * 8}px) drop-shadow(0 ${10 + 10 * (1 - drop)}px ${18 + 20 * (1 - drop)}px rgba(0,0,0,0.4))${glow > 0 ? ` drop-shadow(0 0 ${22 * glow}px rgba(226,184,90,${0.55 * glow}))` : ''}`}}>
          <Doc w={360} signLine={glow} />
        </div>
      )}
    </Desk>
  );
};

// Escena 2 — la puerta se abre recién cuando el acuerdo queda firmado
export const S2 = {sign: 14, signEnd: 32, check: 34, unlock: 40, open: 46};
const Esc2: React.FC = () => {
  const f = useCurrentFrame();
  const p1 = usePop(2);
  const p2 = usePop(7);
  const sign = interpolate(f, [S2.sign, S2.signEnd], [0, 1], {...cl, easing: Easing.inOut(Easing.quad)});
  const chk = spring({frame: f - S2.check, fps: FPS, config: {damping: 9, stiffness: 200}});
  const chkP = interpolate(f, [S2.check + 2, S2.check + 8], [0, 1], cl);
  const unlock = interpolate(f, [S2.unlock, S2.unlock + 8], [0, 1], {...cl, easing: outC});
  const open = interpolate(f, [S2.open, S2.open + 16], [0, 1], {...cl, easing: Easing.bezier(0.3, 0, 0.2, 1)});
  // la pluma sigue la firma
  const penX = 150 + 24 + 10 + sign * 166 * (300 / 320);
  const penY = 1086 - 26 - 3 - 52 * (300 / 320) + (Math.sin(sign * 26) * 12 + 22);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 660, transform: `scale(${0.85 + 0.15 * p1}) rotate(-3deg)`, opacity: Math.min(1, p1 * 1.6), filter: 'drop-shadow(0 22px 34px rgba(0,0,0,0.5))'}}>
        <Doc w={300} sign={sign} />
        {chk > 0.01 && (
          <div style={{position: 'absolute', right: -26, top: -26, width: 86, height: 86, borderRadius: 43, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 26px rgba(47,168,102,0.8)', transform: `scale(${chk})`}}>
            <CheckPath p={chkP} size={56} />
          </div>
        )}
      </div>
      {f >= S2.sign - 4 && f < S2.signEnd + 8 && (
        <div style={{position: 'absolute', left: penX - 8, top: penY - 118, fontSize: 120, lineHeight: 1, transform: 'rotate(0deg)', opacity: interpolate(f, [S2.sign - 4, S2.sign, S2.signEnd + 2, S2.signEnd + 8], [0, 1, 1, 0], cl), filter: 'drop-shadow(0 10px 12px rgba(0,0,0,0.45))'}}>🖊️</div>
      )}
      <div style={{position: 'absolute', left: 560, top: 640, transform: `scale(${0.85 + 0.15 * p2})`, opacity: Math.min(1, p2 * 1.6)}}>
        <Puerta open={open} unlock={unlock} w={300} />
      </div>
    </AbsoluteFill>
  );
};

// Escena 3 — lupa sobre la línea "Compensación" (sin montos)
export const S3 = {lupa: 6, land: 22, mark: 26};
const Esc3: React.FC = () => {
  const f = useCurrentFrame();
  const card = usePop(0);
  const W = 520;
  const k = W / 320;
  const cardL = 540 - W / 2;
  const cardT = 610;
  // fila "Compensación": cabecera 64 + padding 18 + subtítulo (14+12) + 1 fila de 34 → centro de la 2.ª fila
  const rowY = cardT + (64 + 18 + 15 + 12 + 34 + 17) * k;
  const rowX = cardL + (24 + 62) * k;
  const lupaIn = interpolate(f, [S3.lupa, S3.land], [0, 1], {...cl, easing: Easing.bezier(0.25, 0, 0.2, 1)});
  const lx = rowX + (1 - lupaIn) * 420;
  const ly = rowY + (1 - lupaIn) * 420;
  const R = 150;
  const s = 1.45;
  const mark = interpolate(f, [S3.mark, S3.mark + 8], [0, 1], {...cl, easing: outC});
  const cardEl = (
    <div style={{position: 'relative'}}>
      <Doc w={W} rows />
      {/* marcador dorado sobre la fila */}
      <div style={{position: 'absolute', left: 14 * k, top: (64 + 18 + 15 + 12 + 34 + 2) * k, width: (320 - 28) * k * mark, height: 30 * k, borderRadius: 8, background: 'rgba(226,184,90,0.38)'}} />
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: cardL, top: cardT, transform: `scale(${0.85 + 0.15 * card})`, opacity: Math.min(1, card * 1.6), filter: 'drop-shadow(0 24px 40px rgba(0,0,0,0.5))'}}>{cardEl}</div>
      {lupaIn > 0 && (
        <div style={{position: 'absolute', left: lx - R, top: ly - R, width: R * 2, height: R * 2, opacity: Math.min(1, lupaIn * 3)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden', background: '#FDFDFB', boxShadow: '0 18px 36px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: (cardL - lx) * s + R, top: (cardT - ly) * s + R, transform: `scale(${s})`, transformOrigin: '0 0'}}>{cardEl}</div>
            <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 40%)'}} />
          </div>
          <LupaMango R={R} />
        </div>
      )}
    </AbsoluteFill>
  );
};

// Escena 4 — dos manos deslizan el acuerdo de un lado al otro de la mesa
export const S4 = {hands: [4, 9], slide: 30, slideEnd: 50, take: 52};
const Esc4: React.FC = () => {
  const f = useCurrentFrame();
  const pL = usePop(S4.hands[0]);
  const pR = usePop(S4.hands[1]);
  const sl = interpolate(f, [S4.slide, S4.slideEnd], [0, 1], {...cl, easing: Easing.bezier(0.55, 0, 0.25, 1)});
  const vel = interpolate(f, [S4.slide, S4.slide + 6, S4.slideEnd - 6, S4.slideEnd], [0, 1, 1, 0], cl);
  const take = spring({frame: f - S4.take, fps: FPS, config: {damping: 10, stiffness: 190}});
  const dx = 300 + sl * 470;
  const dy = 900 - Math.sin(sl * Math.PI) * 30;
  const W = 280;
  const pill = (txt: string, x: number, p: number, on: number) => (
    <div style={{position: 'absolute', left: x - 140, width: 280, top: 1162, display: 'flex', justifyContent: 'center', opacity: Math.min(1, p * 1.5), transform: `scale(${0.8 + 0.2 * p})`}}>
      <div style={{padding: '12px 24px', borderRadius: 30, background: on ? GOLD : CARD, color: on ? '#fff' : NAVY, fontFamily: 'MontXB', fontSize: 28, letterSpacing: '0.03em', boxShadow: '0 10px 22px rgba(0,0,0,0.4)'}}>{txt}</div>
    </div>
  );
  return (
    <Desk src="mesa.jpg" dur={LEN[3]} dark={0.1} zoomTop>
      <div style={{position: 'absolute', left: dx - W / 2, top: dy - W * 0.66, transform: `rotate(${-6 + sl * 12}deg)`, filter: `blur(${vel * 2.5}px) drop-shadow(0 18px 26px rgba(0,0,0,0.45))`}}>
        <Doc w={W} />
      </div>
      {/* mano izquierda (comprador) empuja */}
      <div style={{position: 'absolute', left: dx - W / 2 - 150 - (sl > 0.92 ? (sl - 0.92) * 600 : 0), top: dy - 20, fontSize: 170, lineHeight: 1, opacity: Math.min(1, pL * 1.6), transform: `translateX(${(1 - pL) * -260}px)`, filter: 'drop-shadow(0 18px 20px rgba(0,0,0,0.45))'}}>🫱</div>
      {/* mano derecha (vendedor) recibe */}
      <div style={{position: 'absolute', left: 820 + (1 - pR) * 260 - take * 30, top: dy - 60, fontSize: 170, lineHeight: 1, opacity: Math.min(1, pR * 1.6), filter: 'drop-shadow(0 18px 20px rgba(0,0,0,0.45))'}}>🫲</div>
      {pill('TÚ', 280, pL, 0)}
      {pill('VENDEDOR', 800, pR, f >= S4.take ? 1 : 0)}
    </Desk>
  );
};

// Escena 5 — calendario con un rango de fechas resaltado (cuánto dura y cuándo termina)
export const S5 = {start: 6, sweep: 10, sweepEnd: 30, end: 32};
const RANGE = [5, 26];
const Calendario: React.FC<{w?: number}> = ({w = 580}) => {
  const f = useCurrentFrame();
  const cell = (w - 56) / 7;
  const rowH = cell * 0.86;
  const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const off = 4;
  const pos = (d: number) => ({c: (d - 1 + off) % 7, r: Math.floor((d - 1 + off) / 7)});
  const sweep = interpolate(f, [S5.sweep, S5.sweepEnd], [RANGE[0], RANGE[1] + 1], cl);
  const startOn = spring({frame: f - S5.start, fps: FPS, config: {damping: 10, stiffness: 200}});
  const endOn = spring({frame: f - S5.end, fps: FPS, config: {damping: 8, stiffness: 200}});
  // segmentos por fila del rango
  const segs: {r: number; c0: number; c1: number}[] = [];
  for (let d = RANGE[0]; d <= RANGE[1]; d++) {
    const {c, r} = pos(d);
    const vis = Math.max(0, Math.min(1, sweep - d));
    if (vis <= 0) continue;
    const last = segs[segs.length - 1];
    if (last && last.r === r) last.c1 = c - 1 + vis + 1 - 1 + 0; else segs.push({r, c0: c, c1: c - 1 + vis});
    segs[segs.length - 1].c1 = c - 1 + vis;
  }
  return (
    <div style={{width: w, borderRadius: 30, background: CARD, boxShadow: '0 22px 50px rgba(0,0,0,0.45)', overflow: 'hidden', position: 'relative'}}>
      <div style={{height: 98, background: NAVY_BOX, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'MontXB', fontSize: 44, color: '#fff', letterSpacing: '-0.02em'}}>
        ENERO <span style={{fontFamily: 'MontM', marginLeft: 14, opacity: 0.85}}>2027</span>
      </div>
      <div style={{padding: '18px 28px 26px'}}>
        <div style={{display: 'flex'}}>
          {days.map((d, i) => (
            <div key={i} style={{width: cell, textAlign: 'center', fontFamily: 'MontB', fontSize: 24, color: '#8A97AE'}}>{d}</div>
          ))}
        </div>
        <div style={{position: 'relative', height: rowH * 5, marginTop: 10}}>
          {segs.map((s, i) => (
            <div key={i} style={{position: 'absolute', left: s.c0 * cell + 4, top: s.r * rowH + rowH * 0.1, width: (s.c1 - s.c0 + 1) * cell - 8, height: rowH * 0.8, borderRadius: rowH * 0.4, background: 'rgba(226,184,90,0.42)'}} />
          ))}
          {[{d: RANGE[0], p: startOn, col: GREEN}, {d: RANGE[1], p: endOn, col: AZUL}].map(({d, p, col}, i) => {
            const {c, r} = pos(d);
            const R = rowH * 0.46;
            return p > 0.01 ? <div key={i} style={{position: 'absolute', left: c * cell + cell / 2 - R, top: r * rowH + rowH / 2 - R, width: R * 2, height: R * 2, borderRadius: '50%', background: col, transform: `scale(${p})`, boxShadow: `0 0 18px ${col}`}} /> : null;
          })}
          {new Array(31).fill(0).map((_, i) => {
            const day = i + 1;
            const {c, r} = pos(day);
            const edge = (day === RANGE[0] && startOn > 0.5) || (day === RANGE[1] && endOn > 0.5);
            const inR = day >= RANGE[0] && day <= RANGE[1] && sweep > day;
            return (
              <div key={i} style={{position: 'absolute', left: c * cell, top: r * rowH, width: cell, height: rowH, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: edge || inR ? 'MontXB' : 'MontSB', fontSize: 28, color: edge ? '#fff' : NAVY}}>{day}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
const Esc5: React.FC = () => {
  const p = usePop(0);
  const f = useCurrentFrame();
  const tag = (txt: string, start: number, x: number, y: number, bg: string) => {
    const s = spring({frame: f - start, fps: FPS, config: {damping: 10, stiffness: 190}});
    return (
      <div style={{position: 'absolute', left: x, top: y, transform: `scale(${s})`, transformOrigin: '50% 100%', padding: '10px 20px', borderRadius: 24, background: bg, color: '#fff', fontFamily: 'MontXB', fontSize: 26, letterSpacing: '0.04em', boxShadow: '0 10px 20px rgba(0,0,0,0.4)'}}>{txt}</div>
    );
  };
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 250, top: 640, transform: `scale(${0.85 + 0.15 * p})`, opacity: Math.min(1, p * 1.6)}}>
        <Calendario w={580} />
      </div>
      {tag('INICIO', S5.start + 2, 210, 610, GREEN)}
      {tag('FIN', S5.end + 2, 720, 1140, AZUL)}
    </AbsoluteFill>
  );
};

// Escena 6 — el acuerdo todavía sin firmar + burbuja de chat escribiendo
export const S6 = {doc: 2, bubble: 12};
const Esc6: React.FC = () => {
  const f = useCurrentFrame();
  const d = usePop(S6.doc);
  const bub = usePop(S6.bubble);
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.35);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 150, top: 690, transform: `scale(${0.85 + 0.15 * d}) rotate(-5deg)`, opacity: Math.min(1, d * 1.6), filter: 'drop-shadow(0 22px 34px rgba(0,0,0,0.5))'}}>
        <Doc w={290} signLine={pulse} />
      </div>
      <div style={{position: 'absolute', left: 520, top: 760, transform: `scale(${bub})`, transformOrigin: '10% 100%'}}>
        <div style={{position: 'relative', width: 330, height: 150, borderRadius: 75, background: CARD, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, boxShadow: '0 18px 36px rgba(0,0,0,0.45)'}}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{width: 32, height: 32, borderRadius: 16, background: AZUL, transform: `translateY(${Math.sin((f - i * 4) * 0.45) * 9}px)`, opacity: 0.6 + 0.4 * Math.max(0, Math.sin((f - i * 4) * 0.45))}} />
          ))}
          <svg width={50} height={44} style={{position: 'absolute', left: 40, bottom: -28}}><path d="M0 0 L50 0 L6 40 Z" fill={CARD} /></svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ======================= COMPOSICIÓN =======================
const TXT: [string, string, string?][] = [
  ['¿Vas a salir a ver casas\ncon un realtor?', 'Antes te va a pedir\nque firmes algo...'],
  ['Desde 2024, el agente\nque trabaja contigo\nnecesita un acuerdo\npor escrito', 'antes de llevarte a\nrecorrer una casa', 'Fuente: Florida Realtors'],
  ['Ese acuerdo dice\ncuánto cobra tu agente,', 'o cómo se calcula'],
  ['Ese monto se negocia,\ny en tu oferta\npuedes pedir', 'que el vendedor\nayude a pagarlo'],
  ['Antes de firmar,\nfíjate', 'cuánto dura y\ncómo se termina'],
  ['Escríbeme', 'y te lo explico antes\nde que firmes.'],
];
export const BOX2 = [42, 60, 38, 46, 26, 18];
const BOX_TOP = 290;
const BOX_BOTTOM = 500; // borde inferior de la caja navy en y = 1420

export const ARO1712: React.FC<{still?: boolean; guias?: boolean}> = ({still, guias}) => {
  const fr = useCurrentFrame();
  if (still) {
    return (
      <AbsoluteFill style={{background: '#000'}}>
        <style>{fontCss}</style>
        <Esc1 freeze={60} />
        <Box start={-40} top={BOX_TOP} light>{TXT[0][0]}</Box>
        <Box start={-40} bottom={BOX_BOTTOM} light={false}>{TXT[0][1]}</Box>
      </AbsoluteFill>
    );
  }
  const scenes = [<Esc1 />, <Esc2 />, <Esc3 />, <Esc4 />, <Esc5 />, <Esc6 />];
  const navy = [false, true, true, false, true, true];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <style>{fontCss}</style>
      {scenes.map((s, i) => {
        const from = SC[i];
        const dur = SC[i + 1] - from;
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            <ZoomT dur={dur} inT={i > 0} outT={i < 5}>
              {navy[i] && <NavyBG />}
              {s}
            </ZoomT>
          </Sequence>
        );
      })}
      {TXT.map((t, i) => {
        const from = SC[i];
        const end = SC[i + 1];
        return (
          <React.Fragment key={i}>
            <Box start={from + 3} end={end} top={BOX_TOP} light>{t[0]}</Box>
            <Box start={from + BOX2[i]} end={end} bottom={BOX_BOTTOM} light={false} note={t[2]}>{t[1]}</Box>
          </React.Fragment>
        );
      })}
      {fr < 2 && <AbsoluteFill style={{background: '#000'}} />}
      {guias && (
        <AbsoluteFill style={{pointerEvents: 'none'}}>
          <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 1170, border: '3px dashed rgba(255,0,0,0.8)'}} />
          <div style={{position: 'absolute', left: 539, top: 0, width: 2, height: 1920, background: 'rgba(0,255,0,0.6)'}} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
