import { useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { uavViewPresets } from '../content/shieldData';
import { buildUavCommandWorld, uavCommandPresets } from '../three/worlds/uavCommandWorld';
import type { SceneProps } from './types';

export function Slide06UavCommand({ scene, reducedMotion, reducedGraphics, resetCount }: SceneProps) {
  const [viewId, setViewId] = useState<'command' | 'screens' | 'fleet'>('command');

  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setViewId('command');
  }

  const activeView = uavViewPresets.find((v) => v.id === viewId) ?? uavViewPresets[0];

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildUavCommandWorld}
          presets={uavCommandPresets}
          activePresetId={viewId}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          enableZoom={true}
          minRadius={4.8}
          maxRadius={15}
          cursorParallax={0.07}
          resetSignal={resetCount}
          ariaLabel="Centro de mando tridimensional con operador humano supervisando cinco pantallas activas y tres aeronaves UAV en vuelo"
          fallback2D={<FallbackScene2D title={scene.title} subtitle={activeView.label} />}
        />
      </div>

      <div className="scene-content">
        <div className="header-veil" data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          {scene.subtitle && <p className="scene-subtitle">{scene.subtitle}</p>}
        </div>

        <div className="hud-bar interactive-zone" data-motion="support">
          <div className="pill-row" role="group" aria-label="Encuadres del centro de mando UAV">
            {uavViewPresets.map((vw) => (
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
              Etapa 03 · {activeView.label}
            </strong>
            <span className="t-sm t-muted">{activeView.caption}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
