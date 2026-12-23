import type { SceneDef } from '../content/types';

export interface SceneProps {
  scene: SceneDef;
  reducedMotion: boolean;
  reducedGraphics: boolean;
  resetCount: number;
  navigate: (index: number, opts?: { instant?: boolean }) => void;
  restartAll: () => void;
}
