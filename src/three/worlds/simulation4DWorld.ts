import type { CameraPreset, WorldBuilder } from '../types';
import { createLayered4DStructure, createParticleField, setupStudioLighting } from '../shared/builders';

export const simulation4DPresets: CameraPreset[] = [
  { id: 'spacetime', radius: 11.2, theta: 0.68, phi: 1.02, target: [0, 0.35, 0] },
];

function smoothStep01(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Secuencia animada protagonista de 6 etapas continuas para Simulación 4D (X · Y · Z · T):
 * 0: Objeto completo integrado
 * 1: Separación progresiva de capas
 * 2: Exposición de estructura tridimensional
 * 3: Evolución visual temporal T
 * 4: Reorganización sincronizada de componentes
 * 5: Reintegración armónica
 */
export const buildSimulation4DWorld: WorldBuilder = (scene, THREE) => {
  setupStudioLighting(scene, THREE, { fogDensity: 0.028, shadowBounds: 11 });

  const structure = createLayered4DStructure(THREE);
  structure.group.scale.setScalar(1.08);
  scene.add(structure.group);

  // Anillos orbitales exteriores de referencia temporal T
  const outerTimeRing = new THREE.Mesh(
    new THREE.TorusGeometry(4.45, 0.016, 10, 128),
    new THREE.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.42 }),
  );
  outerTimeRing.rotation.x = Math.PI / 2;
  outerTimeRing.position.y = -1.32;
  scene.add(outerTimeRing);

  const particles = createParticleField(THREE, 170, 4.8, 12.5, 0x83B8D8, 0.12);
  scene.add(particles);

  let paused = false;
  let manualPhase: number | null = null;
  let simTime = 0;
  let onPhaseCallback: ((phaseIdx: number) => void) | null = null;
  let lastReportedPhase = -1;

  const evaluateAtCycle = (cycleNorm: number) => {
    // cycleNorm en [0, 6)
    const seg = Math.floor(cycleNorm) % 6;
    const local = smoothStep01(cycleNorm - Math.floor(cycleNorm));

    let explode = 0;
    let struct = 0.2;
    let scan = 0.15;
    let reorg = 0;

    switch (seg) {
      case 0: // 1. Objeto completo
        explode = 0.08 * local;
        struct = 0.25;
        scan = 0.15 + 0.15 * local;
        reorg = 0;
        break;
      case 1: // 2. Separar progresivamente sus capas
        explode = 0.08 + 0.92 * local;
        struct = 0.25 + 0.35 * local;
        scan = 0.3;
        reorg = 0;
        break;
      case 2: // 3. Mostrar su estructura tridimensional
        explode = 1.0;
        struct = 0.6 + 0.4 * local;
        scan = 0.3 + 0.2 * local;
        reorg = 0.25 * local;
        break;
      case 3: // 4. Introducir evolución visual temporal T
        explode = 1.0;
        struct = 1.0;
        scan = 0.05 + 0.92 * local;
        reorg = 0.25;
        break;
      case 4: // 5. Reorganizar sus componentes
        explode = 1.0 - 0.35 * local;
        struct = 1.0 - 0.3 * local;
        scan = 0.97 - 0.47 * local;
        reorg = 0.25 + Math.sin(local * Math.PI) * 0.85;
        break;
      case 5: // 6. Regresar a una composición integrada
        explode = 0.65 * (1 - local);
        struct = 0.7 - 0.45 * local;
        scan = 0.5 - 0.35 * local;
        reorg = 0.25 * (1 - local);
        break;
    }

    structure.applyChoreography(explode, struct, scan, reorg);

    if (seg !== lastReportedPhase && onPhaseCallback) {
      lastReportedPhase = seg;
      onPhaseCallback(seg);
    }
  };

  return {
    applyState(state, reduced) {
      paused = Boolean(state.paused);
      onPhaseCallback = (state.onPhaseChange as ((p: number) => void) | undefined) ?? null;
      const mp = state.selectedPhase;
      manualPhase = typeof mp === 'number' ? mp : null;

      if (manualPhase !== null) {
        evaluateAtCycle(manualPhase + 0.65);
      } else if (reduced) {
        structure.applyChoreography(0.75, 0.85, 0.55, 0.15);
      }
    },
    update(_elapsed, dt) {
      if (!paused && manualPhase === null) {
        simTime += dt;
        const cycleNorm = ((simTime / 2.8) % 6 + 6) % 6; // ~16.8s por ciclo completo de 6 etapas
        evaluateAtCycle(cycleNorm);
      }
      if (!paused) {
        structure.group.rotation.y += dt * 0.14;
        outerTimeRing.rotation.z += dt * 0.12;
        particles.rotation.y += dt * 0.02;
      }
    },
  };
};
