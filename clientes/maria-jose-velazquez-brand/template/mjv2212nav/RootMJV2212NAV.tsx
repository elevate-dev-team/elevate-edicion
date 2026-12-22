import {Composition} from 'remotion';
import {Placa1, Placa2, Placa3, FR, FPS} from './mjv2212nav/Video';
const b = {fps: FPS, width: 1080, height: 1350} as const;
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="P1" component={Placa1} durationInFrames={FR[0]} {...b} defaultProps={{fijo: false}} />
    <Composition id="P2" component={Placa2} durationInFrames={FR[1]} {...b} defaultProps={{fijo: false}} />
    <Composition id="P3" component={Placa3} durationInFrames={FR[2]} {...b} defaultProps={{fijo: false}} />
  </>
);
