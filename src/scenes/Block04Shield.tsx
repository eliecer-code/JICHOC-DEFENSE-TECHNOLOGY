import { useMemo, useRef, useState } from 'react';
import { LazyStage3D } from '../components/LazyStage3D';
import { FallbackShield2D } from '../components/Fallbacks2D';
import { shieldMarkers, shieldStages, shieldValidation } from '../content/fixtures';
import { useSvgPathReveal } from '../motion/motion';
import { buildShieldDiorama, shieldDioramaPresets } from '../three/worlds/shieldDiorama';
import type { SceneProps } from './types';

export function Scene05ShieldIntro({ scene, reducedMotion, navigate, resetCount }: SceneProps) {
  const [selectedId, setSelectedId] = useState<'etapa-1' | 'etapa-2' | 'etapa-3'>('etapa-1');
  const svgRef = useRef<SVGSVGElement>(null);
  useSvgPathReveal(svgRef, scene.id, reducedMotion);

  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setSelectedId('etapa-1');
  }

  const activeStage = shieldStages.find((s) => s.id === selectedId) ?? shieldStages[0];

  return (
    <div className="scene-shell">
      <div className="scene-content scene-content--editorial">
        <div data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          <p className="scene-subtitle">{scene.subtitle}</p>
          <p className="scene-lead">{scene.lead}</p>
        </div>

        <div className="split-asymmetric interactive-zone" data-motion="support">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <svg ref={svgRef} viewBox="0 0 640 370" width="100%" role="img" aria-label="Arquitectura conceptual de tres etapas de OSRF SHIELD bajo coordinación humana">
              <rect x="145" y="14" width="350" height="66" rx="6" fill="#091422" stroke="#68BBE3" strokeWidth="1.4" />
              <text x="320" y="42" textAnchor="middle" fill="#F0F6FC" fontFamily="Sora, sans-serif" fontSize="17" fontWeight="600">CENTRO DE COORDINACIÓN</text>
              <text x="320" y="64" textAnchor="middle" fill="#68BBE3" fontFamily="JetBrains Mono, monospace" fontSize="12.5">OSRF + IA · SUPERVISIÓN HUMANA</text>

              <path data-draw-path d="M 320 80 L 320 128 M 106 128 L 534 128 M 106 128 L 106 164 M 320 128 L 320 164 M 534 128 L 534 164" fill="none" stroke="#68BBE3" strokeWidth="1.6" />

              {[
                { id: 'etapa-1' as const, x: 10, label: 'ETAPA 01', sub1: 'Observación y', sub2: 'entorno 3D', scope: 'DEMOSTRADOR INICIAL', col: '#68BBE3' },
                { id: 'etapa-2' as const, x: 224, label: 'ETAPA 02', sub1: 'Protección', sub2: 'por RF', scope: 'LÍNEA FUTURA', col: '#E49E52' },
                { id: 'etapa-3' as const, x: 438, label: 'ETAPA 03', sub1: 'Plataformas', sub2: 'UAV', scope: 'LÍNEA FUTURA', col: '#B8CBE0' },
              ].map((st) => {
                const isActive = selectedId === st.id;
                return (
                  <g key={st.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedId(st.id)}>
                    <rect
                      x={st.x}
                      y="164"
                      width="192"
                      height="148"
                      rx="6"
                      fill={isActive ? 'rgba(104,187,227,0.16)' : '#091422'}
                      stroke={st.col}
                      strokeWidth={isActive ? 2 : 1.1}
                    />
                    <text x={st.x + 96} y="196" textAnchor="middle" fill={st.col} fontFamily="JetBrains Mono, monospace" fontSize="13">{st.label}</text>
                    <text x={st.x + 96} y="226" textAnchor="middle" fill="#F0F6FC" fontFamily="Manrope, sans-serif" fontSize="15.5" fontWeight="600">{st.sub1}</text>
                    <text x={st.x + 96} y="248" textAnchor="middle" fill="#F0F6FC" fontFamily="Manrope, sans-serif" fontSize="15.5" fontWeight="600">{st.sub2}</text>
                    <text x={st.x + 96} y="290" textAnchor="middle" fill={st.col} fontFamily="JetBrains Mono, monospace" fontSize="12">{st.scope}</text>
                  </g>
                );
              })}

              <text x="320" y="348" textAnchor="middle" fill="#B8CBE0" fontFamily="JetBrains Mono, monospace" fontSize="13">
                INVESTIGACIÓN · SIMULACIÓN · VALIDACIÓN CIENTÍFICA
              </text>
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
            <div className="pill-row">
              {shieldStages.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  className="pill-btn"
                  aria-pressed={selectedId === st.id}
                  onClick={() => setSelectedId(st.id)}
                >
                  {st.number} · {st.title.split(' ')[0]}
                </button>
              ))}
            </div>

            <div className="panel-float">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10, gap: 12, flexWrap: 'wrap' }}>
                <h2 className="t-h2">{activeStage.title}</h2>
                <span className={`t-meta ${activeStage.id === 'etapa-1' ? 't-accent' : 't-amber'}`}>
                  {activeStage.scopeBadge}
                </span>
              </div>
              <p className="t-body" style={{ margin: '0 0 10px' }}>{activeStage.summary}</p>
              <p className="t-sm t-muted" style={{ margin: 0 }}>{activeStage.details}</p>
              <div style={{ marginTop: 18 }}>
                <button
                  type="button"
                  className="btn-accent"
                  onClick={() => navigate(activeStage.id === 'etapa-1' ? 5 : 6)}
                >
                  {activeStage.id === 'etapa-1' ? 'Explorar Etapa 1 en 3D →' : 'Ver alcance normativo Etapas 2 y 3 →'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Scene06ShieldDiorama({ scene, reducedMotion, reducedGraphics, resetCount }: SceneProps) {
  const [activeMarkerId, setActiveMarkerId] = useState<'EV-01' | 'EV-02' | 'EV-03'>('EV-01');
  const [noteInput, setNoteInput] = useState('');
  const [notesLog, setNotesLog] = useState<string[]>([
    'EV-01 verificado en guion sintético como referencia conceptual.',
  ]);
  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setActiveMarkerId('EV-01');
    setNoteInput('');
    setNotesLog(['EV-01 verificado en guion sintético como referencia conceptual.']);
  }

  const activeMarker = shieldMarkers.find((m) => m.id === activeMarkerId) ?? shieldMarkers[0];
  const stageState = useMemo(() => ({ activeMarker: activeMarkerId }), [activeMarkerId]);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = noteInput.trim();
    if (!cleaned) return;
    setNotesLog((prev) => [`[${activeMarkerId}] ${cleaned}`, ...prev].slice(0, 3));
    setNoteInput('');
  };

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildShieldDiorama}
          presets={shieldDioramaPresets}
          activePresetId={activeMarker.cameraPreset}
          backgroundHex="#050C14"
          state={stageState}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          resetSignal={resetCount}
          onSelectObject={(id) => {
            if (id === 'EV-01' || id === 'EV-02' || id === 'EV-03') setActiveMarkerId(id);
          }}
          ariaLabel="Diorama topográfico ficticio de Etapa 1 OSRF SHIELD con tres marcadores sintéticos seleccionables"
          fallback2D={
            <FallbackShield2D
              activeMarker={activeMarkerId}
              onSelectMarker={(id) => {
                if (id === 'EV-01' || id === 'EV-02' || id === 'EV-03') setActiveMarkerId(id);
              }}
            />
          }
        />
      </div>

      <div className="scene-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 540, background: 'rgba(5,12,20,0.84)', padding: '18px 22px', borderRadius: 8 }} data-motion="lead">
            <h1 className="display-title" style={{ fontSize: 'clamp(1.65rem, 2.3vw, 2.45rem)' }}>{scene.title}</h1>
            <p className="scene-lead" style={{ fontSize: 'var(--text-body)' }}>{scene.lead}</p>
          </div>

          <div className="panel-float interactive-zone" style={{ maxWidth: 420 }} data-motion="support">
            <div className="pill-row" style={{ marginBottom: 12 }}>
              {shieldMarkers.map((mk) => (
                <button
                  key={mk.id}
                  type="button"
                  className="pill-btn"
                  aria-pressed={activeMarkerId === mk.id}
                  onClick={() => setActiveMarkerId(mk.id)}
                >
                  {mk.id}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
              <strong className="t-body">{activeMarker.title}</strong>
              <span className={`t-meta ${activeMarker.id === 'EV-02' ? 't-amber' : 't-accent'}`}>
                {activeMarker.category}
              </span>
            </div>
            <p className="t-sm t-muted" style={{ margin: '8px 0' }}>
              {activeMarker.summary}
            </p>
            <p className="t-meta t-muted" style={{ margin: 0 }}>
              {activeMarker.provenance}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap' }} data-motion="support">
          <form
            onSubmit={handleAddNote}
            className="panel-float interactive-zone"
            style={{ width: 'min(560px, 100%)', display: 'grid', gap: 10 }}
          >
            <label htmlFor="shield-human-note" className="t-meta t-accent">
              BITÁCORA DE REVISIÓN HUMANA (ILUSTRATIVA · SIN SENSORES REALES)
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                id="shield-human-note"
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Registrar observación del revisor sobre la referencia..."
                className="t-sm"
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid var(--rule)',
                  borderRadius: 6,
                  padding: '9px 12px',
                }}
              />
              <button type="submit" className="btn-accent">
                Anotar
              </button>
            </div>
            <div className="t-sm t-muted">
              {notesLog[0]}
            </div>
          </form>

          <span className="tag-chip">
            <span className="dot dot--amber" />
            Demostración conceptual · entorno ficticio · arrastrar maqueta para inspeccionar
          </span>
        </div>
      </div>
    </div>
  );
}

export function Scene07ShieldHorizons({ scene, resetCount }: SceneProps) {
  const [stageTab, setStageTab] = useState<'rf' | 'uav'>('rf');
  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setStageTab('rf');
  }

  return (
    <div className="scene-shell">
      <div className="scene-content scene-content--editorial">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }} data-motion="lead">
          <div style={{ maxWidth: 780 }}>
            <h1 className="display-title">{scene.title}</h1>
            <p className="scene-lead">{scene.lead}</p>
          </div>
          <div className="pill-row interactive-zone">
            <button type="button" className="pill-btn" aria-pressed={stageTab === 'rf'} onClick={() => setStageTab('rf')}>
              Etapa 2 · Radiofrecuencia (RF)
            </button>
            <button type="button" className="pill-btn" aria-pressed={stageTab === 'uav'} onClick={() => setStageTab('uav')}>
              Etapa 3 · Plataformas UAV
            </button>
          </div>
        </div>

        <div className="split-2 interactive-zone" style={{ alignItems: 'center' }} data-motion="support">
          <div>
            {stageTab === 'rf' ? (
              <svg viewBox="0 0 600 300" width="100%" role="img" aria-label="Esquema editorial del espectro electromagnético y protección de comunicaciones legítimas">
                <rect x="20" y="42" width="560" height="74" rx="6" fill="#FFFFFF" stroke="rgba(14,34,53,0.18)" />
                {['VLF', 'LF', 'MF', 'HF', 'VHF', 'UHF', 'SHF', 'EHF'].map((band, i) => (
                  <g key={band}>
                    <rect x={32 + i * 67} y="56" width="60" height="46" rx="4" fill={i >= 4 && i <= 6 ? 'rgba(24,100,141,0.16)' : 'rgba(14,34,53,0.05)'} stroke="#18648D" strokeOpacity={i >= 4 && i <= 6 ? 0.7 : 0.2} />
                    <text x={62 + i * 67} y="84" textAnchor="middle" fill="#0E2235" fontFamily="JetBrains Mono, monospace" fontSize="13.5" fontWeight="500">{band}</text>
                  </g>
                ))}
                <path d="M 40 185 Q 160 135, 280 185 T 520 185 T 560 185" fill="none" stroke="#18648D" strokeWidth="2" />
                <rect x="42" y="216" width="516" height="48" rx="6" fill="rgba(158,90,18,0.08)" stroke="#9E5A12" strokeDasharray="4 3" />
                <text x="300" y="245" textAnchor="middle" fill="#9E5A12" fontFamily="JetBrains Mono, monospace" fontSize="13.5" fontWeight="500">
                  COMPUERTA NORMATIVA · PROTECCIÓN DE ENLACES LEGÍTIMOS
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 600 300" width="100%" role="img" aria-label="Arquitectura futura de plataformas UAV bajo supervisión humana">
                <rect x="160" y="24" width="280" height="64" rx="6" fill="#0E2235" />
                <text x="300" y="52" textAnchor="middle" fill="#FFFFFF" fontFamily="Sora, sans-serif" fontSize="16" fontWeight="600">SUPERVISIÓN HUMANA</text>
                <text x="300" y="74" textAnchor="middle" fill="#92D4F2" fontFamily="JetBrains Mono, monospace" fontSize="12.5">AUTORIZACIÓN PREVIA</text>
                <line x1="300" y1="88" x2="300" y2="144" stroke="#18648D" strokeWidth="1.8" strokeDasharray="5 4" />
                <rect x="70" y="144" width="460" height="68" rx="6" fill="#FFFFFF" stroke="#18648D" />
                <text x="300" y="174" textAnchor="middle" fill="#0E2235" fontFamily="Sora, sans-serif" fontSize="15.5" fontWeight="600">ESTUDIO CONCEPTUAL Y NORMATIVO</text>
                <text x="300" y="198" textAnchor="middle" fill="#2C4359" fontFamily="JetBrains Mono, monospace" fontSize="12.5">SIN INTERCEPTACIÓN NI COORDINACIÓN AUTÓNOMA</text>
                <text x="300" y="258" textAnchor="middle" fill="#9E5A12" fontFamily="JetBrains Mono, monospace" fontSize="13.5" fontWeight="500">
                  SUJETO A EVALUACIÓN CIENTÍFICA, JURÍDICA Y AERONÁUTICA
                </text>
              </svg>
            )}
          </div>

          <div className="panel-float" style={{ display: 'grid', gap: 14 }}>
            {stageTab === 'rf' ? (
              <>
                <h2 className="t-h2">
                  Etapa 2 · Investigación en protección por radiofrecuencia
                </h2>
                <p className="t-body t-muted" style={{ margin: 0 }}>
                  El propósito general planteado es estudiar alternativas de protección frente a UAV con enlaces inalámbricos. El alcance del anteproyecto se limita a revisar viabilidad, seguridad electromagnética y restricciones legales, sin diseños ni pruebas de interferencia dirigida.
                </p>
                <div className="rule-top">
                  <strong className="t-sm t-amber" style={{ display: 'block', marginBottom: 4 }}>
                    Precisión científica indispensable
                  </strong>
                  <span className="t-sm t-muted">
                    La ausencia de respuesta de un UAV a una intervención RF no permite inferir por sí sola que esté controlado por fibra óptica o sea autónomo; clasificarlo exige evidencias adicionales.
                  </span>
                </div>
              </>
            ) : (
              <>
                <h2 className="t-h2">
                  Etapa 3 · Investigación en plataformas UAV
                </h2>
                <p className="t-body t-muted" style={{ margin: 0 }}>
                  La visión empresarial contempla plataformas aéreas propias bajo supervisión humana y apoyo de IA como capacidad futura. En esta fase su evaluación es estrictamente conceptual y normativa.
                </p>
                <div className="rule-top">
                  <strong className="t-sm t-amber" style={{ display: 'block', marginBottom: 4 }}>
                    Separación estricta de alcance
                  </strong>
                  <span className="t-sm t-muted">
                    No se desarrollan algoritmos de interceptación, neutralización ni actuación autónoma contra otros vehículos dentro del prototipo conceptual.
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Scene08ShieldValidation({ scene }: SceneProps) {
  return (
    <div className="scene-shell">
      <div className="scene-content scene-content--editorial">
        <div data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          <p className="scene-lead">{scene.lead}</p>
        </div>

        <div className="split-2 interactive-zone" data-motion="support">
          <div className="rule-top">
            <h2 className="t-h2 t-accent" style={{ marginBottom: 12 }}>
              Criterios de validación propuestos (§15)
            </h2>
            <div className="flow-list">
              {shieldValidation.criteria.map((c, i) => (
                <div key={c} className="flow-row">
                  <span className="t-body">{c}</span>
                  <span className="t-meta tabular t-accent">0{i + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rule-top">
            <h2 className="t-h2" style={{ marginBottom: 12 }}>
              Garantías de supervisión humana (§14)
            </h2>
            <div className="flow-list">
              {shieldValidation.oversight.map((o, i) => (
                <div key={o} className="flow-row">
                  <span className="t-body">{o}</span>
                  <span className="t-meta tabular t-muted">G{i + 1}</span>
                </div>
              ))}
            </div>
            <p className="t-sm t-amber" style={{ margin: '18px 0 0' }}>
              Limitación expresa: las pruebas iniciales no demostrarán eficacia de neutralización ni prestaciones reales de radar en campo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
