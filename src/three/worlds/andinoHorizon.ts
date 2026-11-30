import type { CameraPreset, WorldBuilder } from '../types';

export const andinoHorizonPresets: CameraPreset[] = [
  { id: 'opening', radius: 12.2, theta: 0.42, phi: 1.08, target: [0.8, 0.4, 0] },
  { id: 'closing', radius: 13.0, theta: -0.35, phi: 1.02, target: [-0.4, 0.4, 0] },
];

export const buildAndinoHorizon: WorldBuilder = (scene, THREE) => {
  scene.fog = new THREE.FogExp2(0x050C14, 0.048);

  const key = new THREE.DirectionalLight(0xbce6ff, 2.3);
  key.position.set(8, 12, 7);
  key.castShadow = true;
  scene.add(key);

  const rim = new THREE.DirectionalLight(0x5fb3dc, 1.4);
  rim.position.set(-9, 5, -6);
  scene.add(rim);
  scene.add(new THREE.AmbientLight(0x28384a, 1.2));

  const group = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x0E1D2F,
    roughness: 0.72,
    metalness: 0.22,
  });

  const strataCount = 14;
  for (let i = 0; i < strataCount; i++) {
    const t = i / (strataCount - 1);
    const radius = 5.4 - t * 3.6;
    const shape = new THREE.Shape();
    const pts = 64;
    for (let p = 0; p <= pts; p++) {
      const ang = (p / pts) * Math.PI * 2;
      const r =
        radius *
        (1 +
          0.18 * Math.sin(ang * 2 + t * 1.4) +
          0.11 * Math.cos(ang * 3 - t * 0.9) +
          0.06 * Math.sin(ang * 5 + i));
      const x = Math.cos(ang) * r * 1.25;
      const y = Math.sin(ang) * r * 0.78;
      if (p === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, baseMat);
    mesh.position.set(1.1, i * 0.16 - 0.8, -0.5);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    const edges = new THREE.EdgesGeometry(geo, 28);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x5FB3DC,
      transparent: true,
      opacity: i % 2 === 0 ? 0.52 : 0.2,
    });
    const line = new THREE.LineSegments(edges, lineMat);
    line.position.copy(mesh.position);
    group.add(line);
  }

  // Dos arcos orbitales que simbolizan Dos productos · Un núcleo
  const arcs: typeof group[] = [];
  for (let k = 0; k < 2; k++) {
    const curvePts = [];
    for (let s = 0; s <= 90; s++) {
      const u = (s / 90) * Math.PI * 2;
      const rad = 4.6 + k * 0.95;
      curvePts.push(
        new THREE.Vector3(
          1.1 + Math.cos(u) * rad,
          0.9 + Math.sin(u * 2 + k) * 0.42,
          -0.5 + Math.sin(u) * rad * 0.62,
        ),
      );
    }
    const tubeGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePts, true), 120, 0.022, 8, true);
    const tubeMat = new THREE.MeshBasicMaterial({
      color: 0x5FB3DC,
      transparent: true,
      opacity: k === 0 ? 0.72 : 0.36,
    });
    const mesh = new THREE.Mesh(tubeGeo, tubeMat);
    group.add(mesh);
    arcs.push(mesh as unknown as typeof group);
  }

  scene.add(group);

  let isReduced = false;
  return {
    applyState(_state, reduced) {
      isReduced = reduced;
    },
    update(elapsed) {
      if (isReduced) return;
      group.rotation.y = Math.sin(elapsed * 0.18) * 0.08;
      arcs.forEach((a, idx) => {
        a.rotation.y = elapsed * (idx === 0 ? 0.04 : -0.028);
      });
    },
  };
};
