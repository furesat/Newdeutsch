// Öğrencinin kendi ürettiği metinler (yazma görevleri): taslak, ilk sürüm, düzeltme, öz kontrol.
// Cihazda (kv outputs:<profileId>) + yerel yedekte; buluta gönderilmez.

export interface LearnerOutput {
  text: string;
  /** Öz kontrolden önceki ilk sürüm (düzeltme farkını göstermek için). */
  firstText?: string;
  createdAt: number;
  updatedAt: number;
  revisions: number;
  /** İşaretlenen kontrol maddelerinin indeksleri. */
  selfCheck?: number[];
  checkedAt?: number;
}

export interface OutputStore {
  v: 1;
  items: Record<string, LearnerOutput>;
}

export const MAX_OUTPUT_CHARS = 5000;
export const MAX_OUTPUTS = 500;
export const emptyOutputStore = (): OutputStore => ({ v: 1, items: {} });

export const wordCountOf = (text: string) => text.match(/\p{L}+(?:[-'’]\p{L}+)*/gu)?.length ?? 0;

function cap(items: Record<string, LearnerOutput>): Record<string, LearnerOutput> {
  const keys = Object.keys(items);
  if (keys.length <= MAX_OUTPUTS) return items;
  const keep = keys.sort((a, b) => items[b].updatedAt - items[a].updatedAt).slice(0, MAX_OUTPUTS);
  return Object.fromEntries(keep.map((k) => [k, items[k]]));
}

/**
 * Bir taslak eski bir anahtar altında kaldıysa (ders blokları yer değiştirdiyse) en yenisini
 * güncel anahtara taşır; eski anahtar silinir. Değişiklik yoksa aynı store döner.
 */
export function adoptLegacyOutput(store: OutputStore, key: string, legacyKeys: string[]): OutputStore {
  const cur = store.items[key];
  const best = legacyKeys
    .filter((k) => k !== key && store.items[k])
    .sort((a, b) => store.items[b].updatedAt - store.items[a].updatedAt)[0];
  if (!best || (cur && cur.updatedAt >= store.items[best].updatedAt)) return store;
  const items = { ...store.items, [key]: store.items[best] };
  delete items[best];
  return { v: 1, items };
}

export function saveOutputDraft(store: OutputStore, key: string, text: string, now: number = Date.now()): OutputStore {
  const prev = store.items[key];
  const clean = text.slice(0, MAX_OUTPUT_CHARS);
  if (prev && prev.text === clean) return store;
  const next: LearnerOutput = prev ? { ...prev, text: clean, updatedAt: now } : { text: clean, createdAt: now, updatedAt: now, revisions: 0 };
  return { v: 1, items: cap({ ...store.items, [key]: next }) };
}

export function markSelfChecked(store: OutputStore, key: string, checked: number[], now: number = Date.now()): OutputStore {
  const prev = store.items[key];
  if (!prev) return store;
  return { v: 1, items: { ...store.items, [key]: { ...prev, firstText: prev.firstText ?? prev.text, selfCheck: [...new Set(checked)].sort((a, b) => a - b), checkedAt: now } } };
}

export function saveRevision(store: OutputStore, key: string, text: string, now: number = Date.now()): OutputStore {
  const prev = store.items[key];
  if (!prev) return saveOutputDraft(store, key, text, now);
  return { v: 1, items: { ...store.items, [key]: { ...prev, firstText: prev.firstText ?? prev.text, text: text.slice(0, MAX_OUTPUT_CHARS), updatedAt: now, revisions: prev.revisions + 1 } } };
}

function normalizeOutput(v: unknown): LearnerOutput | null {
  if (!v || typeof v !== 'object') return null;
  const o = v as Record<string, unknown>;
  if (typeof o.text !== 'string' || typeof o.createdAt !== 'number' || typeof o.updatedAt !== 'number') return null;
  const selfCheck = Array.isArray(o.selfCheck) ? o.selfCheck.filter((n): n is number => Number.isInteger(n) && n >= 0 && n < 20) : undefined;
  return {
    text: o.text.slice(0, MAX_OUTPUT_CHARS),
    firstText: typeof o.firstText === 'string' ? o.firstText.slice(0, MAX_OUTPUT_CHARS) : undefined,
    createdAt: o.createdAt,
    updatedAt: o.updatedAt,
    revisions: typeof o.revisions === 'number' && o.revisions >= 0 ? Math.floor(o.revisions) : 0,
    selfCheck,
    checkedAt: typeof o.checkedAt === 'number' ? o.checkedAt : undefined,
  };
}

export function normalizeOutputStore(value: unknown): OutputStore {
  const raw = value && typeof value === 'object' ? (value as { items?: unknown }).items : undefined;
  if (!raw || typeof raw !== 'object') return emptyOutputStore();
  const items: Record<string, LearnerOutput> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const o = normalizeOutput(v);
    if (o) items[k] = o;
  }
  return { v: 1, items: cap(items) };
}
