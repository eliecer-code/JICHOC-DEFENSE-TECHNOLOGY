import { useRef } from 'react';
import { useBlockMotion } from '../motion/motion';
import { Slide01Hero } from './Slide01Hero';
import { Slide02Portfolio } from './Slide02Portfolio';
import { Slide03OsrfCore } from './Slide03OsrfCore';
import { Slide04ShieldOverview } from './Slide04ShieldOverview';
import { Slide05VirtualEnv } from './Slide05VirtualEnv';
import { Slide06RfAndUav } from './Slide06RfAndUav';
import { Slide07Intelligence } from './Slide07Intelligence';
import { Slide08Simulation4D } from './Slide08Simulation4D';
import { Slide09TechCenter } from './Slide09TechCenter';
import { Slide10Integration } from './Slide10Integration';
import { Slide11Roadmap } from './Slide11Roadmap';
import { Slide12Closing } from './Slide12Closing';
import type { SceneProps } from './types';

function renderSceneBody(props: SceneProps) {
  switch (props.scene.id) {
    case '01': return <Slide01Hero {...props} />;
    case '02': return <Slide02Portfolio {...props} />;
    case '03': return <Slide03OsrfCore {...props} />;
    case '04': return <Slide04ShieldOverview {...props} />;
    case '05': return <Slide05VirtualEnv {...props} />;
    case '06': return <Slide06RfAndUav {...props} />;
    case '07': return <Slide07Intelligence {...props} />;
    case '08': return <Slide08Simulation4D {...props} />;
    case '09': return <Slide09TechCenter {...props} />;
    case '10': return <Slide10Integration {...props} />;
    case '11': return <Slide11Roadmap {...props} />;
    case '12': return <Slide12Closing {...props} />;
    default: return <Slide01Hero {...props} />;
  }
}

export function SceneRenderer({
  instantEntrance,
  ...props
}: SceneProps & { instantEntrance: boolean }) {
  const containerRef = useRef<HTMLElement>(null);

  useBlockMotion(
    containerRef,
    `${props.scene.id}-${props.resetCount}`,
    props.scene.motionIdentity,
    instantEntrance,
    props.reducedMotion,
  );

  return (
    <section
      ref={containerRef}
      id={`scene-section-${props.scene.id}`}
      className="scene-shell"
      aria-label={`Lámina ${props.scene.id}: ${props.scene.title}`}
    >
      {renderSceneBody(props)}
    </section>
  );
}
