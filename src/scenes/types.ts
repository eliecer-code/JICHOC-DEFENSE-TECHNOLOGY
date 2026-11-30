import type { SceneDef } from '../content/types';

export interface SceneProps {
  scene: SceneDef;
  active: boolean;
  reducedMotion: boolean;
  reducedGraphics: boolean;
  mode: 'present' | 'explore';
  resetCount: number;
  navigate: (index: number, opts?: { instant?: boolean; returnOrigin?: boolean }) => void;
  restartAll: () => void;
}
