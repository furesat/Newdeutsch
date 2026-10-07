// Landing görselleri tek yerde. Şimdilik mevcut sahne fotoğrafları; yeni görseller
// (docs/LANDING_IMAGES.md) public/images/landing/ altına gelince yalnızca bu yollar değişir.
import { PORTRAITS, SCENES, SCENES_DAY } from '@/lib/scenes';

export const LANDING_IMAGES = {
  hero: SCENES.home,
  speak: SCENES.speak,
  path: SCENES_DAY.goal ?? SCENES.goal,
  journey: PORTRAITS.bahnsteig,
} as const;
