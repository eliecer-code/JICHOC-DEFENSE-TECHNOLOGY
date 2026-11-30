import * as THREE from './vendor/three.module.js';

function createRenderer(canvas, bgHex) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(canvas.clientWidth || 1920, canvas.clientHeight || 1080, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setClearColor(bgHex, 1);
  return renderer;
}

// 1. Sculptural Andean/Optical Horizon for Portada (A / B / C)
export function renderPortada3D(canvas, variant) {
  const bg = variant === 'a' ? 0x090D12 : variant === 'b' ? 0x050C14 : 0x0A0D13;
  const renderer = createRenderer(canvas, bg);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(bg, 0.048);

  const camera = new THREE.PerspectiveCamera(36, (canvas.clientWidth || 1920) / (canvas.clientHeight || 1080), 0.1, 120);
  if (variant === 'a') camera.position.set(6.5, 4.2, 10.5);
  else if (variant === 'b') camera.position.set(4.5, 5.2, 11.2);
  else camera.position.set(-4.2, 4.4, 10.8);
  camera.lookAt(variant === 'a' ? 1.8 : variant === 'c' ? 1.4 : 0.8, 0.4, 0);

  const key = new THREE.DirectionalLight(variant === 'a' ? 0xffe4b8 : 0xbce6ff, 2.3);
  key.position.set(8, 12, 7);
  key.castShadow = true;
  scene.add(key);

  const rim = new THREE.DirectionalLight(variant === 'c' ? 0x2864ff : 0x5fb3dc, 1.4);
  rim.position.set(-9, 5, -6);
  scene.add(rim);
  scene.add(new THREE.AmbientLight(0x28384a, 1.2));

  // Stepped topographic strata (inspired by IMG-14 contour relief)
  const group = new THREE.Group();
  const accentColor = variant === 'a' ? 0xC6A255 : variant === 'b' ? 0x5FB3DC : 0x76B2FF;
  const baseMat = new THREE.MeshStandardMaterial({
    color: variant === 'a' ? 0x161D26 : 0x0E1D2F,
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
    mesh.position.y = i * 0.16 - 0.8;
    mesh.position.x = variant === 'a' ? 2.4 : variant === 'c' ? 1.8 : 1.1;
    mesh.position.z = -0.5;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    // Precision contour edge highlight
    const edges = new THREE.EdgesGeometry(geo, 28);
    const lineMat = new THREE.LineBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: i % 2 === 0 ? 0.55 : 0.2,
    });
    const line = new THREE.LineSegments(edges, lineMat);
    line.position.copy(mesh.position);
    group.add(line);
  }

  // Dual harmonic orbital arcs representing Two Products / One Core
  for (let k = 0; k < 2; k++) {
    const curvePts = [];
    for (let s = 0; s <= 90; s++) {
      const u = (s / 90) * Math.PI * 2;
      const rad = 4.6 + k * 0.95;
      curvePts.push(new THREE.Vector3(
        (variant === 'a' ? 2.4 : variant === 'c' ? 1.8 : 1.1) + Math.cos(u) * rad,
        0.9 + Math.sin(u * 2 + k) * 0.42,
        -0.5 + Math.sin(u) * rad * 0.62,
      ));
    }
    const tubeGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePts, true), 120, 0.022, 8, true);
    const tubeMat = new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: k === 0 ? 0.72 : 0.36 });
    group.add(new THREE.Mesh(tubeGeo, tubeMat));
  }

  scene.add(group);
  renderer.render(scene, camera);
  return () => renderer.dispose();
}

// 2. OSRF + IA Dual Manifold Core (Direction B - Scene 04)
export function renderOsrfCore3D(canvas) {
  const bg = 0x050C14;
  const renderer = createRenderer(canvas, bg);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(bg, 0.055);

  const camera = new THREE.PerspectiveCamera(38, (canvas.clientWidth || 1920) / (canvas.clientHeight || 1080), 0.1, 100);
  camera.position.set(0, 2.2, 11.4);
  camera.lookAt(0, 0.2, 0);

  const key = new THREE.DirectionalLight(0xcbe9ff, 2.4);
  key.position.set(5, 8, 6);
  scene.add(key);
  const fill = new THREE.PointLight(0xDE9446, 1.8, 18);
  fill.position.set(-4, -2, 4);
  scene.add(fill);
  scene.add(new THREE.AmbientLight(0x23384d, 1.3));

  // Central crystalline core (icosahedral lattice + nested translucent shell)
  const coreGroup = new THREE.Group();
  coreGroup.position.set(-0.2, 0.3, 0);

  const innerGeo = new THREE.OctahedronGeometry(1.15, 2);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x164466,
    emissive: 0x0d2b42,
    roughness: 0.25,
    metalness: 0.65,
    flatShading: true,
  });
  coreGroup.add(new THREE.Mesh(innerGeo, innerMat));

  const wireGeo = new THREE.IcosahedronGeometry(1.58, 1);
  const wireMat = new THREE.LineBasicMaterial({ color: 0x5FB3DC, transparent: true, opacity: 0.7 });
  coreGroup.add(new THREE.LineSegments(new THREE.WireframeGeometry(wireGeo), wireMat));

  // Orbital mathematical rings (pure visual metaphor)
  const ringConfigs = [
    { r: 2.25, rx: 0.9, ry: 0.2, col: 0x5FB3DC, op: 0.65 },
    { r: 2.65, rx: -0.65, ry: 0.55, col: 0xDE9446, op: 0.45 },
    { r: 3.05, rx: 0.3, ry: -0.8, col: 0x89C8E8, op: 0.3 },
  ];
  for (const rc of ringConfigs) {
    const tGeo = new THREE.TorusGeometry(rc.r, 0.018, 12, 120);
    const tMat = new THREE.MeshBasicMaterial({ color: rc.col, transparent: true, opacity: rc.op });
    const mesh = new THREE.Mesh(tGeo, tMat);
    mesh.rotation.set(rc.rx, rc.ry, 0);
    coreGroup.add(mesh);
  }

  // Two coherent trajectory filaments branching toward SHIELD (left-up) and INTELLIGENCE (right-up)
  const branches = [
    [new THREE.Vector3(-0.2, 0.3, 0), new THREE.Vector3(-2.4, 0.8, 0.6), new THREE.Vector3(-4.6, 1.35, 0)],
    [new THREE.Vector3(-0.2, 0.3, 0), new THREE.Vector3(2.2, 0.75, 0.6), new THREE.Vector3(4.5, 1.35, 0)],
  ];
  branches.forEach((pts, idx) => {
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.TubeGeometry(curve, 64, 0.032, 10, false);
    const mat = new THREE.MeshBasicMaterial({ color: idx === 0 ? 0x5FB3DC : 0x9BD4F0, transparent: true, opacity: 0.85 });
    scene.add(new THREE.Mesh(tube, mat));

    const endNode = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 24, 24),
      new THREE.MeshStandardMaterial({ color: 0x5FB3DC, emissive: 0x1b4e6e, roughness: 0.2 }),
    );
    endNode.position.copy(pts[2]);
    scene.add(endNode);
  });

  scene.add(coreGroup);
  renderer.render(scene, camera);
  return () => renderer.dispose();
}

// 3. SHIELD Etapa 1 — High-craft Topographic Diorama + Civil Architectural Compound (A / B / C)
export function renderShieldDiorama3D(canvas, variant) {
  const bg = variant === 'a' ? 0x090D12 : variant === 'b' ? 0x050C14 : 0x0A0D13;
  const renderer = createRenderer(canvas, bg);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(bg, 0.038);

  const camera = new THREE.PerspectiveCamera(34, (canvas.clientWidth || 1920) / (canvas.clientHeight || 1080), 0.1, 140);
  if (variant === 'a') camera.position.set(8.8, 6.2, 10.2);
  else if (variant === 'b') camera.position.set(7.6, 6.6, 10.6);
  else camera.position.set(9.2, 5.4, 9.6);
  camera.lookAt(variant === 'c' ? 1.8 : 0.2, 0.6, 0);

  const sun = new THREE.DirectionalLight(variant === 'a' ? 0xffe8c2 : 0xd2ecff, 2.5);
  sun.position.set(10, 14, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0x3a7ca5, 1.0);
  fill.position.set(-10, 6, -8);
  scene.add(fill);
  scene.add(new THREE.AmbientLight(0x283a4d, 1.25));

  const accentHex = variant === 'a' ? 0xC6A255 : variant === 'b' ? 0x5FB3DC : 0x76B2FF;
  const terrainMat = new THREE.MeshStandardMaterial({
    color: variant === 'a' ? 0x19212C : 0x102033,
    roughness: 0.78,
    metalness: 0.16,
  });

  // 16 terraced mountain contour layers rising behind a foreground valley terrace
  for (let i = 0; i < 16; i++) {
    const t = i / 15;
    const w = 13.8 - t * 6.8;
    const d = 10.6 - t * 5.4;
    const shape = new THREE.Shape();
    const segs = 48;
    for (let s = 0; s <= segs; s++) {
      const ang = (s / segs) * Math.PI * 2;
      const rx = (w * 0.5) * (1 + 0.14 * Math.sin(ang * 3 + t * 2) + 0.08 * Math.cos(ang * 2));
      const ry = (d * 0.5) * (1 + 0.12 * Math.cos(ang * 3 - t) + 0.06 * Math.sin(ang * 4));
      const x = Math.cos(ang) * rx - (t * 2.4) - 0.8;
      const y = Math.sin(ang) * ry - (t * 1.4) - 0.8;
      if (s === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    const layer = new THREE.Mesh(geo, terrainMat);
    layer.position.y = i * 0.14 - 1.1;
    layer.receiveShadow = true;
    layer.castShadow = true;
    scene.add(layer);

    if (i % 2 === 0) {
      const edge = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo, 30),
        new THREE.LineBasicMaterial({ color: accentHex, transparent: true, opacity: 0.28 + t * 0.25 }),
      );
      edge.position.copy(layer.position);
      scene.add(edge);
    }
  }

  // Detailed Civil Research Compound seated clearly on the elevated foreground plateau
  const bldgMat = new THREE.MeshStandardMaterial({
    color: variant === 'a' ? 0xD7D1C5 : 0xC6D8EA,
    roughness: 0.42,
    metalness: 0.12,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x244969,
    roughness: 0.18,
    metalness: 0.72,
  });
  const plinthMat = new THREE.MeshStandardMaterial({
    color: variant === 'a' ? 0x252E3A : 0x1A2E45,
    roughness: 0.65,
  });

  const compound = new THREE.Group();
  compound.position.set(1.5, 0.35, 1.35);

  // Stepped architectural plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.22, 3.3), plinthMat);
  plinth.position.set(0, 0.11, 0);
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  compound.add(plinth);

  // Main stepped research wing
  const wingA = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.72, 1.25), bldgMat);
  wingA.position.set(-0.35, 0.58, 0.25);
  wingA.castShadow = true;
  wingA.receiveShadow = true;
  compound.add(wingA);

  const wingB = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.45, 1.1), bldgMat);
  wingB.position.set(-1.15, 0.94, -0.75);
  wingB.castShadow = true;
  compound.add(wingB);

  // Secondary annex wing
  const wingC = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.45, 0.95), bldgMat);
  wingC.position.set(1.25, 0.44, 0.55);
  wingC.castShadow = true;
  compound.add(wingC);

  // Glass curtain bands
  const bandA = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.18, 1.29), glassMat);
  bandA.position.set(-0.35, 0.68, 0.25);
  compound.add(bandA);

  const bandB = new THREE.Mesh(new THREE.BoxGeometry(1.19, 0.22, 1.14), glassMat);
  bandB.position.set(-1.15, 1.32, -0.75);
  compound.add(bandB);

  // Communications / civil telemetry mast
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, 1.9, 12), bldgMat);
  mast.position.set(1.45, 1.15, -0.75);
  mast.castShadow = true;
  compound.add(mast);

  // 3 conceptual synthetic markers (Observado, Simulado, Desconocido)
  const markers = [
    { pos: [1.45, 2.55, -0.75], col: accentHex },
    { pos: [-2.4, 2.15, 0.35], col: 0xDE9446 },
    { pos: [0.35, 1.9, 1.5], col: 0x94A3B8 },
  ];
  for (const mk of markers) {
    const stemGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(mk.pos[0], 0.24, mk.pos[2]),
      new THREE.Vector3(mk.pos[0], mk.pos[1], mk.pos[2]),
    ]);
    compound.add(new THREE.Line(stemGeo, new THREE.LineBasicMaterial({ color: mk.col, transparent: true, opacity: 0.85 })));

    const beacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.16, 0),
      new THREE.MeshBasicMaterial({ color: mk.col }),
    );
    beacon.position.set(...mk.pos);
    compound.add(beacon);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.24, 0.29, 32),
      new THREE.MeshBasicMaterial({ color: mk.col, side: THREE.DoubleSide, transparent: true, opacity: 0.72 }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(mk.pos[0], 0.24, mk.pos[2]);
    compound.add(ring);
  }

  scene.add(compound);
  renderer.render(scene, camera);
  return () => renderer.dispose();
}

// 4. INTELLIGENCE 4D Space-Time Reconstruction (Direction B - Scene 11)
export function renderBuilding4D3D(canvas) {
  const bg = 0xF3F7FB;
  const renderer = createRenderer(canvas, bg);
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(34, (canvas.clientWidth || 1920) / (canvas.clientHeight || 1080), 0.1, 100);
  camera.position.set(6.8, 5.4, 7.6);
  camera.lookAt(0, 1.25, 0);

  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(8, 12, 6);
  key.castShadow = true;
  scene.add(key);
  scene.add(new THREE.AmbientLight(0xd9e8f5, 1.35));

  // Reference ground coordinate grid (X, Y)
  const grid = new THREE.GridHelper(9, 18, 0x7a96b0, 0xc9d8e6);
  scene.add(grid);

  // 4 stacked temporal-architectural slices (known = cyan/blue, interpolated = slate, unknown = amber hatched frame)
  const levels = [
    { y: 0.25, w: 3.4, d: 2.6, col: 0x18648D, op: 0.9, label: 'known' },
    { y: 1.05, w: 3.1, d: 2.35, col: 0x4A89B0, op: 0.78, label: 'interp' },
    { y: 1.85, w: 2.8, d: 2.15, col: 0xDE9446, op: 0.32, label: 'unknown' },
    { y: 2.65, w: 2.5, d: 1.9, col: 0x18648D, op: 0.88, label: 'known' },
  ];

  levels.forEach((lv) => {
    const geo = new THREE.BoxGeometry(lv.w, 0.24, lv.d);
    const mat = new THREE.MeshStandardMaterial({
      color: lv.col,
      transparent: true,
      opacity: lv.op,
      roughness: 0.35,
      metalness: 0.12,
    });
    const slab = new THREE.Mesh(geo, mat);
    slab.position.y = lv.y;
    slab.castShadow = true;
    slab.receiveShadow = true;
    scene.add(slab);

    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geo),
      new THREE.LineBasicMaterial({ color: lv.label === 'unknown' ? 0xB86614 : 0x0E2235, transparent: true, opacity: 0.8 }),
    );
    edges.position.copy(slab.position);
    scene.add(edges);
  });

  // Vertical Z/T telemetry spine connecting slices
  const spineGeo = new THREE.CylinderGeometry(0.04, 0.04, 3.2, 12);
  const spine = new THREE.Mesh(spineGeo, new THREE.MeshBasicMaterial({ color: 0x0E2235 }));
  spine.position.set(0, 1.6, 0);
  scene.add(spine);

  // Active time slice plane T2 · 09:18
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 3.6),
    new THREE.MeshBasicMaterial({ color: 0xDE9446, transparent: true, opacity: 0.12, side: THREE.DoubleSide }),
  );
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = 1.85;
  scene.add(plane);

  renderer.render(scene, camera);
  return () => renderer.dispose();
}
