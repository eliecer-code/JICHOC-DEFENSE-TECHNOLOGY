import { useRef, useState } from 'react';
import { problemRecords, researchFramework } from '../content/fixtures';
import { runFlipTransition } from '../motion/motion';
import type { SceneProps } from './types';

export function Scene02Problem({ scene, reducedMotion, resetCount }: SceneProps) {
  const [structured, setStructured] = useState(false);
  const scopeRef = useRef<HTMLDivElement>(null);

  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setStructured(false);
  }

  const toggleStructure = (next: boolean) => {
    runFlipTransition(scopeRef.current, '[data-flip-item]', () => setStructured(next), reducedMotion);
  };

  const groups: { key: 'entorno' | 'fuentes' | 'incertidumbre'; title: string }[] = [
    { key: 'entorno', title: 'Entorno aéreo y territorio' },
    { key: 'fuentes', title: 'Fuentes documentales heterogéneas' },
    { key: 'incertidumbre', title: 'Vacíos e incertidumbres' },
  ];

  return (
    <div className="scene-shell" ref={scopeRef}>
      <div className="scene-content scene-content--editorial">
        <div data-motion="lead">
          <h1 className="display-title" style={{ maxWidth: '28ch' }}>{scene.title}</h1>
          <p className="scene-lead">{scene.lead}</p>
        </div>

        <div className="split-asymmetric interactive-zone" data-motion="support">
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18, paddingRight: 12 }}>
            <div>
              <svg viewBox="0 0 540 260" width="100%" style={{ maxWidth: 520 }} role="img" aria-label="Relieve andino conceptual y dispersión informativa">
                {[0, 1, 2, 3, 4].map((i) => (
                  <path
                    key={i}
                    d={`M 24 ${210 - i * 24} Q 160 ${145 - i * 20} 275 ${175 - i * 16} T 516 ${165 - i * 18}`}
                    fill="none"
                    stroke="#18648D"
                    strokeOpacity={0.22 + i * 0.14}
                    strokeWidth="1.6"
                  />
                ))}
                <circle cx="168" cy="122" r="6.5" fill="#18648D" />
                <circle cx="352" cy="100" r="6.5" fill="#9E5A12" />
                <line x1="168" y1="122" x2="352" y2="100" stroke="#18648D" strokeDasharray="4 4" strokeWidth="1.5" />
                <text x="168" y="150" textAnchor="middle" fill="#0E2235" fontFamily="JetBrains Mono, monospace" fontSize="13.5" fontWeight="500">OBSERVACIÓN AÉREA</text>
                <text x="352" y="80" textAnchor="middle" fill="#9E5A12" fontFamily="JetBrains Mono, monospace" fontSize="13.5" fontWeight="500">REGISTROS DISPERSOS</text>
              </svg>
            </div>
            <div className="rule-top">
              <p className="t-sm t-muted" style={{ margin: '0 0 14px' }}>
                Diagnóstico conceptual: no se incorporan estadísticas institucionales ni un inventario previo de capacidades existentes.
              </p>
              <div className="pill-row">
                <button type="button" className="pill-btn" aria-pressed={!structured} onClick={() => toggleStructure(false)}>
                  1. Registros dispersos
                </button>
                <button type="button" className="pill-btn" aria-pressed={structured} onClick={() => toggleStructure(true)}>
                  2. Estructurar por eje investigativo
                </button>
              </div>
            </div>
          </div>

          <div style={{ paddingRight: 4 }}>
            {!structured ? (
              <div className="flow-list">
                {problemRecords.map((rec) => (
                  <div key={rec.id} className="flow-row" data-flip-item>
                    <div>
                      <strong className="t-body" style={{ display: 'block', marginBottom: 4 }}>{rec.label}</strong>
                      <span className="t-sm t-muted">{rec.detail}</span>
                    </div>
                    <span className="t-meta t-accent" style={{ flexShrink: 0 }}>{rec.id}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 16 }}>
                {groups.map((g) => (
                  <section key={g.key} aria-label={g.title} className="rule-top">
                    <h2 className="t-h2 t-accent" style={{ marginBottom: 8 }}>{g.title}</h2>
                    <div className="flow-list">
                      {problemRecords
                        .filter((r) => r.category === g.key)
                        .map((rec) => (
                          <div key={rec.id} className="flow-row" data-flip-item>
                            <div>
                              <strong className="t-body" style={{ display: 'block', marginBottom: 4 }}>{rec.label}</strong>
                              <span className="t-sm t-muted">{rec.detail}</span>
                            </div>
                            <span className="t-meta t-muted">{rec.categoryLabel}</span>
                          </div>
                        ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Scene03Framework({ scene, resetCount }: SceneProps) {
  const [activeObj, setActiveObj] = useState(0);
  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setActiveObj(0);
  }

  const current = researchFramework.specificObjectives[activeObj] ?? researchFramework.specificObjectives[0];

  return (
    <div className="scene-shell">
      <div className="scene-content scene-content--editorial">
        <div data-motion="lead">
          <h1 className="display-title" style={{ maxWidth: '34ch', fontSize: 'clamp(1.75rem, 2.45vw, 2.65rem)' }}>
            {scene.title}
          </h1>
          <p className="scene-subtitle">{researchFramework.generalObjective}</p>
        </div>

        <div className="split-2 interactive-zone" data-motion="support">
          <div className="rule-top">
            <h2 className="t-h2" style={{ marginBottom: 10 }}>
              Justificación de la investigación
            </h2>
            <p className="t-body t-muted" style={{ margin: '0 0 16px' }}>
              {researchFramework.justification}
            </p>
            <div className="rule-top">
              <strong className="t-sm t-accent" style={{ display: 'block', marginBottom: 6 }}>
                Antecedentes citados (no constituyen validación de OSRF)
              </strong>
              <span className="t-sm t-muted">
                {researchFramework.references.join(' · ')}
              </span>
            </div>
          </div>

          <div className="panel-float">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10, gap: 12 }}>
              <strong className="t-h2">{current.title}</strong>
              <span className="t-meta t-accent">
                {current.id} → {current.line}
              </span>
            </div>
            <p className="t-body t-muted" style={{ margin: 0 }}>{current.detail}</p>
          </div>
        </div>

        <div className="objectives-grid interactive-zone" data-motion="support">
          {researchFramework.specificObjectives.map((obj, idx) => (
            <button
              key={obj.id}
              type="button"
              className="objective-step"
              aria-pressed={idx === activeObj}
              onClick={() => setActiveObj(idx)}
            >
              <span className={`t-meta tabular ${idx === activeObj ? 't-accent' : 't-muted'}`}>
                {obj.id} · {obj.line}
              </span>
              <strong className="t-sm">{obj.title}</strong>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
