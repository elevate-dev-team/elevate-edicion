// ARO 15-12 GRÁFICO "Cuidado con las compras de diciembre" — video gráfico sin voz (música + SFX), 6 escenas.
// Sistema de texto de los loops ARO: caja blanca arriba (texto navy) + caja navy abajo (texto blanco),
// que entran con desenfoque y una barra que destapa el texto. Escena 1 = clip de IA; 2–6 = motion sobre fondo navy.
// Escenas cortadas en la grilla de Evergreen (105 BPM, período 0,5715 s); el video termina en el corte seco del tema.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, Easing, Sequence, random, spring, useVideoConfig} from 'remotion';

export const FPS = 25;
const P = 0.5715;
const fb = (b: number) => Math.round(2 + b * P * FPS);
// límites de escena en tiempos de la música desde el arranque (beat 152 del tema = frame 2)
export const SC = [0, 7, 15, 21, 28, 37, 42].map(fb); // [2,102,216,302,402,531,602]
export const ARO1512_FRAMES = SC[6] + 16;
export const MUSIC_FROM = 86.885 - 2 / FPS; // segundo del tema en el frame 0

const NAVY_BOX = '#224A81';
const NAVY_TXT = '#26447F';
const WHITE_BOX = '#F3F5F9';
const NAVY = '#2A3C54';
const AZUL = '#2D508F';
const GOLD = '#CD9C38';
const GOLD_HI = '#E2B85A';
const GREEN = '#2FA866';
const RED = '#D9534F';

const fontCss = `
@font-face{font-family:'MontB';src:url('${staticFile('fonts/Montserrat-Bold.ttf')}');}
@font-face{font-family:'MontXB';src:url('${staticFile('fonts/Montserrat-ExtraBold.ttf')}');}
@font-face{font-family:'MontBk';src:url('${staticFile('fonts/Montserrat-Black.ttf')}');}
@font-face{font-family:'MontSB';src:url('${staticFile('fonts/Montserrat-SemiBold.ttf')}');}
@font-face{font-family:'MontM';src:url('${staticFile('fonts/Montserrat-Medium.ttf')}');}
`;

const ease = Easing.bezier(0.6, 0, 0.2, 1);
const outC = Easing.out(Easing.cubic);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---------- Caja de texto (sistema loops ARO), centrada en x = 540 ----------
type BoxProps = {start: number; end?: number; top?: number; bottom?: number; light: boolean; size?: number; children: React.ReactNode};
const Box: React.FC<BoxProps> = ({start, end, top, bottom, light, size = 56, children}) => {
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
          <div
            style={{
              fontFamily: 'MontB',
              fontSize: size,
              lineHeight: `${Math.round(size * 0.95)}px`,
              letterSpacing: '-0.05em',
              color: fg,
              visibility: f >= 7 ? 'visible' : 'hidden',
              whiteSpace: 'pre',
            }}
          >
            {children}
          </div>
          {f >= 3 && shrink < 1 && (
            <div style={{position: 'absolute', top: -6, bottom: -6, left: `${shrink * 100}%`, width: `${Math.max(0, grow - shrink) * 100}%`, background: bar}} />
          )}
        </div>
      </div>
    </div>
  );
};

// ---------- Fondo navy con bokeh dorado (escenas 2–6) ----------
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

// ---------- Transición zoom-blur en los cambios de escena (sobre la imagen, no sobre las cajas) ----------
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
    const k = interpolate(f, [dur - 3, dur], [0, 1], {...cl, easing: Easing.in(Easing.cubic)});
    s = 1 + 0.18 * k;
    b = 14 * k;
  }
  return <AbsoluteFill style={{transform: `scale(${s})`, filter: b > 0.01 ? `blur(${b}px)` : undefined}}>{children}</AbsoluteFill>;
};

// pop con rebote
const usePop = (start: number, d = 1) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - start, fps, config: {damping: 11, stiffness: 170, mass: 0.7}, durationInFrames: 18 * d});
};

// ---------- Tarjeta de crédito genérica ----------
const Tarjeta: React.FC<{w?: number}> = ({w = 290}) => {
  const h = w * 0.63;
  return (
    <div style={{width: w, height: h, borderRadius: w * 0.07, position: 'relative', overflow: 'hidden', background: `linear-gradient(135deg, #3A63AD 0%, ${AZUL} 40%, #172A4A 100%)`, boxShadow: '0 14px 30px rgba(0,0,0,0.45)'}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0) 35%, rgba(255,255,255,0.18) 48%, rgba(255,255,255,0) 60%)'}} />
      <div style={{position: 'absolute', left: w * 0.1, top: h * 0.3, width: w * 0.16, height: h * 0.22, borderRadius: 6, background: `linear-gradient(135deg, #F2D27A, ${GOLD} 60%, #A87C24)`}} />
      <div style={{position: 'absolute', left: w * 0.1, bottom: h * 0.16, fontFamily: 'MontB', fontSize: w * 0.075, color: 'rgba(255,255,255,0.85)', letterSpacing: '0.12em'}}>•••• •••• ••••</div>
      <div style={{position: 'absolute', right: w * 0.08, top: h * 0.12, width: w * 0.18, height: w * 0.11}}>
        <div style={{position: 'absolute', left: 0, width: w * 0.11, height: w * 0.11, borderRadius: '50%', background: GOLD, opacity: 0.9}} />
        <div style={{position: 'absolute', right: 0, width: w * 0.11, height: w * 0.11, borderRadius: '50%', background: '#F3F5F9', opacity: 0.55}} />
      </div>
    </div>
  );
};

// ---------- Calendario de enero 2027 (lunes primero: el 1 cae viernes) ----------
type Mark = {day: number; color: string; start: number; fill?: number; dim?: number};
const Calendario: React.FC<{marks: Mark[]; w?: number}> = ({marks, w = 560}) => {
  const f = useCurrentFrame();
  const cell = (w - 56) / 7;
  const rowH = cell * 0.86;
  const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const off = 4;
  return (
    <div style={{width: w, borderRadius: 30, background: '#F7F8FB', boxShadow: '0 22px 50px rgba(0,0,0,0.45)', overflow: 'hidden', position: 'relative'}}>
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
          {new Array(31).fill(0).map((_, i) => {
            const idx = i + off;
            const c = idx % 7;
            const r = Math.floor(idx / 7);
            const day = i + 1;
            const m = marks.find((mm) => mm.day === day);
            let ring = null;
            let col = NAVY;
            if (m) {
              const p = interpolate(f - m.start, [0, 10], [0, 1], {...cl, easing: outC});
              const fill = m.fill !== undefined ? interpolate(f - m.fill, [0, 5], [0, 1], cl) : 0;
              const dim = m.dim !== undefined ? interpolate(f - m.dim, [0, 6], [0, 1], cl) : 0;
              const R = rowH * 0.46;
              const circ = 2 * Math.PI * R;
              const ringCol = dim > 0 ? `rgba(150,160,178,${1 - dim * 0.4})` : m.color;
              const glow = fill * (1 - dim);
              col = fill > 0.5 && dim < 0.5 ? '#fff' : dim > 0.5 ? '#A9B2C3' : NAVY;
              ring = (
                <svg width={R * 2 + 12} height={R * 2 + 12} style={{position: 'absolute', left: c * cell + cell / 2 - R - 6, top: r * rowH + rowH / 2 - R - 6, overflow: 'visible'}}>
                  <circle cx={R + 6} cy={R + 6} r={R} fill={m.color} opacity={glow} style={{filter: glow > 0 ? `drop-shadow(0 0 ${12 * glow}px ${m.color})` : undefined}} />
                  <circle cx={R + 6} cy={R + 6} r={R} fill="none" stroke={ringCol} strokeWidth={6} strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - p)} transform={`rotate(-90 ${R + 6} ${R + 6})`} />
                </svg>
              );
            }
            return (
              <React.Fragment key={i}>
                {ring}
                <div style={{position: 'absolute', left: c * cell, top: r * rowH, width: cell, height: rowH, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: m ? 'MontXB' : 'MontSB', fontSize: 28, color: col}}>{day}</div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ---------- Sobre "REPORTE DE CRÉDITO" ----------
const Sobre: React.FC<{w?: number; pulse?: number}> = ({w = 260, pulse = 0}) => {
  const h = w * 0.68;
  return (
    <div style={{width: w, height: h, position: 'relative', transform: `scale(${1 + pulse * 0.08})`}}>
      <svg width={w} height={h} style={{position: 'absolute', inset: 0, filter: 'drop-shadow(0 14px 24px rgba(0,0,0,0.45))'}}>
        <rect x={0} y={0} width={w} height={h} rx={16} fill="#F7F8FB" />
        <path d={`M8 10 L${w / 2} ${h * 0.5} L${w - 8} 10`} fill="none" stroke="#C9D1DE" strokeWidth={5} strokeLinejoin="round" />
        <path d={`M8 ${h - 8} L${w * 0.38} ${h * 0.55} M${w - 8} ${h - 8} L${w * 0.62} ${h * 0.55}`} stroke="#DCE2EB" strokeWidth={4} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.56, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: NAVY_BOX, color: '#fff', fontFamily: 'MontXB', fontSize: w * 0.075, lineHeight: 1.05, padding: '7px 12px', borderRadius: 8, textAlign: 'center', letterSpacing: '-0.01em'}}>REPORTE<br />DE CRÉDITO</div>
      </div>
    </div>
  );
};

// ---------- Velocímetro de puntaje (sin números) ----------
const Gauge: React.FC<{angle: number; w?: number}> = ({angle, w = 600}) => {
  // angle: 0 = izquierda (bajo), 1 = derecha (alto)
  const R = w * 0.4;
  const cx = w / 2;
  const cy = R + 40;
  const sw = w * 0.09;
  const segs = [RED, '#E8743D', '#E8A33D', GOLD_HI, '#8BC34A', GREEN];
  const arc = (a0: number, a1: number) => {
    const p = (a: number) => [cx - R * Math.cos(Math.PI * a), cy - R * Math.sin(Math.PI * a)];
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    return `M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}`;
  };
  const ang = Math.PI * angle;
  const nl = R * 0.86;
  const nx = cx - nl * Math.cos(ang);
  const ny = cy - nl * Math.sin(ang);
  return (
    <svg width={w} height={cy + 50} style={{overflow: 'visible', filter: 'drop-shadow(0 16px 30px rgba(0,0,0,0.45))'}}>
      <path d={arc(0, 1)} stroke="rgba(255,255,255,0.10)" strokeWidth={sw + 22} fill="none" strokeLinecap="round" />
      {segs.map((c, i) => (
        <path key={i} d={arc(i / segs.length + (i ? 0.006 : 0), (i + 1) / segs.length - (i < segs.length - 1 ? 0.006 : 0))} stroke={c} strokeWidth={sw} fill="none" strokeLinecap={i === 0 || i === segs.length - 1 ? 'round' : 'butt'} />
      ))}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#F7F8FB" strokeWidth={16} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={30} fill={GOLD} stroke="#F7F8FB" strokeWidth={6} />
    </svg>
  );
};

// ---------- Lupa ----------
const Lupa: React.FC<{size?: number}> = ({size = 170}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible', filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.5))'}}>
    <line x1={64} y1={64} x2={92} y2={92} stroke={GOLD} strokeWidth={12} strokeLinecap="round" />
    <circle cx={40} cy={40} r={30} fill="rgba(255,255,255,0.18)" stroke="#F7F8FB" strokeWidth={8} />
    <path d="M24 32 Q30 22 42 20" stroke="rgba(255,255,255,0.7)" strokeWidth={5} fill="none" strokeLinecap="round" />
  </svg>
);

// ======================= ESCENAS =======================
const LEN = SC.slice(1).map((v, i) => v - SC[i]);

// Escena 1 — clip de IA: tarjeta en el lector con bolsas de regalo
const Esc1: React.FC<{hasClip: boolean}> = ({hasClip}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, LEN[0]], [1.0, 1.06]);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#111'}}>
      {hasClip ? (
        <OffthreadVideo src={staticFile('bg1.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`}} />
      ) : (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', color: '#666', fontFamily: 'MontXB', fontSize: 60}}>CLIP KLING</AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// Escena 2 — calendario de enero con un día marcado; flecha de la tarjeta al sobre "REPORTE DE CRÉDITO"
const Esc2: React.FC = () => {
  const f = useCurrentFrame();
  const cal = usePop(0);
  const card = interpolate(f, [22, 32], [0, 1], {...cl, easing: outC});
  const arrow = interpolate(f, [34, 48], [0, 1], {...cl, easing: ease});
  const env = usePop(44);
  const pulse = interpolate(f, [52, 56, 62], [0, 1, 0], cl);
  // flecha: de la tarjeta (derecha, x≈455) al sobre (izquierda, x≈635), arqueada hacia arriba
  const path = 'M 462 1085 C 500 980, 600 980, 628 1060';
  const len = 260;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 545, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${0.85 + 0.15 * cal})`, opacity: Math.min(1, cal * 1.6)}}>
        <Calendario w={500} marks={[{day: 8, color: GOLD, start: 10}]} />
      </div>
      <div style={{position: 'absolute', left: 175, top: 1010, opacity: card, transform: `translateX(${(1 - card) * -120}px) rotate(${-6 + (1 - card) * -10}deg)`}}>
        <Tarjeta w={280} />
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={path} fill="none" stroke={GOLD_HI} strokeWidth={9} strokeLinecap="round" strokeDasharray={`${len}`} strokeDashoffset={len * (1 - arrow)} />
        {arrow > 0.92 && <path d="M 608 1046 L 632 1066 L 640 1036" fill="none" stroke={GOLD_HI} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      <div style={{position: 'absolute', left: 640, top: 1005, transform: `scale(${env})`, transformOrigin: '50% 50%'}}>
        <Sobre w={260} pulse={pulse} />
      </div>
    </AbsoluteFill>
  );
};

// Escena 3 — una mano paga la tarjeta (celular), pero en el reporte la barra de crédito usado sigue alta
const Esc3: React.FC = () => {
  const f = useCurrentFrame();
  const phone = usePop(0);
  const rep = usePop(6);
  const bar = interpolate(f, [8, 22], [0, 0.88], {...cl, easing: outC});
  const handIn = interpolate(f, [10, 22], [0, 1], {...cl, easing: outC});
  const press = interpolate(f, [24, 27, 31], [0, 1, 0], cl);
  const paid = f >= 27;
  const ripple = interpolate(f, [27, 40], [0, 1], cl);
  const handOut = interpolate(f, [36, 46], [0, 1], {...cl, easing: Easing.in(Easing.cubic)});
  const stamp = usePop(52);
  const shake = f >= 30 && f < 42 ? Math.sin((f - 30) * 2.2) * 4 * (1 - (f - 30) / 12) : 0;
  return (
    <AbsoluteFill>
      {/* celular */}
      <div style={{position: 'absolute', left: 190, top: 590, width: 300, height: 580, borderRadius: 46, background: '#0E1A2E', padding: 14, boxShadow: '0 24px 50px rgba(0,0,0,0.5), inset 0 0 0 2px rgba(255,255,255,0.12)', transform: `scale(${0.85 + 0.15 * phone})`, opacity: Math.min(1, phone * 1.6)}}>
        <div style={{width: '100%', height: '100%', borderRadius: 34, background: '#F7F8FB', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{width: 90, height: 22, borderRadius: 11, background: '#0E1A2E', marginTop: 10}} />
          <div style={{fontFamily: 'MontXB', fontSize: 26, color: NAVY, marginTop: 34, letterSpacing: '-0.02em'}}>Mi tarjeta</div>
          <div style={{marginTop: 20}}><Tarjeta w={220} /></div>
          <div style={{marginTop: 56, position: 'relative'}}>
            <div style={{width: 220, height: 70, borderRadius: 35, background: paid ? GREEN : AZUL, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'MontXB', fontSize: 25, color: '#fff', transform: `scale(${1 - press * 0.07})`, boxShadow: paid ? `0 0 ${24 * (1 - ripple * 0.5)}px ${GREEN}` : 'none'}}>
              {paid ? 'PAGADA ✓' : 'PAGAR SALDO'}
            </div>
            {ripple > 0 && ripple < 1 && <div style={{position: 'absolute', left: 110 - 140 * ripple, top: 35 - 140 * ripple, width: 280 * ripple, height: 280 * ripple, borderRadius: '50%', border: `4px solid ${GREEN}`, opacity: 1 - ripple}} />}
          </div>
        </div>
      </div>
      {/* mano */}
      <div style={{position: 'absolute', left: 300, top: 1040 + (1 - handIn) * 320 + handOut * 360 + press * 12, fontSize: 130, opacity: handIn * (1 - handOut), lineHeight: 1}}>👆</div>
      {/* reporte */}
      <div style={{position: 'absolute', left: 540, top: 690, width: 360, borderRadius: 26, background: '#F7F8FB', padding: '26px 28px 30px', boxShadow: '0 24px 50px rgba(0,0,0,0.5)', transform: `scale(${0.85 + 0.15 * rep}) translateX(${shake}px)`, opacity: Math.min(1, rep * 1.6)}}>
        <div style={{fontFamily: 'MontXB', fontSize: 27, color: NAVY_TXT, lineHeight: 1.0, letterSpacing: '-0.02em'}}>REPORTE<br />DE CRÉDITO</div>
        <div style={{height: 3, background: '#DCE2EB', margin: '18px 0 20px'}} />
        <div style={{fontFamily: 'MontB', fontSize: 23, color: '#6B7890'}}>Crédito usado</div>
        <div style={{marginTop: 12, height: 40, borderRadius: 20, background: '#E3E8F0', overflow: 'hidden'}}>
          <div style={{width: `${bar * 100}%`, height: '100%', borderRadius: 20, background: `linear-gradient(90deg, ${GOLD_HI}, #E8743D 60%, ${RED})`}} />
        </div>
        <div style={{display: 'flex', gap: 10, marginTop: 22}}>
          {[0.9, 0.7, 0.8].map((w, i) => (
            <div key={i} style={{height: 12, flex: w, borderRadius: 6, background: '#E3E8F0'}} />
          ))}
        </div>
        <div style={{height: 12, width: '60%', borderRadius: 6, background: '#E3E8F0', marginTop: 12}} />
        {f >= 52 && (
          <div style={{position: 'absolute', right: -14, bottom: -26, transform: `rotate(-10deg) scale(${2 - stamp})`, opacity: Math.min(1, stamp * 1.5), border: `5px solid ${RED}`, color: RED, fontFamily: 'MontBk', fontSize: 30, padding: '6px 14px', borderRadius: 10, background: 'rgba(247,248,251,0.92)'}}>REPORTADO</div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// Escena 4 — el prestamista revisa (lupa) y la aguja del puntaje baja un poco. Sin números.
const Esc4: React.FC = () => {
  const f = useCurrentFrame();
  const g = usePop(0);
  const lupaIn = interpolate(f, [8, 20], [0, 1], {...cl, easing: outC});
  const lupaX = interpolate(f, [8, 20, 34], [-200, 330, 470], {...cl, easing: Easing.inOut(Easing.cubic)});
  const lupaOut = interpolate(f, [42, 50], [0, 1], cl);
  // aguja: arranca en 0,74 (verde) y baja a 0,56 con un pequeño rebote
  const drop = spring({frame: f - 38, fps: FPS, config: {damping: 9, stiffness: 120, mass: 0.8}});
  const angle = 0.74 - 0.18 * drop;
  const arrowIn = usePop(44);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 620, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${0.85 + 0.15 * g})`, opacity: Math.min(1, g * 1.6)}}>
        <Gauge angle={angle} w={620} />
      </div>
      <div style={{position: 'absolute', top: 1010, left: 0, right: 0, textAlign: 'center', fontFamily: 'MontXB', fontSize: 34, color: '#F7F8FB', letterSpacing: '0.06em', opacity: Math.min(1, g * 1.4)}}>PUNTAJE DE CRÉDITO</div>
      <div style={{position: 'absolute', left: lupaX, top: 700, opacity: lupaIn * (1 - lupaOut), transform: `rotate(${interpolate(f, [8, 34], [-15, 8], cl)}deg)`}}>
        <Lupa size={180} />
      </div>
      {f >= 44 && (
        <div style={{position: 'absolute', left: 596, top: 852, transform: `scale(${arrowIn}) translateY(${(1 - arrowIn) * -20}px)`, width: 76, height: 76, borderRadius: 38, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(0,0,0,0.4)'}}>
          <svg width={40} height={40} viewBox="0 0 40 40"><path d="M20 6 V32 M9 22 L20 33 L31 22" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Escena 5 — dos fechas: "CIERRE" se enciende en verde y "VENCIMIENTO" se apaga
export const S5 = {rings: 10, cierre: 50, venc: 64};
const Esc5: React.FC = () => {
  const f = useCurrentFrame();
  const cal = usePop(0);
  const pills = usePop(14);
  const on = interpolate(f, [S5.cierre, S5.cierre + 5], [0, 1], cl);
  const off = interpolate(f, [S5.venc, S5.venc + 6], [0, 1], cl);
  const pop = usePop(S5.cierre);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 520, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${0.85 + 0.15 * cal})`, opacity: Math.min(1, cal * 1.6)}}>
        <Calendario w={520} marks={[{day: 8, color: GREEN, start: S5.rings, fill: S5.cierre}, {day: 29, color: AZUL, start: S5.rings + 4, dim: S5.venc}]} />
      </div>
      <div style={{position: 'absolute', top: 1040, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 22, opacity: Math.min(1, pills * 1.5), transform: `translateY(${(1 - pills) * 30}px)`}}>
        <div style={{padding: '16px 28px', borderRadius: 40, fontFamily: 'MontXB', fontSize: 34, color: '#fff', background: on > 0 ? `rgba(47,168,102,${0.25 + 0.75 * on})` : 'rgba(255,255,255,0.12)', border: `3px solid ${on > 0 ? GREEN : 'rgba(255,255,255,0.35)'}`, boxShadow: on > 0 ? `0 0 ${34 * on}px rgba(47,168,102,0.85)` : 'none', transform: `scale(${1 + 0.08 * Math.sin(Math.min(1, pop) * Math.PI)})`}}>
          {on > 0.5 ? '✓ ' : ''}CIERRE
        </div>
        <div style={{padding: '16px 28px', borderRadius: 40, fontFamily: 'MontXB', fontSize: 34, color: `rgba(255,255,255,${1 - 0.6 * off})`, background: `rgba(255,255,255,${0.12 - 0.08 * off})`, border: `3px solid rgba(255,255,255,${0.35 - 0.2 * off})`, textDecoration: off > 0.5 ? 'line-through' : 'none', textDecorationThickness: 4}}>
          VENCIMIENTO
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Escena 6 — CTA: revisamos tu crédito (la aguja vuelve a subir) + burbuja de chat escribiendo
const Esc6: React.FC = () => {
  const f = useCurrentFrame();
  const g = usePop(0);
  const up = spring({frame: f - 14, fps: FPS, config: {damping: 12, stiffness: 90}});
  const angle = 0.56 + 0.26 * up;
  const bub = usePop(6);
  const check = usePop(30);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 600, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${0.85 + 0.15 * g})`, opacity: Math.min(1, g * 1.6)}}>
        <Gauge angle={angle} w={480} />
      </div>
      {f >= 30 && (
        <div style={{position: 'absolute', left: 540 + 150, top: 640, transform: `scale(${check})`, width: 84, height: 84, borderRadius: 42, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px rgba(47,168,102,0.8)'}}>
          <svg width={46} height={46} viewBox="0 0 40 40"><path d="M8 21 L17 30 L33 11" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      )}
      <div style={{position: 'absolute', top: 930, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${bub})`, transformOrigin: '50% 100%'}}>
        <div style={{position: 'relative', width: 240, height: 110, borderRadius: 55, background: '#F7F8FB', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, boxShadow: '0 18px 36px rgba(0,0,0,0.45)'}}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{width: 26, height: 26, borderRadius: 13, background: AZUL, transform: `translateY(${Math.sin((f - i * 4) * 0.45) * 8}px)`, opacity: 0.6 + 0.4 * Math.max(0, Math.sin((f - i * 4) * 0.45))}} />
          ))}
          <svg width={44} height={40} style={{position: 'absolute', left: 34, bottom: -24}}><path d="M0 0 L44 0 L6 36 Z" fill="#F7F8FB" /></svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ======================= COMPOSICIÓN =======================
const TXT = [
  ['Si vas a comprar casa\nen 2027,', 'cuidado con las\ncompras de diciembre...'],
  ['Tu tarjeta le reporta\nel saldo a las agencias\nde crédito,', 'en general cuando cierra\ntu estado de cuenta.'],
  ['Aunque después la\npagues completa,', 'ese saldo ya\nquedó reportado.'],
  ['Si el prestamista revisa\ntu crédito justo ahí,', 'tu puntaje puede\nsalir más bajo.'],
  ['Si vas a pedir tu\npréstamo a principios\nde año,', 'paga antes de la fecha\nde cierre, no de la\nde vencimiento.'],
  ['Escríbeme y revisamos\ntu crédito', 'antes de que lo mire\nel prestamista.'],
];
// cuándo entra la caja de abajo en cada escena (frames desde el inicio de la escena)
export const BOX2 = [30, 50, 46, 40, 46, 22];
const BOX_TOP = 290;
const BOX_BOTTOM = 500; // borde inferior de la caja navy en y = 1420

export const ARO1512: React.FC<{hasClip?: boolean; still?: boolean; guias?: boolean}> = ({hasClip = false, still, guias}) => {
  const fr = useCurrentFrame();
  if (still) {
    return (
      <AbsoluteFill style={{background: '#000'}}>
        <style>{fontCss}</style>
        <Sequence from={-60}><Esc1 hasClip={hasClip} /></Sequence>
        <Box start={-40} top={BOX_TOP} light>{TXT[0][0]}</Box>
        <Box start={-40} bottom={BOX_BOTTOM} light={false}>{TXT[0][1]}</Box>
      </AbsoluteFill>
    );
  }
  const scenes = [<Esc1 hasClip={hasClip} />, <Esc2 />, <Esc3 />, <Esc4 />, <Esc5 />, <Esc6 />];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <style>{fontCss}</style>
      {fr >= SC[1] - 3 && <NavyBG />}
      {scenes.map((s, i) => {
        const from = SC[i];
        const dur = (i === 5 ? ARO1512_FRAMES : SC[i + 1]) - from;
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            <ZoomT dur={dur} inT={i > 0} outT={i < 5}>{s}</ZoomT>
          </Sequence>
        );
      })}
      {TXT.map((t, i) => {
        const from = SC[i];
        const end = i === 5 ? undefined : SC[i + 1];
        return (
          <React.Fragment key={i}>
            <Box start={from + 3} end={end} top={BOX_TOP} light>{t[0]}</Box>
            <Box start={from + BOX2[i]} end={end} bottom={BOX_BOTTOM} light={false}>{t[1]}</Box>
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
