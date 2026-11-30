import type { CameraPreset, WorldBuilder } from '../types';
import type * as THREE from 'three';

export const campusPresets: CameraPreset[] = [
  { id: 'general', label: 'General', radius: 15.5, theta: 0.68, phi: 0.96, target: [0, 0.7, 0] },
  { id: 'plan', label: 'Planta', radius: 16, theta: 0.01, phi: 0.22, target: [0, 0, 0] },
  { id: 'pavilion', label: 'Pabellón', radius: 9.8, theta: -0.78, phi: 1.08, target: [-1.2, 1.0, 0.2] },
  { id: 'low', label: 'Rasante', radius: 12.2, theta: 1.15, phi: 1.24, target: [0.4, 0.8, 0] },
];

export const buildShieldCampus: WorldBuilder = (scene, THREE) => {
  scene.background = new THREE.Color('#091524');

  const hemi = new THREE.HemisphereLight(0xc8e4f5, 0x162638, 1.55);
  const key = new THREE.DirectionalLight(0xf1f5f9, 2.2);
  key.position.set(-5, 11, 7);
  scene.add(hemi, key);

  const root = new THREE.Group();
  scene.add(root);

  // Terrain plinth & pathways
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(11.5, 0.35, 8.6),
    new THREE.MeshStandardMaterial({ color: 0x142436, roughness: 0.88 }),
  );
  plinth.position.y = -0.18;
  root.add(plinth);

  const pathMat = new THREE.MeshStandardMaterial({ color: 0x263f56, roughness: 0.85 });
  const mainPath = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.04, 0.75), pathMat);
  mainPath.position.set(0, 0.02, 1.35);
  const crossPath = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 5.8), pathMat);
  crossPath.position.set(-0.4, 0.02, 0);
  root.add(mainPath, crossPath);

  const grid = new THREE.GridHelper(22, 22, 0x326d93, 0x162a3d);
  grid.position.y = -0.36;
  root.add(grid);

  // Generic architectural campus buildings (interactive)
  const buildingSpecs: { id: string; size: [number, number, number]; pos: [number, number, number]; baseColor: number }[] = [
    { id: 'PAB-NORTE', size: [3.2, 1.5, 1.8], pos: [-2.3, 0.75, -1.6], baseColor: 0x4f6980 },
    { id: 'TORRE-OBS', size: [1.6, 2.85, 1.6], pos: [-0.2, 1.42, -1.3], baseColor: 0x628098 },
    { id: 'ALA-DOC', size: [3.4, 1.05, 1.9], pos: [2.3, 0.52, -0.3], baseColor: 0x326d93 },
    { id: 'PATIO-TEC', size: [2.3, 0.25, 2.0], pos: [-1.8, 0.12, 2.3], baseColor: 0x2e5370 },
  ];

  const buildingMeshes: THREE.Mesh[] = [];
  for (const b of buildingSpecs) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(...b.size),
      new THREE.MeshStandardMaterial({ color: b.baseColor, roughness: 0.76 }),
    );
    mesh.position.set(...b.pos);
    mesh.userData = { id: b.id, baseColor: b.baseColor };
    buildingMeshes.push(mesh);
    root.add(mesh);
  }

  // Stylized low-poly architectural trees (sober matte)
  const treeCoords: [number, number][] = [
    [-4.3, -2.5],
    [-4.1, 2.8],
    [4.2, -2.4],
    [4.4, 2.3],
    [1.4, 2.7],
  ];
  for (const [tx, tz] of treeCoords) {
    const crown = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.9, 6),
      new THREE.MeshStandardMaterial({ color: 0x2a4e64, roughness: 0.9 }),
    );
    crown.position.set(tx, 0.45, tz);
    root.add(crown);
  }

  // Synthetic annotation pins (Sc10 & Sc11)
  const pinCoords: { id: string; pos: [number, number, number] }[] = [
    { id: 'AN-01', pos: [-2.3, 1.95, -1.6] },
    { id: 'AN-02', pos: [-0.2, 3.3, -1.3] },
    { id: 'AN-03', pos: [2.3, 1.5, -0.3] },
    { id: 'AN-04', pos: [-1.8, 0.75, 2.3] },
  ];
  const pinMeshes: THREE.Mesh[] = [];
  const pinGroup = new THREE.Group();
  for (const p of pinCoords) {
    const pin = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22, 0),
      new THREE.MeshStandardMaterial({ color: 0xe0b26b, roughness: 0.35 }),
    );
    pin.position.set(...p.pos);
    pin.userData = { id: p.id };
    pinMeshes.push(pin);
    pinGroup.add(pin);
  }
  root.add(pinGroup);

  return {
    getInteractiveObjects: () => [...buildingMeshes, ...pinMeshes],
    applyState(state) {
      const wireframe = Boolean(state.wireframe);
      const lighting = String(state.lighting ?? 'studio');
      const selectedId = String(state.selectedId ?? '');
      const showPins = state.showPins !== false;

      pinGroup.visible = showPins;

      if (lighting === 'dusk') {
        scene.background = new THREE.Color('#070D16');
        hemi.intensity = 0.85;
        key.color.setHex(0x83b8d8);
        key.intensity = 1.85;
      } else if (lighting === 'contrast') {
        scene.background = new THREE.Color('#050A12');
        hemi.intensity = 0.65;
        key.color.setHex(0xffffff);
        key.intensity = 2.8;
      } else {
        scene.background = new THREE.Color('#091524');
        hemi.intensity = 1.55;
        key.color.setHex(0xf1f5f9);
        key.intensity = 2.2;
      }

      for (const m of buildingMeshes) {
        const mat = m.material as THREE.MeshStandardMaterial;
        mat.wireframe = wireframe;
        const isSel = m.userData.id === selectedId;
        mat.color.setHex(isSel ? 0x83b8d8 : (m.userData.baseColor as number));
      }

      for (const p of pinMeshes) {
        const mat = p.material as THREE.MeshStandardMaterial;
        const isSel = p.userData.id === selectedId;
        mat.color.setHex(isSel ? 0xf1f5f9 : 0xe0b26b);
        p.scale.setScalar(isSel ? 1.45 : 1);
      }
    },
    update(elapsed, _dt, state) {
      if (state.reducedMotion) return;
      pinMeshes.forEach((p, idx) => {
        p.rotation.y = elapsed * 0.9 + idx;
      });
    },
  };
};
