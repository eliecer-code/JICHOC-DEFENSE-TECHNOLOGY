import gsap from 'gsap';
import type * as THREE_NS from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import { createParticleField, setupStudioLighting } from '../shared/builders';

export const heroCorePresets: CameraPreset[] = [
  { id: 'hero', radius: 11.4, theta: 0.34, phi: 1.18, target: [-1.15, 0.15, 0] },
  { id: 'bifurcate', radius: 13.2, theta: 0.0, phi: 1.12, target: [0, 0.15, 0] },
];

export const buildHeroCoreWorld: WorldBuilder = (scene, THREE) => {
  setupStudioLighting(scene, THREE, { fogDensity: 0.038 });

  const composition = new THREE.Group();
  composition.position.set(1.55, 0.15, 0);
  scene.add(composition);

  // Núcleo geométrico metálico facetado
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

  // Anillos orbitales de precisión
  const rings: THREE_NS.Mesh[] = [];
  const ringSpecs = [
    { r: 2.55, tube: 0.022, rx: 1.08, ry: 0.24, col: 0x83B8D8, op: 0.78 },
    { r: 3.15, tube: 0.016, rx: -0.74, ry: 0.62, col: 0x3185B9, op: 0.58 },
    { r: 3.85, tube: 0.014, rx: 0.38, ry: -0.82, col: 0xA6B4C3, op: 0.38 },
    { r: 4.55, tube: 0.01, rx: 1.42, ry: 0.12, col: 0x83B8D8, op: 0.28 },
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

  // Líneas tridimensionales espaciales y dos satélites que prefiguran los dos productos
  const twinSatellites: THREE_NS.Group[] = [];
  for (let k = 0; k < 2; k++) {
    const dir = k === 0 ? -1 : 1;
    const curvePts: THREE_NS.Vector3[] = [];
    for (let i = 0; i <= 80; i++) {
      const u = (i / 80) * Math.PI * 2;
      const rad = 3.45 + k * 0.7;
      curvePts.push(
        new THREE.Vector3(
          Math.cos(u) * rad * 1.18,
          Math.sin(u * 2 + k * 1.5) * 0.65,
          Math.sin(u) * rad * 0.78,
        ),
      );
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(curvePts);
    composition.add(
      new THREE.Line(
        lineGeo,
        new THREE.LineBasicMaterial({
          color: k === 0 ? 0x83B8D8 : 0x3185B9,
          transparent: true,
          opacity: 0.45,
        }),
      ),
    );

    const sat = new THREE.Group();
    sat.position.set(dir * 2.55, k === 0 ? 0.45 : -0.45, k === 0 ? 0.8 : -0.6);
    const satMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.MeshPhysicalMaterial({
        color: 0x83B8D8,
        emissive: 0x3185B9,
        emissiveIntensity: 0.9,
        roughness: 0.15,
        metalness: 0.7,
      }),
    );
    sat.add(satMesh);
    composition.add(sat);
    twinSatellites.push(sat);
  }

  // Partículas ambientales
  const particles = createParticleField(THREE, 260, 2.8, 10.5, 0x83B8D8, 0.15);
  composition.add(particles);

  let bifurcating = false;

  return {
    applyState(state, reduced) {
      const wantBifurcate = Boolean(state.bifurcate);
      if (wantBifurcate && !bifurcating) {
        bifurcating = true;
        if (reduced) return;
        gsap.to(composition.position, { x: 0, duration: 0.46, ease: 'power3.inOut' });
        gsap.to(coreGroup.scale, { x: 0.72, y: 0.72, z: 0.72, duration: 0.46, ease: 'power3.inOut' });
        gsap.to(twinSatellites[0].position, { x: -3.6, y: 0.2, z: 0, duration: 0.46, ease: 'power3.out' });
        gsap.to(twinSatellites[1].position, { x: 3.6, y: 0.2, z: 0, duration: 0.46, ease: 'power3.out' });
        gsap.to(twinSatellites[0].scale, { x: 1.9, y: 1.9, z: 1.9, duration: 0.46, ease: 'power3.out' });
        gsap.to(twinSatellites[1].scale, { x: 1.9, y: 1.9, z: 1.9, duration: 0.46, ease: 'power3.out' });
      }
    },
    update(elapsed) {
      coreGroup.rotation.y = elapsed * 0.16;
      coreGroup.rotation.x = Math.sin(elapsed * 0.32) * 0.12;
      outerLattice.rotation.z = -elapsed * 0.1;

      curvedShells.forEach((sh, i) => {
        sh.rotation.y += (i % 2 === 0 ? 1 : -1) * 0.0024;
      });
      rings.forEach((rg, i) => {
        rg.rotation.z = elapsed * (i % 2 === 0 ? 0.12 : -0.09);
      });
      if (!bifurcating) {
        twinSatellites.forEach((sat, idx) => {
          const a = elapsed * 0.32 + idx * Math.PI;
          sat.position.set(Math.cos(a) * 2.9, Math.sin(a * 1.5) * 0.65, Math.sin(a) * 2.1);
          sat.rotation.y = elapsed * 0.8;
        });
      }
      particles.rotation.y = elapsed * 0.025;
    },
    dispose() {
      gsap.killTweensOf([
        composition.position,
        coreGroup.scale,
        twinSatellites[0].position,
        twinSatellites[1].position,
        twinSatellites[0].scale,
        twinSatellites[1].scale,
      ]);
    },
  };
};
