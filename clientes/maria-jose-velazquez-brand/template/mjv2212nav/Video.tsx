// MJV 22-12 carrusel de Navidad "Bingo del diciembre colombiano en Florida": 3 placas 4:5 con motion, música sin voz.
// Música: Mixkit 862 "Christmas Gifts", 110 BPM. fb(n) = cuadro del tiempo n. fijo = versión quieta (PNG).
import React from 'react';
import {AbsoluteFill, Easing, Img, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';

export const FPS = 30;
export const fb = (b: number) => Math.round(((b * 60) / 110) * FPS);
export const FR = [fb(16), fb(32), fb(25.5)];
const NAVY = '#0E1B3D', AZUL = '#1F3B8C', ARENA = '#F2E8DA', CORAL = '#F26B5B', BLANCO = '#FFFFFF';
const MON = 'Montserrat', PLA = 'Playfair Display';
const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const outC = Easing.out(Easing.cubic);

const h = delayRender('fuentes');
Promise.all(([[MON, 'Montserrat-Medium', '500', 'normal'], [MON, 'Montserrat-SemiBold', '600', 'normal'], [MON, 'Montserrat-Bold', '700', 'normal'],
  [MON, 'Montserrat-Black', '900', 'normal'], [PLA, 'PlayfairDisplay-600-italic', '600', 'italic']] as const)
  .map(([fam, f, weight, style]) => new FontFace(fam, `url(${staticFile(`fonts/${f}.ttf`)})`, {weight, style}).load().then((x) => document.fonts.add(x))))
  .then(() => continueRender(h));

const pop = (f: number, d: number, damping = 12, stiffness = 170) => Math.max(0, spring({frame: f - d, fps: FPS, config: {damping, stiffness, mass: 0.7}}));
const black: React.CSSProperties = {fontFamily: MON, fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 0.95};
const play: React.CSSProperties = {fontFamily: PLA, fontWeight: 600, fontStyle: 'italic', lineHeight: 1};
const SOMB = '0 3px 14px rgba(5,10,30,0.55)';

// ---------- entrada de un renglón: sube con desenfoque corto ----------
const Sube: React.FC<{f: number; d: number; style?: React.CSSProperties; children: React.ReactNode}> = ({f, d, style, children}) => {
  const p = interpolate(f, [d, d + 11], [0, 1], {...CL, easing: outC});
  return <div style={{...style, opacity: p, transform: `translateY(${(1 - p) * 46}px)`, filter: p < 0.99 ? `blur(${(1 - p) * 8}px)` : undefined}}>{children}</div>;
};

// ---------- guirnalda de luces que titila con el tiempo de la música ----------
const Guirnalda: React.FC<{f: number; y?: number; caida?: number}> = ({f, y = -6, caida = 44}) => {
  const tramos = 4, w = 1080 / tramos, luces = [];
  const beat = Math.floor((f / FPS) * (110 / 60));
  let d = `M0 ${y}`;
  for (let i = 0; i < tramos; i++) {
    d += ` Q${i * w + w / 2} ${y + caida * 2} ${(i + 1) * w} ${y}`;
    for (const t of [0.14, 0.38, 0.62, 0.86]) luces.push([i * w + t * w, y + 4 * caida * t * (1 - t)]);
  }
  return (
    <svg width={1080} height={160} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={d} stroke="#0A1430" strokeWidth={4} fill="none" />
      {luces.map(([x, yy], i) => {
        const on = (i + beat) % 2 === 0;
        const c = i % 3 === 0 ? CORAL : i % 3 === 1 ? ARENA : '#FFD9A0';
        return (
          <g key={i} transform={`translate(${x} ${yy})`} opacity={on ? 1 : 0.5}>
            {on && <circle cy={17} r={25} fill={c} opacity={0.2} />}
            <rect x={-5} y={-2} width={10} height={9} rx={2} fill="#0A1430" />
            <path d="M0 6 C11 9 12 22 0 31 C-12 22 -11 9 0 6Z" fill={c} />
          </g>
        );
      })}
    </svg>
  );
};

// ---------- bolilla de bingo ----------
const Bola: React.FC<{l: string; s: number; c: string}> = ({l, s, c}) => (
  <div style={{width: s, height: s, borderRadius: '50%', background: `radial-gradient(circle at 34% 26%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 30%), radial-gradient(circle at 50% 45%, ${c} 55%, rgba(0,0,0,0.35) 130%)`, backgroundColor: c,
    boxShadow: '0 14px 26px rgba(3,8,26,0.5), inset 0 -8px 16px rgba(0,0,0,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: s * 0.66, height: s * 0.66, borderRadius: '50%', background: BLANCO, boxShadow: 'inset 0 3px 6px rgba(14,27,61,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MON, fontWeight: 900, fontSize: s * 0.5, lineHeight: 1, color: NAVY}}>{l}</div>
  </div>
);

const Brillo: React.FC<{f: number; n?: number}> = ({f, n = 26}) => (
  <>
    {Array.from({length: n}, (_, i) => {
      const v = 0.5 + random(`v${i}`) * 0.9, s = 6 + random(`s${i}`) * 16;
      const y = ((random(`y${i}`) * 1500 + f * v) % 1500) - 80;
      return <div key={i} style={{position: 'absolute', left: random(`x${i}`) * 1080 + Math.sin(f * 0.02 + i) * 14, top: y, width: s, height: s, borderRadius: '50%', background: i % 4 ? ARENA : CORAL, opacity: 0.1 + 0.2 * random(`o${i}`), filter: `blur(${s * 0.16}px)`}} />;
    })}
  </>
);

// ======================= PLACA 1 — la foto de Navidad de Majo + BINGO en bolillas =======================
export const P1 = {bolas: [0, 1, 2, 3, 4].map((i) => 2 + i * 5), l1: fb(2), l2: fb(3), pie: fb(4.5)};
export const Placa1: React.FC<{fijo?: boolean}> = ({fijo}) => {
  const real = useCurrentFrame();
  const quieto = fijo || real === 0; // el cuadro 0 es la portada completa
  const f = quieto ? 500 : real;
  const z = fijo ? 1 : interpolate(real, [0, FR[0]], [1, 1.045], {easing: Easing.inOut(Easing.sin)});
  const col = [CORAL, AZUL, CORAL, AZUL, CORAL];
  return (
    <AbsoluteFill style={{background: NAVY, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 62%'}}>
        <Img src={staticFile('familia.jpg')} style={{position: 'absolute', left: -27, top: 262, width: 1350, height: 1350}} />
      </div>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${NAVY} 0px, ${NAVY} 292px, rgba(14,27,61,0.86) 350px, rgba(14,27,61,0.42) 420px, rgba(14,27,61,0) 500px)`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(14,27,61,0) 1050px, rgba(14,27,61,0.8) 1270px, rgba(14,27,61,0.92) 1350px)'}} />
      <Guirnalda f={real} caida={34} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 74, display: 'flex', justifyContent: 'center', gap: 16}}>
        {'BINGO'.split('').map((l, i) => {
          const p = quieto ? 1 : pop(f, P1.bolas[i], 9, 130);
          // cada compás, una ola de saltitos
          const t = real - fb(8) - i * 4, salto = fijo || t < 0 ? 0 : Math.max(0, Math.sin(((t % fb(4)) / 12) * Math.PI)) * (t % fb(4) < 12 ? 1 : 0);
          return <div key={l} style={{transform: `translateY(${(p - 1) * 330 - salto * 24}px) rotate(${(1 - p) * -200 + (i % 2 ? 5 : -5)}deg)`}}><Bola l={l} s={140} c={col[i]} /></div>;
        })}
      </div>
      <Sube f={f} d={P1.l1} style={{...black, position: 'absolute', left: 0, right: 0, top: 234, textAlign: 'center', fontSize: 65, color: BLANCO, textShadow: SOMB, whiteSpace: 'nowrap'}}>del diciembre colombiano</Sube>
      <Sube f={f} d={P1.l2} style={{...play, position: 'absolute', left: 0, right: 0, top: 296, textAlign: 'center', fontSize: 88, color: ARENA, textShadow: SOMB}}>en Florida</Sube>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 62, display: 'flex', justifyContent: 'center'}}>
        <div style={{transform: `scale(${quieto ? 1 : pop(f, P1.pie)})`, display: 'flex', alignItems: 'center', gap: 22, background: CORAL, borderRadius: 60, padding: '20px 24px 20px 42px', boxShadow: '0 14px 30px rgba(3,8,26,0.45)'}}>
          <span style={{fontFamily: MON, fontWeight: 600, fontSize: 42, letterSpacing: '-0.02em', color: NAVY, lineHeight: 1}}>Mira a ver <b style={{fontWeight: 900}}>cuántas te salen</b></span>
          <div style={{width: 58, height: 58, borderRadius: '50%', background: NAVY, display: 'grid', placeItems: 'center', transform: `translateX(${fijo ? 0 : 5 * Math.sin((real / fb(2)) * Math.PI * 2)}px)`}}>
            <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke={BLANCO} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ======================= PLACA 2 — el cartón =======================
// íconos en 48×48: s = trazo principal, C = coral
type Ic = (s: string) => React.ReactNode;
const C = CORAL;
const nota = (x: number, y: number, c: string, k = 1) => <g transform={`translate(${x} ${y}) scale(${k})`} stroke={c} fill="none"><path d="M0 9V0l7-2v9" /><circle cx={-2} cy={9.5} r={2} fill={c} /><circle cx={5} cy={7.500} r={2} fill={c} /></g>;
const ICONOS: Ic[] = [
  (s) => <><path d="M6 25h36c0 9-7 15-18 15S6 34 6 25z" stroke={s} /><circle cx="16" cy="18" r="5.500" stroke={C} /><circle cx="31" cy="18" r="5.500" stroke={C} /><circle cx="23.500" cy="11" r="5.500" stroke={C} /></>,
  (s) => <><rect x="5" y="12" width="10" height="25" rx="2" stroke={s} /><rect x="33" y="12" width="10" height="25" rx="2" stroke={s} /><path d="M15 14l4.500 3 4.500-3 4.500 3 4.500-3M15 35l4.500-3 4.500 3 4.500-3 4.500 3M19.500 17v15M24 14v21M28.500 17v15" stroke={C} /><path d="M10 18v0M10 24v0M10 30v0M38 18v0M38 24v0M38 30v0" stroke={s} strokeWidth={4} /></>,
  (s) => <><path d="M7 9h34v23H23l-8 8v-8H7z" stroke={s} /><path d="M24 27.500c-7-4.500-7-10.500-3.200-10.500 1.800 0 3.200 2 3.200 2s1.400-2 3.200-2c3.800 0 3.800 6-3.200 10.500z" stroke={C} fill={C} /></>,
  (s) => <><path d="M25 43c1-9 1-17-2-25" stroke={s} /><path d="M23 18C17 11 10 12 6 18M23 18c-7-1-12 4-12 11M23 18c0-8 7-12 13-10M23 18c8-4 16-1 18 6M23 18c6 1 11 6 10 13" stroke={s} /><g fill={C} stroke="none"><circle cx="6.500" cy="21" r="2.700" /><circle cx="11" cy="32" r="2.700" /><circle cx="37" cy="10" r="2.700" /><circle cx="41" cy="27" r="2.700" /><circle cx="33" cy="34" r="2.700" /></g></>,
  (s) => <><circle cx="17" cy="22" r="7" stroke={s} /><path d="M10 21c-2-9 3-13 7.500-13S26 12 24 21M5 42c0-8 5-11 12-11s12 3 12 11" stroke={s} /><path d="M33 13c0-6 9-6 9 0 0 4-4.500 4-4.500 8" stroke={C} strokeWidth={3.4} /><circle cx="37.500" cy="27" r="1.200" fill={C} stroke={C} /></>,
  (s) => <><rect x="5" y="9" width="38" height="15" rx="4" stroke={s} /><path d="M11 18.500h26" stroke={s} />{[14, 34].map((x) => <path key={x} d={`M${x} 29v13M${x - 5.6} 32.300l11.200 6.500M${x + 5.6} 32.300l-11.200 6.500`} stroke={C} />)}<path d="M24 29v7" stroke={C} /></>,
  (s) => <><rect x="13" y="5" width="22" height="38" rx="4.500" stroke={s} /><circle cx="24" cy="19" r="4.500" stroke={C} /><path d="M17 32c0-5 3-7 7-7s7 2 7 7" stroke={C} /><path d="M21.500 38h5" stroke={s} /></>,
  (s) => <><path d="M17 8l-11 6 4 8 4-2v20h20V20l4 2 4-8-11-6c-2 5-12 5-14 0z" stroke={s} /><path d="M24 21l1.800 4.200L30 27l-4.200 1.800L24 33l-1.800-4.200L18 27l4.200-1.800z" stroke={C} fill={C} /></>,
  (s) => <><path d="M11 14h26l-2 28H13z" stroke={s} /><path d="M15 14c0-10 18-10 18 0" stroke={s} /><rect x="16.500" y="27" width="8" height="8" rx="1.500" stroke={C} /><rect x="25" y="20" width="7.500" height="7.500" rx="1.500" stroke={C} transform="rotate(14 29 24)" /></>,
  (s) => <><circle cx="17" cy="9" r="4" stroke={s} /><path d="M17 14l1 12M18 26l-6 7v8M18 26l7 6 1 9M17 17l-8 3 2 6M17 17l9 1 6-5" stroke={s} />{nota(36, 25, C, 1.15)}</>,
  (s) => <><path d="M24 14c0-5 3-8 8-9" stroke={s} /><path d="M24 11c-3-4-9-5-12-2 2 5 8 6 12 2z" stroke={s} /><g stroke={C}><circle cx="15" cy="20" r="4.300" /><circle cx="24" cy="20" r="4.300" /><circle cx="33" cy="20" r="4.300" /><circle cx="19.500" cy="28" r="4.300" /><circle cx="28.500" cy="28" r="4.300" /><circle cx="24" cy="36.500" r="4.300" /></g></>,
  (s) => <><path d="M9 18h30v15c0 5-7 9-15 9S9 38 9 33z" stroke={s} /><path d="M9 24h30" stroke={s} strokeDasharray="3 4" /><g fill={C} stroke="none"><ellipse cx="16" cy="12" rx="3.600" ry="2.500" /><ellipse cx="25" cy="8" rx="3.600" ry="2.500" /><ellipse cx="32" cy="13" rx="3.600" ry="2.500" /></g></>,
  (s) => <><rect x="10" y="14" width="28" height="25" rx="3.500" stroke={s} /><path d="M18 14V6h12v8M18 14v25M30 14v25" stroke={s} /><circle cx="16" cy="42.500" r="2" fill={C} stroke={C} /><circle cx="32" cy="42.500" r="2" fill={C} stroke={C} /></>,
  (s) => <><circle cx="21" cy="26" r="15" stroke={s} /><path d="M13 23c1-2 4-2 5 0M24 23c1-2 4-2 5 0M15 35c3-4 9-4 12 0" stroke={s} /><path d="M29 27c3 4 3 7 0 7s-3-3 0-7z" fill={C} stroke={C} />{nota(39, 7, C, 0.95)}</>,
  (s) => <><rect x="6" y="10" width="36" height="32" rx="4" stroke={s} /><path d="M6 19h36M15 6v8M33 6v8" stroke={s} /><path d="M24 22.500l2.500 5 5.500.8-4 3.900 1 5.500-5-2.600-5 2.600 1-5.500-4-3.900 5.500-.8z" stroke={C} fill={C} /></>,
  (s) => <><path d="M9 22h30v13c0 4-3 6-6 6H15c-3 0-6-2-6-6zM4 26h5M39 26h5M7 22h34" stroke={s} /><path d="M17 16c-3-3 3-5 0-9M24 16c-3-3 3-5 0-9M31 16c-3-3 3-5 0-9" stroke={C} /></>,
];
const TXT = [
  'Natilla y\nbuñuelos en\nbermudas', 'Vallenato\nantes del\nmediodía', '“Allá sí\nse siente la\nNavidad”', 'Palmera\ncon luces',
  'La tía que\npregunta “¿y\npara cuándo?”', 'Aire a full\nel 24 de\ndiciembre', 'Videollamada\ncon Colombia', 'Estrenar ropa\npara quedarse\nen la casa',
  'El que dijo\n“llevo el\nhielo”', 'Bailar en\nla cocina', 'Doce uvas\nen doce\nsegundos', 'Lentejas en\nel bolsillo',
  'Maleta a\nla calle a\nmedianoche', 'Llorar con la\ncanción del\naño viejo', '“Este sí es\nmi año”', 'Sancocho\nel primero',
];
// las primeras 8 cada dos tiempos; las últimas 8, una por tiempo ("se vale hacer trampa")
export const MARCAS = TXT.map((_, i) => fb(i < 8 ? 4 + i * 2 : 20 + (i - 8)));
export const LLENO = fb(28);
const PX = 36, PY = 262, CW = 239, CH = 250, G = 10, PAD = 11;
const Celda: React.FC<{i: number; f: number}> = ({i, f}) => {
  const t = f - MARCAS[i];
  const m = interpolate(t, [0, 8], [0, 1], {...CL, easing: outC});
  const ck = pop(f, MARCAS[i] + 2, 10, 210);
  const late = t >= 0 && t < 12 ? Math.sin((t / 12) * Math.PI) * 0.06 : 0;
  const fin = f - LLENO - (i % 4) * 2 - Math.floor(i / 4) * 2;
  const ola = fin >= 0 && fin < 12 ? Math.sin((fin / 12) * Math.PI) * 0.05 : 0;
  const cara = (on: boolean) => (
    <div style={{position: 'absolute', inset: 0, background: on ? AZUL : BLANCO, clipPath: on ? `circle(${m * 180}px at 50% 42%)` : undefined}}>
      <div style={{position: 'absolute', left: 16, top: 14, fontFamily: MON, fontWeight: 900, fontSize: 27, lineHeight: 1, color: on ? ARENA : AZUL}}>{i + 1}</div>
      <svg width={98} height={98} viewBox="0 0 48 48" style={{position: 'absolute', left: (CW - 98) / 2, top: 24}} fill="none" strokeWidth={2.7} strokeLinecap="round" strokeLinejoin="round">{ICONOS[i](on ? BLANCO : AZUL)}</svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 130, height: 106, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', whiteSpace: 'pre', fontFamily: MON, fontWeight: 700, fontSize: 29, lineHeight: 1.08, letterSpacing: '-0.03em', color: on ? BLANCO : NAVY}}>{TXT[i]}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: PAD + (i % 4) * (CW + G), top: PAD + Math.floor(i / 4) * (CH + G), width: CW, height: CH, transform: `scale(${1 + late + ola})`, zIndex: late + ola > 0 ? 2 : 1}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', boxShadow: '0 3px 8px rgba(14,27,61,0.16)'}}>{cara(false)}{m > 0 && cara(true)}</div>
      {ck > 0.01 && (
        <div style={{position: 'absolute', right: 8, top: 8, width: 50, height: 50, borderRadius: '50%', background: CORAL, transform: `scale(${ck})`, display: 'grid', placeItems: 'center', boxShadow: '0 4px 10px rgba(3,8,26,0.35)'}}>
          <svg width={34} height={34} viewBox="0 0 40 40"><path d="M8 21 L17 30 L33 11" stroke={BLANCO} strokeWidth={6.500} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={40} strokeDashoffset={40 * (1 - interpolate(t, [4, 11], [0, 1], CL))} /></svg>
        </div>
      )}
    </div>
  );
};
const Confeti: React.FC<{f: number; d: number; n?: number}> = ({f, d, n = 90}) => {
  const t = f - d;
  if (t < 0) return null;
  return <>{Array.from({length: n}, (_, i) => {
    const lado = i % 2 ? 1 : -1, v = 14 + random(`cv${i}`) * 26, an = (38 + random(`ca${i}`) * 40) * (Math.PI / 180);
    const x = (lado > 0 ? -20 : 1100) + lado * v * Math.cos(an) * t * 0.95, y = 1180 - v * Math.sin(an) * 1.9 * t + 0.62 * t * t;
    const s = 12 + random(`cs${i}`) * 14;
    return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: i % 3 ? s * 0.5 : s, borderRadius: i % 3 ? 3 : '50%', background: [CORAL, ARENA, BLANCO, '#6E8DE6'][i % 4], transform: `rotate(${t * (6 + 14 * random(`cr${i}`)) * lado}deg) scaleY(${Math.cos(t * 0.2 + i)})`}} />;
  })}</>;
};
export const Placa2: React.FC<{fijo?: boolean}> = ({fijo}) => {
  const real = useCurrentFrame();
  const f = fijo ? -100 : real;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: NAVY}}>
      <Img src={staticFile('fondo.png')} style={{position: 'absolute', width: 1080, height: 1350}} />
      <Guirnalda f={real} caida={20} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 66, textAlign: 'center', color: BLANCO}}>
        <div style={{...black, fontSize: 66, whiteSpace: 'nowrap'}}>Marca <span style={{color: CORAL}}>lo que ya pasó</span></div>
        <div style={{...play, fontSize: 62, color: ARENA, marginTop: -2}}>en tu casa</div>
        <div style={{fontFamily: MON, fontWeight: 600, fontSize: 32, letterSpacing: '-0.02em', lineHeight: 1, marginTop: 14}}>Del 24 al 31. Se vale hacer trampa.</div>
      </div>
      <div style={{position: 'absolute', left: PX, top: PY, width: PAD * 2 + CW * 4 + G * 3, height: PAD * 2 + CH * 4 + G * 3, borderRadius: 28, background: ARENA, boxShadow: '0 22px 50px rgba(3,8,26,0.5)'}}>
        {TXT.map((_, i) => <Celda key={i} i={i} f={f} />)}
      </div>
      <Confeti f={f} d={LLENO} />
    </AbsoluteFill>
  );
};

// ======================= PLACA 3 — la Navidad sale de la maleta =======================
export const P3 = {eres: fb(1), cae: fb(2), abre: fb(3), palma: fb(4), luces: fb(5), uno: fb(4.5), feliz: fb(8), majo: fb(12), fin: fb(24)};
const Maleta: React.FC<{f: number}> = ({f}) => {
  const real0 = f;
  // ya está en el cuadro 0 y se sacude antes de abrirse
  const g0 = f - P3.cae, sac = g0 >= 0 && g0 < 16 ? Math.sin(g0 * 1.25) * 4 * (1 - g0 / 16) : 0;
  const g = f - P3.cae, reb = g > 0 && g < 14 ? Math.abs(Math.sin((g / 14) * Math.PI)) * -26 : 0;
  const ab = Math.min(1.08, pop(f, P3.abre, 11, 120));
  const tr = Math.min(1.06, pop(f, P3.palma, 13, 90));
  const beat = Math.floor((f / FPS) * (110 / 60));
  const hojas = [[-168, 1], [-146, 1.05], [-118, 0.98], [-88, 0.92], [-60, 0.98], [-32, 1.05], [-10, 1]];
  return (
    <svg width={760} height={560} viewBox="-380 -440 760 560" style={{position: 'absolute', left: 160, top: 268, overflow: 'visible', transform: `translateY(${reb}px) rotate(${sac}deg)`, transformOrigin: '50% 95%'}}>
      <ellipse cx={0} cy={106} rx={250} ry={14} fill="#060D22" opacity={0.55} />
      {/* tapa: se levanta detrás */}
      <g transform={`translate(0 -52) scale(1 ${ab})`}>
        <rect x={-200} y={-128} width={400} height={134} rx={24} fill="#16296A" />
        <rect x={-180} y={-110} width={360} height={116} rx={14} fill={ARENA} />
        <path d="M-180 -30 H180" stroke="#D9C8AF" strokeWidth={4} />
      </g>
      {/* palmera de Navidad */}
      <g transform={`translate(0 -40) scale(${tr})`}>
        <path d="M-15 20 C-12 -70 -8 -130 -2 -206 L16 -206 C14 -130 14 -70 21 20 Z" fill="#C9A98A" />
        {[-10, -44, -78, -112, -146, -178].map((y) => <path key={y} d={`M${-13 - y * 0.055} ${y} q16 9 ${28 + y * 0.03} 0`} stroke="#9C7C60" strokeWidth={4} fill="none" strokeLinecap="round" />)}
        <g transform="translate(7 -208)">
          {hojas.map(([a, k], i) => {
            const e = Math.min(1.05, pop(f, P3.palma + 7 + i * 2, 11, 130)), izq = a < -90;
            return (
              <g key={i} transform={`rotate(${a + Math.sin(f * 0.06 + i) * 1.6}) scale(${k * e} ${(izq ? -1 : 1) * k * e})`}>
                <path d="M0 0 C50 -34 120 -30 190 34 C126 12 60 22 0 0Z" fill={i % 2 ? '#4E8F78' : '#3C7A66'} />
                <path d="M4 -1 C60 -12 120 -4 176 26" stroke="#2A5A4B" strokeWidth={3} fill="none" />
                {[[70, 14], [124, 20], [180, 38]].map(([x, y], j) => {
                  const L = pop(f, P3.luces + i * 2 + j, 9, 220), on = (i + j + beat) % 2 === 0, c = (i + j) % 3 === 0 ? CORAL : (i + j) % 3 === 1 ? '#FFD9A0' : BLANCO;
                  return <g key={j} transform={`translate(${x} ${y}) scale(${L})`} opacity={on ? 1 : 0.65}>{on && <circle r={20} fill={c} opacity={0.25} />}<circle r={9} fill={c} /></g>;
                })}
              </g>
            );
          })}
          <g transform={`translate(0 -14) scale(${pop(f, P3.luces + 10, 8, 180) * (1 + (real0 >= P3.fin ? 0.35 * Math.exp(-(real0 - P3.fin) / 7) : 0))}) rotate(${Math.sin(f * 0.07) * 6})`}>
            <circle r={62} fill="#FFD9A0" opacity={0.18} />
            <path d="M0 -42 L11 -14 L41 -13 L17 5 L26 34 L0 17 L-26 34 L-17 5 L-41 -13 L-11 -14Z" fill={CORAL} stroke={ARENA} strokeWidth={5} strokeLinejoin="round" />
          </g>
        </g>
      </g>
      {/* cuerpo */}
      <rect x={-210} y={-54} width={420} height={154} rx={26} fill="#2F50B4" />
      <rect x={-210} y={-54} width={420} height={22} rx={11} fill="#4166D2" />
      <rect x={-150} y={-54} width={34} height={154} fill={CORAL} /><rect x={116} y={-54} width={34} height={154} fill={CORAL} />
      <rect x={-158} y={2} width={50} height={32} rx={6} fill={ARENA} /><rect x={108} y={2} width={50} height={32} rx={6} fill={ARENA} />
      <path d="M-46 24 v-14 q0 -14 14 -14 h64 q14 0 14 14 v14" stroke={ARENA} strokeWidth={11} fill="none" strokeLinecap="round" />
    </svg>
  );
};
export const Placa3: React.FC<{fijo?: boolean}> = ({fijo}) => {
  const real = useCurrentFrame();
  const f = fijo ? P3.fin - 20 : real;
  const c: React.CSSProperties = {position: 'absolute', left: 0, right: 0, textAlign: 'center', whiteSpace: 'nowrap'};
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: NAVY}}>
      <Img src={staticFile('fondo.png')} style={{position: 'absolute', width: 1080, height: 1350}} />
      <Brillo f={real} />
      <Guirnalda f={real} caida={20} />
      <div style={{...c, ...black, top: 84, fontSize: 84, color: BLANCO}}>¿Llenaste <span style={{color: CORAL}}>el cartón?</span></div>
      <Sube f={f} d={P3.eres} style={{...c, ...play, top: 176, fontSize: 58, color: ARENA}}>O sea, eres de los míos...</Sube>
      <Maleta f={f} />
      <Sube f={f} d={P3.uno} style={{...c, top: 846, fontFamily: MON, fontWeight: 600, fontSize: 43, lineHeight: 1.12, letterSpacing: '-0.02em', color: BLANCO}}>Uno se trae la Navidad en la maleta<br />y la arma donde le toque.</Sube>
      <Sube f={f} d={P3.feliz} style={{...c, ...black, top: 980, fontSize: 98, color: CORAL}}>Feliz Navidad</Sube>
      <Sube f={f} d={P3.feliz + fb(1)} style={{...c, ...black, top: 1082, fontSize: 58, color: BLANCO}}>y un 2027 next level.</Sube>
      <div style={{...c, ...play, top: 1170, fontSize: 122, color: ARENA, clipPath: `inset(-20px ${100 - interpolate(f, [P3.majo, P3.majo + 20], [30, 72], CL)}% -40px 0)`}}>Majo</div>
      <Confeti f={fijo ? -1 : f} d={P3.feliz} n={70} />
    </AbsoluteFill>
  );
};
