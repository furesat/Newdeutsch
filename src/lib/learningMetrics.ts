// Öğrenme metrikleri (audit P2-05): yalnızca cihazdaki kanıttan, son 30 gün. Ürün/katılım
// metrikleri (XP, seri, dakika) bundan ayrıdır; burada yalnızca öğrenmeye dair sinyaller var.
import type { EvidenceStore, SkillFamily } from './evidence';

export interface LearningMetrics {
  /** Nesnel cevap sayısı (öz değerlendirmeler hariç). */
  answers: number;
  /** İlk denemede, ipucusuz, nesnel cevaplarda doğruluk. */
  firstTryRate: number | null;
  /** Nesnel cevapların ne kadarında yardım (ipucu/tekrar dinleme) kullanıldı. */
  helpRate: number | null;
  /** Kendi yazdığı/söylediği ürün sayısı (öz değerlendirmeli). */
  productions: number;
  /** Daha önce doğru bildiği bir soruyu başka bir gün yine doğru bilme sayısı. */
  delayedSuccesses: number;
  /** Kanıt bulunan gün sayısı. */
  activeDays: number;
  bySkill: Partial<Record<SkillFamily, { right: number; total: number }>>;
}

export const METRICS_WINDOW_DAYS = 30;
const DAY = 86_400_000;
const dayOf = (t: number) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

export function learningMetrics(store: EvidenceStore, now: number = Date.now()): LearningMetrics {
  const from = now - METRICS_WINDOW_DAYS * DAY;
  const items = store.items.filter((e) => e.at >= from && e.at <= now);
  const objective = items.filter((e) => e.evaluation === 'objective' && e.correct !== undefined);
  const independent = objective.filter((e) => e.firstAttempt && e.assistance.length === 0);
  const bySkill: LearningMetrics['bySkill'] = {};
  for (const e of objective) {
    const b = (bySkill[e.skill] ??= { right: 0, total: 0 });
    b.total += 1;
    if (e.correct) b.right += 1;
  }
  // Delayed success: correct again on a later day than an earlier correct answer to the same item.
  const firstRight = new Map<string, number>();
  let delayed = 0;
  for (const e of [...objective].sort((a, b) => a.at - b.at)) {
    if (!e.correct) continue;
    const first = firstRight.get(e.activityId);
    if (first === undefined) firstRight.set(e.activityId, dayOf(e.at));
    else if (dayOf(e.at) > first) delayed += 1;
  }
  return {
    answers: objective.length,
    firstTryRate: independent.length ? independent.filter((e) => e.correct).length / independent.length : null,
    helpRate: objective.length ? objective.filter((e) => e.assistance.length > 0).length / objective.length : null,
    productions: items.filter((e) => e.strength === 'production').length,
    delayedSuccesses: delayed,
    activeDays: new Set(items.map((e) => dayOf(e.at))).size,
    bySkill,
  };
}
