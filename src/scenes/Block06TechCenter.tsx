import { useState } from 'react';
import { techCenterStations } from '../content/fixtures';
import type { SceneProps } from './types';

export function Block06TechCenter({ scene, navigate, resetCount }: SceneProps) {
  const [selectedStation, setSelectedStation] = useState(techCenterStations[0].id);
  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setSelectedStation(techCenterStations[0].id);
  }

  const active = techCenterStations.find((st) => st.id === selectedStation) ?? techCenterStations[0];

  return (
    <div className="scene-shell">
      <div className="scene-content scene-content--editorial">
        <div data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          <p className="scene-subtitle">{scene.subtitle}</p>
          <p className="scene-lead">{scene.lead}</p>
        </div>

        <div className="split-asymmetric interactive-zone" style={{ marginTop: 22 }} data-motion="support">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 580 350" width="100%" role="img" aria-label="Mapa de convergencia del JICHOC Technology Center con sus cuatro estaciones">
              <circle cx="290" cy="175" r="126" fill="none" stroke="rgba(95,179,220,0.3)" strokeDasharray="5 5" />
              <circle cx="290" cy="175" r="58" fill="#091422" stroke="#5FB3DC" strokeWidth="1.8" />
              <text x="290" y="170" textAnchor="middle" fill="#ECF3FA" fontFamily="Sora, sans-serif" fontSize="15" fontWeight="600">OSRF + IA</text>
              <text x="290" y="191" textAnchor="middle" fill="#5FB3DC" fontFamily="JetBrains Mono, monospace" fontSize="12">INTEGRACIÓN</text>

              {[
                { id: 'shield', x: 112, y: 80, label: 'OSRF SHIELD' },
                { id: 'intelligence', x: 468, y: 80, label: 'OSRF INTELLIGENCE' },
                { id: 'simlab', x: 112, y: 270, label: 'Simulation Lab' },
                { id: 'research', x: 468, y: 270, label: 'Research Center' },
              ].map((node) => {
                const isSel = selectedStation === node.id;
                return (
                  <g key={node.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedStation(node.id)}>
                    <line x1="290" y1="175" x2={node.x} y2={node.y} stroke="#5FB3DC" strokeOpacity={isSel ? 0.9 : 0.38} strokeWidth={isSel ? 2.2 : 1.2} />
                    <rect
                      x={node.x - 98}
                      y={node.y - 26}
                      width="196"
                      height="52"
                      rx="26"
                      fill={isSel ? '#5FB3DC' : '#091422'}
                      stroke="#5FB3DC"
                      strokeWidth="1.6"
                    />
                    <text
                      x={node.x}
                      y={node.y + 5}
                      textAnchor="middle"
                      fill={isSel ? '#050C14' : '#ECF3FA'}
                      fontFamily="Sora, sans-serif"
                      fontSize="14.5"
                      fontWeight="600"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
            <div className="flow-list">
              {techCenterStations.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  className="flow-row"
                  aria-pressed={selectedStation === st.id}
                  onClick={() => setSelectedStation(st.id)}
                >
                  <div>
                    <strong className="t-body" style={{ display: 'block', marginBottom: 4 }}>{st.title}</strong>
                    <span className="t-sm t-muted">{st.summary}</span>
                  </div>
                  <span className="t-meta tabular t-accent">0{idx + 1}</span>
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <span className="t-meta t-muted">
                Espacio expositivo virtual · no representa un centro operativo existente
              </span>
              <button
                type="button"
                className="btn-accent"
                onClick={() => navigate(active.targetScene, { instant: true, returnOrigin: true })}
              >
                Abrir {active.title} →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
