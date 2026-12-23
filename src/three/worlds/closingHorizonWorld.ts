import gsap from 'gsap';
import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import { createParticleField, createSoftGlowTexture, setupStudioLighting } from '../shared/builders';

export const closingHorizonPresets: CameraPreset[] = [
  { id: 'session', radius: 9.8, theta: 0.22, phi: 1.12, target: [0, 0.35, 0] },
  { id: 'scenario', radius: 10.4, theta: -0.42, phi: 1.06, target: [0, 0.4, 0] },
  { id: 'deployment', radius: 11.4, theta: 0.08, phi: 0.94, target: [0, 0.45, 0] },
];

export const buildClosingHorizonWorld: WorldBuilder = (scene, THREE_NS) => {
  setupStudioLighting(scene, THREE_NS, { fogDensity: 0.024, shadowBounds: 12 });

  const root = new THREE_NS.Group();
  scene.add(root);

  // Monolito central JICHOC de cristal y estructura prismática ascendente
  const coreGroup = new THREE_NS.Group();
  coreGroup.position.set(0, 0.45, 0);

  const spireMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x3185B9,
    emissive: 0x164E78,
    emissiveIntensity: 0.95,
    roughness: 0.1,
    metalness: 0.65,
    clearcoat: 1.0,
    flatShading: true,
  });

  const outerCrystal = new THREE_NS.Mesh(new THREE_NS.OctahedronGeometry(1.18, 1), spireMat);
  outerCrystal.scale.set(0.78, 1.55, 0.78);
  outerCrystal.castShadow = true;
  coreGroup.add(outerCrystal);

  const wireframeCage = new THREE_NS.LineSegments(
    new THREE_NS.WireframeGeometry(new THREE_NS.OctahedronGeometry(1.36, 1)),
    new THREE_NS.LineBasicMaterial({ color: 0xF4F6F8, transparent: true, opacity: 0.62 }),
  );
  wireframeCage.scale.set(0.84, 1.62, 0.84);
  coreGroup.add(wireframeCage);

  const glowSprite = new THREE_NS.Sprite(
    new THREE_NS.SpriteMaterial({
      map: createSoftGlowTexture(THREE_NS),
      color: 0x83B8D8,
      transparent: true,
      opacity: 0.65,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    }),
  );
  glowSprite.scale.set(6.2, 6.2, 1);
  coreGroup.add(glowSprite);
  root.add(coreGroup);

  // Anillos orbitales serenos de cobertura OSRF SHIELD
  const ringsGroup = new THREE_NS.Group();
  ringsGroup.position.set(0, 0.4, 0);
  const ringSpecs = [
    { r: 2.35, color: 0x83B8D8, rx: Math.PI * 0.42, rz: 0.24 },
    { r: 3.1, color: 0x3185B9, rx: Math.PI * 0.56, rz: -0.32 },
    { r: 3.85, color: 0xC8DDF0, rx: Math.PI * 0.48, rz: 0.1 },
  ];
  const orbitalRings: THREE.Mesh[] = [];
  for (const rs of ringSpecs) {
    const rg = new THREE_NS.Mesh(
      new THREE_NS.TorusGeometry(rs.r, 0.018, 10, 96),
      new THREE_NS.MeshBasicMaterial({ color: rs.color, transparent: true, opacity: 0.62 }),
    );
    rg.rotation.set(rs.rx, 0, rs.rz);
    ringsGroup.add(rg);
    orbitalRings.push(rg);
  }
  root.add(ringsGroup);

  // Plataforma horizontal con barrido sectorial tipo radar sutil
  const horizonDeck = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(4.9, 5.2, 0.18, 64),
    new THREE_NS.MeshStandardMaterial({ color: 0x091322, roughness: 0.72, metalness: 0.3 }),
  );
  horizonDeck.position.y = -1.35;
  horizonDeck.receiveShadow = true;
  root.add(horizonDeck);

  const deckSweep = new THREE_NS.Mesh(
    new THREE_NS.RingGeometry(0.85, 4.82, 48, 1, 0, Math.PI * 0.3),
    new THREE_NS.MeshBasicMaterial({
      color: 0x83B8D8,
      transparent: true,
      opacity: 0.11,
      side: THREE_NS.DoubleSide,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    }),
  );
  deckSweep.rotation.x = -Math.PI / 2;
  deckSweep.position.y = -1.24;
  root.add(deckSweep);

  // Tres balizas periféricas alineadas a las rutas de siguiente paso de OSRF SHIELD
  const actionOrder: ('session' | 'scenario' | 'deployment')[] = ['session', 'scenario', 'deployment'];
  const beaconAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
  const beaconPins: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; baseY: number }[] = [];

  for (let i = 0; i < beaconAngles.length; i++) {
    const ang = beaconAngles[i];
    const bMat = new THREE_NS.MeshBasicMaterial({
      color: i === 0 ? 0xB3D9EE : 0x3185B9,
      transparent: true,
      opacity: i === 0 ? 0.92 : 0.42,
    });
    const pin = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.06, 0.14, 1.4, 16), bMat);
    pin.position.set(Math.cos(ang) * 3.6, -0.58, Math.sin(ang) * 3.6);
    root.add(pin);
    beaconPins.push({ mesh: pin, mat: bMat, baseY: -0.58 });
  }

  const particles = createParticleField(THREE_NS, 240, 3.8, 14.0, 0x83B8D8, 0.13);
  scene.add(particles);

  let modeTween: gsap.core.Tween | null = null;
  let activeIdx = 0;

  return {
    applyState(state, reduced) {
      const actionId = (state.actionId as 'session' | 'scenario' | 'deployment') ?? 'session';
      activeIdx = Math.max(0, actionOrder.indexOf(actionId));
      const glowTarget = actionId === 'session' ? 1.15 : actionId === 'scenario' ? 1.45 : 1.75;
      modeTween?.kill();

      if (reduced) {
        spireMat.emissiveIntensity = glowTarget;
      } else {
        modeTween = gsap.to(spireMat, {
          emissiveIntensity: glowTarget,
          duration: 0.5,
          ease: 'power2.out',
        });
      }

      beaconPins.forEach((bp, idx) => {
        const isCurrent = idx === activeIdx;
        bp.baseY = isCurrent ? -0.34 : -0.62;
        if (reduced) {
          bp.mat.opacity = isCurrent ? 0.95 : 0.36;
          bp.mesh.position.y = bp.baseY;
        } else {
          gsap.to(bp.mat, { opacity: isCurrent ? 0.95 : 0.36, duration: 0.36, ease: 'power2.out' });
          gsap.to(bp.mesh.scale, { y: isCurrent ? 1.25 : 0.9, duration: 0.4, ease: 'power3.out' });
        }
      });
    },
    update(elapsed) {
      outerCrystal.rotation.y = elapsed * 0.24;
      wireframeCage.rotation.y = -elapsed * 0.16;
      coreGroup.position.y = 0.45 + Math.sin(elapsed * 0.8) * 0.08;
      deckSweep.rotation.z = -elapsed * 0.55;
      orbitalRings.forEach((rg, idx) => {
        rg.rotation.z += (idx % 2 === 0 ? 1 : -1) * 0.0025;
      });
      beaconPins.forEach((bp, idx) => {
        bp.mesh.position.y = bp.baseY + Math.sin(elapsed * 1.1 + idx * 2.1) * 0.05;
      });
      particles.rotation.y = elapsed * 0.016;
    },
    dispose() {
      modeTween?.kill();
      beaconPins.forEach((bp) => {
        gsap.killTweensOf(bp.mat);
        gsap.killTweensOf(bp.mesh.scale);
      });
    },
  };
};
