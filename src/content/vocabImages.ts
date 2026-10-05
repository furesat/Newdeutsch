// A1 resimli kelime kartları (docs/IMAGE_REQUESTS.md bölüm 1) → public/images/vocab/<slug>.webp (480 px).
// Yeni görsel = webp dosyası + buraya artikelsiz Almanca kelime → dosya adı satırı.

const VOCAB_IMAGE_SLUGS: Record<string, string> = {
  unterschrift: 'unterschrift',
  mutter: 'mutter',
  vater: 'vater',
  eltern: 'eltern',
  kind: 'kind',
  schwester: 'schwester',
  bruder: 'bruder',
  oma: 'oma',
  opa: 'opa',
  tochter: 'tochter',
  sohn: 'sohn',
  tante: 'tante',
  onkel: 'onkel',
  geschwister: 'geschwister',
  einzelkind: 'einzelkind',
  uhr: 'uhr',
  kaffee: 'kaffee',
  wasser: 'wasser',
  tee: 'tee',
  milch: 'milch',
  brot: 'brot',
  käse: 'kaese',
  ei: 'ei',
  suppe: 'suppe',
  salat: 'salat',
  fleisch: 'fleisch',
  fisch: 'fisch',
  apfel: 'apfel',
  speisekarte: 'speisekarte',
  rechnung: 'rechnung',
};

export const VOCAB_IMAGE_KEYS = Object.keys(VOCAB_IMAGE_SLUGS);

function key(de: string): string {
  return de
    .trim()
    .replace(/^(der|die|das)\s+/i, '')
    .replace(/\s*\[.*?\]\s*/g, '')
    .toLowerCase();
}

/** "die Mutter" → /images/vocab/mutter.webp; görseli olmayan kelime → undefined. */
export function vocabImage(de: string | undefined): string | undefined {
  if (!de) return undefined;
  const slug = VOCAB_IMAGE_SLUGS[key(de)];
  return slug ? `/images/vocab/${slug}.webp` : undefined;
}
