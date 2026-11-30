import type { CameraPreset, WorldBuilder } from '../types';
import type * as THREE from 'three';

export const building4DPresets: CameraPreset[] = [
  { id: '3d', label: 'Vista 3D', radius: 12.5, theta: 0.75, phi: 0.98, target: [0, 1.3, 0] },
  { id: 'plan', label: 'Vista de planta', radius: 14, theta: 0.01, phi: 0.16, target: [0, 0.5, 0] },
];

export const buildBuilding4D: WorldBuilder = (scene, THREE) => {
  scene.background = new THREE.Color('#070D16');

  scene.add(new THREE.HemisphereLight(0xa5d2ec, 0x0e1b2b, 1.45));
  const dir = new THREE.DirectionalLight(0xf1f5f9, 2.2);
  dir.position.set(5, 10, 6);
  scene.add(dir);

  const grid = new THREE.GridHelper(16, 16, 0x326d93, 0x16293d);
  grid.position.y = -0.1;
  scene.add(grid);

  const levels: THREE.Group[] = [];
  const levelSlabs: THREE.Mesh[] = [];
  const envelopeMeshes: THREE.Mesh[] = [];

  for (let i = 0; i < 3; i++) {
    const lvlGroup = new THREE.Group();
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(5.2 - i * 0.35, 0.72, 3.6 - i * 0.25),
      new THREE.MeshStandardMaterial({ color: 0x326d93, roughness: 0.7 }),
    );
    const envelope = new THREE.Mesh(
      new THREE.BoxGeometry(5.32 - i * 0.35, 0.76, 3.72 - i * 0.25),
      new THREE.MeshBasicMaterial({ color: 0xa5b9ca, wireframe: true, transparent: true, opacity: 0.45 }),
    );
    lvlGroup.add(slab, envelope);
    lvlGroup.position.y = 0.4 + i * 0.9;
    levels.push(lvlGroup);
    levelSlabs.push(slab);
    envelopeMeshes.push(envelope);
    scene.add(lvlGroup);
  }

  const statusHex: Record<string, number> = {
    known: 0x83b8d8,
    interpolated: 0x326d93,
    unknown: 0xe0b26b,
  };

  return {
    applyState(state) {
      const viewMode = String(state.viewMode ?? '3d');
      const statuses = (state.statuses as string[] | undefined) ?? ['known', 'known', 'known'];

      levels.forEach((lvl, idx) => {
        if (viewMode === 'plan') {
          lvl.position.y = 0.12 + idx * 0.12;
          lvl.scale.y = 0.22;
        } else if (viewMode === 'levels') {
          lvl.position.y = 0.45 + idx * 1.65;
          lvl.scale.y = 1;
        } else if (viewMode === 'layers') {
          lvl.position.y = 0.45 + idx * 1.25;
          lvl.scale.y = 0.65;
        } else {
          lvl.position.y = 0.4 + idx * 0.88;
          lvl.scale.y = 1;
        }

        const env = envelopeMeshes[idx];
        env.position.x = viewMode === 'layers' ? 1.8 : 0;

        const mat = levelSlabs[idx].material as THREE.MeshStandardMaterial;
        const st = statuses[idx] ?? 'known';
        mat.color.setHex(statusHex[st] ?? 0x326d93);
        mat.opacity = st === 'unknown' ? 0.55 : 1;
        mat.transparent = st === 'unknown';
      });
    },
  };
};
