import gsap from 'gsap';
import type * as THREE_NS from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import {
  createArchitecturalCompound,
  createIntelligenceKnowledgeCluster,
  createLayered4DStructure,
  createParticleField,
  createResearchCenterHub,
  setupStudioLighting,
} from '../shared/builders';

export const techCenterPresets: CameraPreset[] = [
  { id: 'ecosystem', radius: 12.2, theta: 0.32, phi: 1.06, target: [0, 0.15, 0] },
  { id: 'shield', radius: 10.2, theta: 0.52, phi: 1.04, target: [0, 0.2, 0] },
  { id: 'intelligence', radius: 9.4, theta: 0.24, phi: 1.15, target: [0, 0.15, 0] },
  { id: 'simlab', radius: 10.4, theta: 0.65, phi: 1.02, target: [0, 0.25, 0] },
  { id: 'research', radius: 9.6, theta: 0.38, phi: 1.06, target: [0, 0.1, 0] },
];

/**
 * Reutiliza una única instancia de cada una de las 4 estaciones (Ponytail + §19):
 * - En 'ecosystem', las 4 estaciones orbitan en cuadrantes conectadas al núcleo OSRF + IA.
 * - Al elegir un nodo individual, esa misma estación se desplaza y escala suavemente al centro.
 */
export const buildTechCenterWorld: WorldBuilder = (scene, THREE) => {
  setupStudioLighting(scene, THREE, { fogDensity: 0.032, shadowBounds: 12 });

  const worldRoot = new THREE.Group();
  scene.add(worldRoot);

  // Núcleo central y enlaces del ecosistema integrado
  const hubFrame = new THREE.Group();
  const centralCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.95, 2),
    new THREE.MeshPhysicalMaterial({
      color: 0x235B88,
      emissive: 0x133B5C,
      emissiveIntensity: 0.95,
      roughness: 0.14,
      metalness: 0.72,
      clearcoat: 0.92,
      flatShading: true,
    }),
  );
  hubFrame.add(centralCore);

  const coreCage = new THREE.LineSegments(
    new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.36, 1)),
    new THREE.LineBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.74 }),
  );
  hubFrame.add(coreCage);

  const orbitRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.55, 0.02, 12, 120),
    new THREE.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.58 }),
  );
  orbitRing.rotation.x = Math.PI / 2;
  hubFrame.add(orbitRing);

  const quadCoords: Record<'shield' | 'intelligence' | 'simlab' | 'research', [number, number, number]> = {
    shield: [-3.35, 0.1, 1.2],
    intelligence: [3.35, 0.2, 1.2],
    simlab: [-2.85, 0.15, -2.15],
    research: [2.85, 0.15, -2.15],
  };

  for (const pos of Object.values(quadCoords)) {
    const qp = new THREE.Vector3(...pos);
    const link = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      qp.clone().multiplyScalar(0.52).add(new THREE.Vector3(0, 0.48, 0)),
      qp,
    ]);
    hubFrame.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(link, 28, 0.02, 8, false),
        new THREE.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.66 }),
      ),
    );
  }
  worldRoot.add(hubFrame);

  // Las 4 estaciones únicas reutilizables
  const shieldStation = createArchitecturalCompound(THREE, { detail: 'compact' });
  const intelStation = createIntelligenceKnowledgeCluster(THREE, { scale: 1 });
  const simlabStation = createLayered4DStructure(THREE);
  const researchStation = createResearchCenterHub(THREE);

  worldRoot.add(shieldStation.group, intelStation.group, simlabStation.group, researchStation.group);

  const stationEntries: {
    id: 'shield' | 'intelligence' | 'simlab' | 'research';
    group: THREE_NS.Group;
    ecoScale: number;
    soloScale: number;
  }[] = [
    { id: 'shield', group: shieldStation.group, ecoScale: 0.25, soloScale: 0.84 },
    { id: 'intelligence', group: intelStation.group, ecoScale: 0.44, soloScale: 1.14 },
    { id: 'simlab', group: simlabStation.group, ecoScale: 0.32, soloScale: 0.86 },
    { id: 'research', group: researchStation.group, ecoScale: 0.42, soloScale: 1.08 },
  ];

  const particles = createParticleField(THREE, 160, 4.2, 12.0, 0x83B8D8, 0.12);
  scene.add(particles);

  let activeNode = 'ecosystem';

  const applyLayout = (mode: string, reduced: boolean) => {
    activeNode = mode;
    const isEco = mode === 'ecosystem';
    hubFrame.visible = isEco;
    if (!isEco) worldRoot.rotation.y = 0;

    for (const st of stationEntries) {
      gsap.killTweensOf([st.group.position, st.group.scale]);
      if (isEco) {
        st.group.visible = true;
        const [qx, qy, qz] = quadCoords[st.id];
        if (reduced) {
          st.group.position.set(qx, qy, qz);
          st.group.scale.setScalar(st.ecoScale);
        } else {
          gsap.to(st.group.position, { x: qx, y: qy, z: qz, duration: 0.52, ease: 'power3.out' });
          gsap.to(st.group.scale, {
            x: st.ecoScale,
            y: st.ecoScale,
            z: st.ecoScale,
            duration: 0.52,
            ease: 'power3.out',
          });
        }
      } else if (st.id === mode) {
        st.group.visible = true;
        if (reduced) {
          st.group.position.set(0, 0, 0);
          st.group.scale.setScalar(st.soloScale);
        } else {
          gsap.to(st.group.position, { x: 0, y: 0, z: 0, duration: 0.52, ease: 'power3.out' });
          gsap.to(st.group.scale, {
            x: st.soloScale,
            y: st.soloScale,
            z: st.soloScale,
            duration: 0.52,
            ease: 'power3.out',
          });
        }
      } else {
        st.group.visible = false;
      }
    }
  };

  applyLayout('ecosystem', true);

  return {
    applyState(state, reduced) {
      applyLayout(String(state.nodeId ?? 'ecosystem'), reduced);
    },
    update(elapsed) {
      if (activeNode === 'ecosystem') {
        centralCore.rotation.y = elapsed * 0.25;
        coreCage.rotation.y = -elapsed * 0.16;
        shieldStation.animate(elapsed);
        intelStation.animate(elapsed);
        simlabStation.applyChoreography(
          0.55 + Math.sin(elapsed) * 0.25,
          0.75,
          (Math.sin(elapsed * 1.1) + 1) * 0.5,
          0,
        );
        researchStation.animate(elapsed);
        worldRoot.rotation.y = Math.sin(elapsed * 0.16) * 0.2;
      } else if (activeNode === 'shield') {
        shieldStation.animate(elapsed);
        shieldStation.group.rotation.y = Math.sin(elapsed * 0.2) * 0.24;
      } else if (activeNode === 'intelligence') {
        intelStation.animate(elapsed);
      } else if (activeNode === 'simlab') {
        const scan = (Math.sin(elapsed * 1.1) + 1) * 0.5;
        simlabStation.applyChoreography(
          0.65 + Math.sin(elapsed * 0.7) * 0.3,
          0.82,
          scan,
          Math.sin(elapsed * 0.4) * 0.25,
        );
        simlabStation.group.rotation.y = elapsed * 0.15;
      } else if (activeNode === 'research') {
        researchStation.animate(elapsed);
        researchStation.group.rotation.y = elapsed * 0.14;
      }
      particles.rotation.y = elapsed * 0.02;
    },
    dispose() {
      for (const st of stationEntries) {
        gsap.killTweensOf([st.group.position, st.group.scale]);
      }
    },
  };
};
