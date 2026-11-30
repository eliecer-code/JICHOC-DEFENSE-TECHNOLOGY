import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';

export const shieldDioramaPresets: CameraPreset[] = [
  { id: 'overview', radius: 13.8, theta: 0.62, phi: 1.02, target: [0.3, 0.7, 0.2] },
  { id: 'north', radius: 9.2, theta: 0.42, phi: 0.98, target: [2.7, 1.5, 0.6] },
  { id: 'valley', radius: 9.6, theta: 0.92, phi: 1.0, target: [-0.8, 1.4, 1.5] },
  { id: 'south', radius: 9.6, theta: 0.28, phi: 0.96, target: [1.8, 1.2, 2.7] },
];

export const buildShieldDiorama: WorldBuilder = (scene, THREE_NS) => {
  scene.fog = new THREE_NS.FogExp2(0x050C14, 0.036);

  const sun = new THREE_NS.DirectionalLight(0xd2ecff, 2.5);
  sun.position.set(10, 14, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  scene.add(sun);

  const fill = new THREE_NS.DirectionalLight(0x3a7ca5, 1.05);
  fill.position.set(-10, 6, -8);
  scene.add(fill);
  scene.add(new THREE_NS.AmbientLight(0x283a4d, 1.25));

  const terrainMat = new THREE_NS.MeshStandardMaterial({
    color: 0x102033,
    roughness: 0.78,
    metalness: 0.16,
  });

  // 16 estratos montañosos ascendentes detrás de la terraza civil
  for (let i = 0; i < 16; i++) {
    const t = i / 15;
    const w = 13.8 - t * 6.8;
    const d = 10.6 - t * 5.4;
    const shape = new THREE_NS.Shape();
    const segs = 48;
    for (let s = 0; s <= segs; s++) {
      const ang = (s / segs) * Math.PI * 2;
      const rx = w * 0.5 * (1 + 0.14 * Math.sin(ang * 3 + t * 2) + 0.08 * Math.cos(ang * 2));
      const ry = d * 0.5 * (1 + 0.12 * Math.cos(ang * 3 - t) + 0.06 * Math.sin(ang * 4));
      const x = Math.cos(ang) * rx - t * 2.4 - 0.8;
      const y = Math.sin(ang) * ry - t * 1.4 - 0.8;
      if (s === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    const geo = new THREE_NS.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    const layer = new THREE_NS.Mesh(geo, terrainMat);
    layer.position.y = i * 0.14 - 1.1;
    layer.receiveShadow = true;
    layer.castShadow = true;
    scene.add(layer);

    if (i % 2 === 0) {
      const edge = new THREE_NS.LineSegments(
        new THREE_NS.EdgesGeometry(geo, 30),
        new THREE_NS.LineBasicMaterial({ color: 0x5FB3DC, transparent: true, opacity: 0.25 + t * 0.25 }),
      );
      edge.position.copy(layer.position);
      scene.add(edge);
    }
  }

  // Complejo civil ficticio sobre plinto elevado
  const bldgMat = new THREE_NS.MeshStandardMaterial({ color: 0xC6D8EA, roughness: 0.42, metalness: 0.12 });
  const glassMat = new THREE_NS.MeshStandardMaterial({ color: 0x244969, roughness: 0.18, metalness: 0.72 });
  const plinthMat = new THREE_NS.MeshStandardMaterial({ color: 0x1A2E45, roughness: 0.65 });

  const compound = new THREE_NS.Group();
  compound.position.set(1.5, 0.35, 1.35);

  const plinth = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(4.6, 0.22, 3.3), plinthMat);
  plinth.position.set(0, 0.11, 0);
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  compound.add(plinth);

  const wingA = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(2.6, 0.72, 1.25), bldgMat);
  wingA.position.set(-0.35, 0.58, 0.25);
  wingA.castShadow = true;
  wingA.receiveShadow = true;
  compound.add(wingA);

  const wingB = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(1.15, 1.45, 1.1), bldgMat);
  wingB.position.set(-1.15, 0.94, -0.75);
  wingB.castShadow = true;
  compound.add(wingB);

  const wingC = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(1.3, 0.45, 0.95), bldgMat);
  wingC.position.set(1.25, 0.44, 0.55);
  wingC.castShadow = true;
  compound.add(wingC);

  const bandA = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(2.64, 0.18, 1.29), glassMat);
  bandA.position.set(-0.35, 0.68, 0.25);
  compound.add(bandA);

  const bandB = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(1.19, 0.22, 1.14), glassMat);
  bandB.position.set(-1.15, 1.32, -0.75);
  compound.add(bandB);

  const mast = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.04, 0.08, 1.9, 12), bldgMat);
  mast.position.set(1.45, 1.15, -0.75);
  mast.castShadow = true;
  compound.add(mast);

  const interactive: THREE.Object3D[] = [];
  const beacons = new Map<string, THREE.Mesh>();
  const rings = new Map<string, THREE.Mesh>();

  const markerDefs: { id: string; pos: [number, number, number]; col: number }[] = [
    { id: 'EV-01', pos: [1.45, 2.55, -0.75], col: 0x5FB3DC },
    { id: 'EV-02', pos: [-2.4, 2.15, 0.35], col: 0xDE9446 },
    { id: 'EV-03', pos: [0.35, 1.9, 1.5], col: 0x98ADC2 },
  ];

  for (const mk of markerDefs) {
    const stemGeo = new THREE_NS.BufferGeometry().setFromPoints([
      new THREE_NS.Vector3(mk.pos[0], 0.24, mk.pos[2]),
      new THREE_NS.Vector3(mk.pos[0], mk.pos[1], mk.pos[2]),
    ]);
    compound.add(new THREE_NS.Line(stemGeo, new THREE_NS.LineBasicMaterial({ color: mk.col, transparent: true, opacity: 0.82 })));

    const beacon = new THREE_NS.Mesh(
      new THREE_NS.OctahedronGeometry(0.18, 0),
      new THREE_NS.MeshBasicMaterial({ color: mk.col }),
    );
    beacon.position.set(...mk.pos);
    beacon.userData.selectId = mk.id;
    compound.add(beacon);
    interactive.push(beacon);
    beacons.set(mk.id, beacon);

    const ring = new THREE_NS.Mesh(
      new THREE_NS.RingGeometry(0.24, 0.3, 32),
      new THREE_NS.MeshBasicMaterial({ color: mk.col, side: THREE_NS.DoubleSide, transparent: true, opacity: 0.7 }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(mk.pos[0], 0.24, mk.pos[2]);
    ring.userData.selectId = mk.id;
    compound.add(ring);
    interactive.push(ring);
    rings.set(mk.id, ring);
  }

  scene.add(compound);

  let activeId = 'EV-01';
  let isReduced = false;

  return {
    getInteractiveObjects: () => interactive,
    applyState(state, reduced) {
      isReduced = reduced;
      activeId = String(state.activeMarker ?? 'EV-01');
      beacons.forEach((mesh, id) => {
        mesh.scale.setScalar(id === activeId ? 1.38 : 0.95);
      });
      rings.forEach((ring, id) => {
        (ring.material as THREE.MeshBasicMaterial).opacity = id === activeId ? 0.95 : 0.35;
        ring.scale.setScalar(id === activeId ? 1.3 : 1);
      });
    },
    update(elapsed) {
      if (isReduced) return;
      const b = beacons.get(activeId);
      if (b) b.rotation.y = elapsed * 1.4;
    },
  };
};
