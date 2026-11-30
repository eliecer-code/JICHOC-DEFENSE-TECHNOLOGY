import type { CameraPreset, WorldBuilder } from '../types';
import type * as THREE from 'three';

export const techCenterPresets: CameraPreset[] = [
  { id: 'hall', label: 'Vista central', radius: 14.5, theta: 0.45, phi: 1.02, target: [0, 0.8, 0] },
];

export const buildTechCenter: WorldBuilder = (scene, THREE) => {
  scene.background = new THREE.Color('#070D16');

  scene.add(new THREE.HemisphereLight(0xa5d2ec, 0x0b1624, 1.45));
  const key = new THREE.DirectionalLight(0xf1f5f9, 2.2);
  key.position.set(0, 12, 6);
  scene.add(key);

  const floorRing = new THREE.Mesh(
    new THREE.RingGeometry(2.4, 5.2, 64),
    new THREE.MeshBasicMaterial({ color: 0x1b334b, side: THREE.DoubleSide }),
  );
  floorRing.rotation.x = -Math.PI / 2;
  scene.add(floorRing);

  const grid = new THREE.GridHelper(22, 22, 0x326d93, 0x132436);
  grid.position.y = -0.02;
  scene.add(grid);

  // Central OSRF beacon
  const beacon = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.75, 0),
    new THREE.MeshStandardMaterial({ color: 0x83b8d8, roughness: 0.35 }),
  );
  beacon.position.y = 1.6;
  scene.add(beacon);

  const stations: { id: string; pos: [number, number]; color: number }[] = [
    { id: 'shield', pos: [-3.1, -2.1], color: 0x326d93 },
    { id: 'intelligence', pos: [3.1, -2.1], color: 0x83b8d8 },
    { id: 'lab', pos: [-3.1, 2.1], color: 0x4f6980 },
    { id: 'research', pos: [3.1, 2.1], color: 0xa5b9ca },
  ];

  const interactive: THREE.Mesh[] = [];
  stations.forEach((st) => {
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 1.2, 0.32, 24),
      new THREE.MeshStandardMaterial({ color: 0x142436, roughness: 0.75 }),
    );
    base.position.set(st.pos[0], 0.16, st.pos[1]);
    base.userData = { id: st.id };

    const sculpture = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 1.15, 0.95),
      new THREE.MeshStandardMaterial({ color: st.color, roughness: 0.45 }),
    );
    sculpture.position.set(st.pos[0], 0.95, st.pos[1]);
    sculpture.userData = { id: st.id };

    scene.add(base, sculpture);
    interactive.push(base, sculpture);
  });

  return {
    getInteractiveObjects: () => interactive,
    update(elapsed, _dt, state) {
      if (state.reducedMotion) return;
      beacon.rotation.y = elapsed * 0.35;
      beacon.position.y = 1.6 + Math.sin(elapsed * 1.4) * 0.1;
    },
  };
};
