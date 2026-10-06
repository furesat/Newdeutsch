// A1 resimli kelime kartları (docs/IMAGE_REQUESTS.md bölüm 1) → public/images/vocab/<slug>.webp (480 px).
// Yeni görseller: node scripts/import-vocab-images.mjs (Codex dalındaki PNG → WebP + eklenecek satırlar).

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
  abendessen: 'abendessen',
  eier: 'eier',
  flasche: 'flasche',
  frühstück: 'fruehstueck',
  geschäft: 'geschaeft',
  kasse: 'kasse',
  mittagessen: 'mittagessen',
  packung: 'packung',
  supermarkt: 'supermarkt',
  trinkgeld: 'trinkgeld',
  balkon: 'balkon',
  bett: 'bett',
  garten: 'garten',
  haus: 'haus',
  hose: 'hose',
  jacke: 'jacke',
  kleid: 'kleid',
  pullover: 'pullover',
  regal: 'regal',
  schlafzimmer: 'schlafzimmer',
  schrank: 'schrank',
  schuhe: 'schuhe',
  sofa: 'sofa',
  stuhl: 'stuhl',
  't-shirt': 't-shirt',
  tisch: 'tisch',
  wohnung: 'wohnung',
  wohnzimmer: 'wohnzimmer',
  zimmer: 'zimmer',
  küche: 'kueche',
  apotheke: 'apotheke',
  bank: 'bank',
  fernseher: 'fernseher',
  kino: 'kino',
  krankenhaus: 'krankenhaus',
  lampe: 'lampe',
  museum: 'museum',
  post: 'post',
  restaurant: 'restaurant',
  kühlschrank: 'kuehlschrank',
  park: 'park',
  bahnhof: 'bahnhof',
  bus: 'bus',
  'u-bahn': 'u-bahn',
  straßenbahn: 'strassenbahn',
  zug: 'zug',
  auto: 'auto',
  fahrrad: 'fahrrad',
  haltestelle: 'haltestelle',
  ecke: 'ecke',
  ampel: 'ampel',
  bewerbung: 'bewerbung',
  bibliothek: 'bibliothek',
  büro: 'buero',
  kreuzung: 'kreuzung',
  prüfung: 'pruefung',
  seminar: 'seminar',
  sprachkurs: 'sprachkurs',
  vorlesung: 'vorlesung',
  zeugnis: 'zeugnis',
  arm: 'arm',
  auge: 'auge',
  bauch: 'bauch',
  bein: 'bein',
  fuß: 'fuss',
  hand: 'hand',
  kopf: 'kopf',
  mund: 'mund',
  nase: 'nase',
  ohr: 'ohr',
};

export const VOCAB_IMAGE_KEYS = Object.keys(VOCAB_IMAGE_SLUGS);

function key(de: string): string {
  return de
    .trim()
    .replace(/^(der|die|das)\s+/i, '')
    .replace(/\s*\[.*?\]\s*/g, '')
    .toLowerCase();
}

/** "die Mutter" → /images/vocab/mutter.webp; "das Kind → die Kinder" / "A / B" → ilk eşleşen parça; yoksa undefined. */
export function vocabImage(de: string | undefined): string | undefined {
  if (!de) return undefined;
  const parts = [de, ...de.split(/\s*(?:\/|→)\s*/)];
  for (const part of parts) {
    const slug = VOCAB_IMAGE_SLUGS[key(part)];
    if (slug) return `/images/vocab/${slug}.webp`;
  }
  return undefined;
}
