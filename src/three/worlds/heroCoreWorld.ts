import gsap from 'gsap';
import type * as THREE_NS from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import { createParticleField, setupStudioLighting } from '../shared/builders';

export const heroCorePresets: CameraPreset[] = [
  { id: 'hero', radius: 11.4, theta: 0.34, phi: 1.18, target: [-1.15, 0.15, 0] },
  { id: 'engage', radius: 8.6, theta: 0.18, phi: 1.12, target: [0.4, 0.15, 0] },
];

export const buildHeroCoreWorld: WorldBuilder = (scene, THREE) => {
  setupStudioLighting(scene, THREE, { fogDensity: 0.038 });

  const composition = new THREE.Group();
  composition.position.set(1.55, 0.15, 0);
  scene.add(composition);

  // Núcleo geométrico metálico facetado de OSRF SHIELD
  const coreGroup = new THREE.Group();
  const innerMat = new THREE.MeshPhysicalMaterial({
    color: 0x193856,
    emissive: 0x0E2A45,
    emissiveIntensity: 0.72,
    roughness: 0.18,
    metalness: 0.82,
    clearcoat: 0.9,
    flatShading: true,
  });
  const innerCore = new THREE.Mesh(new THREE.IcosahedronGeometry(1.18, 1), innerMat);
  innerCore.castShadow = true;
  coreGroup.add(innerCore);

  const outerLattice = new THREE.LineSegments(
    new THREE.WireframeGeometry(new THREE.DodecahedronGeometry(1.58, 1)),
    new THREE.LineBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.62 }),
  );
  coreGroup.add(outerLattice);
  composition.add(coreGroup);

  // Superficies curvas esculturales alrededor del núcleo
  const curvedShells: THREE_NS.Mesh[] = [];
  for (let s = 0; s < 3; s++) {
    const shellGeo = new THREE.CylinderGeometry(
      2.05 + s * 0.36,
      2.05 + s * 0.36,
      0.34 - s * 0.06,
      64,
      1,
      true,
      s * 1.9,
      Math.PI * 0.78,
    );
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: s === 1 ? 0x3185B9 : 0x18324C,
      emissive: 0x0E243B,
      emissiveIntensity: 0.4,
      roughness: 0.22,
      metalness: 0.76,
      clearcoat: 0.7,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.84 - s * 0.12,
    });
    const shell = new THREE.Mesh(shellGeo, shellMat);
    shell.rotation.set(0.42 + s * 0.35, s * 1.1, -0.28 + s * 0.22);
    composition.add(shell);
    curvedShells.push(shell);
  }

  // Anillos orbitales de precisión y horizonte radar perimetral
  const rings: THREE_NS.Mesh[] = [];
  const ringSpecs = [
    { r: 2.55, tube: 0.022, rx: 1.08, ry: 0.24, col: 0x83B8D8, op: 0.78 },
    { r: 3.15, tube: 0.016, rx: -0.74, ry: 0.62, col: 0x3185B9, op: 0.58 },
    { r: 3.85, tube: 0.014, rx: 0.38, ry: -0.82, col: 0xA6B4C3, op: 0.38 },
    { r: 4.55, tube: 0.01, rx: Math.PI / 2, ry: 0, col: 0x83B8D8, op: 0.3 },
  ];
  for (const rs of ringSpecs) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(rs.r, rs.tube, 12, 128),
      new THREE.MeshBasicMaterial({ color: rs.col, transparent: true, opacity: rs.op }),
    );
    ring.rotation.set(rs.rx, rs.ry, 0);
    composition.add(ring);
    rings.push(ring);
  }

  // Arco de barrido radar orbital sutil (identidad OSRF SHIELD)
  const radarSweep = new THREE.Mesh(
    new THREE.RingGeometry(1.72, 4.52, 48, 1, 0, Math.PI * 0.32),
    new THREE.MeshBasicMaterial({
      color: 0x83B8D8,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  radarSweep.rotation.x = -Math.PI / 2;
  radarSweep.position.y = -0.18;
  composition.add(radarSweep);

  // Tres nodos orbitales de cobertura perimetral a distintas alturas con trazas tenues
  const orbitNodeSpecs = [
    { rx: 3.25, rz: 2.55, yBase: 0.65, speed: 0.36, phase: 0.2, color: 0x83B8D8 },
    { rx: 3.95, rz: 3.1, yBase: -0.42, speed: -0.27, phase: 2.3, color: 0xC8DDF0 },
    { rx: 4.45, rz: 3.45, yBase: 0.18, speed: 0.22, phase: 4.4, color: 0x3185B9 },
  ];
  const nodeGeo = new THREE.OctahedronGeometry(0.18, 0);
  const nodeRingGeo = new THREE.TorusGeometry(0.32, 0.012, 8, 28);
  const perimeterNodes: { group: THREE_NS.Group; spec: (typeof orbitNodeSpecs)[number] }[] = [];

  for (const spec of orbitNodeSpecs) {
    const tracePts: THREE_NS.Vector3[] = [];
    for (let i = 0; i <= 72; i++) {
      const u = (i / 72) * Math.PI * 2;
      tracePts.push(new THREE.Vector3(Math.cos(u) * spec.rx, spec.yBase + Math.sin(u * 2) * 0.16, Math.sin(u) * spec.rz));
    }
    composition.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(tracePts),
        new THREE.LineBasicMaterial({ color: spec.color, transparent: true, opacity: 0.3 }),
      ),
    );

    const nodeGroup = new THREE.Group();
    const core = new THREE.Mesh(
      nodeGeo,
      new THREE.MeshPhysicalMaterial({
        color: spec.color,
        emissive: 0x3185B9,
        emissiveIntensity: 0.85,
        roughness: 0.15,
        metalness: 0.7,
      }),
    );
    const halo = new THREE.Mesh(
      nodeRingGeo,
      new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: 0.65 }),
    );
    halo.rotation.x = Math.PI / 2;
    nodeGroup.add(core, halo);
    nodeGroup.position.set(Math.cos(spec.phase) * spec.rx, spec.yBase, Math.sin(spec.phase) * spec.rz);
    composition.add(nodeGroup);
    perimeterNodes.push({ group: nodeGroup, spec });
  }

  // Partículas ambientales
  const particles = createParticleField(THREE, 260, 2.8, 10.5, 0x83B8D8, 0.15);
  composition.add(particles);

  let engaging = false;

  return {
    applyState(state, reduced) {
      const wantEngage = Boolean(state.engage);
      if (wantEngage && !engaging) {
        engaging = true;
        if (reduced) return;
        gsap.to(composition.position, { x: 0, duration: 0.44, ease: 'power3.inOut' });
        gsap.to(coreGroup.scale, { x: 1.08, y: 1.08, z: 1.08, duration: 0.44, ease: 'power3.out' });
      }
    },
    update(elapsed) {
      coreGroup.rotation.y = elapsed * 0.16;
      coreGroup.rotation.x = Math.sin(elapsed * 0.32) * 0.12;
      outerLattice.rotation.z = -elapsed * 0.1;
      radarSweep.rotation.z = -elapsed * 0.72;

      curvedShells.forEach((sh, i) => {
        sh.rotation.y += (i % 2 === 0 ? 1 : -1) * 0.0024;
      });
      rings.forEach((rg, i) => {
        if (i < 3) rg.rotation.z = elapsed * (i % 2 === 0 ? 0.12 : -0.09);
      });
      perimeterNodes.forEach(({ group, spec }) => {
        const a = elapsed * spec.speed + spec.phase;
        group.position.set(
          Math.cos(a) * spec.rx,
          spec.yBase + Math.sin(a * 2) * 0.16,
          Math.sin(a) * spec.rz,
        );
        group.rotation.y = elapsed * 0.9;
      });
      particles.rotation.y = elapsed * 0.025;
    },
    dispose() {
      gsap.killTweensOf([composition.position, coreGroup.scale]);
    },
  };
};
