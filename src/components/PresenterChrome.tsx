import { useEffect, useRef } from 'react';
import { blocks, scenes } from '../content/scenes';
import type { SceneDef } from '../content/types';
import { Icon } from './SceneChrome';

export function TopPerimeter({ scene }: { scene: SceneDef }) {
  const isAmberStatus = scene.validationStatus === 'Pendiente' || scene.validationStatus === 'Ilustrativo';
  return (
    <header className="perim-top" aria-label="Contexto de capítulo">
      <span>{scene.blockId} · {scene.blockTitle}</span>
      <span className={`perim-status ${isAmberStatus ? 'perim-status--amber' : ''}`}>
        {scene.statusLabel}
      </span>
    </header>
  );
}

export function BottomPerimeter({
  scene,
  total,
  returnScene,
  notesOpen,
  reducedGraphics,
  isFullscreen,
  menuButtonRef,
  onPrev,
  onNext,
  onOpenMenu,
  onGoTechCenter,
  onReturnOrigin,
  onToggleNotes,
  onToggleGraphics,
  onToggleFullscreen,
  onResetScene,
}: {
  scene: SceneDef;
  total: number;
  returnScene: number | null;
  notesOpen: boolean;
  reducedGraphics: boolean;
  isFullscreen: boolean;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
  onPrev: () => void;
  onNext: () => void;
  onOpenMenu: () => void;
  onGoTechCenter: () => void;
  onReturnOrigin: () => void;
  onToggleNotes: () => void;
  onToggleGraphics: () => void;
  onToggleFullscreen: () => void;
  onResetScene: () => void;
}) {
  const pct = ((scene.index + 1) / total) * 100;

  return (
    <>
      <footer className="perim-bottom">
        <div className="perim-meta">
          <span className="perim-counter tabular">
            {String(scene.index + 1).padStart(2, '0')} / {total}
          </span>
          <span>{scene.source}</span>
        </div>

        <nav className="micro-dock" aria-label="Controles de presentación">
          {returnScene !== null && (
            <>
              <button type="button" className="btn-accent" onClick={onReturnOrigin}>
                Volver a {scenes[returnScene]?.id}
              </button>
              <span className="dock-sep" aria-hidden="true" />
            </>
          )}
          <button
            type="button"
            onClick={onPrev}
            disabled={scene.index === 0}
            aria-label="Escena anterior"
            title="Anterior (←)"
          >
            <Icon kind="left" />
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={scene.index === total - 1}
            aria-label="Escena siguiente"
            title="Siguiente (→ o Espacio)"
          >
            <Icon kind="right" />
          </button>
          <span className="dock-sep" aria-hidden="true" />
          <button ref={menuButtonRef} type="button" onClick={onOpenMenu} aria-label="Índice" title="Índice (M)">
            <Icon kind="menu" />
            <span className="hide-mobile">Índice</span>
          </button>
          <button type="button" onClick={onGoTechCenter} aria-label="Technology Center" title="Technology Center (T)">
            <Icon kind="center" />
            <span className="hide-mobile">Centro</span>
          </button>
          <button type="button" aria-pressed={notesOpen} onClick={onToggleNotes} aria-label="Notas" title="Notas (N)">
            <Icon kind="notes" />
            <span className="hide-mobile">Notas</span>
          </button>
          <button
            type="button"
            aria-pressed={reducedGraphics}
            onClick={onToggleGraphics}
            aria-label={reducedGraphics ? 'Activar modo 3D' : 'Cambiar a modo 2D'}
            title={reducedGraphics ? 'Cambiar a 3D' : 'Cambiar a 2D'}
          >
            <Icon kind="layers" />
            <span className="hide-mobile">{reducedGraphics ? '2D' : '3D'}</span>
          </button>
          {scene.interactive && (
            <button type="button" onClick={onResetScene} aria-label="Reiniciar escena" title="Reiniciar escena (R)">
              <Icon kind="reset" />
            </button>
          )}
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
            title="Pantalla completa (F)"
          >
            <Icon kind="full" />
          </button>
        </nav>
      </footer>

      <div className="micro-progress-track" aria-hidden="true">
        <div className="micro-progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </>
  );
}

export function ChapterDrawer({
  open,
  currentIndex,
  reducedMotion,
  systemReduced,
  onToggleMotion,
  onClose,
  onSelectScene,
  onRestartPresentation,
}: {
  open: boolean;
  currentIndex: number;
  reducedMotion: boolean;
  systemReduced: boolean;
  onToggleMotion: () => void;
  onClose: () => void;
  onSelectScene: (index: number) => void;
  onRestartPresentation: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="chapter-dialog"
      aria-labelledby="index-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="dialog-head">
        <h2 id="index-dialog-title" className="t-h2">
          Índice de bloques y escenas (15)
        </h2>
        <button type="button" autoFocus onClick={onClose}>
          Cerrar
        </button>
      </div>

      <div className="dialog-blocks">
        {blocks.map((block) => (
          <section key={block.id} className="dialog-block">
            <h3>Bloque {block.id} · {block.title}</h3>
            <ol>
              {scenes
                .filter((s) => s.blockId === block.id)
                .map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={s.index === currentIndex ? 'step' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectScene(s.index);
                      }}
                    >
                      <span className="mono tabular t-accent">{s.id}</span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
            </ol>
          </section>
        ))}
      </div>

      <div className="dialog-foot">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn-accent" onClick={onRestartPresentation}>
            Reiniciar recorrido completo
          </button>
          <button
            type="button"
            aria-pressed={reducedMotion}
            disabled={systemReduced}
            onClick={onToggleMotion}
          >
            {reducedMotion ? 'Movimiento reducido: activo' : 'Movimiento reducido'}
          </button>
        </div>
        <span className="t-meta t-muted">
          Atajos: ← / → / Espacio navegar · M índice · T Centro · N notas · F pantalla completa · R reiniciar
        </span>
      </div>
    </dialog>
  );
}

export function RehearsalNotes({
  open,
  scene,
  onClose,
}: {
  open: boolean;
  scene: SceneDef;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <aside className="notes-drawer" aria-label="Notas de ensayo del expositor">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <strong className="t-meta t-accent">
          NOTAS DE ENSAYO · ESCENA {scene.id}
        </strong>
        <button type="button" onClick={onClose} style={{ padding: '5px 12px' }}>
          Ocultar
        </button>
      </div>
      <p className="t-body" style={{ margin: '0 0 12px' }}>{scene.presenterNotes}</p>
      <p className="t-meta t-muted" style={{ margin: 0 }}>
        Fuente: {scene.source} · Estado: {scene.validationStatus}
      </p>
    </aside>
  );
}
