import { useRef, useState } from 'react';
import { landscapeLayers, scatteredRecords, type FlipCategory } from '../content/fixtures';
import { DisclaimerBar, SceneHeader, SceneMeta } from '../components/SceneChrome';
import { LazyStage3D } from '../components/LazyStage3D';
import { TerritoryFallback2D } from '../components/Fallbacks2D';
import { buildTerritoryLayers, territoryPresets } from '../three/worlds/territoryLayers';
import { runFlipTransition } from '../motion/motion';
import type { SceneProps } from './types';

export function Scene03Environment({
  scene,
  active,
  reducedMotion,
  reducedGraphics,
  mode,
  resetCount,
}: SceneProps) {
  const [visible, setVisible] = useState<Record<(typeof landscapeLayers)[number]['id'], boolean>>({
    territory: true,
    civilInfra: true,
    abstractInfo: true,
    environment: true,
  });

  const toggleLayer = (id: (typeof landscapeLayers)[number]['id']) => {
    setVisible((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="split-stage" data-motion="support">
        <LazyStage3D
          active={active}
          builder={buildTerritoryLayers}
          presets={territoryPresets}
          state={{ visible, reducedMotion }}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          requireUnlockForWheel={mode === 'explore'}
          resetSignal={resetCount}
          ariaLabel="Paisaje tridimensional ficticio organizado en cuatro capas independientes"
          fallback2D={<TerritoryFallback2D visible={visible} />}
        />

        <div className="control-panel">
          <h2 style={{ fontSize: 'clamp(1.2rem, 1.5vw, 1.5rem)' }}>Capas visuales independientes</h2>
          <div className="layer-list">
            {landscapeLayers.map((layer) => (
              <button
                key={layer.id}
                type="button"
                className="layer-toggle"
                aria-pressed={visible[layer.id]}
                onClick={() => toggleLayer(layer.id)}
              >
                <span>
                  <strong>{layer.label}</strong>
                  <span style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-steel)', marginTop: '0.2rem' }}>
                    {layer.description}
                  </span>
                </span>
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-light)' }}>
                  {visible[layer.id] ? 'Activa' : 'Oculta'}
                </span>
              </button>
            ))}
          </div>
          <div>
            <button
              type="button"
              onClick={() =>
                setVisible({ territory: true, civilInfra: true, abstractInfo: true, environment: true })
              }
            >
              Mostrar todas las capas
            </button>
          </div>
        </div>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

const flipGroups: { key: FlipCategory; label: string }[] = [
  { key: 'documentos', label: 'Documentos' },
  { key: 'cronologias', label: 'Cronologías' },
  { key: 'relaciones', label: 'Relaciones' },
  { key: 'preguntas', label: 'Preguntas de investigación' },
];

export function Scene04Information({ scene, reducedMotion }: SceneProps) {
  const [organized, setOrganized] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);

  const toggleOrganization = (next: boolean) => {
    runFlipTransition(
      boardRef.current,
      '.flip-doc-card',
      () => setOrganized(next),
      reducedMotion,
    );
  };

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="flip-controls" data-motion="support">
        <button
          type="button"
          className={!organized ? 'btn-primary' : ''}
          aria-pressed={!organized}
          onClick={() => toggleOrganization(false)}
        >
          1. Fuentes dispersas
        </button>
        <button
          type="button"
          className={organized ? 'btn-primary' : ''}
          aria-pressed={organized}
          onClick={() => toggleOrganization(true)}
        >
          2. Organizar por estructura investigativa
        </button>
      </div>

      <div ref={boardRef} data-motion="support">
        {!organized ? (
          <div className="flip-board" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
            {scatteredRecords.map((rec) => (
              <article
                key={rec.id}
                data-flip-id={rec.id}
                className="flip-doc-card flip-doc-card--scattered"
                style={{ '--tilt': rec.tilt } as React.CSSProperties}
              >
                <span className="flip-doc-code">{rec.code} · Origen heterogéneo</span>
                <strong>{rec.title}</strong>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{rec.note}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="flip-board">
            {flipGroups.map((grp) => (
              <section key={grp.key} className="flip-column" aria-label={grp.label}>
                <h3>{grp.label}</h3>
                {scatteredRecords
                  .filter((r) => r.category === grp.key)
                  .map((rec) => (
                    <article key={rec.id} data-flip-id={rec.id} className="flip-doc-card">
                      <span className="flip-doc-code">{rec.code}</span>
                      <strong>{rec.title}</strong>
                      <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{rec.note}</p>
                    </article>
                  ))}
              </section>
            ))}
          </div>
        )}
      </div>

      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene05Question({ scene, navigate }: SceneProps) {
  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <blockquote className="research-question-quote" data-motion="lead">
        {scene.lead}
      </blockquote>
      <div className="bifurcation-branches" data-motion="support">
        <article className="branch-panel">
          <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-light)' }}>
            LÍNEA 01 · OBSERVACIÓN
          </span>
          <h2>OSRF SHIELD</h2>
          <p style={{ color: 'var(--text-steel)' }}>
            Responde al desafío del entorno físico: estudiar la viabilidad de representar acontecimientos aéreos en un entorno virtual comprensible bajo supervisión humana.
          </p>
          <div>
            <button type="button" onClick={() => navigate(7)}>
              Ir a OSRF SHIELD
            </button>
          </div>
        </article>
        <article className="branch-panel">
          <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-light)' }}>
            LÍNEA 02 · INVESTIGACIÓN DOCUMENTAL
          </span>
          <h2>OSRF INTELLIGENCE</h2>
          <p style={{ color: 'var(--text-steel)' }}>
            Responde al desafío de la información heterogénea: organizar fuentes autorizadas, formular hipótesis contrastables y simular escenarios espacio-temporales.
          </p>
          <div>
            <button type="button" onClick={() => navigate(12)}>
              Ir a OSRF INTELLIGENCE
            </button>
          </div>
        </article>
      </div>
      <div data-motion="support">
        <button type="button" className="btn-primary" onClick={() => navigate(5)}>
          Explorar el núcleo OSRF + IA
        </button>
      </div>
      <SceneMeta scene={scene} />
    </div>
  );
}
