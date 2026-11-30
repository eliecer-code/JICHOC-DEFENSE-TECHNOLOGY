import { lazy, Suspense, useState, type ReactNode } from 'react';
import type { Stage3DProps } from '../three/Stage3D';

const Stage3DLazy = lazy(() => import('../three/Stage3D'));

/** Carga diferida de WebGL con degradación automática a 2D cuando falla o se solicita Modo 2D. */
export function LazyStage3D({
  reducedGraphics,
  fallback2D,
  ...props
}: Stage3DProps & { fallback2D: ReactNode }) {
  const [unavailable, setUnavailable] = useState(false);

  if (reducedGraphics || unavailable) {
    return <div className="stage-3d" data-motion="visual">{fallback2D}</div>;
  }

  return (
    <div className="stage-3d" data-motion="visual">
      <Suspense fallback={fallback2D}>
        <Stage3DLazy
          {...props}
          reducedGraphics={reducedGraphics}
          fallback2D={fallback2D}
          onUnavailable={() => setUnavailable(true)}
        />
      </Suspense>
    </div>
  );
}
