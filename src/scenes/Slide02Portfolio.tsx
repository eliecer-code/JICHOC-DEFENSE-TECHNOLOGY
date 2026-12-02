import { useMemo, useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { portfolioProducts } from '../content/portfolioData';
import { buildPortfolioWorld, portfolioPresets } from '../three/worlds/portfolioWorld';
import type { SceneProps } from './types';

export function Slide02Portfolio({ scene, reducedMotion, reducedGraphics, resetCount, navigate }: SceneProps) {
  const [hoveredProduct, setHoveredProduct] = useState<'shield' | 'intelligence' | null>(null);

  const stageState = useMemo(() => ({ hoveredProduct }), [hoveredProduct]);
  const activePreset = hoveredProduct ?? 'both';

  const handleSelectProduct = (id: string) => {
    if (id === 'shield') navigate(3);
    else if (id === 'intelligence') navigate(6);
  };

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildPortfolioWorld}
          presets={portfolioPresets}
          activePresetId={activePreset}
          state={stageState}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          cursorParallax={0.1}
          resetSignal={resetCount}
          onHoverObject={(id) => {
            if (id === 'shield' || id === 'intelligence') setHoveredProduct(id);
            else setHoveredProduct(null);
          }}
          onSelectObject={handleSelectProduct}
          ariaLabel="Composición tridimensional dual de OSRF SHIELD y OSRF INTELLIGENCE"
          fallback2D={<FallbackScene2D title={scene.title} subtitle="OSRF SHIELD · OSRF INTELLIGENCE" />}
        />
      </div>

      <div className="scene-content">
        <div className="header-veil" data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          {scene.subtitle && <p className="scene-subtitle">{scene.subtitle}</p>}
        </div>

        <div className="portfolio-overlay interactive-zone">
          {portfolioProducts.map((prod) => {
            const isActive = hoveredProduct === prod.id;
            return (
              <div
                key={prod.id}
                className="portfolio-anchor"
                data-active={isActive}
                data-motion="support"
                onPointerEnter={() => setHoveredProduct(prod.id)}
                onPointerLeave={() => setHoveredProduct(null)}
                onClick={() => navigate(prod.targetSceneIndex)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', width: '100%', gap: 12 }}>
                  <h2 className="t-h2">{prod.name}</h2>
                  <span className="t-meta t-accent">{prod.domain}</span>
                </div>
                <p className="t-sm t-muted" style={{ margin: '2px 0 6px', maxWidth: '52ch' }}>
                  {prod.description}
                </p>
                <button
                  type="button"
                  className={isActive ? 'btn-accent' : 'pill-btn'}
                  onFocus={() => setHoveredProduct(prod.id)}
                  onBlur={() => setHoveredProduct(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(prod.targetSceneIndex);
                  }}
                >
                  {prod.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
