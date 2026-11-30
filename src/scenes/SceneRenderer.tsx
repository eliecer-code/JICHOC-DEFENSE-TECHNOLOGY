import { useRef } from 'react';
import { useBlockMotion } from '../motion/motion';
import { Block01Opening } from './Block01Opening';
import { Scene02Problem, Scene03Framework } from './Block02Problem';
import { Block03OsrfCore } from './Block03OsrfCore';
import { Scene05ShieldIntro, Scene06ShieldDiorama, Scene07ShieldHorizons, Scene08ShieldValidation } from './Block04Shield';
import { Scene09IntelligenceOverview, Scene10IntelligenceCase, Scene11Intelligence4D } from './Block05Intelligence';
import { Block06TechCenter } from './Block06TechCenter';
import { Scene13Methodology, Scene14RoadmapGovernance } from './Block07Research';
import { Block08Cooperation } from './Block08Cooperation';
import type { SceneProps } from './types';

function renderSceneBody(props: SceneProps) {
  switch (props.scene.id) {
    case '01': return <Block01Opening {...props} />;
    case '02': return <Scene02Problem {...props} />;
    case '03': return <Scene03Framework {...props} />;
    case '04': return <Block03OsrfCore {...props} />;
    case '05': return <Scene05ShieldIntro {...props} />;
    case '06': return <Scene06ShieldDiorama {...props} />;
    case '07': return <Scene07ShieldHorizons {...props} />;
    case '08': return <Scene08ShieldValidation {...props} />;
    case '09': return <Scene09IntelligenceOverview {...props} />;
    case '10': return <Scene10IntelligenceCase {...props} />;
    case '11': return <Scene11Intelligence4D {...props} />;
    case '12': return <Block06TechCenter {...props} />;
    case '13': return <Scene13Methodology {...props} />;
    case '14': return <Scene14RoadmapGovernance {...props} />;
    case '15': return <Block08Cooperation {...props} />;
    default: return <Block01Opening {...props} />;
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
      aria-label={`Escena ${props.scene.id}: ${props.scene.title}`}
    >
      {renderSceneBody(props)}
    </section>
  );
}
