import gsap from 'gsap';
import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import {
  createArchitecturalCompound,
  createGenericUavAssembly,
  createParticleField,
  createRfWaveField,
  createSoftGlowTexture,
  setupStudioLighting,
} from '../shared/builders';

export const osrfCorePresets: CameraPreset[] = [
  { id: 'core', radius: 13.4, theta: 0.0, phi: 1.18, target: [0, 0.45, -0.35] },
  { id: 'radar', radius: 9.8, theta: -0.26, phi: 1.12, target: [-3.4, 0.35, 0.2] },
  { id: 'rf', radius: 9.6, theta: 0.0, phi: 1.1, target: [0, 1.55, -2.0] },
  { id: 'uav', radius: 9.8, theta: 0.26, phi: 1.12, target: [3.4, 0.35, 0.2] },
];

export const buildOsrfCoreWorld: WorldBuilder = (scene, THREE_NS) => {
  setupStudioLighting(scene, THREE_NS, { fogDensity: 0.032, shadowBounds: 12 });

  const coreLight = new THREE_NS.PointLight(0x83B8D8, 2.5, 18);
  coreLight.position.set(0, 0.4, 2.0);
  scene.add(coreLight);

  // Núcleo central OSRF + IA
  const centerGroup = new THREE_NS.Group();
  centerGroup.position.set(0, 0.15, 0.35);
  centerGroup.userData.selectId = 'core';

  const innerCoreMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x1F5682,
    emissive: 0x133B5C,
    emissiveIntensity: 0.9,
    roughness: 0.16,
    metalness: 0.72,
    clearcoat: 0.9,
    flatShading: true,
  });
  const innerCore = new THREE_NS.Mesh(new THREE_NS.OctahedronGeometry(1.06, 2), innerCoreMat);
  innerCore.userData.selectId = 'core';
  centerGroup.add(innerCore);

  const aiGeodesic = new THREE_NS.LineSegments(
    new THREE_NS.WireframeGeometry(new THREE_NS.IcosahedronGeometry(1.52, 1)),
    new THREE_NS.LineBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.78 }),
  );
  centerGroup.add(aiGeodesic);

  const rings: THREE.Mesh[] = [];
  const ringData = [
    { r: 2.02, rx: 1.05, ry: 0.25, col: 0x83B8D8, op: 0.72 },
    { r: 2.42, rx: -0.72, ry: 0.52, col: 0x3185B9, op: 0.54 },
    { r: 2.82, rx: 0.34, ry: -0.78, col: 0xA6B4C3, op: 0.36 },
  ];
  for (const rd of ringData) {
    const mesh = new THREE_NS.Mesh(
      new THREE_NS.TorusGeometry(rd.r, 0.02, 12, 120),
      new THREE_NS.MeshBasicMaterial({ color: rd.col, transparent: true, opacity: rd.op }),
    );
    mesh.rotation.set(rd.rx, rd.ry, 0);
    centerGroup.add(mesh);
    rings.push(mesh);
  }

  const coreHit = new THREE_NS.Mesh(
    new THREE_NS.SphereGeometry(2.0, 16, 16),
    new THREE_NS.MeshBasicMaterial({ visible: false }),
  );
  coreHit.userData.selectId = 'core';
  centerGroup.add(coreHit);
  scene.add(centerGroup);

  // Satélite 1 (Izquierda): Etapa 01 — Radar pasivo y representación virtual 3D
  const radarNode = new THREE_NS.Group();
  radarNode.position.set(-4.4, 0.35, 0.4);
  radarNode.userData.selectId = 'radar';
  const radarMini = createArchitecturalCompound(THREE_NS, { detail: 'compact', selectId: 'radar' });
  radarMini.group.scale.setScalar(0.32);
  radarNode.add(radarMini.group);

  const radarBeaconRing = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.95, 0.018, 8, 48),
    new THREE_NS.MeshBasicMaterial({
      color: 0x83B8D8,
      transparent: true,
      opacity: 0.65,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    }),
  );
  radarBeaconRing.rotation.x = Math.PI / 2;
  radarBeaconRing.position.y = 0.72;
  radarNode.add(radarBeaconRing);

  const radarHit = new THREE_NS.Mesh(
    new THREE_NS.SphereGeometry(1.75, 14, 14),
    new THREE_NS.MeshBasicMaterial({ visible: false }),
  );
  radarHit.userData.selectId = 'radar';
  radarNode.add(radarHit);
  scene.add(radarNode);

  // Satélite 2 (Centro-fondo elevado): Etapa 02 — Radiofrecuencia
  const rfNode = new THREE_NS.Group();
  rfNode.position.set(0, 1.95, -2.8);
  rfNode.userData.selectId = 'rf';
  const rfMini = createRfWaveField(THREE_NS, { compact: true });
  rfMini.group.scale.setScalar(0.36);
  rfNode.add(rfMini.group);

  const rfHit = new THREE_NS.Mesh(
    new THREE_NS.SphereGeometry(1.65, 14, 14),
    new THREE_NS.MeshBasicMaterial({ visible: false }),
  );
  rfHit.userData.selectId = 'rf';
  rfNode.add(rfHit);
  scene.add(rfNode);

  // Satélite 3 (Derecha): Etapa 03 — Plataformas UAV
  const uavNode = new THREE_NS.Group();
  uavNode.position.set(4.4, 0.35, 0.4);
  uavNode.userData.selectId = 'uav';
  const uavMini = createGenericUavAssembly(THREE_NS);
  uavMini.group.scale.setScalar(0.42);
  uavNode.add(uavMini.group);

  const uavHit = new THREE_NS.Mesh(
    new THREE_NS.SphereGeometry(1.75, 14, 14),
    new THREE_NS.MeshBasicMaterial({ visible: false }),
  );
  uavHit.userData.selectId = 'uav';
  uavNode.add(uavHit);
  scene.add(uavNode);

  // Tres puentes curvos desde el núcleo hacia las tres etapas de OSRF SHIELD
  const bridges: {
    id: 'radar' | 'rf' | 'uav';
    curve: THREE.CatmullRomCurve3;
    mat: THREE.MeshBasicMaterial;
    pulses: THREE.Sprite[];
  }[] = [];

  const pulseTex = createSoftGlowTexture(THREE_NS);
  const pulseMat = new THREE_NS.SpriteMaterial({
    map: pulseTex,
    color: 0xF4F6F8,
    transparent: true,
    opacity: 0.92,
    blending: THREE_NS.AdditiveBlending,
  });

  const bridgeSpecs: { id: 'radar' | 'rf' | 'uav'; pts: THREE.Vector3[] }[] = [
    {
      id: 'radar',
      pts: [
        new THREE_NS.Vector3(-1.25, 0.2, 0.35),
        new THREE_NS.Vector3(-2.75, 0.92, 0.72),
        new THREE_NS.Vector3(-4.2, 0.42, 0.42),
      ],
    },
    {
      id: 'rf',
      pts: [
        new THREE_NS.Vector3(0, 1.15, 0.1),
        new THREE_NS.Vector3(0, 1.98, -1.05),
        new THREE_NS.Vector3(0, 1.98, -2.55),
      ],
    },
    {
      id: 'uav',
      pts: [
        new THREE_NS.Vector3(1.25, 0.2, 0.35),
        new THREE_NS.Vector3(2.75, 0.92, 0.72),
        new THREE_NS.Vector3(4.2, 0.42, 0.42),
      ],
    },
  ];

  for (const bs of bridgeSpecs) {
    const curve = new THREE_NS.CatmullRomCurve3(bs.pts);
    const mat = new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.72 });
    scene.add(new THREE_NS.Mesh(new THREE_NS.TubeGeometry(curve, 56, 0.024, 10, false), mat));
    const pulses: THREE.Sprite[] = [];
    for (let p = 0; p < 3; p++) {
      const sp = new THREE_NS.Sprite(pulseMat);
      sp.scale.setScalar(0.3);
      scene.add(sp);
      pulses.push(sp);
    }
    bridges.push({ id: bs.id, curve, mat, pulses });
  }

  const ambientParticles = createParticleField(THREE_NS, 200, 3.0, 11.8, 0x83B8D8, 0.13);
  scene.add(ambientParticles);

  const nodeMap = { radar: radarNode, rf: rfNode, uav: uavNode };

  return {
    getInteractiveObjects: () => [coreHit, radarHit, rfHit, uavHit],
    applyState(state, reduced) {
      const focus = String(state.focusId ?? 'core');
      const dur = reduced ? 0 : 0.45;

      const coreScale = focus === 'core' ? 1.06 : 0.92;
      gsap.to(centerGroup.scale, { x: coreScale, y: coreScale, z: coreScale, duration: dur, ease: 'power3.out' });

      (['radar', 'rf', 'uav'] as const).forEach((key) => {
        const s = focus === key ? 1.2 : focus === 'core' ? 1.0 : 0.9;
        gsap.to(nodeMap[key].scale, { x: s, y: s, z: s, duration: dur, ease: 'power3.out' });
      });

      for (const b of bridges) {
        b.mat.opacity = focus === 'core' || focus === b.id ? 0.85 : 0.25;
      }
    },
    update(elapsed) {
      const pulse = 1 + Math.sin(elapsed * 2.1) * 0.032;
      innerCore.scale.setScalar(pulse);
      innerCore.rotation.y = elapsed * 0.22;
      aiGeodesic.rotation.y = -elapsed * 0.14;
      aiGeodesic.rotation.x = Math.sin(elapsed * 0.4) * 0.18;

      rings[0].rotation.z = elapsed * 0.18;
      rings[1].rotation.z = -elapsed * 0.13;
      rings[2].rotation.y = elapsed * 0.1;

      radarMini.animate(elapsed);
      radarMini.group.rotation.y = elapsed * 0.18;
      const waveCycle = (elapsed * 0.55) % 1;
      radarBeaconRing.scale.setScalar(0.55 + waveCycle * 1.15);
      (radarBeaconRing.material as THREE.MeshBasicMaterial).opacity = 0.72 * (1 - waveCycle);

      rfMini.animate(elapsed);
      uavMini.animate(elapsed);
      uavMini.group.rotation.y = -0.35 + Math.sin(elapsed * 0.45) * 0.25;

      for (const b of bridges) {
        for (let i = 0; i < b.pulses.length; i++) {
          const u = (elapsed * 0.34 + i / b.pulses.length) % 1;
          b.pulses[i].position.copy(b.curve.getPointAt(u));
        }
      }
      ambientParticles.rotation.y = elapsed * 0.02;
    },
    dispose() {
      pulseTex.dispose();
      gsap.killTweensOf([centerGroup.scale, radarNode.scale, rfNode.scale, uavNode.scale]);
    },
  };
};
