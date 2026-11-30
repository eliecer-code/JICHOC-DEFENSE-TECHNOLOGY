import { useState } from 'react';
import {
  campusBuildings,
  shieldAnnotations,
  shieldStages,
  shieldValidationIndicators,
} from '../content/fixtures';
import { DisclaimerBar, SceneHeader, SceneMeta } from '../components/SceneChrome';
import { LazyStage3D } from '../components/LazyStage3D';
import { CampusFallback2D } from '../components/Fallbacks2D';
import { buildShieldCampus, campusPresets } from '../three/worlds/shieldCampus';
import type { SceneProps } from './types';

export function Scene08ShieldIntro({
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
          builder={buildShieldCampus}
          presets={campusPresets}
          state={{ wireframe: false, lighting: 'studio', showPins: false, reducedMotion }}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          requireUnlockForWheel={mode === 'explore'}
          resetSignal={resetCount}
          ariaLabel="Maqueta arquitectónica tridimensional de un campus científico ficticio"
          fallback2D={<CampusFallback2D />}
        />
        <div className="control-panel">
          <h2>Qué muestra el prototipo</h2>
          <p>La maqueta permite consultar fichas ficticias, revisar su procedencia y registrar observaciones. El anteproyecto plantea evaluar si este modo de presentar información ayuda a interpretar los eventos.</p>
          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={() => navigate(8)}>
              Ver ruta de tres etapas
            </button>
            <button type="button" onClick={() => navigate(9)}>
              Abrir explorador interactivo
            </button>
          </div>
        </div>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene09ShieldStages({ scene, navigate }: SceneProps) {
  const [activeStage, setActiveStage] = useState(0);
  const current = shieldStages[activeStage];

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="product-workflow" data-motion="support">
        <div className="product-steps" role="group" aria-label="Etapas de SHIELD">
          {shieldStages.map((stage, index) => (
            <button key={stage.id} type="button" aria-pressed={activeStage === index} onClick={() => setActiveStage(index)}>
              <span>{stage.code}</span>{stage.title}
            </button>
          ))}
        </div>
        <div className="product-readout">
          <div aria-live="polite">
            <h2>{current.title}</h2>
            <p>{current.description}</p>
            <p className="product-scope">{current.scopeNote}</p>
          </div>
          {current.hasExperience && <button type="button" className="btn-primary" onClick={() => navigate(9)}>Abrir explorador interactivo</button>}
        </div>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene10ShieldExplorer({
  scene,
  active,
  reducedMotion,
  reducedGraphics,
  mode,
  resetCount,
}: SceneProps) {
  const [presetId, setPresetId] = useState('general');
  const [lighting, setLighting] = useState<'studio' | 'dusk' | 'contrast'>('studio');
  const [wireframe, setWireframe] = useState(false);
  const [selectedId, setSelectedId] = useState<string>('PAB-NORTE');
  const [localReset, setLocalReset] = useState(0);

  const selectedBuilding = campusBuildings.find((b) => b.id === selectedId);
  const selectedPin = shieldAnnotations.find((a) => a.id === selectedId);

  const resetAll = () => {
    setPresetId('general');
    setLighting('studio');
    setWireframe(false);
    setSelectedId('PAB-NORTE');
    setLocalReset((n) => n + 1);
  };

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="split-stage" data-motion="support">
        <LazyStage3D
          active={active}
          builder={buildShieldCampus}
          presets={campusPresets}
          activePresetId={presetId}
          state={{ wireframe, lighting, selectedId, showPins: true, reducedMotion }}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          requireUnlockForWheel={mode === 'explore'}
          resetSignal={resetCount + localReset}
          ariaLabel="Entorno virtual interactivo de maqueta arquitectónica ficticia"
          fallback2D={<CampusFallback2D wireframe={wireframe} />}
          onSelectObject={(id) => setSelectedId(id)}
          onPresetChange={(p) => setPresetId(p)}
        />

        <div className="control-panel">
          <div>
            <p className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-steel)', marginBottom: '0.4rem' }}>
              Iluminación artística y material
            </p>
            <div className="chip-group">
              {(
                [
                  ['studio', 'Estudio'],
                  ['dusk', 'Crepúsculo'],
                  ['contrast', 'Contraste'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={lighting === id}
                  onClick={() => setLighting(id)}
                >
                  {label}
                </button>
              ))}
              <button type="button" aria-pressed={wireframe} onClick={() => setWireframe((v) => !v)}>
                {wireframe ? 'Material sólido' : 'Wireframe'}
              </button>
              <button type="button" onClick={resetAll}>
                Restablecer maqueta
              </button>
            </div>
          </div>

          <div>
            <p className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-steel)', marginBottom: '0.4rem' }}>
              Edificios informativos y anotaciones ficticias
            </p>
            <div className="chip-group">
              {campusBuildings.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={selectedId === b.id}
                  onClick={() => setSelectedId(b.id)}
                >
                  {b.id}
                </button>
              ))}
              {shieldAnnotations.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={selectedId === a.id}
                  onClick={() => setSelectedId(a.id)}
                >
                  {a.id}
                </button>
              ))}
            </div>
          </div>

          <article className="detail-readout" aria-live="polite">
            <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-light)' }}>
              ELEMENTO CONSULTADO · {selectedId}
            </span>
            <h2 style={{ fontSize: '1.2rem' }}>
              {selectedBuilding?.name ?? selectedPin?.title ?? 'Elemento de maqueta'}
            </h2>
            <p style={{ color: 'var(--text-steel)', fontSize: '0.92rem' }}>
              {selectedBuilding?.summary ?? selectedPin?.description}
            </p>
          </article>
        </div>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene11ShieldCenter({
  scene,
  active,
  reducedMotion,
  reducedGraphics,
  mode,
  resetCount,
}: SceneProps) {
  const [selectedAnnId, setSelectedAnnId] = useState(shieldAnnotations[0].id);
  const [reviewedIds, setReviewedIds] = useState<string[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});

  const activeAnn = shieldAnnotations.find((a) => a.id === selectedAnnId) ?? shieldAnnotations[0];
  const isReviewed = reviewedIds.includes(activeAnn.id);

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <DisclaimerBar text={scene.disclaimer} />

      <div className="shield-workbench" data-motion="support">
        <LazyStage3D
          active={active}
          builder={buildShieldCampus}
          presets={campusPresets}
          state={{ wireframe: false, lighting: 'studio', selectedId: activeAnn.id, showPins: true, reducedMotion }}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          requireUnlockForWheel={mode === 'explore'}
          resetSignal={resetCount}
          ariaLabel="Visor conceptual combinado con anotaciones ilustrativas"
          fallback2D={<CampusFallback2D />}
          onSelectObject={(id) => {
            if (shieldAnnotations.some((a) => a.id === id)) setSelectedAnnId(id);
          }}
        />

        <div className="control-panel">
          <h2 style={{ fontSize: '1.25rem' }}>Anotaciones ilustrativas</h2>
          <div>
            {shieldAnnotations.map((ann) => {
              const rev = reviewedIds.includes(ann.id);
              return (
                <button
                  key={ann.id}
                  type="button"
                  className="annotation-row"
                  aria-pressed={selectedAnnId === ann.id}
                  onClick={() => setSelectedAnnId(ann.id)}
                >
                  <span>
                    <strong className="mono" style={{ marginRight: '0.5rem', color: 'var(--accent-light)' }}>
                      {ann.id}
                    </strong>
                    {ann.title}
                  </span>
                  <span className="mono" style={{ fontSize: '0.75rem', color: rev ? 'var(--accent-light)' : 'var(--signal-amber-dark)' }}>
                    {rev ? 'Revisado' : 'Pendiente'}
                  </span>
                </button>
              );
            })}
          </div>

          <article className="detail-readout">
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent-light)' }}>
              ORIGEN: {activeAnn.origin}
            </span>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-steel)' }}>
              Documentación ficticia: {activeAnn.referenceDoc}
            </p>
            <p style={{ fontSize: '0.92rem' }}>{activeAnn.description}</p>
            <p className="mono" style={{ fontSize: '0.76rem', color: isReviewed ? 'var(--accent-light)' : 'var(--signal-amber-dark)' }}>
              Estado de verificación: {isReviewed ? 'Revisado en demostración' : activeAnn.verificationState}
            </p>
          </article>

          <div>
            <label htmlFor={`obs-${activeAnn.id}`} style={{ display: 'block', marginBottom: '0.35rem', fontSize: '0.86rem' }}>
              Panel de observaciones humanas ({activeAnn.id})
            </label>
            <textarea
              id={`obs-${activeAnn.id}`}
              className="obs-textarea"
              value={notes[activeAnn.id] ?? ''}
              onChange={(e) => setNotes((prev) => ({ ...prev, [activeAnn.id]: e.target.value }))}
              placeholder="Registrar observación del expositor o duda documental..."
            />
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-primary"
              disabled={isReviewed}
              onClick={() => setReviewedIds((prev) => [...prev, activeAnn.id])}
            >
              {isReviewed ? 'Revisado por humano' : 'Marcar como revisado'}
            </button>
            <button
              type="button"
              onClick={() => {
                setReviewedIds([]);
                setNotes({});
                setSelectedAnnId(shieldAnnotations[0].id);
              }}
            >
              Reiniciar bitácora
            </button>
          </div>
        </div>
      </div>
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene12ShieldValidation({ scene }: SceneProps) {
  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <ul className="clean-list" data-motion="support" style={{ maxWidth: '58rem' }}>
        {shieldValidationIndicators.map((ind) => (
          <li key={ind.name} style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', paddingBlock: '0.9rem' }}>
            <strong>{ind.name}</strong>
            <span className="status-tag status-tag--pending">{ind.status}</span>
          </li>
        ))}
      </ul>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}
