import type * as THREE from 'three';

/**
 * Biblioteca compartida de iluminación, materiales y subensamblajes tridimensionales JICHOC V3.
 * Reutiliza geometrías y materiales entre escenas siguiendo Ponytail y los principios de rendimiento WebGL.
 */

export function setupStudioLighting(
  scene: THREE.Scene,
  THREE_NS: typeof import('three'),
  opts?: { fogDensity?: number; shadowBounds?: number },
) {
  const fogDensity = opts?.fogDensity ?? 0.036;
  const bounds = opts?.shadowBounds ?? 11;
  scene.fog = new THREE_NS.FogExp2(0x080F1C, fogDensity);

  const hemi = new THREE_NS.HemisphereLight(0x83B8D8, 0x080F1C, 0.95);
  scene.add(hemi);

  const key = new THREE_NS.DirectionalLight(0xE8F4FC, 2.45);
  key.position.set(9, 14, 8);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 42;
  key.shadow.camera.left = -bounds;
  key.shadow.camera.right = bounds;
  key.shadow.camera.top = bounds;
  key.shadow.camera.bottom = -bounds;
  key.shadow.bias = -0.0005;
  scene.add(key);

  const rim = new THREE_NS.DirectionalLight(0x3185B9, 1.55);
  rim.position.set(-10, 6, -8);
  scene.add(rim);

  const accent = new THREE_NS.PointLight(0x83B8D8, 1.8, 22);
  accent.position.set(0, 4.5, 2.5);
  scene.add(accent);

  return { key, rim, accent, hemi };
}

export function createSoftGlowTexture(THREE_NS: typeof import('three')): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
    grad.addColorStop(0, 'rgba(244, 246, 248, 1)');
    grad.addColorStop(0.35, 'rgba(131, 184, 216, 0.85)');
    grad.addColorStop(1, 'rgba(8, 15, 28, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE_NS.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function createParticleField(
  THREE_NS: typeof import('three'),
  count = 220,
  minR = 2.6,
  maxR = 9.5,
  color = 0x83B8D8,
  size = 0.14,
): THREE.Points {
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const u = (i + 0.5) / count;
    const y = 1 - u * 2;
    const radAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i * 7.3;
    const r = minR + ((i * 37) % 100) / 100 * (maxR - minR);
    positions[i * 3] = Math.cos(theta) * radAtY * r * 1.25;
    positions[i * 3 + 1] = y * r * 0.65;
    positions[i * 3 + 2] = Math.sin(theta) * radAtY * r;
  }
  const geo = new THREE_NS.BufferGeometry();
  geo.setAttribute('position', new THREE_NS.BufferAttribute(positions, 3));
  const mat = new THREE_NS.PointsMaterial({
    color,
    size,
    map: createSoftGlowTexture(THREE_NS),
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    blending: THREE_NS.AdditiveBlending,
  });
  return new THREE_NS.Points(geo, mat);
}

/**
 * Maqueta arquitectónica y topográfica detallada (entorno exclusivamente ficticio).
 * Incluye relieve continuo con variaciones de altura, curvas de nivel, complejo arquitectónico
 * de múltiples volúmenes, fachadas acristaladas, caminos iluminados y vegetación InstancedMesh.
 */
export function createArchitecturalCompound(
  THREE_NS: typeof import('three'),
  opts?: { detail?: 'compact' | 'full'; selectId?: string },
) {
  const full = (opts?.detail ?? 'full') === 'full';
  const root = new THREE_NS.Group();
  if (opts?.selectId) root.userData.selectId = opts.selectId;

  const terrainElevation = (x: number, z: number): number => {
    const dist = Math.hypot(x * 0.85, z);
    // Meseta arquitectónica central suave rodeada de cordones topográficos y valle
    const plateau = Math.exp(-(dist * dist) / 7.5) * 0.35;
    const ridgeNorth = Math.exp(-((z + 3.4) * (z + 3.4)) / 3.2) * (1.35 + 0.45 * Math.sin(x * 0.65));
    const ridgeWest = Math.exp(-((x + 4.1) * (x + 4.1)) / 3.8) * (1.05 + 0.35 * Math.cos(z * 0.7));
    const hillsEast = 0.28 * Math.sin(x * 0.55 + 0.8) * Math.cos(z * 0.52 - 0.4);
    const falloff = Math.max(0, 1 - Math.pow(dist / 8.8, 2.4));
    return (plateau + ridgeNorth + ridgeWest + hillsEast) * falloff - 0.45;
  };

  // Base circular de maqueta arquitectónica
  const basePedestal = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(full ? 7.6 : 5.4, full ? 7.9 : 5.65, 0.28, 64),
    new THREE_NS.MeshStandardMaterial({ color: 0x0B1626, roughness: 0.75, metalness: 0.3 }),
  );
  basePedestal.position.y = -0.68;
  basePedestal.receiveShadow = true;
  root.add(basePedestal);

  const rimRing = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(full ? 7.75 : 5.52, 0.025, 10, 96),
    new THREE_NS.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.6 }),
  );
  rimRing.rotation.x = Math.PI / 2;
  rimRing.position.y = -0.54;
  root.add(rimRing);

  // Malla topográfica continua con coloración altimétrica por vértice
  const span = full ? 13.6 : 9.8;
  const segs = full ? 76 : 48;
  const terrainGeo = new THREE_NS.PlaneGeometry(span, span, segs, segs);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;
  const colors = new Float32Array(posAttr.count * 3);
  const lowCol = new THREE_NS.Color(0x0C1A2B);
  const midCol = new THREE_NS.Color(0x142A42);
  const highCol = new THREE_NS.Color(0x28527A);
  const tmpCol = new THREE_NS.Color();

  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vz = posAttr.getZ(i);
    const r = Math.hypot(vx, vz);
    const maxRad = span * 0.49;
    const edgeMask = r > maxRad ? 0 : Math.pow(1 - Math.pow(r / maxRad, 4), 0.65);
    const vy = terrainElevation(vx, vz) * edgeMask - (1 - edgeMask) * 0.52;
    posAttr.setY(i, vy);

    const hNorm = Math.max(0, Math.min(1, (vy + 0.5) / 1.9));
    if (hNorm < 0.5) tmpCol.copy(lowCol).lerp(midCol, hNorm * 2);
    else tmpCol.copy(midCol).lerp(highCol, (hNorm - 0.5) * 2);
    colors[i * 3] = tmpCol.r;
    colors[i * 3 + 1] = tmpCol.g;
    colors[i * 3 + 2] = tmpCol.b;
  }
  terrainGeo.setAttribute('color', new THREE_NS.BufferAttribute(colors, 3));
  terrainGeo.computeVertexNormals();

  const terrainMesh = new THREE_NS.Mesh(
    terrainGeo,
    new THREE_NS.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.76,
      metalness: 0.18,
    }),
  );
  terrainMesh.receiveShadow = true;
  terrainMesh.castShadow = true;
  root.add(terrainMesh);

  // Curvas de nivel arquitectónicas luminosas sobre el relieve
  const contourGroup = new THREE_NS.Group();
  const ringCount = full ? 7 : 4;
  for (let c = 0; c < ringCount; c++) {
    const rad = 1.6 + c * (full ? 0.82 : 0.92);
    const pts: THREE.Vector3[] = [];
    const samples = 72;
    for (let s = 0; s <= samples; s++) {
      const ang = (s / samples) * Math.PI * 2;
      const px = Math.cos(ang) * rad;
      const pz = Math.sin(ang) * rad * 0.88;
      const py = terrainElevation(px, pz) + 0.025;
      pts.push(new THREE_NS.Vector3(px, py, pz));
    }
    const lineGeo = new THREE_NS.BufferGeometry().setFromPoints(pts);
    contourGroup.add(
      new THREE_NS.Line(
        lineGeo,
        new THREE_NS.LineBasicMaterial({
          color: c % 2 === 0 ? 0x83B8D8 : 0x3185B9,
          transparent: true,
          opacity: 0.34 - c * 0.03,
        }),
      ),
    );
  }
  root.add(contourGroup);

  // Materiales arquitectónicos realistas
  const concreteMat = new THREE_NS.MeshStandardMaterial({
    color: 0xD7E2EC,
    roughness: 0.38,
    metalness: 0.16,
  });
  const slateMat = new THREE_NS.MeshStandardMaterial({
    color: 0x1A314A,
    roughness: 0.45,
    metalness: 0.42,
  });
  const glassMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x296894,
    emissive: 0x0E2B44,
    emissiveIntensity: 0.55,
    roughness: 0.14,
    metalness: 0.78,
    clearcoat: 0.8,
  });
  const glowStripMat = new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8 });
  const edgeMat = new THREE_NS.LineBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.45 });

  // Complejo arquitectónico central escalonado
  const campus = new THREE_NS.Group();
  const baseHeight = terrainElevation(0, 0.2);
  campus.position.set(0, baseHeight, 0.2);

  // Terrazas en dos niveles
  const lowerPlaza = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(4.8, 0.18, 3.6), slateMat);
  lowerPlaza.position.set(0, 0.09, 0);
  lowerPlaza.receiveShadow = true;
  lowerPlaza.castShadow = true;
  campus.add(lowerPlaza);

  const upperDeck = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(3.1, 0.18, 2.2), slateMat);
  upperDeck.position.set(-0.45, 0.24, -0.35);
  upperDeck.receiveShadow = true;
  upperDeck.castShadow = true;
  campus.add(upperDeck);

  const addArticulatedBuilding = (
    x: number,
    yBase: number,
    z: number,
    w: number,
    h: number,
    d: number,
    floors: number,
  ) => {
    const bGroup = new THREE_NS.Group();
    bGroup.position.set(x, yBase, z);

    const coreGeo = new THREE_NS.BoxGeometry(w, h, d);
    const core = new THREE_NS.Mesh(coreGeo, concreteMat);
    core.position.y = h * 0.5;
    core.castShadow = true;
    core.receiveShadow = true;
    bGroup.add(core);

    const edges = new THREE_NS.LineSegments(new THREE_NS.EdgesGeometry(coreGeo), edgeMat);
    edges.position.y = h * 0.5;
    bGroup.add(edges);

    // Franjas acristaladas por nivel y coronamiento técnico
    for (let f = 0; f < floors; f++) {
      const fy = ((f + 0.55) / floors) * h;
      const band = new THREE_NS.Mesh(
        new THREE_NS.BoxGeometry(w + 0.03, Math.min(0.11, (h / floors) * 0.42), d + 0.03),
        glassMat,
      );
      band.position.y = fy;
      bGroup.add(band);
    }

    const roofCap = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(w * 0.76, 0.08, d * 0.76), slateMat);
    roofCap.position.y = h + 0.04;
    roofCap.castShadow = true;
    bGroup.add(roofCap);

    campus.add(bGroup);
  };

  // Edificaciones detalladas (7 estructuras diferenciadas)
  addArticulatedBuilding(-1.05, 0.33, -0.55, 0.92, 1.72, 0.88, 5); // Torre Norte A
  addArticulatedBuilding(-0.02, 0.33, -0.68, 0.78, 1.28, 0.78, 4); // Torre Norte B
  addArticulatedBuilding(-0.52, 0.33, 0.32, 1.85, 0.68, 0.92, 2);  // Pabellón central con voladizo
  addArticulatedBuilding(1.18, 0.18, 0.45, 1.22, 0.54, 1.05, 2);   // Módulo Este
  addArticulatedBuilding(1.35, 0.18, -0.78, 0.84, 0.92, 0.82, 3);  // Módulo Técnico Noreste
  addArticulatedBuilding(-1.68, 0.18, 0.88, 0.88, 0.48, 0.86, 2);  // Pabellón Sur

  // Puente acristalado elevado entre Torre A y Torre B
  const skybridge = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.45, 0.14, 0.26), glassMat);
  skybridge.position.set(-0.52, 1.18, -0.62);
  skybridge.castShadow = true;
  campus.add(skybridge);

  // Rotonda de observación con domo geodésico y aguja arquitectónica
  const rotunda = new THREE_NS.Group();
  rotunda.position.set(1.42, 0.18, -0.78);
  const dome = new THREE_NS.Mesh(
    new THREE_NS.SphereGeometry(0.32, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5),
    glassMat,
  );
  dome.position.y = 0.98;
  rotunda.add(dome);
  const spire = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.02, 0.045, 0.82, 12), concreteMat);
  spire.position.y = 1.42;
  spire.castShadow = true;
  rotunda.add(spire);
  const spireTip = new THREE_NS.Mesh(new THREE_NS.SphereGeometry(0.055, 14, 14), glowStripMat);
  spireTip.position.y = 1.85;
  rotunda.add(spireTip);
  campus.add(rotunda);

  // Edificaciones secundarias detalladas sobre las laderas cuando el detalle es completo
  if (full) {
    const outpost1Y = terrainElevation(-3.1, -1.7);
    addArticulatedBuilding(-3.1, outpost1Y - baseHeight + 0.04, -1.7, 0.88, 0.66, 0.78, 3);

    const outpost2Y = terrainElevation(2.85, 1.85);
    addArticulatedBuilding(2.85, outpost2Y - baseHeight + 0.04, 1.85, 1.04, 0.56, 0.84, 2);

    const outpost3Y = terrainElevation(2.75, -2.05);
    addArticulatedBuilding(2.75, outpost3Y - baseHeight + 0.04, -2.05, 0.76, 0.82, 0.74, 3);
  }

  root.add(campus);

  // Red de caminos y vías sobre el terreno
  const roadPaths: [number, number][][] = [
    [[-4.4, 2.4], [-2.4, 1.7], [-0.8, 1.2], [0.8, 1.1], [2.7, 1.7], [4.2, 2.2]],
    [[0.2, 3.8], [0.15, 2.1], [0.1, 1.1]],
    [[-3.1, -1.4], [-1.9, -0.7], [-1.0, -0.2]],
  ];
  for (const rPts of roadPaths) {
    const vecs = rPts.map(([rx, rz]) => new THREE_NS.Vector3(rx, terrainElevation(rx, rz) + 0.04, rz));
    const curve = new THREE_NS.CatmullRomCurve3(vecs);
    const roadTube = new THREE_NS.TubeGeometry(curve, 48, 0.045, 6, false);
    const roadMesh = new THREE_NS.Mesh(
      roadTube,
      new THREE_NS.MeshStandardMaterial({
        color: 0x3185B9,
        emissive: 0x1B5478,
        emissiveIntensity: 0.65,
        roughness: 0.35,
      }),
    );
    root.add(roadMesh);
  }

  // Vegetación estilizada mediante InstancedMesh (troncos + copas facetadas)
  const treeCount = full ? 52 : 24;
  const canopyGeo = new THREE_NS.ConeGeometry(0.14, 0.42, 6);
  const canopyMat = new THREE_NS.MeshStandardMaterial({
    color: 0x22556E,
    roughness: 0.68,
    metalness: 0.12,
    flatShading: true,
  });
  const canopyInst = new THREE_NS.InstancedMesh(canopyGeo, canopyMat, treeCount);
  canopyInst.castShadow = true;
  const dummy = new THREE_NS.Object3D();
  let placed = 0;
  for (let i = 0; i < treeCount * 3 && placed < treeCount; i++) {
    const ang = i * 2.39996;
    const rad = 2.55 + ((i * 19) % 100) / 100 * (full ? 3.9 : 2.2);
    const tx = Math.cos(ang) * rad;
    const tz = Math.sin(ang) * rad * 0.9;
    // Evitar solapar con la terraza central
    if (Math.abs(tx) < 2.55 && Math.abs(tz - 0.2) < 2.0) continue;
    const ty = terrainElevation(tx, tz);
    const s = 0.75 + ((i * 13) % 45) / 100;
    dummy.position.set(tx, ty + 0.19 * s, tz);
    dummy.scale.set(s, s * (0.9 + (i % 3) * 0.18), s);
    dummy.rotation.y = ang;
    dummy.updateMatrix();
    canopyInst.setMatrixAt(placed, dummy.matrix);
    placed++;
  }
  canopyInst.count = placed;
  root.add(canopyInst);

  // Anillo aéreo orbital sutil de observación virtual (representación artística)
  const aerialGroup = new THREE_NS.Group();
  aerialGroup.position.y = 2.35;
  const scanTorus = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(full ? 3.8 : 2.9, 0.016, 8, 96),
    new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.55 }),
  );
  scanTorus.rotation.x = Math.PI / 2;
  aerialGroup.add(scanTorus);

  const subTorus = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(full ? 2.4 : 1.85, 0.012, 8, 80),
    new THREE_NS.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.4 }),
  );
  subTorus.rotation.x = Math.PI / 2;
  subTorus.position.y = 0.35;
  aerialGroup.add(subTorus);
  root.add(aerialGroup);

  return {
    group: root,
    aerialGroup,
    campus,
    getElevation: terrainElevation,
    animate(elapsed: number) {
      aerialGroup.rotation.y = elapsed * 0.18;
      aerialGroup.position.y = 2.32 + Math.sin(elapsed * 0.9) * 0.08;
    },
  };
}

/**
 * Campo tridimensional artístico de ondas y barras moduladas (Etapa 2 · Radiofrecuencia).
 * Inspirado en la envolvente de paquetes de barras de la página 4 del PDF, renderizado 100 % en tiempo real
 * con InstancedMesh + ShaderMaterial de cintas de onda sin representar señales ni interferencia real.
 */
export function createRfWaveField(
  THREE_NS: typeof import('three'),
  opts?: { compact?: boolean },
) {
  const compact = Boolean(opts?.compact);
  const root = new THREE_NS.Group();

  const cols = compact ? 42 : 64;
  const rows: number = compact ? 3 : 5;
  const totalBars = cols * rows;

  const barGeo = new THREE_NS.CylinderGeometry(0.048, 0.048, 1, 8);
  const barMat = new THREE_NS.MeshStandardMaterial({
    color: 0x83B8D8,
    emissive: 0x236896,
    emissiveIntensity: 0.88,
    roughness: 0.22,
    metalness: 0.45,
  });
  const bars = new THREE_NS.InstancedMesh(barGeo, barMat, totalBars);
  bars.instanceMatrix.setUsage(THREE_NS.DynamicDrawUsage);
  root.add(bars);

  // Esferas en los extremos de las barras centrales para acabado de precisión óptica
  const capGeo = new THREE_NS.SphereGeometry(0.056, 10, 10);
  const capMat = new THREE_NS.MeshBasicMaterial({ color: 0xF4F6F8, transparent: true, opacity: 0.9 });
  const topCaps = new THREE_NS.InstancedMesh(capGeo, capMat, cols);
  const botCaps = new THREE_NS.InstancedMesh(capGeo, capMat, cols);
  topCaps.instanceMatrix.setUsage(THREE_NS.DynamicDrawUsage);
  botCaps.instanceMatrix.setUsage(THREE_NS.DynamicDrawUsage);
  root.add(topCaps, botCaps);

  // Superficie curva de onda con ShaderMaterial personalizado en tiempo real
  const ribbonGeo = new THREE_NS.PlaneGeometry(compact ? 7.6 : 10.6, compact ? 2.6 : 3.8, 96, 28);
  ribbonGeo.rotateX(-Math.PI / 2);
  const uniforms = {
    uTime: { value: 0 },
  };
  const ribbonMat = new THREE_NS.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: THREE_NS.DoubleSide,
    blending: THREE_NS.AdditiveBlending,
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying float vElev;
      void main() {
        vUv = uv;
        vec3 p = position;
        float env = exp(-pow((uv.x - 0.5) * 2.6, 2.0));
        float wave1 = sin(p.x * 2.1 - uTime * 2.2) * cos(p.z * 1.4 + uTime * 0.8);
        float wave2 = sin(p.x * 4.3 + uTime * 1.5) * 0.35;
        float elev = (wave1 + wave2) * 0.38 * env;
        p.y += elev - 0.85;
        vElev = elev;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      varying float vElev;
      void main() {
        float edgeX = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
        float edgeZ = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
        float grid = abs(fract(vUv.x * 28.0) - 0.5) < 0.06 || abs(fract(vUv.y * 10.0) - 0.5) < 0.06 ? 0.42 : 0.12;
        vec3 colA = vec3(0.192, 0.522, 0.725);
        vec3 colB = vec3(0.514, 0.722, 0.847);
        vec3 col = mix(colA, colB, clamp(vElev + 0.5, 0.0, 1.0));
        float alpha = edgeX * edgeZ * (grid + abs(vElev) * 0.55);
        gl_FragColor = vec4(col, alpha * 0.72);
      }
    `,
  });
  const ribbon = new THREE_NS.Mesh(ribbonGeo, ribbonMat);
  root.add(ribbon);

  // Anillos orbitales de profundidad
  const rings: THREE.Mesh[] = [];
  for (let r = 0; r < 3; r++) {
    const ring = new THREE_NS.Mesh(
      new THREE_NS.TorusGeometry((compact ? 2.4 : 3.2) + r * 0.85, 0.014, 8, 96),
      new THREE_NS.MeshBasicMaterial({
        color: r === 1 ? 0x83B8D8 : 0x3185B9,
        transparent: true,
        opacity: 0.28 - r * 0.06,
      }),
    );
    ring.rotation.x = Math.PI * 0.42 + r * 0.12;
    root.add(ring);
    rings.push(ring);
  }

  const dummy = new THREE_NS.Object3D();
  const capDummy = new THREE_NS.Object3D();
  const colorLow = new THREE_NS.Color(0x3185B9);
  const colorMid = new THREE_NS.Color(0x83B8D8);
  const colorPeak = new THREE_NS.Color(0xF4F6F8);
  const tempColor = new THREE_NS.Color();
  const spanX = compact ? 6.8 : 9.6;

  const updateField = (elapsed: number) => {
    uniforms.uTime.value = elapsed;
    let idx = 0;
    for (let rz = 0; rz < rows; rz++) {
      const zNorm = rows === 1 ? 0 : rz / (rows - 1) - 0.5;
      const zPos = zNorm * (compact ? 1.5 : 2.3);
      const rowAtten = 1 - Math.abs(zNorm) * 0.52;

      for (let cx = 0; cx < cols; cx++) {
        const u = cx / (cols - 1); // 0..1
        const xPos = (u - 0.5) * spanX;

        // Tres paquetes envolventes modulados como en la referencia visual del cliente (pág. 4)
        const pkt1 = Math.exp(-Math.pow((u - 0.2) / 0.11, 2));
        const pkt2 = Math.exp(-Math.pow((u - 0.5) / 0.13, 2)) * 1.18;
        const pkt3 = Math.exp(-Math.pow((u - 0.8) / 0.11, 2));
        const envelope = pkt1 + pkt2 + pkt3;

        const harmonic =
          0.58 +
          0.42 * Math.abs(Math.sin(u * Math.PI * 11 - elapsed * 2.6 + rz * 0.7)) *
          (0.75 + 0.25 * Math.cos(u * Math.PI * 5 + elapsed * 1.4));

        const h = Math.max(0.14, (0.18 + envelope * harmonic * (compact ? 2.15 : 2.65)) * rowAtten);

        dummy.position.set(xPos, Math.sin(elapsed * 1.5 + u * 6 + rz) * 0.05, zPos);
        dummy.scale.set(1, h, 1);
        dummy.updateMatrix();
        bars.setMatrixAt(idx, dummy.matrix);

        const intensity = Math.min(1, h / 2.4);
        if (intensity < 0.55) tempColor.copy(colorLow).lerp(colorMid, intensity / 0.55);
        else tempColor.copy(colorMid).lerp(colorPeak, (intensity - 0.55) / 0.45);
        bars.setColorAt(idx, tempColor);

        if (rz === Math.floor(rows / 2)) {
          const baseY = dummy.position.y;
          capDummy.position.set(xPos, baseY + h * 0.5 + 0.04, zPos);
          capDummy.scale.setScalar(0.85 + intensity * 0.35);
          capDummy.updateMatrix();
          topCaps.setMatrixAt(cx, capDummy.matrix);

          capDummy.position.set(xPos, baseY - h * 0.5 - 0.04, zPos);
          capDummy.updateMatrix();
          botCaps.setMatrixAt(cx, capDummy.matrix);
        }

        idx++;
      }
    }
    bars.instanceMatrix.needsUpdate = true;
    if (bars.instanceColor) bars.instanceColor.needsUpdate = true;
    topCaps.instanceMatrix.needsUpdate = true;
    botCaps.instanceMatrix.needsUpdate = true;

    rings.forEach((rg, i) => {
      rg.rotation.z = elapsed * (i % 2 === 0 ? 0.14 : -0.1);
    });
  };

  updateField(0.4);

  return {
    group: root,
    animate: updateField,
  };
}

/**
 * Modelo tridimensional de presentación de producto de una plataforma aérea UAV genérica y autorizada.
 * Sin armamento, interceptación ni simbología táctica.
 */
export function createGenericUavAssembly(THREE_NS: typeof import('three')) {
  const root = new THREE_NS.Group();
  const craft = new THREE_NS.Group();
  craft.position.y = 0.55;

  const bodyMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x1B3148,
    roughness: 0.26,
    metalness: 0.68,
    clearcoat: 0.72,
    clearcoatRoughness: 0.2,
  });
  const carbonMat = new THREE_NS.MeshStandardMaterial({
    color: 0x0E1B2B,
    roughness: 0.38,
    metalness: 0.55,
  });
  const titaniumMat = new THREE_NS.MeshStandardMaterial({
    color: 0xA6B4C3,
    roughness: 0.24,
    metalness: 0.86,
  });
  const canopyMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x83B8D8,
    emissive: 0x1D5880,
    emissiveIntensity: 0.55,
    roughness: 0.08,
    metalness: 0.9,
    clearcoat: 1.0,
  });
  const accentGlow = new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8 });

  // Fuselaje central aerodinámico esculpido por perfil
  const fuselageShape = new THREE_NS.Shape();
  fuselageShape.moveTo(-0.55, 0);
  fuselageShape.quadraticCurveTo(-0.62, 0.42, 0, 0.58);
  fuselageShape.quadraticCurveTo(0.62, 0.42, 0.55, 0);
  fuselageShape.quadraticCurveTo(0.48, -0.58, 0, -0.72);
  fuselageShape.quadraticCurveTo(-0.48, -0.58, -0.55, 0);

  const fuselageGeo = new THREE_NS.ExtrudeGeometry(fuselageShape, {
    depth: 0.32,
    bevelEnabled: true,
    bevelThickness: 0.11,
    bevelSize: 0.1,
    bevelSegments: 5,
  });
  fuselageGeo.rotateX(Math.PI / 2);
  fuselageGeo.scale(1.18, 1, 1.52);
  const fuselage = new THREE_NS.Mesh(fuselageGeo, bodyMat);
  fuselage.position.y = 0.18;
  fuselage.castShadow = true;
  fuselage.receiveShadow = true;
  craft.add(fuselage);

  // Cúpula superior y módulo óptico ventral de observación
  const upperCanopy = new THREE_NS.Mesh(new THREE_NS.SphereGeometry(0.46, 28, 18), canopyMat);
  upperCanopy.scale.set(0.95, 0.36, 1.32);
  upperCanopy.position.set(0, 0.25, -0.05);
  craft.add(upperCanopy);

  const gimbalMount = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.18, 0.15, 0.16, 24), titaniumMat);
  gimbalMount.position.set(0, -0.26, 0.42);
  craft.add(gimbalMount);

  const opticalPod = new THREE_NS.Mesh(new THREE_NS.SphereGeometry(0.16, 24, 24), carbonMat);
  opticalPod.position.set(0, -0.38, 0.44);
  craft.add(opticalPod);

  const opticalLens = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.075, 0.075, 0.06, 20), canopyMat);
  opticalLens.rotation.x = Math.PI / 2;
  opticalLens.position.set(0, -0.38, 0.58);
  craft.add(opticalLens);

  // 4 Brazos estructurales, góndolas de motor y rotores dobles animados
  const rotors: THREE.Group[] = [];
  const armAngles = [Math.PI * 0.23, Math.PI * 0.77, -Math.PI * 0.77, -Math.PI * 0.23];
  const armLen = 1.95;

  for (const ang of armAngles) {
    const mx = Math.sin(ang) * armLen;
    const mz = Math.cos(ang) * armLen;

    const armCurve = new THREE_NS.CatmullRomCurve3([
      new THREE_NS.Vector3(Math.sin(ang) * 0.38, 0.02, Math.cos(ang) * 0.45),
      new THREE_NS.Vector3(mx * 0.55, 0.1, mz * 0.55),
      new THREE_NS.Vector3(mx, 0.14, mz),
    ]);
    const armMesh = new THREE_NS.Mesh(new THREE_NS.TubeGeometry(armCurve, 24, 0.058, 10, false), carbonMat);
    armMesh.castShadow = true;
    craft.add(armMesh);

    // Costilla metálica de refuerzo
    const strutCurve = new THREE_NS.LineCurve3(
      new THREE_NS.Vector3(Math.sin(ang) * 0.42, -0.12, Math.cos(ang) * 0.48),
      new THREE_NS.Vector3(mx * 0.78, 0.06, mz * 0.78),
    );
    craft.add(new THREE_NS.Mesh(new THREE_NS.TubeGeometry(strutCurve, 4, 0.024, 8, false), titaniumMat));

    // Góndola motora
    const nacelle = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.16, 0.13, 0.24, 24), bodyMat);
    nacelle.position.set(mx, 0.16, mz);
    nacelle.castShadow = true;
    craft.add(nacelle);

    const statorRing = new THREE_NS.Mesh(new THREE_NS.TorusGeometry(0.155, 0.018, 10, 32), accentGlow);
    statorRing.rotation.x = Math.PI / 2;
    statorRing.position.set(mx, 0.22, mz);
    craft.add(statorRing);

    const navBeacon = new THREE_NS.Mesh(new THREE_NS.SphereGeometry(0.035, 10, 10), accentGlow);
    navBeacon.position.set(mx, 0.04, mz);
    craft.add(navBeacon);

    // Conjunto de rotor
    const rotorHub = new THREE_NS.Group();
    rotorHub.position.set(mx, 0.31, mz);

    const hubCap = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.05, 0.065, 0.08, 16), titaniumMat);
    rotorHub.add(hubCap);

    const bladeGeo = new THREE_NS.BoxGeometry(1.38, 0.016, 0.11);
    const blade = new THREE_NS.Mesh(bladeGeo, titaniumMat);
    blade.rotation.x = 0.09;
    rotorHub.add(blade);

    const blurDisc = new THREE_NS.Mesh(
      new THREE_NS.RingGeometry(0.14, 0.72, 40),
      new THREE_NS.MeshBasicMaterial({
        color: 0x83B8D8,
        transparent: true,
        opacity: 0.16,
        side: THREE_NS.DoubleSide,
      }),
    );
    blurDisc.rotation.x = Math.PI / 2;
    rotorHub.add(blurDisc);

    craft.add(rotorHub);
    rotors.push(rotorHub);
  }

  // Tren de aterrizaje arqueado
  for (const side of [-1, 1]) {
    const legCurve = new THREE_NS.LineCurve3(
      new THREE_NS.Vector3(side * 0.42, -0.08, 0.32),
      new THREE_NS.Vector3(side * 0.68, -0.58, 0.36),
    );
    const legRear = new THREE_NS.LineCurve3(
      new THREE_NS.Vector3(side * 0.42, -0.08, -0.34),
      new THREE_NS.Vector3(side * 0.68, -0.58, -0.38),
    );
    craft.add(new THREE_NS.Mesh(new THREE_NS.TubeGeometry(legCurve, 4, 0.028, 8, false), carbonMat));
    craft.add(new THREE_NS.Mesh(new THREE_NS.TubeGeometry(legRear, 4, 0.028, 8, false), carbonMat));

    const skid = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.028, 0.028, 1.32, 12), titaniumMat);
    skid.rotation.x = Math.PI / 2;
    skid.position.set(side * 0.68, -0.58, 0);
    craft.add(skid);
  }

  root.add(craft);

  // Plataforma circular de presentación de producto
  const stageBase = new THREE_NS.Group();
  stageBase.position.y = -0.55;
  const plinth = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(2.65, 2.85, 0.14, 64),
    new THREE_NS.MeshStandardMaterial({ color: 0x0C192A, roughness: 0.55, metalness: 0.4 }),
  );
  plinth.receiveShadow = true;
  stageBase.add(plinth);

  const outerHalo = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(2.72, 0.02, 10, 96),
    new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.62 }),
  );
  outerHalo.rotation.x = Math.PI / 2;
  outerHalo.position.y = 0.07;
  stageBase.add(outerHalo);

  const innerHalo = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(1.85, 0.012, 8, 80),
    new THREE_NS.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.4 }),
  );
  innerHalo.rotation.x = Math.PI / 2;
  innerHalo.position.y = 0.075;
  stageBase.add(innerHalo);
  root.add(stageBase);

  return {
    group: root,
    craft,
    animate(elapsed: number) {
      craft.position.y = 0.56 + Math.sin(elapsed * 1.35) * 0.09;
      craft.rotation.z = Math.sin(elapsed * 0.7) * 0.035;
      craft.rotation.x = Math.cos(elapsed * 0.55) * 0.028;
      rotors.forEach((rt, idx) => {
        rt.rotation.y = elapsed * (idx % 2 === 0 ? 18 : -18);
      });
    },
  };
}

/**
 * Clúster tridimensional de información, documentos digitales, nodos y conexiones (OSRF INTELLIGENCE).
 */
export function createIntelligenceKnowledgeCluster(
  THREE_NS: typeof import('three'),
  opts?: { scale?: number; selectId?: string },
) {
  const root = new THREE_NS.Group();
  if (opts?.selectId) root.userData.selectId = opts.selectId;
  if (opts?.scale) root.scale.setScalar(opts.scale);

  // Núcleo poliédrico de información
  const coreMesh = new THREE_NS.Mesh(
    new THREE_NS.IcosahedronGeometry(0.82, 1),
    new THREE_NS.MeshPhysicalMaterial({
      color: 0x1D4E73,
      emissive: 0x113654,
      emissiveIntensity: 0.75,
      roughness: 0.18,
      metalness: 0.55,
      clearcoat: 0.85,
      flatShading: true,
    }),
  );
  coreMesh.castShadow = true;
  root.add(coreMesh);

  const wireShell = new THREE_NS.LineSegments(
    new THREE_NS.WireframeGeometry(new THREE_NS.IcosahedronGeometry(1.12, 1)),
    new THREE_NS.LineBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.62 }),
  );
  root.add(wireShell);

  // Documentos digitales tridimensionales (folios translúcidos con líneas lumínicas)
  const docsGroup = new THREE_NS.Group();
  const folioGeo = new THREE_NS.BoxGeometry(0.58, 0.76, 0.028);
  const folioMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x204D72,
    emissive: 0x0E2B45,
    emissiveIntensity: 0.5,
    transparent: true,
    opacity: 0.86,
    roughness: 0.15,
    metalness: 0.35,
  });
  const folioEdgeMat = new THREE_NS.LineBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.78 });
  const textBarMat = new THREE_NS.MeshBasicMaterial({ color: 0xB3D9EE, transparent: true, opacity: 0.8 });

  const docCount = 8;
  const folios: THREE.Group[] = [];
  for (let i = 0; i < docCount; i++) {
    const ang = (i / docCount) * Math.PI * 2;
    const rad = 1.95 + (i % 2) * 0.35;
    const fWrap = new THREE_NS.Group();
    fWrap.position.set(Math.cos(ang) * rad, Math.sin(i * 1.4) * 0.55, Math.sin(ang) * rad);
    fWrap.lookAt(0, 0, 0);

    const slab = new THREE_NS.Mesh(folioGeo, folioMat);
    fWrap.add(slab);
    fWrap.add(new THREE_NS.LineSegments(new THREE_NS.EdgesGeometry(folioGeo), folioEdgeMat));

    for (let l = 0; l < 4; l++) {
      const barW = l === 0 ? 0.38 : l === 3 ? 0.24 : 0.42;
      const bar = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(barW, 0.032, 0.034), textBarMat);
      bar.position.set(-0.02, 0.2 - l * 0.12, 0);
      fWrap.add(bar);
    }

    docsGroup.add(fWrap);
    folios.push(fWrap);

    // Conexión curva desde cada documento hacia el núcleo
    const linkCurve = new THREE_NS.CatmullRomCurve3([
      new THREE_NS.Vector3(0, 0, 0),
      fWrap.position.clone().multiplyScalar(0.55).add(new THREE_NS.Vector3(0, 0.22, 0)),
      fWrap.position.clone(),
    ]);
    docsGroup.add(
      new THREE_NS.Mesh(
        new THREE_NS.TubeGeometry(linkCurve, 24, 0.012, 6, false),
        new THREE_NS.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.58 }),
      ),
    );
  }
  root.add(docsGroup);

  // Nodos tridimensionales orbitales
  const nodeCount = 18;
  const nodeInst = new THREE_NS.InstancedMesh(
    new THREE_NS.SphereGeometry(0.065, 12, 12),
    new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8 }),
    nodeCount,
  );
  const dummy = new THREE_NS.Object3D();
  for (let n = 0; n < nodeCount; n++) {
    const a = (n / nodeCount) * Math.PI * 2;
    const r = 1.45 + (n % 3) * 0.48;
    dummy.position.set(Math.cos(a) * r, Math.cos(a * 2) * 0.65, Math.sin(a) * r);
    dummy.updateMatrix();
    nodeInst.setMatrixAt(n, dummy.matrix);
  }
  root.add(nodeInst);

  return {
    group: root,
    coreMesh,
    wireShell,
    docsGroup,
    folios,
    animate(elapsed: number) {
      coreMesh.rotation.y = elapsed * 0.25;
      wireShell.rotation.y = -elapsed * 0.16;
      docsGroup.rotation.y = elapsed * 0.11;
      folios.forEach((f, idx) => {
        f.position.y += Math.sin(elapsed * 1.4 + idx) * 0.0018;
      });
    },
  };
}

/**
 * Complejo arquitectónico multicapa 4D (X · Y · Z · T) con estratos transparentes,
 * estructura interior, ejes espaciales y barrido lumínico temporal.
 */
export function createLayered4DStructure(THREE_NS: typeof import('three')) {
  const root = new THREE_NS.Group();

  // Retícula base X · Z
  const grid = new THREE_NS.GridHelper(8.4, 16, 0x3185B9, 0x162C44);
  grid.position.y = -1.35;
  root.add(grid);

  // Ejes espaciales sutiles X · Y · Z
  const axisMat = new THREE_NS.LineBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.55 });
  const xLine = new THREE_NS.BufferGeometry().setFromPoints([
    new THREE_NS.Vector3(-4.2, -1.34, 4.2),
    new THREE_NS.Vector3(4.2, -1.34, 4.2),
  ]);
  const zLine = new THREE_NS.BufferGeometry().setFromPoints([
    new THREE_NS.Vector3(-4.2, -1.34, -4.2),
    new THREE_NS.Vector3(-4.2, -1.34, 4.2),
  ]);
  const yLine = new THREE_NS.BufferGeometry().setFromPoints([
    new THREE_NS.Vector3(-4.2, -1.34, 4.2),
    new THREE_NS.Vector3(-4.2, 3.3, 4.2),
  ]);
  root.add(new THREE_NS.Line(xLine, axisMat), new THREE_NS.Line(zLine, axisMat), new THREE_NS.Line(yLine, axisMat));

  const levelSpecs = [
    { baseY: -1.05, w: 3.9, d: 3.1, innerRooms: 3, col: 0x1B466B },
    { baseY: -0.45, w: 3.6, d: 2.85, innerRooms: 4, col: 0x235B88 },
    { baseY: 0.15, w: 3.3, d: 2.6, innerRooms: 3, col: 0x2D73AA },
    { baseY: 0.75, w: 3.0, d: 2.35, innerRooms: 2, col: 0x3D8EC4 },
    { baseY: 1.35, w: 2.65, d: 2.05, innerRooms: 1, col: 0x62A8D4 },
  ];

  interface LayerEntry {
    group: THREE.Group;
    baseY: number;
    slabMat: THREE.MeshStandardMaterial;
    innerGroup: THREE.Group;
  }

  const layers: LayerEntry[] = [];
  const sharedEdgeMat = new THREE_NS.LineBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.82 });
  const sharedRoomMat = new THREE_NS.MeshStandardMaterial({
    color: 0xA6C8E0,
    emissive: 0x1C4E73,
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0.65,
    roughness: 0.28,
    metalness: 0.4,
  });
  const sharedRoomEdgeMat = new THREE_NS.LineBasicMaterial({ color: 0xF4F6F8, transparent: true, opacity: 0.42 });
  const sharedPillarGeo = new THREE_NS.CylinderGeometry(0.032, 0.032, 0.46, 8);
  const sharedPillarMat = new THREE_NS.MeshStandardMaterial({ color: 0x83B8D8, metalness: 0.6, roughness: 0.3 });

  levelSpecs.forEach((sp, idx) => {
    const lGroup = new THREE_NS.Group();
    lGroup.position.y = sp.baseY;

    const slabGeo = new THREE_NS.BoxGeometry(sp.w, 0.14, sp.d);
    const slabMat = new THREE_NS.MeshStandardMaterial({
      color: sp.col,
      emissive: 0x0E2A44,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.82,
      roughness: 0.18,
      metalness: 0.42,
    });
    const slab = new THREE_NS.Mesh(slabGeo, slabMat);
    slab.castShadow = true;
    slab.receiveShadow = true;
    lGroup.add(slab);

    lGroup.add(new THREE_NS.LineSegments(new THREE_NS.EdgesGeometry(slabGeo), sharedEdgeMat));

    // Volúmenes estructurales interiores por planta
    const innerGroup = new THREE_NS.Group();
    for (let r = 0; r < sp.innerRooms; r++) {
      const rw = (sp.w * 0.28) + (r % 2) * 0.22;
      const rd = sp.d * 0.34;
      const rh = 0.36;
      const rx = (r - (sp.innerRooms - 1) / 2) * (sp.w * 0.27);
      const rz = ((r + idx) % 2 === 0 ? -1 : 1) * (sp.d * 0.16);
      const roomGeo = new THREE_NS.BoxGeometry(rw, rh, rd);
      const room = new THREE_NS.Mesh(roomGeo, sharedRoomMat);
      room.position.set(rx, rh * 0.5 + 0.07, rz);
      innerGroup.add(room);
      const roomEdges = new THREE_NS.LineSegments(new THREE_NS.EdgesGeometry(roomGeo), sharedRoomEdgeMat);
      roomEdges.position.copy(room.position);
      innerGroup.add(roomEdges);
    }

    // Columnas perimetrales finas reutilizando geometría y material
    const colOffsets = [
      [-sp.w * 0.44, -sp.d * 0.42],
      [sp.w * 0.44, -sp.d * 0.42],
      [-sp.w * 0.44, sp.d * 0.42],
      [sp.w * 0.44, sp.d * 0.42],
    ];
    for (const [cx, cz] of colOffsets) {
      const pillar = new THREE_NS.Mesh(sharedPillarGeo, sharedPillarMat);
      pillar.position.set(cx, 0.28, cz);
      innerGroup.add(pillar);
    }

    lGroup.add(innerGroup);
    root.add(lGroup);
    layers.push({ group: lGroup, baseY: sp.baseY, slabMat, innerGroup });
  });

  // Columna dorsal central de sincronización temporal
  const spine = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(0.055, 0.055, 4.4, 16),
    new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.6 }),
  );
  spine.position.y = 0.6;
  root.add(spine);

  // Plano horizontal de barrido temporal T + anillo envolvente
  const timePlaneGroup = new THREE_NS.Group();
  const timePlane = new THREE_NS.Mesh(
    new THREE_NS.PlaneGeometry(4.8, 3.9),
    new THREE_NS.MeshBasicMaterial({
      color: 0x83B8D8,
      transparent: true,
      opacity: 0.18,
      side: THREE_NS.DoubleSide,
      depthWrite: false,
    }),
  );
  timePlane.rotation.x = -Math.PI / 2;
  timePlaneGroup.add(timePlane);

  const timeBorder = new THREE_NS.LineSegments(
    new THREE_NS.EdgesGeometry(new THREE_NS.BoxGeometry(4.8, 0.02, 3.9)),
    new THREE_NS.LineBasicMaterial({ color: 0xF4F6F8, transparent: true, opacity: 0.85 }),
  );
  timePlaneGroup.add(timeBorder);
  root.add(timePlaneGroup);

  const applyChoreography = (
    explodeFactor: number,
    structureFactor: number,
    timeScanNorm: number,
    reorgAngle: number,
  ) => {
    const minY = -1.15;
    const maxY = -1.05 + 4 * (0.6 + explodeFactor * 0.48) + 0.45;
    const scanY = minY + timeScanNorm * (maxY - minY);
    timePlaneGroup.position.y = scanY;
    (timePlane.material as THREE.MeshBasicMaterial).opacity = 0.08 + structureFactor * 0.16;
    (timeBorder.material as THREE.LineBasicMaterial).opacity = 0.35 + structureFactor * 0.55;

    layers.forEach((ly, idx) => {
      const targetY = -1.05 + idx * (0.56 + explodeFactor * 0.48);
      ly.group.position.y = targetY;
      ly.group.rotation.y = reorgAngle * (idx - 2) * 0.14;

      const distToScan = Math.abs(targetY - scanY);
      const proximity = Math.max(0, 1 - distToScan / 0.85);
      ly.slabMat.opacity = 0.88 - structureFactor * 0.34 + proximity * 0.22;
      ly.slabMat.emissiveIntensity = 0.28 + proximity * 0.95;
      ly.innerGroup.scale.y = 0.85 + structureFactor * 0.28;
    });
  };

  applyChoreography(0.55, 0.7, 0.5, 0);

  return {
    group: root,
    layers,
    timePlaneGroup,
    applyChoreography,
  };
}

/**
 * Estación tridimensional Research Center (centro de desarrollo tecnológico con estaciones y estructuras científicas).
 */
export function createResearchCenterHub(THREE_NS: typeof import('three')) {
  const root = new THREE_NS.Group();

  // Plataforma anular de laboratorio
  const ringFloor = new THREE_NS.Mesh(
    new THREE_NS.RingGeometry(1.15, 2.85, 64),
    new THREE_NS.MeshStandardMaterial({
      color: 0x11243A,
      roughness: 0.42,
      metalness: 0.5,
      side: THREE_NS.DoubleSide,
    }),
  );
  ringFloor.rotation.x = -Math.PI / 2;
  ringFloor.position.y = -0.65;
  root.add(ringFloor);

  // Núcleo cristalino central de modelado
  const crystal = new THREE_NS.Mesh(
    new THREE_NS.OctahedronGeometry(0.68, 2),
    new THREE_NS.MeshPhysicalMaterial({
      color: 0x3185B9,
      emissive: 0x16466B,
      emissiveIntensity: 0.85,
      roughness: 0.12,
      metalness: 0.65,
      clearcoat: 0.9,
      flatShading: true,
    }),
  );
  crystal.position.y = 0.25;
  root.add(crystal);

  // Arcos geodésicos de cúpula abierta reutilizando geometría y material
  const domeGroup = new THREE_NS.Group();
  const sharedArchGeo = new THREE_NS.TorusGeometry(2.65, 0.022, 10, 72, Math.PI);
  const sharedArchMat = new THREE_NS.MeshStandardMaterial({ color: 0x83B8D8, metalness: 0.75, roughness: 0.25 });
  for (let a = 0; a < 4; a++) {
    const arch = new THREE_NS.Mesh(sharedArchGeo, sharedArchMat);
    arch.position.y = -0.65;
    arch.rotation.y = (a / 4) * Math.PI;
    domeGroup.add(arch);
  }
  root.add(domeGroup);

  // 4 Estaciones visuales periféricas con especímenes geométricos suspendidos
  const specimens: THREE.Object3D[] = [];
  const stationGeos = [
    new THREE_NS.TorusKnotGeometry(0.22, 0.055, 48, 10),
    new THREE_NS.IcosahedronGeometry(0.28, 0),
    new THREE_NS.DodecahedronGeometry(0.26, 0),
    new THREE_NS.OctahedronGeometry(0.28, 1),
  ];
  const sharedDeskGeo = new THREE_NS.CylinderGeometry(0.38, 0.44, 0.42, 20);
  const sharedDeskMat = new THREE_NS.MeshStandardMaterial({ color: 0x18324E, roughness: 0.36, metalness: 0.55 });
  const sharedHoloGeo = new THREE_NS.TorusGeometry(0.36, 0.012, 8, 32);
  const sharedHoloMat = new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8 });
  const specSolidMat = new THREE_NS.MeshStandardMaterial({
    color: 0x83B8D8,
    emissive: 0x1F5D88,
    emissiveIntensity: 0.7,
    roughness: 0.18,
    metalness: 0.5,
  });
  const specWireMat = new THREE_NS.MeshStandardMaterial({
    color: 0x83B8D8,
    emissive: 0x1F5D88,
    emissiveIntensity: 0.7,
    roughness: 0.18,
    metalness: 0.5,
    wireframe: true,
  });

  for (let s = 0; s < 4; s++) {
    const ang = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
    const sx = Math.cos(ang) * 2.0;
    const sz = Math.sin(ang) * 2.0;

    const desk = new THREE_NS.Mesh(sharedDeskGeo, sharedDeskMat);
    desk.position.set(sx, -0.44, sz);
    root.add(desk);

    const holoRing = new THREE_NS.Mesh(sharedHoloGeo, sharedHoloMat);
    holoRing.rotation.x = Math.PI / 2;
    holoRing.position.set(sx, -0.21, sz);
    root.add(holoRing);

    const spec = new THREE_NS.Mesh(stationGeos[s], s % 2 === 1 ? specWireMat : specSolidMat);
    spec.position.set(sx, 0.26, sz);
    root.add(spec);
    specimens.push(spec);
  }

  return {
    group: root,
    crystal,
    specimens,
    animate(elapsed: number) {
      crystal.rotation.y = elapsed * 0.35;
      crystal.rotation.x = Math.sin(elapsed * 0.6) * 0.2;
      specimens.forEach((sp, i) => {
        sp.rotation.y = elapsed * (0.5 + i * 0.12);
        sp.position.y = 0.26 + Math.sin(elapsed * 1.5 + i * 1.3) * 0.06;
      });
    },
  };
}
