import { useRef, useState } from 'react';
import {
  evaluationCriteria,
  governanceData,
  methodologyPhases,
  roadmapPhases,
  scientificStatusComparison,
} from '../content/fixtures';
import { DisclaimerBar, SceneHeader, SceneMeta } from '../components/SceneChrome';
import { useSvgPathReveal } from '../motion/motion';
import type { SceneProps } from './types';

export function Scene22Methodology({ scene, active, reducedMotion }: SceneProps) {
  const [selectedStep, setSelectedStep] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);
  useSvgPathReveal(svgRef, active, reducedMotion);

  const current = methodologyPhases[selectedStep];

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="methodology-layout" data-motion="support">
        <svg ref={svgRef} viewBox="0 0 640 270" className="methodology-svg" role="img" aria-label="Secuencia interactiva de siete fases metodológicas">
          <path
            data-draw-path=""
            d="M55 75 H585 L585 195 H55"
            fill="none"
            stroke="#326D93"
            strokeWidth="2"
          />
          {methodologyPhases.map((phase, idx) => {
            const x = idx < 4 ? 75 + idx * 165 : 570 - (idx - 4) * 165;
            const y = idx < 4 ? 75 : 195;
            const activeNode = idx === selectedStep;
            return (
              <g
                key={phase.step}
                transform={`translate(${x} ${y})`}
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedStep(idx)}
              >
                <circle
                  r={activeNode ? 22 : 18}
                  fill={activeNode ? '#142436' : '#F1F5F9'}
                  stroke="#326D93"
                  strokeWidth="2"
                />
                <text
                  y="5"
                  textAnchor="middle"
                  fill={activeNode ? '#F1F5F9' : '#070D16'}
                  fontSize="13"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  0{phase.step}
                </text>
                <text
                  y={idx < 4 ? 36 : 36}
                  textAnchor="middle"
                  fill="#070D16"
                  fontSize="10.5"
                  fontFamily="Inter, sans-serif"
                >
                  {phase.title.slice(0, 22)}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="methodology-detail">
          <div className="chip-group">
            {methodologyPhases.map((p, idx) => (
              <button
                key={p.step}
                type="button"
                aria-pressed={idx === selectedStep}
                onClick={() => setSelectedStep(idx)}
              >
                0{p.step}
              </button>
            ))}
          </div>
          <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-tech)' }}>
            FASE 0{current.step} / 07
          </span>
          <h2 style={{ fontSize: '1.25rem' }}>{current.title}</h2>
          <p style={{ color: 'var(--ink-secondary)' }}>{current.detail}</p>
        </div>
      </div>
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene23Evaluation({ scene }: SceneProps) {
  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="editorial-columns-3" data-motion="support">
        <section className="editorial-block">
          <h2 style={{ fontSize: '1.35rem' }}>OSRF SHIELD</h2>
          <ul className="clean-list">
            {evaluationCriteria.shield.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="editorial-block">
          <h2 style={{ fontSize: '1.35rem' }}>OSRF INTELLIGENCE</h2>
          <ul className="clean-list">
            {evaluationCriteria.intelligence.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="editorial-block">
          <h2 style={{ fontSize: '1.35rem' }}>Núcleo OSRF</h2>
          <p style={{ color: 'var(--text-steel)', lineHeight: 1.55 }}>{evaluationCriteria.osrfNote}</p>
        </section>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene24Status({ scene }: SceneProps) {
  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="editorial-columns-2" data-motion="support">
        <section className="editorial-block">
          <span className="status-tag status-tag--documented">Información disponible</span>
          <ul className="clean-list">
            {scientificStatusComparison.available.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="editorial-block">
          <span className="status-tag status-tag--pending">Información pendiente</span>
          <ul className="clean-list">
            {scientificStatusComparison.pending.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene25Roadmap({ scene }: SceneProps) {
  const [activePhase, setActivePhase] = useState(0);
  const selected = roadmapPhases[activePhase];

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="roadmap-track" data-motion="support">
        {roadmapPhases.map((phase, idx) => (
          <button
            key={phase.period}
            type="button"
            className="roadmap-step"
            aria-pressed={activePhase === idx}
            onClick={() => setActivePhase(idx)}
          >
            <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-light)' }}>
              {phase.period}
            </span>
            <strong style={{ fontSize: '1.05rem', marginTop: '0.35rem' }}>{phase.activity}</strong>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-steel)', marginTop: 'auto' }}>
              {phase.deliverable}
            </span>
          </button>
        ))}
      </div>

      <article className="roadmap-detail-bar" data-motion="support" aria-live="polite">
        <div>
          <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-light)' }}>
            {selected.period} · {selected.activity}
          </span>
          <p style={{ marginTop: '0.3rem', maxWidth: '58ch' }}>{selected.summary}</p>
        </div>
        <div>
          <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--signal-amber-dark)' }}>
            ENTREGABLE PROPUESTO
          </span>
          <p style={{ marginTop: '0.3rem', fontWeight: 500 }}>{selected.deliverable}</p>
        </div>
      </article>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene26Governance({ scene }: SceneProps) {
  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="editorial-columns-2" data-motion="support">
        <section className="editorial-block">
          <h2 style={{ fontSize: '1.3rem' }}>Recursos propuestos</h2>
          <ul className="clean-list">
            {governanceData.resources.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>
        <section className="editorial-block">
          <h2 style={{ fontSize: '1.3rem' }}>Principios transversales y marco normativo</h2>
          <ul className="clean-list">
            {governanceData.principles.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      </div>
      <p style={{ fontSize: '0.96rem', color: 'var(--ink-secondary)' }} data-motion="support">
        <strong>Presupuesto:</strong> {governanceData.budgetNote}
      </p>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}
