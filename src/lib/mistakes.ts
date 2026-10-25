// Hata Defteri: yanlış cevaplanan alıştırmalar kaydedilir ve aralıklı olarak yeniden sorulur.
// Kural: hata → ertesi gün sorulur; doğru → 3 gün sonra tekrar; üst üste 2 doğru → çözüldü.
// Yanlış → sayaç sıfırlanır, ertesi güne döner. Saf fonksiyonlar (Dexie kv: mistakes:<profileId>).
import type { Exercise } from '@/types/content';
import { spotCorrected } from '@/lib/spot';

export type MistakeSource = 'lesson' | 'quiz' | 'exam' | 'song' | 'writing' | 'chat' | 'article';

/** Yapay zekâ düzeltmesi: yanlış ifade → doğrusu (yazma / sohbet). */
export interface FixItem {
  kind: 'fix';
  wrong: string;
  correct: string;
  hintTr?: string;
}

export type MistakeItem = Exercise | FixItem;

export interface Mistake {
  id: string;
  source: MistakeSource;
  /** Ders / test / şarkı kimliği (bağlantı için). */
  ref?: string;
  /** Kullanıcıya gösterilen kaynak adı (ders başlığı vb.). */
  label?: string;
  item: MistakeItem;
  /** Dinleme sorularında soru öncesi okunan metin. */
  audioText?: string;
  createdAt: number;
  lastWrongAt: number;
  dueAt: number;
  wrongCount: number;
  /** Tekrar oturumunda üst üste doğru sayısı. */
  streak: number;
  resolvedAt?: number;
}

export interface MistakeStore {
  items: Mistake[];
}

export interface MistakeInput {
  source: MistakeSource;
  ref?: string;
  label?: string;
  item: MistakeItem;
  audioText?: string;
}

/** Doğru cevaptan sonra bir sonraki tekrar (gün). */
const AFTER_CORRECT_DAYS = 3;
export const RESOLVE_STREAK = 2;
const MAX_ITEMS = 400;

export const emptyMistakeStore = (): MistakeStore => ({ items: [] });

/** Yerel gece yarısı + n gün (tekrar "o günün" başından itibaren hazır olsun). */
export function dayStartPlus(now: number, days: number): number {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d.getTime();
}

/** İçerikten kararlı kimlik (FNV-1a): aynı soru iki kez kaydedilmez. */
export function mistakeId(item: MistakeItem, audioText?: string): string {
  const s = JSON.stringify(item) + (audioText ?? '');
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return `mk:${item.kind}:${h.toString(36)}`;
}

function cap(items: Mistake[]): Mistake[] {
  if (items.length <= MAX_ITEMS) return items;
  // Önce en eski çözülmüşler, sonra en eski açıklar düşer.
  const sorted = [...items].sort((a, b) => {
    const ar = a.resolvedAt ? 0 : 1;
    const br = b.resolvedAt ? 0 : 1;
    if (ar !== br) return ar - br;
    return a.lastWrongAt - b.lastWrongAt;
  });
  const drop = new Set(sorted.slice(0, items.length - MAX_ITEMS).map((m) => m.id));
  return items.filter((m) => !drop.has(m.id));
}

export function addMistake(store: MistakeStore, input: MistakeInput, now: number = Date.now()): MistakeStore {
  const id = mistakeId(input.item, input.audioText);
  const due = dayStartPlus(now, 1);
  const existing = store.items.find((m) => m.id === id);
  if (existing) {
    const updated: Mistake = {
      ...existing,
      source: input.source,
      ref: input.ref ?? existing.ref,
      label: input.label ?? existing.label,
      lastWrongAt: now,
      dueAt: due,
      wrongCount: existing.wrongCount + 1,
      streak: 0,
      resolvedAt: undefined,
    };
    return { items: store.items.map((m) => (m.id === id ? updated : m)) };
  }
  const created: Mistake = {
    id,
    source: input.source,
    ref: input.ref,
    label: input.label,
    item: input.item,
    audioText: input.audioText,
    createdAt: now,
    lastWrongAt: now,
    dueAt: due,
    wrongCount: 1,
    streak: 0,
  };
  return { items: cap([created, ...store.items]) };
}

/** Tekrar oturumunda verilen cevabı işler. */
export function reviewMistake(store: MistakeStore, id: string, correct: boolean, now: number = Date.now()): MistakeStore {
  return {
    items: store.items.map((m) => {
      if (m.id !== id || m.resolvedAt) return m;
      if (!correct) {
        return { ...m, streak: 0, wrongCount: m.wrongCount + 1, lastWrongAt: now, dueAt: dayStartPlus(now, 1) };
      }
      const streak = m.streak + 1;
      if (streak >= RESOLVE_STREAK) return { ...m, streak, resolvedAt: now };
      return { ...m, streak, dueAt: dayStartPlus(now, AFTER_CORRECT_DAYS) };
    }),
  };
}

export function removeMistake(store: MistakeStore, id: string): MistakeStore {
  return { items: store.items.filter((m) => m.id !== id) };
}

export function openMistakes(store: MistakeStore): Mistake[] {
  return store.items.filter((m) => !m.resolvedAt);
}

/** Bugün tekrar edilecekler, en eski hata önce. */
export function dueMistakes(store: MistakeStore, now: number = Date.now()): Mistake[] {
  return openMistakes(store)
    .filter((m) => m.dueAt <= now)
    .sort((a, b) => a.dueAt - b.dueAt || a.lastWrongAt - b.lastWrongAt);
}

export function resolvedCount(store: MistakeStore): number {
  return store.items.filter((m) => m.resolvedAt).length;
}

/** Bozuk/eski kayıtları ayıklar (yedekten geri yüklemede de kullanılır). */
export function normalizeMistakeStore(value: unknown): MistakeStore {
  const v = (value && typeof value === 'object' ? value : {}) as Partial<MistakeStore>;
  if (!Array.isArray(v.items)) return emptyMistakeStore();
  const items = v.items.filter(
    (m): m is Mistake =>
      !!m &&
      typeof m === 'object' &&
      typeof (m as Mistake).id === 'string' &&
      typeof (m as Mistake).dueAt === 'number' &&
      !!(m as Mistake).item &&
      typeof (m as Mistake).item.kind === 'string',
  );
  return { items: cap(items) };
}

const stripMd = (s: string) => s.replace(/\*\*|`/g, '').replace(/\s+/g, ' ').trim();

/** Listede gösterilecek kısa soru ve doğru cevap. tf için cevap boolean döner (arayüz çevirir). */
export function mistakeSummary(item: MistakeItem): { prompt: string; answer: string | boolean } {
  switch (item.kind) {
    case 'fill':
      return { prompt: stripMd(item.promptMd), answer: item.blanks.map((b) => b.answer).join(' · ') };
    case 'mc':
      return { prompt: stripMd(item.promptMd), answer: item.options[item.correctIndex] ?? '' };
    case 'tf':
      return { prompt: stripMd(item.textDe ? `${item.textDe} — ${item.statement}` : item.statement), answer: item.answer };
    case 'match':
      return { prompt: stripMd(item.promptMd ?? item.pairs.map((p) => p.left).join(' · ')), answer: item.pairs.map((p) => `${p.left} = ${p.right}`).join(' · ') };
    case 'translate':
      return { prompt: item.prompt, answer: item.answer };
    case 'order':
      return { prompt: stripMd(item.promptMd ?? item.words.join(' / ')), answer: item.answer };
    case 'dialogue-complete': {
      const blanks = item.lines.filter((l): l is { blank: true; answer: string } => 'blank' in l);
      return { prompt: stripMd(item.promptMd ?? ''), answer: blanks.map((b) => b.answer).join(' · ') };
    }
    case 'dictation':
      return { prompt: item.tr ?? '', answer: item.answer };
    case 'spot':
      return { prompt: stripMd(item.sentence), answer: spotCorrected(item) };
    case 'sort':
      return {
        prompt: stripMd(item.promptMd ?? item.buckets.join(' / ')),
        answer: item.buckets.map((b, i) => `${b}: ${item.items.filter((x) => x.bucket === i).map((x) => x.text).join(', ')}`).join(' · '),
      };
    case 'speak':
      return { prompt: item.tr, answer: item.text };
    case 'fix':
      return { prompt: item.wrong, answer: item.correct };
  }
}
