import { useMemo, useState } from 'react';
import { FallbackScene2D } from '../components/Fallbacks2D';
import { LazyStage3D } from '../components/LazyStage3D';
import { closingActions } from '../content/shieldData';
import { buildClosingHorizonWorld, closingHorizonPresets } from '../three/worlds/closingHorizonWorld';
import type { SceneProps } from './types';

export function Slide08Closing({ scene, reducedMotion, reducedGraphics, resetCount, navigate, restartAll }: SceneProps) {
  const [actionId, setActionId] = useState<'session' | 'scenario' | 'deployment'>('session');
  const [lastReset, setLastReset] = useState(resetCount);
  if (resetCount !== lastReset) {
    setLastReset(resetCount);
    setActionId('session');
  }

  const activeAction = closingActions.find((a) => a.id === actionId) ?? closingActions[0];
  const stageState = useMemo(() => ({ actionId }), [actionId]);

  return (
    <div className="scene-shell">
      <div className="scene-bg-canvas">
        <LazyStage3D
          builder={buildClosingHorizonWorld}
          presets={closingHorizonPresets}
          activePresetId={actionId}
          state={stageState}
          reducedMotion={reducedMotion}
          reducedGraphics={reducedGraphics}
          interactive={true}
          cursorParallax={0.1}
          resetSignal={resetCount}
          ariaLabel="Composición tridimensional de cierre estratégico con monolito JICHOC, barrido radar perimetral y tres balizas de siguiente paso para OSRF SHIELD"
          fallback2D={<FallbackScene2D title={scene.title} subtitle={activeAction.cta} />}
        />
      </div>

      <div className="scene-content">
        <div className="header-veil" data-motion="lead">
          <h1 className="display-title">{scene.title}</h1>
          {scene.subtitle && <p className="scene-subtitle">{scene.subtitle}</p>}
          {scene.lead && <p className="scene-lead">{scene.lead}</p>}
          <p className="corp-signature">
            JICHOC CONSULTORÍA S.A.S.
            <span className="corp-sig-sep" aria-hidden="true">·</span>
            <span className="tabular">NIT: 902109372</span>
          </p>
        </div>

        <div className="hud-bar interactive-zone" data-motion="support">
          <div className="pill-row" role="group" aria-label="Rutas de conversación para avanzar con OSRF SHIELD">
            {closingActions.map((item) => (
              <button
                key={item.id}
                type="button"
                className="pill-btn"
                aria-pressed={actionId === item.id}
                onClick={() => setActionId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            className="hud-caption"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ flex: 1, minWidth: 260 }}>
              <strong className="t-sm" style={{ color: 'var(--fg)', display: 'block', marginBottom: 2 }}>
                {activeAction.cta}
              </strong>
              <span className="t-sm t-muted">{activeAction.detail}</span>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="pill-btn"
                onClick={() => navigate(3)}
              >
                Ver entorno radar 3D
              </button>
              <button
                type="button"
                className="btn-accent"
                onClick={restartAll}
              >
                Volver al inicio
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
