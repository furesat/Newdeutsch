// Ders başı ısınma: yeni dersten önce, daha önce bitirilen derslerden birkaç kısa soru
// (aralıklı tekrar + karıştırma). Kendi dersi için kanıt sayılmaz; yalnızca hatırlama pratiği.
import type { Course, Exercise } from '@/types/content';
import { mcSeed, mulberry32 } from '@/lib/mcShuffle';

/** Isınmaya uygun türler: kısa ve mikrofonsuz. */
const WARMUP_KINDS = new Set<Exercise['kind']>(['fill', 'mc', 'tf', 'translate', 'order', 'spot', 'sort', 'match']);

function lessonItems(course: Course, lessonId: string): Exercise[] {
  for (const m of course.modules)
    for (const l of m.lessons)
      if (l.id === lessonId) return l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items.filter((i) => WARMUP_KINDS.has(i.kind) && !(i.kind === 'order' && i.audioText)) : []));
  return [];
}

/**
 * Bu dersten önce gelen ve tamamlanmış derslerden `n` soru seçer:
 * yarısı en son tamamlanan önceki dersten, kalanı daha eski derslerden (farklı derslerden).
 * Aynı gün aynı ders için aynı seçim (tohum: gün + ders).
 */
export function pickWarmup(course: Course, lessonId: string, completed: Record<string, boolean>, day: string, n = 3): Exercise[] {
  const order = course.modules.flatMap((m) => m.lessons.map((l) => l.id));
  const idx = order.indexOf(lessonId);
  if (idx <= 0) return [];
  const prior = order.slice(0, idx).filter((id) => completed[id]);
  if (!prior.length) return [];
  const rnd = mulberry32(mcSeed('warmup', lessonId, day));
  const pick = <T,>(xs: T[]): T | undefined => (xs.length ? xs[Math.floor(rnd() * xs.length)] : undefined);

  const out: Exercise[] = [];
  const recent = prior[prior.length - 1];
  const recentItems = [...lessonItems(course, recent)];
  const fromRecent = prior.length === 1 ? n : Math.ceil(n / 2);
  for (let i = 0; i < fromRecent && recentItems.length; i++) out.push(recentItems.splice(Math.floor(rnd() * recentItems.length), 1)[0]);

  const older = prior.slice(0, -1);
  const usedLessons = new Set<string>();
  for (let guard = 0; out.length < n && guard < 50 && older.length; guard++) {
    const free = older.filter((l) => !usedLessons.has(l));
    const lesson = pick(free.length ? free : older)!;
    usedLessons.add(lesson);
    const item = pick(lessonItems(course, lesson));
    if (item && !out.includes(item)) out.push(item);
  }
  return out.slice(0, n);
}
