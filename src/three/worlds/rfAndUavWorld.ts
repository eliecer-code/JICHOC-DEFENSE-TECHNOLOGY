import gsap from 'gsap';
import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import {
  createParticleField,
  setupStudioLighting,
} from '../shared/builders';

export const rfAndUavPresets: CameraPreset[] = [
  // Encuadre cinematográfico horizontal: operador con inhibidor RF a la derecha apuntando a drones a la izquierda
  { id: 'rf', radius: 10.6, theta: 0.08, phi: 1.34, target: [-0.15, 0.18, 0] },
  // Ángulo tres cuartos cinematográfico sobre el hombro del operador hacia las pantallas y drones
  { id: 'uav', radius: 8.6, theta: 0.52, phi: 1.08, target: [0, 0.72, -0.35] },
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

function createRfBeamGradientTexture(THREE_NS: typeof import('three')): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // v=0 (bottom, muzzle) -> v=1 (top, far dissipation)
    const grad = ctx.createLinearGradient(0, canvas.height, 0, 0);
    grad.addColorStop(0.0, 'rgba(244, 246, 248, 0.95)');
    grad.addColorStop(0.16, 'rgba(179, 217, 238, 0.72)');
    grad.addColorStop(0.55, 'rgba(131, 184, 216, 0.34)');
    grad.addColorStop(0.85, 'rgba(49, 133, 185, 0.12)');
    grad.addColorStop(1.0, 'rgba(49, 133, 185, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  const tex = new THREE_NS.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

type ScreenKind = 'radar' | 'telemetry' | 'links' | 'corridor' | 'optics';

function createScreenCanvas(kind: ScreenKind) {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  return { canvas, ctx, kind };
}

function drawScreenFrame(
  ctx: CanvasRenderingContext2D | null,
  kind: ScreenKind,
  t: number,
) {
  if (!ctx) return;
  const w = 320;
  const h = 192;

  ctx.fillStyle = '#071322';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(131, 184, 216, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 20; x < w; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 24; y < h; y += 28) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(49, 133, 185, 0.25)';
  ctx.fillRect(0, 0, w, 24);
  ctx.fillStyle = '#83B8D8';
  ctx.font = 'bold 10px monospace';
  const titles: Record<ScreenKind, string> = {
    radar: 'ESPACIO AÉREO · SUPERVISIÓN HUMANA',
    telemetry: 'TELEMETRÍA MULTIDRON · OSRF SHIELD',
    links: 'ENLACES DE CONTROL · ESTADO',
    corridor: 'CORREDORES DE VUELO · MONITOREO',
    optics: 'VISTA PERIMETRAL · CANAL ACTIVO',
  };
  ctx.fillText(titles[kind], 10, 16);

  const pulse = 0.55 + 0.45 * Math.sin(t * 4.2);
  ctx.fillStyle = `rgba(131, 184, 216, ${pulse.toFixed(2)})`;
  ctx.beginPath();
  ctx.arc(w - 14, 12, 4, 0, Math.PI * 2);
  ctx.fill();

  if (kind === 'radar') {
    const cx = w * 0.5;
    const cy = h * 0.56;
    const maxR = 66;
    for (let r = 18; r <= maxR; r += 16) {
      ctx.strokeStyle = 'rgba(131, 184, 216, 0.32)';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    const sweepAng = (t * 1.35) % (Math.PI * 2);
    ctx.fillStyle = 'rgba(131, 184, 216, 0.22)';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, maxR, sweepAng - 0.45, sweepAng);
    ctx.closePath();
    ctx.fill();

    for (let i = 0; i < 3; i++) {
      const a = t * (0.55 + i * 0.14) + i * 2.1;
      const rad = 24 + i * 16;
      const dx = cx + Math.cos(a) * rad;
      const dy = cy + Math.sin(a) * rad * 0.85;
      ctx.fillStyle = '#F4F6F8';
      ctx.beginPath();
      ctx.arc(dx, dy, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#83B8D8';
      ctx.beginPath();
      ctx.arc(dx, dy, 7.5, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (kind === 'telemetry') {
    const colors = ['#83B8D8', '#3185B9', '#F4F6F8'];
    for (let row = 0; row < 3; row++) {
      const baseY = 56 + row * 44;
      ctx.fillStyle = '#A6B4C3';
      ctx.font = '10px monospace';
      ctx.fillText(`UAV-0${row + 1}`, 12, baseY - 12);

      ctx.strokeStyle = colors[row];
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 66; x < w - 14; x += 4) {
        const u = (x - 66) / 240;
        const y =
          baseY +
          Math.sin(u * 11 - t * (2.6 + row * 0.4) + row) * 10 +
          Math.cos(u * 5 + t * 1.4) * 4;
        if (x === 66) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  } else if (kind === 'links') {
    const cols = 14;
    for (let i = 0; i < cols; i++) {
      const val = 0.28 + 0.62 * Math.abs(Math.sin(t * 2.1 + i * 0.65));
      const bh = val * 102;
      const bx = 22 + i * 20;
      ctx.fillStyle = i % 3 === 0 ? '#83B8D8' : '#3185B9';
      ctx.fillRect(bx, h - 26 - bh, 11, bh);
    }
  } else if (kind === 'corridor') {
    ctx.strokeStyle = 'rgba(49, 133, 185, 0.55)';
    ctx.lineWidth = 1.5;
    for (let k = 0; k < 4; k++) {
      ctx.beginPath();
      for (let x = 14; x < w - 14; x += 6) {
        const y = 78 + k * 24 + Math.sin(x * 0.03 + k + t * 0.6) * 12;
        if (x === 14) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    const px = 40 + ((t * 48) % (w - 80));
    const py = 92 + Math.sin(px * 0.03 + t * 0.6) * 14;
    ctx.fillStyle = '#F4F6F8';
    ctx.beginPath();
    ctx.arc(px, py, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const cx = w * 0.5;
    const cy = h * 0.56;
    ctx.strokeStyle = '#83B8D8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx - 56, cy - 38, 112, 76);
    const ox = Math.sin(t * 1.1) * 18;
    const oy = Math.cos(t * 0.9) * 10;
    ctx.strokeStyle = '#F4F6F8';
    ctx.beginPath();
    ctx.arc(cx + ox, cy + oy, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + ox - 24, cy + oy);
    ctx.lineTo(cx + ox + 24, cy + oy);
    ctx.moveTo(cx + ox, cy + oy - 24);
    ctx.lineTo(cx + ox, cy + oy + 24);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(131, 184, 216, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, w - 2, h - 2);
}

/**
 * Centro de mando tridimensional con operador humano supervisando múltiples pantallas
 * y aeronaves UAV en vuelo (Etapa 03 · Supervisión humana).
 */
function createCommandCenterStage(THREE_NS: typeof import('three')) {
  const root = new THREE_NS.Group();

  const floorMat = new THREE_NS.MeshStandardMaterial({
    color: 0x0B1728,
    roughness: 0.62,
    metalness: 0.35,
  });
  const deskMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x13263C,
    roughness: 0.3,
    metalness: 0.62,
    clearcoat: 0.5,
  });
  const frameMat = new THREE_NS.MeshStandardMaterial({
    color: 0x0A1422,
    roughness: 0.35,
    metalness: 0.75,
  });
  const operatorMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x1D354E,
    emissive: 0x0B1E33,
    emissiveIntensity: 0.45,
    roughness: 0.34,
    metalness: 0.45,
    clearcoat: 0.35,
  });
  const operatorAccentMat = new THREE_NS.MeshStandardMaterial({
    color: 0x83B8D8,
    emissive: 0x2A6E9E,
    emissiveIntensity: 0.65,
    roughness: 0.22,
    metalness: 0.6,
  });
  const glowMat = new THREE_NS.MeshBasicMaterial({
    color: 0x83B8D8,
    transparent: true,
    opacity: 0.85,
  });

  // 1. Plataforma circular del centro de mando
  const baseFloor = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(4.45, 4.7, 0.22, 64),
    floorMat,
  );
  baseFloor.position.y = -0.78;
  baseFloor.receiveShadow = true;
  root.add(baseFloor);

  const floorRingOuter = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(4.35, 0.022, 8, 96),
    new THREE_NS.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.65 }),
  );
  floorRingOuter.rotation.x = Math.PI / 2;
  floorRingOuter.position.y = -0.66;
  root.add(floorRingOuter);

  const floorRingInner = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(2.75, 0.014, 8, 72),
    new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.38 }),
  );
  floorRingInner.rotation.x = Math.PI / 2;
  floorRingInner.position.y = -0.66;
  root.add(floorRingInner);

  // 2. Consola ergonómica curva en herradura frente al operador
  const consoleGroup = new THREE_NS.Group();
  consoleGroup.position.set(0, -0.67, 0.15);

  const deskGeo = new THREE_NS.BoxGeometry(0.95, 0.1, 0.68);
  const touchGeo = new THREE_NS.BoxGeometry(0.76, 0.015, 0.36);
  const legGeo = new THREE_NS.BoxGeometry(0.14, 0.82, 0.44);
  const touchSideMat = new THREE_NS.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.34 });
  const touchCenterMat = new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.55 });

  const deskSegments = 5;
  const deskRadius = 1.62;
  for (let i = 0; i < deskSegments; i++) {
    const t = (i / (deskSegments - 1) - 0.5) * Math.PI * 0.72;
    const seg = new THREE_NS.Mesh(deskGeo, deskMat);
    seg.position.set(Math.sin(t) * deskRadius, 0.82, -Math.cos(t) * deskRadius + 0.55);
    seg.rotation.y = -t;
    seg.castShadow = true;
    seg.receiveShadow = true;
    consoleGroup.add(seg);

    const touchPad = new THREE_NS.Mesh(touchGeo, i === 2 ? touchCenterMat : touchSideMat);
    touchPad.position.set(0, 0.055, 0.05);
    seg.add(touchPad);

    if (i === 0 || i === 2 || i === 4) {
      const leg = new THREE_NS.Mesh(legGeo, frameMat);
      leg.position.set(0, -0.41, -0.06);
      seg.add(leg);
    }
  }
  root.add(consoleGroup);

  // 3. Muro curvo de 5 pantallas activas de monitoreo
  const screenConfigs: {
    angle: number;
    radius: number;
    y: number;
    w: number;
    h: number;
    kind: ScreenKind;
  }[] = [
    { angle: 0, radius: 2.38, y: 1.15, w: 1.85, h: 1.08, kind: 'radar' },
    { angle: -0.58, radius: 2.32, y: 1.08, w: 1.48, h: 0.88, kind: 'telemetry' },
    { angle: 0.58, radius: 2.32, y: 1.08, w: 1.48, h: 0.88, kind: 'links' },
    { angle: -1.08, radius: 2.18, y: 0.96, w: 1.24, h: 0.74, kind: 'corridor' },
    { angle: 1.08, radius: 2.18, y: 0.96, w: 1.24, h: 0.74, kind: 'optics' },
  ];

  const mountGeo = new THREE_NS.CylinderGeometry(0.03, 0.04, 0.78, 10);
  const screens: {
    ctx: CanvasRenderingContext2D | null;
    kind: ScreenKind;
    texture: THREE.CanvasTexture;
    mesh: THREE.Mesh;
  }[] = [];

  for (const cfg of screenConfigs) {
    const holder = new THREE_NS.Group();
    const sx = Math.sin(cfg.angle) * cfg.radius;
    const sz = -Math.cos(cfg.angle) * cfg.radius + 0.72;
    holder.position.set(sx, cfg.y, sz);
    holder.rotation.y = -cfg.angle;

    const bezel = new THREE_NS.Mesh(
      new THREE_NS.BoxGeometry(cfg.w + 0.08, cfg.h + 0.08, 0.06),
      frameMat,
    );
    bezel.position.z = -0.035;
    holder.add(bezel);

    const mount = new THREE_NS.Mesh(mountGeo, frameMat);
    mount.position.set(0, -cfg.h * 0.5 - 0.36, -0.05);
    holder.add(mount);

    const { canvas, ctx, kind } = createScreenCanvas(cfg.kind);
    drawScreenFrame(ctx, kind, 0.5);
    const texture = new THREE_NS.CanvasTexture(canvas);
    texture.needsUpdate = true;

    const screenMat = new THREE_NS.MeshBasicMaterial({ map: texture });
    const screenPlane = new THREE_NS.Mesh(new THREE_NS.PlaneGeometry(cfg.w, cfg.h), screenMat);
    holder.add(screenPlane);

    root.add(holder);
    screens.push({ ctx, kind, texture, mesh: screenPlane });
  }

  const consoleGlowLight = new THREE_NS.PointLight(0x83B8D8, 2.2, 6.5, 1.8);
  consoleGlowLight.position.set(0, 1.05, -0.95);
  root.add(consoleGlowLight);

  // 4. Operador humano estilizado y articulado en silla de mando
  const operatorStation = new THREE_NS.Group();
  operatorStation.position.set(0, -0.67, 0.62);

  const chairBase = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.36, 0.42, 0.08, 20), frameMat);
  chairBase.position.y = 0.04;
  operatorStation.add(chairBase);

  const chairPost = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.06, 0.075, 0.48, 12), frameMat);
  chairPost.position.y = 0.28;
  operatorStation.add(chairPost);

  const chairSeat = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.62, 0.09, 0.58), deskMat);
  chairSeat.position.set(0, 0.54, 0.02);
  operatorStation.add(chairSeat);

  const chairBack = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.56, 0.92, 0.1), deskMat);
  chairBack.position.set(0, 1.04, 0.3);
  chairBack.rotation.x = 0.12;
  operatorStation.add(chairBack);

  const chairSpine = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.06, 0.72, 0.04), glowMat);
  chairSpine.position.set(0, 1.04, 0.36);
  chairSpine.rotation.x = 0.12;
  operatorStation.add(chairSpine);

  const thighGeo = new THREE_NS.CapsuleGeometry(0.09, 0.34, 8, 12);
  const shinGeo = new THREE_NS.CapsuleGeometry(0.075, 0.38, 8, 12);
  for (const side of [-1, 1]) {
    const thigh = new THREE_NS.Mesh(thighGeo, operatorMat);
    thigh.rotation.x = Math.PI * 0.48;
    thigh.position.set(side * 0.15, 0.64, -0.2);
    operatorStation.add(thigh);

    const shin = new THREE_NS.Mesh(shinGeo, operatorMat);
    shin.position.set(side * 0.15, 0.34, -0.4);
    operatorStation.add(shin);
  }

  const torsoPivot = new THREE_NS.Group();
  torsoPivot.position.set(0, 0.64, 0.02);

  const torso = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.24, 0.19, 0.62, 16), operatorMat);
  torso.position.y = 0.34;
  torso.scale.set(1.15, 1, 0.76);
  torso.castShadow = true;
  torsoPivot.add(torso);

  const shoulders = new THREE_NS.Mesh(new THREE_NS.CapsuleGeometry(0.11, 0.38, 8, 14), operatorMat);
  shoulders.rotation.z = Math.PI / 2;
  shoulders.position.set(0, 0.61, 0);
  shoulders.castShadow = true;
  torsoPivot.add(shoulders);

  const headPivot = new THREE_NS.Group();
  headPivot.position.set(0, 0.72, -0.02);

  const neck = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.065, 0.08, 0.12, 12), operatorMat);
  neck.position.y = 0.04;
  headPivot.add(neck);

  const head = new THREE_NS.Mesh(new THREE_NS.SphereGeometry(0.165, 20, 18), operatorMat);
  head.scale.set(0.92, 1.08, 0.98);
  head.position.y = 0.21;
  head.castShadow = true;
  headPivot.add(head);

  const headsetBand = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.168, 0.015, 8, 28, Math.PI * 1.15),
    operatorAccentMat,
  );
  headsetBand.position.set(0, 0.22, 0);
  headsetBand.rotation.z = -Math.PI * 0.075;
  headPivot.add(headsetBand);

  const visorStrip = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.155, 0.014, 8, 24, Math.PI * 0.62),
    glowMat,
  );
  visorStrip.position.set(0, 0.22, -0.02);
  visorStrip.rotation.x = Math.PI / 2;
  visorStrip.rotation.z = -Math.PI * 0.81;
  headPivot.add(visorStrip);

  torsoPivot.add(headPivot);

  const armUpperGeo = new THREE_NS.CapsuleGeometry(0.065, 0.28, 6, 12);
  const armForeGeo = new THREE_NS.CapsuleGeometry(0.055, 0.28, 6, 12);

  const leftArmPivot = new THREE_NS.Group();
  leftArmPivot.position.set(-0.29, 0.58, 0);
  const leftUpper = new THREE_NS.Mesh(armUpperGeo, operatorMat);
  leftUpper.position.set(-0.04, -0.16, -0.12);
  leftUpper.rotation.x = 0.58;
  leftArmPivot.add(leftUpper);
  const leftFore = new THREE_NS.Mesh(armForeGeo, operatorMat);
  leftFore.position.set(-0.01, -0.27, -0.4);
  leftFore.rotation.x = 1.32;
  leftArmPivot.add(leftFore);
  torsoPivot.add(leftArmPivot);

  const rightArmPivot = new THREE_NS.Group();
  rightArmPivot.position.set(0.29, 0.58, 0);
  const rightUpper = new THREE_NS.Mesh(armUpperGeo, operatorMat);
  rightUpper.position.set(0.04, -0.15, -0.15);
  rightUpper.rotation.x = 0.68;
  rightArmPivot.add(rightUpper);

  const rightForePivot = new THREE_NS.Group();
  rightForePivot.position.set(0.05, -0.26, -0.28);
  const rightFore = new THREE_NS.Mesh(armForeGeo, operatorMat);
  rightFore.position.set(-0.02, 0.02, -0.18);
  rightFore.rotation.x = 1.38;
  rightForePivot.add(rightFore);

  const handPulse = new THREE_NS.Mesh(new THREE_NS.SphereGeometry(0.048, 12, 12), operatorAccentMat);
  handPulse.position.set(-0.03, 0.05, -0.36);
  rightForePivot.add(handPulse);

  rightArmPivot.add(rightForePivot);
  torsoPivot.add(rightArmPivot);

  operatorStation.add(torsoPivot);
  root.add(operatorStation);

  // 5. Tres drones supervisados en vuelo sobre las pantallas + enlaces de telemetría
  const droneBodyGeo = new THREE_NS.BoxGeometry(0.32, 0.085, 0.4);
  const droneCanopyGeo = new THREE_NS.SphereGeometry(0.11, 14, 10);
  const droneArmGeo = new THREE_NS.BoxGeometry(0.76, 0.028, 0.04);
  const rotorDiscGeo = new THREE_NS.CylinderGeometry(0.15, 0.15, 0.01, 16);
  const rotorBladeGeo = new THREE_NS.BoxGeometry(0.27, 0.01, 0.03);
  const rotorDiscMat = new THREE_NS.MeshBasicMaterial({
    color: 0x83B8D8,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
  });
  const rotorBladeMat = new THREE_NS.MeshBasicMaterial({ color: 0xF4F6F8, transparent: true, opacity: 0.8 });
  const linkLineMat = new THREE_NS.LineBasicMaterial({
    color: 0x83B8D8,
    transparent: true,
    opacity: 0.42,
    blending: THREE_NS.AdditiveBlending,
    depthWrite: false,
  });

  const supervisedDrones: {
    group: THREE.Group;
    rotors: THREE.Group[];
    linkLine: THREE.Line;
    linkPositions: Float32Array;
    baseAngle: number;
    radius: number;
    alt: number;
    speed: number;
  }[] = [];

  const linkOrigin = new THREE_NS.Vector3(0, 1.25, -1.65);

  for (let i = 0; i < 3; i++) {
    const dGroup = new THREE_NS.Group();
    dGroup.add(new THREE_NS.Mesh(droneBodyGeo, deskMat));
    const canopy = new THREE_NS.Mesh(droneCanopyGeo, glowMat);
    canopy.scale.set(0.85, 0.48, 1.15);
    canopy.position.y = 0.055;
    dGroup.add(canopy);

    const a1 = new THREE_NS.Mesh(droneArmGeo, frameMat);
    a1.rotation.y = Math.PI * 0.25;
    const a2 = new THREE_NS.Mesh(droneArmGeo, frameMat);
    a2.rotation.y = -Math.PI * 0.25;
    dGroup.add(a1, a2);

    const rotors: THREE.Group[] = [];
    for (const [rx, rz] of [[0.26, 0.26], [-0.26, 0.26], [0.26, -0.26], [-0.26, -0.26]] as [number, number][]) {
      const rh = new THREE_NS.Group();
      rh.position.set(rx, 0.045, rz);
      rh.add(new THREE_NS.Mesh(rotorDiscGeo, rotorDiscMat));
      rh.add(new THREE_NS.Mesh(rotorBladeGeo, rotorBladeMat));
      dGroup.add(rh);
      rotors.push(rh);
    }

    root.add(dGroup);

    const linkPositions = new Float32Array([linkOrigin.x, linkOrigin.y, linkOrigin.z, 0, 2.4, -1.6]);
    const linkGeo = new THREE_NS.BufferGeometry();
    linkGeo.setAttribute('position', new THREE_NS.BufferAttribute(linkPositions, 3));
    const linkLine = new THREE_NS.Line(linkGeo, linkLineMat);
    root.add(linkLine);

    supervisedDrones.push({
      group: dGroup,
      rotors,
      linkLine,
      linkPositions,
      baseAngle: (i - 1) * 0.95,
      radius: 1.9 + i * 0.42,
      alt: 2.38 + (i % 2) * 0.34,
      speed: 0.44 + i * 0.11,
    });
  }

  let lastScreenDraw = -1;

  const animate = (elapsed: number, reduced = false) => {
    const t = reduced ? 1.4 : elapsed;

    torsoPivot.position.y = 0.64 + Math.sin(t * 1.9) * 0.014;
    torsoPivot.rotation.x = 0.06 + Math.sin(t * 0.75) * 0.025;

    headPivot.rotation.y = Math.sin(t * 0.62) * 0.56;
    headPivot.rotation.x = -0.06 + Math.sin(t * 1.15) * 0.11;

    rightArmPivot.rotation.y = -0.08 + Math.sin(t * 0.95) * 0.14;
    rightForePivot.rotation.x = Math.sin(t * 2.1) * 0.16;
    rightForePivot.rotation.y = Math.cos(t * 0.95) * 0.18;
    leftArmPivot.rotation.x = Math.sin(t * 1.2 + 0.8) * 0.04;

    for (let i = 0; i < supervisedDrones.length; i++) {
      const sd = supervisedDrones[i];
      const ang = sd.baseAngle + Math.sin(t * sd.speed + i) * 0.65;
      const dx = Math.sin(ang) * sd.radius;
      const dz = -Math.cos(ang) * sd.radius * 0.72 - 0.65;
      const dy = sd.alt + Math.sin(t * 1.7 + i * 1.6) * 0.14;

      sd.group.position.set(dx, dy, dz);
      sd.group.rotation.y = -ang + Math.sin(t * 0.5 + i) * 0.25;
      sd.group.rotation.z = Math.cos(t * sd.speed + i) * 0.1;

      const spin = reduced ? 0.5 : elapsed * 24 + i;
      for (let r = 0; r < sd.rotors.length; r++) {
        sd.rotors[r].rotation.y = r % 2 === 0 ? spin : -spin;
      }

      sd.linkPositions[3] = dx;
      sd.linkPositions[4] = dy - 0.06;
      sd.linkPositions[5] = dz;
      (sd.linkLine.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    if (!reduced && (lastScreenDraw < 0 || elapsed - lastScreenDraw >= 0.085)) {
      lastScreenDraw = elapsed;
      for (const sc of screens) {
        drawScreenFrame(sc.ctx, sc.kind, elapsed);
        sc.texture.needsUpdate = true;
      }
    }
  };

  animate(1.4, true);

  return { group: root, animate };
}

/**
 * Escena conceptual de tecnología de radiofrecuencia: operador de pie a la derecha
 * manipulando un inhibidor portátil direccional RF que emite señales hacia los drones
 * a la izquierda hasta reducirlos e inhabilitarlos de forma controlada.
 *
 * ponytail: geometrías y materiales compartidos procedurales aislados en rfAndUavWorld.ts
 * para no alterar createRfWaveField usado en la lámina 04.
 */
function createRfInhibitorStage(THREE_NS: typeof import('three')) {
  const root = new THREE_NS.Group();

  // Materiales oficiales JICHOC V3
  const floorMat = new THREE_NS.MeshStandardMaterial({
    color: 0x0B1728,
    roughness: 0.64,
    metalness: 0.34,
  });
  const darkMetalMat = new THREE_NS.MeshStandardMaterial({
    color: 0x0D1A2B,
    roughness: 0.36,
    metalness: 0.78,
  });
  const chassisMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x142638,
    roughness: 0.28,
    metalness: 0.68,
    clearcoat: 0.45,
  });
  const brushedMetalMat = new THREE_NS.MeshStandardMaterial({
    color: 0xA6B4C3,
    roughness: 0.32,
    metalness: 0.82,
  });
  const operatorMat = new THREE_NS.MeshPhysicalMaterial({
    color: 0x1D354E,
    emissive: 0x0B1E33,
    emissiveIntensity: 0.48,
    roughness: 0.34,
    metalness: 0.42,
    clearcoat: 0.35,
  });
  const operatorAccentMat = new THREE_NS.MeshStandardMaterial({
    color: 0x83B8D8,
    emissive: 0x2A6E9E,
    emissiveIntensity: 0.68,
    roughness: 0.22,
    metalness: 0.6,
  });
  const emitterCoreMat = new THREE_NS.MeshStandardMaterial({
    color: 0xB3D9EE,
    emissive: 0x3185B9,
    emissiveIntensity: 0.4,
    roughness: 0.2,
    metalness: 0.35,
  });
  const chargeBarMat = new THREE_NS.MeshStandardMaterial({
    color: 0x83B8D8,
    emissive: 0x3185B9,
    emissiveIntensity: 0.35,
    roughness: 0.25,
    metalness: 0.4,
  });
  const visorMat = new THREE_NS.MeshBasicMaterial({
    color: 0xB3D9EE,
    transparent: true,
    opacity: 0.9,
  });

  // =========================================================================
  // 1. Plataforma arquitectónica base (y = -1.25)
  // =========================================================================
  const DECK_Y = -1.25;

  const baseDeck = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(5.6, 5.95, 0.16, 64),
    floorMat,
  );
  baseDeck.scale.set(1.18, 1, 0.52);
  baseDeck.position.set(0, DECK_Y - 0.08, 0);
  baseDeck.receiveShadow = true;
  root.add(baseDeck);

  const deckRingOuter = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(5.48, 0.02, 8, 96),
    new THREE_NS.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.44 }),
  );
  deckRingOuter.rotation.x = Math.PI / 2;
  deckRingOuter.scale.set(1.18, 0.52, 1);
  deckRingOuter.position.set(0, DECK_Y + 0.005, 0);
  root.add(deckRingOuter);

  const deckRingInner = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(4.35, 0.014, 8, 84),
    new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.22 }),
  );
  deckRingInner.rotation.x = Math.PI / 2;
  deckRingInner.scale.set(1.18, 0.52, 1);
  deckRingInner.position.set(0, DECK_Y + 0.005, 0);
  root.add(deckRingInner);

  // Eje direccional sutil en plataforma (operador -> zona de inhibición izquierda)
  const axisGeo = new THREE_NS.BufferGeometry().setFromPoints([
    new THREE_NS.Vector3(3.35, DECK_Y + 0.01, 0.24),
    new THREE_NS.Vector3(-4.1, DECK_Y + 0.01, 0.24),
  ]);
  root.add(
    new THREE_NS.Line(
      axisGeo,
      new THREE_NS.LineBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.32 }),
    ),
  );

  const operatorStanceRing = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.68, 0.016, 8, 48),
    new THREE_NS.MeshBasicMaterial({ color: 0x83B8D8, transparent: true, opacity: 0.48 }),
  );
  operatorStanceRing.rotation.x = Math.PI / 2;
  operatorStanceRing.position.set(3.4, DECK_Y + 0.01, 0.24);
  root.add(operatorStanceRing);

  const suppressionZoneRing = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(1.88, 0.016, 8, 64),
    new THREE_NS.MeshBasicMaterial({ color: 0x3185B9, transparent: true, opacity: 0.34 }),
  );
  suppressionZoneRing.rotation.x = Math.PI / 2;
  suppressionZoneRing.position.set(-2.88, DECK_Y + 0.01, 0.24);
  root.add(suppressionZoneRing);

  // =========================================================================
  // 2. Operador de pie a la DERECHA (x = +3.40) apuntando a la IZQUIERDA (-X)
  // =========================================================================
  const operatorGroup = new THREE_NS.Group();
  operatorGroup.position.set(3.4, DECK_Y, 0.24);
  root.add(operatorGroup);

  // Piernas plantadas en postura firme de disparo (local y=0 en el suelo)
  const bootGeo = new THREE_NS.BoxGeometry(0.24, 0.1, 0.12);
  const shinGeo = new THREE_NS.CapsuleGeometry(0.068, 0.34, 6, 12);
  const kneeGeo = new THREE_NS.SphereGeometry(0.075, 12, 10);
  const thighGeo = new THREE_NS.CapsuleGeometry(0.084, 0.34, 6, 12);

  // Pierna delantera (+Z hacia cámara, adelantada hacia -X)
  const frontBoot = new THREE_NS.Mesh(bootGeo, darkMetalMat);
  frontBoot.position.set(-0.26, 0.05, 0.16);
  frontBoot.castShadow = true;
  operatorGroup.add(frontBoot);

  const frontShin = new THREE_NS.Mesh(shinGeo, operatorMat);
  frontShin.position.set(-0.19, 0.28, 0.15);
  frontShin.rotation.z = -0.14;
  frontShin.castShadow = true;
  operatorGroup.add(frontShin);

  const frontKnee = new THREE_NS.Mesh(kneeGeo, darkMetalMat);
  frontKnee.position.set(-0.13, 0.49, 0.145);
  operatorGroup.add(frontKnee);

  const frontThigh = new THREE_NS.Mesh(thighGeo, operatorMat);
  frontThigh.position.set(-0.07, 0.69, 0.13);
  frontThigh.rotation.z = -0.22;
  frontThigh.castShadow = true;
  operatorGroup.add(frontThigh);

  // Pierna trasera (-Z, afirmada atrás hacia +X)
  const rearBoot = new THREE_NS.Mesh(bootGeo, darkMetalMat);
  rearBoot.position.set(0.24, 0.05, -0.15);
  rearBoot.rotation.y = -0.22;
  rearBoot.castShadow = true;
  operatorGroup.add(rearBoot);

  const rearShin = new THREE_NS.Mesh(shinGeo, operatorMat);
  rearShin.position.set(0.18, 0.28, -0.14);
  rearShin.rotation.z = 0.16;
  rearShin.castShadow = true;
  operatorGroup.add(rearShin);

  const rearKnee = new THREE_NS.Mesh(kneeGeo, darkMetalMat);
  rearKnee.position.set(0.13, 0.49, -0.135);
  operatorGroup.add(rearKnee);

  const rearThigh = new THREE_NS.Mesh(thighGeo, operatorMat);
  rearThigh.position.set(0.07, 0.69, -0.12);
  rearThigh.rotation.z = 0.22;
  rearThigh.castShadow = true;
  operatorGroup.add(rearThigh);

  const pelvis = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(0.17, 0.15, 0.16, 16),
    darkMetalMat,
  );
  pelvis.scale.set(0.86, 1, 1.18);
  pelvis.position.set(0, 0.88, 0);
  operatorGroup.add(pelvis);

  const beltRing = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.162, 0.009, 8, 28),
    chassisMat,
  );
  beltRing.rotation.x = Math.PI / 2;
  beltRing.scale.set(0.86, 1.15, 1);
  beltRing.position.set(0, 0.91, 0);
  operatorGroup.add(beltRing);

  // Torso ligeramente abierto hacia cámara (-0.16 rad) para silueta clara
  const BASE_TORSO_YAW = -0.16;
  const torsoPivot = new THREE_NS.Group();
  torsoPivot.position.set(0, 0.92, 0);
  torsoPivot.rotation.y = BASE_TORSO_YAW;
  operatorGroup.add(torsoPivot);

  const torso = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(0.21, 0.16, 0.56, 16),
    operatorMat,
  );
  torso.scale.set(0.84, 1, 1.18);
  torso.position.set(0, 0.29, 0);
  torso.castShadow = true;
  torsoPivot.add(torso);

  const chestRig = new THREE_NS.Mesh(
    new THREE_NS.BoxGeometry(0.28, 0.32, 0.34),
    chassisMat,
  );
  chestRig.position.set(-0.02, 0.34, 0);
  torsoPivot.add(chestRig);

  const shoulders = new THREE_NS.Mesh(
    new THREE_NS.CapsuleGeometry(0.095, 0.36, 8, 14),
    operatorMat,
  );
  shoulders.rotation.x = Math.PI / 2; // Eje de hombros a lo largo de Z
  shoulders.position.set(0, 0.52, 0);
  shoulders.castShadow = true;
  torsoPivot.add(shoulders);

  // Mochila dorsal de alimentación RF con 3 barras de estado
  const powerPack = new THREE_NS.Mesh(
    new THREE_NS.BoxGeometry(0.17, 0.36, 0.26),
    darkMetalMat,
  );
  powerPack.position.set(0.2, 0.33, 0);
  powerPack.castShadow = true;
  torsoPivot.add(powerPack);

  const chargeBarGeo = new THREE_NS.BoxGeometry(0.036, 0.038, 0.275);
  for (let b = 0; b < 3; b++) {
    const bar = new THREE_NS.Mesh(chargeBarGeo, chargeBarMat);
    bar.position.set(0.275, 0.24 + b * 0.085, 0);
    torsoPivot.add(bar);
  }

  // Cabeza y visor óptico apuntando hacia la izquierda (-X)
  const headPivot = new THREE_NS.Group();
  headPivot.position.set(-0.02, 0.62, 0);
  torsoPivot.add(headPivot);

  const neck = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(0.06, 0.072, 0.11, 12),
    operatorMat,
  );
  neck.position.y = 0.04;
  headPivot.add(neck);

  const head = new THREE_NS.Mesh(new THREE_NS.SphereGeometry(0.155, 20, 16), operatorMat);
  head.scale.set(1.04, 1.08, 0.92);
  head.position.set(-0.01, 0.2, 0);
  head.castShadow = true;
  headPivot.add(head);

  const helmetBand = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.158, 0.015, 8, 28, Math.PI * 1.15),
    operatorAccentMat,
  );
  helmetBand.position.set(-0.01, 0.21, 0);
  helmetBand.rotation.y = Math.PI / 2;
  helmetBand.rotation.z = -Math.PI * 0.075;
  headPivot.add(helmetBand);

  const visorStrip = new THREE_NS.Mesh(
    new THREE_NS.TorusGeometry(0.146, 0.016, 8, 24, Math.PI * 0.64),
    visorMat,
  );
  visorStrip.position.set(-0.03, 0.21, 0);
  visorStrip.rotation.x = Math.PI / 2;
  visorStrip.rotation.z = Math.PI * 0.68;
  headPivot.add(visorStrip);

  // Conjunto de puntería (brazos + inhibidor portátil direccional RF)
  // Eje local de disparo: -X
  const aimPivot = new THREE_NS.Group();
  aimPivot.position.set(-0.05, 0.45, 0);
  torsoPivot.add(aimPivot);

  const upperArmGeo = new THREE_NS.CapsuleGeometry(0.056, 0.25, 6, 12);
  const foreArmGeo = new THREE_NS.CapsuleGeometry(0.048, 0.24, 6, 12);
  const handGeo = new THREE_NS.SphereGeometry(0.052, 10, 10);

  // Brazo derecho trasero (-Z): empuña gatillo trasero
  const rearUpperArm = new THREE_NS.Mesh(upperArmGeo, operatorMat);
  rearUpperArm.position.set(-0.06, -0.05, -0.2);
  rearUpperArm.rotation.z = Math.PI * 0.34;
  rearUpperArm.rotation.y = -0.35;
  aimPivot.add(rearUpperArm);

  const rearForeArm = new THREE_NS.Mesh(foreArmGeo, operatorMat);
  rearForeArm.position.set(-0.19, -0.1, -0.11);
  rearForeArm.rotation.z = Math.PI * 0.48;
  rearForeArm.rotation.y = 0.52;
  aimPivot.add(rearForeArm);

  const rearHand = new THREE_NS.Mesh(handGeo, darkMetalMat);
  rearHand.position.set(-0.24, -0.09, -0.01);
  aimPivot.add(rearHand);

  // Brazo izquierdo delantero (+Z): sostiene empuñadura frontal
  const frontUpperArm = new THREE_NS.Mesh(upperArmGeo, operatorMat);
  frontUpperArm.position.set(-0.19, -0.05, 0.19);
  frontUpperArm.rotation.z = Math.PI * 0.42;
  frontUpperArm.rotation.y = 0.36;
  aimPivot.add(frontUpperArm);

  const frontForeArm = new THREE_NS.Mesh(foreArmGeo, operatorMat);
  frontForeArm.position.set(-0.44, -0.08, 0.09);
  frontForeArm.rotation.z = Math.PI * 0.5;
  frontForeArm.rotation.y = -0.44;
  aimPivot.add(frontForeArm);

  const frontHand = new THREE_NS.Mesh(handGeo, darkMetalMat);
  frontHand.position.set(-0.58, -0.09, 0.01);
  aimPivot.add(frontHand);

  // Dispositivo inhibidor portátil direccional RF (de x=+0.15 culata hasta x=-1.20 emisor)
  const inhibitorGroup = new THREE_NS.Group();
  aimPivot.add(inhibitorGroup);

  const stock = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.28, 0.11, 0.085), darkMetalMat);
  stock.position.set(0.02, -0.01, 0);
  inhibitorGroup.add(stock);

  const receiverBody = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.58, 0.145, 0.105), chassisMat);
  receiverBody.position.set(-0.39, 0.01, 0);
  receiverBody.castShadow = true;
  inhibitorGroup.add(receiverBody);

  const topRail = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.52, 0.028, 0.06), brushedMetalMat);
  topRail.position.set(-0.4, 0.095, 0);
  inhibitorGroup.add(topRail);

  const opticBody = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.036, 0.036, 0.17, 14), darkMetalMat);
  opticBody.rotation.z = Math.PI / 2;
  opticBody.position.set(-0.34, 0.135, 0);
  inhibitorGroup.add(opticBody);

  const opticLens = new THREE_NS.Mesh(new THREE_NS.CylinderGeometry(0.026, 0.026, 0.016, 12), visorMat);
  opticLens.rotation.z = Math.PI / 2;
  opticLens.position.set(-0.425, 0.135, 0);
  inhibitorGroup.add(opticLens);

  const triggerGrip = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.068, 0.15, 0.065), darkMetalMat);
  triggerGrip.position.set(-0.24, -0.1, 0);
  triggerGrip.rotation.z = 0.24;
  inhibitorGroup.add(triggerGrip);

  const foreGrip = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.064, 0.14, 0.062), darkMetalMat);
  foreGrip.position.set(-0.58, -0.1, 0);
  foreGrip.rotation.z = -0.08;
  inhibitorGroup.add(foreGrip);

  const sideLedGeo = new THREE_NS.BoxGeometry(0.24, 0.018, 0.114);
  const sideLeds = new THREE_NS.Mesh(sideLedGeo, emitterCoreMat);
  sideLeds.position.set(-0.42, 0.025, 0);
  inhibitorGroup.add(sideLeds);

  // Conjunto de antena direccional RF frontal (x = -0.68 a -1.20)
  const barrelCore = new THREE_NS.Mesh(
    new THREE_NS.CylinderGeometry(0.034, 0.056, 0.54, 16),
    darkMetalMat,
  );
  barrelCore.rotation.z = Math.PI / 2;
  barrelCore.position.set(-0.93, 0.012, 0);
  barrelCore.castShadow = true;
  inhibitorGroup.add(barrelCore);

  const shroudFinTop = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.46, 0.018, 0.044), brushedMetalMat);
  shroudFinTop.position.set(-0.92, 0.075, 0);
  inhibitorGroup.add(shroudFinTop);

  const shroudFinBottom = new THREE_NS.Mesh(new THREE_NS.BoxGeometry(0.46, 0.018, 0.044), brushedMetalMat);
  shroudFinBottom.position.set(-0.92, -0.05, 0);
  inhibitorGroup.add(shroudFinBottom);

  const antennaRingSpecs = [
    { x: -0.75, r: 0.095 },
    { x: -0.87, r: 0.083 },
    { x: -0.99, r: 0.071 },
    { x: -1.11, r: 0.058 },
  ];
  for (let i = 0; i < antennaRingSpecs.length; i++) {
    const spec = antennaRingSpecs[i];
    const ring = new THREE_NS.Mesh(
      new THREE_NS.TorusGeometry(spec.r, 0.011, 8, 24),
      i === antennaRingSpecs.length - 1 ? operatorAccentMat : brushedMetalMat,
    );
    ring.rotation.y = Math.PI / 2;
    ring.position.set(spec.x, 0.012, 0);
    inhibitorGroup.add(ring);
  }

  const emitterTipMesh = new THREE_NS.Mesh(
    new THREE_NS.SphereGeometry(0.042, 14, 14),
    emitterCoreMat,
  );
  emitterTipMesh.position.set(-1.19, 0.012, 0);
  inhibitorGroup.add(emitterTipMesh);

  const emitterTip = new THREE_NS.Object3D();
  emitterTip.position.set(-1.21, 0.012, 0);
  inhibitorGroup.add(emitterTip);

  const emitterLight = new THREE_NS.PointLight(0x83B8D8, 0.25, 6.2, 1.6);
  emitterLight.position.set(-1.26, 0.012, 0);
  inhibitorGroup.add(emitterLight);

  // =========================================================================
  // 3. Sistema de señal direccional RF (haz cónico suave + frentes de onda + portadoras)
  // =========================================================================
  const beamGroup = new THREE_NS.Group();
  root.add(beamGroup);

  const beamGradientTex = createRfBeamGradientTexture(THREE_NS);

  const outerConeGeo = new THREE_NS.CylinderGeometry(1.16, 0.06, 1, 32, 1, true);
  outerConeGeo.rotateX(Math.PI / 2);
  outerConeGeo.translate(0, 0, 0.5);
  const outerConeMat = new THREE_NS.MeshBasicMaterial({
    color: 0x3185B9,
    map: beamGradientTex,
    transparent: true,
    opacity: 0,
    blending: THREE_NS.AdditiveBlending,
    depthWrite: false,
    side: THREE_NS.DoubleSide,
  });
  const outerCone = new THREE_NS.Mesh(outerConeGeo, outerConeMat);
  beamGroup.add(outerCone);

  const innerConeGeo = new THREE_NS.CylinderGeometry(0.56, 0.04, 1, 28, 1, true);
  innerConeGeo.rotateX(Math.PI / 2);
  innerConeGeo.translate(0, 0, 0.5);
  const innerConeMat = new THREE_NS.MeshBasicMaterial({
    color: 0xB3D9EE,
    map: beamGradientTex,
    transparent: true,
    opacity: 0,
    blending: THREE_NS.AdditiveBlending,
    depthWrite: false,
    side: THREE_NS.DoubleSide,
  });
  const innerCone = new THREE_NS.Mesh(innerConeGeo, innerConeMat);
  beamGroup.add(innerCone);

  // 11 anillos de frente de onda electromagnética propagándose hacia los drones
  const WAVE_RING_COUNT = 11;
  const waveRingGeo = new THREE_NS.TorusGeometry(1, 0.017, 10, 48);
  const wavePalette = [0xF4F6F8, 0xB3D9EE, 0x83B8D8, 0x3185B9];
  const waveRings: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = [];

  for (let i = 0; i < WAVE_RING_COUNT; i++) {
    const mat = new THREE_NS.MeshBasicMaterial({
      color: wavePalette[i % wavePalette.length],
      transparent: true,
      opacity: 0,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE_NS.Mesh(waveRingGeo, mat);
    beamGroup.add(mesh);
    waveRings.push({ mesh, mat });
  }

  // 3 ondas portadoras sinusoidales moduladas viajando por el eje del haz
  const CARRIER_SEGMENTS = 48;
  const carrierLines: {
    line: THREE.Line;
    mat: THREE.LineBasicMaterial;
    positions: Float32Array;
    angleOffset: number;
  }[] = [];

  for (let c = 0; c < 3; c++) {
    const positions = new Float32Array(CARRIER_SEGMENTS * 3);
    const geo = new THREE_NS.BufferGeometry();
    geo.setAttribute('position', new THREE_NS.BufferAttribute(positions, 3));
    const mat = new THREE_NS.LineBasicMaterial({
      color: c === 0 ? 0xF4F6F8 : 0x83B8D8,
      transparent: true,
      opacity: 0,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    });
    const line = new THREE_NS.Line(geo, mat);
    line.rotation.z = (c * Math.PI) / 3;
    beamGroup.add(line);
    carrierLines.push({ line, mat, positions, angleOffset: c * 2.1 });
  }

  // =========================================================================
  // 4. Tres drones a la IZQUIERDA que reciben la señal RF y son inhabilitados
  // =========================================================================
  const droneBodyGeo = new THREE_NS.BoxGeometry(0.42, 0.11, 0.52);
  const dronePodGeo = new THREE_NS.SphereGeometry(0.085, 12, 10);
  const droneCanopyGeo = new THREE_NS.SphereGeometry(0.145, 16, 12);
  const droneArmGeo = new THREE_NS.BoxGeometry(0.98, 0.034, 0.052);
  const motorHubGeo = new THREE_NS.CylinderGeometry(0.048, 0.052, 0.055, 12);
  const rotorDiscGeo = new THREE_NS.CylinderGeometry(0.2, 0.2, 0.012, 18);
  const rotorBladeGeo = new THREE_NS.BoxGeometry(0.36, 0.012, 0.038);
  const interferenceOuterGeo = new THREE_NS.TorusGeometry(0.56, 0.016, 8, 40);
  const interferenceInnerGeo = new THREE_NS.TorusGeometry(0.41, 0.013, 8, 36);
  const groundRingGeo = new THREE_NS.TorusGeometry(0.48, 0.016, 8, 36);

  const rotorBladeMat = new THREE_NS.MeshBasicMaterial({
    color: 0xF4F6F8,
    transparent: true,
    opacity: 0.86,
  });

  interface DroneTargetSpec {
    hoverPos: [number, number, number];
    landPos: [number, number, number];
    hitTime: number;
    cantRoll: number;
    phase: number;
  }

  const DRONE_TARGETS: DroneTargetSpec[] = [
    { hoverPos: [-1.95, 1.18, 0.36], landPos: [-2.08, DECK_Y + 0.12, 0.36], hitTime: 2.05, cantRoll: 0.14, phase: 0.2 },
    { hoverPos: [-3.78, 1.66, -0.45], landPos: [-3.82, DECK_Y + 0.12, -0.45], hitTime: 3.15, cantRoll: -0.15, phase: 1.7 },
    { hoverPos: [-2.72, 0.72, 0.78], landPos: [-2.88, DECK_Y + 0.12, 0.78], hitTime: 4.15, cantRoll: 0.12, phase: 3.1 },
  ];

  interface InhibitorDrone {
    group: THREE.Group;
    rotors: THREE.Group[];
    rotorDiscMat: THREE.MeshBasicMaterial;
    canopyMat: THREE.MeshStandardMaterial;
    interferenceGroup: THREE.Group;
    interferenceOuter: THREE.Mesh;
    interferenceInner: THREE.Mesh;
    interferenceOuterMat: THREE.MeshBasicMaterial;
    interferenceInnerMat: THREE.MeshBasicMaterial;
    groundRingMat: THREE.MeshBasicMaterial;
    spec: DroneTargetSpec;
    rotorAngle: number;
  }

  const drones: InhibitorDrone[] = [];
  const rotorOffsets: [number, number][] = [
    [0.34, 0.34],
    [-0.34, 0.34],
    [0.34, -0.34],
    [-0.34, -0.34],
  ];

  for (let i = 0; i < DRONE_TARGETS.length; i++) {
    const spec = DRONE_TARGETS[i];
    const dGroup = new THREE_NS.Group();
    dGroup.position.set(spec.hoverPos[0], spec.hoverPos[1], spec.hoverPos[2]);

    const body = new THREE_NS.Mesh(droneBodyGeo, chassisMat);
    body.castShadow = true;
    dGroup.add(body);

    const pod = new THREE_NS.Mesh(dronePodGeo, darkMetalMat);
    pod.position.set(0.06, -0.075, 0);
    dGroup.add(pod);

    const canopyMat = new THREE_NS.MeshStandardMaterial({
      color: 0xB3D9EE,
      emissive: 0x83B8D8,
      emissiveIntensity: 1.05,
      roughness: 0.22,
      metalness: 0.35,
    });
    const canopy = new THREE_NS.Mesh(droneCanopyGeo, canopyMat);
    canopy.scale.set(1.12, 0.48, 0.86);
    canopy.position.set(0, 0.068, 0);
    dGroup.add(canopy);

    const a1 = new THREE_NS.Mesh(droneArmGeo, darkMetalMat);
    a1.rotation.y = Math.PI * 0.25;
    const a2 = new THREE_NS.Mesh(droneArmGeo, darkMetalMat);
    a2.rotation.y = -Math.PI * 0.25;
    dGroup.add(a1, a2);

    const rotorDiscMat = new THREE_NS.MeshBasicMaterial({
      color: 0x83B8D8,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });

    const rotors: THREE.Group[] = [];
    for (const [rx, rz] of rotorOffsets) {
      const hub = new THREE_NS.Mesh(motorHubGeo, brushedMetalMat);
      hub.position.set(rx, 0.025, rz);
      dGroup.add(hub);

      const rh = new THREE_NS.Group();
      rh.position.set(rx, 0.058, rz);
      rh.add(new THREE_NS.Mesh(rotorDiscGeo, rotorDiscMat));
      rh.add(new THREE_NS.Mesh(rotorBladeGeo, rotorBladeMat));
      dGroup.add(rh);
      rotors.push(rh);
    }

    // Halo de interferencia RF alrededor del dron al recibir el haz
    const interferenceGroup = new THREE_NS.Group();
    const interferenceOuterMat = new THREE_NS.MeshBasicMaterial({
      color: 0x83B8D8,
      transparent: true,
      opacity: 0,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    });
    const interferenceInnerMat = new THREE_NS.MeshBasicMaterial({
      color: 0xF4F6F8,
      transparent: true,
      opacity: 0,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    });
    const interferenceOuter = new THREE_NS.Mesh(interferenceOuterGeo, interferenceOuterMat);
    const interferenceInner = new THREE_NS.Mesh(interferenceInnerGeo, interferenceInnerMat);
    interferenceInner.rotation.x = Math.PI / 2;
    interferenceGroup.add(interferenceOuter, interferenceInner);
    dGroup.add(interferenceGroup);

    root.add(dGroup);

    // Anillo marcador en la plataforma cuando el dron queda inhabilitado
    const groundRingMat = new THREE_NS.MeshBasicMaterial({
      color: 0x3185B9,
      transparent: true,
      opacity: 0.06,
      blending: THREE_NS.AdditiveBlending,
      depthWrite: false,
    });
    const groundRing = new THREE_NS.Mesh(groundRingGeo, groundRingMat);
    groundRing.rotation.x = Math.PI / 2;
    groundRing.position.set(spec.landPos[0], DECK_Y + 0.015, spec.landPos[2]);
    root.add(groundRing);

    drones.push({
      group: dGroup,
      rotors,
      rotorDiscMat,
      canopyMat,
      interferenceGroup,
      interferenceOuter,
      interferenceInner,
      interferenceOuterMat,
      interferenceInnerMat,
      groundRingMat,
      spec,
      rotorAngle: i * 1.1,
    });
  }

  // Vectores temporales reutilizables (sin asignaciones por frame)
  const aimWorldPos = new THREE_NS.Vector3();
  const emitterWorldPos = new THREE_NS.Vector3();
  const beamTargetPos = new THREE_NS.Vector3();
  const activeColor = new THREE_NS.Color(0xB3D9EE);
  const offlineColor = new THREE_NS.Color(0x162A3E);

  const CYCLE_DURATION = 11.2;
  const HERO_OFFSET = 1.45;
  const REDUCED_FREEZE_TIME = 4.65;
  let lastElapsed = 0;

  const animate = (elapsed: number, reduced = false) => {
    const dtFrame = reduced ? 0 : Math.max(0, Math.min(0.05, elapsed - lastElapsed));
    lastElapsed = elapsed;

    const ct = reduced ? REDUCED_FREEZE_TIME : (elapsed + HERO_OFFSET) % CYCLE_DURATION;

    // Envolvente de emisión RF: arranque 1.4-1.85s, barrido 1.85-6.65s, apagado 6.65-7.25s
    const launchEnv = smoothstep(1.4, 1.85, ct);
    const stopEnv = 1 - smoothstep(6.65, 7.25, ct);
    const emissionStrength = clamp01(launchEnv * stopEnv);
    const coneReach = easeOutCubic(clamp01((ct - 1.4) / 0.55));

    // Barrido continuo del objetivo de puntería: Dron 0 -> Dron 1 -> Dron 2 -> reposo
    const d0Hover = DRONE_TARGETS[0].hoverPos;
    const d1Hover = DRONE_TARGETS[1].hoverPos;
    const d2Hover = DRONE_TARGETS[2].hoverPos;

    const pan01 = smoothstep(2.65, 3.35, ct);
    const pan12 = smoothstep(3.7, 4.35, ct);
    const relaxToRest = smoothstep(7.25, 8.6, ct);
    const readyToAim = smoothstep(0.0, 1.1, ct);

    let aimX = d0Hover[0] + (d1Hover[0] - d0Hover[0]) * pan01 + (d2Hover[0] - d1Hover[0]) * pan12;
    let aimY = d0Hover[1] + (d1Hover[1] - d0Hover[1]) * pan01 + (d2Hover[1] - d1Hover[1]) * pan12;
    let aimZ = d0Hover[2] + (d1Hover[2] - d0Hover[2]) * pan01 + (d2Hover[2] - d1Hover[2]) * pan12;

    // Descender ligeramente la puntería al acompañar la caída y luego volver a guardia
    const followDown = smoothstep(4.6, 5.8, ct) * (1 - relaxToRest);
    aimY -= followDown * 0.45;
    aimY = aimY * (1 - relaxToRest * 0.42) + 0.1 * relaxToRest * 0.42;
    aimY = -0.1 * (1 - readyToAim) + aimY * readyToAim;

    // 1. Actualización del operador y puntería hacia la izquierda
    const breath = reduced ? 0 : Math.sin(elapsed * 2.1);
    torsoPivot.position.y = 0.92 + breath * 0.008;
    torsoPivot.rotation.y = BASE_TORSO_YAW + (reduced ? 0 : Math.sin(elapsed * 0.75) * 0.015);
    torsoPivot.rotation.z = -0.02 - emissionStrength * 0.035; // Ligero braceo al disparar

    root.updateMatrixWorld(true);
    aimPivot.getWorldPosition(aimWorldPos);

    const dxAim = aimWorldPos.x - aimX;
    const dyAim = aimY - aimWorldPos.y;
    const dzAim = aimZ - aimWorldPos.z;
    const horizAim = Math.max(0.5, Math.hypot(dxAim, dzAim));

    const worldYaw = Math.atan2(dzAim, dxAim);
    aimPivot.rotation.y = worldYaw - torsoPivot.rotation.y;
    aimPivot.rotation.z = -Math.atan2(dyAim, horizAim);

    headPivot.rotation.y = (worldYaw - torsoPivot.rotation.y) * 0.45;
    headPivot.rotation.z = aimPivot.rotation.z * 0.45;

    // Retroceso sutil de accionamiento y encendido del emisor + mochila dorsal
    const triggerPulse = smoothstep(1.38, 1.55, ct) * (1 - smoothstep(1.55, 1.95, ct));
    inhibitorGroup.position.x = triggerPulse * 0.035;

    emitterCoreMat.emissiveIntensity = 0.35 + emissionStrength * 2.1;
    chargeBarMat.emissiveIntensity = 0.25 + emissionStrength * 1.45;
    emitterLight.intensity = 0.25 + emissionStrength * 3.1;

    // 2. Estado y coreografía de los 3 drones (vuelo -> interferencia -> reducción -> recuperación)
    for (let i = 0; i < drones.length; i++) {
      const dr = drones[i];
      const sp = dr.spec;
      const dtHit = ct - sp.hitTime;

      const disruptIn = dtHit > 0 ? smoothstep(0.0, 0.45, dtHit) : 0;
      const descendP = dtHit > 0 ? easeInOutCubic((dtHit - 0.55) / 1.85) : 0;
      const recoverP = smoothstep(9.15, 10.75, ct);
      const disabledFactor = clamp01(descendP * (1 - recoverP));

      const hoverWobbleY = Math.sin((reduced ? 1.5 : elapsed * 2.2) + sp.phase) * 0.08 * (1 - disabledFactor);
      const hoverDriftX = Math.cos((reduced ? 1.5 : elapsed * 1.3) + sp.phase) * 0.09 * (1 - disabledFactor);

      // Vibración por impacto RF antes de aterrizar
      const impactIntensity = clamp01(disruptIn * (1 - smoothstep(1.45, 2.25, dtHit))) * (1 - recoverP);
      const jitterPhase = (reduced ? 2.4 : elapsed * 22) + i * 1.7;
      const jitterRoll = Math.sin(jitterPhase) * 0.24 * impactIntensity;
      const jitterPitch = Math.cos(jitterPhase * 1.25) * 0.16 * impactIntensity;

      const px = sp.hoverPos[0] + (sp.landPos[0] - sp.hoverPos[0]) * disabledFactor + hoverDriftX;
      const py = sp.hoverPos[1] + (sp.landPos[1] - sp.hoverPos[1]) * disabledFactor + hoverWobbleY;
      const pz = sp.hoverPos[2] + (sp.landPos[2] - sp.hoverPos[2]) * disabledFactor;

      dr.group.position.set(px, py, pz);
      dr.group.rotation.x = sp.cantRoll * disabledFactor + jitterRoll;
      dr.group.rotation.z = 0.08 * disabledFactor + jitterPitch;
      dr.group.rotation.y = 0.25 * (1 - disabledFactor) + (i - 1) * 0.18;

      // Rotores: giran rápido en vuelo, desaceleran al ser inhabilitados y detienen al aterrizar
      const spinFactor = clamp01(1 - disabledFactor * 1.05);
      if (reduced) {
        dr.rotorAngle = i * 0.8 + (1 - disabledFactor) * 0.6;
      } else {
        dr.rotorAngle += dtFrame * (28 * spinFactor);
      }
      for (let r = 0; r < dr.rotors.length; r++) {
        dr.rotors[r].rotation.y = r % 2 === 0 ? dr.rotorAngle : -dr.rotorAngle;
      }
      dr.rotorDiscMat.opacity = 0.36 * spinFactor;

      // Baliza de estado del dron: azul luminoso activo -> apagado oscuro inhabilitado
      dr.canopyMat.color.copy(activeColor).lerp(offlineColor, disabledFactor);
      dr.canopyMat.emissiveIntensity = (1.05 + impactIntensity * 0.8) * (1 - disabledFactor * 0.94);

      // Halo de interferencia RF visible durante impacto y descenso
      dr.interferenceGroup.visible = impactIntensity > 0.02;
      if (dr.interferenceGroup.visible) {
        const pulseScale = 0.96 + Math.sin((reduced ? 1.8 : elapsed * 14) + i) * 0.08;
        dr.interferenceGroup.scale.setScalar(pulseScale);
        dr.interferenceOuter.rotation.y = (reduced ? 0.6 : elapsed * 4.5) + i;
        dr.interferenceOuter.rotation.x = Math.sin((reduced ? 0.8 : elapsed * 3.1) + i) * 0.45;
        dr.interferenceInner.rotation.z = (reduced ? -0.9 : -elapsed * 5.2) + i;
        dr.interferenceOuterMat.opacity = 0.85 * impactIntensity;
        dr.interferenceInnerMat.opacity = 0.72 * impactIntensity;
      }

      dr.groundRingMat.opacity = 0.06 + disabledFactor * 0.46;
    }

    // 3. Posicionamiento y propagación del haz RF (del emisor a la zona de drones)
    aimPivot.updateMatrixWorld(true);
    emitterTip.getWorldPosition(emitterWorldPos);
    beamTargetPos.set(aimX, aimY, aimZ);

    beamGroup.visible = emissionStrength > 0.01;
    if (beamGroup.visible) {
      beamGroup.position.copy(emitterWorldPos);
      beamGroup.lookAt(beamTargetPos);

      const beamLen = Math.max(2.4, emitterWorldPos.distanceTo(beamTargetPos) + 0.55);
      const activeLen = beamLen * coneReach;

      outerCone.scale.set(1, 1, activeLen);
      innerCone.scale.set(1, 1, activeLen);
      outerConeMat.opacity = 0.42 * emissionStrength;
      innerConeMat.opacity = 0.36 * emissionStrength;

      const waveClock = reduced ? 0.42 : elapsed * 1.15;
      for (let k = 0; k < WAVE_RING_COUNT; k++) {
        const wr = waveRings[k];
        const u = (waveClock + k / WAVE_RING_COUNT) % 1;
        const zPos = 0.14 + u * activeLen * 0.98;
        const radius = 0.09 + u * 1.06;

        wr.mesh.position.z = zPos;
        wr.mesh.scale.set(radius, radius, 1);

        const attack = Math.min(1, u / 0.14);
        const fade = Math.sin(u * Math.PI);
        wr.mat.opacity = attack * fade * 0.88 * emissionStrength;
      }

      const carrierPhase = reduced ? 1.2 : elapsed;
      for (let c = 0; c < carrierLines.length; c++) {
        const cl = carrierLines[c];
        cl.mat.opacity = 0.68 * emissionStrength;
        for (let s = 0; s < CARRIER_SEGMENTS; s++) {
          const u = s / (CARRIER_SEGMENTS - 1);
          const z = u * activeLen;
          const amp = Math.sin(u * Math.PI) * (0.045 + u * 0.34) * emissionStrength;
          const wave = Math.sin(u * 26 - carrierPhase * 18 + cl.angleOffset) * amp;
          const idx = s * 3;
          cl.positions[idx] = wave;
          cl.positions[idx + 1] = Math.cos(u * 20 - carrierPhase * 14 + cl.angleOffset) * amp * 0.35;
          cl.positions[idx + 2] = z;
        }
        (cl.line.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      }
    }
  };

  animate(0, true);

  return { group: root, animate };
}

export const buildRfAndUavWorld: WorldBuilder = (scene, THREE) => {
  setupStudioLighting(scene, THREE, { fogDensity: 0.03, shadowBounds: 11 });

  const rfStage = createRfInhibitorStage(THREE);
  scene.add(rfStage.group);

  const commandStage = createCommandCenterStage(THREE);
  commandStage.group.visible = false;
  scene.add(commandStage.group);

  const particles = createParticleField(THREE, 190, 4.0, 12.0, 0x83B8D8, 0.12);
  scene.add(particles);

  let mode: 'rf' | 'uav' = 'rf';
  let reducedMode = false;
  let transitionTween: gsap.core.Timeline | null = null;

  return {
    applyState(state, reduced) {
      reducedMode = reduced;
      const nextMode = (state.mode as 'rf' | 'uav') ?? 'rf';
      if (nextMode === mode && (rfStage.group.visible || commandStage.group.visible)) return;
      mode = nextMode;

      transitionTween?.kill();
      const incoming = mode === 'rf' ? rfStage.group : commandStage.group;
      const outgoing = mode === 'rf' ? commandStage.group : rfStage.group;

      outgoing.visible = false;
      incoming.visible = true;

      if (reduced) {
        incoming.scale.setScalar(1);
        incoming.position.set(0, 0, 0);
        if (mode === 'rf') rfStage.animate(0, true);
        if (mode === 'uav') commandStage.animate(1.4, true);
        return;
      }

      incoming.scale.setScalar(0.95);
      incoming.position.y = mode === 'uav' ? 0.24 : -0.22;

      transitionTween = gsap.timeline();
      transitionTween.to(
        incoming.scale,
        { x: 1, y: 1, z: 1, duration: 0.52, ease: 'power3.out' },
        0,
      );
      transitionTween.to(
        incoming.position,
        { y: 0, duration: 0.52, ease: 'power3.out' },
        0,
      );
    },
    update(elapsed) {
      if (rfStage.group.visible) {
        rfStage.animate(elapsed, reducedMode);
      }
      if (commandStage.group.visible) {
        commandStage.animate(elapsed, reducedMode);
      }
      particles.rotation.y = elapsed * 0.022;
    },
    dispose() {
      transitionTween?.kill();
    },
  };
};
