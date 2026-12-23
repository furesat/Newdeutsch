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
/** İngilizce anlatımlı A1 modülleri (en-m01) Türkçe A1'deki aynı konunun görselini kullanır. */
const sceneId = (moduleId: string) => moduleId.replace(/^(en|es|de)-/, '');

export function moduleThumb(moduleId: string): string | undefined {
  const name = A1_MODULE_THUMBS[sceneId(moduleId)];
  return name ? `${thumbs}${name}.avif` : undefined;
}

/** Yüksek çözünürlüklü modül başlık görselleri (varsa); yoksa küçük konu görseli. */
const MODULE_HERO: Record<string, string> = {
  // Personel kursu (Eder Hotels): genel sahneler; gerçek otel fotoğrafı değildir.
  'eder-m00': '/images/portraits/gulben-selfie-winken.webp',
  'eder-m01': '/images/generated-2026-10/speaking/real-ai-hero.webp',
  'eder-m02': '/images/landing/cta.webp',
  'eder-m03': '/images/landing/cta.webp',
  'eder-m04': '/images/landing/how.webp',
  'eder-m05': '/images/generated-2026-10/speaking/real-priorities-hero.webp',
  'eder-m06': `${base}tag-wohnung.webp`,
  'eder-m07': `${base}tag-fruehstueck.webp`,
  'eder-m08': '/images/learning-generated/21-die-kueche.avif',
  'eder-m09': `${base}familie-lesen.webp`,
  'eder-m10': `${base}tag-planer.webp`,
  'eder-m11': '/images/generated-2026-10/speaking/real-nature-hero.webp',
  'eder-m12': `${base}edelweiss.webp`,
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
  return MODULE_HERO[sceneId(moduleId)] ?? moduleThumb(moduleId);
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

// Görsel paketi Ekim 2026 — public/images/generated-2026-10/ (manifest.json: boyutlar, alt metinler).
// Her sahne üç boyutta: hero 1440×960 · card 768×512 · thumb 384×384.
const gen = '/images/generated-2026-10/';
export type GenVariant = 'hero' | 'card' | 'thumb';

// C1 modül numarası (public/c1/modules.md) → dosya adı.
const C1_IMAGES = [
  'c1-01-register', 'c1-02-satzbau', 'c1-03-argumentation', 'c1-04-textanalyse', 'c1-05-hoeren',
  'c1-06-schreiben', 'c1-07-sprechen', 'c1-08-kohaerenz', 'c1-09-konjunktiv', 'c1-10-akademischer-stil',
  'c1-11-behoerden', 'c1-12-medien-ki', 'c1-13-gesellschaft', 'c1-14-pruefung',
];

export function c1Image(num: number, variant: GenVariant): string | undefined {
  const id = C1_IMAGES[num - 1];
  return id ? `${gen}c1/${id}-${variant}.webp` : undefined;
}

// Gerçek hayat senaryoları (src/content/speaking/realLife.ts kimlikleriyle birebir).
const REAL_LIFE_IMAGES = new Set(['real-it-interview', 'real-wifi', 'real-priorities', 'real-housing', 'real-train', 'real-nature', 'real-ai', 'real-repair']);

export function realLifeImage(id: string, variant: GenVariant): string | undefined {
  return REAL_LIFE_IMAGES.has(id) ? `${gen}speaking/${id}-${variant}.webp` : undefined;
}

export function genWordImage(slug: string, variant: GenVariant = 'card'): string {
  return `${gen}words/wort-${slug}-${variant}.webp`;
}

/** Geniş şerit kırpımında konuyu ortada tutan odak (portre başına; Tailwind sınıfları literal kalmalı). */
export const PORTRAIT_BANNER_FOCUS: Partial<Record<keyof typeof PORTRAITS, string>> = {
  hundSee: 'object-[50%_48%]',
  kaffeeBalkon: 'object-[50%_68%]',
  schreibtischKatze: 'object-[50%_55%]',
  terrassePasta: 'object-[50%_42%]',
  spaziergang: 'object-[50%_38%]',
  gLaptop: 'object-[50%_32%]',
};
