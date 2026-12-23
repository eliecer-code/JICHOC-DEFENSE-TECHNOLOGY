import gsap from 'gsap';
import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import {
  createArchitecturalCompound,
  createGenericUavAssembly,
  createRfWaveField,
  setupStudioLighting,
} from '../shared/builders';

export const shieldStagesPresets: CameraPreset[] = [
  { id: 'etapa-1', radius: 10.6, theta: 0.56, phi: 1.04, target: [0, 0.3, 0.1] },
  { id: 'etapa-2', radius: 9.2, theta: 0.14, phi: 1.24, target: [0, 0.05, 0] },
  { id: 'etapa-3', radius: 7.4, theta: 0.58, phi: 1.12, target: [0, 0.2, 0] },
];

export const buildShieldStagesWorld: WorldBuilder = (scene, THREE_NS) => {
  setupStudioLighting(scene, THREE_NS, { fogDensity: 0.032, shadowBounds: 10 });

  // Etapa 01: Maqueta arquitectónica compacta con 3 balizas radar y dron en órbita
  const stage1 = createArchitecturalCompound(THREE_NS, { detail: 'compact' });
  stage1.group.scale.setScalar(0.84);

  const mastMat = new THREE_NS.MeshStandardMaterial({ color: 0x9CB2C8, roughness: 0.32, metalness: 0.72 });
  const beaconMat = new THREE_NS.MeshBasicMaterial({ color: 0xC8DDF0 });
  const mastGeo = new THREE_NS.CylinderGeometry(0.035, 0.055, 2.1, 10);
  const tipGeo = new THREE_NS.OctahedronGeometry(0.16, 0);
  const pulseGeo = new THREE_NS.TorusGeometry(1.0, 0.018, 8, 40);

  const miniTowers: [number, number][] = [
    [-2.1, 1.6],
    [-2.5, -1.4],
    [2.5, -0.35],
  ];
  const miniPulses: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; phase: number }[] = [];

  miniTowers.forEach(([x, z], idx) => {
    const gy = stage1.getElevation(x, z);
    const tower = new THREE_NS.Group();
    tower.position.set(x, gy, z);
    const mast = new THREE_NS.Mesh(mastGeo, mastMat);
    mast.position.y = 1.05;
    tower.add(mast);
    const tip = new THREE_NS.Mesh(tipGeo, beaconMat);
    tip.position.y = 2.2;
    tower.add(tip);

    const pMat = new THREE_NS.MeshBasicMaterial({
      color: 0x83B8D8,
      transparent: true,
      opacity: 0.5,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    });
    const pMesh = new THREE_NS.Mesh(pulseGeo, pMat);
    pMesh.rotation.x = Math.PI / 2;
    pMesh.position.y = 2.1;
    tower.add(pMesh);
    miniPulses.push({ mesh: pMesh, mat: pMat, phase: idx * 0.33 });

    stage1.group.add(tower);
  });

  // Dron en órbita sobre el complejo compacto para coherencia visual con la Lámina 04
  const orbitDrone = new THREE_NS.Group();
  orbitDrone.add(new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.24, 0.06, 0.28), mastMat));
  const armGeo = new THREE_NS.BoxGeometry(0.56, 0.02, 0.03);
  const arm1 = new THREE_NS.Mesh(armGeo, mastMat);
  arm1.rotation.y = Math.PI * 0.25;
  const arm2 = new THREE_NS.Mesh(armGeo, mastMat);
  arm2.rotation.y = -Math.PI * 0.25;
  orbitDrone.add(arm1, arm2);
  const halo = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.42, 0.014, 8, 32),
    new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.8 }),
  );
  halo.rotation.x = Math.PI / 2;
  orbitDrone.add(halo);
  stage1.group.add(orbitDrone);
  scene.add(stage1.group);

  // Etapa 02: Ondas tridimensionales de radiofrecuencia
  const stage2 = createRfWaveField(THREE_NS, { compact: true });
  stage2.group.visible = false;
  stage2.group.scale.setScalar(0.92);
  scene.add(stage2.group);

  // Etapa 03: Plataforma aérea UAV genérica
  const stage3 = createGenericUavAssembly(THREE_NS);
  stage3.group.visible = false;
  stage3.group.scale.setScalar(0.92);
  scene.add(stage3.group);

  let currentStage = 'etapa-1';

  const switchGroup = (activeKey: string, reduced: boolean) => {
    currentStage = activeKey;
    const entries: [string, typeof stage1.group][] = [
      ['etapa-1', stage1.group],
      ['etapa-2', stage2.group],
      ['etapa-3', stage3.group],
    ];

    for (const [key, grp] of entries) {
      gsap.killTweensOf([grp.scale, grp.position, grp.rotation]);
      if (key === activeKey) {
        grp.visible = true;
        const targetScale = key === 'etapa-1' ? 0.84 : 1.0;
        if (reduced) {
          grp.scale.setScalar(targetScale);
          grp.position.y = 0;
        } else {
          grp.scale.setScalar(targetScale * 0.9);
          grp.position.y = -0.24;
          gsap.to(grp.scale, {
            x: targetScale,
            y: targetScale,
            z: targetScale,
            duration: 0.52,
            ease: 'power3.out',
          });
          gsap.to(grp.position, { y: 0, duration: 0.52, ease: 'power3.out' });
        }
      } else {
        grp.visible = false;
      }
    }
  };

  return {
    applyState(state, reduced) {
      const next = String(state.stageId ?? 'etapa-1');
      switchGroup(next, reduced);
    },
    update(elapsed) {
      if (currentStage === 'etapa-1') {
        stage1.animate(elapsed);
        stage1.group.rotation.y = Math.sin(elapsed * 0.2) * 0.22;
        for (const p of miniPulses) {
          const cycle = (elapsed * 0.45 + p.phase) % 1;
          const rad = 0.25 + cycle * 2.15;
          p.mesh.scale.set(rad, rad, 1);
          p.mat.opacity = 0.65 * (1 - cycle);
        }
        const a = elapsed * 0.55;
        orbitDrone.position.set(Math.cos(a) * 1.65, 2.55 + Math.sin(a * 2) * 0.16, Math.sin(a) * 1.25);
        orbitDrone.rotation.y = -a;
      } else if (currentStage === 'etapa-2') {
        stage2.animate(elapsed);
      } else if (currentStage === 'etapa-3') {
        stage3.animate(elapsed);
        stage3.group.rotation.y = elapsed * 0.26;
      }
    },
    dispose() {
      gsap.killTweensOf([
        stage1.group.scale,
        stage1.group.position,
        stage2.group.scale,
        stage2.group.position,
        stage3.group.scale,
        stage3.group.position,
      ]);
    },
  };
};
