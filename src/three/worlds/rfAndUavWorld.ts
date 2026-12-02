import gsap from 'gsap';
import type * as THREE from 'three';
import type { CameraPreset, WorldBuilder } from '../types';
import {
  createParticleField,
  createRfWaveField,
  setupStudioLighting,
} from '../shared/builders';

export const rfAndUavPresets: CameraPreset[] = [
  { id: 'rf', radius: 10.8, theta: 0.16, phi: 1.24, target: [0, -0.05, 0] },
  // Ángulo tres cuartos cinematográfico sobre el hombro del operador hacia las pantallas y drones
  { id: 'uav', radius: 8.6, theta: 0.52, phi: 1.08, target: [0, 0.72, -0.35] },
];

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

export const buildRfAndUavWorld: WorldBuilder = (scene, THREE) => {
  setupStudioLighting(scene, THREE, { fogDensity: 0.03, shadowBounds: 11 });

  const rfStage = createRfWaveField(THREE, { compact: false });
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
        if (mode === 'uav') commandStage.animate(1.4, true);
        return;
      }

      incoming.scale.setScalar(0.9);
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
        rfStage.animate(elapsed);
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
