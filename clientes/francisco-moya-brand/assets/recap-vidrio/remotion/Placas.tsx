import React from 'react';
import {AbsoluteFill, Composition, Easing, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {WM} from './wm';
// Placas del recap 2026: intro, preguntas y cierre. Identidad nueva de Fran (vidrio azul acero + asterisco) sobre negro.
const h = delayRender('fuentes');
Promise.all(([['Regular', 400], ['Medium', 500], ['SemiBold', 600], ['ExtraBold', 800], ['Black', 900]] as const).map(([n, w]) =>
	new FontFace('MS', `url(${staticFile(`fonts/Montserrat-${n}.ttf`)})`, {weight: String(w)}).load().then((f) => (document as any).fonts.add(f)))).then(() => continueRender(h));
const FPS = 25;
export const OUT = Easing.bezier(0.16, 1, 0.3, 1), SOFT = Easing.bezier(0.45, 0, 0.2, 1);
export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = (t: number, a: number, d: number, e = OUT) => interpolate(t, [a, a + d], [0, 1], {...cl, easing: e});
const useT = () => useCurrentFrame() / FPS;

export const Fondo: React.FC<{y?: number}> = ({y = 50}) => {
	const t = useT();
	return (
		<AbsoluteFill style={{background: '#06080c'}}>
			<AbsoluteFill style={{background: `radial-gradient(62% 34% at ${50 + 5 * Math.sin(t * 0.9)}% ${y}%, rgba(84,110,146,.42), rgba(40,56,80,.18) 55%, transparent 100%)`}} />
			<svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: 0.07, mixBlendMode: 'overlay'}}><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" /></filter><rect width="1080" height="1920" filter="url(#n)" /></svg>
		</AbsoluteFill>
	);
};
export const Asterisco: React.FC<{p: number; t: number}> = ({p, t}) => (
	<svg width="118" height="118" viewBox="-59 -59 118 118" style={{position: 'absolute', right: -40, top: -58, opacity: Math.min(1, p * 2), transform: `scale(${p}) rotate(${(1 - p) * -140 + t * 7}deg)`, overflow: 'visible'}}>
		<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3f8ff" stopOpacity=".92" /><stop offset=".5" stopColor="#aebccd" stopOpacity=".7" /><stop offset="1" stopColor="#e6eef8" stopOpacity=".85" /></linearGradient></defs>
		{[0, 60, 120].map((r) => <rect key={r} x="-11" y="-56" width="22" height="112" rx="11" fill="url(#a)" stroke="#fff" strokeOpacity=".6" strokeWidth="1.6" transform={`rotate(${r})`} />)}
	</svg>
);
export const Vidrio: React.FC<{a: number; children: React.ReactNode; pad?: string; ast?: boolean}> = ({a, children, pad = '52px 50px 56px', ast = true}) => {
	const t = useT(), p = ease(t, a, 0.6);
	return (
		<div style={{position: 'relative', opacity: Math.min(1, p * 1.6), filter: `blur(${Math.max(0, (1 - p) * 14)}px)`, transform: `perspective(1600px) translateY(${(1 - p) * 60}px) scale(${0.9 + 0.1 * p}) rotateY(${-3 + 1.6 * Math.sin(t * 1.1)}deg) rotateZ(.35deg)`}}>
			<div style={{borderRadius: 42, border: '2.5px solid rgba(214,228,245,.85)', padding: pad, textAlign: 'center', whiteSpace: 'nowrap', color: '#fff',
				background: 'radial-gradient(70% 90% at 14% 0%,rgba(150,178,212,.85),transparent 70%),radial-gradient(60% 90% at 42% 110%,rgba(130,152,184,.9),transparent 75%),linear-gradient(100deg,rgb(92,113,140),rgb(66,80,102))',
				boxShadow: '0 22px 60px rgba(0,0,0,.6),inset 0 0 26px rgba(190,212,240,.28)'}}>{children}</div>
			{ast && <Asterisco p={ease(t, a + 0.25, 0.7)} t={t} />}
		</div>
	);
};
// renglón cuyas palabras entran de a una con desenfoque
const R: React.FC<{a: number; w: [string, number?][]; s: number; lh?: number; mt?: number; paso?: number}> = ({a, w, s, lh = 1.06, mt = 0, paso = 0.09}) => {
	const t = useT();
	return (
		<div style={{fontFamily: 'MS', fontSize: s, lineHeight: lh, marginTop: mt, letterSpacing: s > 85 ? '-.045em' : '-.03em', textShadow: '0 3px 14px rgba(12,20,32,.35)'}}>
			{w.map(([x, f = 500], i) => {
				const p = ease(t, a + i * paso, 0.36);
				return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', fontWeight: f, opacity: p, filter: `blur(${Math.max(0, (1 - p) * 9)}px)`, transform: `translateY(${(1 - p) * 14}px) scale(${0.94 + 0.06 * p})`}}>{x + (i < w.length - 1 ? ' ' : '')}</span>;
			})}
		</div>
	);
};
const LONG = 'M0.0 52.0 L102.0 0.0 L444.0 174.3 L384.5 174.3 L102.0 30.3 L0.0 82.3 Z';
const SHORT = 'M228.6 79.1 L372.0 6.0 L444.0 42.7 L444.0 73.0 L372.0 36.3 L258.3 94.2 Z';
// logo que se dibuja: isotipo al centro → se corre a la izquierda y aparece ELEVATE. Alto fijo, ancho final W.
const Logo: React.FC<{W?: number; v?: number}> = ({W = 700, v = 1}) => {
	const t = useT() * v, k = W / 1554;
	const d1 = ease(t, 0.05, 0.75, SOFT), f1 = ease(t, 0.55, 0.4), d2 = ease(t, 0.45, 0.6, SOFT), f2 = ease(t, 0.9, 0.4), mv = ease(t, 1.1, 0.65, SOFT), ty = ease(t, 1.35, 0.6, SOFT);
	const brillo = interpolate(t, [0.9, 1.25, 2.2], [0, 1, 0.3], cl), S = interpolate(mv, [0, 1], [2.35, 1]);
	return (
		<div style={{position: 'relative', width: W, height: 174.3 * k}}>
			<svg width={W} height={174.3 * k} viewBox="0 0 1554 174.3" style={{position: 'absolute', overflow: 'visible', filter: `drop-shadow(0 0 ${26 * brillo}px rgba(150,190,240,.75))`}}>
				<g transform={`translate(${interpolate(mv, [0, 1], [777, 222])} 87) scale(${S}) translate(-222 -87)`}>
					<path d={LONG} pathLength={1} fill="#fff" fillOpacity={f1} stroke="#fff" strokeWidth={5} style={{strokeDasharray: 1, strokeDashoffset: 1 - d1, strokeOpacity: d1 > 0.01 ? 1 - f1 : 0}} />
					<path d={SHORT} pathLength={1} fill="#a9c6ea" fillOpacity={f2} stroke="#a9c6ea" strokeWidth={5} style={{strokeDasharray: 1, strokeDashoffset: 1 - d2, strokeOpacity: d2 > 0.01 ? 1 - f2 : 0}} />
				</g>
				<clipPath id="c"><rect x="540" y="-20" width={1030 * ty} height="215" /></clipPath>
				<path d={WM} fill="#fff" clipPath="url(#c)" />
			</svg>
		</div>
	);
};
// todo el bloque centrado en (540, 960) + salida corta con zoom y desenfoque
const Centro: React.FC<{n: number; children: React.ReactNode; salir?: boolean}> = ({n, children, salir = true}) => {
	const f = useCurrentFrame(), o = salir ? interpolate(f, [n - 5, n], [0, 1], cl) : 0;
	return <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: 1 - o * 0.75, filter: o ? `blur(${o * 14}px)` : undefined, transform: `scale(${1 + 0.025 * (f / n) + o * 0.14})`}}>{children}</AbsoluteFill>;
};
export const D = {PI: 98, PA: 66, PB: 54, PC: 70, PF: 135};
export const PI: React.FC = () => (<><Fondo /><Centro n={D.PI}><Logo />
	<div style={{marginTop: 26, color: '#fff'}}><R a={1.55} w={[['2026', 900]]} s={236} lh={0.95} /></div>
	<div style={{marginTop: 40}}><Vidrio a={1.8} pad="34px 52px 38px" ast={false}><R a={1.95} w={[['Aceleradora'], ['de']]} s={48} /><R a={2.1} w={[['negocios', 800], ['inmobiliarios', 800]]} s={50} /></Vidrio></div></Centro></>);
export const PA: React.FC = () => (<><Fondo /><Centro n={D.PA}><Vidrio a={0}><R a={0.12} w={[['¿Cómo'], ['estabas']]} s={58} /><R a={0.32} w={[['ANTES', 900]]} s={138} lh={0.98} /><R a={0.5} w={[['de'], ['trabajar'], ['con'], ['Elevate?', 800]]} s={45} mt={8} /></Vidrio></Centro></>);
export const PB: React.FC = () => (<><Fondo /><Centro n={D.PB}><Vidrio a={0}><R a={0.12} w={[['¿Y'], ['AHORA', 900]]} s={112} lh={0.98} /><R a={0.36} w={[['cómo'], ['estás?', 800]]} s={74} mt={6} /></Vidrio></Centro></>);
export const PC: React.FC = () => (<><Fondo /><Centro n={D.PC}><Vidrio a={0}><R a={0.12} w={[['¿Qué'], ['le'], ['dirías']]} s={54} /><R a={0.36} w={[['a'], ['alguien'], ['que'], ['está']]} s={54} /><R a={0.7} w={[['DUDANDO?', 900]]} s={92} lh={1.04} mt={6} /></Vidrio></Centro></>);
export const PF: React.FC = () => (<><Fondo /><Centro n={D.PF} salir={false}><Logo />
	<div style={{marginTop: 64, color: '#fff'}}><R a={1.65} w={[['Gracias'], ['por'], ['este'], ['26.', 800]]} s={62} /></div>
	<div style={{marginTop: 44}}><Vidrio a={2.15} pad="42px 56px 44px"><R a={2.3} w={[['Vamos'], ['por'], ['más', 800], ['en']]} s={60} /><R a={2.65} w={[['2027', 900]]} s={182} lh={0.98} /></Vidrio></div></Centro></>);
const T = {PI, PA, PB, PC, PF};
const RootPlacas: React.FC = () => (<>{(Object.keys(T) as (keyof typeof T)[]).map((k) => <Composition key={k} id={k} component={T[k]} durationInFrames={D[k]} fps={FPS} width={1080} height={1920} />)}
	<Composition id="TODAS" durationInFrames={423} fps={FPS} width={1080} height={1920} component={() => { let a = 0; return <>{(Object.keys(T) as (keyof typeof T)[]).map((k) => { const C = T[k], f = a; a += D[k]; return <Sequence key={k} from={f} durationInFrames={D[k]}><C /></Sequence>; })}</>; }} /></>);
