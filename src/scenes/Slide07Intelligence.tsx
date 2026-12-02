import { useMemo, useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { intelligenceCapabilityItems, type IntelligenceCapabilityItem } from '../content/portfolioData';
import { buildIntelligenceCycleWorld, intelligenceCyclePresets } from '../three/worlds/intelligenceCycleWorld';
import type { SceneProps } from './types';

export function Slide07Intelligence({
  scene,
  reducedMotion,
  reducedGraphics,
  resetCount,
  navigate,
}: SceneProps) {
  const [activeId, setActiveId] = useState<IntelligenceCapabilityItem['id']>('cap-1');

  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setActiveId('cap-1');
  }

  const activeCap =
    intelligenceCapabilityItems.find((c) => c.id === activeId) ?? intelligenceCapabilityItems[0];
  const stageState = useMemo(() => ({ capId: activeId }), [activeId]);

  return (
    <div className="scene-shell">
      <div className="scene-content">
        <div data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          {scene.subtitle && <p className="scene-subtitle">{scene.subtitle}</p>}
        </div>

        <div className="map-stage-grid map-stage-grid--reverse interactive-zone">
          {/* Visor Three.js izquierdo (reemplaza la sección en verde del feedback) */}
          <div className="viewer-frame" data-motion="visual">
            <div className="viewer-canvas-wrap">
              <LazyStage3D
                builder={buildIntelligenceCycleWorld}
                presets={intelligenceCyclePresets}
                activePresetId={activeId}
                backgroundHex="#0A1526"
                state={stageState}
                reducedMotion={reducedMotion}
                reducedGraphics={reducedGraphics}
                interactive={true}
                cursorParallax={0.08}
                resetSignal={resetCount}
                ariaLabel={`Visualización tridimensional de la capacidad ${activeCap.title}`}
                fallback2D={<FallbackScene2D title={activeCap.title} subtitle={`Capacidad ${activeCap.index} / 06`} />}
              />
            </div>

            <div className="viewer-overlay-bottom">
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                  <span className="t-meta tabular t-accent">{activeCap.index} / 06</span>
                  <h2 className="t-h2">{activeCap.title}</h2>
                </div>
                <p className="t-sm t-muted" style={{ margin: '4px 0 0', maxWidth: '56ch' }}>
                  {activeCap.description}
                </p>
              </div>
              {activeId === 'cap-5' && (
                <button type="button" className="btn-accent" onClick={() => navigate(7)}>
                  Ver simulación 4D →
                </button>
              )}
            </div>
          </div>

          {/* Ciclo controlador derecho de seis capacidades */}
          <div className="map-column" style={{ justifyContent: 'center', gap: 22 }} data-motion="support">
            <div>
              <h2 className="t-h2" style={{ marginBottom: 12 }}>
                Ciclo de capacidades proyectadas
              </h2>

              <div className="pill-row" role="group" aria-label="Selector de capacidades de OSRF INTELLIGENCE">
                {intelligenceCapabilityItems.map((cap) => (
                  <button
                    key={cap.id}
                    type="button"
                    className="pill-btn"
                    aria-pressed={cap.id === activeId}
                    onClick={() => setActiveId(cap.id)}
                  >
                    <span className="mono tabular">{cap.index}</span> · {cap.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Diagrama circular/secuencial interactivo conservado y estilizado en la paleta V3 */}
            <svg
              viewBox="0 0 380 230"
              width="100%"
              role="group"
              aria-label="Diagrama cíclico de las seis capacidades"
            >
              <ellipse
                cx="190"
                cy="115"
                rx="132"
                ry="76"
                fill="none"
                stroke="rgba(131, 184, 216, 0.34)"
                strokeWidth="1.6"
                strokeDasharray="5 4"
              />
              {intelligenceCapabilityItems.map((cap, idx) => {
                const angle = -Math.PI / 2 + (idx / 6) * Math.PI * 2;
                const cx = 190 + Math.cos(angle) * 132;
                const cy = 115 + Math.sin(angle) * 76;
                const isSel = cap.id === activeId;
                return (
                  <g
                    key={cap.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSel}
                    aria-label={`Capacidad ${cap.index}: ${cap.title}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveId(cap.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveId(cap.id);
                      }
                    }}
                  >
                    <circle cx={cx} cy={cy} r="22" fill="transparent" />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSel ? 21 : 17}
                      fill={isSel ? '#83B8D8' : '#0D1B2E'}
                      stroke={isSel ? '#F4F6F8' : '#3185B9'}
                      strokeWidth={isSel ? 2 : 1.5}
                    />
                    <text
                      x={cx}
                      y={cy + 4.5}
                      textAnchor="middle"
                      fill={isSel ? '#080F1C' : '#F4F6F8'}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="12.5"
                      fontWeight="600"
                    >
                      {cap.index}
                    </text>
                    <text
                      x={cx}
                      y={cy + (Math.sin(angle) >= 0 ? 34 : -26)}
                      textAnchor="middle"
                      fill={isSel ? '#83B8D8' : '#A6B4C3'}
                      fontFamily="Manrope, sans-serif"
                      fontSize="11.5"
                      fontWeight={isSel ? '600' : '500'}
                    >
                      {cap.shortTitle}
                    </text>
                  </g>
                );
              })}
              <text
                x="190"
                y="119"
                textAnchor="middle"
                fill="#83B8D8"
                fontFamily="JetBrains Mono, monospace"
                fontSize="11.5"
              >
                OSRF + IA
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
