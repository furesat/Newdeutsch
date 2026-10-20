// Hata Defteri transfer kontrolü (audit §5.6 / P2-02): düzeltilen sorunun aynısı öğretim
// etkinliğidir; aynı dersten FARKLI bir soru, konunun gerçekten oturup oturmadığını gösterir.
import { getLesson, getModule } from '@/content/course';
import type { Exercise } from '@/types/content';
import { mistakeId } from './mistakes';
import { mcSeed } from './mcShuffle';

export function transferItemFor(m: { id: string; item: Exercise | { kind: 'fix' }; ref?: string }, seed: number): { item: Exercise; ref: string } | null {
  if (!m.ref || m.item.kind === 'fix') return null;
  const lessonHit = getLesson(m.ref);
  const mod = lessonHit ? null : getModule(m.ref);
  const pool: Exercise[] = lessonHit
    ? lessonHit.lesson.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))
    : mod
      ? [...mod.test.items, ...mod.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : [])))]
      : [];
  const own = mistakeId(m.item as Exercise);
  const others = pool.filter((i) => mistakeId(i) !== own);
  if (!others.length) return null;
  const same = others.filter((i) => i.kind === m.item.kind);
  const list = same.length ? same : others;
  return { item: list[mcSeed(m.id, seed) % list.length], ref: m.ref };
}
