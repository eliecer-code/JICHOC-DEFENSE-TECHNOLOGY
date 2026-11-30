export type SceneTheme = 'dark' | 'light';

export type ValidationStatus =
  | 'Conceptual'
  | 'Documentado'
  | 'Ilustrativo'
  | 'Pendiente';

export type MotionIdentity =
  | 'opening-mask'
  | 'problem-split'
  | 'osrf-core'
  | 'shield-sequence'
  | 'intel-flow'
  | 'center-hub'
  | 'research-timeline'
  | 'closing-return';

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
  lead: string;
  theme: SceneTheme;
  source: string;
  validationStatus: ValidationStatus;
  statusLabel: string;
  motionIdentity: MotionIdentity;
  interactive: boolean;
  presenterNotes: string;
}
