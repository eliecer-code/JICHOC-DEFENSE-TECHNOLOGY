import { useMemo, useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { buildHeroCoreWorld, heroCorePresets } from '../three/worlds/heroCoreWorld';
import type { SceneProps } from './types';

export function Slide01Hero({ scene, reducedMotion, reducedGraphics, resetCount, navigate }: SceneProps) {
  const [engage, setEngage] = useState(false);

  const stageState = useMemo(() => ({ engage }), [engage]);

  const handleEnterShield = () => {
    if (reducedMotion) {
      navigate(1);
      return;
    }
    setEngage(true);
    window.setTimeout(() => {
      navigate(1);
    }, 420);
  };

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildHeroCoreWorld}
          presets={heroCorePresets}
          activePresetId={engage ? 'engage' : 'hero'}
          state={stageState}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          cursorParallax={0.14}
          resetSignal={resetCount}
          ariaLabel="Composición tridimensional de radar y núcleo orbital de OSRF SHIELD para JICHOC DEFENSE TECHNOLOGY"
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
            <button type="button" className="btn-accent" onClick={handleEnterShield}>
              Explorar OSRF SHIELD →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
