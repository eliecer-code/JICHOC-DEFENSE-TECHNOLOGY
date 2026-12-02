import gsap from 'gsap';
import type { CameraPreset, WorldBuilder } from '../types';
import {
  createArchitecturalCompound,
  createGenericUavAssembly,
  createRfWaveField,
  setupStudioLighting,
} from '../shared/builders';

export const shieldStagesPresets: CameraPreset[] = [
  { id: 'etapa-1', radius: 10.6, theta: 0.56, phi: 1.04, target: [0, 0.25, 0.1] },
  { id: 'etapa-2', radius: 9.2, theta: 0.14, phi: 1.24, target: [0, 0.05, 0] },
  { id: 'etapa-3', radius: 7.4, theta: 0.58, phi: 1.12, target: [0, 0.2, 0] },
];

export const buildShieldStagesWorld: WorldBuilder = (scene, THREE) => {
  setupStudioLighting(scene, THREE, { fogDensity: 0.032, shadowBounds: 10 });

  // Etapa 01: Maqueta arquitectónica y relieve
  const stage1 = createArchitecturalCompound(THREE, { detail: 'compact' });
  stage1.group.scale.setScalar(0.84);
  scene.add(stage1.group);

  // Etapa 02: Ondas tridimensionales de radiofrecuencia
  const stage2 = createRfWaveField(THREE, { compact: true });
  stage2.group.visible = false;
  stage2.group.scale.setScalar(0.92);
  scene.add(stage2.group);

  // Etapa 03: Plataforma aérea UAV genérica
  const stage3 = createGenericUavAssembly(THREE);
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
