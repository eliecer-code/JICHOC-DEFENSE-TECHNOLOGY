export type ValidationStatus =
  | 'Documentado'
  | 'Conceptual'
  | 'Ilustrativo'
  | 'Pendiente'
  | 'Aprobado';

export type AnimationType =
  | 'opening-cinematic'
  | 'editorial-reveal'
  | 'layered-spatial'
  | 'flip-organize'
  | 'split-convergence'
  | 'sculpture-orbit'
  | 'dual-bifurcation'
  | 'campus-showcase'
  | 'stage-sequence'
  | 'svg-draw'
  | 'timeline-horizontal'
  | 'closing-cinematic';

export type InteractionMode =
  | 'editorial'
  | 'sequence-control'
  | '3d-layers'
  | 'flip-sort'
  | '3d-sculpture'
  | '3d-campus'
  | 'shield-center'
  | 'agent-workbench'
  | 'document-graph'
  | 'hypothesis-matrix'
  | 'building-4d'
  | 'capacity-lab'
  | 'tech-center'
  | 'roadmap-tabs';

export interface ChapterDef {
  id: string;
  title: string;
  sceneStart: number;
  sceneEnd: number;
}

export interface SceneAssetRef {
  id: string;
  label: string;
  kind: '3d-procedural' | 'svg' | 'image' | 'dataset';
  status: ValidationStatus;
}

export interface SceneDef {
  id: string;
  index: number;
  chapterId: string;
  chapterTitle: string;
  title: string;
  subtitle?: string;
  lead: string;
  theme: 'dark' | 'navy' | 'light';
  presenterNotes: string;
  source: string;
  validationStatus: ValidationStatus;
  animationType: AnimationType;
  interactionMode: InteractionMode;
  disclaimer?: string;
  assets: SceneAssetRef[];
}
