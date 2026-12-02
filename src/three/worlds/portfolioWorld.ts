import gsap from 'gsap';
import type { CameraPreset, WorldBuilder } from '../types';
import {
  createArchitecturalCompound,
  createIntelligenceKnowledgeCluster,
  createParticleField,
  setupStudioLighting,
} from '../shared/builders';

export const portfolioPresets: CameraPreset[] = [
  { id: 'both', radius: 13.4, theta: 0.0, phi: 1.18, target: [0, -0.1, 0] },
  { id: 'shield', radius: 11.2, theta: -0.18, phi: 1.12, target: [-2.35, 0.0, 0] },
  { id: 'intelligence', radius: 11.2, theta: 0.18, phi: 1.14, target: [2.35, 0.1, 0] },
];

export const buildPortfolioWorld: WorldBuilder = (scene, THREE) => {
  setupStudioLighting(scene, THREE, { fogDensity: 0.034, shadowBounds: 13 });

  // Iluminación focal dedicada para destacar cada producto al hacer hover
  const shieldSpot = new THREE.PointLight(0x83B8D8, 1.4, 14);
  shieldSpot.position.set(-3.6, 3.8, 2.2);
  scene.add(shieldSpot);

  const intelSpot = new THREE.PointLight(0x83B8D8, 1.4, 14);
  intelSpot.position.set(3.6, 3.8, 2.2);
  scene.add(intelSpot);

  // Producto Izquierdo: OSRF SHIELD (arquitectura + terreno estilizado + movimiento ambiental)
  const shieldWrap = new THREE.Group();
  shieldWrap.position.set(-3.45, -0.15, 0);
  shieldWrap.userData.selectId = 'shield';
  const shieldModel = createArchitecturalCompound(THREE, { detail: 'compact', selectId: 'shield' });
  shieldModel.group.scale.setScalar(0.54);
  shieldWrap.add(shieldModel.group);

  // Hitbox invisible amplio para facilitar hover y selección fluida sobre SHIELD
  const shieldHit = new THREE.Mesh(
    new THREE.SphereGeometry(2.85, 16, 16),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  shieldHit.userData.selectId = 'shield';
  shieldWrap.add(shieldHit);
  scene.add(shieldWrap);

  // Producto Derecho: OSRF INTELLIGENCE (núcleo de información + nodos + documentos digitales)
  const intelWrap = new THREE.Group();
  intelWrap.position.set(3.45, 0.25, 0);
  intelWrap.userData.selectId = 'intelligence';
  const intelModel = createIntelligenceKnowledgeCluster(THREE, { scale: 1.05, selectId: 'intelligence' });
  intelWrap.add(intelModel.group);

  // Pedestal anular sutil para equilibrio espacial con SHIELD
  const intelHalo = new THREE.Mesh(
    new THREE.TorusGeometry(2.45, 0.02, 10, 96),
    new THREE.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.52 }),
  );
  intelHalo.rotation.x = Math.PI / 2;
  intelHalo.position.y = -1.45;
  intelWrap.add(intelHalo);

  const intelHit = new THREE.Mesh(
    new THREE.SphereGeometry(2.85, 16, 16),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  intelHit.userData.selectId = 'intelligence';
  intelWrap.add(intelHit);
  scene.add(intelWrap);

  // Puente luminoso sutil que expresa el origen común OSRF + IA
  const bridgeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.45, -0.3, -0.6),
    new THREE.Vector3(0, 0.95, -1.5),
    new THREE.Vector3(3.45, 0.1, -0.6),
  ]);
  const bridge = new THREE.Mesh(
    new THREE.TubeGeometry(bridgeCurve, 64, 0.016, 8, false),
    new THREE.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.42 }),
  );
  scene.add(bridge);

  const particles = createParticleField(THREE, 180, 4.5, 12.5, 0x83B8D8, 0.12);
  scene.add(particles);

  return {
    getInteractiveObjects: () => [shieldHit, intelHit, shieldWrap, intelWrap],
    applyState(state, reduced) {
      const hovered = (state.hoveredProduct as string | null) ?? null;
      const dur = reduced ? 0 : 0.42;

      const sActive = hovered === 'shield';
      const iActive = hovered === 'intelligence';
      const neutral = hovered === null;

      gsap.to(shieldWrap.scale, {
        x: sActive ? 1.09 : neutral ? 1 : 0.93,
        y: sActive ? 1.09 : neutral ? 1 : 0.93,
        z: sActive ? 1.09 : neutral ? 1 : 0.93,
        duration: dur,
        ease: 'power3.out',
      });
      gsap.to(intelWrap.scale, {
        x: iActive ? 1.09 : neutral ? 1 : 0.93,
        y: iActive ? 1.09 : neutral ? 1 : 0.93,
        z: iActive ? 1.09 : neutral ? 1 : 0.93,
        duration: dur,
        ease: 'power3.out',
      });
      gsap.to(shieldSpot, { intensity: sActive ? 3.2 : neutral ? 1.5 : 0.65, duration: dur });
      gsap.to(intelSpot, { intensity: iActive ? 3.2 : neutral ? 1.5 : 0.65, duration: dur });
    },
    update(elapsed) {
      shieldModel.animate(elapsed);
      shieldModel.group.rotation.y = Math.sin(elapsed * 0.24) * 0.22 + 0.35;
      intelModel.animate(elapsed);
      particles.rotation.y = elapsed * 0.02;
    },
    dispose() {
      gsap.killTweensOf([shieldWrap.scale, intelWrap.scale, shieldSpot, intelSpot]);
    },
  };
};
