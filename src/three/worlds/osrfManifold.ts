import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';

export const osrfManifoldPresets: CameraPreset[] = [
  { id: 'overview', radius: 11.6, theta: 0, phi: 1.38, target: [-0.1, 0.25, 0] },
];

export const buildOsrfManifold: WorldBuilder = (scene, THREE_NS) => {
  scene.fog = new THREE_NS.FogExp2(0x050C14, 0.052);

  const key = new THREE_NS.DirectionalLight(0xcbe9ff, 2.4);
  key.position.set(5, 8, 6);
  scene.add(key);

  const fill = new THREE_NS.PointLight(0xDE9446, 1.8, 18);
  fill.position.set(-4, -2, 4);
  scene.add(fill);
  scene.add(new THREE_NS.AmbientLight(0x23384d, 1.3));

  const coreGroup = new THREE_NS.Group();
  coreGroup.position.set(-0.1, 0.3, 0);

  const innerGeo = new THREE_NS.OctahedronGeometry(1.15, 2);
  const innerMat = new THREE_NS.MeshStandardMaterial({
    color: 0x164466,
    emissive: 0x0d2b42,
    roughness: 0.25,
    metalness: 0.65,
    flatShading: true,
  });
  const coreMesh = new THREE_NS.Mesh(innerGeo, innerMat);
  coreMesh.userData.selectId = 'osrf';
  coreGroup.add(coreMesh);

  const wireGeo = new THREE_NS.IcosahedronGeometry(1.62, 1);
  const wireMat = new THREE_NS.LineBasicMaterial({ color: 0x5FB3DC, transparent: true, opacity: 0.72 });
  const cage = new THREE_NS.LineSegments(new THREE_NS.WireframeGeometry(wireGeo), wireMat);
  cage.userData.selectId = 'ia';
  coreGroup.add(cage);

  const rings: THREE.Mesh[] = [];
  const ringConfigs = [
    { r: 2.25, rx: 0.9, ry: 0.2, col: 0x5FB3DC, op: 0.65, id: 'osrf' },
    { r: 2.65, rx: -0.65, ry: 0.55, col: 0xDE9446, op: 0.45, id: 'pending' },
    { r: 3.05, rx: 0.3, ry: -0.8, col: 0x89C8E8, op: 0.3, id: 'ia' },
  ];
  for (const rc of ringConfigs) {
    const tGeo = new THREE_NS.TorusGeometry(rc.r, 0.02, 12, 120);
    const tMat = new THREE_NS.MeshBasicMaterial({ color: rc.col, transparent: true, opacity: rc.op });
    const mesh = new THREE_NS.Mesh(tGeo, tMat);
    mesh.rotation.set(rc.rx, rc.ry, 0);
    mesh.userData.selectId = rc.id;
    coreGroup.add(mesh);
    rings.push(mesh);
  }

  const interactive: THREE.Object3D[] = [coreMesh, cage, ...rings];
  const nodeMeshes = new Map<string, THREE.Mesh>();

  const branches: { id: string; pts: THREE.Vector3[] }[] = [
    {
      id: 'shield',
      pts: [new THREE_NS.Vector3(-0.1, 0.3, 0), new THREE_NS.Vector3(-2.3, 0.85, 0.5), new THREE_NS.Vector3(-4.5, 1.35, 0)],
    },
    {
      id: 'intelligence',
      pts: [new THREE_NS.Vector3(-0.1, 0.3, 0), new THREE_NS.Vector3(2.2, 0.8, 0.5), new THREE_NS.Vector3(4.4, 1.35, 0)],
    },
  ];

  for (const br of branches) {
    const curve = new THREE_NS.CatmullRomCurve3(br.pts);
    const tube = new THREE_NS.TubeGeometry(curve, 64, 0.032, 10, false);
    scene.add(new THREE_NS.Mesh(tube, new THREE_NS.MeshBasicMaterial({ color: 0x5FB3DC, transparent: true, opacity: 0.82 })));

    const endMat = new THREE_NS.MeshStandardMaterial({
      color: 0x5FB3DC,
      emissive: 0x164466,
      roughness: 0.25,
    });
    const endNode = new THREE_NS.Mesh(new THREE_NS.SphereGeometry(0.26, 24, 24), endMat);
    endNode.position.copy(br.pts[2]);
    endNode.userData.selectId = br.id;
    scene.add(endNode);
    interactive.push(endNode);
    nodeMeshes.set(br.id, endNode);
  }

  scene.add(coreGroup);

  let isReduced = false;
  return {
    getInteractiveObjects: () => interactive,
    applyState(state, reduced) {
      isReduced = reduced;
      const active = String(state.activeNode ?? 'osrf');
      innerMat.emissive.setHex(active === 'osrf' ? 0x1f5f8b : 0x0d2b42);
      wireMat.opacity = active === 'ia' ? 0.98 : 0.62;
      rings[1].scale.setScalar(active === 'pending' ? 1.06 : 1);
      nodeMeshes.forEach((mesh, id) => {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissive.setHex(active === id ? 0x5FB3DC : 0x164466);
        mesh.scale.setScalar(active === id ? 1.25 : 1);
      });
    },
    update(elapsed) {
      if (isReduced) return;
      coreGroup.rotation.y = elapsed * 0.14;
      rings[0].rotation.z = elapsed * 0.18;
      rings[1].rotation.z = -elapsed * 0.12;
    },
  };
};
