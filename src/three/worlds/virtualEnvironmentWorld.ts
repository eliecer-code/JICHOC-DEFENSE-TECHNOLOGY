import gsap from 'gsap';
import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import { createArchitecturalCompound, createParticleField, setupStudioLighting } from '../shared/builders';

export const virtualEnvPresets: CameraPreset[] = [
  { id: 'overview', radius: 14.6, theta: 0.56, phi: 1.02, target: [0, 0.78, 0.1] },
  { id: 'central', radius: 8.6, theta: 0.34, phi: 1.04, target: [-0.2, 0.75, -0.1] },
  { id: 'corridor', radius: 10.8, theta: -0.68, phi: 1.05, target: [-0.7, 0.58, 0.4] },
  { id: 'elevated', radius: 14.8, theta: 0.14, phi: 0.52, target: [0, 0.3, 0] },
];

interface TowerSpec {
  x: number;
  z: number;
  height: number;
  beaconColor: number;
  waveColor: number;
  phaseOffset: number;
}

interface DroneTrackSpec {
  rx: number;
  rz: number;
  altBase: number;
  altAmp: number;
  speed: number;
  phase: number;
  dir: 1 | -1;
  tiltBias: number;
}

const TOWER_SPECS: TowerSpec[] = [
  // Torre 1 (Sur-Oeste · primer plano, referencia visual principal)
  { x: -2.55, z: 2.05, height: 3.15, beaconColor: 0x83B8D8, waveColor: 0x83B8D8, phaseOffset: 0.0 },
  // Torre 2 (Norte-Oeste · perímetro izquierdo)
  { x: -3.25, z: -1.75, height: 2.95, beaconColor: 0xC8DDF0, waveColor: 0x5EA8D6, phaseOffset: 0.33 },
  // Torre 3 (Este · perímetro derecho)
  { x: 3.25, z: -0.45, height: 3.05, beaconColor: 0x3185B9, waveColor: 0x3185B9, phaseOffset: 0.66 },
];

const DRONE_SPECS: DroneTrackSpec[] = [
  // Dron 1: trayectoria central sobre el complejo dentro del triángulo de torres
  { rx: 2.35, rz: 1.85, altBase: 3.15, altAmp: 0.32, speed: 0.42, phase: 0.3, dir: 1, tiltBias: 0.14 },
  // Dron 2: patrulla perimetral norte-este
  { rx: 3.75, rz: 2.75, altBase: 3.65, altAmp: 0.38, speed: 0.31, phase: 2.1, dir: -1, tiltBias: 0.12 },
  // Dron 3: patrulla media-alta cruzada
  { rx: 3.1, rz: 3.35, altBase: 2.85, altAmp: 0.28, speed: 0.36, phase: 4.1, dir: 1, tiltBias: 0.13 },
  // Dron 4: órbita amplia exterior
  { rx: 4.35, rz: 3.55, altBase: 4.05, altAmp: 0.35, speed: 0.24, phase: 5.2, dir: -1, tiltBias: 0.1 },
];

export const buildVirtualEnvironmentWorld: WorldBuilder = (scene, THREE_NS) => {
  const lights = setupStudioLighting(scene, THREE_NS, { fogDensity: 0.025, shadowBounds: 12 });

  // 1. Maqueta arquitectónica y entorno topográfico existente (se conserva íntegramente)
  const env = createArchitecturalCompound(THREE_NS, { detail: 'full' });
  scene.add(env.group);

  const particles = createParticleField(THREE_NS, 150, 5.5, 13.5, 0x83B8D8, 0.11);
  particles.position.y = 1.6;
  scene.add(particles);

  // =========================================================================
  // 2. Tres torres con antena (inspiradas en los mástiles de referencia)
  //    + ondas tipo radar expansivas desde cada torre
  // =========================================================================
  const radarLayer = new THREE_NS.Group();
  scene.add(radarLayer);

  const mastMat = new THREE_NS.MeshStandardMaterial({
    color: 0x9CB2C8,
    roughness: 0.32,
    metalness: 0.72,
  });
  const basePadMat = new THREE_NS.MeshStandardMaterial({
    color: 0x102236,
    roughness: 0.45,
    metalness: 0.55,
  });
  const collarMat = new THREE_NS.MeshStandardMaterial({
    color: 0x1D3B59,
    roughness: 0.28,
    metalness: 0.8,
  });

  // Geometrías compartidas (Ponytail)
  const basePadGeo = new THREE_NS.CylinderGeometry(0.32, 0.38, 0.1, 24);
  const baseRingGeo = new THREE_NS.TorusGeometry(0.46, 0.028, 10, 48);
  const collarGeo = new THREE_NS.CylinderGeometry(0.095, 0.095, 0.12, 16);
  const beaconGeo = new THREE_NS.OctahedronGeometry(0.24, 0);
  const beaconWireGeo = new THREE_NS.EdgesGeometry(beaconGeo);
  const pulseRingGeo = new THREE_NS.TorusGeometry(1.0, 0.014, 8, 64);
  const sweepArcGeo = new THREE_NS.RingGeometry(0.28, 2.35, 28, 1, 0, Math.PI * 0.28);

  const towerTips: THREE.Vector3[] = [];
  const towerBeacons: THREE.Group[] = [];
  const towerSweeps: THREE.Mesh[] = [];
  const towerPulses: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; phase: number }[] = [];

  for (const spec of TOWER_SPECS) {
    const groundY = env.getElevation(spec.x, spec.z);
    const towerGroup = new THREE_NS.Group();
    towerGroup.position.set(spec.x, groundY, spec.z);

    // Pedestal y anillo luminoso en la base
    const pad = new THREE_NS.Mesh(basePadGeo, basePadMat);
    pad.position.y = 0.05;
    pad.receiveShadow = true;
    pad.castShadow = true;
    towerGroup.add(pad);

    const baseRingMat = new THREE_NS.MeshBasicMaterial({
      color: spec.beaconColor,
      transparent: true,
      opacity: 0.82,
    });
    const baseRing = new THREE_NS.Mesh(baseRingGeo, baseRingMat);
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.04;
    towerGroup.add(baseRing);

    // Mástil metálico esbelto
    const mastGeo = new THREE_NS.CylinderGeometry(0.042, 0.072, spec.height, 14);
    const mast = new THREE_NS.Mesh(mastGeo, mastMat);
    mast.position.y = spec.height * 0.5;
    mast.castShadow = true;
    towerGroup.add(mast);

    // Collares emisores de antena cerca de la cúspide
    for (const frac of [0.76, 0.88]) {
      const collar = new THREE_NS.Mesh(collarGeo, collarMat);
      collar.position.y = spec.height * frac;
      towerGroup.add(collar);
    }

    // Cabezal romboidal luminoso (octaedro de referencia en la cúspide)
    const tipLocalY = spec.height + 0.22;
    const beaconHolder = new THREE_NS.Group();
    beaconHolder.position.y = tipLocalY;

    const beaconMat = new THREE_NS.MeshPhysicalMaterial({
      color: spec.beaconColor,
      emissive: spec.beaconColor,
      emissiveIntensity: 0.85,
      roughness: 0.14,
      metalness: 0.35,
      clearcoat: 0.8,
    });
    const beaconMesh = new THREE_NS.Mesh(beaconGeo, beaconMat);
    beaconMesh.scale.set(0.82, 1.18, 0.82);
    beaconHolder.add(beaconMesh);

    const beaconWire = new THREE_NS.LineSegments(
      beaconWireGeo,
      new THREE_NS.LineBasicMaterial({ color: 0xF4F6F8, transparent: true, opacity: 0.85 }),
    );
    beaconWire.scale.copy(beaconMesh.scale);
    beaconHolder.add(beaconWire);

    towerGroup.add(beaconHolder);
    towerBeacons.push(beaconHolder);

    // 3 ondas circulares tipo radar que se expanden continuamente desde la antena
    for (let w = 0; w < 3; w++) {
      const waveMat = new THREE_NS.MeshBasicMaterial({
        color: spec.waveColor,
        transparent: true,
        opacity: 0.5,
        blending: THREE_NS.AdditiveBlending,
        depthWrite: false,
      });
      const waveRing = new THREE_NS.Mesh(pulseRingGeo, waveMat);
      waveRing.rotation.x = Math.PI / 2;
      waveRing.position.y = tipLocalY - 0.16;
      towerGroup.add(waveRing);
      towerPulses.push({
        mesh: waveRing,
        mat: waveMat,
        phase: (spec.phaseOffset + w / 3) % 1,
      });
    }

    // Barrido sectorial rotativo sutil tipo radar alrededor de la antena
    const sweepMat = new THREE_NS.MeshBasicMaterial({
      color: spec.waveColor,
      transparent: true,
      opacity: 0.13,
      side: THREE_NS.DoubleSide,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    });
    const sweepMesh = new THREE_NS.Mesh(sweepArcGeo, sweepMat);
    sweepMesh.rotation.x = -Math.PI / 2;
    sweepMesh.position.y = tipLocalY - 0.18;
    sweepMesh.rotation.z = spec.phaseOffset * Math.PI * 2;
    towerGroup.add(sweepMesh);
    towerSweeps.push(sweepMesh);

    radarLayer.add(towerGroup);
    towerTips.push(new THREE_NS.Vector3(spec.x, groundY + tipLocalY, spec.z));
  }

  // Triángulo base tenue que une las 3 antenas para evidenciar la geometría de triangulación
  const baseTriangleGeo = new THREE_NS.BufferGeometry().setFromPoints([
    towerTips[0],
    towerTips[1],
    towerTips[2],
    towerTips[0],
  ]);
  const baseTriangleLine = new THREE_NS.Line(
    baseTriangleGeo,
    new THREE_NS.LineBasicMaterial({
      color: 0x3185B9,
      transparent: true,
      opacity: 0.34,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    }),
  );
  radarLayer.add(baseTriangleLine);

  // =========================================================================
  // 3. Drones en vuelo alrededor del espacio aéreo (geometría compartida)
  // =========================================================================
  const droneBodyGeo = new THREE_NS.BoxGeometry(0.24, 0.065, 0.3);
  const droneCanopyGeo = new THREE_NS.SphereGeometry(0.085, 14, 10);
  const droneArmGeo = new THREE_NS.BoxGeometry(0.58, 0.022, 0.032);
  const rotorDiscGeo = new THREE_NS.CylinderGeometry(0.115, 0.115, 0.008, 16);
  const rotorBladeGeo = new THREE_NS.BoxGeometry(0.21, 0.008, 0.024);

  const droneBodyMat = new THREE_NS.MeshStandardMaterial({
    color: 0x1A2E44,
    roughness: 0.3,
    metalness: 0.72,
  });
  const droneArmMat = new THREE_NS.MeshStandardMaterial({
    color: 0x0D1928,
    roughness: 0.4,
    metalness: 0.55,
  });
  const droneBeaconMat = new THREE_NS.MeshBasicMaterial({ color: 0xF4F6F8 });
  const rotorDiscMat = new THREE_NS.MeshBasicMaterial({
    color: 0x83B8D8,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  const rotorBladeMat = new THREE_NS.MeshBasicMaterial({
    color: 0xC8DDF0,
    transparent: true,
    opacity: 0.75,
  });

  const rotorOffsets: [number, number][] = [
    [0.2, 0.2],
    [-0.2, 0.2],
    [0.2, -0.2],
    [-0.2, -0.2],
  ];

  interface DroneRuntime {
    group: THREE.Group;
    rotors: THREE.Group[];
    spec: DroneTrackSpec;
    pos: THREE.Vector3;
    nextPos: THREE.Vector3;
  }

  const drones: DroneRuntime[] = [];

  for (const spec of DRONE_SPECS) {
    const dGroup = new THREE_NS.Group();

    const body = new THREE_NS.Mesh(droneBodyGeo, droneBodyMat);
    dGroup.add(body);

    const canopy = new THREE_NS.Mesh(droneCanopyGeo, droneBeaconMat);
    canopy.scale.set(0.85, 0.5, 1.15);
    canopy.position.set(0, 0.042, 0.02);
    dGroup.add(canopy);

    const armA = new THREE_NS.Mesh(droneArmGeo, droneArmMat);
    armA.rotation.y = Math.PI * 0.25;
    dGroup.add(armA);

    const armB = new THREE_NS.Mesh(droneArmGeo, droneArmMat);
    armB.rotation.y = -Math.PI * 0.25;
    dGroup.add(armB);

    const rotors: THREE.Group[] = [];
    for (const [rx, rz] of rotorOffsets) {
      const rHolder = new THREE_NS.Group();
      rHolder.position.set(rx, 0.036, rz);
      rHolder.add(new THREE_NS.Mesh(rotorDiscGeo, rotorDiscMat));
      rHolder.add(new THREE_NS.Mesh(rotorBladeGeo, rotorBladeMat));
      dGroup.add(rHolder);
      rotors.push(rHolder);
    }

    radarLayer.add(dGroup);
    drones.push({
      group: dGroup,
      rotors,
      spec,
      pos: new THREE_NS.Vector3(),
      nextPos: new THREE_NS.Vector3(),
    });
  }

  // =========================================================================
  // 4. Haces de triangulación 3D desde las 3 torres hacia el dron focalizado
  //    + retícula de intersección y proyección vertical sobre el terreno
  // =========================================================================
  const beamGeo = new THREE_NS.CylinderGeometry(0.014, 0.022, 1, 8, 1, true);
  const upAxis = new THREE_NS.Vector3(0, 1, 0);

  const triBeams: {
    beam: THREE.Mesh;
    line: THREE.Line;
    positions: Float32Array;
    tip: THREE.Vector3;
  }[] = [];

  for (let i = 0; i < towerTips.length; i++) {
    const tip = towerTips[i];
    const beamMat = new THREE_NS.MeshBasicMaterial({
      color: i === 0 ? 0x83B8D8 : i === 1 ? 0xC8DDF0 : 0x5EA8D6,
      transparent: true,
      opacity: 0.38,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
      side: THREE_NS.DoubleSide,
    });
    const beam = new THREE_NS.Mesh(beamGeo, beamMat);
    radarLayer.add(beam);

    const positions = new Float32Array([tip.x, tip.y, tip.z, 0, 3, 0]);
    const lineGeo = new THREE_NS.BufferGeometry();
    lineGeo.setAttribute('position', new THREE_NS.BufferAttribute(positions, 3));
    const line = new THREE_NS.Line(
      lineGeo,
      new THREE_NS.LineBasicMaterial({
        color: 0xF4F6F8,
        transparent: true,
        opacity: 0.72,
        blending: THREE_NS.AdditiveBlending,
        depthWrite: false,
      }),
    );
    radarLayer.add(line);
    triBeams.push({ beam, line, positions, tip });
  }

  // Halo de intersección 3D alrededor del dron triangulado
  const lockGroup = new THREE_NS.Group();
  const lockOuter = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.46, 0.014, 8, 48),
    new THREE_NS.MeshBasicMaterial({
      color: 0x83B8D8,
      transparent: true,
      opacity: 0.88,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    }),
  );
  const lockInner = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.32, 0.011, 8, 36),
    new THREE_NS.MeshBasicMaterial({
      color: 0xF4F6F8,
      transparent: true,
      opacity: 0.75,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    }),
  );
  lockInner.rotation.x = Math.PI / 2;
  lockGroup.add(lockOuter, lockInner);
  radarLayer.add(lockGroup);

  // Línea vertical de proyección y marcador sobre el terreno bajo el dron triangulado
  const dropPositions = new Float32Array([0, 3, 0, 0, 0, 0]);
  const dropGeo = new THREE_NS.BufferGeometry();
  dropGeo.setAttribute('position', new THREE_NS.BufferAttribute(dropPositions, 3));
  const dropLine = new THREE_NS.Line(
    dropGeo,
    new THREE_NS.LineBasicMaterial({
      color: 0x83B8D8,
      transparent: true,
      opacity: 0.45,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    }),
  );
  radarLayer.add(dropLine);

  const groundMarker = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.28, 0.015, 8, 32),
    new THREE_NS.MeshBasicMaterial({
      color: 0x83B8D8,
      transparent: true,
      opacity: 0.65,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    }),
  );
  groundMarker.rotation.x = Math.PI / 2;
  radarLayer.add(groundMarker);

  // Vectores temporales reutilizables (sin asignaciones por frame)
  const beamDir = new THREE_NS.Vector3();
  const beamMid = new THREE_NS.Vector3();
  const trackedPos = new THREE_NS.Vector3();
  const smoothedTarget = new THREE_NS.Vector3(0, 3.15, 0);
  let targetInitialized = false;

  const sampleDronePosition = (spec: DroneTrackSpec, t: number, out: THREE.Vector3) => {
    const ang = t * spec.speed * spec.dir + spec.phase;
    const x = Math.cos(ang) * spec.rx + Math.sin(ang * 0.5) * 0.45;
    const z = Math.sin(ang) * spec.rz + Math.cos(ang * 0.7) * 0.35;
    const y = spec.altBase + Math.sin(ang * 1.4 + spec.phase) * spec.altAmp;
    out.set(x, y, z);
  };

  const updateRadarAndDrones = (elapsed: number, isReduced: boolean) => {
    const t = isReduced ? 1.8 : elapsed;

    // Animar cabezales de torre, ondas expansivas tipo radar y barrido sectorial
    for (let i = 0; i < towerBeacons.length; i++) {
      towerBeacons[i].rotation.y = t * 0.7 + i * 1.2;
      towerSweeps[i].rotation.z = -t * 1.15 + TOWER_SPECS[i].phaseOffset * Math.PI * 2;
    }

    for (const p of towerPulses) {
      const cycle = isReduced ? p.phase : (t * 0.38 + p.phase) % 1;
      const radius = 0.25 + cycle * 3.45;
      p.mesh.scale.set(radius, radius, 1);
      // Desvanecimiento suave al expandirse la onda radar
      const fadeIn = Math.min(1, cycle * 5.0);
      const fadeOut = Math.pow(1 - cycle, 1.55);
      p.mat.opacity = 0.62 * fadeIn * fadeOut;
    }

    // Actualizar posición y orientación de los 4 drones en vuelo
    for (let i = 0; i < drones.length; i++) {
      const d = drones[i];
      sampleDronePosition(d.spec, t, d.pos);
      sampleDronePosition(d.spec, t + 0.08, d.nextPos);
      d.group.position.copy(d.pos);
      d.group.lookAt(d.nextPos);
      d.group.rotateZ(d.spec.tiltBias * d.spec.dir);
      d.group.rotateX(0.08);

      const spin = isReduced ? 0.5 : elapsed * 24 + i * 1.7;
      for (let r = 0; r < d.rotors.length; r++) {
        d.rotors[r].rotation.y = r % 2 === 0 ? spin : -spin;
      }
    }

    // Elegir el dron focalizado para triangulación (alternando suavemente entre drones en vuelo)
    const activeIdx = isReduced ? 0 : Math.floor(elapsed / 7.5) % drones.length;
    trackedPos.copy(drones[activeIdx].pos);
    if (!targetInitialized || isReduced) {
      smoothedTarget.copy(trackedPos);
      targetInitialized = true;
    } else {
      smoothedTarget.lerp(trackedPos, 0.14);
    }

    // Actualizar los 3 haces de triangulación desde cada torre hacia el dron
    for (const tb of triBeams) {
      beamDir.subVectors(smoothedTarget, tb.tip);
      const dist = Math.max(0.05, beamDir.length());
      beamMid.addVectors(tb.tip, smoothedTarget).multiplyScalar(0.5);

      tb.beam.position.copy(beamMid);
      tb.beam.scale.set(1, dist, 1);
      tb.beam.quaternion.setFromUnitVectors(upAxis, beamDir.normalize());

      tb.positions[3] = smoothedTarget.x;
      tb.positions[4] = smoothedTarget.y;
      tb.positions[5] = smoothedTarget.z;
      (tb.line.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    // Actualizar halo de intersección 3D y proyección al terreno
    lockGroup.position.copy(smoothedTarget);
    lockOuter.rotation.z = t * 1.25;
    lockOuter.rotation.y = t * 0.6;
    lockInner.rotation.z = -t * 1.6;
    const pulseScale = 1 + Math.sin(t * 4.2) * 0.07;
    lockGroup.scale.setScalar(pulseScale);

    const dropGroundY = env.getElevation(smoothedTarget.x, smoothedTarget.z) + 0.06;
    dropPositions[0] = smoothedTarget.x;
    dropPositions[1] = smoothedTarget.y - 0.14;
    dropPositions[2] = smoothedTarget.z;
    dropPositions[3] = smoothedTarget.x;
    dropPositions[4] = dropGroundY;
    dropPositions[5] = smoothedTarget.z;
    (dropLine.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;

    groundMarker.position.set(smoothedTarget.x, dropGroundY, smoothedTarget.z);
    groundMarker.scale.setScalar(0.95 + Math.sin(t * 3.5) * 0.12);
  };

  // Estado inicial inmediato antes del primer frame
  updateRadarAndDrones(1.8, true);

  let initialized = false;
  let reducedMode = false;

  return {
    applyState(_state, reduced) {
      reducedMode = reduced;
      if (!initialized) {
        initialized = true;
        if (!reduced) {
          env.campus.scale.set(0.94, 0.72, 0.94);
          gsap.to(env.campus.scale, {
            x: 1,
            y: 1,
            z: 1,
            duration: 0.85,
            ease: 'power3.out',
          });
        }
      }
      if (reduced) {
        updateRadarAndDrones(1.8, true);
      }
    },
    update(elapsed) {
      env.animate(elapsed);
      updateRadarAndDrones(elapsed, reducedMode);
      // Variación ambiental suave de luz solar proyectada
      lights.key.position.x = 9 + Math.sin(elapsed * 0.18) * 1.6;
      lights.key.position.z = 8 + Math.cos(elapsed * 0.18) * 1.4;
      particles.rotation.y = elapsed * 0.015;
    },
    dispose() {
      gsap.killTweensOf(env.campus.scale);
    },
  };
};
