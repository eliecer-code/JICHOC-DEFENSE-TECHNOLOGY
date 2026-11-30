import { techCenterStations } from '../content/fixtures';
import { DisclaimerBar, SceneHeader, SceneMeta } from '../components/SceneChrome';
import { LazyStage3D } from '../components/LazyStage3D';
import { TechCenterFallback2D } from '../components/Fallbacks2D';
import { buildTechCenter, techCenterPresets } from '../three/worlds/techCenter';
import type { SceneProps } from './types';

export function Scene21TechCenter({
  scene,
  active,
  reducedMotion,
  reducedGraphics,
  mode,
  resetCount,
  navigate,
}: SceneProps) {
  const goStation = (stationId: string) => {
    const found = techCenterStations.find((s) => s.id === stationId);
    if (found) {
      navigate(found.targetScene, { returnOrigin: true });
    }
  };

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div data-motion="support">
        <LazyStage3D
          active={active}
          builder={buildTechCenter}
          presets={techCenterPresets}
          state={{ reducedMotion }}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          requireUnlockForWheel={mode === 'explore'}
          resetSignal={resetCount}
          ariaLabel="Entorno tridimensional del centro expositivo virtual con cuatro estaciones seleccionables"
          fallback2D={<TechCenterFallback2D />}
          onSelectObject={goStation}
        />
      </div>

      <div className="station-grid" data-motion="support" aria-label="Estaciones del Technology Center">
        {techCenterStations.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            className="station-button"
            onClick={() => navigate(st.targetScene, { returnOrigin: true })}
          >
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent-light)' }}>
              ESTACIÓN 0{idx + 1}
            </span>
            <strong style={{ fontSize: '1.12rem' }}>{st.title}</strong>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-steel)' }}>{st.summary}</span>
          </button>
        ))}
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}
