import { Briefcase, GraduationCap, Home, Layers, MapPin } from 'lucide-react';
import { useT, type MessageKey } from '@/i18n';
import { cn } from '@/lib/utils';
import { useCamUI } from '@/lib/camUI';
import { railMinutes, railWeights } from '@/lib/journey';
import { PROFESSION_CONTENT_READY, type ProfessionId } from '@/content/journey/options';
import type { JourneyProfile, JourneyRail } from '@/types/journey';

const RAILS: { key: JourneyRail; icon: typeof Layers; color: string }[] = [
  { key: 'core', icon: Layers, color: '#7C9CF2' },
  { key: 'exam', icon: GraduationCap, color: '#F2789A' },
  { key: 'work', icon: Briefcase, color: '#F4A97A' },
  { key: 'life', icon: Home, color: '#6CC4B8' },
];

function daysFromToday(date: string, today: Date): number {
  const [y, m, d] = date.split('-').map(Number);
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  return Math.round((new Date(y, m - 1, d).getTime() - start) / 86_400_000);
}

/** "Dein Weg" özeti (araştırma §9 son ekran): rota, seviye, sınav, tarihler, günlük ray dakikaları. */
export function DeinWeg({ journey, today = new Date() }: { journey: JourneyProfile; today?: Date }) {
  const { t } = useT();
  const cam = useCamUI();
  const { situation, weights } = railWeights(journey, today);
  const minutes = railMinutes(weights, journey.dailyGoalMinutes);
  const when = (date?: string) => {
    if (!date) return null;
    const n = daysFromToday(date, today);
    if (n < 0) return t('jr.in.past');
    if (n === 0) return t('jr.in.today');
    return n < 60 ? t('jr.in.days', { n }) : t('jr.in.months', { n: Math.round(n / 30) });
  };
  const route = [
    t('jr.turkey'),
    t(`jr.country.${journey.destinationCountry}` as MessageKey),
    journey.professionTrack &&
      [t(`jr.prof.${journey.professionTrack}` as MessageKey), journey.specialization && t(`jr.spec.${journey.specialization}` as MessageKey)]
        .filter(Boolean)
        .join(' · '),
  ].filter(Boolean);
  const facts = [
    { label: t('jr.now'), value: journey.currentLevel === 'A0' ? t('jr.level.A0') : journey.currentLevel },
    journey.targetLevel && { label: t('jr.target'), value: journey.targetLevel },
    journey.examId && { label: t('jr.examLabel'), value: `${t(`jr.exam.${journey.examId}` as MessageKey)}${journey.examDate ? ` · ${when(journey.examDate)}` : ''}` },
    journey.arrivalDate && { label: t('jr.arrival'), value: when(journey.arrivalDate)! },
    journey.workStartDate && { label: t('jr.workStart'), value: when(journey.workStartDate)! },
  ].filter((f): f is { label: string; value: string } => !!f);
  const noPack =
    !!journey.professionTrack &&
    journey.professionTrack !== 'student' &&
    !PROFESSION_CONTENT_READY.includes(journey.professionTrack as ProfessionId);

  return (
    <section className={cn('p-4', cam ? 'glass rounded-[26px]' : 'card')} aria-labelledby="dein-weg-title">
      <h2 id="dein-weg-title" lang="de" className="text-xl font-extrabold">
        {t('jr.title')}
      </h2>
      <p className="mt-1 flex items-start gap-1.5 text-[15px] font-semibold">
        <MapPin size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden />
        <span className="min-w-0">{route.join(' → ')}</span>
      </p>
      <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
        {facts.map((f) => (
          <div key={f.label} className="rounded-xl bg-bg/60 px-3 py-2">
            <dt className="text-xs text-muted">{f.label}</dt>
            <dd className="font-semibold">{f.value}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-4 text-[15px] font-bold">
        {t('jr.plan')} · {t('jr.minutes', { n: journey.dailyGoalMinutes })}
      </h3>
      <p className="text-sm text-muted">{t(`jr.sit.${situation}` as MessageKey)}</p>
      <ul className="mt-3 space-y-2">
        {RAILS.filter((r) => minutes[r.key] > 0).map((r) => (
          <li key={r.key} className="flex items-center gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg" style={{ color: r.color, background: `${r.color}22` }}>
              <r.icon size={16} aria-hidden />
            </span>
            <span className="w-32 shrink-0 text-sm font-semibold leading-tight">{t(`jr.rail.${r.key}` as MessageKey)}</span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-border" aria-hidden>
              <span className="block h-full rounded-full" style={{ width: `${weights[r.key]}%`, background: r.color }} />
            </span>
            <span className="w-14 shrink-0 text-right text-sm tabular-nums">{t('jr.minutes', { n: minutes[r.key] })}</span>
          </li>
        ))}
      </ul>
      {noPack && <p className="mt-3 text-sm text-muted">{t('jr.noPack')}</p>}
    </section>
  );
}
