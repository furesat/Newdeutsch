// Beceri kanıtı rozeti: "ders işlendi" ile "beceri gösterildi" ayrı (audit P0-05).
// Durum her zaman yazıyla verilir; renk yalnızca destekler.
import { useT, type MessageKey } from '@/i18n';
import type { MasterySummary } from '@/lib/evidence';
import { cn } from '@/lib/utils';

const DOT: Record<MasterySummary['status'], string> = {
  'not-assessed': 'bg-muted/50',
  practising: 'bg-warn',
  provisional: 'bg-info',
  demonstrated: 'bg-teal',
  'review-due': 'bg-primary',
};

export function SkillStatus({ summary, className, detail = false }: { summary: MasterySummary; className?: string; detail?: boolean }) {
  const { t } = useT();
  return (
    <span className={cn('inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[12px] text-muted', className)}>
      <span className={cn('h-2 w-2 shrink-0 rounded-full', DOT[summary.status])} aria-hidden />
      <span>
        {t('ev.skill')} <strong className="font-semibold text-text">{t(`ev.status.${summary.status}` as MessageKey)}</strong>
      </span>
      {detail && summary.assessedItems > 0 && (
        <span>· {t('ev.counts', { n: summary.independentCorrect, m: summary.assessedItems, q: t(`ev.quality.${summary.quality}` as MessageKey) })}</span>
      )}
    </span>
  );
}
