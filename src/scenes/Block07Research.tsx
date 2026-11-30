import { useRef, useState } from 'react';
import { methodologyPhases, resourcesTable2, roadmap18Months } from '../content/fixtures';
import { useSvgPathReveal } from '../motion/motion';
import type { SceneProps } from './types';

export function Scene13Methodology({ scene, reducedMotion, resetCount }: SceneProps) {
  const [selectedPhase, setSelectedPhase] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);
  useSvgPathReveal(svgRef, scene.id, reducedMotion);

  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setSelectedPhase(0);
  }

  const active = methodologyPhases[selectedPhase] ?? methodologyPhases[0];

  return (
    <div className="scene-shell">
      <div className="scene-content scene-content--editorial">
        <div data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          <p className="scene-lead">{scene.lead}</p>
        </div>

        <div className="interactive-zone" style={{ marginTop: 18 }} data-motion="support">
          <svg ref={svgRef} viewBox="0 0 960 140" width="100%" style={{ maxWidth: 1180 }} role="img" aria-label="Cinco fases de la metodología experimental">
            <line data-draw-path x1="96" y1="46" x2="864" y2="46" stroke="#18648D" strokeWidth="1.8" />
            {methodologyPhases.map((ph, idx) => {
              const cx = 96 + idx * 192;
              const isSel = idx === selectedPhase;
              return (
                <g key={ph.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedPhase(idx)}>
                  <circle cx={cx} cy="46" r={isSel ? 24 : 19} fill={isSel ? '#18648D' : '#F3F7FB'} stroke="#18648D" strokeWidth="2" />
                  <text x={cx} y="51" textAnchor="middle" fill={isSel ? '#FFFFFF' : '#0E2235'} fontFamily="JetBrains Mono, monospace" fontSize="14" fontWeight="600">
                    {ph.id}
                  </text>
                  <text x={cx} y="102" textAnchor="middle" fill="#0E2235" fontFamily="Manrope, sans-serif" fontSize="15" fontWeight={isSel ? '700' : '600'}>
                    {ph.title}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="split-2 interactive-zone" style={{ marginTop: 14 }} data-motion="support">
          <div className="panel-float">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
              <strong className="t-h2">{active.id} · {active.title}</strong>
              <span className="t-meta t-accent">DISEÑO EXPERIMENTAL</span>
            </div>
            <p className="t-body t-muted" style={{ margin: '0 0 12px' }}>{active.detail}</p>
            <p className="t-sm t-amber" style={{ margin: 0 }}>
              Regla científica: si no se demuestra mejora atribuible a OSRF frente a métodos de referencia, se documenta el resultado y se revisa la hipótesis. No se asignan niveles TRL.
            </p>
          </div>

          <div className="flow-list">
            <div className="flow-row">
              <div>
                <strong className="t-body" style={{ display: 'block', marginBottom: 3 }}>1. Visión tecnológica (Hoy)</strong>
                <span className="t-sm t-muted">Arquitectura conceptual de dos líneas, marco teórico y tres etapas de SHIELD.</span>
              </div>
              <span className="t-meta t-accent">CONCEPTUAL</span>
            </div>
            <div className="flow-row">
              <div>
                <strong className="t-body" style={{ display: 'block', marginBottom: 3 }}>2. Demostrador conceptual (Hoy)</strong>
                <span className="t-sm t-muted">Prototipo offline con datos sintéticos, trazabilidad y supervisión humana ilustrativa.</span>
              </div>
              <span className="t-meta t-accent">ILUSTRATIVO</span>
            </div>
            <div className="flow-row">
              <div>
                <strong className="t-body" style={{ display: 'block', marginBottom: 3 }}>3. Validación científica (Por ejecutar)</strong>
                <span className="t-sm t-muted">Entrega técnica de formulación OSRF, código reproducible, muestras y umbrales acordados.</span>
              </div>
              <span className="t-meta t-amber">PENDIENTE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Scene14RoadmapGovernance({ scene, resetCount }: SceneProps) {
  const [selectedWindow, setSelectedWindow] = useState(0);
  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setSelectedWindow(0);
  }

  const active = roadmap18Months[selectedWindow] ?? roadmap18Months[0];

  return (
    <div className="scene-shell">
      <div className="scene-content scene-content--editorial">
        <div data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          <p className="scene-lead">{scene.lead}</p>
        </div>

        <div className="timeline-track interactive-zone" style={{ marginTop: 22 }} data-motion="support">
          {roadmap18Months.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="timeline-node"
              aria-pressed={idx === selectedWindow}
              onClick={() => setSelectedWindow(idx)}
            >
              <span className="t-meta tabular t-accent">{item.window}</span>
              <strong className="t-body">{item.activity}</strong>
              <span className="t-sm t-muted">{item.deliverable}</span>
            </button>
          ))}
        </div>

        <div className="split-2 interactive-zone" style={{ marginTop: 20 }} data-motion="support">
          <div className="panel-float">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
              <strong className="t-h2">{active.window} · {active.activity}</strong>
              <span className="t-meta t-accent">Entregable: {active.deliverable}</span>
            </div>
            <p className="t-body t-muted" style={{ margin: '0 0 12px' }}>{active.note}</p>
            <div className="rule-top t-sm t-muted">
              <strong style={{ color: 'var(--fg)' }}>Marco normativo y presupuesto:</strong> Cumplimiento de Ley 1581 de 2012 (datos personales), marco NIST AI RMF 1.0 (2023) y autoridades aeronáuticas/espectro. Sin cotizaciones ni presupuesto aprobado anticipado.
            </div>
          </div>

          <div className="rule-top">
            <h2 className="t-h2 t-accent" style={{ marginBottom: 10 }}>
              Recursos preliminares propuestos (Tabla 2)
            </h2>
            <div className="flow-list">
              {resourcesTable2.map((r) => (
                <div key={r.role} className="flow-row">
                  <strong className="t-body">{r.role}</strong>
                  <span className="t-sm t-muted" style={{ textAlign: 'right' }}>{r.purpose}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
