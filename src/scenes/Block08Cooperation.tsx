import { LazyStage3D } from '../components/LazyStage3D';
import { FallbackAndino2D } from '../components/Fallbacks2D';
import { cooperationSteps } from '../content/fixtures';
import { andinoHorizonPresets, buildAndinoHorizon } from '../three/worlds/andinoHorizon';
import type { SceneProps } from './types';

export function Block08Cooperation({ scene, reducedMotion, reducedGraphics, navigate, restartAll }: SceneProps) {
  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas" style={{ opacity: 0.52 }}>
        <LazyStage3D
          builder={buildAndinoHorizon}
          presets={andinoHorizonPresets}
          activePresetId="closing"
          backgroundHex="#050C14"
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={false}
          ariaLabel="Composición tridimensional conceptual de cierre JICHOC"
          fallback2D={<FallbackAndino2D />}
        />
      </div>

      <div className="scene-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap' }} data-motion="lead">
          <div style={{ maxWidth: 740 }}>
            <h1 className="display-title">{scene.title}</h1>
            <p className="scene-subtitle">{scene.subtitle}</p>
            <p className="scene-lead">{scene.lead}</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }} className="interactive-zone">
            <button type="button" onClick={() => navigate(11, { instant: true })}>
              Ir al Technology Center
            </button>
            <button type="button" className="btn-accent" onClick={restartAll}>
              Reiniciar presentación
            </button>
          </div>
        </div>

        <div className="split-asymmetric interactive-zone" style={{ marginTop: 22 }} data-motion="support">
          <div className="flow-list" style={{ background: 'rgba(5,12,20,0.82)', padding: '0 16px', borderRadius: 8 }}>
            {cooperationSteps.map((st) => (
              <div key={st.step} className="flow-row">
                <div>
                  <strong className="t-body" style={{ display: 'block', marginBottom: 2 }}>{st.title}</strong>
                  <span className="t-sm t-muted">{st.detail}</span>
                </div>
                <span className="t-meta tabular t-accent">{st.step}</span>
              </div>
            ))}
          </div>

          <div className="panel-float" style={{ alignSelf: 'end', display: 'grid', gap: 12 }}>
            <strong className="t-h2">
              Próximo paso propuesto: Mesa técnica exploratoria
            </strong>
            <p className="t-body t-muted" style={{ margin: 0 }}>
              Cada fase requerirá aprobación expresa; no se presume compromiso financiero, patrocinio ni adopción previa por parte del Ejército Nacional de Colombia. Prioridad: demostrar valor medible antes de ampliar el alcance.
            </p>
            <div className="rule-top t-meta t-accent">
              JICHOC DEFENSE TECHNOLOGY · JICHOC CONSULTORÍA S.A.S. · Jimmy Charles Oviedo Cueto
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
