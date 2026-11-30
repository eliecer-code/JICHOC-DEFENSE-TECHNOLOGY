import { useEffect, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import type { CameraPreset, WorldBuilder, WorldController } from './types';

export interface Stage3DProps {
  builder: WorldBuilder;
  presets: CameraPreset[];
  activePresetId?: string;
  backgroundHex?: string;
  state?: Record<string, unknown>;
  reducedMotion: boolean;
  reducedGraphics: boolean;
  interactive?: boolean;
  resetSignal?: number;
  ariaLabel: string;
  fallback2D: ReactNode;
  onSelectObject?: (objectId: string) => void;
  onUnavailable?: () => void;
}

export default function Stage3D({
  builder,
  presets,
  activePresetId,
  backgroundHex = '#050C14',
  state = {},
  reducedMotion,
  reducedGraphics,
  interactive = true,
  resetSignal = 0,
  ariaLabel,
  fallback2D,
  onSelectObject,
  onUnavailable,
}: Stage3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  const controllerRef = useRef<WorldController | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const callbacksRef = useRef({ onSelectObject, onUnavailable });
  callbacksRef.current = { onSelectObject, onUnavailable };

  const sphericalRef = useRef({
    radius: presets[0]?.radius ?? 12,
    theta: presets[0]?.theta ?? 0.5,
    phi: presets[0]?.phi ?? 1.05,
    tx: presets[0]?.target[0] ?? 0,
    ty: presets[0]?.target[1] ?? 0.4,
    tz: presets[0]?.target[2] ?? 0,
  });

  const applyCameraRef = useRef<() => void>(() => {});
  const tweenCameraRef = useRef<(preset: CameraPreset, instant: boolean) => void>(() => {});

  useEffect(() => {
    const host = hostRef.current;
    if (!host || failed) return;

    const canvas = document.createElement('canvas');
    let renderer: THREE.WebGLRenderer;
    try {
      const ctx =
        canvas.getContext('webgl2', { antialias: !reducedGraphics, powerPreference: 'high-performance' }) ??
        canvas.getContext('webgl', { antialias: !reducedGraphics });
      if (!ctx) {
        setFailed(true);
        callbacksRef.current.onUnavailable?.();
        return;
      }
      renderer = new THREE.WebGLRenderer({ canvas, context: ctx, antialias: !reducedGraphics });
      renderer.shadowMap.enabled = !reducedGraphics;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
    } catch {
      setFailed(true);
      callbacksRef.current.onUnavailable?.();
      return;
    }

    host.append(canvas);

    const world = new THREE.Scene();
    world.background = new THREE.Color(backgroundHex);

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 140);
    const initial = presets.find((p) => p.id === (activePresetId ?? presets[0]?.id)) ?? presets[0];
    if (initial) {
      sphericalRef.current = {
        radius: initial.radius,
        theta: initial.theta,
        phi: initial.phi,
        tx: initial.target[0],
        ty: initial.target[1],
        tz: initial.target[2],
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
    applyCameraRef.current = syncCamera;
    syncCamera();

    tweenCameraRef.current = (preset: CameraPreset, instant: boolean) => {
      gsap.killTweensOf(sphericalRef.current);
      if (instant) {
        sphericalRef.current = {
          radius: preset.radius,
          theta: preset.theta,
          phi: preset.phi,
          tx: preset.target[0],
          ty: preset.target[1],
          tz: preset.target[2],
        };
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

    const renderOnce = () => {
      syncCamera();
      renderer.render(world, camera);
    };

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, reducedGraphics ? 1 : 1.75));
      renderer.setSize(width, height, false);
      renderOnce();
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

    const needsLoop = Boolean(ctrl.update);
    const tick = () => {
      if (!needsLoop) return;
      rafId = requestAnimationFrame(tick);
      if (document.hidden || !visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      ctrl.update?.(clock.elapsedTime, dt, stateRef.current);
      renderOnce();
    };
    if (needsLoop) tick();
    else renderOnce();

    // Expone renderOnce vía applyCameraRef para drag / tween en mundos estáticos
    const origSync = applyCameraRef.current;
    applyCameraRef.current = () => {
      origSync();
      renderer.render(world, camera);
    };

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
      applyCameraRef.current = () => {};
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
  }, [builder, backgroundHex, failed, reducedGraphics]);

  useEffect(() => {
    controllerRef.current?.applyState?.(state, reducedMotion);
    applyCameraRef.current();
  }, [state, reducedMotion]);

  useEffect(() => {
    const preset = presets.find((p) => p.id === activePresetId) ?? presets[0];
    if (preset) tweenCameraRef.current(preset, reducedMotion);
  }, [activePresetId, resetSignal, presets, reducedMotion]);

  const dragRef = useRef({ active: false, pointerId: -1, lastX: 0, lastY: 0, moved: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    gsap.killTweensOf(sphericalRef.current);
    dragRef.current = { active: true, pointerId: e.pointerId, lastX: e.clientX, lastY: e.clientY, moved: 0 };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    const dx = e.clientX - d.lastX;
    const dy = e.clientY - d.lastY;
    d.moved += Math.hypot(dx, dy);
    d.lastX = e.clientX;
    d.lastY = e.clientY;
    sphericalRef.current.theta -= dx * 0.007;
    sphericalRef.current.phi = Math.max(0.24, Math.min(Math.PI / 2 - 0.08, sphericalRef.current.phi - dy * 0.005));
    applyCameraRef.current();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    d.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (d.moved < 6 && callbacksRef.current.onSelectObject && controllerRef.current?.getInteractiveObjects) {
      const canvas = hostRef.current?.querySelector('canvas');
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1,
      );
      const s = sphericalRef.current;
      const cam = new THREE.PerspectiveCamera(36, rect.width / rect.height, 0.1, 140);
      const sinPhi = Math.sin(s.phi);
      cam.position.set(
        s.tx + s.radius * sinPhi * Math.sin(s.theta),
        s.ty + s.radius * Math.cos(s.phi),
        s.tz + s.radius * sinPhi * Math.cos(s.theta),
      );
      cam.lookAt(s.tx, s.ty, s.tz);
      cam.updateMatrixWorld();

      const ray = new THREE.Raycaster();
      ray.setFromCamera(ndc, cam);
      const hits = ray.intersectObjects(controllerRef.current.getInteractiveObjects(), true);
      const hit = hits.find((h) => h.object.userData?.selectId || h.object.parent?.userData?.selectId);
      const foundId = hit?.object.userData?.selectId ?? hit?.object.parent?.userData?.selectId;
      if (typeof foundId === 'string') {
        callbacksRef.current.onSelectObject(foundId);
      }
    }
  };

  if (failed) return <>{fallback2D}</>;

  // ponytail: eliminado el HUD de botones de cámara/iluminación; el lienzo queda limpio
  return (
    <div
      className="stage-3d"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <div ref={hostRef} className="stage-3d" role="img" aria-label={ariaLabel} />
    </div>
  );
}
