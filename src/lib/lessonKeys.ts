import type { Lesson } from '@/types/content';

// Ders bloklarının kayıt anahtarı lessonId#step (yazma taslakları buna bağlı).
// 2026-10-25'te A1 m01–m09 ve A2 a2-m01–a2-m09 derslerinde "Pekiştirme" bloğu bir süre
// konuşma bloğunun hemen önündeydi; sonra dersin sonuna taşındı. O arada kaydedilen
// taslaklar bir adım ilerideki anahtarda durur.
const SHIFTED_MODULES = new Set([
  ...['01', '02', '03', '04', '05', '06', '07', '08', '09'].map((n) => `m${n}`),
  ...['01', '02', '03', '04', '05', '06', '07', '08', '09'].map((n) => `a2-m${n}`),
]);

const isPractice = (lesson: Lesson, i: number) => {
  const b = lesson.blocks[i];
  return b?.type === 'exercise' && !!b.title?.startsWith('Pekiştirme');
};

/** Bu adımın geçici düzendeki anahtarı (yoksa boş liste). */
export function legacyBlockKeys(moduleId: string, lesson: Lesson, step: number): string[] {
  const last = lesson.blocks.length - 1;
  if (!SHIFTED_MODULES.has(moduleId) || !isPractice(lesson, last)) return [];
  const speaking = lesson.blocks.findIndex((b) => b.type === 'speaking');
  if (speaking < 0 || step < speaking || step >= last) return [];
  // Güncel düzende step + 1 başka bir yazma görevine aitse onun taslağını alma.
  if (step + 1 < last && lesson.blocks[step + 1].type === 'task') return [];
  return [`${lesson.id}#${step + 1}`];
}
