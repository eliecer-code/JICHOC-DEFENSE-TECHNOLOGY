import { useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { virtualEnvStage01Brief, virtualEnvViews } from '../content/shieldData';
import { buildVirtualEnvironmentWorld, virtualEnvPresets } from '../three/worlds/virtualEnvironmentWorld';
import type { SceneProps } from './types';

export function Slide04RadarVirtualEnv({ scene, reducedMotion, reducedGraphics, resetCount }: SceneProps) {
  const [viewId, setViewId] = useState<'overview' | 'central' | 'corridor' | 'elevated'>('overview');

  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setViewId('overview');
  }

  const activeView = virtualEnvViews.find((v) => v.id === viewId) ?? virtualEnvViews[0];

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildVirtualEnvironmentWorld}
          presets={virtualEnvPresets}
          activePresetId={viewId}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          enableZoom={true}
          minRadius={5.2}
          maxRadius={19}
          cursorParallax={0.05}
          resetSignal={resetCount}
          ariaLabel="Maqueta tridimensional interactiva con tres torres de radar pasivo, ondas expansivas, drones en vuelo y triangulación sobre entorno virtual"
          fallback2D={<FallbackScene2D title={scene.title} subtitle={activeView.label} />}
        />
      </div>

      <div className="scene-content">
        <div className="scene-top-row">
          <div className="header-veil" data-motion="lead">
            <h1 className="display-title">{scene.title}</h1>
            {scene.subtitle && <p className="scene-subtitle">{scene.subtitle}</p>}
          </div>

          <aside
            className="stage-brief-card interactive-zone"
            aria-label={virtualEnvStage01Brief.title}
            data-motion="support"
          >
            <h2 className="stage-brief-title">{virtualEnvStage01Brief.title}</h2>
            <p className="stage-brief-body">{virtualEnvStage01Brief.description}</p>
          </aside>
        </div>

        <div className="hud-bar interactive-zone" data-motion="support">
          <div className="pill-row" role="group" aria-label="Perspectivas del entorno virtual de radar pasivo">
            {virtualEnvViews.map((vw) => (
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
            <span className="t-sm t-muted">{activeView.caption}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
