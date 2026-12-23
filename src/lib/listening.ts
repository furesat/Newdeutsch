// Yolda Almanca: ders kelimeleri ve diyaloglarından eller serbest dinleme listesi (saf fonksiyonlar).
import type { Course, Module } from '@/types/content';

export type ListenOrder = 'de-tr' | 'tr-de';

export type ListenStep =
  | { kind: 'say'; lang: 'de' | 'tr'; text: string }
  | { kind: 'pause'; ms: number };

export interface ListenItem {
  id: string;
  /** Ekranda ve kilit ekranında gösterilen Almanca. */
  de: string;
  tr: string;
  type: 'word' | 'line';
  speaker?: string;
  steps: ListenStep[];
}

export interface ListenOptions {
  vocab: boolean;
  dialogues: boolean;
  order: ListenOrder;
}

/** Hatırlama sırasında kullanıcıya düşünme süresi. */
export const RECALL_MS = 3000;

const say = (lang: 'de' | 'tr', text: string): ListenStep => ({ kind: 'say', lang, text });
const pause = (ms: number): ListenStep => ({ kind: 'pause', ms });

/** "das Bad / das Badezimmer" → "das Bad"; "(Postleitzahl)" gibi açıklamalar okunmaz. */
export function speakable(text: string): string {
  return text
    .split(' / ')[0]
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\*\*|`/g, '')
    .trim();
}

function wordSteps(de: string, tr: string, order: ListenOrder): ListenStep[] {
  const d = speakable(de);
  const t = speakable(tr.split('/')[0]);
  return order === 'de-tr'
    ? [say('de', d), pause(900), say('tr', t), pause(700), say('de', d), pause(1600)]
    : [say('tr', t), pause(RECALL_MS), say('de', d), pause(900), say('de', d), pause(1600)];
}

export function buildModulePlaylist(mod: Module, opts: ListenOptions): ListenItem[] {
  const items: ListenItem[] = [];
  const seen = new Set<string>();
  for (const lesson of mod.lessons) {
    for (const block of lesson.blocks) {
      if (opts.vocab && block.type === 'vocab') {
        for (const v of block.items) {
          const de = v.de.trim();
          if (!de || !v.tr?.trim() || seen.has(de)) continue;
          seen.add(de);
          items.push({ id: `${lesson.id}:w:${de}`, de, tr: v.tr, type: 'word', steps: wordSteps(de, v.tr, opts.order) });
        }
      }
      if (opts.dialogues && block.type === 'dialogue') {
        block.lines.forEach((line, i) => {
          if (!line.de.trim()) return;
          items.push({
            id: `${lesson.id}:d:${items.length}:${i}`,
            de: line.de,
            tr: line.tr,
            type: 'line',
            speaker: line.speaker,
            // Diyalog: Almanca satır, kısa ara, Türkçesi, tekrar Almanca (gölgeleme için boşluk).
            steps: [say('de', speakable(line.de)), pause(700), ...(line.tr.trim() ? [say('tr', speakable(line.tr)), pause(500)] : []), say('de', speakable(line.de)), pause(1800)],
          });
        });
      }
    }
  }
  return items;
}

/** Açık modüller (kurs sırası). */
export function listenableModules(course: Course, unlocked: string[]): Module[] {
  const open = new Set(unlocked);
  return course.modules.filter((m) => open.has(m.id));
}

/** Tahmini süre (sn): konuşma ~ 70 ms/karakter + 0.6 sn başlangıç, artı aralar. */
export function estimateSeconds(items: ListenItem[], rate = 1): number {
  let ms = 0;
  for (const it of items)
    for (const s of it.steps) ms += s.kind === 'pause' ? s.ms : (600 + s.text.length * 70) / rate;
  return Math.round(ms / 1000);
}
