import { useEffect, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import type { CameraPreset, WorldBuilder, WorldController } from './types';

export interface Stage3DProps {
  builder: WorldBuilder;
  presets: CameraPreset[];
  activePresetId?: string;
  backgroundHex?: string;
  alpha?: boolean;
  state?: Record<string, unknown>;
  reducedMotion: boolean;
  reducedGraphics: boolean;
  interactive?: boolean;
  enableZoom?: boolean;
  minRadius?: number;
  maxRadius?: number;
  cursorParallax?: number;
  resetSignal?: number;
  ariaLabel: string;
  fallback2D: ReactNode;
  onSelectObject?: (objectId: string) => void;
  onHoverObject?: (objectId: string | null) => void;
  onUnavailable?: () => void;
}

function findSelectId(obj: THREE.Object3D | null): string | null {
  let curr: THREE.Object3D | null = obj;
  while (curr) {
    if (typeof curr.userData?.selectId === 'string') {
      return curr.userData.selectId;
    }
    curr = curr.parent;
  }
  return null;
}

export default function Stage3D({
  builder,
  presets,
  activePresetId,
  backgroundHex = '#080F1C',
  alpha = false,
  state = {},
  reducedMotion,
  reducedGraphics,
  interactive = true,
  enableZoom = true,
  minRadius = 5.5,
  maxRadius = 24,
  cursorParallax = 0.08,
  resetSignal = 0,
  ariaLabel,
  fallback2D,
  onSelectObject,
  onHoverObject,
  onUnavailable,
}: Stage3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const controllerRef = useRef<WorldController | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;

  const callbacksRef = useRef({ onSelectObject, onHoverObject, onUnavailable });
  callbacksRef.current = { onSelectObject, onHoverObject, onUnavailable };

  const controlsCfgRef = useRef({ interactive, enableZoom, minRadius, maxRadius, cursorParallax });
  controlsCfgRef.current = { interactive, enableZoom, minRadius, maxRadius, cursorParallax };

  const presetsRef = useRef(presets);
  presetsRef.current = presets;

  const sphericalRef = useRef({
    radius: presets[0]?.radius ?? 12,
    theta: presets[0]?.theta ?? 0.5,
    phi: presets[0]?.phi ?? 1.05,
    tx: presets[0]?.target[0] ?? 0,
    ty: presets[0]?.target[1] ?? 0.4,
    tz: presets[0]?.target[2] ?? 0,
  });

  const parallaxRef = useRef({ targetX: 0, targetY: 0, currX: 0, currY: 0 });
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const lastHoverIdRef = useRef<string | null>(null);

  const applyCameraRef = useRef<() => void>(() => {});
  const tweenCameraRef = useRef<(preset: CameraPreset, instant: boolean) => void>(() => {});

  useEffect(() => {
    if (reducedGraphics) return;
    const host = hostRef.current;
    if (!host || failed) return;

    const canvas = document.createElement('canvas');
    let renderer: THREE.WebGLRenderer;
    try {
      const dbgPre =
        canvas.getContext('webgl2', { alpha, powerPreference: 'high-performance' }) ??
        canvas.getContext('webgl', { alpha });
      if (!dbgPre) {
        setFailed(true);
        callbacksRef.current.onUnavailable?.();
        return;
      }
      const dbg = dbgPre.getExtension('WEBGL_debug_renderer_info');
      const rendererStr = dbg ? String(dbgPre.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
      const ctx = dbgPre;
      const isSoftwareGL = /SwiftShader|llvmpipe|Software/i.test(rendererStr);
      renderer = new THREE.WebGLRenderer({ canvas, context: ctx, antialias: !isSoftwareGL, alpha });
      renderer.shadowMap.enabled = !isSoftwareGL;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.16;
      canvas.dataset.softwareGl = isSoftwareGL ? 'true' : 'false';
    } catch {
      setFailed(true);
      callbacksRef.current.onUnavailable?.();
      return;
    }

    host.append(canvas);

    const world = new THREE.Scene();
    if (!alpha) {
      world.background = new THREE.Color(backgroundHex);
    }

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 180);
    cameraRef.current = camera;

    const initialPresets = presetsRef.current;
    const initial = initialPresets.find((p) => p.id === (activePresetId ?? initialPresets[0]?.id)) ?? initialPresets[0];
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
      const p = parallaxRef.current;
      const cp = controlsCfgRef.current.cursorParallax;
      const px = reducedMotionRef.current ? 0 : p.currX * cp;
      const py = reducedMotionRef.current ? 0 : p.currY * cp * 0.65;
      const theta = s.theta + px;
      const phi = Math.max(0.2, Math.min(Math.PI / 2 - 0.04, s.phi + py));
      const sinPhi = Math.sin(phi);
      camera.position.set(
        s.tx + s.radius * sinPhi * Math.sin(theta),
        s.ty + s.radius * Math.cos(phi),
        s.tz + s.radius * sinPhi * Math.cos(theta),
      );
      camera.lookAt(s.tx, s.ty, s.tz);
    };

    const renderOnce = () => {
      syncCamera();
      renderer.render(world, camera);
    };

    applyCameraRef.current = renderOnce;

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
        renderOnce();
        return;
      }
      gsap.to(sphericalRef.current, {
        radius: preset.radius,
        theta: preset.theta,
        phi: preset.phi,
        tx: preset.target[0],
        ty: preset.target[1],
        tz: preset.target[2],
        duration: 0.78,
        ease: 'power3.inOut',
        onUpdate: renderOnce,
      });
    };

    const ctrl = builder(world, THREE);
    controllerRef.current = ctrl;
    ctrl.applyState?.(stateRef.current, reducedMotionRef.current);

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      const maxDpr = canvas.dataset.softwareGl === 'true' ? 1 : 1.75;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setSize(width, height, false);
      renderOnce();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const onWindowPointer = (ev: PointerEvent) => {
      if (reducedMotionRef.current || controlsCfgRef.current.cursorParallax <= 0) return;
      const nx = (ev.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (ev.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      parallaxRef.current.targetX = nx;
      parallaxRef.current.targetY = ny;
    };
    window.addEventListener('pointermove', onWindowPointer, { passive: true });

    const onWheel = (ev: WheelEvent) => {
      const cfg = controlsCfgRef.current;
      if (!cfg.interactive || !cfg.enableZoom) return;
      ev.preventDefault();
      gsap.killTweensOf(sphericalRef.current);
      const delta = Math.sign(ev.deltaY) * 0.75;
      sphericalRef.current.radius = Math.max(
        cfg.minRadius,
        Math.min(cfg.maxRadius, sphericalRef.current.radius + delta),
      );
      renderOnce();
    };
    host.addEventListener('wheel', onWheel, { passive: false });

    const startMs = performance.now();
    let lastMs = startMs;
    let rafId = 0;
    let visible = true;

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(host);

    const needsLoop = Boolean(ctrl.update) || controlsCfgRef.current.cursorParallax > 0;
    const tick = () => {
      if (!needsLoop) return;
      rafId = requestAnimationFrame(tick);
      // ponytail: evita re-render ocioso en RAF bajo reducedMotion; resize, state, preset, wheel y drag ya renderizan bajo demanda
      if (document.hidden || !visible || reducedMotionRef.current) return;
      const nowMs = performance.now();
      const dt = Math.min((nowMs - lastMs) / 1000, 0.05);
      lastMs = nowMs;
      const elapsed = (nowMs - startMs) / 1000;
      const p = parallaxRef.current;
      const k = Math.min(1, dt * 5.5);
      p.currX += (p.targetX - p.currX) * k;
      p.currY += (p.targetY - p.currY) * k;
      if (!reducedMotionRef.current) {
        ctrl.update?.(elapsed, dt, stateRef.current);
      }
      renderOnce();
    };
    if (needsLoop) tick();
    else renderOnce();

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
      window.removeEventListener('pointermove', onWindowPointer);
      host.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      ctrl.dispose?.();
      controllerRef.current = null;
      cameraRef.current = null;
      applyCameraRef.current = () => {};
      const disposedGeos = new Set<THREE.BufferGeometry>();
      const disposedMats = new Set<THREE.Material>();
      const disposedTexs = new Set<THREE.Texture>();
      const disposeMat = (m: THREE.Material) => {
        if (disposedMats.has(m)) return;
        disposedMats.add(m);
        const std = m as THREE.MeshStandardMaterial;
        for (const tex of [std.map, std.alphaMap, std.emissiveMap]) {
          if (tex && !disposedTexs.has(tex)) {
            disposedTexs.add(tex);
            tex.dispose();
          }
        }
        m.dispose();
      };
      world.traverse((obj) => {
        const anyObj = obj as THREE.Mesh & { material?: THREE.Material | THREE.Material[]; geometry?: THREE.BufferGeometry };
        if (anyObj.geometry && !disposedGeos.has(anyObj.geometry)) {
          disposedGeos.add(anyObj.geometry);
          anyObj.geometry.dispose();
        }
        if (Array.isArray(anyObj.material)) anyObj.material.forEach(disposeMat);
        else if (anyObj.material) disposeMat(anyObj.material);
      });
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [alpha, backgroundHex, builder, failed, reducedGraphics]);

  useEffect(() => {
    controllerRef.current?.applyState?.(state, reducedMotion);
    applyCameraRef.current();
  }, [state, reducedMotion]);

  useEffect(() => {
    const preset = presets.find((p) => p.id === activePresetId) ?? presets[0];
    if (preset) tweenCameraRef.current(preset, reducedMotion);
  }, [activePresetId, resetSignal, presets, reducedMotion]);

  const dragRef = useRef({ active: false, pointerId: -1, lastX: 0, lastY: 0, moved: 0 });
  const raycasterRef = useRef(new THREE.Raycaster());

  const raycastAt = (clientX: number, clientY: number): string | null => {
    const ctrl = controllerRef.current;
    const cam = cameraRef.current;
    const canvas = hostRef.current?.querySelector('canvas');
    if (!ctrl?.getInteractiveObjects || !cam || !canvas) return null;
    const objects = ctrl.getInteractiveObjects();
    if (!objects.length) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
    );
    cam.updateMatrixWorld();
    raycasterRef.current.setFromCamera(ndc, cam);
    const hits = raycasterRef.current.intersectObjects(objects, true);
    for (const h of hits) {
      const id = findSelectId(h.object);
      if (id) return id;
    }
    return null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    gsap.killTweensOf(sphericalRef.current);
    dragRef.current = { active: true, pointerId: e.pointerId, lastX: e.clientX, lastY: e.clientY, moved: 0 };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (d.active && d.pointerId === e.pointerId) {
      const dx = e.clientX - d.lastX;
      const dy = e.clientY - d.lastY;
      d.moved += Math.hypot(dx, dy);
      d.lastX = e.clientX;
      d.lastY = e.clientY;
      sphericalRef.current.theta -= dx * 0.0065;
      sphericalRef.current.phi = Math.max(0.24, Math.min(Math.PI / 2 - 0.06, sphericalRef.current.phi - dy * 0.005));
      applyCameraRef.current();
      return;
    }

    if (callbacksRef.current.onHoverObject || callbacksRef.current.onSelectObject) {
      const hitId = raycastAt(e.clientX, e.clientY);
      setHovered(Boolean(hitId));
      if (hitId !== lastHoverIdRef.current) {
        lastHoverIdRef.current = hitId;
        callbacksRef.current.onHoverObject?.(hitId);
      }
    }
  };

  const handlePointerLeave = () => {
    setHovered(false);
    if (lastHoverIdRef.current !== null) {
      lastHoverIdRef.current = null;
      callbacksRef.current.onHoverObject?.(null);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    d.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (d.moved < 6 && callbacksRef.current.onSelectObject) {
      const foundId = raycastAt(e.clientX, e.clientY);
      if (foundId) {
        callbacksRef.current.onSelectObject(foundId);
      }
    }
  };

  if (failed || reducedGraphics) return <>{fallback2D}</>;

  return (
    <div
      className="stage-3d"
      style={{ cursor: hovered ? 'pointer' : interactive ? 'grab' : 'default' }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
    >
      <div ref={hostRef} className="stage-3d" role="img" aria-label={ariaLabel} />
    </div>
  );
}
