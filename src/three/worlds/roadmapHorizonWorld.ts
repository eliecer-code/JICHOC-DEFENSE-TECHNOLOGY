import gsap from 'gsap';
import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import { createParticleField, setupStudioLighting } from '../shared/builders';

export const roadmapHorizonPresets: CameraPreset[] = [
  { id: 'phase-1', radius: 10.6, theta: 0.32, phi: 1.08, target: [-4.2, 0.1, 0] },
  { id: 'phase-2', radius: 10.6, theta: 0.16, phi: 1.06, target: [-1.4, 0.55, 0] },
  { id: 'phase-3', radius: 10.6, theta: -0.14, phi: 1.04, target: [1.4, 1.05, 0] },
  { id: 'phase-4', radius: 10.8, theta: -0.32, phi: 1.02, target: [4.2, 1.55, 0] },
];

export const buildRoadmapHorizonWorld: WorldBuilder = (scene, THREE_NS) => {
  setupStudioLighting(scene, THREE_NS, { fogDensity: 0.024, shadowBounds: 14 });

  const root = new THREE_NS.Group();
  scene.add(root);

  const deckMat = new THREE_NS.MeshStandardMaterial({
    color: 0x0D1B2E,
    roughness: 0.5,
    metalness: 0.45,
  });
  const stepPositions = [
    new THREE_NS.Vector3(-4.2, -0.75, 0),
    new THREE_NS.Vector3(-1.4, -0.25, 0),
    new THREE_NS.Vector3(1.4, 0.25, 0),
    new THREE_NS.Vector3(4.2, 0.78, 0),
  ];

  // Curva luminosa ascendente conectando las 4 fases tecnológicas
  const spineCurve = new THREE_NS.CatmullRomCurve3(
    stepPositions.map((p) => p.clone().add(new THREE_NS.Vector3(0, 0.14, 0))),
  );
  const spineTube = new THREE_NS.Mesh(
    new THREE_NS.TubeGeometry(spineCurve, 64, 0.04, 10, false),
    new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.72 }),
  );
  root.add(spineTube);

  const pulseSphere = new THREE_NS.Mesh(
    new THREE_NS.SphereGeometry(0.13, 14, 14),
    new THREE_NS.MeshBasicMaterial({ color: 0xF4F6F8 }),
  );
  root.add(pulseSphere);

  interface MilestoneSculpture {
    id: 'phase-1' | 'phase-2' | 'phase-3' | 'phase-4';
    group: THREE.Group;
    monument: THREE.Object3D;
    ringMat: THREE.MeshBasicMaterial;
    beaconMat: THREE.MeshPhysicalMaterial;
  }

  const milestones: MilestoneSculpture[] = [];
  const baseCylinderGeo = new THREE_NS.CylinderGeometry(1.02, 1.16, 0.22, 36);
  const haloRingGeo = new THREE_NS.TorusGeometry(1.08, 0.022, 10, 64);

  const phaseIds: MilestoneSculpture['id'][] = ['phase-1', 'phase-2', 'phase-3', 'phase-4'];

  stepPositions.forEach((pos, idx) => {
    const mGroup = new THREE_NS.Group();
    mGroup.position.copy(pos);

    const plinth = new THREE_NS.Mesh(baseCylinderGeo, deckMat);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    mGroup.add(plinth);

    const ringMat = new THREE_NS.MeshBasicMaterial({
      color: idx === 0 ? 0x83B8D8 : 0x3185B9,
      transparent: true,
      opacity: idx === 0 ? 0.92 : 0.45,
    });
    const ring = new THREE_NS.Mesh(haloRingGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.13;
    mGroup.add(ring);

    const beaconMat = new THREE_NS.MeshPhysicalMaterial({
      color: 0x266A99,
      emissive: 0x16466B,
      emissiveIntensity: idx === 0 ? 1.2 : 0.48,
      roughness: 0.14,
      metalness: 0.62,
      clearcoat: 0.9,
    });

    // Escultura simbólica de cada fase de maduración
    const monument = new THREE_NS.Group();
    monument.position.y = 0.88;
    if (idx === 0) {
      // Fase 01: bloque cristalino + núcleo OSRF
      monument.add(new THREE_NS.Mesh(new THREE_NS.OctahedronGeometry(0.62, 1), beaconMat));
      monument.add(
        new THREE_NS.LineSegments(
          new THREE_NS.WireframeGeometry(new THREE_NS.BoxGeometry(1.05, 0.72, 1.05)),
          new THREE_NS.LineBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.7 }),
        ),
      );
    } else if (idx === 1) {
      // Fase 02: toroide RF + estructura poliédrica analítica
      const t = new THREE_NS.Mesh(new THREE_NS.TorusKnotGeometry(0.42, 0.08, 64, 12), beaconMat);
      monument.add(t);
    } else if (idx === 2) {
      // Fase 03: estructura multicapa 4D + anillos aéreos
      const layerGeo = new THREE_NS.BoxGeometry(0.95, 0.11, 0.95);
      for (let l = -1; l <= 1; l++) {
        const layer = new THREE_NS.Mesh(layerGeo, beaconMat);
        layer.position.y = l * 0.28;
        layer.rotation.y = l * 0.22;
        monument.add(layer);
      }
    } else {
      // Fase 04: complejo integrado Technology Center (cúpula geodésica + núcleo)
      monument.add(new THREE_NS.Mesh(new THREE_NS.IcosahedronGeometry(0.68, 2), beaconMat));
      const outerCage = new THREE_NS.Mesh(
        new THREE_NS.TorusGeometry(0.92, 0.025, 10, 48),
        new THREE_NS.MeshBasicMaterial({ color: 0xF4F6F8, transparent: true, opacity: 0.8 }),
      );
      monument.add(outerCage);
    }

    mGroup.add(monument);
    root.add(mGroup);
    milestones.push({ id: phaseIds[idx], group: mGroup, monument, ringMat, beaconMat });
  });

  // Base horizontal extendida con retícula de referencia
  const grid = new THREE_NS.GridHelper(16, 24, 0x3185B9, 0x102033);
  grid.position.y = -1.25;
  root.add(grid);

  const particles = createParticleField(THREE_NS, 180, 4.5, 14.5, 0x83B8D8, 0.1);
  scene.add(particles);

  let activeIdx = 0;

  return {
    applyState(state, reduced) {
      const nextId = (state.phaseId as MilestoneSculpture['id']) ?? 'phase-1';
      activeIdx = Math.max(0, milestones.findIndex((m) => m.id === nextId));

      milestones.forEach((m, i) => {
        const isCurrent = i === activeIdx;
        const targetGlow = isCurrent ? 1.35 : i < activeIdx ? 0.72 : 0.35;
        const targetRing = isCurrent ? 0.96 : 0.38;
        const targetScale = isCurrent ? 1.14 : 0.95;

        if (reduced) {
          m.beaconMat.emissiveIntensity = targetGlow;
          m.ringMat.opacity = targetRing;
          m.monument.scale.setScalar(targetScale);
        } else {
          gsap.to(m.beaconMat, { emissiveIntensity: targetGlow, duration: 0.4, ease: 'power2.out' });
          gsap.to(m.ringMat, { opacity: targetRing, duration: 0.4, ease: 'power2.out' });
          gsap.to(m.monument.scale, { x: targetScale, y: targetScale, z: targetScale, duration: 0.45, ease: 'power3.out' });
        }
      });
    },
    update(elapsed) {
      milestones.forEach((m, i) => {
        m.monument.rotation.y = elapsed * (i === activeIdx ? 0.45 : 0.2) + i * 0.6;
        m.monument.position.y = 0.88 + Math.sin(elapsed * 1.4 + i) * 0.06;
      });
      const progress = (elapsed * 0.16) % 1;
      spineCurve.getPointAt(progress, pulseSphere.position);
      particles.rotation.y = elapsed * 0.014;
    },
    dispose() {
      milestones.forEach((m) => {
        gsap.killTweensOf(m.beaconMat);
        gsap.killTweensOf(m.ringMat);
        gsap.killTweensOf(m.monument.scale);
      });
    },
  };
};
