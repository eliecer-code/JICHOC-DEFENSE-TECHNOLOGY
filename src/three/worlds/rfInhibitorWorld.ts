import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import { createParticleField, setupStudioLighting } from '../shared/builders';

export const rfInhibitorPresets: CameraPreset[] = [
  { id: 'tactical', radius: 10.6, theta: 0.08, phi: 1.34, target: [-0.15, 0.18, 0] },
  { id: 'operator', radius: 6.2, theta: -0.34, phi: 1.24, target: [2.55, 0.25, 0.22] },
  { id: 'drones', radius: 6.8, theta: 0.42, phi: 1.18, target: [-2.75, 0.25, 0.2] },
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

function createRfBeamGradientTexture(THREE_NS: typeof import('three')): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // v=0 (bottom, muzzle) -> v=1 (top, far dissipation)
    const grad = ctx.createLinearGradient(0, canvas.height, 0, 0);
    grad.addColorStop(0.0, 'rgba(244, 246, 248, 0.95)');
    grad.addColorStop(0.16, 'rgba(179, 217, 238, 0.72)');
    grad.addColorStop(0.55, 'rgba(131, 184, 216, 0.34)');
    grad.addColorStop(0.85, 'rgba(49, 133, 185, 0.12)');
    grad.addColorStop(1.0, 'rgba(49, 133, 185, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  const tex = new THREE_NS.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Escena conceptual de tecnología de radiofrecuencia: operador de pie a la derecha
 * manipulando un inhibidor portátil direccional RF que emite señales hacia los drones
 * a la izquierda hasta reducirlos e inhabilitarlos de forma controlada.
 *
 * ponytail: geometrías y materiales compartidos procedurales aislados en rfInhibitorWorld.ts
 * para no alterar createRfWaveField usado en la lámina 03.
 */
function createRfInhibitorStage(THREE_NS: typeof import('three')) {
  const root = new THREE_NS.Group();

  // Materiales oficiales JICHOC V3
  const floorMat = new THREE_NS.MeshStandardMaterial({
    color: 0x0B1728,
    roughness: 0.64,
    metalness: 0.34,
  });
  const darkMetalMat = new THREE_NS.MeshStandardMaterial({
    color: 0x0D1A2B,
    roughness: 0.36,
    metalness: 0.78,
  });
  const chassisMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x142638,
    roughness: 0.28,
    metalness: 0.68,
    clearcoat: 0.45,
  });
  const brushedMetalMat = new THREE_NS.MeshStandardMaterial({
    color: 0xA6B4C3,
    roughness: 0.32,
    metalness: 0.82,
  });
  const operatorMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x1D354E,
    emissive: 0x0B1E33,
    emissiveIntensity: 0.48,
    roughness: 0.34,
    metalness: 0.42,
    clearcoat: 0.35,
  });
  const operatorAccentMat = new THREE_NS.MeshStandardMaterial({
    color: 0x83B8D8,
    emissive: 0x2A6E9E,
    emissiveIntensity: 0.68,
    roughness: 0.22,
    metalness: 0.6,
  });
  const emitterCoreMat = new THREE_NS.MeshStandardMaterial({
    color: 0xB3D9EE,
    emissive: 0x3185B9,
    emissiveIntensity: 0.4,
    roughness: 0.2,
    metalness: 0.35,
  });
  const chargeBarMat = new THREE_NS.MeshStandardMaterial({
    color: 0x83B8D8,
    emissive: 0x3185B9,
    emissiveIntensity: 0.35,
    roughness: 0.25,
    metalness: 0.4,
  });
  const visorMat = new THREE_NS.MeshBasicMaterial({
    color: 0xB3D9EE,
    transparent: true,
    opacity: 0.9,
  });

  // =========================================================================
  // 1. Plataforma arquitectónica base (y = -1.25)
  // =========================================================================
  const DECK_Y = -1.25;

  const baseDeck = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(5.6, 5.95, 0.16, 64),
    floorMat,
  );
  baseDeck.scale.set(1.18, 1, 0.52);
  baseDeck.position.set(0, DECK_Y - 0.08, 0);
  baseDeck.receiveShadow = true;
  root.add(baseDeck);

  const deckRingOuter = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(5.48, 0.02, 8, 96),
    new THREE_NS.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.44 }),
  );
  deckRingOuter.rotation.x = Math.PI / 2;
  deckRingOuter.scale.set(1.18, 0.52, 1);
  deckRingOuter.position.set(0, DECK_Y + 0.005, 0);
  root.add(deckRingOuter);

  const deckRingInner = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(4.35, 0.014, 8, 84),
    new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.22 }),
  );
  deckRingInner.rotation.x = Math.PI / 2;
  deckRingInner.scale.set(1.18, 0.52, 1);
  deckRingInner.position.set(0, DECK_Y + 0.005, 0);
  root.add(deckRingInner);

  // Eje direccional sutil en plataforma (operador -> zona de inhibición izquierda)
  const axisGeo = new THREE_NS.BufferGeometry().setFromPoints([
    new THREE_NS.Vector3(3.35, DECK_Y + 0.01, 0.24),
    new THREE_NS.Vector3(-4.1, DECK_Y + 0.01, 0.24),
  ]);
  root.add(
    new THREE_NS.Line(
      axisGeo,
      new THREE_NS.LineBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.32 }),
    ),
  );

  const operatorStanceRing = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.68, 0.016, 8, 48),
    new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.48 }),
  );
  operatorStanceRing.rotation.x = Math.PI / 2;
  operatorStanceRing.position.set(3.4, DECK_Y + 0.01, 0.24);
  root.add(operatorStanceRing);

  const suppressionZoneRing = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(1.88, 0.016, 8, 64),
    new THREE_NS.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.34 }),
  );
  suppressionZoneRing.rotation.x = Math.PI / 2;
  suppressionZoneRing.position.set(-2.88, DECK_Y + 0.01, 0.24);
  root.add(suppressionZoneRing);

  // =========================================================================
  // 2. Operador de pie a la DERECHA (x = +3.40) apuntando a la IZQUIERDA (-X)
  // =========================================================================
  const operatorGroup = new THREE_NS.Group();
  operatorGroup.position.set(3.4, DECK_Y, 0.24);
  root.add(operatorGroup);

  // Piernas plantadas en postura firme de disparo (local y=0 en el suelo)
  const bootGeo = new THREE_NS.BoxGeometry(0.24, 0.1, 0.12);
  const shinGeo = new THREE_NS.CapsuleGeometry(0.068, 0.34, 6, 12);
  const kneeGeo = new THREE_NS.SphereGeometry(0.075, 12, 10);
  const thighGeo = new THREE_NS.CapsuleGeometry(0.084, 0.34, 6, 12);

  // Pierna delantera (+Z hacia cámara, adelantada hacia -X)
  const frontBoot = new THREE_NS.Mesh(bootGeo, darkMetalMat);
  frontBoot.position.set(-0.26, 0.05, 0.16);
  frontBoot.castShadow = true;
  operatorGroup.add(frontBoot);

  const frontShin = new THREE_NS.Mesh(shinGeo, operatorMat);
  frontShin.position.set(-0.19, 0.28, 0.15);
  frontShin.rotation.z = -0.14;
  frontShin.castShadow = true;
  operatorGroup.add(frontShin);

  const frontKnee = new THREE_NS.Mesh(kneeGeo, darkMetalMat);
  frontKnee.position.set(-0.13, 0.49, 0.145);
  operatorGroup.add(frontKnee);

  const frontThigh = new THREE_NS.Mesh(thighGeo, operatorMat);
  frontThigh.position.set(-0.07, 0.69, 0.13);
  frontThigh.rotation.z = -0.22;
  frontThigh.castShadow = true;
  operatorGroup.add(frontThigh);

  // Pierna trasera (-Z, afirmada atrás hacia +X)
  const rearBoot = new THREE_NS.Mesh(bootGeo, darkMetalMat);
  rearBoot.position.set(0.24, 0.05, -0.15);
  rearBoot.rotation.y = -0.22;
  rearBoot.castShadow = true;
  operatorGroup.add(rearBoot);

  const rearShin = new THREE_NS.Mesh(shinGeo, operatorMat);
  rearShin.position.set(0.18, 0.28, -0.14);
  rearShin.rotation.z = 0.16;
  rearShin.castShadow = true;
  operatorGroup.add(rearShin);

  const rearKnee = new THREE_NS.Mesh(kneeGeo, darkMetalMat);
  rearKnee.position.set(0.13, 0.49, -0.135);
  operatorGroup.add(rearKnee);

  const rearThigh = new THREE_NS.Mesh(thighGeo, operatorMat);
  rearThigh.position.set(0.07, 0.69, -0.12);
  rearThigh.rotation.z = 0.22;
  rearThigh.castShadow = true;
  operatorGroup.add(rearThigh);

  const pelvis = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(0.17, 0.15, 0.16, 16),
    darkMetalMat,
  );
  pelvis.scale.set(0.86, 1, 1.18);
  pelvis.position.set(0, 0.88, 0);
  operatorGroup.add(pelvis);

  const beltRing = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.162, 0.009, 8, 28),
    chassisMat,
  );
  beltRing.rotation.x = Math.PI / 2;
  beltRing.scale.set(0.86, 1.15, 1);
  beltRing.position.set(0, 0.91, 0);
  operatorGroup.add(beltRing);

  // Torso ligeramente abierto hacia cámara (-0.16 rad) para silueta clara
  const BASE_TORSO_YAW = -0.16;
  const torsoPivot = new THREE_NS.Group();
  torsoPivot.position.set(0, 0.92, 0);
  torsoPivot.rotation.y = BASE_TORSO_YAW;
  operatorGroup.add(torsoPivot);

  const torso = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(0.21, 0.16, 0.56, 16),
    operatorMat,
  );
  torso.scale.set(0.84, 1, 1.18);
  torso.position.set(0, 0.29, 0);
  torso.castShadow = true;
  torsoPivot.add(torso);

  const chestRig = new THREE_NS.Mesh(
    new THREE_NS.BoxGeometry(0.28, 0.32, 0.34),
    chassisMat,
  );
  chestRig.position.set(-0.02, 0.34, 0);
  torsoPivot.add(chestRig);

  const shoulders = new THREE_NS.Mesh(
    new THREE_NS.CapsuleGeometry(0.095, 0.36, 8, 14),
    operatorMat,
  );
  shoulders.rotation.x = Math.PI / 2; // Eje de hombros a lo largo de Z
  shoulders.position.set(0, 0.52, 0);
  shoulders.castShadow = true;
  torsoPivot.add(shoulders);

  // Mochila dorsal de alimentación RF con 3 barras de estado
  const powerPack = new THREE_NS.Mesh(
    new THREE_NS.BoxGeometry(0.17, 0.36, 0.26),
    darkMetalMat,
  );
  powerPack.position.set(0.2, 0.33, 0);
  powerPack.castShadow = true;
  torsoPivot.add(powerPack);

  const chargeBarGeo = new THREE_NS.BoxGeometry(0.036, 0.038, 0.275);
  for (let b = 0; b < 3; b++) {
    const bar = new THREE_NS.Mesh(chargeBarGeo, chargeBarMat);
    bar.position.set(0.275, 0.24 + b * 0.085, 0);
    torsoPivot.add(bar);
  }

  // Cabeza y visor óptico apuntando hacia la izquierda (-X)
  const headPivot = new THREE_NS.Group();
  headPivot.position.set(-0.02, 0.62, 0);
  torsoPivot.add(headPivot);

  const neck = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(0.06, 0.072, 0.11, 12),
    operatorMat,
  );
  neck.position.y = 0.04;
  headPivot.add(neck);

  const head = new THREE_NS.Mesh(new THREE_NS.SphereGeometry(0.155, 20, 16), operatorMat);
  head.scale.set(1.04, 1.08, 0.92);
  head.position.set(-0.01, 0.2, 0);
  head.castShadow = true;
  headPivot.add(head);

  const helmetBand = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.158, 0.015, 8, 28, Math.PI * 1.15),
    operatorAccentMat,
  );
  helmetBand.position.set(-0.01, 0.21, 0);
  helmetBand.rotation.y = Math.PI / 2;
  helmetBand.rotation.z = -Math.PI * 0.075;
  headPivot.add(helmetBand);

  const visorStrip = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.146, 0.016, 8, 24, Math.PI * 0.64),
    visorMat,
  );
  visorStrip.position.set(-0.03, 0.21, 0);
  visorStrip.rotation.x = Math.PI / 2;
  visorStrip.rotation.z = Math.PI * 0.68;
  headPivot.add(visorStrip);

  // Conjunto de puntería (brazos + inhibidor portátil direccional RF)
  // Eje local de disparo: -X
  const aimPivot = new THREE_NS.Group();
  aimPivot.position.set(-0.05, 0.45, 0);
  torsoPivot.add(aimPivot);

  const upperArmGeo = new THREE_NS.CapsuleGeometry(0.056, 0.25, 6, 12);
  const foreArmGeo = new THREE_NS.CapsuleGeometry(0.048, 0.24, 6, 12);
  const handGeo = new THREE_NS.SphereGeometry(0.052, 10, 10);

  // Brazo derecho trasero (-Z): empuña gatillo trasero
  const rearUpperArm = new THREE_NS.Mesh(upperArmGeo, operatorMat);
  rearUpperArm.position.set(-0.06, -0.05, -0.2);
  rearUpperArm.rotation.z = Math.PI * 0.34;
  rearUpperArm.rotation.y = -0.35;
  aimPivot.add(rearUpperArm);

  const rearForeArm = new THREE_NS.Mesh(foreArmGeo, operatorMat);
  rearForeArm.position.set(-0.19, -0.1, -0.11);
  rearForeArm.rotation.z = Math.PI * 0.48;
  rearForeArm.rotation.y = 0.52;
  aimPivot.add(rearForeArm);

  const rearHand = new THREE_NS.Mesh(handGeo, darkMetalMat);
  rearHand.position.set(-0.24, -0.09, -0.01);
  aimPivot.add(rearHand);

  // Brazo izquierdo delantero (+Z): sostiene empuñadura frontal
  const frontUpperArm = new THREE_NS.Mesh(upperArmGeo, operatorMat);
  frontUpperArm.position.set(-0.19, -0.05, 0.19);
  frontUpperArm.rotation.z = Math.PI * 0.42;
  frontUpperArm.rotation.y = 0.36;
  aimPivot.add(frontUpperArm);

  const frontForeArm = new THREE_NS.Mesh(foreArmGeo, operatorMat);
  frontForeArm.position.set(-0.44, -0.08, 0.09);
  frontForeArm.rotation.z = Math.PI * 0.5;
  frontForeArm.rotation.y = -0.44;
  aimPivot.add(frontForeArm);

  const frontHand = new THREE_NS.Mesh(handGeo, darkMetalMat);
  frontHand.position.set(-0.58, -0.09, 0.01);
  aimPivot.add(frontHand);

  // Dispositivo inhibidor portátil direccional RF (de x=+0.15 culata hasta x=-1.20 emisor)
  const inhibitorGroup = new THREE_NS.Group();
  aimPivot.add(inhibitorGroup);

  const stock = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.28, 0.11, 0.085), darkMetalMat);
  stock.position.set(0.02, -0.01, 0);
  inhibitorGroup.add(stock);

  const receiverBody = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.58, 0.145, 0.105), chassisMat);
  receiverBody.position.set(-0.39, 0.01, 0);
  receiverBody.castShadow = true;
  inhibitorGroup.add(receiverBody);

  const topRail = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.52, 0.028, 0.06), brushedMetalMat);
  topRail.position.set(-0.4, 0.095, 0);
  inhibitorGroup.add(topRail);

  const opticBody = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.036, 0.036, 0.17, 14), darkMetalMat);
  opticBody.rotation.z = Math.PI / 2;
  opticBody.position.set(-0.34, 0.135, 0);
  inhibitorGroup.add(opticBody);

  const opticLens = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.026, 0.026, 0.016, 12), visorMat);
  opticLens.rotation.z = Math.PI / 2;
  opticLens.position.set(-0.425, 0.135, 0);
  inhibitorGroup.add(opticLens);

  const triggerGrip = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.068, 0.15, 0.065), darkMetalMat);
  triggerGrip.position.set(-0.24, -0.1, 0);
  triggerGrip.rotation.z = 0.24;
  inhibitorGroup.add(triggerGrip);

  const foreGrip = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.064, 0.14, 0.062), darkMetalMat);
  foreGrip.position.set(-0.58, -0.1, 0);
  foreGrip.rotation.z = -0.08;
  inhibitorGroup.add(foreGrip);

  const sideLedGeo = new THREE_NS.BoxGeometry(0.24, 0.018, 0.114);
  const sideLeds = new THREE_NS.Mesh(sideLedGeo, emitterCoreMat);
  sideLeds.position.set(-0.42, 0.025, 0);
  inhibitorGroup.add(sideLeds);

  // Conjunto de antena direccional RF frontal (x = -0.68 a -1.20)
  const barrelCore = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(0.034, 0.056, 0.54, 16),
    darkMetalMat,
  );
  barrelCore.rotation.z = Math.PI / 2;
  barrelCore.position.set(-0.93, 0.012, 0);
  barrelCore.castShadow = true;
  inhibitorGroup.add(barrelCore);

  const shroudFinTop = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.46, 0.018, 0.044), brushedMetalMat);
  shroudFinTop.position.set(-0.92, 0.075, 0);
  inhibitorGroup.add(shroudFinTop);

  const shroudFinBottom = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.46, 0.018, 0.044), brushedMetalMat);
  shroudFinBottom.position.set(-0.92, -0.05, 0);
  inhibitorGroup.add(shroudFinBottom);

  const antennaRingSpecs = [
    { x: -0.75, r: 0.095 },
    { x: -0.87, r: 0.083 },
    { x: -0.99, r: 0.071 },
    { x: -1.11, r: 0.058 },
  ];
  for (let i = 0; i < antennaRingSpecs.length; i++) {
    const spec = antennaRingSpecs[i];
    const ring = new THREE_NS.Mesh(
      new THREE_NS.TorusGeometry(spec.r, 0.011, 8, 24),
      i === antennaRingSpecs.length - 1 ? operatorAccentMat : brushedMetalMat,
    );
    ring.rotation.y = Math.PI / 2;
    ring.position.set(spec.x, 0.012, 0);
    inhibitorGroup.add(ring);
  }

  const emitterTipMesh = new THREE_NS.Mesh(
    new THREE_NS.SphereGeometry(0.042, 14, 14),
    emitterCoreMat,
  );
  emitterTipMesh.position.set(-1.19, 0.012, 0);
  inhibitorGroup.add(emitterTipMesh);

  const emitterTip = new THREE_NS.Object3D();
  emitterTip.position.set(-1.21, 0.012, 0);
  inhibitorGroup.add(emitterTip);

  const emitterLight = new THREE_NS.PointLight(0x83B8D8, 0.25, 6.2, 1.6);
  emitterLight.position.set(-1.26, 0.012, 0);
  inhibitorGroup.add(emitterLight);

  // =========================================================================
  // 3. Sistema de señal direccional RF (haz cónico suave + frentes de onda + portadoras)
  // =========================================================================
  const beamGroup = new THREE_NS.Group();
  root.add(beamGroup);

  const beamGradientTex = createRfBeamGradientTexture(THREE_NS);

  const outerConeGeo = new THREE_NS.CylinderGeometry(1.16, 0.06, 1, 32, 1, true);
  outerConeGeo.rotateX(Math.PI / 2);
  outerConeGeo.translate(0, 0, 0.5);
  const outerConeMat = new THREE_NS.MeshBasicMaterial({
    color: 0x3185B9,
    map: beamGradientTex,
    transparent: true,
    opacity: 0,
    blending: THREE_NS.AdditiveBlending,
    depthWrite: false,
    side: THREE_NS.DoubleSide,
  });
  const outerCone = new THREE_NS.Mesh(outerConeGeo, outerConeMat);
  beamGroup.add(outerCone);

  const innerConeGeo = new THREE_NS.CylinderGeometry(0.56, 0.04, 1, 28, 1, true);
  innerConeGeo.rotateX(Math.PI / 2);
  innerConeGeo.translate(0, 0, 0.5);
  const innerConeMat = new THREE_NS.MeshBasicMaterial({
    color: 0xB3D9EE,
    map: beamGradientTex,
    transparent: true,
    opacity: 0,
    blending: THREE_NS.AdditiveBlending,
    depthWrite: false,
    side: THREE_NS.DoubleSide,
  });
  const innerCone = new THREE_NS.Mesh(innerConeGeo, innerConeMat);
  beamGroup.add(innerCone);

  // 11 anillos de frente de onda electromagnética propagándose hacia los drones
  const WAVE_RING_COUNT = 11;
  const waveRingGeo = new THREE_NS.TorusGeometry(1, 0.017, 10, 48);
  const wavePalette = [0xF4F6F8, 0xB3D9EE, 0x83B8D8, 0x3185B9];
  const waveRings: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = [];

  for (let i = 0; i < WAVE_RING_COUNT; i++) {
    const mat = new THREE_NS.MeshBasicMaterial({
      color: wavePalette[i % wavePalette.length],
      transparent: true,
      opacity: 0,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE_NS.Mesh(waveRingGeo, mat);
    beamGroup.add(mesh);
    waveRings.push({ mesh, mat });
  }

  // 3 ondas portadoras sinusoidales moduladas viajando por el eje del haz
  const CARRIER_SEGMENTS = 48;
  const carrierLines: {
    line: THREE.Line;
    mat: THREE.LineBasicMaterial;
    positions: Float32Array;
    angleOffset: number;
  }[] = [];

  for (let c = 0; c < 3; c++) {
    const positions = new Float32Array(CARRIER_SEGMENTS * 3);
    const geo = new THREE_NS.BufferGeometry();
    geo.setAttribute('position', new THREE_NS.BufferAttribute(positions, 3));
    const mat = new THREE_NS.LineBasicMaterial({
      color: c === 0 ? 0xF4F6F8 : 0x83B8D8,
      transparent: true,
      opacity: 0,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    });
    const line = new THREE_NS.Line(geo, mat);
    line.rotation.z = (c * Math.PI) / 3;
    beamGroup.add(line);
    carrierLines.push({ line, mat, positions, angleOffset: c * 2.1 });
  }

  // =========================================================================
  // 4. Tres drones a la IZQUIERDA que reciben la señal RF y son inhabilitados
  // =========================================================================
  const droneBodyGeo = new THREE_NS.BoxGeometry(0.42, 0.11, 0.52);
  const dronePodGeo = new THREE_NS.SphereGeometry(0.085, 12, 10);
  const droneCanopyGeo = new THREE_NS.SphereGeometry(0.145, 16, 12);
  const droneArmGeo = new THREE_NS.BoxGeometry(0.98, 0.034, 0.052);
  const motorHubGeo = new THREE_NS.CylinderGeometry(0.048, 0.052, 0.055, 12);
  const rotorDiscGeo = new THREE_NS.CylinderGeometry(0.2, 0.2, 0.012, 18);
  const rotorBladeGeo = new THREE_NS.BoxGeometry(0.36, 0.012, 0.038);
  const interferenceOuterGeo = new THREE_NS.TorusGeometry(0.56, 0.016, 8, 40);
  const interferenceInnerGeo = new THREE_NS.TorusGeometry(0.41, 0.013, 8, 36);
  const groundRingGeo = new THREE_NS.TorusGeometry(0.48, 0.016, 8, 36);

  const rotorBladeMat = new THREE_NS.MeshBasicMaterial({
    color: 0xF4F6F8,
    transparent: true,
    opacity: 0.86,
  });

  interface DroneTargetSpec {
    hoverPos: [number, number, number];
    landPos: [number, number, number];
    hitTime: number;
    cantRoll: number;
    phase: number;
  }

  const DRONE_TARGETS: DroneTargetSpec[] = [
    { hoverPos: [-1.95, 1.18, 0.36], landPos: [-2.08, DECK_Y + 0.12, 0.36], hitTime: 2.05, cantRoll: 0.14, phase: 0.2 },
    { hoverPos: [-3.78, 1.66, -0.45], landPos: [-3.82, DECK_Y + 0.12, -0.45], hitTime: 3.15, cantRoll: -0.15, phase: 1.7 },
    { hoverPos: [-2.72, 0.72, 0.78], landPos: [-2.88, DECK_Y + 0.12, 0.78], hitTime: 4.15, cantRoll: 0.12, phase: 3.1 },
  ];

  interface InhibitorDrone {
    group: THREE.Group;
    rotors: THREE.Group[];
    rotorDiscMat: THREE.MeshBasicMaterial;
    canopyMat: THREE.MeshStandardMaterial;
    interferenceGroup: THREE.Group;
    interferenceOuter: THREE.Mesh;
    interferenceInner: THREE.Mesh;
    interferenceOuterMat: THREE.MeshBasicMaterial;
    interferenceInnerMat: THREE.MeshBasicMaterial;
    groundRingMat: THREE.MeshBasicMaterial;
    spec: DroneTargetSpec;
    rotorAngle: number;
  }

  const drones: InhibitorDrone[] = [];
  const rotorOffsets: [number, number][] = [
    [0.34, 0.34],
    [-0.34, 0.34],
    [0.34, -0.34],
    [-0.34, -0.34],
  ];

  for (let i = 0; i < DRONE_TARGETS.length; i++) {
    const spec = DRONE_TARGETS[i];
    const dGroup = new THREE_NS.Group();
    dGroup.position.set(spec.hoverPos[0], spec.hoverPos[1], spec.hoverPos[2]);

    const body = new THREE_NS.Mesh(droneBodyGeo, chassisMat);
    body.castShadow = true;
    dGroup.add(body);

    const pod = new THREE_NS.Mesh(dronePodGeo, darkMetalMat);
    pod.position.set(0.06, -0.075, 0);
    dGroup.add(pod);

    const canopyMat = new THREE_NS.MeshStandardMaterial({
      color: 0xB3D9EE,
      emissive: 0x83B8D8,
      emissiveIntensity: 1.05,
      roughness: 0.22,
      metalness: 0.35,
    });
    const canopy = new THREE_NS.Mesh(droneCanopyGeo, canopyMat);
    canopy.scale.set(1.12, 0.48, 0.86);
    canopy.position.set(0, 0.068, 0);
    dGroup.add(canopy);

    const a1 = new THREE_NS.Mesh(droneArmGeo, darkMetalMat);
    a1.rotation.y = Math.PI * 0.25;
    const a2 = new THREE_NS.Mesh(droneArmGeo, darkMetalMat);
    a2.rotation.y = -Math.PI * 0.25;
    dGroup.add(a1, a2);

    const rotorDiscMat = new THREE_NS.MeshBasicMaterial({
      color: 0x83B8D8,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });

    const rotors: THREE.Group[] = [];
    for (const [rx, rz] of rotorOffsets) {
      const hub = new THREE_NS.Mesh(motorHubGeo, brushedMetalMat);
      hub.position.set(rx, 0.025, rz);
      dGroup.add(hub);

      const rh = new THREE_NS.Group();
      rh.position.set(rx, 0.058, rz);
      rh.add(new THREE_NS.Mesh(rotorDiscGeo, rotorDiscMat));
      rh.add(new THREE_NS.Mesh(rotorBladeGeo, rotorBladeMat));
      dGroup.add(rh);
      rotors.push(rh);
    }

    // Halo de interferencia RF alrededor del dron al recibir el haz
    const interferenceGroup = new THREE_NS.Group();
    const interferenceOuterMat = new THREE_NS.MeshBasicMaterial({
      color: 0x83B8D8,
      transparent: true,
      opacity: 0,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    });
    const interferenceInnerMat = new THREE_NS.MeshBasicMaterial({
      color: 0xF4F6F8,
      transparent: true,
      opacity: 0,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    });
    const interferenceOuter = new THREE_NS.Mesh(interferenceOuterGeo, interferenceOuterMat);
    const interferenceInner = new THREE_NS.Mesh(interferenceInnerGeo, interferenceInnerMat);
    interferenceInner.rotation.x = Math.PI / 2;
    interferenceGroup.add(interferenceOuter, interferenceInner);
    dGroup.add(interferenceGroup);

    root.add(dGroup);

    // Anillo marcador en la plataforma cuando el dron queda inhabilitado
    const groundRingMat = new THREE_NS.MeshBasicMaterial({
      color: 0x3185B9,
      transparent: true,
      opacity: 0.06,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    });
    const groundRing = new THREE_NS.Mesh(groundRingGeo, groundRingMat);
    groundRing.rotation.x = Math.PI / 2;
    groundRing.position.set(spec.landPos[0], DECK_Y + 0.015, spec.landPos[2]);
    root.add(groundRing);

    drones.push({
      group: dGroup,
      rotors,
      rotorDiscMat,
      canopyMat,
      interferenceGroup,
      interferenceOuter,
      interferenceInner,
      interferenceOuterMat,
      interferenceInnerMat,
      groundRingMat,
      spec,
      rotorAngle: i * 1.1,
    });
  }

  // Vectores temporales reutilizables (sin asignaciones por frame)
  const aimWorldPos = new THREE_NS.Vector3();
  const emitterWorldPos = new THREE_NS.Vector3();
  const beamTargetPos = new THREE_NS.Vector3();
  const activeColor = new THREE_NS.Color(0xB3D9EE);
  const offlineColor = new THREE_NS.Color(0x162A3E);

  const CYCLE_DURATION = 11.2;
  const HERO_OFFSET = 1.45;
  const REDUCED_FREEZE_TIME = 4.65;
  let lastElapsed = 0;

  const animate = (elapsed: number, reduced = false) => {
    const dtFrame = reduced ? 0 : Math.max(0, Math.min(0.05, elapsed - lastElapsed));
    lastElapsed = elapsed;

    const ct = reduced ? REDUCED_FREEZE_TIME : (elapsed + HERO_OFFSET) % CYCLE_DURATION;

    // Envolvente de emisión RF: arranque 1.4-1.85s, barrido 1.85-6.65s, apagado 6.65-7.25s
    const launchEnv = smoothstep(1.4, 1.85, ct);
    const stopEnv = 1 - smoothstep(6.65, 7.25, ct);
    const emissionStrength = clamp01(launchEnv * stopEnv);
    const coneReach = easeOutCubic(clamp01((ct - 1.4) / 0.55));

    // Barrido continuo del objetivo de puntería: Dron 0 -> Dron 1 -> Dron 2 -> reposo
    const d0Hover = DRONE_TARGETS[0].hoverPos;
    const d1Hover = DRONE_TARGETS[1].hoverPos;
    const d2Hover = DRONE_TARGETS[2].hoverPos;

    const pan01 = smoothstep(2.65, 3.35, ct);
    const pan12 = smoothstep(3.7, 4.35, ct);
    const relaxToRest = smoothstep(7.25, 8.6, ct);
    const readyToAim = smoothstep(0.0, 1.1, ct);

    let aimX = d0Hover[0] + (d1Hover[0] - d0Hover[0]) * pan01 + (d2Hover[0] - d1Hover[0]) * pan12;
    let aimY = d0Hover[1] + (d1Hover[1] - d0Hover[1]) * pan01 + (d2Hover[1] - d1Hover[1]) * pan12;
    let aimZ = d0Hover[2] + (d1Hover[2] - d0Hover[2]) * pan01 + (d2Hover[2] - d1Hover[2]) * pan12;

    // Descender ligeramente la puntería al acompañar la caída y luego volver a guardia
    const followDown = smoothstep(4.6, 5.8, ct) * (1 - relaxToRest);
    aimY -= followDown * 0.45;
    aimY = aimY * (1 - relaxToRest * 0.42) + 0.1 * relaxToRest * 0.42;
    aimY = -0.1 * (1 - readyToAim) + aimY * readyToAim;

    // 1. Actualización del operador y puntería hacia la izquierda
    const breath = reduced ? 0 : Math.sin(elapsed * 2.1);
    torsoPivot.position.y = 0.92 + breath * 0.008;
    torsoPivot.rotation.y = BASE_TORSO_YAW + (reduced ? 0 : Math.sin(elapsed * 0.75) * 0.015);
    torsoPivot.rotation.z = -0.02 - emissionStrength * 0.035; // Ligero braceo al disparar

    root.updateMatrixWorld(true);
    aimPivot.getWorldPosition(aimWorldPos);

    const dxAim = aimWorldPos.x - aimX;
    const dyAim = aimY - aimWorldPos.y;
    const dzAim = aimZ - aimWorldPos.z;
    const horizAim = Math.max(0.5, Math.hypot(dxAim, dzAim));

    const worldYaw = Math.atan2(dzAim, dxAim);
    aimPivot.rotation.y = worldYaw - torsoPivot.rotation.y;
    aimPivot.rotation.z = -Math.atan2(dyAim, horizAim);

    headPivot.rotation.y = (worldYaw - torsoPivot.rotation.y) * 0.45;
    headPivot.rotation.z = aimPivot.rotation.z * 0.45;

    // Retroceso sutil de accionamiento y encendido del emisor + mochila dorsal
    const triggerPulse = smoothstep(1.38, 1.55, ct) * (1 - smoothstep(1.55, 1.95, ct));
    inhibitorGroup.position.x = triggerPulse * 0.035;

    emitterCoreMat.emissiveIntensity = 0.35 + emissionStrength * 2.1;
    chargeBarMat.emissiveIntensity = 0.25 + emissionStrength * 1.45;
    emitterLight.intensity = 0.25 + emissionStrength * 3.1;

    // 2. Estado y coreografía de los 3 drones (vuelo -> interferencia -> reducción -> recuperación)
    for (let i = 0; i < drones.length; i++) {
      const dr = drones[i];
      const sp = dr.spec;
      const dtHit = ct - sp.hitTime;

      const disruptIn = dtHit > 0 ? smoothstep(0.0, 0.45, dtHit) : 0;
      const descendP = dtHit > 0 ? easeInOutCubic((dtHit - 0.55) / 1.85) : 0;
      const recoverP = smoothstep(9.15, 10.75, ct);
      const disabledFactor = clamp01(descendP * (1 - recoverP));

      const hoverWobbleY = Math.sin((reduced ? 1.5 : elapsed * 2.2) + sp.phase) * 0.08 * (1 - disabledFactor);
      const hoverDriftX = Math.cos((reduced ? 1.5 : elapsed * 1.3) + sp.phase) * 0.09 * (1 - disabledFactor);

      // Vibración por impacto RF antes de aterrizar
      const impactIntensity = clamp01(disruptIn * (1 - smoothstep(1.45, 2.25, dtHit))) * (1 - recoverP);
      const jitterPhase = (reduced ? 2.4 : elapsed * 22) + i * 1.7;
      const jitterRoll = Math.sin(jitterPhase) * 0.24 * impactIntensity;
      const jitterPitch = Math.cos(jitterPhase * 1.25) * 0.16 * impactIntensity;

      const px = sp.hoverPos[0] + (sp.landPos[0] - sp.hoverPos[0]) * disabledFactor + hoverDriftX;
      const py = sp.hoverPos[1] + (sp.landPos[1] - sp.hoverPos[1]) * disabledFactor + hoverWobbleY;
      const pz = sp.hoverPos[2] + (sp.landPos[2] - sp.hoverPos[2]) * disabledFactor;

      dr.group.position.set(px, py, pz);
      dr.group.rotation.x = sp.cantRoll * disabledFactor + jitterRoll;
      dr.group.rotation.z = 0.08 * disabledFactor + jitterPitch;
      dr.group.rotation.y = 0.25 * (1 - disabledFactor) + (i - 1) * 0.18;

      // Rotores: giran rápido en vuelo, desaceleran al ser inhabilitados y detienen al aterrizar
      const spinFactor = clamp01(1 - disabledFactor * 1.05);
      if (reduced) {
        dr.rotorAngle = i * 0.8 + (1 - disabledFactor) * 0.6;
      } else {
        dr.rotorAngle += dtFrame * (28 * spinFactor);
      }
      for (let r = 0; r < dr.rotors.length; r++) {
        dr.rotors[r].rotation.y = r % 2 === 0 ? dr.rotorAngle : -dr.rotorAngle;
      }
      dr.rotorDiscMat.opacity = 0.36 * spinFactor;

      // Baliza de estado del dron: azul luminoso activo -> apagado oscuro inhabilitado
      dr.canopyMat.color.copy(activeColor).lerp(offlineColor, disabledFactor);
      dr.canopyMat.emissiveIntensity = (1.05 + impactIntensity * 0.8) * (1 - disabledFactor * 0.94);

      // Halo de interferencia RF visible durante impacto y descenso
      dr.interferenceGroup.visible = impactIntensity > 0.02;
      if (dr.interferenceGroup.visible) {
        const pulseScale = 0.96 + Math.sin((reduced ? 1.8 : elapsed * 14) + i) * 0.08;
        dr.interferenceGroup.scale.setScalar(pulseScale);
        dr.interferenceOuter.rotation.y = (reduced ? 0.6 : elapsed * 4.5) + i;
        dr.interferenceOuter.rotation.x = Math.sin((reduced ? 0.8 : elapsed * 3.1) + i) * 0.45;
        dr.interferenceInner.rotation.z = (reduced ? -0.9 : -elapsed * 5.2) + i;
        dr.interferenceOuterMat.opacity = 0.85 * impactIntensity;
        dr.interferenceInnerMat.opacity = 0.72 * impactIntensity;
      }

      dr.groundRingMat.opacity = 0.06 + disabledFactor * 0.46;
    }

    // 3. Posicionamiento y propagación del haz RF (del emisor a la zona de drones)
    aimPivot.updateMatrixWorld(true);
    emitterTip.getWorldPosition(emitterWorldPos);
    beamTargetPos.set(aimX, aimY, aimZ);

    beamGroup.visible = emissionStrength > 0.01;
    if (beamGroup.visible) {
      beamGroup.position.copy(emitterWorldPos);
      beamGroup.lookAt(beamTargetPos);

      const beamLen = Math.max(2.4, emitterWorldPos.distanceTo(beamTargetPos) + 0.55);
      const activeLen = beamLen * coneReach;

      outerCone.scale.set(1, 1, activeLen);
      innerCone.scale.set(1, 1, activeLen);
      outerConeMat.opacity = 0.42 * emissionStrength;
      innerConeMat.opacity = 0.36 * emissionStrength;

      const waveClock = reduced ? 0.42 : elapsed * 1.15;
      for (let k = 0; k < WAVE_RING_COUNT; k++) {
        const wr = waveRings[k];
        const u = (waveClock + k / WAVE_RING_COUNT) % 1;
        const zPos = 0.14 + u * activeLen * 0.98;
        const radius = 0.09 + u * 1.06;

        wr.mesh.position.z = zPos;
        wr.mesh.scale.set(radius, radius, 1);

        const attack = Math.min(1, u / 0.14);
        const fade = Math.sin(u * Math.PI);
        wr.mat.opacity = attack * fade * 0.88 * emissionStrength;
      }

      const carrierPhase = reduced ? 1.2 : elapsed;
      for (let c = 0; c < carrierLines.length; c++) {
        const cl = carrierLines[c];
        cl.mat.opacity = 0.68 * emissionStrength;
        for (let s = 0; s < CARRIER_SEGMENTS; s++) {
          const u = s / (CARRIER_SEGMENTS - 1);
          const z = u * activeLen;
          const amp = Math.sin(u * Math.PI) * (0.045 + u * 0.34) * emissionStrength;
          const wave = Math.sin(u * 26 - carrierPhase * 18 + cl.angleOffset) * amp;
          const idx = s * 3;
          cl.positions[idx] = wave;
          cl.positions[idx + 1] = Math.cos(u * 20 - carrierPhase * 14 + cl.angleOffset) * amp * 0.35;
          cl.positions[idx + 2] = z;
        }
        (cl.line.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      }
    }
  };

  animate(0, true);

  return { group: root, animate };
}

export const buildRfInhibitorWorld: WorldBuilder = (scene, THREE_NS) => {
  setupStudioLighting(scene, THREE_NS, { fogDensity: 0.03, shadowBounds: 11 });

  const rfStage = createRfInhibitorStage(THREE_NS);
  scene.add(rfStage.group);

  const particles = createParticleField(THREE_NS, 190, 4.0, 12.0, 0x83B8D8, 0.12);
  scene.add(particles);

  let reducedMode = false;

  return {
    applyState(_state, reduced) {
      reducedMode = reduced;
      if (reduced) rfStage.animate(0, true);
    },
    update(elapsed) {
      rfStage.animate(elapsed, reducedMode);
      particles.rotation.y = elapsed * 0.022;
    },
  };
};
