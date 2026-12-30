// ISM 13-01 VIDEO GRÁFICO "¿Perdiste una casa o pasaste por una bancarrota?" — 100 % edición, música sin voz, 6 escenas con el sobreimpreso del guion. Sin Kling.
// Sistema de cajas de los gráficos del 17-12 y 22-12. Escena 1: foto IA de Canva (MAHfO3bZt4M). El resto es motion propio.
// Música: Mixkit 1190 "Dude", 100,15 BPM (período 0,5991 s); su golpe final (104,791 s) cae en el tiempo 40 del video.
import React from 'react';
import {AbsoluteFill, Img, Sequence, continueRender, delayRender, staticFile, useCurrentFrame, interpolate, Easing, spring} from 'remotion';
import {Logos} from '../ism/Logos';

export const FPS = 30;
const P = 0.5991;
export const fb = (b: number) => Math.round(b * P * FPS);
const SCB = [0, 7, 12.5, 19, 28, 35];
export const HIT = fb(40);
export const SC = [...SCB.map(fb), HIT + 27];
export const ISM1301_FRAMES = SC[6];

const AZUL = '#073FA7', CELESTE = '#CDE5F4', DORADO = '#E2A407', CREMA = '#F3E3A9', HUESO = '#F5F5F0', NAVY = '#04245F';
const MON = 'Montserrat', BOD = 'Bodoni URW';
const GLOW = '0 0 6px rgba(226,164,7,0.95), 0 0 18px rgba(226,164,7,0.75), 0 0 34px rgba(226,164,7,0.4)';
const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const outC = Easing.out(Easing.cubic);
const inC = Easing.in(Easing.cubic);

const FONTS: [string, string, string, string][] = [
  [MON, 'Montserrat-Medium.ttf', '500', 'normal'], [MON, 'Montserrat-SemiBold.ttf', '600', 'normal'],
  [MON, 'Montserrat-Bold.ttf', '700', 'normal'], [MON, 'Montserrat-ExtraBold.ttf', '800', 'normal'], [MON, 'Montserrat-Black.ttf', '900', 'normal'],
  [MON, 'Montserrat-BlackItalic.ttf', '900', 'italic'], [MON, 'Montserrat-BoldItalic.ttf', '700', 'italic'],
  [BOD, 'BodoniURW-BolObl.otf', '700', 'italic'], [BOD, 'BodoniURW-Bol.otf', '700', 'normal'], [BOD, 'BodoniURW-RegObl.otf', '400', 'italic'],
];
const fontHandle = delayRender('fuentes');
Promise.all(FONTS.map(([fam, file, weight, style]) =>
  new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {weight, style}).load().then((ff) => document.fonts.add(ff))))
  .then(() => continueRender(fontHandle));

const pop = (g: number, d: number, damping = 11, stiffness = 170) =>
  Math.max(0, spring({frame: g - d, fps: FPS, config: {damping, stiffness, mass: 0.7}}));

// ---------- texto con *clave* en Black Italic ----------
const Rich: React.FC<{t: string; key2: string}> = ({t, key2}) => (
  <>
    {t.split('*').map((s, i) => (i % 2 ? <span key={i} style={{fontWeight: 900, fontStyle: 'italic', color: key2}}>{s}</span> : <span key={i}>{s}</span>))}
  </>
);

// ---------- Caja (celeste arriba / azul abajo), centrada en x = 540; la barra dorada la destapa ----------
type BoxProps = {start: number; end: number; top?: number; bottom?: number; light: boolean; size?: number; children: string};
const Box: React.FC<BoxProps> = ({start, end, top, bottom, light, size = 50, children}) => {
  const fr = useCurrentFrame();
  const f = fr - start;
  if (f < 0 || fr >= end) return null;
  const op = interpolate(f, [0, 3], [0, 1], CL);
  const blur = Math.max(0, interpolate(f, [0, 4], [12, 0], CL));
  const der = interpolate(f, [2, 7], [0, 100], {...CL, easing: outC});
  const izq = interpolate(f, [7, 12], [0, 100], {...CL, easing: outC});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, bottom, display: 'flex', justifyContent: 'center', opacity: op, filter: blur > 0.01 ? `blur(${blur}px)` : undefined}}>
      <div style={{
        position: 'relative', overflow: 'hidden', maxWidth: 740, borderRadius: 22, padding: '30px 40px 32px',
        background: light ? CELESTE : `linear-gradient(160deg, #0E55D0 0%, ${AZUL} 55%, #05307F 100%)`,
        borderBottom: `6px solid ${DORADO}`,
        boxShadow: light ? '0 12px 34px rgba(0,15,50,0.42), 0 2px 6px rgba(0,15,50,0.25)' : '0 12px 34px rgba(0,10,40,0.55), inset 0 0 0 2px rgba(255,255,255,0.10)',
      }}>
        <div style={{fontFamily: MON, fontWeight: 600, fontSize: size, lineHeight: 1.08, letterSpacing: '-0.015em', color: light ? AZUL : 'white',
          textAlign: 'center', whiteSpace: 'pre', visibility: f >= 7 ? 'visible' : 'hidden'}}>
          <Rich t={children} key2={light ? AZUL : CREMA} />
        </div>
        {izq < 100 && f >= 2 && (
          <div style={{position: 'absolute', top: 0, bottom: 0, left: `${izq}%`, width: `${Math.max(0, der - izq)}%`, background: DORADO}} />
        )}
      </div>
    </div>
  );
};

// ---------- Fondos ----------
// fondos pre-renderizados (PNG fijos): los degradés repetidos de CSS vibraban entre cuadros en el render
const FondoImg: React.FC<{src: string}> = ({src}) => <AbsoluteFill><Img src={staticFile('ism1301/' + src)} style={{width: 1080, height: 1920}} /></AbsoluteFill>;
const FondoAzul: React.FC = () => <FondoImg src="fondo_azul.png" />;
const FondoPlano: React.FC = () => <FondoImg src="fondo_plano.png" />;
const FondoCeleste: React.FC = () => <FondoImg src="fondo_celeste.png" />;
const Foto: React.FC<{src: string; dur: number; z0?: number; z1?: number; ox?: string; oy?: string; velo?: number; style?: React.CSSProperties}> = ({src, dur, z0 = 1, z1 = 1.08, ox = '50%', oy = '50%', velo = 0.12, style}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, dur], [z0, z1], {easing: Easing.inOut(Easing.sin)});
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${ox} ${oy}`}}>
        <Img src={staticFile(src)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', ...style}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(90% 60% at 50% 50%, rgba(4,20,60,0) 50%, rgba(4,20,60,${velo + 0.2}) 100%)`}} />
      <AbsoluteFill style={{background: `rgba(4,20,60,${velo})`}} />
    </AbsoluteFill>
  );
};

// ---------- Transición zoom-blur (sobre la imagen, no sobre las cajas) ----------
const ZoomT: React.FC<{dur: number; children: React.ReactNode; inT?: boolean; outT?: boolean}> = ({dur, children, inT = true, outT = true}) => {
  const f = useCurrentFrame();
  let s = 1, b = 0;
  if (inT && f < 5) { const k = interpolate(f, [0, 5], [1, 0], {...CL, easing: outC}); s = 1 + 0.22 * k; b = 16 * k; }
  if (outT && f >= dur - 4) { const k = interpolate(f, [dur - 4, dur], [0, 1], {...CL, easing: inC}); s = 1 + 0.18 * k; b = 14 * k; }
  return <AbsoluteFill style={{transform: `scale(${s})`, filter: b > 0.01 ? `blur(${b}px)` : undefined}}>{children}</AbsoluteFill>;
};

// ---------- Íconos de línea ----------
const Check: React.FC<{p: number; size: number; color?: string; w?: number}> = ({p, size, color = 'white', w = 6}) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    <path d="M8 21 L17 30 L33 11" stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={40} strokeDashoffset={40 * (1 - p)} />
  </svg>
);

// ======================= ESCENAS =======================
const LEN = SC.slice(1).map((v, i) => v - SC[i]);
const SOMBRA = '0 22px 44px rgba(0,10,40,0.45)';
const ETQ: React.CSSProperties = {fontFamily: MON, fontWeight: 800, color: AZUL, whiteSpace: 'nowrap'};
const ioC = Easing.inOut(Easing.cubic);

// Escena 1 — mira la casa desde la vereda de enfrente; con "ya no puedes comprar" cae un candado sobre la casa
export const S1 = {candado: fb(4), cierra: fb(4) + 9};
const Esc1: React.FC<{portada?: boolean}> = ({portada}) => {
  const f = useCurrentFrame() + (portada ? 100 : 0);
  const p = pop(f, S1.candado, 11, 190);
  const cie = interpolate(f, [S1.cierra, S1.cierra + 5], [0, 1], {...CL, easing: inC});
  const osc = interpolate(f, [S1.candado, S1.candado + 10], [0, 1], CL);
  return (
    <AbsoluteFill>
      <Foto src="ism1301/vereda.jpg" dur={LEN[0]} z0={1.0} z1={1.07} ox="50%" oy="52%" velo={0.02} />
      <AbsoluteFill style={{background: `radial-gradient(420px 300px at 540px 950px, rgba(4,20,60,${0.5 * osc}) 0%, rgba(4,20,60,0) 100%)`}} />
      {p > 0.01 && (
        <div style={{position: 'absolute', left: 540 - 105, top: 850, width: 210, height: 210, borderRadius: '50%', background: `linear-gradient(160deg, #0E55D0, ${AZUL} 55%, #05307F)`, border: `7px solid ${DORADO}`, boxSizing: 'border-box',
          transform: `scale(${p}) rotate(${cie > 0 ? 5 * Math.sin((f - S1.cierra) * 0.9) * Math.exp(-(f - S1.cierra) / 7) : 0}deg)`, boxShadow: '0 18px 40px rgba(0,10,40,0.55), 0 0 30px rgba(226,164,7,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={126} height={126} viewBox="0 0 60 60" fill="none">
            <path d="M19 30 V20 a11 11 0 0 1 22 0 V30" stroke="white" strokeWidth={5} strokeLinecap="round" transform={`translate(0 ${-7 * (1 - cie)})`} />
            <rect x="13" y="28" width="34" height="25" rx="5" fill={CREMA} />
            <circle cx="30" cy="38.5" r="3.6" fill={AZUL} /><rect x="28.4" y="39" width="3.2" height="7.5" rx="1.6" fill={AZUL} />
          </svg>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Escena 2 — puerta cerrada que se entreabre y deja salir la luz
export const S2 = {abre: fb(2.5) + 4};
const DW = 330, DH = 640, DX = 540 - DW / 2, DY = 560;
const Panel: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 6, background: 'linear-gradient(160deg, #0A46B4 0%, #1259D2 100%)',
    borderTop: '5px solid #052B73', borderLeft: '5px solid #06328A', borderBottom: '5px solid #3E82EE', borderRight: '5px solid #2F74E2', boxSizing: 'border-box'}} />
);
const Maceta: React.FC<{x: number}> = ({x}) => (
  <svg width={150} height={250} viewBox="0 0 150 250" style={{position: 'absolute', left: x, top: DY + DH - 226}}>
    {[[-52, 0.8], [-30, 1], [-10, 1.12], [12, 1.1], [32, 0.98], [54, 0.78]].map(([r, k], i) => (
      <path key={i} d="M75 160 C58 120 60 70 75 34 C90 70 92 120 75 160Z" fill={i % 2 ? '#2F8F5B' : '#236F47'} transform={`rotate(${r} 75 160) translate(75 160) scale(${k}) translate(-75 -160)`} />
    ))}
    <path d="M34 156 H116 L106 234 H44Z" fill="#F5F5F0" /><path d="M75 156 H116 L106 234 H75Z" fill="#DDE3EA" /><rect x="28" y="148" width="94" height="20" rx="5" fill="#FFFFFF" /><rect x="28" y="164" width="94" height="5" fill={DORADO} />
  </svg>
);
const Esc2: React.FC = () => {
  const f = useCurrentFrame();
  const ab = interpolate(f, [S2.abre, S2.abre + 34], [0, 1], {...CL, easing: Easing.bezier(0.3, 0, 0.2, 1)});
  const pic = interpolate(f, [S2.abre - 9, S2.abre - 4, S2.abre + 4], [0, 1, 0], CL);
  const cam = interpolate(f, [0, LEN[1]], [1, 1.05], {easing: Easing.inOut(Easing.sin)});
  const ang = 58 * ab;
  const libre = DW * (1 - Math.cos((ang * Math.PI) / 180)); // hueco visible a la derecha
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '540px 900px'}}>
      {/* resplandor en la pared */}
      <AbsoluteFill style={{opacity: ab, background: `radial-gradient(560px 620px at 600px ${DY + DH / 2}px, rgba(243,227,169,0.42) 0%, rgba(226,164,7,0.16) 45%, rgba(226,164,7,0) 100%)`}} />
      {/* piso y luz sobre el piso */}
      <div style={{position: 'absolute', left: 0, right: 0, top: DY + DH + 22, height: 900, background: 'linear-gradient(180deg, #06296B 0%, #04205A 30%, #031A4B 100%)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: ab}}>
        <defs><linearGradient id="luz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FBEFC4" stopOpacity="0.85" /><stop offset="1" stopColor="#E2A407" stopOpacity="0" /></linearGradient></defs>
        <path d={`M${DX + DW - libre} ${DY + DH + 22} H${DX + DW} L${DX + DW + 210} 1640 H${DX + DW - libre - 130 * ab}Z`} fill="url(#luz)" />
      </svg>
      {/* marco */}
      <div style={{position: 'absolute', left: DX - 34, top: DY - 34, width: DW + 68, height: DH + 34, background: 'linear-gradient(160deg, #FFFFFF, #DCE4EE)', borderRadius: '10px 10px 0 0', boxShadow: '0 18px 44px rgba(0,8,34,0.55)'}} />
      <div style={{position: 'absolute', left: DX - 60, top: DY + DH, width: DW + 120, height: 26, background: 'linear-gradient(180deg, #F5F5F0, #C3CEDC)', borderRadius: 4}} />
      {/* interior con luz cálida */}
      <div style={{position: 'absolute', left: DX, top: DY, width: DW, height: DH, overflow: 'hidden', background: 'linear-gradient(180deg, #FFF8DF 0%, #FBE7AE 55%, #EFC866 100%)'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 130, background: 'linear-gradient(180deg, #D9A544, #C48A22)'}} />
        <div style={{position: 'absolute', left: 205, top: 170, width: 92, height: 120, background: '#FFFFFF', border: '6px solid #C99A2E', boxSizing: 'border-box'}}>
          <svg width={80} height={108} viewBox="0 0 80 108"><path d="M16 62 L40 40 L64 62 V84 H16Z" fill="none" stroke={AZUL} strokeWidth={5} strokeLinejoin="round" /></svg>
        </div>
        <div style={{position: 'absolute', left: 190, top: 420, width: 140, height: 12, background: '#A8741A'}} /><div style={{position: 'absolute', left: 206, top: 432, width: 10, height: 104, background: '#A8741A'}} /><div style={{position: 'absolute', left: 300, top: 432, width: 10, height: 104, background: '#A8741A'}} />
        <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(80,50,0,${0.55 - 0.35 * ab}) 0%, rgba(80,50,0,0) 70%)`}} />
      </div>
      {/* hoja de la puerta: bisagra a la izquierda, abre hacia adentro */}
      <div style={{position: 'absolute', left: DX, top: DY, width: DW, height: DH, perspective: 1500, perspectiveOrigin: '50% 50%'}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '0% 50%', transform: `rotateY(${ang}deg)`, background: `linear-gradient(120deg, #0E55D0 0%, ${AZUL} 60%, #06358F 100%)`}}>
          <Panel x={34} y={36} w={118} h={250} /><Panel x={178} y={36} w={118} h={250} />
          <Panel x={34} y={352} w={118} h={250} /><Panel x={178} y={352} w={118} h={250} />
          <div style={{position: 'absolute', left: DW - 40, top: 296, width: 26, height: 62, borderRadius: 8, background: '#B07D05'}} />
          <div style={{position: 'absolute', left: DW - 82, top: 312, width: 64, height: 17, borderRadius: 9, background: `linear-gradient(180deg, ${CREMA}, ${DORADO})`, transformOrigin: '92% 50%', transform: `rotate(${-28 * pic}deg)`}} />
          <div style={{position: 'absolute', inset: 0, background: `rgba(2,14,46,${0.42 * ab})`}} />
        </div>
      </div>
      <Maceta x={DX - 200} /><Maceta x={DX + DW + 50} />
    </AbsoluteFill>
  );
};

// Escena 3 — calendario que pasa los meses + reloj de arena
const MESES = ['ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'];
const INICIO = [4, 0, 0, 3, 5, 1, 3, 6, 2, 4, 0, 2];
const DIAS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const S3 = {cal: 2, pasa: Array.from({length: 11}, (_, i) => fb(1 + i * 0.5))};
const CW = 580, CH = 500;
const Hoja: React.FC<{m: number; av: number}> = ({m, av}) => (
  <div style={{width: CW, height: CH, background: '#FDFDFB', borderRadius: '0 0 24px 24px', position: 'relative', overflow: 'hidden'}}>
    <div style={{height: 104, background: AZUL, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MON, fontWeight: 900, fontSize: 52, letterSpacing: '0.05em', color: 'white'}}>{MESES[m]}</div>
    <div style={{position: 'absolute', left: 24, top: 120, width: CW - 48, display: 'grid', gridTemplateColumns: 'repeat(7, 76px)', rowGap: 6}}>
      {Array.from({length: INICIO[m] + DIAS[m]}, (_, i) => {
        const dia = i - INICIO[m] + 1;
        const on = dia > 0 && dia <= av * DIAS[m];
        return <div key={i} style={{height: 54, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {dia > 0 && <div style={{width: 50, height: 50, borderRadius: '50%', background: on ? CELESTE : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MON, fontWeight: on ? 800 : 600, fontSize: 25, color: on ? AZUL : '#8298AC'}}>{dia}</div>}
        </div>;
      })}
    </div>
  </div>
);
const Arena: React.FC<{f: number}> = ({f}) => {
  const ciclo = fb(2);
  const g = f % ciclo;
  const giro = interpolate(g, [ciclo - 9, ciclo], [0, 180], {...CL, easing: ioC});
  const v = interpolate(g, [0, ciclo - 10], [0, 1], CL);
  return (
    <svg width={96} height={96} viewBox="0 0 48 48" style={{transform: `rotate(${giro}deg)`}}>
      <defs><clipPath id="ar"><path d="M14 9 H34 C34 18 27 20 26 24 C27 28 34 30 34 39 H14 C14 30 21 28 22 24 C21 20 14 18 14 9Z" /></clipPath></defs>
      <g clipPath="url(#ar)"><rect x="12" y={9 + 14 * v} width="24" height={14 * (1 - v) + 0.5} fill={DORADO} /><rect x="12" y={39 - 11 * v} width="24" height={11 * v} fill={DORADO} />{v < 0.97 && <rect x="23.3" y="22" width="1.4" height="17" fill={DORADO} />}</g>
      <path d="M14 9 C14 18 21 20 22 24 C21 28 14 30 14 39 M34 9 C34 18 27 20 26 24 C27 28 34 30 34 39" stroke="white" strokeWidth={2.4} fill="none" /><path d="M11 8 H37 M11 40 H37" stroke="white" strokeWidth={3.6} strokeLinecap="round" />
    </svg>
  );
};
const Esc3: React.FC = () => {
  const f = useCurrentFrame();
  const p = pop(f, S3.cal, 14, 160);
  const n = S3.pasa.filter((t) => f >= t).length;
  const ini = n === 0 ? S3.cal + 4 : S3.pasa[n - 1];
  const fin = n < 11 ? S3.pasa[n] : ini + fb(0.5);
  const av = interpolate(f, [ini + 1, fin - 1], [0, 1], CL);
  const paso = n > 0 ? interpolate(f, [ini, ini + 5], [0, 1], {...CL, easing: Easing.in(Easing.quad)}) : 1;
  const a = pop(f, S3.cal + 10, 11, 180);
  const X = 540 - CW / 2, Y = 600;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: X, top: Y, width: CW, height: CH + 30, transform: `scale(${0.85 + 0.15 * p})`, opacity: Math.min(1, p * 1.6)}}>
        <div style={{position: 'absolute', left: 12, right: 12, top: 44, height: CH, borderRadius: 24, background: '#C9D5E4', boxShadow: '0 22px 44px rgba(7,40,110,0.32)'}} />
        <div style={{position: 'absolute', left: 0, top: 26}}><Hoja m={n} av={av} /></div>
        {n > 0 && paso < 1 && <div style={{position: 'absolute', left: 0, top: 26, transformOrigin: '50% 0%', transform: `scale(${1 + 0.05 * paso}, ${1 - paso})`}}><Hoja m={n - 1} av={1} /></div>}
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 34, borderRadius: '16px 16px 0 0', background: DORADO}} />
        {[116, 238, 342, 464].map((x) => <div key={x} style={{position: 'absolute', left: x - 7, top: -16, width: 14, height: 46, borderRadius: 7, background: '#E9EEF5', boxShadow: '0 2px 5px rgba(0,0,0,0.4)'}} />)}
      </div>
      <div style={{position: 'absolute', left: X + CW - 92, top: Y + CH - 70, width: 146, height: 146, borderRadius: '50%', background: AZUL, border: `6px solid ${DORADO}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${a})`, boxShadow: '0 12px 28px rgba(0,20,60,0.45)'}}><Arena f={f} /></div>
    </AbsoluteFill>
  );
};

// Escena 4 — documento con dos fechas: se tacha INICIO y se marca CIERRE
export const S4 = {doc: 4, tacha: fb(4), marca: fb(5.5)};
const Esc4: React.FC = () => {
  const f = useCurrentFrame();
  const p = pop(f, S4.doc, 14, 150);
  const t = interpolate(f, [S4.tacha, S4.tacha + 9], [0, 1], {...CL, easing: ioC});
  const m = interpolate(f, [S4.marca, S4.marca + 13], [0, 1], {...CL, easing: ioC});
  const ck = pop(f, S4.marca + 11, 9, 200);
  const cp = interpolate(f, [S4.marca + 13, S4.marca + 20], [0, 1], CL);
  const duda = f >= fb(1.5) && f < S4.tacha ? pop(f, fb(1.5), 11, 180) : interpolate(f, [S4.tacha, S4.tacha + 5], [1, 0], CL);
  const W = 640, H = 540, X = 540 - W / 2, Y = 560;
  const fila = (y: number, lab: string, fecha: string, off: number, on: number) => (
    <div style={{position: 'absolute', left: 36, width: W - 72, top: y, height: 124, borderRadius: 16, background: on > 0 ? `rgba(251,241,210,${on})` : '#EEF3F9', opacity: 1 - 0.5 * off, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', boxSizing: 'border-box'}}>
      <span style={{...ETQ, fontWeight: 900, fontSize: 42}}>{lab}</span><span style={{...ETQ, fontWeight: 700, fontSize: 36}}>{fecha}</span>
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: X, top: Y, width: W, height: H, borderRadius: 24, background: '#FDFDFB', borderBottom: `6px solid ${DORADO}`, boxShadow: SOMBRA, transform: `translateY(${(1 - Math.min(1, p)) * 90}px) scale(${0.88 + 0.12 * p})`, opacity: Math.min(1, p * 1.6)}}>
        <div style={{height: 92, borderRadius: '24px 24px 0 0', background: AZUL, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px'}}>
          <span style={{fontFamily: MON, fontWeight: 800, fontSize: 36, color: 'white', letterSpacing: '0.04em'}}>TU CASO</span>
          <span style={{fontFamily: MON, fontWeight: 700, fontSize: 24, color: CREMA, letterSpacing: '0.12em'}}>EJEMPLO</span>
        </div>
        <div style={{position: 'absolute', left: 36, top: 122, height: 12, width: 380, borderRadius: 6, background: '#DCE3EC'}} /><div style={{position: 'absolute', left: 36, top: 150, height: 12, width: 290, borderRadius: 6, background: '#DCE3EC'}} />
        {fila(196, 'INICIO', '12 MAR 2023', t, 0)}
        {fila(350, 'CIERRE', '08 JUL 2023', 0, m)}
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} fill="none" strokeLinecap="round">
          {t > 0 && <path d="M48 268 C180 246 420 270 592 246" stroke={DORADO} strokeWidth={12} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - t} />}
          {m > 0 && <path d="M330 344 C130 336 18 368 22 414 C26 470 200 488 340 486 C520 484 628 462 620 408 C612 352 460 336 250 346" stroke={DORADO} strokeWidth={10} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - m} />}
        </svg>
        {duda > 0.01 && <div style={{position: 'absolute', left: W - 66, top: 160, width: 92, height: 92, borderRadius: '50%', background: AZUL, border: `5px solid ${DORADO}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MON, fontWeight: 900, fontSize: 58, color: CREMA, transform: `scale(${duda})`}}>?</div>}
        {ck > 0.01 && <div style={{position: 'absolute', left: W - 70, top: 310, width: 100, height: 100, borderRadius: '50%', background: DORADO, border: '5px solid white', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ck})`, boxShadow: '0 8px 20px rgba(0,20,60,0.4)'}}><Check p={cp} size={62} /></div>}
      </div>
    </AbsoluteFill>
  );
};

// Escena 5 — pagos que se tildan uno por uno; la lupa los revisa con "también lo van a mirar"
export const S5 = {lista: 2, ck: [1, 2, 3, 4].map(fb), lupa: fb(4.6)};
const PAGOS = ['Tarjeta', 'Auto', 'Renta', 'Teléfono'];
const IcoP: React.FC<{i: number}> = ({i}) => (
  <svg width={46} height={46} viewBox="0 0 48 48" fill="none" stroke="white" strokeWidth={3.4} strokeLinejoin="round" strokeLinecap="round">
    {i === 0 && <><rect x="5" y="11" width="38" height="26" rx="4" /><path d="M5 20 H43" strokeWidth={5} /></>}
    {i === 1 && <><path d="M6 34 V26 L11 15 H37 L42 26 V34Z M7 25 H41" /><circle cx="14" cy="34" r="4" fill={AZUL} /><circle cx="34" cy="34" r="4" fill={AZUL} /></>}
    {i === 2 && <path d="M6 23 L24 8 L42 23 M11 20 V40 H37 V20 M20 40 V28 H28 V40" />}
    {i === 3 && <><rect x="14" y="5" width="20" height="38" rx="4" /><path d="M21 36 H27" /></>}
  </svg>
);
const LW = 660, LH = 612, LX = 540 - LW / 2, LY = 550;
const Lista: React.FC<{f: number; lente?: boolean}> = ({f, lente}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: LW, height: LH, borderRadius: 26, background: '#FDFDFB', borderBottom: `6px solid ${DORADO}`, boxSizing: 'border-box'}}>
    <div style={{height: 88, borderRadius: '26px 26px 0 0', background: AZUL, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MON, fontWeight: 800, fontSize: 36, letterSpacing: '0.06em', color: 'white'}}>PAGOS DEL MES</div>
    {PAGOS.map((l, i) => {
      const c = pop(f, S5.ck[i], 9, 210);
      const cp = interpolate(f, [S5.ck[i] + 2, S5.ck[i] + 8], [0, 1], CL);
      return (
        <div key={l} style={{position: 'absolute', left: 28, width: LW - 56, top: 110 + i * 121, height: 107, borderRadius: 18, background: '#EEF3F9', display: 'flex', alignItems: 'center', padding: '0 24px', boxSizing: 'border-box'}}>
          <div style={{width: 72, height: 72, borderRadius: '50%', background: AZUL, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><IcoP i={i} /></div>
          <div style={{...ETQ, fontSize: 40, marginLeft: 24, flex: 1}}>{l}</div>
          <div style={{fontFamily: MON, fontWeight: 700, fontSize: 25, color: '#9A6D00', marginRight: 20, opacity: lente ? 0 : cp, whiteSpace: 'nowrap'}}>a tiempo</div>
          <div style={{width: 66, height: 66, borderRadius: 16, border: '5px solid #C3CEDC', boxSizing: 'border-box', position: 'relative', flexShrink: 0}}>
            <div style={{position: 'absolute', inset: -5, borderRadius: 16, background: DORADO, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${c})`}}><Check p={cp} size={48} /></div>
          </div>
        </div>
      );
    })}
  </div>
);
const Esc5: React.FC = () => {
  const f = useCurrentFrame();
  const p = pop(f, S5.lista, 14, 160);
  const e = interpolate(f, [S5.lupa, S5.lupa + 11], [0, 1], {...CL, easing: outC});
  const v = interpolate(f, [S5.lupa + 8, LEN[4] - 4], [0, 1], {...CL, easing: Easing.inOut(Easing.sin)});
  const R = 106, Z = 1.4;
  const cx = 575 + (1 - e) * 560, cy = 180 + v * 330; // centro de la lente en coordenadas de la lista
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: LX, top: LY, width: LW, height: LH, transform: `scale(${0.88 + 0.12 * p})`, opacity: Math.min(1, p * 1.6)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 26, boxShadow: '0 20px 40px rgba(7,40,110,0.3)'}} />
        <Lista f={f} />
        {e > 0 && (
          <>
            <div style={{position: 'absolute', left: cx + R * 0.68, top: cy + R * 0.68 - 15, width: 82, height: 30, borderRadius: 15, background: `linear-gradient(180deg, #0E55D0, ${NAVY})`, transformOrigin: '0% 50%', transform: 'rotate(45deg)', boxShadow: '0 10px 18px rgba(0,20,60,0.35)'}} />
            <div style={{position: 'absolute', left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderRadius: '50%', overflow: 'hidden', background: CELESTE}}>
              <div style={{position: 'absolute', left: R - cx * Z, top: R - cy * Z, width: LW, height: LH, transformOrigin: '0 0', transform: `scale(${Z})`}}><Lista f={f} lente /></div>
              <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 32% 26%, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 38%)'}} />
            </div>
            <div style={{position: 'absolute', left: cx - R - 8, top: cy - R - 8, width: 2 * R + 16, height: 2 * R + 16, borderRadius: '50%', border: `14px solid ${DORADO}`, boxSizing: 'border-box', boxShadow: '0 12px 26px rgba(0,20,60,0.35)'}} />
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

// Escena 6 — ESCRÍBEME / y vemos en qué / punto estás. + recorrido con el punto que se ubica con el golpe final
export const S6 = {esc: fb(36) - SC[5], vemos: fb(37.5) - SC[5], punto: fb(38.5) - SC[5], hit: HIT - SC[5]};
const Esc6: React.FC = () => {
  const f = useCurrentFrame();
  const pe = pop(f, S6.esc - 1, 10, 180);
  const pv = pop(f, S6.vemos - 1, 14, 200);
  const pp = pop(f, S6.punto - 1, 12, 190);
  const lin = interpolate(f, [3, 18], [0, 1], {...CL, easing: outC});
  const av = interpolate(f, [S6.vemos, S6.hit], [0, 0.66], {...CL, easing: ioC});
  const pin = pop(f, S6.hit - 1, 9, 210);
  const lat = interpolate(f, [S6.hit - 1, S6.hit + 2, S6.hit + 11], [0, 1, 0], CL);
  const pie = interpolate(f, [S6.vemos, S6.vemos + 8], [0, 1], CL);
  const x0 = 220, w = 640, y = 700, px = x0 + w * av;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 540 - (w / 2) * lin, top: y - 5, width: w * lin, height: 10, borderRadius: 5, background: 'rgba(205,229,244,0.35)'}} />
      <div style={{position: 'absolute', left: x0, top: y - 5, width: w * av, height: 10, borderRadius: 5, background: DORADO}} />
      {[0, 1 / 3, 2 / 3, 1].map((k, i) => <div key={i} style={{position: 'absolute', left: x0 + w * k - 15, top: y - 15, width: 30, height: 30, borderRadius: '50%', boxSizing: 'border-box', border: `5px solid ${k <= av + 0.01 ? DORADO : CELESTE}`, background: AZUL, transform: `scale(${pop(f, 6 + i * 3)})`}} />)}
      <div style={{position: 'absolute', left: px - 24, top: y - 24, width: 48, height: 48, borderRadius: '50%', background: CREMA, border: `7px solid ${DORADO}`, boxSizing: 'border-box', boxShadow: '0 0 26px rgba(226,164,7,0.9)', transform: `scale(${pop(f, 14)})`}} />
      {pin > 0.01 && (
        <svg width={120} height={150} viewBox="0 0 120 150" style={{position: 'absolute', left: px - 60, top: y - 172, transform: `scale(${pin})`, transformOrigin: '50% 100%'}}>
          <path d="M60 144 C28 98 12 82 12 56 A48 48 0 0 1 108 56 C108 82 92 98 60 144Z" fill={DORADO} stroke="white" strokeWidth={6} /><path d="M38 58 L60 38 L82 58 M44 55 V76 H76 V55" stroke="white" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      <AbsoluteFill style={{transform: `scale(${1 + 0.06 * lat})`, transformOrigin: '540px 960px'}}>
        {f >= S6.esc - 1 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 780, textAlign: 'center', transform: `scale(${pe})`}}>
            <span style={{fontFamily: MON, fontWeight: 900, fontSize: 112, lineHeight: 1.25, backgroundImage: `linear-gradient(180deg, #FFFFFF 40%, ${HUESO} 60%, #D9D6C4 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}}>ESCRÍBEME</span>
          </div>
        )}
        {f >= S6.vemos - 1 && <div style={{position: 'absolute', left: 0, right: 0, top: 930, textAlign: 'center', fontFamily: MON, fontWeight: 600, fontSize: 56, color: 'white', transform: `scale(${pv})`}}>y vemos en qué</div>}
        {f >= S6.punto - 1 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 1004, textAlign: 'center', transform: `scale(${pp})`}}>
            <span style={{fontFamily: BOD, fontWeight: 700, fontStyle: 'italic', fontSize: 124, lineHeight: 1.1, color: CREMA, textShadow: GLOW, letterSpacing: '-0.03em', display: 'inline-block', transform: 'scaleX(0.88)', whiteSpace: 'nowrap'}}>punto estás.</span>
          </div>
        )}
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1196, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, opacity: pie}}>
        <div style={{fontFamily: MON, fontWeight: 500, fontSize: 30, color: 'white', letterSpacing: '0.04em', background: 'rgba(4,20,60,0.6)', borderRadius: 8, padding: '6px 16px'}}>Mortgage Loan Originator NMLS# 1924019</div>
        <div style={{fontFamily: MON, fontWeight: 500, fontSize: 28, color: 'white'}}>*Sujeto a calificación y aprobación de crédito.</div>
      </div>
    </AbsoluteFill>
  );
};

// ======================= COMPOSICIÓN =======================
// [caja de arriba, caja de abajo, tiempo de la música (desde el inicio de la escena) en que entra la de abajo]
export const TXT: [string, string | null, number][] = [
  ['¿Perdiste una *casa*\no pasaste por una *bancarrota*', 'y crees que ya\n*no puedes comprar*...?', 3],
  ['Una *bancarrota*\no un *foreclosure*', '*no te cierran la puerta*\npara *siempre*', 2],
  ['Hay un *tiempo de espera*,', 'y depende de lo que *pasó*\ny del *tipo de préstamo*', 2.5],
  ['Ese tiempo *no siempre*\n*empieza* cuando tú *crees*:', 'busca la fecha en que\nel caso *se cerró*,\n*no* la del día que *empezó*', 3],
  ['Mientras tanto, usa bien\ntu *crédito* y *paga a tiempo*:', 'también lo van a *mirar*', 4],
];
const BOX_TOP = 310;
const BOX_BOTTOM = 480; // borde inferior de la caja azul en y = 1440
const OSCUROS: [number, number][] = [[SC[1], SC[2]], [SC[3], SC[4]], [SC[5], SC[6]]];

export const ISM1301: React.FC<{guias?: boolean; portada?: boolean}> = ({guias, portada}) => {
  const scenes = [<Esc1 portada={portada} />, <Esc2 />, <Esc3 />, <Esc4 />, <Esc5 />, <Esc6 />];
  const fondo = [null, <FondoAzul />, <FondoCeleste />, <FondoPlano />, <FondoCeleste />, <FondoAzul />];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {scenes.map((s, i) => (
        <Sequence key={i} from={SC[i]} durationInFrames={SC[i + 1] - SC[i]}>
          <ZoomT dur={SC[i + 1] - SC[i]} inT={i > 0} outT={i < 5}>{fondo[i]}{s}</ZoomT>
        </Sequence>
      ))}
      {TXT.map(([a, b, bt], i) => (
        <React.Fragment key={i}>
          <Box start={portada ? -30 : SC[i] + 3} end={portada && i > 0 ? -1 : SC[i + 1]} top={portada ? 440 : BOX_TOP} light size={i === 0 ? 42 : i === 4 ? 46 : 50}>{a}</Box>
          {b && (i === 0
            ? <Box start={portada ? -30 : fb(bt)} end={SC[1]} top={portada ? 626 : 496} light={false}>{b}</Box>
            : <Box start={SC[i] + fb(bt)} end={portada ? -1 : SC[i + 1]} bottom={BOX_BOTTOM} light={false}>{b}</Box>)}
        </React.Fragment>
      ))}
      <Logos oscuros={OSCUROS} />
      {guias && (
        <AbsoluteFill>
          <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 1170, border: '3px dashed rgba(255,0,0,0.8)', boxSizing: 'border-box'}} />
          <div style={{position: 'absolute', left: 539, top: 0, width: 2, height: 1920, background: 'rgba(0,255,0,0.6)'}} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
