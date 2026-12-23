import { useRef } from 'react';
import { useBlockMotion } from '../motion/motion';
import { Slide01Hero } from './Slide01Hero';
import { Slide02OsrfCore } from './Slide02OsrfCore';
import { Slide03ShieldOverview } from './Slide03ShieldOverview';
import { Slide04RadarVirtualEnv } from './Slide04RadarVirtualEnv';
import { Slide05RfProtection } from './Slide05RfProtection';
import { Slide06UavCommand } from './Slide06UavCommand';
import { Slide07ShieldRoadmap } from './Slide07ShieldRoadmap';
import { Slide08Closing } from './Slide08Closing';
import type { SceneProps } from './types';

function renderSceneBody(props: SceneProps) {
  switch (props.scene.id) {
    case '01': return <Slide01Hero {...props} />;
    case '02': return <Slide02OsrfCore {...props} />;
    case '03': return <Slide03ShieldOverview {...props} />;
    case '04': return <Slide04RadarVirtualEnv {...props} />;
    case '05': return <Slide05RfProtection {...props} />;
    case '06': return <Slide06UavCommand {...props} />;
    case '07': return <Slide07ShieldRoadmap {...props} />;
    case '08': return <Slide08Closing {...props} />;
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
