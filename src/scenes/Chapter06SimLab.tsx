import { useEffect, useState } from 'react';
import { building4DTimeSteps } from '../content/fixtures';
import { DisclaimerBar, SceneHeader, SceneMeta } from '../components/SceneChrome';
import { LazyStage3D } from '../components/LazyStage3D';
import { Building4DFallback2D } from '../components/Fallbacks2D';
import { buildBuilding4D, building4DPresets } from '../three/worlds/building4D';
import type { SceneProps } from './types';

type SpatialMode = 'plan' | '3d' | 'levels' | 'layers';

const spatialModes: { id: SpatialMode; label: string }[] = [
  { id: 'plan', label: 'Vista de planta' },
  { id: '3d', label: 'Vista tridimensional' },
  { id: 'levels', label: 'Vista por niveles' },
  { id: 'layers', label: 'Capas separadas' },
];

const statusLabelMap = {
  known: 'Dato conocido (ejercicio)',
  interpolated: 'Interpolación ilustrativa',
  unknown: 'Estado desconocido',
} as const;

export function Scene19Multidimensional({
  scene,
  active,
  reducedMotion,
  reducedGraphics,
  mode,
  resetCount,
}: SceneProps) {
  const [viewMode, setViewMode] = useState<SpatialMode>('3d');
  const [timeIndex, setTimeIndex] = useState(0);

  const step = building4DTimeSteps[timeIndex];

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="split-stage" data-motion="support">
        <LazyStage3D
          active={active}
          builder={buildBuilding4D}
          presets={building4DPresets}
          activePresetId={viewMode === 'plan' ? 'plan' : '3d'}
          state={{ viewMode, statuses: step.statusByLevel, reducedMotion }}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          requireUnlockForWheel={mode === 'explore'}
          resetSignal={resetCount}
          ariaLabel="Maqueta tridimensional y temporal de un edificio civil ficticio"
          fallback2D={<Building4DFallback2D viewMode={viewMode} timeStep={timeIndex} />}
        />

        <div className="control-panel">
          <div>
            <p className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-light)', marginBottom: '0.4rem' }}>
              3D (X, Y, Z) → CONFIGURACIÓN ESPACIAL
            </p>
            <div className="chip-group">
              {spatialModes.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={viewMode === m.id}
                  onClick={() => setViewMode(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-light)', marginBottom: '0.4rem' }}>
              4D (X, Y, Z, T) → LÍNEA TEMPORAL ILUSTRATIVA
            </p>
            <div className="timeline-bar">
              {building4DTimeSteps.map((ts, idx) => (
                <button
                  key={ts.id}
                  type="button"
                  aria-pressed={timeIndex === idx}
                  onClick={() => setTimeIndex(idx)}
                >
                  <span className="mono" style={{ color: 'var(--accent-light)' }}>{ts.id}</span>
                  <span>{ts.timeLabel.split('·')[1]?.trim()}</span>
                </button>
              ))}
            </div>
          </div>

          <article className="detail-readout" aria-live="polite">
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent-light)' }}>
              {step.timeLabel}
            </span>
            <p style={{ fontSize: '0.94rem' }}>{step.summary}</p>
            <ul className="clean-list" style={{ fontSize: '0.84rem' }}>
              {step.statusByLevel.map((st, idx) => (
                <li key={idx} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Nivel 0{idx + 1}</span>
                  <span className="mono">{statusLabelMap[st]}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene20ContinuityLab({ scene, resetCount }: SceneProps) {
  const [capacity, setCapacity] = useState(80);
  const [demand, setDemand] = useState(50);

  const resetValues = () => {
    setCapacity(80);
    setDemand(50);
  };

  useEffect(() => {
    if (resetCount > 0) resetValues();
  }, [resetCount]);

  const maxScale = 150;
  const served = Math.min(capacity, demand);
  const surplus = Math.max(0, capacity - demand);
  const unmet = Math.max(0, demand - capacity);
  const coverageText =
    demand === 0 ? 'No aplica (demanda = 0)' : `${Math.round((served / demand) * 100)} %`;

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="lab-workbench" data-motion="support">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          <figure style={{ border: '1px solid var(--rule-dark)', background: '#091524', padding: '1.25rem' }}>
            <svg viewBox="0 0 540 220" style={{ width: '100%', height: 'auto', fontFamily: 'IBM Plex Mono, monospace' }} role="img" aria-label={`Capacidad ${capacity} unidades, Demanda ${demand} unidades`}>
              {[0, 30, 60, 90, 120, 150].map((tick) => {
                const x = 115 + (tick / maxScale) * 390;
                return (
                  <g key={tick}>
                    <line x1={x} y1="18" x2={x} y2="178" stroke="#22364B" strokeWidth="1" />
                    <text x={x} y="198" textAnchor="middle" fill="#A5B9CA" fontSize="11">
                      {tick}
                    </text>
                  </g>
                );
              })}
              <text x="8" y="56" fill="#F1F5F9" fontSize="12">Capacidad</text>
              <rect x="115" y="34" width={(capacity / maxScale) * 390} height="34" fill="#326D93" />
              <text x="8" y="106" fill="#F1F5F9" fontSize="12">Demanda</text>
              <rect x="115" y="84" width={(demand / maxScale) * 390} height="34" fill="#83B8D8" />
              <text x="8" y="156" fill="#F1F5F9" fontSize="12">Atendido</text>
              <rect x="115" y="134" width={(served / maxScale) * 390} height="34" fill="#A5B9CA" />
            </svg>
            <figcaption className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-steel)', marginTop: '0.5rem' }}>
              Escala aritmética ilustrativa de 0 a 150 unidades · independiente de OSRF
            </figcaption>
          </figure>

          <div className="lab-metrics-grid" aria-live="polite">
            <div className="lab-metric-box">
              <span>Servicio atendido</span>
              <strong>{served} u</strong>
            </div>
            <div className="lab-metric-box">
              <span>Cobertura ilustrativa</span>
              <strong>{coverageText}</strong>
            </div>
            <div className="lab-metric-box">
              <span>Capacidad excedente</span>
              <strong>{surplus} u</strong>
            </div>
            <div className="lab-metric-box">
              <span>Demanda no atendida</span>
              <strong style={{ color: unmet > 0 ? 'var(--signal-amber-dark)' : undefined }}>{unmet} u</strong>
            </div>
          </div>
        </div>

        <div className="control-panel">
          <div className="range-field">
            <label htmlFor="lab-capacity">
              <span>Capacidad disponible</span>
              <output className="mono tabular">{capacity} unidades</output>
            </label>
            <input
              id="lab-capacity"
              type="range"
              min={0}
              max={maxScale}
              value={capacity}
              onChange={(e) => setCapacity(Number(e.target.value))}
            />
          </div>

          <div className="range-field">
            <label htmlFor="lab-demand">
              <span>Demanda del servicio</span>
              <output className="mono tabular">{demand} unidades</output>
            </label>
            <input
              id="lab-demand"
              type="range"
              min={0}
              max={maxScale}
              value={demand}
              onChange={(e) => setDemand(Number(e.target.value))}
            />
          </div>

          <article className="detail-readout">
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent-light)' }}>
              SUPUESTOS DEL EJERCICIO
            </span>
            <ul className="clean-list" style={{ fontSize: '0.88rem', color: 'var(--text-steel)' }}>
              <li>Servicio atendido = mín(capacidad, demanda).</li>
              <li>Excedente = máx(0, capacidad − demanda); demanda no atendida = máx(0, demanda − capacidad).</li>
              <li>Cuando demanda = 0, la cobertura porcentual no aplica para evitar división indefinida.</li>
            </ul>
          </article>

          <div>
            <button type="button" className="btn-primary" onClick={resetValues}>
              Reiniciar valores iniciales (80 / 50)
            </button>
          </div>
        </div>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}
