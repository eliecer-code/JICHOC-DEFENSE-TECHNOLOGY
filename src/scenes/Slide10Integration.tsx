import { useMemo, useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { integrationPillars } from '../content/portfolioData';
import { buildEcosystemBridgeWorld, ecosystemBridgePresets } from '../three/worlds/ecosystemBridgeWorld';
import type { SceneProps } from './types';

export function Slide10Integration({ scene, reducedMotion, reducedGraphics, resetCount }: SceneProps) {
  const [pillarId, setPillarId] = useState<'modular' | 'human' | 'scale'>('modular');
  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setPillarId('modular');
  }

  const activePillar = integrationPillars.find((p) => p.id === pillarId) ?? integrationPillars[0];
  const stageState = useMemo(() => ({ pillar: pillarId }), [pillarId]);

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildEcosystemBridgeWorld}
          presets={ecosystemBridgePresets}
          activePresetId={pillarId}
          state={stageState}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          enableZoom={true}
          minRadius={6.5}
          maxRadius={20}
          cursorParallax={0.07}
          resetSignal={resetCount}
          ariaLabel="Composición tridimensional de integración modular entre OSRF SHIELD, núcleo de supervisión humana y OSRF INTELLIGENCE"
          fallback2D={<FallbackScene2D title={scene.title} subtitle={activePillar.headline} />}
        />
      </div>

      <div className="scene-content">
        <div className="header-veil" data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          {scene.subtitle && <p className="scene-subtitle">{scene.subtitle}</p>}
        </div>

        <div className="hud-bar interactive-zone" data-motion="support">
          <div className="pill-row" role="group" aria-label="Pilares de integración tecnológica">
            {integrationPillars.map((item) => (
              <button
                key={item.id}
                type="button"
                className="pill-btn"
                aria-pressed={pillarId === item.id}
                onClick={() => setPillarId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hud-caption">
            <strong className="t-sm" style={{ color: 'var(--fg)', display: 'block', marginBottom: 2 }}>
              {activePillar.headline}
            </strong>
            <span className="t-sm t-muted">{activePillar.description}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
