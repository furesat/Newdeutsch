import { useMemo } from 'react';
import { useT, type MessageKey } from '@/i18n';
import { Card } from '@/components/ui/primitives';
import { useEvidenceStore } from '@/features/exercise/useEvidence';
import { learningMetrics, type LearningMetrics } from '@/lib/learningMetrics';
import type { SkillFamily } from '@/lib/evidence';

/** Öğrenme metrikleri (yerel, gizlilik öncelikli): ürün metriklerinden (XP/seri) ayrı. */
export function LearningMetricsCard({ metrics }: { metrics?: LearningMetrics }) {
  const { t, locale } = useT();
  const store = useEvidenceStore();
  const m = useMemo(() => metrics ?? learningMetrics(store), [metrics, store]);
  const pct = (r: number | null) => (r === null ? '–' : new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 }).format(r));
  const skills = Object.entries(m.bySkill) as [SkillFamily, { right: number; total: number }][];

  return (
    <section className="mb-5" aria-labelledby="lm-title">
      <h2 id="lm-title" className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">
        {t('lm.title')}
      </h2>
      <Card className="space-y-3 p-3">
        {m.answers === 0 && m.productions === 0 ? (
          <p className="text-sm text-muted">{t('lm.empty')}</p>
        ) : (
          <>
            <dl className="grid grid-cols-2 gap-2 text-sm">
              {(
                [
                  ['lm.firstTry', pct(m.firstTryRate)],
                  ['lm.help', pct(m.helpRate)],
                  ['lm.delayed', String(m.delayedSuccesses)],
                  ['lm.productions', String(m.productions)],
                  ['lm.days', String(m.activeDays)],
                ] as [MessageKey, string][]
              ).map(([k, v]) => (
                <div key={k} className="rounded-lg bg-surface-2 p-2">
                  <dt className="text-xs text-muted">{t(k)}</dt>
                  <dd className="text-lg font-extrabold">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-muted">{t('lm.answers', { n: m.answers })}</p>
            {skills.length > 0 && (
              <div>
                <h3 className="mb-1 text-xs font-semibold text-muted">{t('lm.bySkill')}</h3>
                <ul className="space-y-1 text-sm">
                  {skills.map(([skill, b]) => (
                    <li key={skill} className="flex justify-between gap-2">
                      <span>{t(`lm.skill.${skill}` as MessageKey)}</span>
                      <span className="tabular-nums text-muted">
                        {b.right} / {b.total}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
        <p className="text-xs text-muted">{t('lm.note')}</p>
      </Card>
    </section>
  );
}
