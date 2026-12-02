import gsap from 'gsap';
import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import {
  createArchitecturalCompound,
  createIntelligenceKnowledgeCluster,
  createParticleField,
  createSoftGlowTexture,
  setupStudioLighting,
} from '../shared/builders';

export const osrfCorePresets: CameraPreset[] = [
  { id: 'core', radius: 12.6, theta: 0.0, phi: 1.22, target: [0, 0.15, 0] },
  { id: 'shield', radius: 10.6, theta: -0.22, phi: 1.14, target: [-2.6, 0.35, 0] },
  { id: 'intelligence', radius: 10.6, theta: 0.22, phi: 1.14, target: [2.6, 0.35, 0] },
];

export const buildOsrfCoreWorld: WorldBuilder = (scene, THREE_NS) => {
  setupStudioLighting(scene, THREE_NS, { fogDensity: 0.036, shadowBounds: 12 });

  const coreLight = new THREE_NS.PointLight(0x83B8D8, 2.4, 16);
  coreLight.position.set(0, 0.3, 1.8);
  scene.add(coreLight);

  // Núcleo central OSRF + IA
  const centerGroup = new THREE_NS.Group();
  centerGroup.position.set(0, 0.2, 0);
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
  const innerCore = new THREE_NS.Mesh(new THREE_NS.OctahedronGeometry(1.12, 2), innerCoreMat);
  innerCore.userData.selectId = 'core';
  centerGroup.add(innerCore);

  const aiGeodesicMat = new THREE_NS.LineBasicMaterial({
    color: 0x83B8D8,
    transparent: true,
    opacity: 0.78,
  });
  const aiGeodesic = new THREE_NS.LineSegments(
    new THREE_NS.WireframeGeometry(new THREE_NS.IcosahedronGeometry(1.62, 1)),
    aiGeodesicMat,
  );
  centerGroup.add(aiGeodesic);

  const rings: THREE.Mesh[] = [];
  const ringData = [
    { r: 2.15, rx: 1.05, ry: 0.25, col: 0x83B8D8, op: 0.72 },
    { r: 2.55, rx: -0.72, ry: 0.52, col: 0x3185B9, op: 0.54 },
    { r: 2.95, rx: 0.34, ry: -0.78, col: 0xA6B4C3, op: 0.36 },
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
    new THREE_NS.SphereGeometry(2.3, 16, 16),
    new THREE_NS.MeshBasicMaterial({ visible: false }),
  );
  coreHit.userData.selectId = 'core';
  centerGroup.add(coreHit);
  scene.add(centerGroup);

  // Estructura secundaria izquierda: OSRF SHIELD
  const leftProduct = new THREE_NS.Group();
  leftProduct.position.set(-4.65, 0.45, 0);
  leftProduct.userData.selectId = 'shield';
  const shieldMini = createArchitecturalCompound(THREE_NS, { detail: 'compact', selectId: 'shield' });
  shieldMini.group.scale.setScalar(0.32);
  leftProduct.add(shieldMini.group);

  const leftHit = new THREE_NS.Mesh(
    new THREE_NS.SphereGeometry(1.9, 14, 14),
    new THREE_NS.MeshBasicMaterial({ visible: false }),
  );
  leftHit.userData.selectId = 'shield';
  leftProduct.add(leftHit);
  scene.add(leftProduct);

  // Estructura secundaria derecha: OSRF INTELLIGENCE
  const rightProduct = new THREE_NS.Group();
  rightProduct.position.set(4.65, 0.55, 0);
  rightProduct.userData.selectId = 'intelligence';
  const intelMini = createIntelligenceKnowledgeCluster(THREE_NS, { scale: 0.62, selectId: 'intelligence' });
  rightProduct.add(intelMini.group);

  const rightHit = new THREE_NS.Mesh(
    new THREE_NS.SphereGeometry(1.9, 14, 14),
    new THREE_NS.MeshBasicMaterial({ visible: false }),
  );
  rightHit.userData.selectId = 'intelligence';
  rightProduct.add(rightHit);
  scene.add(rightProduct);

  // Conexiones visuales curvas y pulsos viajeros hacia ambos productos
  const leftCurve = new THREE_NS.CatmullRomCurve3([
    new THREE_NS.Vector3(-1.35, 0.25, 0),
    new THREE_NS.Vector3(-2.9, 0.95, 0.65),
    new THREE_NS.Vector3(-4.4, 0.5, 0),
  ]);
  const rightCurve = new THREE_NS.CatmullRomCurve3([
    new THREE_NS.Vector3(1.35, 0.25, 0),
    new THREE_NS.Vector3(2.9, 0.95, 0.65),
    new THREE_NS.Vector3(4.4, 0.55, 0),
  ]);

  const leftBridgeMat = new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.72 });
  const rightBridgeMat = new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.72 });

  scene.add(new THREE_NS.Mesh(new THREE_NS.TubeGeometry(leftCurve, 64, 0.026, 10, false), leftBridgeMat));
  scene.add(new THREE_NS.Mesh(new THREE_NS.TubeGeometry(rightCurve, 64, 0.026, 10, false), rightBridgeMat));

  // Partículas en flujo continuo desde el núcleo hacia ambos productos
  const pulseTex = createSoftGlowTexture(THREE_NS);
  const pulseMat = new THREE_NS.SpriteMaterial({
    map: pulseTex,
    color: 0xF4F6F8,
    transparent: true,
    opacity: 0.92,
    blending: THREE_NS.AdditiveBlending,
  });
  const leftPulses: THREE.Sprite[] = [];
  const rightPulses: THREE.Sprite[] = [];
  for (let p = 0; p < 4; p++) {
    const spL = new THREE_NS.Sprite(pulseMat);
    spL.scale.setScalar(0.32);
    scene.add(spL);
    leftPulses.push(spL);

    const spR = new THREE_NS.Sprite(pulseMat);
    spR.scale.setScalar(0.32);
    scene.add(spR);
    rightPulses.push(spR);
  }

  const ambientParticles = createParticleField(THREE_NS, 200, 3.0, 11.5, 0x83B8D8, 0.13);
  scene.add(ambientParticles);

  return {
    getInteractiveObjects: () => [coreHit, leftHit, rightHit],
    applyState(state, reduced) {
      const focus = String(state.focusId ?? 'core');
      const dur = reduced ? 0 : 0.45;

      gsap.to(centerGroup.scale, {
        x: focus === 'core' ? 1.06 : 0.92,
        y: focus === 'core' ? 1.06 : 0.92,
        z: focus === 'core' ? 1.06 : 0.92,
        duration: dur,
        ease: 'power3.out',
      });
      gsap.to(leftProduct.scale, {
        x: focus === 'shield' ? 1.24 : 1,
        y: focus === 'shield' ? 1.24 : 1,
        z: focus === 'shield' ? 1.24 : 1,
        duration: dur,
        ease: 'power3.out',
      });
      gsap.to(rightProduct.scale, {
        x: focus === 'intelligence' ? 1.24 : 1,
        y: focus === 'intelligence' ? 1.24 : 1,
        z: focus === 'intelligence' ? 1.24 : 1,
        duration: dur,
        ease: 'power3.out',
      });
      leftBridgeMat.opacity = focus === 'intelligence' ? 0.32 : 0.82;
      rightBridgeMat.opacity = focus === 'shield' ? 0.32 : 0.82;
    },
    update(elapsed) {
      const pulse = 1 + Math.sin(elapsed * 2.1) * 0.035;
      innerCore.scale.setScalar(pulse);
      innerCore.rotation.y = elapsed * 0.22;
      aiGeodesic.rotation.y = -elapsed * 0.14;
      aiGeodesic.rotation.x = Math.sin(elapsed * 0.4) * 0.18;

      rings[0].rotation.z = elapsed * 0.18;
      rings[1].rotation.z = -elapsed * 0.13;
      rings[2].rotation.y = elapsed * 0.1;

      shieldMini.animate(elapsed);
      shieldMini.group.rotation.y = elapsed * 0.2;
      intelMini.animate(elapsed);

      for (let i = 0; i < 4; i++) {
        const u = (elapsed * 0.32 + i * 0.25) % 1;
        leftPulses[i].position.copy(leftCurve.getPointAt(u));
        rightPulses[i].position.copy(rightCurve.getPointAt(u));
      }
      ambientParticles.rotation.y = elapsed * 0.02;
    },
    dispose() {
      pulseTex.dispose();
      gsap.killTweensOf([centerGroup.scale, leftProduct.scale, rightProduct.scale]);
    },
  };
};
