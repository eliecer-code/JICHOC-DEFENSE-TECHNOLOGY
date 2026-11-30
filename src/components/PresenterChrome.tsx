import { useEffect, useRef } from 'react';
import { chapters, scenes } from '../content/scenes';
import type { SceneDef } from '../content/types';
import { Icon } from './SceneChrome';

export type PresentationMode = 'present' | 'explore';

export function TopBar({
  scene,
  mode,
  returnScene,
  onSetMode,
  onGoHome,
  onGoTechCenter,
  onReturnOrigin,
  onOpenMenu,
  menuButtonRef,
}: {
  scene: SceneDef;
  mode: PresentationMode;
  returnScene: number | null;
  onSetMode: (mode: PresentationMode) => void;
  onGoHome: () => void;
  onGoTechCenter: () => void;
  onReturnOrigin: () => void;
  onOpenMenu: () => void;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <a
          className="wordmark"
          href="#01"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
        >
          JICHOC DEFENSE TECHNOLOGY <span>CEDE6 · Propuesta I+D+i</span>
        </a>
      </div>

      <div className="topbar-center">
        <span className="chapter-pill tabular">
          Cap. {scene.chapterId} · {scene.chapterTitle}
        </span>
        <div className="mode-switch" role="group" aria-label="Modalidad de visualización">
          <button
            type="button"
            aria-pressed={mode === 'present'}
            onClick={() => onSetMode('present')}
          >
            <Icon kind="present" />
            Presentación
          </button>
          <button
            type="button"
            aria-pressed={mode === 'explore'}
            onClick={() => onSetMode('explore')}
          >
            <Icon kind="scroll" />
            Exploración
          </button>
        </div>
      </div>

      <div className="topbar-right">
        {returnScene !== null && (
          <button type="button" className="btn-primary" onClick={onReturnOrigin}>
            Volver a escena {scenes[returnScene]?.id}
          </button>
        )}
        <button type="button" onClick={onGoTechCenter} aria-label="Ir al Technology Center">
          <Icon kind="center" />
          <span className="hide-mobile">Technology Center</span>
        </button>
        <button
          ref={menuButtonRef}
          type="button"
          onClick={onOpenMenu}
          aria-label="Índice"
        >
          <Icon kind="menu" />
          Índice
        </button>
      </div>
    </header>
  );
}

export function BottomControls({
  sceneIndex,
  total,
  reducedMotion,
  systemReduced,
  reducedGraphics,
  notesOpen,
  isFullscreen,
  onPrev,
  onNext,
  onResetScene,
  onToggleMotion,
  onToggleGraphics,
  onToggleNotes,
  onToggleFullscreen,
}: {
  sceneIndex: number;
  total: number;
  reducedMotion: boolean;
  systemReduced: boolean;
  reducedGraphics: boolean;
  notesOpen: boolean;
  isFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onResetScene: () => void;
  onToggleMotion: () => void;
  onToggleGraphics: () => void;
  onToggleNotes: () => void;
  onToggleFullscreen: () => void;
}) {
  const pct = ((sceneIndex + 1) / total) * 100;
  return (
    <footer className="controls">
      <div className="controls-left">
        <div className="progress-wrap tabular" aria-label={`Escena ${sceneIndex + 1} de ${total}`}>
          <span>
            {String(sceneIndex + 1).padStart(2, '0')} / {total}
          </span>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <div className="controls-center">
        <button type="button" onClick={onResetScene} aria-label="Reiniciar escena">
          <Icon kind="reset" />
          <span className="hide-mobile">Reiniciar escena</span>
        </button>
        <button
          type="button"
          aria-pressed={notesOpen}
          onClick={onToggleNotes}
          aria-label="Notas de ensayo"
        >
          <Icon kind="notes" />
          <span className="hide-mobile">Notas</span>
        </button>
        <button
          type="button"
          aria-pressed={reducedGraphics}
          onClick={onToggleGraphics}
        >
          {reducedGraphics ? 'Modo 2D' : 'Modo 3D'}
        </button>
        <button
          type="button"
          aria-pressed={reducedMotion}
          disabled={systemReduced}
          title={systemReduced ? 'Activado por preferencia del sistema' : undefined}
          onClick={onToggleMotion}
        >
          Movimiento reducido
        </button>
        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
          title={isFullscreen ? 'Salir de pantalla completa (F)' : 'Pantalla completa (F)'}
        >
          <Icon kind="full" />
        </button>
      </div>

      <div className="controls-right">
        <button type="button" onClick={onPrev} disabled={sceneIndex === 0} aria-label="Anterior">
          <Icon kind="left" />
          Anterior
        </button>
        <button type="button" onClick={onNext} disabled={sceneIndex === total - 1} aria-label="Siguiente">
          Siguiente
          <Icon kind="right" />
        </button>
      </div>
    </footer>
  );
}

export function ChapterDrawer({
  open,
  currentIndex,
  onClose,
  onSelectScene,
  onRestartPresentation,
}: {
  open: boolean;
  currentIndex: number;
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
        <h2 id="index-dialog-title">Índice de capítulos y escenas (28)</h2>
        <button type="button" autoFocus onClick={onClose}>
          Cerrar
        </button>
      </div>

      <div className="dialog-chapters">
        {chapters.map((chapter) => (
          <section key={chapter.id} className="dialog-chapter-group">
            <h3>
              Cap. {chapter.id} · {chapter.title}
            </h3>
            <ol>
              {scenes
                .filter((s) => s.chapterId === chapter.id)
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
                      <span>{s.id}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
            </ol>
          </section>
        ))}
      </div>

      <div className="dialog-actions">
        <button type="button" className="btn-primary" onClick={onRestartPresentation}>
          Reiniciar presentación completa
        </button>
        <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-steel)' }}>
          Atajos: ← / → o Espacio navegar · F pantalla completa · M índice · T Technology Center · N notas · R reiniciar escena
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
      <div className="notes-drawer-head">
        <strong>NOTAS DE ENSAYO · ESCENA {scene.id}</strong>
        <button type="button" onClick={onClose} style={{ minHeight: '1.75rem', padding: '0.2rem 0.55rem' }}>
          Ocultar
        </button>
      </div>
      <p>{scene.presenterNotes}</p>
      <p className="notes-source">Fuente documental: {scene.source} · Estado: {scene.validationStatus}</p>
    </aside>
  );
}
