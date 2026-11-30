import { useRef } from 'react';
import { useSceneEntrance } from '../motion/motion';
import type { SceneProps } from './types';
import { Scene01Opening, Scene02Identity } from './Chapter01Opening';
import { Scene03Environment, Scene04Information, Scene05Question } from './Chapter02Challenge';
import { Scene06OsrfCore, Scene07TwoProducts } from './Chapter03OsrfCore';
import {
  Scene08ShieldIntro,
  Scene09ShieldStages,
  Scene10ShieldExplorer,
  Scene11ShieldCenter,
  Scene12ShieldValidation,
} from './Chapter04Shield';
import {
  Scene13IntelIntro,
  Scene14IntelCapabilities,
  Scene15SyntheticCase,
  Scene16ConsultantAgent,
  Scene17DocumentGraph,
  Scene18HypothesisMatrix,
} from './Chapter05Intelligence';
import { Scene19Multidimensional, Scene20ContinuityLab } from './Chapter06SimLab';
import { Scene21TechCenter } from './Chapter07TechCenter';
import {
  Scene22Methodology,
  Scene23Evaluation,
  Scene24Status,
  Scene25Roadmap,
  Scene26Governance,
} from './Chapter08Research';
import { Scene27Cooperation, Scene28Closing } from './Chapter09Cooperation';

const sceneComponents = [
  Scene01Opening,
  Scene02Identity,
  Scene03Environment,
  Scene04Information,
  Scene05Question,
  Scene06OsrfCore,
  Scene07TwoProducts,
  Scene08ShieldIntro,
  Scene09ShieldStages,
  Scene10ShieldExplorer,
  Scene11ShieldCenter,
  Scene12ShieldValidation,
  Scene13IntelIntro,
  Scene14IntelCapabilities,
  Scene15SyntheticCase,
  Scene16ConsultantAgent,
  Scene17DocumentGraph,
  Scene18HypothesisMatrix,
  Scene19Multidimensional,
  Scene20ContinuityLab,
  Scene21TechCenter,
  Scene22Methodology,
  Scene23Evaluation,
  Scene24Status,
  Scene25Roadmap,
  Scene26Governance,
  Scene27Cooperation,
  Scene28Closing,
];

export function SceneRenderer({
  instantEntrance,
  ...props
}: SceneProps & { instantEntrance: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const Component = sceneComponents[props.scene.index] ?? Scene01Opening;

  useSceneEntrance(
    sectionRef,
    `${props.scene.id}-${props.resetCount}`,
    instantEntrance || props.mode === 'explore',
    props.reducedMotion,
  );

  return (
    <section
      ref={sectionRef}
      id={`scene-section-${props.scene.id}`}
      data-scene-index={props.scene.index}
      className={`scene scene--${props.scene.theme} ${props.scene.interactionMode === 'tech-center' ? 'scene--tech-center' : ''} ${props.mode === 'explore' ? 'scroll-reveal-block' : ''}`}
      aria-labelledby={`scene-title-${props.scene.id}`}
    >
      <Component {...props} />
    </section>
  );
}
