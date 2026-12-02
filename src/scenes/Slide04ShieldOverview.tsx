import { useMemo, useRef, useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { shieldStageItems } from '../content/portfolioData';
import { useSvgPathReveal } from '../motion/motion';
import { buildShieldStagesWorld, shieldStagesPresets } from '../three/worlds/shieldStagesWorld';
import type { SceneProps } from './types';

export function Slide04ShieldOverview({
  scene,
  reducedMotion,
  reducedGraphics,
  resetCount,
  navigate,
}: SceneProps) {
  const [selectedId, setSelectedId] = useState<'etapa-1' | 'etapa-2' | 'etapa-3'>('etapa-1');
  const svgRef = useRef<SVGSVGElement>(null);
  useSvgPathReveal(svgRef, scene.id, reducedMotion);

  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setSelectedId('etapa-1');
  }

  const activeStage = shieldStageItems.find((s) => s.id === selectedId) ?? shieldStageItems[0];
  const stageState = useMemo(() => ({ stageId: selectedId }), [selectedId]);

  return (
    <div className="scene-shell">
      <div className="scene-content">
        <div data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          {scene.subtitle && <p className="scene-subtitle">{scene.subtitle}</p>}
        </div>

        <div className="map-stage-grid interactive-zone">
          {/* Controlador izquierdo: Mapa arquitectónico de las 3 etapas */}
          <div className="map-column" style={{ justifyContent: 'center', gap: 22 }} data-motion="support">
            <svg
              ref={svgRef}
              viewBox="0 0 640 365"
              width="100%"
              role="group"
              aria-label="Mapa de arquitectura tecnológica de tres etapas de OSRF SHIELD"
            >
              <rect
                x="130"
                y="14"
                width="380"
                height="66"
                rx="8"
                fill="#0D1B2E"
                stroke="#83B8D8"
                strokeWidth="1.5"
              />
              <text
                x="320"
                y="43"
                textAnchor="middle"
                fill="#F4F6F8"
                fontFamily="Sora, sans-serif"
                fontSize="16.5"
                fontWeight="600"
              >
                CENTRO DE COORDINACIÓN
              </text>
              <text
                x="320"
                y="64"
                textAnchor="middle"
                fill="#83B8D8"
                fontFamily="JetBrains Mono, monospace"
                fontSize="12"
              >
                OSRF + IA · SUPERVISIÓN HUMANA
              </text>

              <path
                data-draw-path
                d="M 320 80 L 320 126 M 106 126 L 534 126 M 106 126 L 106 160 M 320 126 L 320 160 M 534 126 L 534 160"
                fill="none"
                stroke="#83B8D8"
                strokeWidth="1.6"
              />

              {shieldStageItems.map((st, idx) => {
                const x = 10 + idx * 214;
                const isActive = selectedId === st.id;
                return (
                  <g
                    key={st.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    aria-label={`${st.code}: ${st.shortLabel1} ${st.shortLabel2}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedId(st.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(st.id);
                      }
                    }}
                  >
                    <rect
                      x={x}
                      y="160"
                      width="192"
                      height="148"
                      rx="8"
                      fill={isActive ? 'rgba(49, 133, 185, 0.28)' : '#0D1B2E'}
                      stroke={isActive ? '#83B8D8' : 'rgba(131, 184, 216, 0.36)'}
                      strokeWidth={isActive ? 2.2 : 1.2}
                    />
                    <text
                      x={x + 96}
                      y="192"
                      textAnchor="middle"
                      fill="#83B8D8"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="13"
                      fontWeight="500"
                    >
                      {st.code}
                    </text>
                    <text
                      x={x + 96}
                      y="224"
                      textAnchor="middle"
                      fill="#F4F6F8"
                      fontFamily="Manrope, sans-serif"
                      fontSize="15"
                      fontWeight="600"
                    >
                      {st.shortLabel1}
                    </text>
                    <text
                      x={x + 96}
                      y="246"
                      textAnchor="middle"
                      fill="#F4F6F8"
                      fontFamily="Manrope, sans-serif"
                      fontSize="15"
                      fontWeight="600"
                    >
                      {st.shortLabel2}
                    </text>
                    <text
                      x={x + 96}
                      y="286"
                      textAnchor="middle"
                      fill={isActive ? '#F4F6F8' : '#A6B4C3'}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="11.5"
                    >
                      {st.stageTag}
                    </text>
                  </g>
                );
              })}

              <text
                x="320"
                y="342"
                textAnchor="middle"
                fill="#A6B4C3"
                fontFamily="JetBrains Mono, monospace"
                fontSize="12"
              >
                ARQUITECTURA MODULAR · DESARROLLO PROGRESIVO
              </text>
            </svg>

            <p className="t-meta t-muted" style={{ margin: 0, textAlign: 'center' }}>
              Seleccione una etapa en el mapa para transformar la escena 3D
            </p>
          </div>

          {/* Visor Three.js de gran formato */}
          <div className="viewer-frame" data-motion="visual">
            <div className="viewer-canvas-wrap">
              <LazyStage3D
                builder={buildShieldStagesWorld}
                presets={shieldStagesPresets}
                activePresetId={selectedId}
                backgroundHex="#0A1526"
                state={stageState}
                reducedMotion={reducedMotion}
                reducedGraphics={reducedGraphics}
                interactive={true}
                cursorParallax={0.08}
                resetSignal={resetCount}
                ariaLabel={`Visualización tridimensional de ${activeStage.title}`}
                fallback2D={<FallbackScene2D title={activeStage.title} subtitle={activeStage.stageTag} />}
              />
            </div>

            <div className="viewer-overlay-bottom">
              <div>
                <h2 className="t-h2">{activeStage.title}</h2>
                <p className="t-sm t-muted" style={{ margin: '4px 0 0', maxWidth: '58ch' }}>
                  {activeStage.caption}
                </p>
              </div>
              <button
                type="button"
                className="btn-accent"
                onClick={() => navigate(activeStage.detailSceneIndex, { initialMode: activeStage.detailMode })}
              >
                {activeStage.detailCta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
