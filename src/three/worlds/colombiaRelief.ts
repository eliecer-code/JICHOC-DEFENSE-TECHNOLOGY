import type { CameraPreset, WorldBuilder } from '../types';

export const reliefPresets: CameraPreset[] = [
  { id: 'opening', label: 'General', radius: 13.5, theta: 0.48, phi: 1.02, target: [0, 0.4, 0] },
];

export const buildColombiaRelief: WorldBuilder = (scene, THREE) => {
  scene.background = new THREE.Color('#070D16');

  const ambient = new THREE.HemisphereLight(0x83b8d8, 0x0b1624, 1.35);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xf1f5f9, 2.2);
  keyLight.position.set(-5, 9, 6);
  scene.add(keyLight);

  const root = new THREE.Group();
  scene.add(root);

  // Abstract topographic relief inspired by Andean ridges (strictly artistic, no real geography)
  const geo = new THREE.PlaneGeometry(10, 7.5, 44, 34);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const ridge1 = Math.exp(-((x + 1.4) ** 2 * 0.28 + (z - 0.3) ** 2 * 0.14)) * 1.65;
    const ridge2 = Math.exp(-((x - 1.2) ** 2 * 0.35 + (z + 0.6) ** 2 * 0.18)) * 1.25;
    const wave = Math.sin(x * 0.9) * Math.cos(z * 0.8) * 0.22;
    pos.setY(i, ridge1 + ridge2 + wave - 0.4);
  }
  geo.computeVertexNormals();

  const terrainMat = new THREE.MeshStandardMaterial({
    color: 0x142436,
    roughness: 0.84,
    metalness: 0.12,
    flatShading: true,
  });
  const terrain = new THREE.Mesh(geo, terrainMat);
  root.add(terrain);

  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x326d93,
    wireframe: true,
    transparent: true,
    opacity: 0.42,
  });
  const wireOverlay = new THREE.Mesh(geo.clone(), wireMat);
  wireOverlay.position.y = 0.015;
  root.add(wireOverlay);

  // Geometric datum planes & abstract OSRF rings
  const ringGroup = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const ringGeo = new THREE.TorusGeometry(2.1 + i * 0.85, 0.022, 8, 72);
    ringGeo.rotateX(Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: i === 0 ? 0x83b8d8 : 0x326d93,
      transparent: true,
      opacity: 0.65 - i * 0.15,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 1.4 + i * 0.35;
    ringGroup.add(ring);
  }
  root.add(ringGroup);

  // Closing convergence arcs (activated when unified = true in Sc28)
  const arcGroup = new THREE.Group();
  const arcA = new THREE.Mesh(
    new THREE.TorusGeometry(1.5, 0.035, 10, 48, Math.PI),
    new THREE.MeshBasicMaterial({ color: 0x83b8d8 }),
  );
  arcA.position.set(-1.3, 1.85, 0);
  const arcB = new THREE.Mesh(
    new THREE.TorusGeometry(1.5, 0.035, 10, 48, Math.PI),
    new THREE.MeshBasicMaterial({ color: 0xa5b9ca }),
  );
  arcB.position.set(1.3, 1.85, 0);
  arcB.rotation.z = Math.PI;
  arcGroup.add(arcA, arcB);
  arcGroup.visible = false;
  root.add(arcGroup);

  return {
    applyState(state) {
      const unified = Boolean(state.unified);
      const progress = typeof state.progress === 'number' ? state.progress : 1;
      arcGroup.visible = unified;
      keyLight.intensity = 0.7 + progress * 1.7;
      wireMat.opacity = 0.15 + progress * 0.32;
    },
    update(elapsed, _dt, state) {
      const reduced = Boolean(state.reducedMotion);
      if (reduced) return;
      root.rotation.y = Math.sin(elapsed * 0.16) * 0.14;
      ringGroup.rotation.y = elapsed * 0.12;
      if (arcGroup.visible) {
        arcGroup.rotation.y = -elapsed * 0.18;
      }
    },
  };
};
