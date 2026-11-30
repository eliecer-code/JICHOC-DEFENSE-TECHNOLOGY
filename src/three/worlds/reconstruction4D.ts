import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';

export const reconstruction4DPresets: CameraPreset[] = [
  { id: '3d', radius: 10.6, theta: 0.72, phi: 0.98, target: [0, 1.3, 0] },
  { id: '2d', radius: 12.2, theta: 0.01, phi: 0.24, target: [0, 1.0, 0] },
];

export const buildReconstruction4D: WorldBuilder = (scene, THREE_NS) => {
  const key = new THREE_NS.DirectionalLight(0xffffff, 2.1);
  key.position.set(8, 12, 6);
  key.castShadow = true;
  scene.add(key);
  scene.add(new THREE_NS.AmbientLight(0xd9e8f5, 1.35));

  const grid = new THREE_NS.GridHelper(9.5, 18, 0x7a96b0, 0xc9d8e6);
  scene.add(grid);

  const levels = [
    { y: 0.3, w: 3.5, d: 2.7, col: 0x18648D, op: 0.9, kind: 'known' },
    { y: 1.05, w: 3.2, d: 2.45, col: 0x4A89B0, op: 0.78, kind: 'interp' },
    { y: 1.8, w: 2.9, d: 2.2, col: 0xDE9446, op: 0.34, kind: 'unknown' },
    { y: 2.55, w: 2.6, d: 1.95, col: 0x18648D, op: 0.88, kind: 'known' },
  ];

  const slabs: THREE.Mesh[] = [];
  levels.forEach((lv) => {
    const geo = new THREE_NS.BoxGeometry(lv.w, 0.24, lv.d);
    const mat = new THREE_NS.MeshStandardMaterial({
      color: lv.col,
      transparent: true,
      opacity: lv.op,
      roughness: 0.35,
      metalness: 0.12,
    });
    const slab = new THREE_NS.Mesh(geo, mat);
    slab.position.y = lv.y;
    slab.castShadow = true;
    slab.receiveShadow = true;
    scene.add(slab);
    slabs.push(slab);

    const edges = new THREE_NS.LineSegments(
      new THREE_NS.EdgesGeometry(geo),
      new THREE_NS.LineBasicMaterial({
        color: lv.kind === 'unknown' ? 0x9E5A12 : 0x0E2235,
        transparent: true,
        opacity: 0.82,
      }),
    );
    slab.add(edges);
  });

  const spine = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(0.04, 0.04, 3.1, 12),
    new THREE_NS.MeshBasicMaterial({ color: 0x0E2235 }),
  );
  spine.position.set(0, 1.55, 0);
  scene.add(spine);

  const sliceMat = new THREE_NS.MeshBasicMaterial({
    color: 0xDE9446,
    transparent: true,
    opacity: 0.18,
    side: THREE_NS.DoubleSide,
  });
  const timeSlice = new THREE_NS.Mesh(new THREE_NS.PlaneGeometry(4.8, 3.8), sliceMat);
  timeSlice.rotation.x = -Math.PI / 2;
  timeSlice.position.y = 1.8;
  scene.add(timeSlice);

  const timeHeights: Record<string, { y: number; col: number }> = {
    T0: { y: 0.3, col: 0x18648D },
    T1: { y: 1.05, col: 0x4A89B0 },
    T2: { y: 1.8, col: 0xDE9446 },
    T3: { y: 2.18, col: 0x4A89B0 },
    T4: { y: 2.55, col: 0x18648D },
  };

  return {
    applyState(state) {
      const stepId = String(state.timeStep ?? 'T2');
      const viewMode = String(state.viewMode ?? '3d');
      const cfg = timeHeights[stepId] ?? timeHeights.T2;
      timeSlice.position.y = viewMode === '2d' ? 0.14 : cfg.y;
      sliceMat.color.setHex(cfg.col);

      slabs.forEach((slab, idx) => {
        const targetY = viewMode === '2d' ? 0.12 + idx * 0.02 : levels[idx].y;
        slab.position.y = targetY;
      });
      spine.visible = viewMode !== '2d';
    },
  };
};
