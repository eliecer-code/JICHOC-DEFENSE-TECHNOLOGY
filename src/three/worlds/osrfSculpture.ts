import type { CameraPreset, WorldBuilder } from '../types';
import type * as THREE from 'three';

export const osrfPresets: CameraPreset[] = [
  { id: 'sculpt', label: 'Isométrica', radius: 11.5, theta: 0.65, phi: 1.05, target: [0, 0.2, 0] },
  { id: 'front', label: 'Frontal', radius: 11, theta: 0.0, phi: 1.25, target: [0, 0.2, 0] },
  { id: 'zenith', label: 'Superior', radius: 12, theta: 0.1, phi: 0.3, target: [0, 0, 0] },
];

export const buildOsrfSculpture: WorldBuilder = (scene, THREE) => {
  scene.background = new THREE.Color('#070D16');

  scene.add(new THREE.HemisphereLight(0xa5d2ec, 0x0b1624, 1.4));
  const key = new THREE.DirectionalLight(0xf1f5f9, 2.3);
  key.position.set(5, 8, 6);
  scene.add(key);

  const root = new THREE.Group();
  scene.add(root);

  // Three switchable abstract representations (visual metaphor only)
  const topologyGroup = new THREE.Group();
  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.45, 0.34, 110, 18, 2, 3),
    new THREE.MeshStandardMaterial({ color: 0x326d93, roughness: 0.42, metalness: 0.28 }),
  );
  const knotWire = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.47, 0.35, 90, 12, 2, 3),
    new THREE.MeshBasicMaterial({ color: 0x83b8d8, wireframe: true, transparent: true, opacity: 0.35 }),
  );
  topologyGroup.add(knot, knotWire);

  const harmonicGroup = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(1.25 + i * 0.22, 0.035, 12, 64),
      new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0x83b8d8 : 0x326d93, roughness: 0.45 }),
    );
    torus.rotation.x = i * 0.42;
    torus.rotation.y = i * 0.35;
    harmonicGroup.add(torus);
  }

  const latticeGroup = new THREE.Group();
  const icosa = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.9, 1),
    new THREE.MeshStandardMaterial({ color: 0x142436, roughness: 0.5, flatShading: true }),
  );
  const icosaWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.94, 1),
    new THREE.MeshBasicMaterial({ color: 0x83b8d8, wireframe: true }),
  );
  latticeGroup.add(icosa, icosaWire);

  const coreGroup = new THREE.Group();
  coreGroup.add(topologyGroup, harmonicGroup, latticeGroup);
  root.add(coreGroup);

  // Bifurcation twin forms for Sc07
  const twinGroup = new THREE.Group();
  const shieldForm = new THREE.Mesh(
    new THREE.OctahedronGeometry(1.15, 1),
    new THREE.MeshStandardMaterial({ color: 0x326d93, roughness: 0.5, wireframe: false }),
  );
  shieldForm.position.set(-2.7, 0, 0);
  const intelForm = new THREE.Mesh(
    new THREE.DodecahedronGeometry(1.1, 0),
    new THREE.MeshStandardMaterial({ color: 0x83b8d8, roughness: 0.5 }),
  );
  intelForm.position.set(2.7, 0, 0);
  const bridge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 5.4, 8),
    new THREE.MeshBasicMaterial({ color: 0xa5b9ca }),
  );
  bridge.rotation.z = Math.PI / 2;
  twinGroup.add(shieldForm, intelForm, bridge);
  twinGroup.visible = false;
  root.add(twinGroup);

  // 6 clickable orbital concept nodes
  const conceptIds = ['matematicas', 'informacion', 'ia', 'patrones', 'visualizacion', 'investigacion'];
  const nodeMeshes: THREE.Mesh[] = [];
  const nodeGroup = new THREE.Group();
  conceptIds.forEach((id, idx) => {
    const angle = (idx / conceptIds.length) * Math.PI * 2;
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0xa5b9ca, roughness: 0.35 }),
    );
    node.position.set(Math.cos(angle) * 3.1, Math.sin(angle * 2) * 0.55, Math.sin(angle) * 3.1);
    node.userData = { id };
    nodeMeshes.push(node);
    nodeGroup.add(node);
  });
  root.add(nodeGroup);

  return {
    getInteractiveObjects: () => nodeMeshes,
    applyState(state) {
      const mode = String(state.visualMode ?? 'topology');
      const selected = String(state.selectedConcept ?? 'matematicas');
      const bifurcate = Boolean(state.bifurcate);

      coreGroup.visible = !bifurcate;
      nodeGroup.visible = !bifurcate;
      twinGroup.visible = bifurcate;

      topologyGroup.visible = mode === 'topology';
      harmonicGroup.visible = mode === 'harmonics';
      latticeGroup.visible = mode === 'lattice';

      nodeMeshes.forEach((mesh) => {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        const isSel = mesh.userData.id === selected;
        mat.color.setHex(isSel ? 0x83b8d8 : 0x4f6980);
        mat.emissive.setHex(isSel ? 0x326d93 : 0x000000);
        mesh.scale.setScalar(isSel ? 1.38 : 1);
      });
    },
    update(elapsed, _dt, state) {
      if (state.reducedMotion) return;
      coreGroup.rotation.y = elapsed * 0.22;
      harmonicGroup.rotation.x = elapsed * 0.14;
      nodeGroup.rotation.y = -elapsed * 0.08;
      if (twinGroup.visible) {
        shieldForm.rotation.y = elapsed * 0.25;
        intelForm.rotation.y = -elapsed * 0.25;
      }
    },
  };
};
