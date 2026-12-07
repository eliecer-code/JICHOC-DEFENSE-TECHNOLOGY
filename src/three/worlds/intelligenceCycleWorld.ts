import gsap from 'gsap';
import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import {
  createLayered4DStructure,
  createParticleField,
  createSoftGlowTexture,
  setupStudioLighting,
} from '../shared/builders';

export const intelligenceCyclePresets: CameraPreset[] = [
  { id: 'cap-1', radius: 9.2, theta: 0.18, phi: 1.18, target: [0, 0.1, 0] },
  { id: 'cap-2', radius: 9.8, theta: -0.24, phi: 1.12, target: [0, 0.1, 0] },
  { id: 'cap-3', radius: 9.6, theta: 0.35, phi: 1.16, target: [0, 0.15, 0] },
  { id: 'cap-4', radius: 9.4, theta: 0.08, phi: 1.2, target: [0, 0.25, 0] },
  { id: 'cap-5', radius: 10.2, theta: 0.62, phi: 1.02, target: [0, 0.15, 0] },
  { id: 'cap-6', radius: 9.4, theta: -0.16, phi: 1.14, target: [0, 0.2, 0] },
];

export const buildIntelligenceCycleWorld: WorldBuilder = (scene, THREE_NS) => {
  setupStudioLighting(scene, THREE_NS, { fogDensity: 0.032, shadowBounds: 10 });

  // =========================================================================
  // 01 · Observación inteligente: documentos digitales 3D organizándose
  // =========================================================================
  const cap1Group = new THREE_NS.Group();
  const folioGeo = new THREE_NS.BoxGeometry(0.76, 1.02, 0.035);
  const folioEdgesGeo = new THREE_NS.EdgesGeometry(folioGeo);
  const barTitleGeo = new THREE_NS.BoxGeometry(0.46, 0.038, 0.042);
  const barBodyGeo = new THREE_NS.BoxGeometry(0.54, 0.038, 0.042);
  const barShortGeo = new THREE_NS.BoxGeometry(0.3, 0.038, 0.042);
  const folioMat = new THREE_NS.MeshStandardMaterial({
    color: 0x1D4D73,
    emissive: 0x0E2B45,
    emissiveIntensity: 0.55,
    transparent: true,
    opacity: 0.88,
    roughness: 0.18,
    metalness: 0.4,
  });
  const lineMat = new THREE_NS.MeshBasicMaterial({ color: 0xB3D9EE, transparent: true, opacity: 0.85 });
  const borderMat = new THREE_NS.LineBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.8 });

  const cap1Folios: THREE.Group[] = [];
  for (let i = 0; i < 12; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const card = new THREE_NS.Group();
    const arcAng = (col - 1.5) * 0.44;
    const radius = 2.85;
    card.userData.targetPos = new THREE_NS.Vector3(
      Math.sin(arcAng) * radius,
      (1 - row) * 1.22,
      Math.cos(arcAng) * radius - 2.1,
    );
    card.position.copy(card.userData.targetPos);
    card.rotation.y = -arcAng * 0.65;

    card.add(new THREE_NS.Mesh(folioGeo, folioMat));
    card.add(new THREE_NS.LineSegments(folioEdgesGeo, borderMat));

    for (let l = 0; l < 5; l++) {
      const bGeo = l === 0 ? barTitleGeo : l === 4 ? barShortGeo : barBodyGeo;
      const bar = new THREE_NS.Mesh(bGeo, lineMat);
      bar.position.set(-0.03, 0.3 - l * 0.14, 0);
      card.add(bar);
    }
    cap1Group.add(card);
    cap1Folios.push(card);
  }
  const focusLens = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(1.75, 0.02, 10, 96),
    new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.45 }),
  );
  cap1Group.add(focusLens);
  scene.add(cap1Group);

  // =========================================================================
  // 02 · Reconocimiento de patrones: partículas y poliedros agrupándose
  // =========================================================================
  const cap2Group = new THREE_NS.Group();
  cap2Group.visible = false;
  const clusterCenters = [
    new THREE_NS.Vector3(-2.1, 0.55, 0.2),
    new THREE_NS.Vector3(0.1, -0.55, 0.4),
    new THREE_NS.Vector3(2.15, 0.6, -0.2),
  ];
  clusterCenters.forEach((cc) => {
    const halo = new THREE_NS.Mesh(
      new THREE_NS.TorusGeometry(1.05, 0.018, 10, 64),
      new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.55 }),
    );
    halo.position.copy(cc);
    cap2Group.add(halo);
  });

  const patternCount = 90;
  const patternInst = new THREE_NS.InstancedMesh(
    new THREE_NS.OctahedronGeometry(0.11, 0),
    new THREE_NS.MeshPhysicalMaterial({
      color: 0x83B8D8,
      emissive: 0x256896,
      emissiveIntensity: 0.75,
      roughness: 0.2,
      metalness: 0.55,
    }),
    patternCount,
  );
  patternInst.instanceMatrix.setUsage(THREE_NS.DynamicDrawUsage);
  cap2Group.add(patternInst);
  scene.add(cap2Group);

  // =========================================================================
  // 03 · Razonamiento analítico: grafo tridimensional de nodos y aristas
  // =========================================================================
  const cap3Group = new THREE_NS.Group();
  cap3Group.visible = false;
  const graphPositions: THREE.Vector3[] = [
    new THREE_NS.Vector3(0, 0.15, 0),
    new THREE_NS.Vector3(-1.8, 1.1, 0.6),
    new THREE_NS.Vector3(1.85, 1.05, 0.5),
    new THREE_NS.Vector3(-2.1, -0.85, -0.4),
    new THREE_NS.Vector3(2.05, -0.8, -0.35),
    new THREE_NS.Vector3(0, 1.65, -0.8),
    new THREE_NS.Vector3(0, -1.45, 0.85),
    new THREE_NS.Vector3(-1.1, 0.1, -1.55),
    new THREE_NS.Vector3(1.2, 0.15, -1.5),
    new THREE_NS.Vector3(-1.15, 0.25, 1.55),
    new THREE_NS.Vector3(1.15, -0.15, 1.5),
  ];
  const nodeMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x83B8D8,
    emissive: 0x1F5E8B,
    emissiveIntensity: 0.85,
    roughness: 0.16,
    metalness: 0.65,
  });
  graphPositions.forEach((gp, idx) => {
    const nMesh = new THREE_NS.Mesh(
      new THREE_NS.IcosahedronGeometry(idx === 0 ? 0.38 : 0.2, 1),
      nodeMat,
    );
    nMesh.position.copy(gp);
    cap3Group.add(nMesh);
  });

  const edgesPairs = [
    [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
    [1, 5], [2, 5], [1, 7], [2, 8], [3, 6], [4, 6],
    [1, 9], [2, 10], [9, 10], [7, 8], [3, 7], [4, 8],
  ];
  const edgeTubeMat = new THREE_NS.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.68 });
  for (const [a, b] of edgesPairs) {
    const curve = new THREE_NS.LineCurve3(graphPositions[a], graphPositions[b]);
    cap3Group.add(new THREE_NS.Mesh(new THREE_NS.TubeGeometry(curve, 8, 0.018, 6, false), edgeTubeMat));
  }
  scene.add(cap3Group);

  // =========================================================================
  // 04 · Formulación de hipótesis: estructura tridimensional ramificada
  // =========================================================================
  const cap4Group = new THREE_NS.Group();
  cap4Group.visible = false;
  const originNode = new THREE_NS.Mesh(new THREE_NS.SphereGeometry(0.34, 24, 24), nodeMat);
  originNode.position.set(0, -1.45, 0);
  cap4Group.add(originNode);

  const branchTargets = [
    { mid: new THREE_NS.Vector3(-1.35, -0.1, 0.4), top: new THREE_NS.Vector3(-2.35, 1.35, 0.6), sub: new THREE_NS.Vector3(-1.45, 1.55, -0.5), col: 0x83B8D8 },
    { mid: new THREE_NS.Vector3(0, 0.05, 0.55), top: new THREE_NS.Vector3(0, 1.65, 0.25), sub: new THREE_NS.Vector3(0.65, 1.45, -0.65), col: 0xF4F6F8 },
    { mid: new THREE_NS.Vector3(1.35, -0.1, 0.4), top: new THREE_NS.Vector3(2.35, 1.35, 0.6), sub: new THREE_NS.Vector3(1.45, 1.55, -0.5), col: 0x3185B9 },
  ];

  const cap4Prisms: THREE.Mesh[] = [];
  for (const bt of branchTargets) {
    const mainCurve = new THREE_NS.CatmullRomCurve3([originNode.position.clone(), bt.mid, bt.top]);
    const subCurve = new THREE_NS.LineCurve3(bt.mid, bt.sub);
    const bMat = new THREE_NS.MeshBasicMaterial({ color: bt.col, transparent: true, opacity: 0.82 });
    cap4Group.add(new THREE_NS.Mesh(new THREE_NS.TubeGeometry(mainCurve, 36, 0.032, 8, false), bMat));
    cap4Group.add(new THREE_NS.Mesh(new THREE_NS.TubeGeometry(subCurve, 24, 0.02, 8, false), bMat));

    const prism = new THREE_NS.Mesh(
      new THREE_NS.OctahedronGeometry(0.28, 0),
      new THREE_NS.MeshPhysicalMaterial({
        color: bt.col,
        emissive: 0x1A4F78,
        emissiveIntensity: 0.75,
        roughness: 0.16,
        metalness: 0.6,
      }),
    );
    prism.position.copy(bt.top);
    cap4Group.add(prism);
    cap4Prisms.push(prism);

    const subPrism = new THREE_NS.Mesh(new THREE_NS.OctahedronGeometry(0.17, 0), nodeMat);
    subPrism.position.copy(bt.sub);
    cap4Group.add(subPrism);
    cap4Prisms.push(subPrism);
  }
  scene.add(cap4Group);

  // =========================================================================
  // 05 · Simulación espacio-temporal: arquitectura con capas y evolución
  // =========================================================================
  const cap5Struct = createLayered4DStructure(THREE_NS);
  cap5Struct.group.scale.setScalar(0.76);
  cap5Struct.applyChoreography(0.68, 0.8, 0.52, 0.18);
  cap5Struct.group.visible = false;
  scene.add(cap5Struct.group);

  // =========================================================================
  // 06 · Asesoramiento inteligente: convergencia de fuentes en síntesis humana
  // =========================================================================
  const cap6Group = new THREE_NS.Group();
  cap6Group.visible = false;

  // Monolito central de síntesis documental
  const synthTabletGeo = new THREE_NS.BoxGeometry(1.32, 1.82, 0.12);
  const synthTablet = new THREE_NS.Mesh(
    synthTabletGeo,
    new THREE_NS.MeshPhysicalMaterial({
      color: 0x245C8A,
      emissive: 0x133E63,
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 0.9,
      roughness: 0.12,
      metalness: 0.45,
      clearcoat: 0.95,
    }),
  );
  synthTablet.position.y = 0.25;
  cap6Group.add(synthTablet);
  const synthEdges = new THREE_NS.LineSegments(
    new THREE_NS.EdgesGeometry(synthTabletGeo),
    new THREE_NS.LineBasicMaterial({ color: 0xF4F6F8, transparent: true, opacity: 0.85 }),
  );
  synthEdges.position.copy(synthTablet.position);
  cap6Group.add(synthEdges);

  for (let r = 0; r < 5; r++) {
    const sBar = new THREE_NS.Mesh(
      new THREE_NS.BoxGeometry(r === 0 ? 0.78 : 0.92, 0.05, 0.14),
      lineMat,
    );
    sBar.position.set(0, 0.78 - r * 0.24, 0);
    cap6Group.add(sBar);
  }

  const reviewHalo = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(1.45, 0.022, 10, 96),
    new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.72 }),
  );
  reviewHalo.rotation.x = Math.PI / 2;
  reviewHalo.position.y = -0.95;
  cap6Group.add(reviewHalo);

  // 5 corrientes convergentes desde fuentes periféricas hacia la síntesis central
  const streamCurves: THREE.CatmullRomCurve3[] = [];
  const streamSprites: THREE.Sprite[] = [];
  const glowTex = createSoftGlowTexture(THREE_NS);
  const streamSpriteMat = new THREE_NS.SpriteMaterial({
    map: glowTex,
    color: 0xF4F6F8,
    blending: THREE_NS.AdditiveBlending,
  });

  for (let s = 0; s < 5; s++) {
    const ang = (s / 5) * Math.PI * 2;
    const start = new THREE_NS.Vector3(Math.cos(ang) * 3.1, Math.sin(s * 1.7) * 0.8 - 0.2, Math.sin(ang) * 2.5);
    const srcNode = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.42, 0.54, 0.03), folioMat);
    srcNode.position.copy(start);
    srcNode.lookAt(0, 0.25, 0);
    cap6Group.add(srcNode);

    const curve = new THREE_NS.CatmullRomCurve3([
      start,
      start.clone().multiplyScalar(0.52).add(new THREE_NS.Vector3(0, 0.45, 0)),
      new THREE_NS.Vector3(0, 0.25, 0),
    ]);
    streamCurves.push(curve);
    cap6Group.add(
      new THREE_NS.Mesh(
        new THREE_NS.TubeGeometry(curve, 32, 0.016, 8, false),
        new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.52 }),
      ),
    );

    const sp = new THREE_NS.Sprite(streamSpriteMat);
    sp.scale.setScalar(0.28);
    sp.position.copy(curve.getPointAt((0.25 + s * 0.17) % 1));
    cap6Group.add(sp);
    streamSprites.push(sp);
  }
  scene.add(cap6Group);

  const particles = createParticleField(THREE_NS, 140, 3.6, 10.2, 0x83B8D8, 0.11);
  scene.add(particles);

  const stageMap: Record<string, THREE.Group> = {
    'cap-1': cap1Group,
    'cap-2': cap2Group,
    'cap-3': cap3Group,
    'cap-4': cap4Group,
    'cap-5': cap5Struct.group,
    'cap-6': cap6Group,
  };

  let activeCap = 'cap-1';
  const dummy = new THREE_NS.Object3D();

  const applyCap2Layout = (t: number) => {
    // Agrupación progresiva armónica hacia los 3 clústeres
    const gather = 0.55 + 0.45 * Math.sin(t * 0.95);
    for (let i = 0; i < patternCount; i++) {
      const cIdx = i % 3;
      const center = clusterCenters[cIdx];
      const a = i * 2.399 + t * 0.45;
      const spread = (1.85 - gather * 1.15) * (0.4 + ((i * 17) % 60) / 100);
      dummy.position.set(
        center.x + Math.cos(a) * spread,
        center.y + Math.sin(a * 1.7) * spread * 0.75,
        center.z + Math.sin(a) * spread,
      );
      dummy.rotation.set(t + i, t * 0.7, 0);
      dummy.updateMatrix();
      patternInst.setMatrixAt(i, dummy.matrix);
    }
    patternInst.instanceMatrix.needsUpdate = true;
  };
  applyCap2Layout(1.6);

  return {
    applyState(state, reduced) {
      const next = String(state.capId ?? 'cap-1');
      activeCap = next;
      for (const [id, grp] of Object.entries(stageMap)) {
        gsap.killTweensOf([grp.scale, grp.position]);
        if (id === next) {
          grp.visible = true;
          const baseScale = id === 'cap-5' ? 0.76 : 1;
          if (reduced) {
            grp.scale.setScalar(baseScale);
            grp.position.y = 0;
          } else {
            grp.scale.setScalar(baseScale * 0.9);
            grp.position.y = -0.18;
            gsap.to(grp.scale, {
              x: baseScale,
              y: baseScale,
              z: baseScale,
              duration: 0.48,
              ease: 'power3.out',
            });
            gsap.to(grp.position, { y: 0, duration: 0.48, ease: 'power3.out' });
          }
        } else {
          grp.visible = false;
        }
      }
    },
    update(elapsed) {
      if (activeCap === 'cap-1') {
        focusLens.rotation.z = elapsed * 0.22;
        cap1Folios.forEach((f, idx) => {
          const tp = f.userData.targetPos as THREE.Vector3;
          f.position.y = tp.y + Math.sin(elapsed * 1.4 + idx * 0.6) * 0.08;
        });
        cap1Group.rotation.y = Math.sin(elapsed * 0.25) * 0.16;
      } else if (activeCap === 'cap-2') {
        applyCap2Layout(elapsed);
        cap2Group.rotation.y = Math.sin(elapsed * 0.2) * 0.18;
      } else if (activeCap === 'cap-3') {
        cap3Group.rotation.y = elapsed * 0.2;
        cap3Group.rotation.x = Math.sin(elapsed * 0.35) * 0.1;
      } else if (activeCap === 'cap-4') {
        cap4Group.rotation.y = Math.sin(elapsed * 0.3) * 0.28;
        cap4Prisms.forEach((pr, i) => {
          pr.rotation.y = elapsed * (0.8 + i * 0.1);
        });
      } else if (activeCap === 'cap-5') {
        const scan = (Math.sin(elapsed * 1.1) + 1) * 0.5;
        const exp = 0.45 + 0.35 * Math.sin(elapsed * 0.7);
        cap5Struct.applyChoreography(exp, 0.75, scan, Math.sin(elapsed * 0.4) * 0.3);
        cap5Struct.group.rotation.y = elapsed * 0.16;
      } else if (activeCap === 'cap-6') {
        synthTablet.position.y = 0.25 + Math.sin(elapsed * 1.3) * 0.06;
        cap6Group.rotation.y = Math.sin(elapsed * 0.22) * 0.2;
        streamCurves.forEach((cv, idx) => {
          const u = (elapsed * 0.36 + idx * 0.2) % 1;
          streamSprites[idx].position.copy(cv.getPointAt(u));
        });
      }
      particles.rotation.y = elapsed * 0.02;
    },
    dispose() {
      glowTex.dispose();
      Object.values(stageMap).forEach((grp) => gsap.killTweensOf([grp.scale, grp.position]));
    },
  };
};
