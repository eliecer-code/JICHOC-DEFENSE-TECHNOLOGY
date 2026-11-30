import type { SceneDef, ValidationStatus } from '../content/types';

export function Icon({
  kind,
}: {
  kind: 'menu' | 'left' | 'right' | 'full' | 'reset' | 'notes' | 'center' | 'scroll' | 'present';
}) {
  const paths: Record<typeof kind, string> = {
    menu: 'M4 6h16M4 12h16M4 18h16',
    left: 'M19 12H5m6-6-6 6 6 6',
    right: 'M5 12h14m-6-6 6 6-6 6',
    full: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
    reset: 'M4 12a8 8 0 1 0 2.3-5.6L4 8.7M4 4v4.7h4.7',
    notes: 'M5 4h14v16H5zM8 9h8M8 13h8M8 17h5',
    center: 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5',
    scroll: 'M6 5h12M6 12h12M6 19h8',
    present: 'M3 5h18v12H3zM9 20h6',
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[kind]} />
    </svg>
  );
}

export function SceneHeader({
  scene,
  headingId,
}: {
  scene: SceneDef;
  headingId: string;
}) {
  return (
    <header className="scene-head" data-motion="lead">
      <h1 id={headingId} tabIndex={-1} className="scene-title">
        {scene.title}
      </h1>
      {scene.subtitle && <p className="scene-subtitle">{scene.subtitle}</p>}
      <p className="scene-lead">{scene.lead}</p>
    </header>
  );
}

export function DisclaimerBar({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <p className="disclaimer-line" data-motion="support">
      <span>{text}</span>
    </p>
  );
}

export function SceneMeta({ scene }: { scene: SceneDef }) {
  const status: Record<ValidationStatus, string> = {
    Conceptual: 'Propuesta conceptual',
    Ilustrativo: 'Demostración ilustrativa',
    Documentado: 'Descrito en la propuesta',
    Pendiente: 'Pendiente de validación',
    Aprobado: 'Aprobado',
  };
  return (
    <footer className="scene-meta">
      <span>{status[scene.validationStatus]}</span>
      <span>{scene.source}</span>
    </footer>
  );
}
