import { useMemo, useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { osrfCoreFocuses } from '../content/portfolioData';
import { buildOsrfCoreWorld, osrfCorePresets } from '../three/worlds/osrfCoreWorld';
import type { SceneProps } from './types';

export function Slide03OsrfCore({ scene, reducedMotion, reducedGraphics, resetCount, navigate }: SceneProps) {
  const [focusId, setFocusId] = useState<'core' | 'shield' | 'intelligence'>('core');
  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setFocusId('core');
  }

  const activeFocus = osrfCoreFocuses.find((f) => f.id === focusId) ?? osrfCoreFocuses[0];
  const stageState = useMemo(() => ({ focusId }), [focusId]);

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildOsrfCoreWorld}
          presets={osrfCorePresets}
          activePresetId={focusId}
          state={stageState}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          cursorParallax={0.1}
          resetSignal={resetCount}
          onSelectObject={(id) => {
            if (id === 'core' || id === 'shield' || id === 'intelligence') {
              setFocusId(id);
            }
          }}
          ariaLabel="Composición tridimensional del núcleo tecnológico OSRF + IA conectado a OSRF SHIELD y OSRF INTELLIGENCE"
          fallback2D={<FallbackScene2D title={scene.title} subtitle="OSRF + IA → OSRF SHIELD · OSRF INTELLIGENCE" />}
        />
      </div>

      <div className="scene-content">
        <div className="header-veil" data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          {scene.lead && <p className="scene-lead">{scene.lead}</p>}
        </div>

        <div className="hud-bar interactive-zone" data-motion="support">
          <div className="pill-row" role="group" aria-label="Enfoque de la arquitectura OSRF + IA">
            {osrfCoreFocuses.map((item) => (
              <button
                key={item.id}
                type="button"
                className="pill-btn"
                aria-pressed={focusId === item.id}
                onClick={() => setFocusId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hud-caption" style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <span className="t-sm t-muted" style={{ flex: 1, minWidth: 220 }}>
              <strong style={{ color: 'var(--fg)' }}>{activeFocus.label}:</strong> {activeFocus.summary}
            </span>
            {focusId !== 'core' && (
              <button
                type="button"
                className="btn-accent"
                onClick={() => navigate(focusId === 'shield' ? 3 : 6)}
              >
                Ir a {activeFocus.label} →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
