// Tasarım sahneleri (Alp akşamı paleti). Dosyalar public/images/scenes/ altında, webp.
const base = '/images/scenes/';

export const SCENES = {
  home: `${base}see-dorf.webp`,
  goal: `${base}ziel-pfad.webp`,
  lesson: `${base}alphabet-buch.webp`,
  speak: `${base}sprechen-mikro.webp`,
  line: `${base}edelweiss.webp`,
  journey: `${base}zug-alpen.webp`,
  cafe: `${base}kaffee-see.webp`,
  family: `${base}familie-lesen.webp`,
  market: `${base}markt-gasse.webp`,
} as const;

// Küçük konu görselleri (448 px, yalnızca küçük önizleme için): public/images/learning-generated/.
// 03-lernen-motivation kullanıcı isteğiyle kullanılmaz.
const thumbs = '/images/learning-generated/';
const A1_MODULE_THUMBS: Record<string, string> = {
  m00: '01-lernreise-ziel',
  m01: '27-der-freund',
  m02: '45-das-rathaus',
  m03: '11-die-familie',
  m04: '51-die-zeit',
  m05: '19-das-restaurant',
  m06: '26-der-supermarkt',
  m07: '12-die-wohnung',
  m08: '23-die-stadt',
  m09: '29-die-musik',
  m10: '46-die-universitaet',
  m11: '25-der-arzt',
  m12: '17-das-wetter',
  m13: '30-der-urlaub',
  m14: '09-a1-bis-c1-fortschritt',
};

/** A1 modülünün konu görseli (yoksa undefined). */
export function moduleThumb(moduleId: string): string | undefined {
  const name = A1_MODULE_THUMBS[moduleId];
  return name ? `${thumbs}${name}.avif` : undefined;
}
