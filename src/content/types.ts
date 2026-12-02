export type MotionIdentity =
  | 'hero-reveal'
  | 'portfolio-converge'
  | 'core-radiate'
  | 'shield-map-sync'
  | 'terrain-ascend'
  | 'stage-morph'
  | 'cycle-orchestrate'
  | 'spacetime-unfold'
  | 'ecosystem-unite'
  | 'bridge-align'
  | 'roadmap-ascend'
  | 'closing-beacon';

export interface BlockDef {
  id: string;
  title: string;
  sceneStart: number;
  sceneEnd: number;
}

export interface SceneDef {
  id: string;
  index: number;
  blockId: string;
  blockTitle: string;
  title: string;
  subtitle?: string;
  lead?: string;
  motionIdentity: MotionIdentity;
  interactive: boolean;
  presenterNotes: string;
}
