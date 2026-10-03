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
  m01: '/images/portraits/gulben-selfie-winken.webp',
  m02: '/images/portraits/gulben-notizbuch-ausweis.webp',
  m03: `${base}tag-familie.webp`,
  m04: '/images/portraits/aufwachen-fenster.webp',
  m05: '/images/portraits/gulben-restaurant.webp',
  m06: `${base}tag-markt-korb.webp`,
  m07: '/images/portraits/gulben-sofa-katze.webp',
  m08: '/images/portraits/weg-handykarte.webp',
  m09: '/images/portraits/gulben-gitarre-picknick.webp',
  m10: `${base}tag-schule.webp`,
  m11: '/images/portraits/gulben-arzt.webp',
  m12: '/images/portraits/gulben-schal.webp',
  m13: '/images/portraits/bahnsteig-zug.webp',
  m14: `${base}tag-planer.webp`,
};

export function moduleHero(moduleId: string): string | undefined {
  return MODULE_HERO[moduleId] ?? moduleThumb(moduleId);
}

// Dikey (portre) sahneler — public/images/portraits/ (900×1600 webp). Kırparken yüz üst üçte birde.
const portraits = '/images/portraits/';
export const PORTRAITS = {
  terrassePasta: `${portraits}terrasse-pasta.webp`,
  hundSee: `${portraits}hund-see.webp`,
  spaziergang: `${portraits}seepromenade-spaziergang.webp`,
  handykarte: `${portraits}weg-handykarte.webp`,
  bahnsteig: `${portraits}bahnsteig-zug.webp`,
  schreibtischKatze: `${portraits}schreibtisch-katze.webp`,
  aufwachen: `${portraits}aufwachen-fenster.webp`,
  wanderer: `${portraits}wanderer-wegweiser.webp`,
  kaffeeBalkon: `${portraits}kaffee-balkon.webp`,
  milchstrasse: `${portraits}milchstrasse-nacht.webp`,
  gLernkarten: `${portraits}gulben-lernkarten.webp`,
  gSchal: `${portraits}gulben-schal.webp`,
  gArzt: `${portraits}gulben-arzt.webp`,
  gLaptop: `${portraits}gulben-laptop-terrasse.webp`,
  gGitarre: `${portraits}gulben-gitarre-picknick.webp`,
  gSofa: `${portraits}gulben-sofa-katze.webp`,
  gRestaurant: `${portraits}gulben-restaurant.webp`,
  gNotizbuch: `${portraits}gulben-notizbuch-ausweis.webp`,
  gSelfie: `${portraits}gulben-selfie-winken.webp`,
} as const;

export function isPortrait(src: string | undefined): boolean {
  return !!src && src.startsWith(portraits);
}

/** Portre görsellerde kırpma odağı (yüz/konu üstte). */
export const PORTRAIT_FOCUS = 'object-[50%_32%]';
