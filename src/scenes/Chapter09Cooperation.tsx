import { useState } from 'react';
import { cooperationSteps } from '../content/fixtures';
import { DisclaimerBar, SceneHeader, SceneMeta } from '../components/SceneChrome';
import { LazyStage3D } from '../components/LazyStage3D';
import { ReliefFallback2D } from '../components/Fallbacks2D';
import { buildColombiaRelief, reliefPresets } from '../three/worlds/colombiaRelief';
import type { SceneProps } from './types';

export function Scene27Cooperation({ scene }: SceneProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = cooperationSteps[activeIdx];

  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="coop-steps" data-motion="support">
        {cooperationSteps.map((st, idx) => (
          <button
            key={st.step}
            type="button"
            className="coop-node"
            aria-pressed={idx === activeIdx}
            onClick={() => setActiveIdx(idx)}
          >
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent-light)' }}>
              {st.step}
            </span>
            <strong>{st.title}</strong>
          </button>
        ))}
      </div>
      <article className="roadmap-detail-bar" data-motion="support" aria-live="polite">
        <div>
          <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-light)' }}>
            PASO PROPUESTO {current.step} / 07
          </span>
          <h2 style={{ fontSize: '1.25rem', marginTop: '0.2rem' }}>{current.title}</h2>
          <p style={{ marginTop: '0.35rem', color: 'var(--text-steel)', maxWidth: '62ch' }}>{current.detail}</p>
        </div>
      </article>
      <DisclaimerBar text={scene.disclaimer} />
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene28Closing({
  scene,
  active,
  reducedMotion,
  reducedGraphics,
  mode,
  resetCount,
  navigate,
  restartAll,
}: SceneProps) {
  return (
    <div className="scene-shell">
      <div className="hero-canvas-stage">
        <div className="hero-copy" data-motion="lead">
          <h1 id={`scene-title-${scene.id}`} tabIndex={-1} className="hero-title" style={{ maxWidth: '15ch' }}>
            {scene.title}
          </h1>
          <p className="hero-narrative">{scene.subtitle}</p>
          <p className="scene-lead">{scene.lead}</p>
          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={() => navigate(20, { returnOrigin: true })}>
              Ir al Technology Center
            </button>
            <button type="button" onClick={restartAll}>
              Reiniciar presentación
            </button>
          </div>
          <div className="hero-footer-inst">
            <strong>JICHOC DEFENSE TECHNOLOGY</strong> · JICHOC CONSULTORÍA S.A.S.
            <div>Propuesta de investigación, desarrollo e innovación · Sesión permanente para preguntas y respuestas.</div>
          </div>
        </div>

        <div className="hero-visual-box">
          <LazyStage3D
            active={active}
            builder={buildColombiaRelief}
            presets={reliefPresets}
            state={{ progress: 1, unified: true, reducedMotion }}
            reducedMotion={reducedMotion}
            reducedGraphics={reducedGraphics}
            requireUnlockForWheel={mode === 'explore'}
            resetSignal={resetCount}
            ariaLabel="Composición tridimensional final con las dos líneas unificadas en el núcleo OSRF"
            fallback2D={<ReliefFallback2D unified />}
          />
        </div>
      </div>
      <SceneMeta scene={scene} />
    </div>
  );
}
