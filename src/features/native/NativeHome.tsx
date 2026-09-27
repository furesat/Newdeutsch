// iOS uygulamasının "Bugün" ekranı (Cam tasarımı + Fitness halkaları). Web Dashboard'u değişmez.
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { BookOpen, Flame, Mic } from 'lucide-react';
import { ActivityRings, RING_COLORS } from '@/components/ui/ActivityRings';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { getAttemptsSince } from '@/lib/db';
import { ringValues, todayCounts, SPEAK_GOAL_MIN, LESSON_GOAL } from '@/lib/dailyActivity';
import { useStore } from '@/store/useStore';
import { CompactTitleBar } from '@/features/native/CompactTitleBar';
import { DachSkyline } from '@/components/ui/Landmarks';

export interface NativeHomeProps {
  dueCount: number; // -1 = yükleniyor
  next?: { title: string; sub: string; to: string };
  line: { de: string; tr: string; label: string };
}

function greeting(h: number): string {
  if (h < 11) return 'Guten Morgen';
  if (h < 18) return 'Guten Tag';
  return 'Guten Abend';
}

function startOfToday(): number {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function NativeHome({ dueCount, next, line }: NativeHomeProps) {
  const progress = useStore((s) => s.progress);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const speakMs = useLiveQuery(
    async () => (await getAttemptsSince(startOfToday())).reduce((sum, a) => sum + (a.durationMs || 0), 0),
    [activeProfileId],
    0,
  );

  const now = new Date();
  const { reviews, lessons } = todayCounts(progress.today, now);
  const due = Math.max(0, dueCount);
  const speakMin = speakMs / 60_000;
  const rings = ringValues({ reviews, due, lessons, speakMin });
  const date = now.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' });

  const cta =
    due > 0
      ? { to: '/review', label: `${due} kartı tekrarla` }
      : speakMin < SPEAK_GOAL_MIN
        ? { to: '/sprechen', label: 'Sprechen’e başla' }
        : next
          ? { to: next.to, label: 'Derse devam et' }
          : { to: '/curriculum', label: 'Müfredata göz at' };

  const legend = [
    { label: 'Tekrar', color: RING_COLORS.review, value: dueCount === -1 ? '…' : due + reviews === 0 ? 'Kart yok' : `${reviews} / ${reviews + due} kart` },
    { label: 'Ders', color: RING_COLORS.lesson, value: `${Math.min(lessons, LESSON_GOAL)} / ${LESSON_GOAL}` },
    { label: 'Sprechen', color: RING_COLORS.speak, value: `${Math.floor(speakMin)} / ${SPEAK_GOAL_MIN} dk` },
  ];

  return (
    <div className="space-y-4 px-5 pb-6 pt-6 lg:mx-auto lg:max-w-2xl">
      <CompactTitleBar title={greeting(now.getHours())} targetRef={titleRef} />
      <header className="flex items-center justify-between">
        <div>
          <p className="text-[15px] capitalize text-muted">{date}</p>
          <h1 ref={titleRef} className="text-[34px] font-bold leading-10 tracking-tight">{greeting(now.getHours())}</h1>
        </div>
        <span className="glass flex h-9 items-center gap-1.5 rounded-full px-3 text-[15px] font-semibold" aria-label={`${progress.streakDays} günlük seri`}>
          <Flame size={15} className="flame text-warn" fill="currentColor" /> {progress.streakDays}
        </span>
      </header>

      <section className="glass rounded-[30px] p-5" aria-label="Bugünün halkaları">
        <div className="flex items-center gap-5">
          <ActivityRings
            values={rings}
            label={`Tekrar yüzde ${Math.round(rings.review * 100)}, ders yüzde ${Math.round(rings.lesson * 100)}, Sprechen yüzde ${Math.round(rings.speak * 100)}`}
          />
          <dl className="flex-1 space-y-2.5">
            {legend.map((l) => (
              <div key={l.label}>
                <dt className="flex items-center gap-1.5 text-[13px] font-semibold text-muted">
                  <span className="h-2 w-2 rounded-full" style={{ background: l.color }} aria-hidden />
                  {l.label}
                </dt>
                <dd className="text-[17px] font-semibold">{l.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Link
          to={cta.to}
          className="cta-pill mt-4 flex h-[50px] items-center justify-center rounded-full text-[17px] font-bold"
        >
          {cta.label}
        </Link>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <Link to={next?.to ?? '/curriculum'} className="glass flex min-h-[112px] flex-col justify-between rounded-[26px] p-4">
          <BookOpen size={24} aria-hidden />
          <span>
            <span className="block text-[13px] text-muted">{next ? 'Devam et' : 'Müfredat'}</span>
            <span className="line-clamp-2 block text-[17px] font-semibold leading-tight">{next?.title ?? 'Tüm dersler bitti'}</span>
          </span>
        </Link>
        <Link to="/sprechen" className="glass flex min-h-[112px] flex-col justify-between rounded-[26px] p-4">
          <Mic size={24} aria-hidden />
          <span>
            <span className="block text-[13px] text-muted">Sprechen</span>
            <span className="block text-[17px] font-semibold leading-tight">5 / 15 / 30 dk</span>
          </span>
        </Link>
      </div>

      <section className="glass flex items-center gap-3.5 rounded-[26px] p-4">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] text-muted">{line.label}</p>
          <p className="text-[18px] font-semibold leading-snug">{line.de}</p>
          <p className="text-[14px] text-muted">{line.tr}</p>
        </div>
        <SpeakButton text={line.de} size={22} />
      </section>
      <footer className="flex flex-col items-center gap-1 pt-4" aria-label="Berlin, Wien, Zermatt">
        <DachSkyline className="h-12 w-auto opacity-70" />
        <p lang="de" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Berlin · Wien · Zermatt</p>
      </footer>
    </div>
  );
}
