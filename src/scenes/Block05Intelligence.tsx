import { useMemo, useState } from 'react';
import { LazyStage3D } from '../components/LazyStage3D';
import { Fallback4D2D } from '../components/Fallbacks2D';
import {
  agentQueries,
  building4DSteps,
  hypothesesData,
  intelligenceCapabilities,
  mentalistAnalogy,
  syntheticDocuments,
} from '../content/fixtures';
import { buildReconstruction4D, reconstruction4DPresets } from '../three/worlds/reconstruction4D';
import type { SceneProps } from './types';

export function Scene09IntelligenceOverview({ scene, navigate, resetCount }: SceneProps) {
  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setActiveCapIdx(0);
  }

  const activeCap = intelligenceCapabilities[activeCapIdx] ?? intelligenceCapabilities[0];

  return (
    <div className="scene-shell">
      <div className="scene-content scene-content--editorial">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap' }} data-motion="lead">
          <div style={{ maxWidth: 760 }}>
            <h1 className="display-title">{scene.title}</h1>
            <p className="scene-subtitle">{scene.subtitle}</p>
            <p className="scene-lead">{scene.lead}</p>
          </div>
          <button type="button" className="btn-accent interactive-zone" onClick={() => navigate(9)}>
            Explorar caso práctico continuo →
          </button>
        </div>

        <div className="split-asymmetric interactive-zone" style={{ marginTop: 20 }} data-motion="support">
          <div className="rule-top" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h2 className="t-h2" style={{ marginBottom: 10 }}>
                Analogía conceptual: El Mentalista (acotada)
              </h2>
              <p className="t-sm t-muted" style={{ margin: '0 0 14px' }}>
                Ilustra el acompañamiento mediante observación y razonamiento investigativo. El agente no atribuye intenciones, no detecta mentiras ni determina culpabilidades; las ventajas frente a otras IA requieren evaluación experimental.
              </p>
              <div className="flow-list">
                {mentalistAnalogy.map((row) => (
                  <div key={row.human} className="flow-row" style={{ padding: '10px 4px', flexDirection: 'column', gap: 3 }}>
                    <span className="t-sm t-muted">Consultor humano: {row.human}</span>
                    <strong className="t-body t-accent">OSRF INTELLIGENCE: {row.system}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="panel-float" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <h2 className="t-h2" style={{ marginBottom: 12 }}>
                Ciclo continuo de seis capacidades investigativas
              </h2>
              <div className="pill-row">
                {intelligenceCapabilities.map((cap, idx) => (
                  <button
                    key={cap.id}
                    type="button"
                    className="pill-btn"
                    aria-pressed={idx === activeCapIdx}
                    onClick={() => setActiveCapIdx(idx)}
                  >
                    <span className="mono tabular">{cap.index}</span> · {cap.title}
                  </button>
                ))}
              </div>
            </div>

            <svg viewBox="0 0 640 120" width="100%" role="img" aria-label="Flujo continuo de las seis capacidades investigativas">
              <line x1="54" y1="44" x2="586" y2="44" stroke="rgba(24,100,141,0.3)" strokeWidth="1.8" />
              {intelligenceCapabilities.map((cap, idx) => {
                const cx = 54 + idx * 106.4;
                const isSel = idx === activeCapIdx;
                return (
                  <g key={cap.id} style={{ cursor: 'pointer' }} onClick={() => setActiveCapIdx(idx)}>
                    <circle cx={cx} cy="44" r={isSel ? 19 : 15} fill={isSel ? '#18648D' : '#F3F7FB'} stroke="#18648D" strokeWidth="1.8" />
                    <text x={cx} y="49" textAnchor="middle" fill={isSel ? '#FFFFFF' : '#0E2235'} fontFamily="JetBrains Mono, monospace" fontSize="13.5" fontWeight="600">
                      {cap.index}
                    </text>
                    <text x={cx} y="90" textAnchor="middle" fill={isSel ? '#18648D' : '#2C4359'} fontFamily="Manrope, sans-serif" fontSize="13" fontWeight={isSel ? '700' : '600'}>
                      {cap.title.split(' ')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="rule-top">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                <strong className="t-h2">{activeCap.title}</strong>
                <span className="t-meta tabular t-accent">
                  CAPACIDAD {activeCap.index} / 06
                </span>
              </div>
              <p className="t-body t-muted" style={{ margin: '0 0 10px' }}>{activeCap.summary}</p>
              <p className="t-sm" style={{ margin: 0 }}>
                <strong>Aplicación en el caso único:</strong> {activeCap.roleInCase}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Scene10IntelligenceCase({ scene, navigate, resetCount }: SceneProps) {
  const [selectedDoc, setSelectedDoc] = useState<'DOC-01' | 'DOC-02' | 'DOC-03'>('DOC-01');
  const [queryText, setQueryText] = useState('');
  const [activeQueryId, setActiveQueryId] = useState<string>('Q1');
  const [customNotice, setCustomNotice] = useState<string>('');
  const [selectedHyp, setSelectedHyp] = useState<'A' | 'B' | 'C'>('A');

  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setSelectedDoc('DOC-01');
    setQueryText('');
    setActiveQueryId('Q1');
    setCustomNotice('');
    setSelectedHyp('A');
  }

  const doc = syntheticDocuments.find((d) => d.id === selectedDoc) ?? syntheticDocuments[0];
  const query = agentQueries.find((q) => q.id === activeQueryId) ?? agentQueries[0];
  const hyp = hypothesesData.find((h) => h.id === selectedHyp) ?? hypothesesData[0];

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = queryText.trim().toLowerCase();
    if (!cleaned) return;
    const matched = agentQueries.find((q) =>
      q.question.toLowerCase().includes(cleaned) || cleaned.includes(q.id.toLowerCase()),
    );
    if (matched) {
      setActiveQueryId(matched.id);
      setCustomNotice('');
    } else {
      setCustomNotice('Consulta fuera de las 4 preguntas preparadas. Este demostrador local responde únicamente al guion ilustrativo sin APIs externas.');
    }
  };

  return (
    <div className="scene-shell">
      <div className="scene-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }} data-motion="lead">
          <div style={{ maxWidth: 820 }}>
            <h1 className="display-title">{scene.title}</h1>
            <p className="scene-lead">{scene.lead}</p>
          </div>
          <button type="button" className="btn-accent interactive-zone" onClick={() => navigate(10)}>
            Proyectar hipótesis en simulación 4D →
          </button>
        </div>

        <div className="intel-workspace interactive-zone" data-motion="support">
          {/* Carril 1: Etapa 1 — Expediente sintético DOC-01..03 */}
          <section className="intel-col" aria-label="Etapa 1 Fuentes sintéticas">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 className="t-h2 t-accent">
                Etapa 1 · Fuentes del caso
              </h2>
              <span className="t-meta t-amber">SINTÉTICO</span>
            </div>

            <div className="pill-row">
              {syntheticDocuments.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className="pill-btn"
                  aria-pressed={selectedDoc === d.id}
                  onClick={() => setSelectedDoc(d.id)}
                >
                  {d.id}
                </button>
              ))}
            </div>

            <div className="panel-float">
              <span className="t-meta t-accent">{doc.date}</span>
              <h3 className="t-h2" style={{ margin: '6px 0 8px' }}>{doc.title}</h3>
              <p className="t-body t-muted" style={{ margin: '0 0 10px' }}>{doc.summary}</p>
              <p className="t-sm t-amber" style={{ margin: 0 }}>
                <strong>Vacío detectado:</strong> {doc.gap}
              </p>
            </div>
          </section>

          {/* Carril 2: Consultas ilustrativas y relaciones causales */}
          <section className="intel-col" aria-label="Consultas ilustrativas al agente">
            <h2 className="t-h2 t-accent">
              Agente consultor y relaciones
            </h2>

            <form onSubmit={handleQuerySubmit} style={{ display: 'flex', gap: 8 }}>
              <input
                aria-label="Consulta al expediente ficticio"
                type="text"
                className="t-sm"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Escriba o elija una consulta preparada..."
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid var(--rule)',
                  borderRadius: 6,
                  padding: '8px 12px',
                }}
              />
              <button type="submit" className="t-sm" style={{ padding: '8px 14px' }}>Consultar</button>
            </form>

            <div className="pill-row">
              {agentQueries.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  className="pill-btn"
                  aria-pressed={activeQueryId === q.id && !customNotice}
                  onClick={() => {
                    setActiveQueryId(q.id);
                    setCustomNotice('');
                  }}
                >
                  {q.question}
                </button>
              ))}
            </div>

            <div className="panel-float">
              {customNotice ? (
                <p className="t-body t-amber" style={{ margin: 0 }}>{customNotice}</p>
              ) : (
                <>
                  <p className="t-body" style={{ margin: '0 0 12px' }}>{query.answer}</p>
                  <div className="pill-row" style={{ marginBottom: 10 }}>
                    {query.citations.map((cid) => (
                      <button
                        key={cid}
                        type="button"
                        className="pill-btn"
                        onClick={() => setSelectedDoc(cid)}
                      >
                        Abrir {cid}
                      </button>
                    ))}
                  </div>
                  <p className="t-meta t-amber" style={{ margin: 0 }}>
                    Pendiente: {query.missingData}
                  </p>
                </>
              )}
            </div>
          </section>

          {/* Carril 3: Etapa 2 — Hipótesis A / B / C */}
          <section className="intel-col" aria-label="Etapa 2 Contraste de hipótesis">
            <h2 className="t-h2 t-accent">
              Etapa 2 · Hipótesis A / B / C
            </h2>

            <div className="pill-row">
              {hypothesesData.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  className="pill-btn"
                  aria-pressed={selectedHyp === h.id}
                  onClick={() => setSelectedHyp(h.id)}
                >
                  Hipótesis {h.id}
                </button>
              ))}
            </div>

            <div className="panel-float" style={{ display: 'grid', gap: 10 }}>
              <strong className={`t-h2 ${selectedHyp === 'C' ? 't-amber' : ''}`}>
                {hyp.title}
              </strong>
              <div className="t-sm t-muted">
                <strong style={{ color: 'var(--fg)' }}>Supuesto:</strong> {hyp.assumption}
              </div>
              <div className="t-sm t-muted">
                <strong style={{ color: 'var(--fg)' }}>Evidencia ilustrativa:</strong> {hyp.evidence}
              </div>
              <div className="t-sm t-muted">
                <strong style={{ color: 'var(--fg)' }}>Contradicciones:</strong> {hyp.contradiction}
              </div>
              <div className="t-sm t-amber">
                <strong>Faltante:</strong> {hyp.pending}
              </div>
              <div className="rule-top t-sm">
                <strong>Pregunta pendiente:</strong> {hyp.question}
              </div>
            </div>
            <span className="t-meta t-muted">
              Sin probabilidades artificiales ni atribución personal; la decisión corresponde al investigador.
            </span>
          </section>
        </div>
      </div>
    </div>
  );
}

export function Scene11Intelligence4D({ scene, reducedMotion, reducedGraphics, resetCount }: SceneProps) {
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [timeIdx, setTimeIdx] = useState(2); // Inicia en T2 (09:18 Evento)
  const [capacity, setCapacity] = useState(80);
  const [demand, setDemand] = useState(50);

  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setViewMode('3d');
    setTimeIdx(2);
    setCapacity(80);
    setDemand(50);
  }

  const activeStep = building4DSteps[timeIdx] ?? building4DSteps[2];
  const stageState = useMemo(() => ({ timeStep: activeStep.id, viewMode }), [activeStep.id, viewMode]);

  const served = Math.min(capacity, demand);
  const surplus = Math.max(0, capacity - demand);
  const unmet = Math.max(0, demand - capacity);
  const coverageText = demand === 0 ? 'No aplica' : `${Math.round((served / demand) * 100)} %`;

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildReconstruction4D}
          presets={reconstruction4DPresets}
          activePresetId={viewMode}
          backgroundHex="#F3F7FB"
          state={stageState}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          resetSignal={resetCount}
          ariaLabel="Reconstrucción espacio-temporal 4D del nodo civil ficticio con niveles conocidos, interpolados y desconocidos"
          fallback2D={<Fallback4D2D timeStep={activeStep.id} viewMode={viewMode} />}
        />
      </div>

      <div className="scene-content">
        <div className="split-asymmetric" style={{ alignItems: 'start' }}>
          <div
            className="interactive-zone panel-float"
            style={{
              background: 'rgba(243,247,251,0.95)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
            data-motion="lead"
          >
            <div>
              <h1 className="display-title">{scene.title}</h1>
              <p className="scene-lead">{scene.lead}</p>

              <div className="pill-row" style={{ marginTop: 14 }}>
                <button type="button" className="pill-btn" aria-pressed={viewMode === '3d'} onClick={() => setViewMode('3d')}>
                  Vista 3D (X, Y, Z)
                </button>
                <button type="button" className="pill-btn" aria-pressed={viewMode === '2d'} onClick={() => setViewMode('2d')}>
                  Vista 2D Planta
                </button>
              </div>

              <div className="rule-top" style={{ marginTop: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                  <strong className="t-meta tabular">
                    {activeStep.id} · {activeStep.time} ({activeStep.label})
                  </strong>
                  <span className={`t-meta ${activeStep.stateKind === 'Desconocido' ? 't-amber' : 't-accent'}`}>
                    {activeStep.stateKind}
                  </span>
                </div>
                <p className="t-sm t-muted" style={{ margin: '0 0 10px' }}>{activeStep.detail}</p>
                <div className="pill-row">
                  {building4DSteps.map((st, idx) => (
                    <button
                      key={st.id}
                      type="button"
                      className="pill-btn"
                      aria-pressed={timeIdx === idx}
                      onClick={() => setTimeIdx(idx)}
                    >
                      {st.id} {st.time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rule-top" style={{ display: 'grid', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                <strong className="t-h2">Ejercicio aritmético: capacidad y demanda</strong>
                <span className="t-meta t-amber">INDEPENDIENTE DE OSRF</span>
              </div>

              <label className="t-sm" style={{ display: 'grid', gap: 4 }}>
                <span className="tabular">Capacidad disponible: <strong>{capacity} u</strong></span>
                <input
                  className="range-input"
                  type="range"
                  min={0}
                  max={150}
                  value={capacity}
                  aria-label="Capacidad disponible"
                  onChange={(e) => setCapacity(Number(e.target.value))}
                />
              </label>

              <label className="t-sm" style={{ display: 'grid', gap: 4 }}>
                <span className="tabular">Demanda del servicio: <strong>{demand} u</strong></span>
                <input
                  className="range-input"
                  type="range"
                  min={0}
                  max={150}
                  value={demand}
                  aria-label="Demanda del servicio"
                  onChange={(e) => setDemand(Number(e.target.value))}
                />
              </label>

              <div className="t-meta tabular" style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                <span>Atendido: <strong>{served} u</strong></span>
                <span>Cobertura: <strong>{coverageText}</strong></span>
                <span>Excedente: <strong>{surplus} u</strong></span>
                <span>No atendida: <strong>{unmet} u</strong></span>
              </div>

              <p className="t-meta t-muted" style={{ margin: 0 }}>
                Validación §27: exactitud documental, citas, detección de contradicciones y utilidad percibida. La visualización no constituye prueba independiente.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-start' }} data-motion="support">
            <div className="panel-float t-sm" style={{ display: 'grid', gap: 8 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="dot dot--accent" /> Registro conocido (ej. T0 Base, T4 Cierre)
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="dot" style={{ background: '#4A89B0' }} /> Interpolación ilustrativa (T1, T3)
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="dot dot--amber" /> Segmento desconocido (brecha 09:17–09:35)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
