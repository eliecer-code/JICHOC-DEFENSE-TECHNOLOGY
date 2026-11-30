import { useEffect, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import type { CameraPreset, WorldBuilder, WorldController } from './types';

export interface Stage3DProps {
  builder: WorldBuilder;
  presets: CameraPreset[];
  activePresetId?: string;
  state?: Record<string, unknown>;
  reducedMotion: boolean;
  reducedGraphics: boolean;
  interactive?: boolean;
  requireUnlockForWheel?: boolean;
  resetSignal?: number;
  ariaLabel: string;
  fallback2D: ReactNode;
  onSelectObject?: (objectId: string) => void;
  onPresetChange?: (presetId: string) => void;
  onUnavailable?: () => void;
}

export default function Stage3D({
  builder,
  presets,
  activePresetId,
  state = {},
  reducedMotion,
  reducedGraphics,
  interactive = true,
  requireUnlockForWheel = false,
  resetSignal = 0,
  ariaLabel,
  fallback2D,
  onSelectObject,
  onPresetChange,
  onUnavailable,
}: Stage3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [unlocked, setUnlocked] = useState(!requireUnlockForWheel);
  const [localPreset, setLocalPreset] = useState(activePresetId ?? presets[0]?.id ?? 'default');

  const controllerRef = useRef<WorldController | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const callbacksRef = useRef({ onSelectObject, onUnavailable, onPresetChange });
  callbacksRef.current = { onSelectObject, onUnavailable, onPresetChange };

  const sphericalRef = useRef({
    radius: presets[0]?.radius ?? 14,
    theta: presets[0]?.theta ?? 0.65,
    phi: presets[0]?.phi ?? 1.05,
    tx: presets[0]?.target[0] ?? 0,
    ty: presets[0]?.target[1] ?? 0.5,
    tz: presets[0]?.target[2] ?? 0,
  });

  const applySphericalCamera = useRef<() => void>(() => {});
  const tweenCameraTo = useRef<(p: CameraPreset, instant: boolean) => void>(() => {});

  useEffect(() => {
    setUnlocked(!requireUnlockForWheel);
  }, [requireUnlockForWheel]);

  useEffect(() => {
    if (activePresetId) setLocalPreset(activePresetId);
  }, [activePresetId]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || failed) return;

    const canvas = document.createElement('canvas');
    let renderer: THREE.WebGLRenderer;
    try {
      const context = canvas.getContext('webgl2', { antialias: !reducedGraphics, powerPreference: 'default' });
      if (!context) {
        setFailed(true);
        callbacksRef.current.onUnavailable?.();
        return;
      }
      renderer = new THREE.WebGLRenderer({ canvas, context, antialias: !reducedGraphics });
    } catch {
      setFailed(true);
      callbacksRef.current.onUnavailable?.();
      return;
    }

    host.append(canvas);

    const world = new THREE.Scene();
    world.background = new THREE.Color('#070D16');

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 140);
    const initialPreset = presets.find((p) => p.id === (activePresetId ?? presets[0]?.id)) ?? presets[0];
    if (initialPreset) {
      sphericalRef.current = {
        radius: initialPreset.radius,
        theta: initialPreset.theta,
        phi: initialPreset.phi,
        tx: initialPreset.target[0],
        ty: initialPreset.target[1],
        tz: initialPreset.target[2],
      };
    }

    const syncCamera = () => {
      const s = sphericalRef.current;
      const sinPhi = Math.sin(s.phi);
      camera.position.set(
        s.tx + s.radius * sinPhi * Math.sin(s.theta),
        s.ty + s.radius * Math.cos(s.phi),
        s.tz + s.radius * sinPhi * Math.cos(s.theta),
      );
      camera.lookAt(s.tx, s.ty, s.tz);
    };
    applySphericalCamera.current = syncCamera;
    syncCamera();

    tweenCameraTo.current = (preset: CameraPreset, instant: boolean) => {
      gsap.killTweensOf(sphericalRef.current);
      if (instant) {
        sphericalRef.current.radius = preset.radius;
        sphericalRef.current.theta = preset.theta;
        sphericalRef.current.phi = preset.phi;
        sphericalRef.current.tx = preset.target[0];
        sphericalRef.current.ty = preset.target[1];
        sphericalRef.current.tz = preset.target[2];
        syncCamera();
        return;
      }
      gsap.to(sphericalRef.current, {
        radius: preset.radius,
        theta: preset.theta,
        phi: preset.phi,
        tx: preset.target[0],
        ty: preset.target[1],
        tz: preset.target[2],
        duration: 0.72,
        ease: 'power3.inOut',
        onUpdate: syncCamera,
      });
    };

    const ctrl = builder(world, THREE);
    controllerRef.current = ctrl;
    ctrl.applyState?.(stateRef.current, reducedMotion);

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, reducedGraphics ? 1 : 1.5));
      renderer.setSize(width, height, false);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const clock = new THREE.Clock();
    let rafId = 0;
    let visible = true;

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(host);

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden || !visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      ctrl.update?.(elapsed, dt, stateRef.current);
      syncCamera();
      renderer.render(world, camera);
    };
    tick();

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFailed(true);
      callbacksRef.current.onUnavailable?.();
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    return () => {
      cancelAnimationFrame(rafId);
      gsap.killTweensOf(sphericalRef.current);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      ctrl.dispose?.();
      controllerRef.current = null;
      world.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [builder, failed, reducedGraphics]);

  useEffect(() => {
    controllerRef.current?.applyState?.(state, reducedMotion);
  }, [state, reducedMotion]);

  useEffect(() => {
    const preset = presets.find((p) => p.id === localPreset) ?? presets[0];
    if (preset) tweenCameraTo.current(preset, reducedMotion);
  }, [localPreset, resetSignal, presets, reducedMotion]);

  // Pointer drag orbit + raycast click
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    moved: number;
  }>({ active: false, pointerId: -1, startX: 0, startY: 0, lastX: 0, lastY: 0, moved: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    gsap.killTweensOf(sphericalRef.current);
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      moved: 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    const dx = e.clientX - d.lastX;
    const dy = e.clientY - d.lastY;
    d.moved += Math.hypot(dx, dy);
    d.lastX = e.clientX;
    d.lastY = e.clientY;
    sphericalRef.current.theta -= dx * 0.008;
    sphericalRef.current.phi = Math.max(0.2, Math.min(Math.PI / 2 - 0.06, sphericalRef.current.phi - dy * 0.006));
    applySphericalCamera.current();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    d.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (d.moved < 6 && callbacksRef.current.onSelectObject && controllerRef.current?.getInteractiveObjects) {
      const host = hostRef.current;
      const canvas = host?.querySelector('canvas');
      if (!host || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1,
      );
      const s = sphericalRef.current;
      const tempCam = new THREE.PerspectiveCamera(40, rect.width / rect.height, 0.1, 140);
      const sinPhi = Math.sin(s.phi);
      tempCam.position.set(
        s.tx + s.radius * sinPhi * Math.sin(s.theta),
        s.ty + s.radius * Math.cos(s.phi),
        s.tz + s.radius * sinPhi * Math.cos(s.theta),
      );
      tempCam.lookAt(s.tx, s.ty, s.tz);
      tempCam.updateMatrixWorld();

      const ray = new THREE.Raycaster();
      ray.setFromCamera(ndc, tempCam);
      const hits = ray.intersectObjects(controllerRef.current.getInteractiveObjects(), true);
      const hitWithId = hits.find((h) => h.object.userData?.id || h.object.parent?.userData?.id);
      const foundId = hitWithId?.object.userData?.id ?? hitWithId?.object.parent?.userData?.id;
      if (typeof foundId === 'string') {
        callbacksRef.current.onSelectObject(foundId);
      }
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!interactive || !unlocked) return;
    e.preventDefault();
    e.stopPropagation();
    const next = sphericalRef.current.radius + e.deltaY * 0.012;
    sphericalRef.current.radius = Math.max(5.5, Math.min(26, next));
    applySphericalCamera.current();
  };

  const zoomStep = (delta: number) => {
    sphericalRef.current.radius = Math.max(5.5, Math.min(26, sphericalRef.current.radius + delta));
    applySphericalCamera.current();
  };

  const resetView = () => {
    const base = presets[0];
    if (!base) return;
    setLocalPreset(base.id);
    callbacksRef.current.onPresetChange?.(base.id);
    tweenCameraTo.current(base, reducedMotion);
  };

  if (failed) {
    return <>{fallback2D}</>;
  }

  return (
    <div
      className="stage-3d-root"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onWheel={handleWheel}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && requireUnlockForWheel && unlocked) {
          e.stopPropagation();
          setUnlocked(false);
        }
      }}
    >
      <div className="stage-3d-canvas-host" ref={hostRef} role="img" aria-label={ariaLabel} />
      {interactive && (
        <div className="stage-3d-hud">
          <div className="stage-3d-hud-group">
            {presets.length > 1 &&
              presets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={localPreset === p.id}
                  onClick={() => {
                    setLocalPreset(p.id);
                    callbacksRef.current.onPresetChange?.(p.id);
                  }}
                >
                  {p.label}
                </button>
              ))}
          </div>
          <div className="stage-3d-hud-group">
            {requireUnlockForWheel && (
              <button
                type="button"
                aria-pressed={unlocked}
                onClick={() => setUnlocked((v) => !v)}
              >
                {unlocked ? 'Bloquear zoom (Esc)' : 'Activar zoom 3D'}
              </button>
            )}
            <button type="button" onClick={() => zoomStep(-2)} aria-label="Acercar vista 3D">
              +
            </button>
            <button type="button" onClick={() => zoomStep(2)} aria-label="Alejar vista 3D">
              −
            </button>
            <button type="button" onClick={resetView}>
              Restablecer vista
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
