import { useCallback, useEffect, useRef, useState } from 'react';
import { scenes } from './content/scenes';
import { BottomPerimeter, ChapterDrawer, RehearsalNotes } from './components/PresenterChrome';
import { SceneErrorBoundary } from './components/SceneErrorBoundary';
import { SceneRenderer } from './scenes/SceneRenderer';

function parseHashScene(): { index: number; invalid: boolean } {
  if (!location.hash || location.hash === '#') return { index: 0, invalid: false };
  const match = /^#(\d{2})$/.exec(location.hash);
  if (match) {
    const num = Number(match[1]);
    if (num >= 1 && num <= scenes.length) return { index: num - 1, invalid: false };
  }
  return { index: 0, invalid: true };
}

const TECH_CENTER_INDEX = 8; // Lámina 09 · JICHOC TECHNOLOGY CENTER

export function App() {
  const initial = parseHashScene();
  const [sceneIndex, setSceneIndex] = useState(initial.index);
  const [manualReducedMotion, setManualReducedMotion] = useState(false);
  const [systemReduced, setSystemReduced] = useState(() =>
    typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [reducedGraphics, setReducedGraphics] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(() => Boolean(document.fullscreenElement));
  const [menuOpen, setMenuOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [notice, setNotice] = useState(
    initial.invalid ? 'Enlace no reconocido; se mostró la apertura.' : '',
  );
  const [instantEntrance, setInstantEntrance] = useState(false);
  const [returnScene, setReturnScene] = useState<number | null>(null);
  const [globalEpoch, setGlobalEpoch] = useState(0);
  const [sceneResets, setSceneResets] = useState<Record<number, number>>({});
  const [sceneInitialMode, setSceneInitialMode] = useState<string | undefined>(undefined);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const focusStageRef = useRef(false);

  const reducedMotion = manualReducedMotion || systemReduced;
  const activeScene = scenes[sceneIndex] ?? scenes[0];

  const navigate = useCallback(
    (nextIndex: number, opts?: { instant?: boolean; returnOrigin?: boolean; initialMode?: string }) => {
      if (nextIndex < 0 || nextIndex >= scenes.length) return;
      const target = scenes[nextIndex];
      if (opts?.returnOrigin && sceneIndex !== nextIndex) {
        setReturnScene(sceneIndex);
      } else if (nextIndex === TECH_CENTER_INDEX) {
        setReturnScene(null);
      }

      history.pushState(null, '', `#${target.id}`);
      focusStageRef.current = true;
      setInstantEntrance(Boolean(opts?.instant));
      setSceneInitialMode(opts?.initialMode);
      setNotice('');
      setSceneIndex(nextIndex);
    },
    [sceneIndex],
  );

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
      setNotice('');
    } catch {
      setNotice('Pantalla completa no disponible en este entorno.');
    }
  }, []);

  const resetCurrentScene = useCallback(() => {
    setSceneResets((prev) => ({
      ...prev,
      [sceneIndex]: (prev[sceneIndex] ?? 0) + 1,
    }));
    setNotice(`Vista ${activeScene.id} restablecida.`);
  }, [activeScene.id, sceneIndex]);

  const restartPresentation = useCallback(() => {
    setGlobalEpoch((e) => e + 1);
    setSceneResets({});
    setReturnScene(null);
    setMenuOpen(false);
    navigate(0, { instant: true });
  }, [navigate]);

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => setSystemReduced(mq.matches);
    const onFull = () => setIsFullscreen(Boolean(document.fullscreenElement));
    const onHash = () => {
      const parsed = parseHashScene();
      if (parsed.invalid) setNotice('Enlace no válido; se mostró la lámina 01.');
      focusStageRef.current = parsed.index !== sceneIndex;
      setInstantEntrance(true);
      setSceneInitialMode(undefined);
      setSceneIndex(parsed.index);
    };

    mq.addEventListener('change', onMotion);
    document.addEventListener('fullscreenchange', onFull);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onHash);
    return () => {
      mq.removeEventListener('change', onMotion);
      document.removeEventListener('fullscreenchange', onFull);
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onHash);
    };
  }, [sceneIndex]);

  // Precarga temprana del motor WebGL
  useEffect(() => {
    if (reducedGraphics) return;
    const t = window.setTimeout(() => {
      void import('./three/Stage3D').catch(() => {});
    }, 150);
    return () => window.clearTimeout(t);
  }, [reducedGraphics]);

  // Gestión accesible del foco al cambiar de lámina
  useEffect(() => {
    if (!focusStageRef.current) return;
    focusStageRef.current = false;
    const h1 = document.querySelector<HTMLElement>(`#scene-section-${activeScene.id} h1`);
    if (h1) {
      h1.tabIndex = -1;
      h1.focus({ preventScroll: true });
    }
  }, [activeScene.id]);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(''), 2600);
    return () => window.clearTimeout(t);
  }, [notice]);

  // Atajos de teclado del expositor con guardas de foco
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.repeat || e.altKey || e.ctrlKey || e.metaKey || menuOpen) return;
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest('input, textarea, select, [contenteditable], [role="slider"], [role="tablist"]')) {
        return;
      }

      if (e.key === 'Escape' && notesOpen) {
        setNotesOpen(false);
        return;
      }

      const keyLower = e.key.toLowerCase();
      if (keyLower === 'f') {
        e.preventDefault();
        void toggleFullscreen();
        return;
      }
      if (keyLower === 'm') {
        e.preventDefault();
        setMenuOpen((v) => !v);
        return;
      }
      if (keyLower === 'n') {
        e.preventDefault();
        setNotesOpen((v) => !v);
        return;
      }
      if (keyLower === 't') {
        e.preventDefault();
        navigate(TECH_CENTER_INDEX, { instant: true, returnOrigin: true });
        return;
      }
      if (keyLower === 'r' && activeScene.interactive) {
        e.preventDefault();
        resetCurrentScene();
        return;
      }

      if (e.key === ' ' && target?.closest('button, a, summary, [role="button"]')) return;

      const map: Record<string, number> = {
        ArrowRight: sceneIndex + 1,
        ' ': sceneIndex + 1,
        ArrowLeft: sceneIndex - 1,
        Home: 0,
        End: scenes.length - 1,
      };
      const targetIdx = map[e.key];
      if (targetIdx !== undefined) {
        e.preventDefault();
        navigate(targetIdx, { instant: true });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeScene.interactive, menuOpen, navigate, notesOpen, resetCurrentScene, sceneIndex, toggleFullscreen]);

  return (
    <div className={`deck ${reducedMotion ? 'reduce-motion' : ''}`}>
      <main className="stage" id="presentacion">
        <SceneErrorBoundary sceneId={activeScene.id} onReset={resetCurrentScene}>
          <SceneRenderer
            key={`${activeScene.id}-${globalEpoch}-${sceneResets[activeScene.index] ?? 0}`}
            scene={activeScene}
            reducedMotion={reducedMotion}
            reducedGraphics={reducedGraphics}
            resetCount={sceneResets[activeScene.index] ?? 0}
            initialMode={sceneInitialMode}
            instantEntrance={instantEntrance}
            navigate={navigate}
            restartAll={restartPresentation}
          />
        </SceneErrorBoundary>
      </main>

      <BottomPerimeter
        scene={activeScene}
        total={scenes.length}
        returnScene={returnScene}
        notesOpen={notesOpen}
        isFullscreen={isFullscreen}
        menuButtonRef={menuButtonRef}
        onPrev={() => navigate(sceneIndex - 1, { instant: true })}
        onNext={() => navigate(sceneIndex + 1, { instant: true })}
        onOpenMenu={() => setMenuOpen(true)}
        onReturnOrigin={() => {
          if (returnScene !== null) {
            const origin = returnScene;
            setReturnScene(null);
            navigate(origin, { instant: true });
          }
        }}
        onToggleNotes={() => setNotesOpen((v) => !v)}
        onToggleFullscreen={toggleFullscreen}
        onResetScene={resetCurrentScene}
      />

      <RehearsalNotes open={notesOpen} scene={activeScene} onClose={() => setNotesOpen(false)} />

      <p className="notice-toast" role="status" aria-live="polite">
        {notice}
      </p>

      <ChapterDrawer
        open={menuOpen}
        currentIndex={sceneIndex}
        reducedMotion={reducedMotion}
        systemReduced={systemReduced}
        reducedGraphics={reducedGraphics}
        onToggleMotion={() => setManualReducedMotion((v) => !v)}
        onToggleGraphics={() => setReducedGraphics((v) => !v)}
        onClose={() => {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }}
        onSelectScene={(idx) => {
          setMenuOpen(false);
          navigate(idx, { instant: true });
        }}
        onRestartPresentation={restartPresentation}
      />
    </div>
  );
}
