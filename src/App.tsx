import { useCallback, useEffect, useRef, useState } from 'react';
import { chapters, scenes } from './content/scenes';
import {
  BottomControls,
  ChapterDrawer,
  RehearsalNotes,
  TopBar,
  type PresentationMode,
} from './components/PresenterChrome';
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

export function App() {
  const initial = parseHashScene();
  const [sceneIndex, setSceneIndex] = useState(initial.index);
  const [mode, setMode] = useState<PresentationMode>('present');
  const [manualReducedMotion, setManualReducedMotion] = useState(false);
  const [systemReduced, setSystemReduced] = useState(() =>
    typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [reducedGraphics, setReducedGraphics] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(() => Boolean(document.fullscreenElement));
  const [menuOpen, setMenuOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [notice, setNotice] = useState(
    initial.invalid ? 'Enlace de escena no reconocido; se mostró la apertura.' : '',
  );
  const [instantEntrance, setInstantEntrance] = useState(false);
  const [returnScene, setReturnScene] = useState<number | null>(null);
  const [globalEpoch, setGlobalEpoch] = useState(0);
  const [sceneResets, setSceneResets] = useState<Record<number, number>>({});

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const focusHeadingRef = useRef(false);

  const reducedMotion = manualReducedMotion || systemReduced;
  const activeScene = scenes[sceneIndex] ?? scenes[0];

  const navigate = useCallback(
    (
      nextIndex: number,
      opts?: { instant?: boolean; returnOrigin?: boolean },
    ) => {
      if (nextIndex < 0 || nextIndex >= scenes.length) return;
      const target = scenes[nextIndex];
      if (opts?.returnOrigin && sceneIndex !== nextIndex) {
        setReturnScene(sceneIndex);
      } else if (!opts?.returnOrigin && nextIndex !== 20 && returnScene !== null && nextIndex !== returnScene) {
        // Keep returnScene when visiting a station target; clear when returning to origin
      }

      history.pushState(null, '', `#${target.id}`);
      focusHeadingRef.current = true;
      setInstantEntrance(Boolean(opts?.instant));
      setNotice('');
      setSceneIndex(nextIndex);

      if (mode === 'explore') {
        requestAnimationFrame(() => {
          document.getElementById(`scene-section-${target.id}`)?.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        });
      }
    },
    [mode, reducedMotion, returnScene, sceneIndex],
  );

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
      setNotice('');
    } catch {
      setNotice('Pantalla completa no disponible en este entorno. Puede maximizar la ventana.');
    }
  }, []);

  const resetCurrentScene = useCallback(() => {
    setSceneResets((prev) => ({
      ...prev,
      [sceneIndex]: (prev[sceneIndex] ?? 0) + 1,
    }));
    setNotice(`Escena ${activeScene.id} restablecida.`);
  }, [activeScene.id, sceneIndex]);

  const restartPresentation = useCallback(() => {
    setGlobalEpoch((e) => e + 1);
    setSceneResets({});
    setReturnScene(null);
    setMenuOpen(false);
    navigate(0, { instant: true });
  }, [navigate]);

  // Sync system motion, fullscreen & hash navigation
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => setSystemReduced(mq.matches);
    const onFull = () => setIsFullscreen(Boolean(document.fullscreenElement));
    const onHash = () => {
      const parsed = parseHashScene();
      if (parsed.invalid) {
        setNotice('Enlace de escena inválido; se mostró la escena 01.');
      }
      focusHeadingRef.current = parsed.index !== sceneIndex;
      setInstantEntrance(true);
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

  // Preload 3D stage chunk gently when idle
  useEffect(() => {
    if (reducedGraphics) return;
    const timer = window.setTimeout(() => {
      void import('./three/Stage3D').catch(() => {});
    }, 900);
    return () => window.clearTimeout(timer);
  }, [reducedGraphics]);

  // Move keyboard focus cleanly onto active scene heading after navigation
  useEffect(() => {
    if (mode === 'present') {
      stageRef.current?.scrollTo(0, 0);
    }
    if (!focusHeadingRef.current) return;
    focusHeadingRef.current = false;
    document.getElementById(`scene-title-${activeScene.id}`)?.focus({ preventScroll: true });
  }, [activeScene.id, mode, sceneIndex]);

  // Exploration mode IntersectionObserver for passive scene tracking
  useEffect(() => {
    if (mode !== 'explore') return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-scene-index]'));
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestIdx = Number(entry.target.getAttribute('data-scene-index'));
          }
        }
        if (bestIdx >= 0 && bestIdx !== sceneIndex) {
          setSceneIndex(bestIdx);
          history.replaceState(null, '', `#${scenes[bestIdx].id}`);
        }
      },
      { threshold: [0.35, 0.65] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [mode, sceneIndex]);

  // Auto-dismiss transient toast notice
  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(''), 3200);
    return () => window.clearTimeout(t);
  }, [notice]);

  // Global keyboard shortcuts with full focus guards
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.repeat || e.altKey || e.ctrlKey || e.metaKey || menuOpen) return;
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest('input, textarea, select, [contenteditable], [role="slider"], [role="tablist"], [role="listbox"]')) {
        return;
      }

      if (e.key === 'Escape') {
        if (notesOpen) {
          setNotesOpen(false);
          return;
        }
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
        navigate(20, { instant: true, returnOrigin: true });
        return;
      }
      if (keyLower === 'r') {
        e.preventDefault();
        resetCurrentScene();
        return;
      }

      if (mode !== 'present') return;

      if (e.key === ' ' && target?.closest('button, a, summary, [role="button"]')) {
        return;
      }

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
  }, [menuOpen, mode, navigate, notesOpen, resetCurrentScene, sceneIndex, toggleFullscreen]);

  return (
    <div
      className={`deck deck--${mode} ${reducedMotion ? 'reduce-motion' : ''}`}
      data-scene-theme={activeScene.theme}
    >
      <TopBar
        scene={activeScene}
        mode={mode}
        returnScene={returnScene}
        onSetMode={(nextMode) => {
          setMode(nextMode);
          if (nextMode === 'explore') {
            requestAnimationFrame(() => {
              document.getElementById(`scene-section-${activeScene.id}`)?.scrollIntoView({
                behavior: 'auto',
                block: 'start',
              });
            });
          }
        }}
        onGoHome={() => navigate(0, { instant: true })}
        onGoTechCenter={() => navigate(20, { instant: true, returnOrigin: true })}
        onReturnOrigin={() => {
          if (returnScene !== null) {
            const origin = returnScene;
            setReturnScene(null);
            navigate(origin, { instant: true });
          }
        }}
        onOpenMenu={() => setMenuOpen(true)}
        menuButtonRef={menuButtonRef}
      />

      {mode === 'explore' && (
        <nav className="explore-rail" aria-label="Navegación rápida de capítulos">
          {chapters.map((ch) => {
            const activeCh = activeScene.chapterId === ch.id;
            return (
              <a
                key={ch.id}
                href={`#${scenes[ch.sceneStart].id}`}
                aria-current={activeCh ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(ch.sceneStart, { instant: true });
                }}
              >
                <span>{ch.id}</span>
                {ch.title}
              </a>
            );
          })}
        </nav>
      )}

      <main className="stage" ref={stageRef} id="presentacion">
        {mode === 'present' ? (
          <SceneErrorBoundary
            sceneId={activeScene.id}
            onReset={resetCurrentScene}
          >
            <SceneRenderer
              key={`${activeScene.id}-${globalEpoch}-${sceneResets[activeScene.index] ?? 0}`}
              scene={activeScene}
              active={true}
              reducedMotion={reducedMotion}
              reducedGraphics={reducedGraphics}
              mode="present"
              resetCount={sceneResets[activeScene.index] ?? 0}
              instantEntrance={instantEntrance}
              navigate={navigate}
              restartAll={restartPresentation}
            />
          </SceneErrorBoundary>
        ) : (
          scenes.map((sc) => (
            <SceneErrorBoundary key={sc.id} sceneId={sc.id} onReset={resetCurrentScene}>
              <SceneRenderer
                key={`${sc.id}-${globalEpoch}-${sceneResets[sc.index] ?? 0}`}
                scene={sc}
                active={sc.index === sceneIndex}
                reducedMotion={reducedMotion}
                reducedGraphics={reducedGraphics}
                mode="explore"
                resetCount={sceneResets[sc.index] ?? 0}
                instantEntrance={true}
                navigate={navigate}
                restartAll={restartPresentation}
              />
            </SceneErrorBoundary>
          ))
        )}
      </main>

      <BottomControls
        sceneIndex={sceneIndex}
        total={scenes.length}
        reducedMotion={reducedMotion}
        systemReduced={systemReduced}
        reducedGraphics={reducedGraphics}
        notesOpen={notesOpen}
        isFullscreen={isFullscreen}
        onPrev={() => navigate(sceneIndex - 1)}
        onNext={() => navigate(sceneIndex + 1)}
        onResetScene={resetCurrentScene}
        onToggleMotion={() => setManualReducedMotion((v) => !v)}
        onToggleGraphics={() => setReducedGraphics((v) => !v)}
        onToggleNotes={() => setNotesOpen((v) => !v)}
        onToggleFullscreen={toggleFullscreen}
      />

      <RehearsalNotes
        open={notesOpen}
        scene={activeScene}
        onClose={() => setNotesOpen(false)}
      />

      <p className="notice-toast" role="status" aria-live="polite">
        {notice}
      </p>

      <ChapterDrawer
        open={menuOpen}
        currentIndex={sceneIndex}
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
