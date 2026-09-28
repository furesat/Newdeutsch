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
  levels: `${base}tag-stufen-a1-c1.webp`,
} as const;

/** Açık tema için gündüz sahneleri (yoksa akşam sahnesi kullanılır). */
export const SCENES_DAY: Partial<Record<keyof typeof SCENES, string>> = {
  home: `${base}tag-see-dorf.webp`,
  goal: `${base}tag-stufen-a1-c1.webp`,
  lesson: `${base}tag-schreibtisch.webp`,
  speak: `${base}tag-mikro.webp`,
  line: `${base}tag-sonne-see.webp`,
  journey: `${base}tag-bahnhof.webp`,
};

/** Temaya göre sahne. */
export function scene(key: keyof typeof SCENES, dark: boolean): string {
  return (!dark && SCENES_DAY[key]) || SCENES[key];
}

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

/** Yüksek çözünürlüklü modül başlık görselleri (varsa); yoksa küçük konu görseli. */
const MODULE_HERO: Record<string, string> = {
  m00: `${base}tag-wegweiser.webp`,
  m01: `${base}tag-familie-heft.webp`,
  m02: `${base}tag-laptop.webp`,
  m03: `${base}tag-familie.webp`,
  m04: `${base}tag-fruehstueck.webp`,
  m05: `${base}tag-restaurant.webp`,
  m06: `${base}tag-markt-korb.webp`,
  m07: `${base}tag-wohnung.webp`,
  m08: `${base}tag-stadt-tram.webp`,
  m09: `${base}tag-fahrrad.webp`,
  m10: `${base}tag-schule.webp`,
  m11: `${base}tag-apotheke.webp`,
  m12: `${base}tag-jacke.webp`,
  m13: `${base}tag-bahnhof.webp`,
  m14: `${base}tag-planer.webp`,
};

export function moduleHero(moduleId: string): string | undefined {
  return MODULE_HERO[moduleId] ?? moduleThumb(moduleId);
}
