import { useEffect, useRef, useState } from 'react';
import {
  agentQueries,
  documentGraphEdges,
  documentGraphNodes,
  hypothesisMatrix,
  intelligenceCapabilities,
  intelligenceStages,
  syntheticDocuments,
  type GraphNodeDef,
} from '../content/fixtures';
import { DisclaimerBar, SceneHeader, SceneMeta } from '../components/SceneChrome';
import { runFlipTransition } from '../motion/motion';
import type { SceneProps } from './types';

export function Scene13IntelIntro({ scene, navigate }: SceneProps) {
  const [selected, setSelected] = useState(0);
  const current = intelligenceStages[selected];

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="product-workflow" data-motion="support">
        <div className="product-steps" role="group" aria-label="Etapas de INTELLIGENCE">
          {intelligenceStages.map((stage, index) => (
            <button key={stage.title} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <span>Etapa 0{index + 1}</span>{stage.title}
            </button>
          ))}
        </div>
        <div className="product-readout">
          <div aria-live="polite">
            <h2>{current.title}</h2>
            <p>{current.description}</p>
          </div>
          <button type="button" className="btn-primary" onClick={() => navigate(current.sceneIndex)}>{current.action}</button>
        </div>
      </div>
      <div className="hero-actions">
        <button type="button" onClick={() => navigate(13)}>Explorar capacidades</button>
        <button type="button" onClick={() => navigate(15)}>Ir al agente consultor</button>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene14IntelCapabilities({ scene }: SceneProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = intelligenceCapabilities[selectedIdx];

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="capability-hub" data-motion="support">
        <div style={{ border: '1px solid var(--rule-dark)', background: '#091524', padding: '1.25rem' }}>
          <svg viewBox="0 0 420 290" style={{ width: '100%', height: 'auto' }} role="img" aria-label={`Esquema estructural para ${current.title}`}>
            <circle cx="210" cy="145" r={82 + selectedIdx * 4} fill="none" stroke="#326D93" strokeWidth="1.2" strokeDasharray="4 4" />
            {intelligenceCapabilities.map((cap, idx) => {
              const ang = (idx / intelligenceCapabilities.length) * Math.PI * 2 - Math.PI / 2;
              const x = 210 + Math.cos(ang) * 114;
              const y = 145 + Math.sin(ang) * 96;
              const active = idx === selectedIdx;
              return (
                <g key={cap.id}>
                  <line
                    x1="210"
                    y1="145"
                    x2={x}
                    y2={y}
                    stroke={active ? '#83B8D8' : '#253B50'}
                    strokeWidth={active ? 2 : 1}
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r={active ? 11 : 6}
                    fill={active ? '#83B8D8' : '#142436'}
                    stroke="#83B8D8"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedIdx(idx)}
                  />
                </g>
              );
            })}
            <circle cx="210" cy="145" r="46" fill="#142436" stroke="#83B8D8" strokeWidth="1.6" />
            <text x="210" y="142" textAnchor="middle" fill="#F1F5F9" fontSize="12" fontFamily="Space Grotesk, sans-serif">
              CONTEXTO
            </text>
            <text x="210" y="158" textAnchor="middle" fill="#83B8D8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              0{selectedIdx + 1} / 06
            </text>
          </svg>
          <article style={{ marginTop: '0.75rem', borderTop: '1px solid var(--rule-dark)', paddingTop: '0.75rem' }} aria-live="polite">
            <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-light)' }}>
              {current.title.toUpperCase()}
            </span>
            <p style={{ marginTop: '0.3rem', fontSize: '1.02rem' }}>{current.description}</p>
            <p style={{ marginTop: '0.35rem', fontSize: '0.9rem', color: 'var(--text-steel)' }}>{current.detail}</p>
          </article>
        </div>

        <div className="capability-list" role="listbox" aria-label="Capacidades propuestas">
          {intelligenceCapabilities.map((cap, idx) => (
            <button
              key={cap.id}
              type="button"
              aria-pressed={idx === selectedIdx}
              onClick={() => setSelectedIdx(idx)}
            >
              <span>
                <strong style={{ display: 'block' }}>{cap.title}</strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--text-steel)' }}>{cap.description}</span>
              </span>
              <span className="mono" style={{ fontSize: '0.78rem' }}>
                0{idx + 1}
              </span>
            </button>
          ))}
        </div>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene15SyntheticCase({ scene, reducedMotion, navigate }: SceneProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const toggleDoc = (id: string | null) => {
    runFlipTransition(
      gridRef.current,
      '.dossier-card',
      () => setExpandedId(id),
      reducedMotion,
    );
  };

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="dossier-grid" ref={gridRef} data-motion="support">
        {syntheticDocuments.map((doc) => {
          const isOpen = expandedId === doc.id;
          return (
            <article
              key={doc.id}
              data-flip-id={doc.id}
              className={`dossier-card ${isOpen ? 'dossier-card--expanded' : ''}`}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent-tech)' }}>
                  {doc.id} · {doc.date}
                </span>
                <h2 style={{ fontSize: '1.2rem' }}>{doc.title}</h2>
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>{doc.summary}</p>
                {isOpen && (
                  <blockquote style={{ marginTop: '0.5rem', padding: '0.75rem', background: 'var(--bg-light)', border: '1px solid var(--rule-light)', fontSize: '0.94rem' }}>
                    {doc.excerpt}
                  </blockquote>
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', justifyContent: 'space-between' }}>
                {isOpen && (
                  <div style={{ fontSize: '0.86rem', color: 'var(--signal-amber-light)' }}>
                    <strong>Dato faltante identificado:</strong> {doc.missingData}
                  </div>
                )}
                <div>
                  <button
                    type="button"
                    className={isOpen ? '' : 'btn-primary'}
                    onClick={() => toggleDoc(isOpen ? null : doc.id)}
                  >
                    {isOpen ? 'Contraer documento' : `Abrir ${doc.id}`}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div data-motion="support">
        <button type="button" className="btn-primary" onClick={() => navigate(15)}>
          Consultar expediente con el agente
        </button>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene16ConsultantAgent({ scene, resetCount }: SceneProps) {
  const [selectedDocId, setSelectedDocId] = useState<'DOC-01' | 'DOC-02' | 'DOC-03'>('DOC-01');
  const [inputValue, setInputValue] = useState('');
  const [activeQueryIdx, setActiveQueryIdx] = useState<number | null>(null);
  const [unknownQuery, setUnknownQuery] = useState(false);

  const normalize = (v: string) => v.trim().toLocaleLowerCase('es').replace(/[¿?]/g, '');

  const runQuery = (text: string) => {
    const idx = agentQueries.findIndex((q) => normalize(q.question) === normalize(text));
    setInputValue(text);
    if (idx >= 0) {
      setActiveQueryIdx(idx);
      setUnknownQuery(false);
      setSelectedDocId(agentQueries[idx].relatedDocs[0]);
    } else {
      setActiveQueryIdx(null);
      setUnknownQuery(true);
    }
  };

  const resetCase = () => {
    setSelectedDocId('DOC-01');
    setInputValue('');
    setActiveQueryIdx(null);
    setUnknownQuery(false);
  };

  useEffect(() => {
    if (resetCount === 0) return;
    setSelectedDocId('DOC-01');
    setInputValue('');
    setActiveQueryIdx(null);
    setUnknownQuery(false);
  }, [resetCount]);

  const activeDoc = syntheticDocuments.find((d) => d.id === selectedDocId) ?? syntheticDocuments[0];
  const activeQuery = activeQueryIdx !== null ? agentQueries[activeQueryIdx] : null;

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="agent-workbench" data-motion="support">
        <article className="detail-readout" style={{ gap: '0.75rem' }}>
          <div className="chip-group" role="group" aria-label="Documentos relacionados">
            {syntheticDocuments.map((d) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={selectedDocId === d.id}
                onClick={() => setSelectedDocId(d.id)}
              >
                {d.id}
              </button>
            ))}
          </div>
          <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent-light)' }}>
            {activeDoc.date} · {activeDoc.tag}
          </span>
          <h2 style={{ fontSize: '1.25rem' }}>{activeDoc.title}</h2>
          <p style={{ lineHeight: 1.55 }}>{activeDoc.excerpt}</p>
          <p className="mono" style={{ fontSize: '0.78rem', color: 'var(--signal-amber-dark)' }}>
            Vacío registrado: {activeDoc.missingData}
          </p>
        </article>

        <div className="control-panel">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (inputValue.trim()) runQuery(inputValue);
            }}
          >
            <label htmlFor="intel-query-input" style={{ display: 'block', marginBottom: '0.35rem', fontWeight: 500 }}>
              Consulta al expediente ficticio
            </label>
            <div className="query-input-row">
              <input
                id="intel-query-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Seleccione o escriba una consulta predefinida"
              />
              <button type="submit" className="btn-primary">
                Consultar
              </button>
            </div>
          </form>

          <div className="chip-group" aria-label="Consultas predefinidas">
            {agentQueries.map((q) => (
              <button
                key={q.id}
                type="button"
                aria-pressed={activeQuery?.id === q.id}
                onClick={() => runQuery(q.question)}
              >
                {q.question}
              </button>
            ))}
          </div>

          <div className="detail-readout" aria-live="polite">
            {activeQuery ? (
              <>
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent-light)' }}>
                  RESPUESTA PREDEFINIDA ({activeQuery.id})
                </span>
                <p style={{ fontSize: '1rem', lineHeight: 1.5 }}>{activeQuery.answer}</p>
                <div className="chip-group" style={{ marginTop: '0.25rem' }}>
                  {activeQuery.relatedDocs.map((docId) => (
                    <button key={docId} type="button" onClick={() => setSelectedDocId(docId)}>
                      Abrir {docId}
                    </button>
                  ))}
                </div>
                <p className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-steel)', marginTop: '0.35rem' }}>
                  Hipótesis vinculadas: {activeQuery.relatedHypotheses.join(', ')}
                </p>
                <ul className="clean-list" style={{ fontSize: '0.86rem' }}>
                  {activeQuery.pendingItems.map((item) => (
                    <li key={item}>Pendiente: {item}</li>
                  ))}
                </ul>
              </>
            ) : unknownQuery ? (
              <p style={{ color: 'var(--signal-amber-dark)' }}>
                Consulta fuera del guion demostrativo local. No se generan inferencias automáticas ni respuestas no preparadas; elija una de las cuatro consultas disponibles.
              </p>
            ) : (
              <p style={{ color: 'var(--text-steel)' }}>
                Seleccione una de las cuatro consultas predefinidas para inspeccionar su respuesta, documentos de respaldo, hipótesis y datos pendientes.
              </p>
            )}
          </div>

          <div>
            <button type="button" onClick={resetCase}>
              Reiniciar caso
            </button>
          </div>
        </div>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene17DocumentGraph({ scene }: SceneProps) {
  const [nodes, setNodes] = useState<GraphNodeDef[]>(() => documentGraphNodes.map((n) => ({ ...n })));
  const [selectedNodeId, setSelectedNodeId] = useState<string>('N-EV');
  const dragState = useRef<{ id: string; startX: number; startY: number; origX: number; origY: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? nodes[0];
  const connectedIds = new Set<string>([selectedNode.id]);
  documentGraphEdges.forEach((e) => {
    if (e.from === selectedNode.id) connectedIds.add(e.to);
    if (e.to === selectedNode.id) connectedIds.add(e.from);
  });

  const clientToSvg = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 720,
      y: ((clientY - rect.top) / rect.height) * 380,
    };
  };

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="graph-workbench" data-motion="support">
        <div className="graph-canvas-wrap">
          <svg
            ref={svgRef}
            viewBox="0 0 720 380"
            role="img"
            aria-label="Grafo interactivo de relaciones documentales del caso ficticio"
            onPointerMove={(e) => {
              const d = dragState.current;
              if (!d) return;
              const pt = clientToSvg(e.clientX, e.clientY);
              const nx = Math.max(96, Math.min(624, d.origX + (pt.x - d.startX)));
              const ny = Math.max(38, Math.min(342, d.origY + (pt.y - d.startY)));
              setNodes((prev) => prev.map((n) => (n.id === d.id ? { ...n, x: nx, y: ny } : n)));
            }}
            onPointerUp={() => {
              dragState.current = null;
            }}
          >
            {documentGraphEdges.map((edge) => {
              const a = nodes.find((n) => n.id === edge.from);
              const b = nodes.find((n) => n.id === edge.to);
              if (!a || !b) return null;
              const highlighted = a.id === selectedNodeId || b.id === selectedNodeId;
              const mx = (a.x + b.x) / 2;
              const my = (a.y + b.y) / 2;
              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={highlighted ? '#83B8D8' : '#2E4A62'}
                    strokeWidth={highlighted ? 2 : 1.1}
                  />
                  {highlighted && (
                    <g transform={`translate(${mx} ${my})`}>
                      <rect x="-44" y="-9" width="88" height="16" rx="2" fill="#091524" stroke="#253B50" strokeWidth="0.8" />
                      <text y="3" textAnchor="middle" fill="#A5B9CA" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                        {edge.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {nodes.map((node) => {
              const isSel = node.id === selectedNodeId;
              const isRel = connectedIds.has(node.id);
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x} ${node.y})`}
                  style={{ cursor: 'grab' }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    (e.currentTarget as unknown as Element).setPointerCapture?.(e.pointerId);
                    setSelectedNodeId(node.id);
                    const pt = clientToSvg(e.clientX, e.clientY);
                    dragState.current = {
                      id: node.id,
                      startX: pt.x,
                      startY: pt.y,
                      origX: node.x,
                      origY: node.y,
                    };
                  }}
                >
                  <rect
                    x="-90"
                    y="-22"
                    width="180"
                    height="44"
                    rx="3"
                    fill={isSel ? '#326D93' : '#142436'}
                    stroke={isSel ? '#F1F5F9' : isRel ? '#83B8D8' : '#355068'}
                    strokeWidth={isSel ? 1.8 : 1.1}
                  />
                  <text y="-5" textAnchor="middle" fill="#83B8D8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                    {node.kind}
                  </text>
                  <text y="11" textAnchor="middle" fill="#F1F5F9" fontSize="10.5" fontFamily="Inter, sans-serif">
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="control-panel">
          <div className="chip-group" aria-label="Nodos del grafo">
            {nodes.map((n) => (
              <button
                key={n.id}
                type="button"
                aria-pressed={n.id === selectedNodeId}
                onClick={() => setSelectedNodeId(n.id)}
              >
                {n.label}
              </button>
            ))}
          </div>

          <article className="detail-readout" aria-live="polite">
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent-light)' }}>
              {selectedNode.kind.toUpperCase()} · {selectedNode.id}
            </span>
            <h2 style={{ fontSize: '1.2rem' }}>{selectedNode.label}</h2>
            <p style={{ color: 'var(--text-steel)', fontSize: '0.92rem' }}>{selectedNode.summary}</p>
            {selectedNode.docRef && (
              <p className="mono" style={{ fontSize: '0.78rem', color: 'var(--signal-amber-dark)' }}>
                Referencia asociada: {syntheticDocuments.find((d) => d.id === selectedNode.docRef)?.title}
              </p>
            )}
          </article>

          <div>
            <button
              type="button"
              onClick={() => {
                setNodes(documentGraphNodes.map((n) => ({ ...n })));
                setSelectedNodeId('N-EV');
              }}
            >
              Restablecer grafo
            </button>
          </div>
        </div>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene18HypothesisMatrix({ scene }: SceneProps) {
  const [selectedHyp, setSelectedHyp] = useState<'A' | 'B' | 'C'>('A');

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="chip-group" data-motion="support" aria-label="Seleccionar hipótesis para enfocar">
        {hypothesisMatrix.map((h) => (
          <button
            key={h.id}
            type="button"
            aria-pressed={selectedHyp === h.id}
            onClick={() => setSelectedHyp(h.id)}
          >
            {h.title}
          </button>
        ))}
      </div>

      <div className="matrix-grid" data-motion="support">
        {hypothesisMatrix.map((h) => (
          <article
            key={h.id}
            className={`matrix-column ${selectedHyp === h.id ? 'matrix-column--selected' : ''}`}
          >
            <div>
              <h2 style={{ fontSize: '1.18rem' }}>{h.title}</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: '0.25rem' }}>{h.subtitle}</p>
            </div>
            <dl className="matrix-field">
              <dt>Supuestos</dt>
              <dd>{h.assumptions}</dd>
              <dt>Evidencia ilustrativa</dt>
              <dd>{h.illustrativeEvidence}</dd>
              <dt>Contradicciones</dt>
              <dd>{h.contradictions}</dd>
              <dt>Información faltante</dt>
              <dd>{h.missingInfo}</dd>
              <dt>Preguntas de verificación</dt>
              <dd>{h.verificationQuestions}</dd>
            </dl>
          </article>
        ))}
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}
