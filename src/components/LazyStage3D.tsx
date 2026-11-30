import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Stage3DProps } from '../three/Stage3D';

const Stage3DLazy = lazy(() => import('../three/Stage3D'));

/**
 * Coordinates lazy WebGL loading, reduced-graphics 2D fallback,
 * and viewport visibility in Exploration mode so at most active scenes run WebGL.
 */
export function LazyStage3D({
  active = true,
  reducedGraphics,
  fallback2D,
  ...props
}: Omit<Stage3DProps, 'reducedGraphics'> & {
  active?: boolean;
  reducedGraphics: boolean;
  fallback2D: ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(active);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    if (active) {
      setInView(true);
      return;
    }
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '120px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [active]);

  const show3D = (active || inView) && !reducedGraphics && !unavailable;

  return (
    <div ref={wrapRef} className="viewport-3d-frame" data-motion="visual">
      {show3D ? (
        <Suspense fallback={<div className="stage-3d-root">{fallback2D}</div>}>
          <Stage3DLazy
            {...props}
            reducedGraphics={reducedGraphics}
            fallback2D={fallback2D}
            onUnavailable={() => setUnavailable(true)}
          />
        </Suspense>
      ) : (
        fallback2D
      )}
    </div>
  );
}
