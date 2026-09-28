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
