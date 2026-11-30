import { LazyStage3D } from '../components/LazyStage3D';
import { FallbackAndino2D } from '../components/Fallbacks2D';
import { andinoHorizonPresets, buildAndinoHorizon } from '../three/worlds/andinoHorizon';
import type { SceneProps } from './types';

export function Block01Opening({ scene, reducedMotion, reducedGraphics, navigate }: SceneProps) {
  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildAndinoHorizon}
          presets={andinoHorizonPresets}
          activePresetId="opening"
          backgroundHex="#050C14"
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={false}
          ariaLabel="Relieve topográfico conceptual andino con dos arcos orbitales que representan SHIELD e INTELLIGENCE"
          fallback2D={<FallbackAndino2D />}
        />
      </div>

      <div className="scene-content" style={{ justifyContent: 'center' }}>
        <div className="hero-backdrop-grad interactive-zone" data-motion="lead">
          <h1 className="display-hero">{scene.title}</h1>
          <p className="scene-subtitle">{scene.subtitle}</p>
          <p className="scene-lead" style={{ marginTop: 18 }}>{scene.lead}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 18, marginTop: 28 }}>
            <button type="button" className="btn-accent" onClick={() => navigate(1)}>
              Explorar propuesta →
            </button>
            <span className="t-meta t-muted">
              Jimmy Charles Oviedo Cueto · JICHOC CONSULTORÍA S.A.S.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
