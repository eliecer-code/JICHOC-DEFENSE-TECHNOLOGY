import type * as THREE from 'three';

export interface CameraPreset {
  id: string;
  label: string;
  radius: number;
  theta: number;
  phi: number;
  target: [number, number, number];
}

export interface WorldController {
  update?: (elapsedSeconds: number, dt: number, state: Record<string, unknown>) => void;
  applyState?: (state: Record<string, unknown>, reducedMotion: boolean) => void;
  getInteractiveObjects?: () => THREE.Object3D[];
  dispose?: () => void;
}

export type WorldBuilder = (
  scene: THREE.Scene,
  THREE_NS: typeof import('three'),
) => WorldController;
