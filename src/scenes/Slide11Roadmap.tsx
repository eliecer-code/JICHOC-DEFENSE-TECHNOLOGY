import { useMemo, useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { roadmapPhases } from '../content/portfolioData';
import { buildRoadmapHorizonWorld, roadmapHorizonPresets } from '../three/worlds/roadmapHorizonWorld';
import type { SceneProps } from './types';

export function Slide11Roadmap({ scene, reducedMotion, reducedGraphics, resetCount }: SceneProps) {
  const [phaseId, setPhaseId] = useState<'phase-1' | 'phase-2' | 'phase-3' | 'phase-4'>('phase-1');
  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setPhaseId('phase-1');
  }

  const activePhase = roadmapPhases.find((p) => p.id === phaseId) ?? roadmapPhases[0];
  const stageState = useMemo(() => ({ phaseId }), [phaseId]);

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildRoadmapHorizonWorld}
          presets={roadmapHorizonPresets}
          activePresetId={phaseId}
          state={stageState}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          enableZoom={true}
          minRadius={6.5}
          maxRadius={19}
          cursorParallax={0.07}
          resetSignal={resetCount}
          ariaLabel="Horizonte tridimensional ascendente con cuatro fases de despliegue tecnológico de JICHOC"
          fallback2D={<FallbackScene2D title={scene.title} subtitle={activePhase.title} />}
        />
      </div>

      <div className="scene-content">
        <div className="header-veil" data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          {scene.subtitle && <p className="scene-subtitle">{scene.subtitle}</p>}
        </div>

        <div className="hud-bar interactive-zone" data-motion="support">
          <div className="pill-row" role="group" aria-label="Fases de despliegue tecnológico">
            {roadmapPhases.map((phase) => (
              <button
                key={phase.id}
                type="button"
                className="pill-btn"
                aria-pressed={phaseId === phase.id}
                onClick={() => setPhaseId(phase.id)}
              >
                {phase.code} · {phase.label}
              </button>
            ))}
          </div>

          <div className="hud-caption">
            <strong className="t-sm" style={{ color: 'var(--fg)', display: 'block', marginBottom: 2 }}>
              {activePhase.code} — {activePhase.title}
            </strong>
            <span className="t-sm t-muted">{activePhase.description}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
