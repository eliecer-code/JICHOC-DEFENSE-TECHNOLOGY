import { useCallback, useMemo, useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { simulation4DPhases } from '../content/portfolioData';
import { buildSimulation4DWorld, simulation4DPresets } from '../three/worlds/simulation4DWorld';
import type { SceneProps } from './types';

export function Slide08Simulation4D({ scene, reducedMotion, reducedGraphics, resetCount }: SceneProps) {
  const [paused, setPaused] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);

  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setPaused(false);
    setPhaseIdx(0);
  }

  const handlePhaseChange = useCallback((idx: number) => {
    setPhaseIdx(idx);
  }, []);

  const stageState = useMemo(
    () => ({
      paused,
      onPhaseChange: handlePhaseChange,
    }),
    [handlePhaseChange, paused],
  );

  const currentPhase = simulation4DPhases[phaseIdx] ?? simulation4DPhases[0];

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildSimulation4DWorld}
          presets={simulation4DPresets}
          activePresetId="spacetime"
          state={stageState}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          enableZoom={true}
          minRadius={6.2}
          maxRadius={18.5}
          cursorParallax={0.07}
          resetSignal={resetCount}
          ariaLabel="Representación arquitectónica tridimensional multicapa con evolución espacio-temporal X Y Z T"
          fallback2D={<FallbackScene2D title={scene.title} subtitle="X · Y · Z · T" />}
        />
      </div>

      <div className="scene-content">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 20,
            flexWrap: 'wrap',
          }}
        >
          <div className="header-veil" data-motion="lead">
            <h1 className="display-title">{scene.title}</h1>
            {scene.subtitle && (
              <p className="scene-subtitle mono" style={{ letterSpacing: '0.16em' }}>
                {scene.subtitle}
              </p>
            )}
          </div>

          <div className="interactive-zone" data-motion="support">
            <button
              type="button"
              className="pill-btn"
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? 'Reanudar secuencia' : 'Pausar secuencia'}
            </button>
          </div>
        </div>

        <div className="hud-bar interactive-zone" data-motion="support">
          <div className="hud-caption">
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span className="t-meta tabular t-accent">{currentPhase.code} / 06</span>
              <strong className="t-sm" style={{ color: 'var(--fg)' }}>
                {currentPhase.label}
              </strong>
            </div>
            <p className="t-sm t-muted" style={{ margin: '2px 0 0' }}>
              {currentPhase.caption}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
