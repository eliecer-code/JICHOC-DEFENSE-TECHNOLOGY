import gsap from 'gsap';
import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import { createParticleField, createSoftGlowTexture, setupStudioLighting } from '../shared/builders';

export const closingHorizonPresets: CameraPreset[] = [
  { id: 'session', radius: 9.8, theta: 0.22, phi: 1.12, target: [0, 0.35, 0] },
  { id: 'alliance', radius: 10.4, theta: -0.42, phi: 1.06, target: [0, 0.4, 0] },
  { id: 'ecosystem', radius: 11.4, theta: 0.08, phi: 0.94, target: [0, 0.45, 0] },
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

  // Anillos orbitales serenos que simbolizan convergencia de alianzas y despliegue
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

  // Tres pilares periféricos proyectados hacia el horizonte (representando las 3 rutas de acción)
  const horizonDeck = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(4.9, 5.2, 0.18, 64),
    new THREE_NS.MeshStandardMaterial({ color: 0x091322, roughness: 0.72, metalness: 0.3 }),
  );
  horizonDeck.position.y = -1.35;
  horizonDeck.receiveShadow = true;
  root.add(horizonDeck);

  const beaconMat = new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.55 });
  const beaconAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
  const beaconPins: THREE.Mesh[] = [];
  for (const ang of beaconAngles) {
    const pin = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.06, 0.14, 1.4, 16), beaconMat);
    pin.position.set(Math.cos(ang) * 3.6, -0.58, Math.sin(ang) * 3.6);
    root.add(pin);
    beaconPins.push(pin);
  }

  const particles = createParticleField(THREE_NS, 240, 3.8, 14.0, 0x83B8D8, 0.13);
  scene.add(particles);

  let modeTween: gsap.core.Tween | null = null;

  return {
    applyState(state, reduced) {
      const actionId = (state.actionId as 'session' | 'alliance' | 'ecosystem') ?? 'session';
      const glowTarget = actionId === 'session' ? 1.15 : actionId === 'alliance' ? 1.45 : 1.75;
      modeTween?.kill();
      if (reduced) {
        spireMat.emissiveIntensity = glowTarget;
        return;
      }
      modeTween = gsap.to(spireMat, {
        emissiveIntensity: glowTarget,
        duration: 0.5,
        ease: 'power2.out',
      });
    },
    update(elapsed) {
      outerCrystal.rotation.y = elapsed * 0.24;
      wireframeCage.rotation.y = -elapsed * 0.16;
      coreGroup.position.y = 0.45 + Math.sin(elapsed * 0.8) * 0.08;
      orbitalRings.forEach((rg, idx) => {
        rg.rotation.z += (idx % 2 === 0 ? 1 : -1) * 0.0025;
      });
      beaconPins.forEach((pin, idx) => {
        pin.position.y = -0.58 + Math.sin(elapsed * 1.1 + idx * 2.1) * 0.06;
      });
      particles.rotation.y = elapsed * 0.016;
    },
    dispose() {
      modeTween?.kill();
    },
  };
};
