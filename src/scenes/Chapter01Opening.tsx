import { useEffect, useRef, useState } from 'react';
import { gsap } from '../motion/motion';
import { DisclaimerBar, SceneHeader, SceneMeta } from '../components/SceneChrome';
import { LazyStage3D } from '../components/LazyStage3D';
import { ReliefFallback2D } from '../components/Fallbacks2D';
import { buildColombiaRelief, reliefPresets } from '../three/worlds/colombiaRelief';
import type { SceneProps } from './types';

export function Scene01Opening({
  scene,
  active,
  reducedMotion,
  reducedGraphics,
  mode,
  resetCount,
  navigate,
}: SceneProps) {
  const [playing, setPlaying] = useState(!reducedMotion);
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPlaying(!reducedMotion);
    setProgress(reducedMotion ? 1 : 0);
  }, [resetCount, reducedMotion]);

  useEffect(() => {
    if (!active || reducedMotion) {
      setProgress(1);
      return;
    }
    const proxy = { p: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onUpdate: () => setProgress(proxy.p),
        onComplete: () => setPlaying(false),
      });
      tl.to(proxy, { p: 1, duration: 2.4, ease: 'power2.out' }, 0);
      if (copyRef.current) {
        const titleEl = copyRef.current.querySelector('.hero-title');
        const subEl = copyRef.current.querySelector('.hero-narrative');
        if (titleEl) {
          tl.fromTo(
            titleEl,
            { opacity: 0.78, y: 8 },
            { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform' },
            0,
          );
        }
        if (subEl) {
          tl.fromTo(
            subEl,
            { opacity: 0.75, y: 6 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', clearProps: 'transform' },
            0.12,
          );
        }
      }
      tlRef.current = tl;
    }, copyRef);

    return () => {
      tlRef.current = null;
      ctx.revert();
    };
  }, [active, reducedMotion, resetCount]);

  const togglePlayback = () => {
    const tl = tlRef.current;
    if (!tl) return;
    if (tl.isActive()) {
      tl.pause();
      setPlaying(false);
    } else if (tl.progress() < 1) {
      tl.resume();
      setPlaying(true);
    } else {
      tl.restart();
      setPlaying(true);
    }
  };

  const skipIntro = () => {
    tlRef.current?.progress(1).pause();
    setProgress(1);
    setPlaying(false);
  };

  return (
    <div className="scene-shell">
      <div className="hero-canvas-stage" ref={copyRef}>
        <div className="hero-copy">
          <h1 id={`scene-title-${scene.id}`} tabIndex={-1} className="hero-title">
            {scene.title}
          </h1>
          <p className="hero-narrative">{scene.subtitle}</p>
          <p className="scene-lead">{scene.lead}</p>
          <div className="opening-products" aria-label="Acceso directo a productos" role="group">
            <button type="button" onClick={() => navigate(7)}>OSRF SHIELD</button>
            <button type="button" onClick={() => navigate(12)}>OSRF INTELLIGENCE</button>
          </div>
          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={() => navigate(1)}>
              Iniciar recorrido
            </button>
            {!reducedMotion && (
              <>
                <button type="button" onClick={togglePlayback}>
                  {playing ? 'Pausar apertura' : progress >= 1 ? 'Repetir apertura' : 'Reanudar apertura'}
                </button>
                {progress < 1 && (
                  <button type="button" onClick={skipIntro}>
                    Omitir apertura
                  </button>
                )}
              </>
            )}
          </div>
          <div className="hero-footer-inst">
            <strong>JICHOC CONSULTORÍA S.A.S.</strong>
            <div>Propuesta dirigida al Departamento de Comunicaciones CEDE6 — Ejército Nacional de Colombia.</div>
          </div>
        </div>

        <div className="hero-visual-box">
          <LazyStage3D
            active={active}
            builder={buildColombiaRelief}
            presets={reliefPresets}
            state={{ progress, unified: false, reducedMotion }}
            reducedMotion={reducedMotion}
            reducedGraphics={reducedGraphics}
            interactive={true}
            requireUnlockForWheel={mode === 'explore'}
            resetSignal={resetCount}
            ariaLabel="Composición tridimensional abstracta inspirada en el relieve colombiano y anillos geométricos"
            fallback2D={<ReliefFallback2D />}
          />
          <div className="opening-progress-bar" aria-hidden="true">
            <span style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
        </div>
      </div>
      <SceneMeta scene={scene} />
    </div>
  );
}

export function Scene02Identity({ scene }: SceneProps) {
  return (
    <div className="scene-shell">
      <SceneHeader scene={scene} headingId={`scene-title-${scene.id}`} />
      <div className="split-stage split-stage--wide-left" data-motion="support">
        <div>
          <p style={{ fontSize: 'clamp(1.05rem, 1.35vw, 1.4rem)', lineHeight: 1.55, maxWidth: '58ch' }}>
            La iniciativa busca establecer una ruta de investigación aplicada, evaluación científica y cooperación institucional.
          </p>
          <ul className="identity-facts">
            <li>
              <strong>Razón social</strong>
              <span>JICHOC CONSULTORÍA S.A.S.</span>
            </li>
            <li>
              <strong>Representación empresarial</strong>
              <span>Jimmy Charles Oviedo Cueto</span>
            </li>
            <li>
              <strong>Destinatario propuesto</strong>
              <span>Departamento de Comunicaciones CEDE6 — Ejército Nacional de Colombia</span>
            </li>
            <li>
              <strong>Soportes corporativos</strong>
              <span>Experiencia, infraestructura y certificaciones por documentar formalmente antes de contratación</span>
            </li>
          </ul>
        </div>

        <figure className="editorial-figure" data-motion="visual">
          <img
            src="./media/architecture.webp"
            alt="Estudio arquitectónico de referencia ficticia"
            onError={(e) => {
              e.currentTarget.hidden = true;
            }}
          />
          <figcaption>
            Imagen conceptual local de referencia arquitectónica · no representa instalaciones propias ni militares reales
          </figcaption>
        </figure>
      </div>
      <DisclaimerBar text="No se presentan capacidades certificadas ni infraestructura propia confirmada." />
      <SceneMeta scene={scene} />
    </div>
  );
}
