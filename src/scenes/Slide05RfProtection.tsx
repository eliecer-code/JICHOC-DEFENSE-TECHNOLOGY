import { useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { rfViewPresets } from '../content/shieldData';
import { buildRfInhibitorWorld, rfInhibitorPresets } from '../three/worlds/rfInhibitorWorld';
import type { SceneProps } from './types';

export function Slide05RfProtection({ scene, reducedMotion, reducedGraphics, resetCount }: SceneProps) {
  const [viewId, setViewId] = useState<'tactical' | 'operator' | 'drones'>('tactical');

  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setViewId('tactical');
  }

  const activeView = rfViewPresets.find((v) => v.id === viewId) ?? rfViewPresets[0];

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildRfInhibitorWorld}
          presets={rfInhibitorPresets}
          activePresetId={viewId}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          enableZoom={true}
          minRadius={4.6}
          maxRadius={16}
          cursorParallax={0.08}
          resetSignal={resetCount}
          ariaLabel="Escena tridimensional de radiofrecuencia con operador empleando un inhibidor portátil direccional frente a tres drones en vuelo"
          fallback2D={<FallbackScene2D title={scene.title} subtitle={activeView.label} />}
        />
      </div>

      <div className="scene-content">
        <div className="header-veil" data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          {scene.subtitle && <p className="scene-subtitle">{scene.subtitle}</p>}
        </div>

        <div className="hud-bar interactive-zone" data-motion="support">
          <div className="pill-row" role="group" aria-label="Encuadres de la escena de radiofrecuencia">
            {rfViewPresets.map((vw) => (
              <button
                key={vw.id}
                type="button"
                className="pill-btn"
                aria-pressed={viewId === vw.id}
                onClick={() => setViewId(vw.id)}
              >
                {vw.label}
              </button>
            ))}
          </div>

          <div className="hud-caption">
            <strong className="t-sm" style={{ color: 'var(--fg)', display: 'block', marginBottom: 2 }}>
              Etapa 02 · {activeView.label}
            </strong>
            <span className="t-sm t-muted">{activeView.caption}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
