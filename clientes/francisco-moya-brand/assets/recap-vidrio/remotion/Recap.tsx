import React from 'react';
import {AbsoluteFill, Composition, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import D from './data.json';
import {Asterisco, PA, PB, PC, PF, PI, cl, ease} from './Placas';
// Recap 2026: base ya cortada (base.mp4) + zoom lento, transiciones, nombres, subtítulos, tarjetas de cifras y placas.
type Plano = {id: string; pl?: number; j?: number; f: number; n: number; ex?: number; ey?: number; win?: number; ini?: number; fin?: number};
const PL = D.planos as Plano[], PLACA: Record<string, React.FC> = {PI, PA, PB, PC, PF};
const VID = 'rgba(214,228,245,.85)';
const VIDRIO = 'radial-gradient(70% 90% at 14% 0%,rgba(150,178,212,.92),transparent 70%),radial-gradient(60% 90% at 42% 110%,rgba(130,152,184,.92),transparent 75%),linear-gradient(100deg,rgba(92,113,140,.96),rgba(66,80,102,.96))';
const SH = 'drop-shadow(0 2px 3px rgba(0,0,0,.65)) drop-shadow(0 4px 12px rgba(0,0,0,.55)) drop-shadow(0 8px 30px rgba(0,0,0,.45))';

const Base: React.FC = () => {
	const f = useCurrentFrame(), i = PL.findIndex((p) => f >= p.f && f < p.f + p.n), p = PL[i];
	if (!p || p.pl) return null;
	let a = p.f, b = p.f + p.n;
	PL.forEach((q) => { if (q.id === p.id) { a = Math.min(a, q.f); b = Math.max(b, q.f + q.n); } });
	const lento = 1 + (p.win ? 0.02 : 0.045) * ((f - a) / (b - a));
	const ent = interpolate(f - a, [0, 4], [1, 0], cl), sal = interpolate(b - 1 - f, [0, 3], [1, 0], cl), e = Math.max(ent * ent, sal * sal);
	const s = lento * (1 + 0.2 * e);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#06080c'}}>
			<AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: `${p.ex}px ${p.ey}px`, filter: e > 0.01 ? `blur(${11 * e}px)` : undefined}}>
				<OffthreadVideo muted src={staticFile('base.mp4')} style={{width: 1080, height: 1920}} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
const Degradado: React.FC<{win: boolean}> = ({win}) => win ? null : <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(6,10,18,.38) 0%,rgba(6,10,18,.12) 20%,transparent 30%)'}} />;

const Nombre: React.FC<{n: string; ap: string; d: number}> = ({n, ap, d}) => {
	const f = useCurrentFrame(), p = spring({frame: f - 3, fps: 25, config: {damping: 17, stiffness: 170}}), o = interpolate(f, [3, 7], [0, 1], cl) * interpolate(f, [d - 4, d - 1], [1, 0], cl);
	return (
		<div style={{position: 'absolute', left: 0, width: 1080, top: 280, display: 'flex', justifyContent: 'center', opacity: o, filter: f < 9 ? `blur(${interpolate(f, [3, 9], [8, 0], cl)}px)` : undefined}}>
			<div style={{fontFamily: 'MS', fontSize: 40, fontWeight: 500, letterSpacing: '-.03em', color: '#fff', whiteSpace: 'pre', padding: '13px 34px 15px', borderRadius: 26, border: `2px solid ${VID}`, background: VIDRIO, boxShadow: '0 12px 30px rgba(8,14,24,.45),inset 0 0 16px rgba(190,212,240,.25)', textShadow: '0 2px 8px rgba(12,20,32,.35)', transform: `perspective(1200px) translateY(${(1 - p) * -26}px) scale(${0.9 + 0.1 * p}) rotateY(-3deg)`}}>
				{n + ' '}<span style={{fontWeight: 800}}>{ap}</span>
			</div>
		</div>
	);
};
const Sub: React.FC<{t: string; s: number; x: number; y: number}> = ({t, s, x, y}) => {
	const f = useCurrentFrame(), p = interpolate(f, [0, 4], [0, 1], cl), q = 1 - (1 - p) * (1 - p);
	return (
		<div style={{position: 'absolute', left: x - 540, width: 1080, top: y, transform: `translateY(-50%) scale(${0.95 + 0.05 * q})`, textAlign: 'center', fontFamily: 'MS', fontWeight: 500, fontSize: s, letterSpacing: '-.03em', lineHeight: 1.1, color: '#fff', whiteSpace: 'pre', opacity: 0.25 + 0.75 * q, filter: `${p < 1 ? `blur(${(1 - q) * 7}px) ` : ''}${SH}`}}>
			{t.split('*').map((x, i) => <span key={i} style={{fontWeight: i % 2 ? 800 : 500}}>{x}</span>)}
		</div>
	);
};
type Tarj = {id: string; a: number; b: number; big: number; top: number; cx: number; L: {t: string; w: number; a: number}[][]};
const Tarjeta: React.FC<{c: Tarj}> = ({c}) => {
	const g = useCurrentFrame(), f = g + c.a, d = c.b - c.a, t = g / 25;
	const p = ease(t, 0, 0.45), o = interpolate(g, [d - 3, d], [1, 0], cl);
	return (
		<div style={{position: 'absolute', left: c.cx - 540, width: 1080, top: c.top, display: 'flex', justifyContent: 'center', opacity: Math.min(1, p * 1.8) * o, filter: p < 0.98 || o < 1 ? `blur(${Math.max(0, (1 - p) * 12 + (1 - o) * 8)}px)` : undefined, transform: `perspective(1600px) translateY(${(1 - p) * 46}px) scale(${0.9 + 0.1 * p})`}}>
			<div style={{position: 'relative', transform: `perspective(1600px) rotateY(${-3 + 1.4 * Math.sin(t * 1.4)}deg) rotateZ(.35deg)`}}>
				<div style={{borderRadius: 38, border: `2.5px solid ${VID}`, background: VIDRIO, boxShadow: '0 20px 46px rgba(8,14,24,.5),inset 0 0 24px rgba(190,212,240,.28)', padding: c.id === 'B2' ? '14px 46px 20px' : '20px 46px 26px', color: '#fff', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: 'MS', textShadow: '0 3px 12px rgba(12,20,32,.4)'}}>
					{c.L.map((l, i) => {
						const big = i === c.big;
						return <div key={i} style={{fontSize: 44, lineHeight: big ? 1 : 1.12, letterSpacing: '-.03em', display: 'flex', justifyContent: 'center', alignItems: 'baseline', columnGap: big ? 18 : 11}}>
							{l.map((w, k) => {
								const h = big && w.w === 900, q = h ? spring({frame: f - w.a, fps: 25, config: {damping: 13, stiffness: 190, mass: 0.8}}) : ease((f - w.a) / 25, 0, 0.3), v = Math.max(0, Math.min(1, q));
								const tx = w.t === '78 %' ? `${Math.round(78 * ease((f - w.a) / 25, 0, 0.55))} %` : w.t;
								return <span key={k} style={{display: 'inline-block', fontWeight: w.w, fontSize: h ? (c.id === 'B2' ? 100 : 118) : undefined, letterSpacing: h ? '-.045em' : undefined, fontVariantNumeric: 'tabular-nums', opacity: v, filter: v < 0.98 ? `blur(${(1 - v) * 8}px)` : undefined, transform: h ? `scale(${0.7 + 0.3 * q})` : `translateY(${(1 - v) * 12}px)`}}>{tx}</span>;
							})}
						</div>;
					})}
				</div>
				<div style={{position: 'absolute', right: -4, top: -10, width: 0, height: 0, transform: 'scale(.72)'}}><Asterisco p={ease(t, 0.15, 0.6)} t={t} /></div>
			</div>
		</div>
	);
};
export const Recap: React.FC<{guias?: boolean}> = ({guias}) => (
	<AbsoluteFill style={{background: '#06080c'}}>
		<Base />
		{D.nombres.map((n, i) => <Sequence key={'g' + i} from={n.a} durationInFrames={n.b - n.a} layout="none"><Degradado win={!!PL.find((p) => p.id === n.id)!.win} /></Sequence>)}
		{D.subs.map((s, i) => <Sequence key={'s' + i} from={s.a} durationInFrames={Math.max(1, s.b - s.a)} layout="none"><Sub {...s} /></Sequence>)}
		{(D.cards as Tarj[]).map((c, i) => <Sequence key={'c' + i} from={c.a} durationInFrames={c.b - c.a} layout="none"><Tarjeta c={c} /></Sequence>)}
		{D.nombres.map((n, i) => <Sequence key={'n' + i} from={n.a} durationInFrames={n.b - n.a} layout="none"><Nombre n={n.n} ap={n.ap} d={n.b - n.a} /></Sequence>)}
		{PL.filter((p) => p.pl).map((p) => { const C = PLACA[p.id]; return <Sequence key={p.id} from={p.f} durationInFrames={p.n}><C /></Sequence>; })}
		{guias && <div style={{position: 'absolute', left: 70, top: 270, width: 830, height: 1170, border: '3px solid #f0f'}} />}
	</AbsoluteFill>
);
export const Root: React.FC = () => (<>
	<Composition id="RECAP" component={Recap} durationInFrames={D.total} fps={25} width={1080} height={1920} />
	<Composition id="GUIAS" component={Recap} durationInFrames={D.total} fps={25} width={1080} height={1920} defaultProps={{guias: true}} />
</>);
