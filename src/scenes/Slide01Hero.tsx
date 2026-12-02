import { useMemo, useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { buildHeroCoreWorld, heroCorePresets } from '../three/worlds/heroCoreWorld';
import type { SceneProps } from './types';

export function Slide01Hero({ scene, reducedMotion, reducedGraphics, resetCount, navigate }: SceneProps) {
  const [bifurcate, setBifurcate] = useState(false);

  const stageState = useMemo(() => ({ bifurcate }), [bifurcate]);

  const handleAdvancePortfolio = () => {
    if (reducedMotion) {
      navigate(1);
      return;
    }
    setBifurcate(true);
    window.setTimeout(() => {
      navigate(1);
    }, 440);
  };

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildHeroCoreWorld}
          presets={heroCorePresets}
          activePresetId={bifurcate ? 'bifurcate' : 'hero'}
          state={stageState}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          cursorParallax={0.14}
          resetSignal={resetCount}
          ariaLabel="Composición tridimensional abstracta de JICHOC DEFENSE TECHNOLOGY con núcleo metálico, anillos orbitales y partículas"
          fallback2D={<FallbackScene2D title={scene.title} subtitle={scene.subtitle ?? ''} />}
        />
      </div>

      <div className="scene-content" style={{ justifyContent: 'center' }}>
        <div className="hero-veil interactive-zone">
          <div data-motion="lead">
            <img
              src="/brand/jichoc-logo.png"
              alt="Logo JICHOC CONSULTORÍA S.A.S."
              className="hero-brand-logo"
              draggable={false}
            />
            <h1 className="display-hero">{scene.title}</h1>
            <p className="scene-subtitle">{scene.subtitle}</p>
            <p className="corp-signature">
              {scene.lead}
              <span className="corp-sig-sep" aria-hidden="true">·</span>
              <span className="tabular">NIT: 902109372</span>
            </p>
          </div>

          <div style={{ marginTop: 30 }} data-motion="support">
            <button type="button" className="btn-accent" onClick={handleAdvancePortfolio}>
              Explorar portafolio →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
