import { useMemo, useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { osrfShieldCoreFocuses } from '../content/shieldData';
import { buildOsrfCoreWorld, osrfCorePresets } from '../three/worlds/osrfCoreWorld';
import type { SceneProps } from './types';

type CoreFocusId = 'core' | 'radar' | 'rf' | 'uav';

export function Slide02OsrfCore({ scene, reducedMotion, reducedGraphics, resetCount, navigate }: SceneProps) {
  const [focusId, setFocusId] = useState<CoreFocusId>('core');
  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setFocusId('core');
  }

  const activeFocus = osrfShieldCoreFocuses.find((f) => f.id === focusId) ?? osrfShieldCoreFocuses[0];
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
            if (id === 'core' || id === 'radar' || id === 'rf' || id === 'uav') {
              setFocusId(id);
            }
          }}
          ariaLabel="Composición tridimensional del núcleo tecnológico OSRF + IA conectado a las tres etapas de OSRF SHIELD: radar pasivo, radiofrecuencia y plataformas UAV"
          fallback2D={<FallbackScene2D title={scene.title} subtitle="OSRF + IA → Radar pasivo · Radiofrecuencia · UAV" />}
        />
      </div>

      <div className="scene-content">
        <div className="header-veil" data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          {scene.lead && <p className="scene-lead">{scene.lead}</p>}
        </div>

        <div className="hud-bar interactive-zone" data-motion="support">
          <div className="pill-row" role="group" aria-label="Pilares de OSRF SHIELD articulados desde OSRF + IA">
            {osrfShieldCoreFocuses.map((item) => (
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
            {activeFocus.targetSceneIndex !== undefined && activeFocus.ctaLabel && (
              <button
                type="button"
                className="btn-accent"
                onClick={() => navigate(activeFocus.targetSceneIndex!)}
              >
                {activeFocus.ctaLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
