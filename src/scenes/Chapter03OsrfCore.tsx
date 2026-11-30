import { useState } from 'react';
import { osrfConcepts, transversalPillars } from '../content/fixtures';
import { DisclaimerBar, SceneHeader, SceneMeta } from '../components/SceneChrome';
import { LazyStage3D } from '../components/LazyStage3D';
import { OsrfSculptureFallback2D } from '../components/Fallbacks2D';
import { buildOsrfSculpture, osrfPresets } from '../three/worlds/osrfSculpture';
import type { SceneProps } from './types';

const visualModes = [
  { id: 'topology', label: 'Topología' },
  { id: 'harmonics', label: 'Armónicos' },
  { id: 'lattice', label: 'Retícula' },
] as const;

export function Scene06OsrfCore({
  scene,
  active,
  reducedMotion,
  reducedGraphics,
  mode,
  resetCount,
}: SceneProps) {
  const [selectedId, setSelectedId] = useState<string>('matematicas');
  const [visualMode, setVisualMode] = useState<'topology' | 'harmonics' | 'lattice'>('topology');

  const activeConcept = osrfConcepts.find((c) => c.id === selectedId) ?? osrfConcepts[0];

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="split-stage" data-motion="support">
        <LazyStage3D
          active={active}
          builder={buildOsrfSculpture}
          presets={osrfPresets}
          state={{ visualMode, selectedConcept: selectedId, bifurcate: false, reducedMotion }}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          requireUnlockForWheel={mode === 'explore'}
          resetSignal={resetCount}
          ariaLabel="Escultura matemática tridimensional abstracta con seis nodos conceptuales seleccionables"
          fallback2D={<OsrfSculptureFallback2D selectedIndex={activeConcept.nodeIndex} />}
          onSelectObject={(id) => {
            if (osrfConcepts.some((c) => c.id === id)) setSelectedId(id);
          }}
        />

        <div className="control-panel">
          <div>
            <p className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-steel)', marginBottom: '0.45rem' }}>
              Representación visual abstracta
            </p>
            <div className="chip-group">
              {visualModes.map((vm) => (
                <button
                  key={vm.id}
                  type="button"
                  aria-pressed={visualMode === vm.id}
                  onClick={() => setVisualMode(vm.id)}
                >
                  {vm.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-steel)', marginBottom: '0.45rem' }}>
              Conceptos asociados (seleccione en 3D o aquí)
            </p>
            <div className="chip-group">
              {osrfConcepts.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={selectedId === c.id}
                  onClick={() => setSelectedId(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <article className="detail-readout" aria-live="polite">
            <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-light)' }}>
              CONCEPTO SELECCIONADO
            </span>
            <h2 style={{ fontSize: '1.35rem' }}>{activeConcept.label}</h2>
            <p style={{ color: 'var(--text-steel)' }}>{activeConcept.explanation}</p>
          </article>
        </div>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene07TwoProducts({
  scene,
  active,
  reducedMotion,
  reducedGraphics,
  mode,
  resetCount,
  navigate,
}: SceneProps) {
  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="split-stage" data-motion="support">
        <LazyStage3D
          active={active}
          builder={buildOsrfSculpture}
          presets={osrfPresets}
          state={{ visualMode: 'topology', bifurcate: true, reducedMotion }}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          requireUnlockForWheel={mode === 'explore'}
          resetSignal={resetCount}
          ariaLabel="Transformación del núcleo abstracto en dos composiciones diferenciadas"
          fallback2D={<OsrfSculptureFallback2D selectedIndex={0} />}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="bifurcation-branches" style={{ gridTemplateColumns: '1fr', gap: '1.1rem' }}>
            <article className="branch-panel">
              <h2>OSRF SHIELD</h2>
              <p style={{ color: 'var(--text-steel)' }}>
                Observación aérea experimental y representación virtual de acontecimientos.
              </p>
              <div>
                <button type="button" className="btn-primary" onClick={() => navigate(7)}>
                  Explorar OSRF SHIELD
                </button>
              </div>
            </article>
            <article className="branch-panel">
              <h2>OSRF INTELLIGENCE</h2>
              <p style={{ color: 'var(--text-steel)' }}>
                Consultoría investigativa, análisis documental, formulación de hipótesis y simulación espacio-temporal.
              </p>
              <div>
                <button type="button" className="btn-primary" onClick={() => navigate(12)}>
                  Explorar OSRF INTELLIGENCE
                </button>
              </div>
            </article>
          </div>

          <div className="pillar-strip" aria-label="Elementos transversales">
            {transversalPillars.map((pillar) => (
              <span key={pillar} className="pillar-item">
                {pillar}
              </span>
            ))}
          </div>
        </div>
      </div>
      <SceneMeta scene={scene} />
    </div>
  );
}
