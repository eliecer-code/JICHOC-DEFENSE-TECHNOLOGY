import { useMemo, useState } from 'react';
import { LazyStage3D } from '../components/LazyStage3D';
import { FallbackOsrf2D } from '../components/Fallbacks2D';
import { osrfNodes } from '../content/fixtures';
import { buildOsrfManifold, osrfManifoldPresets } from '../three/worlds/osrfManifold';
import type { SceneProps } from './types';

export function Block03OsrfCore({ scene, reducedMotion, reducedGraphics, resetCount }: SceneProps) {
  const [activeId, setActiveId] = useState<string>('osrf');
  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setActiveId('osrf');
  }

  const selected = osrfNodes.find((n) => n.id === activeId) ?? osrfNodes[0];
  const stageState = useMemo(() => ({ activeNode: activeId }), [activeId]);

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildOsrfManifold}
          presets={osrfManifoldPresets}
          activePresetId="overview"
          backgroundHex="#050C14"
          state={stageState}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          onSelectObject={(id) => setActiveId(id)}
          ariaLabel="Composición tridimensional metafórica del núcleo matemático OSRF conectado a OSRF SHIELD y OSRF INTELLIGENCE"
          fallback2D={<FallbackOsrf2D activeNode={activeId} />}
        />
      </div>

      <div className="scene-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 620 }} data-motion="lead">
            <h1 className="display-title">{scene.title}</h1>
            <p className="scene-lead">{scene.lead}</p>
          </div>

          <div className="panel-float interactive-zone" style={{ maxWidth: 420, borderColor: 'rgba(228, 158, 82, 0.45)' }} data-motion="support">
            <strong className="t-meta t-amber" style={{ display: 'block', marginBottom: 6 }}>
              ESPECIFICACIÓN TÉCNICA PENDIENTE
            </strong>
            <p className="t-sm t-muted" style={{ margin: 0 }}>
              La formulación exacta, los supuestos, el código y las pruebas de reproducibilidad de OSRF permanecen pendientes de entrega. La geometría es exclusivamente una metáfora visual.
            </p>
          </div>
        </div>

        <div className="interactive-zone" style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 24, alignItems: 'end' }} data-motion="support">
          <div className="pill-row" role="group" aria-label="Elementos de la arquitectura OSRF + IA">
            {osrfNodes.map((node) => (
              <button
                key={node.id}
                type="button"
                className="pill-btn"
                aria-pressed={activeId === node.id}
                onClick={() => setActiveId(node.id)}
              >
                {node.label}
              </button>
            ))}
          </div>

          <div className="panel-float">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, marginBottom: 6 }}>
              <strong className="t-h2">{selected.label}</strong>
              <span className={`t-meta ${selected.id === 'pending' ? 't-amber' : 't-accent'}`}>
                {selected.status}
              </span>
            </div>
            <p className="t-sm t-accent" style={{ margin: '0 0 6px' }}>{selected.role}</p>
            <p className="t-body t-muted" style={{ margin: 0 }}>{selected.detail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
