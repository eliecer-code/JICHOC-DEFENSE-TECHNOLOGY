import { useMemo, useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { techCenterNodes, type TechCenterNode } from '../content/portfolioData';
import { buildTechCenterWorld, techCenterPresets } from '../three/worlds/techCenterWorld';
import type { SceneProps } from './types';

export function Slide09TechCenter({
  scene,
  reducedMotion,
  reducedGraphics,
  resetCount,
  navigate,
}: SceneProps) {
  const [selectedId, setSelectedId] = useState<TechCenterNode['id']>('ecosystem');

  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setSelectedId('ecosystem');
  }

  const activeNode = techCenterNodes.find((n) => n.id === selectedId) ?? techCenterNodes[0];
  const stageState = useMemo(() => ({ nodeId: selectedId }), [selectedId]);

  const mapQuadrants: { id: TechCenterNode['id']; x: number; y: number; label: string }[] = [
    { id: 'shield', x: 112, y: 80, label: 'OSRF SHIELD' },
    { id: 'intelligence', x: 468, y: 80, label: 'OSRF INTELLIGENCE' },
    { id: 'simlab', x: 112, y: 270, label: 'Simulation Lab' },
    { id: 'research', x: 468, y: 270, label: 'Research Center' },
  ];

  return (
    <div className="scene-shell">
      <div className="scene-content">
        <div data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          {scene.subtitle && <p className="scene-subtitle">{scene.subtitle}</p>}
        </div>

        <div className="map-stage-grid interactive-zone">
          {/* Mapa radial izquierdo con OSRF + IA como núcleo común */}
          <div className="map-column" style={{ justifyContent: 'center', gap: 20 }} data-motion="support">
            <svg
              viewBox="0 0 580 350"
              width="100%"
              role="group"
              aria-label="Mapa interactivo del ecosistema JICHOC TECHNOLOGY CENTER"
            >
              <circle
                cx="290"
                cy="175"
                r="128"
                fill="none"
                stroke="rgba(131, 184, 216, 0.3)"
                strokeDasharray="5 5"
              />

              {mapQuadrants.map((node) => {
                const isSel = selectedId === node.id || selectedId === 'ecosystem';
                const isExact = selectedId === node.id;
                return (
                  <line
                    key={`line-${node.id}`}
                    x1="290"
                    y1="175"
                    x2={node.x}
                    y2={node.y}
                    stroke="#83B8D8"
                    strokeOpacity={isSel ? 0.86 : 0.28}
                    strokeWidth={isExact ? 2.4 : 1.3}
                    pointerEvents="none"
                  />
                );
              })}

              {mapQuadrants.map((node) => {
                const isExact = selectedId === node.id;
                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isExact}
                    aria-label={node.label}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                  >
                    <rect
                      x={node.x - 100}
                      y={node.y - 26}
                      width="200"
                      height="52"
                      rx="26"
                      fill={isExact ? '#83B8D8' : '#0D1B2E'}
                      stroke={isExact ? '#F4F6F8' : '#3185B9'}
                      strokeWidth="1.6"
                    />
                    <text
                      x={node.x}
                      y={node.y + 5}
                      textAnchor="middle"
                      fill={isExact ? '#080F1C' : '#F4F6F8'}
                      fontFamily="Sora, sans-serif"
                      fontSize="14.5"
                      fontWeight="600"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}

              {/* Nodo central seleccionable: integra los 4 componentes alrededor de OSRF + IA */}
              <g
                role="button"
                tabIndex={0}
                aria-pressed={selectedId === 'ecosystem'}
                aria-label="OSRF + IA Ecosistema integrado"
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedId('ecosystem')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId('ecosystem');
                  }
                }}
              >
                <circle
                  cx="290"
                  cy="175"
                  r="60"
                  fill={selectedId === 'ecosystem' ? 'rgba(49, 133, 185, 0.42)' : '#0D1B2E'}
                  stroke="#83B8D8"
                  strokeWidth={selectedId === 'ecosystem' ? 2.4 : 1.8}
                />
                <text
                  x="290"
                  y="170"
                  textAnchor="middle"
                  fill="#F4F6F8"
                  fontFamily="Sora, sans-serif"
                  fontSize="15"
                  fontWeight="600"
                >
                  OSRF + IA
                </text>
                <text
                  x="290"
                  y="191"
                  textAnchor="middle"
                  fill="#83B8D8"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11.5"
                >
                  NÚCLEO COMÚN
                </text>
              </g>
            </svg>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button
                type="button"
                className={selectedId === 'ecosystem' ? 'btn-accent' : 'pill-btn'}
                aria-pressed={selectedId === 'ecosystem'}
                onClick={() => setSelectedId('ecosystem')}
              >
                Integrar ecosistema en OSRF + IA
              </button>
            </div>
          </div>

          {/* Visor Three.js derecho de gran formato */}
          <div className="viewer-frame" data-motion="visual">
            <div className="viewer-canvas-wrap">
              <LazyStage3D
                builder={buildTechCenterWorld}
                presets={techCenterPresets}
                activePresetId={selectedId}
                backgroundHex="#0A1526"
                state={stageState}
                reducedMotion={reducedMotion}
                reducedGraphics={reducedGraphics}
                interactive={true}
                enableZoom={true}
                minRadius={5.8}
                maxRadius={18}
                cursorParallax={0.08}
                resetSignal={resetCount}
                ariaLabel={`Representación tridimensional de ${activeNode.label}`}
                fallback2D={<FallbackScene2D title={activeNode.label} subtitle="JICHOC TECHNOLOGY CENTER" />}
              />
            </div>

            <div className="viewer-overlay-bottom">
              <div>
                <h2 className="t-h2">{activeNode.label}</h2>
                <p className="t-sm t-muted" style={{ margin: '4px 0 0', maxWidth: '58ch' }}>
                  {activeNode.subtitle}
                </p>
              </div>
              {activeNode.targetSceneIndex !== undefined && (
                <button
                  type="button"
                  className="btn-accent"
                  onClick={() => navigate(activeNode.targetSceneIndex!, { instant: true, returnOrigin: true })}
                >
                  Ir a sección →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
