import { useEffect, useRef } from 'react';
import { blocks, scenes } from '../content/scenes';
import type { SceneDef } from '../content/types';
import { Icon } from './SceneChrome';

export function BottomPerimeter({
  scene,
  total,
  returnScene,
  notesOpen,
  isFullscreen,
  menuButtonRef,
  onPrev,
  onNext,
  onOpenMenu,
  onReturnOrigin,
  onToggleNotes,
  onToggleFullscreen,
  onResetScene,
}: {
  scene: SceneDef;
  total: number;
  returnScene: number | null;
  notesOpen: boolean;
  isFullscreen: boolean;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
  onPrev: () => void;
  onNext: () => void;
  onOpenMenu: () => void;
  onReturnOrigin: () => void;
  onToggleNotes: () => void;
  onToggleFullscreen: () => void;
  onResetScene: () => void;
}) {
  const pct = ((scene.index + 1) / total) * 100;

  return (
    <>
      <footer className="perim-bottom">
        <div className="perim-meta">
          {scene.index > 0 && (
            <>
              <img
                src="/brand/jichoc-logo.png"
                alt="Logo JICHOC CONSULTORÍA S.A.S."
                className="perim-brand-logo"
                draggable={false}
              />
              <span className="perim-sep" aria-hidden="true" />
            </>
          )}
          <span className="perim-counter tabular">
            {String(scene.index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span className="perim-projection-note">Visualización de la tecnología proyectada</span>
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
            aria-label="Lámina anterior"
            title="Anterior (←)"
          >
            <Icon kind="left" />
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={scene.index === total - 1}
            aria-label="Lámina siguiente"
            title="Siguiente (→ o Espacio)"
          >
            <Icon kind="right" />
          </button>
          <span className="dock-sep" aria-hidden="true" />
          <button ref={menuButtonRef} type="button" onClick={onOpenMenu} aria-label="Índice" title="Índice (M)">
            <Icon kind="menu" />
            <span className="hide-mobile">Índice</span>
          </button>
          <button type="button" aria-pressed={notesOpen} onClick={onToggleNotes} aria-label="Notas" title="Notas del expositor (N)">
            <Icon kind="notes" />
            <span className="hide-mobile">Notas</span>
          </button>
          {scene.interactive && (
            <button type="button" onClick={onResetScene} aria-label="Restablecer vista" title="Restablecer vista (R)">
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
  reducedGraphics,
  onToggleMotion,
  onToggleGraphics,
  onClose,
  onSelectScene,
  onRestartPresentation,
}: {
  open: boolean;
  currentIndex: number;
  reducedMotion: boolean;
  systemReduced: boolean;
  reducedGraphics: boolean;
  onToggleMotion: () => void;
  onToggleGraphics: () => void;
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
          Índice de la presentación ({scenes.length} láminas)
        </h2>
        <button type="button" autoFocus onClick={onClose}>
          Cerrar
        </button>
      </div>

      <div className="dialog-blocks">
        {blocks.map((block) => (
          <section key={block.id} className="dialog-block">
            <h3>{block.title}</h3>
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
            Volver al inicio
          </button>
          <button
            type="button"
            aria-pressed={reducedMotion}
            disabled={systemReduced}
            onClick={onToggleMotion}
          >
            {reducedMotion ? 'Movimiento reducido: activo' : 'Movimiento reducido'}
          </button>
          <button
            type="button"
            aria-pressed={reducedGraphics}
            onClick={onToggleGraphics}
          >
            {reducedGraphics ? 'Respaldo 2D: activo' : 'Modo respaldo 2D'}
          </button>
        </div>
        <span className="t-meta t-muted">
          ← / → / Espacio avanzar · M índice · T Technology Center · N notas · F pantalla completa · R restablecer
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
    <aside className="notes-drawer" aria-label="Notas del expositor">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <strong className="t-meta t-accent">
          NOTAS DEL EXPOSITOR · LÁMINA {scene.id}
        </strong>
        <button type="button" onClick={onClose} style={{ padding: '5px 12px' }}>
          Ocultar
        </button>
      </div>
      <p className="t-body" style={{ margin: 0 }}>{scene.presenterNotes}</p>
    </aside>
  );
}
