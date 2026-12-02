import type { SceneDef } from '../content/types';

export interface SceneProps {
  scene: SceneDef;
  reducedMotion: boolean;
  reducedGraphics: boolean;
  resetCount: number;
  initialMode?: string;
  navigate: (index: number, opts?: { instant?: boolean; returnOrigin?: boolean; initialMode?: string }) => void;
  restartAll: () => void;
}
