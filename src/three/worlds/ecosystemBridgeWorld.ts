import gsap from 'gsap';
import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import {
  createArchitecturalCompound,
  createIntelligenceKnowledgeCluster,
  createParticleField,
  setupStudioLighting,
} from '../shared/builders';

export const ecosystemBridgePresets: CameraPreset[] = [
  { id: 'modular', radius: 13.8, theta: 0.14, phi: 1.06, target: [0, 0.25, 0] },
  { id: 'human', radius: 8.4, theta: 0.36, phi: 1.08, target: [0, 0.45, 0] },
  { id: 'scale', radius: 15.6, theta: -0.34, phi: 0.94, target: [0, 0.2, 0] },
];

export const buildEcosystemBridgeWorld: WorldBuilder = (scene, THREE_NS) => {
  setupStudioLighting(scene, THREE_NS, { fogDensity: 0.026, shadowBounds: 13 });

  const root = new THREE_NS.Group();
  scene.add(root);

  // Dominio izquierdo: OSRF SHIELD (maqueta compacta de observación espacial)
  const shieldDomain = createArchitecturalCompound(THREE_NS, { detail: 'compact' });
  shieldDomain.group.scale.setScalar(0.46);
  shieldDomain.group.position.set(-4.35, -0.35, 0);
  root.add(shieldDomain.group);

  // Dominio derecho: OSRF INTELLIGENCE (clúster documental y analítico)
  const intelligenceDomain = createIntelligenceKnowledgeCluster(THREE_NS, { scale: 0.92 });
  intelligenceDomain.group.position.set(4.35, 0.25, 0);
  root.add(intelligenceDomain.group);

  // Núcleo central de supervisión humana y articulación modular OSRF + IA
  const humanHub = new THREE_NS.Group();
  humanHub.position.set(0, 0.2, 0);

  const hubCoreMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x3185B9,
    emissive: 0x164E78,
    emissiveIntensity: 0.9,
    roughness: 0.12,
    metalness: 0.58,
    clearcoat: 0.95,
  });
  const hubCore = new THREE_NS.Mesh(new THREE_NS.IcosahedronGeometry(0.95, 2), hubCoreMat);
  hubCore.castShadow = true;
  humanHub.add(hubCore);

  const hubCage = new THREE_NS.LineSegments(
    new THREE_NS.WireframeGeometry(new THREE_NS.IcosahedronGeometry(1.38, 1)),
    new THREE_NS.LineBasicMaterial({ color: 0xF4F6F8, transparent: true, opacity: 0.52 }),
  );
  humanHub.add(hubCage);

  // Tres anillos concéntricos de control humano
  const orbitRingMat = new THREE_NS.MeshBasicMaterial({
    color: 0x83B8D8,
    transparent: true,
    opacity: 0.7,
  });
  const orbitRings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const r = new THREE_NS.Mesh(
      new THREE_NS.TorusGeometry(1.85 + i * 0.42, 0.018, 10, 80),
      orbitRingMat,
    );
    r.rotation.set(Math.PI * (0.28 + i * 0.22), i * 0.55, 0);
    humanHub.add(r);
    orbitRings.push(r);
  }

  // Plataforma de base bajo el puente completo
  const basePlate = new THREE_NS.Mesh(
    new THREE_NS.BoxGeometry(10.8, 0.12, 3.2),
    new THREE_NS.MeshStandardMaterial({ color: 0x0C1A2B, roughness: 0.65, metalness: 0.35 }),
  );
  basePlate.position.set(0, -1.25, 0);
  basePlate.receiveShadow = true;
  root.add(basePlate);

  root.add(humanHub);

  // Puente luminoso modular entre ambos dominios pasando por el núcleo central
  const curveLeft = new THREE_NS.CatmullRomCurve3([
    new THREE_NS.Vector3(-4.1, 0.15, 0),
    new THREE_NS.Vector3(-2.1, 0.72, 0.35),
    new THREE_NS.Vector3(0, 0.2, 0),
  ]);
  const curveRight = new THREE_NS.CatmullRomCurve3([
    new THREE_NS.Vector3(0, 0.2, 0),
    new THREE_NS.Vector3(2.1, 0.72, -0.35),
    new THREE_NS.Vector3(4.1, 0.25, 0),
  ]);
  const curveFull = new THREE_NS.CatmullRomCurve3([
    new THREE_NS.Vector3(-4.1, 0.15, 0),
    new THREE_NS.Vector3(-1.8, -0.42, -0.45),
    new THREE_NS.Vector3(0, 0.2, 0),
    new THREE_NS.Vector3(1.8, -0.42, 0.45),
    new THREE_NS.Vector3(4.1, 0.25, 0),
  ]);

  const bridgeMat = new THREE_NS.MeshBasicMaterial({
    color: 0x83B8D8,
    transparent: true,
    opacity: 0.52,
  });
  const subBridgeMat = new THREE_NS.MeshBasicMaterial({
    color: 0x3185B9,
    transparent: true,
    opacity: 0.42,
  });

  root.add(new THREE_NS.Mesh(new THREE_NS.TubeGeometry(curveLeft, 36, 0.045, 10, false), bridgeMat));
  root.add(new THREE_NS.Mesh(new THREE_NS.TubeGeometry(curveRight, 36, 0.045, 10, false), bridgeMat));
  root.add(new THREE_NS.Mesh(new THREE_NS.TubeGeometry(curveFull, 56, 0.025, 8, false), subBridgeMat));

  // Pulsos luminosos viajando entre OSRF SHIELD, el núcleo humano y OSRF INTELLIGENCE
  const pulseGeo = new THREE_NS.SphereGeometry(0.11, 12, 12);
  const pulseMat = new THREE_NS.MeshBasicMaterial({ color: 0xF4F6F8 });
  const pulses: { mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; offset: number; dir: 1 | -1 }[] = [];
  for (let i = 0; i < 6; i++) {
    const mesh = new THREE_NS.Mesh(pulseGeo, pulseMat);
    root.add(mesh);
    pulses.push({
      mesh,
      curve: i % 2 === 0 ? curveLeft : curveRight,
      offset: i / 6,
      dir: i % 3 === 0 ? -1 : 1,
    });
  }

  // Torres de escalabilidad en el horizonte trasero (activas visualmente en el enfoque 'scale')
  const scalePillarsGroup = new THREE_NS.Group();
  const pillarGeo = new THREE_NS.BoxGeometry(0.32, 1.4, 0.32);
  const pillarMat = new THREE_NS.MeshStandardMaterial({
    color: 0x1E4C72,
    emissive: 0x0E2B44,
    emissiveIntensity: 0.5,
    transparent: true,
    opacity: 0.72,
    roughness: 0.25,
    metalness: 0.65,
  });
  for (let k = -2; k <= 2; k++) {
    if (k === 0) continue;
    const m = new THREE_NS.Mesh(pillarGeo, pillarMat);
    m.position.set(k * 1.9, -0.5, -2.5);
    scalePillarsGroup.add(m);
  }
  root.add(scalePillarsGroup);

  const particles = createParticleField(THREE_NS, 200, 4.5, 14.5, 0x83B8D8, 0.1);
  scene.add(particles);

  let activePillar: 'modular' | 'human' | 'scale' = 'modular';
  let pulseTween: gsap.core.Tween | null = null;

  return {
    applyState(state, reduced) {
      const next = (state.pillar as 'modular' | 'human' | 'scale') ?? 'modular';
      activePillar = next;
      const targetCoreEmissive = next === 'human' ? 1.55 : 0.85;
      const targetScaleAlpha = next === 'scale' ? 0.92 : 0.42;

      pulseTween?.kill();
      if (reduced) {
        hubCoreMat.emissiveIntensity = targetCoreEmissive;
        pillarMat.opacity = targetScaleAlpha;
        return;
      }
      pulseTween = gsap.to(hubCoreMat, {
        emissiveIntensity: targetCoreEmissive,
        duration: 0.45,
        ease: 'power2.out',
      });
      gsap.to(pillarMat, { opacity: targetScaleAlpha, duration: 0.45, ease: 'power2.out' });
    },
    update(elapsed) {
      shieldDomain.animate(elapsed);
      intelligenceDomain.animate(elapsed);
      hubCore.rotation.y = elapsed * 0.32;
      hubCage.rotation.y = -elapsed * 0.22;
      orbitRings.forEach((rg, idx) => {
        rg.rotation.z = elapsed * (idx % 2 === 0 ? 0.35 : -0.28);
      });

      const speed = activePillar === 'human' ? 0.42 : 0.28;
      for (const p of pulses) {
        const raw = (elapsed * speed + p.offset) % 1;
        const t = p.dir === 1 ? raw : 1 - raw;
        p.curve.getPointAt(t, p.mesh.position);
      }
      particles.rotation.y = elapsed * 0.015;
    },
    dispose() {
      pulseTween?.kill();
      gsap.killTweensOf(pillarMat);
    },
  };
};
