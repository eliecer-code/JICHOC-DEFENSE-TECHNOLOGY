import type { CameraPreset, WorldBuilder } from '../types';
import type * as THREE from 'three';

export const territoryPresets: CameraPreset[] = [
  { id: 'overview', label: 'Perspectiva', radius: 14, theta: 0.72, phi: 0.98, target: [0, 0.6, 0] },
  { id: 'plan', label: 'Planta', radius: 15, theta: 0.01, phi: 0.25, target: [0, 0, 0] },
];

export const buildTerritoryLayers: WorldBuilder = (scene, THREE) => {
  scene.background = new THREE.Color('#070D16');

  scene.add(new THREE.HemisphereLight(0xb8d7ea, 0x0d1b2a, 1.55));
  const dir = new THREE.DirectionalLight(0xf1f5f9, 2.1);
  dir.position.set(6, 11, 5);
  scene.add(dir);

  const layers: Record<string, THREE.Group> = {
    territory: new THREE.Group(),
    civilInfra: new THREE.Group(),
    abstractInfo: new THREE.Group(),
    environment: new THREE.Group(),
  };

  // Layer 1: Fictitious terrain base
  const tGeo = new THREE.PlaneGeometry(10, 8, 28, 22);
  tGeo.rotateX(-Math.PI / 2);
  const pos = tGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, Math.sin(x * 0.55) * Math.cos(z * 0.55) * 0.75 + Math.exp(-(x * x + z * z) * 0.08) * 0.65 - 0.35);
  }
  tGeo.computeVertexNormals();
  layers.territory.add(
    new THREE.Mesh(
      tGeo,
      new THREE.MeshStandardMaterial({ color: 0x142436, roughness: 0.88, flatShading: true }),
    ),
  );

  // Layer 2: Generic civil infrastructure volumes
  const civilCoords: [number, number, number, number, number, number][] = [
    [-2.4, 0.45, -1.2, 1.1, 0.85, 0.9],
    [-0.1, 0.65, 0.4, 1.35, 1.0, 1.1],
    [2.3, 0.55, -0.5, 0.95, 1.25, 0.95],
    [1.1, 0.35, 1.9, 1.4, 0.65, 0.8],
  ];
  for (const [x, y, z, w, h, d] of civilCoords) {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color: 0x326d93, roughness: 0.7 }),
    );
    m.position.set(x, y, z);
    layers.civilInfra.add(m);
  }

  // Layer 3: Abstract informational connectors & floating planes
  const infoPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(8.5, 6.5),
    new THREE.MeshBasicMaterial({ color: 0x83b8d8, wireframe: true, transparent: true, opacity: 0.35 }),
  );
  infoPlane.rotation.x = -Math.PI / 2;
  infoPlane.position.y = 2.1;
  layers.abstractInfo.add(infoPlane);

  const linkMat = new THREE.LineBasicMaterial({ color: 0x83b8d8 });
  for (const [x, , z] of civilCoords) {
    const pts = [new THREE.Vector3(x, 0.8, z), new THREE.Vector3(x, 2.1, z)];
    const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
    layers.abstractInfo.add(new THREE.Line(lineGeo, linkMat));
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 14, 14),
      new THREE.MeshBasicMaterial({ color: 0xf1f5f9 }),
    );
    node.position.set(x, 2.1, z);
    layers.abstractInfo.add(node);
  }

  // Layer 4: Environmental context grid & datum rings
  const grid = new THREE.GridHelper(16, 16, 0x326d93, 0x1a3045);
  grid.position.y = -0.5;
  layers.environment.add(grid);

  Object.values(layers).forEach((g) => scene.add(g));

  return {
    applyState(state) {
      const vis = (state.visible as Record<string, boolean> | undefined) ?? {};
      for (const [k, group] of Object.entries(layers)) {
        group.visible = vis[k] !== false;
      }
    },
    update(elapsed, _dt, state) {
      if (state.reducedMotion) return;
      layers.abstractInfo.position.y = Math.sin(elapsed * 0.9) * 0.08;
    },
  };
};
