import { useMemo, useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { buildRfAndUavWorld, rfAndUavPresets } from '../three/worlds/rfAndUavWorld';
import type { SceneProps } from './types';

export function Slide06RfAndUav({ scene, reducedMotion, reducedGraphics, resetCount, initialMode }: SceneProps) {
  const defaultMode: 'rf' | 'uav' = initialMode === 'uav' ? 'uav' : 'rf';
  const [mode, setMode] = useState<'rf' | 'uav'>(defaultMode);

  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setMode(defaultMode);
  }

  const stageState = useMemo(() => ({ mode }), [mode]);

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildRfAndUavWorld}
          presets={rfAndUavPresets}
          activePresetId={mode}
          state={stageState}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          enableZoom={true}
          minRadius={5.0}
          maxRadius={17}
          cursorParallax={0.08}
          resetSignal={resetCount}
          ariaLabel={
            mode === 'rf'
              ? 'Composición tridimensional en tiempo real de ondas y barras moduladas de radiofrecuencia'
              : 'Centro de mando tridimensional con operador humano supervisando múltiples pantallas y plataformas UAV'
          }
          fallback2D={
            <FallbackScene2D
              title={scene.title}
              subtitle={mode === 'rf' ? 'Tecnología de radiofrecuencia' : 'Plataformas UAV'}
            />
          }
        />
      </div>

      <div className="scene-content">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          <div className="header-veil" data-motion="lead">
            <h1 className="display-title">{scene.title}</h1>
            {scene.subtitle && <p className="scene-subtitle">{scene.subtitle}</p>}
          </div>

          <div className="pill-row interactive-zone" role="group" aria-label="Etapas de desarrollo tecnológico" data-motion="support">
            <button
              type="button"
              className="pill-btn"
              aria-pressed={mode === 'rf'}
              onClick={() => setMode('rf')}
            >
              Tecnología de radiofrecuencia
            </button>
            <button
              type="button"
              className="pill-btn"
              aria-pressed={mode === 'uav'}
              onClick={() => setMode('uav')}
            >
              Plataformas UAV
            </button>
          </div>
        </div>

        <div className="hud-bar interactive-zone" data-motion="support">
          <div className="hud-caption">
            <strong className="t-sm" style={{ color: 'var(--fg)', display: 'block', marginBottom: 2 }}>
              {mode === 'rf' ? 'Etapa 02 · Tecnología de radiofrecuencia' : 'Etapa 03 · Plataformas UAV'}
            </strong>
            <span className="t-sm t-muted">
              {mode === 'rf'
                ? 'Representación tridimensional dinámica de envolventes y superficies de onda generadas en tiempo real.'
                : 'Centro de mando con operador humano supervisando múltiples pantallas y aeronaves UAV bajo control permanente.'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
