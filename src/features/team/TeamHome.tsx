// Personel ana sayfası (/eder): sıradaki ders, günün cümlesi, hızlı arama, bölümler, lehçe turu, acil numaralar.
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { countDue } from '@/lib/db';
import { ArrowRight, Check, ChevronRight, Ear, Images, Map as MapIcon, Phone, RefreshCw, Search } from 'lucide-react';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { SceneImage } from '@/components/ui/SceneImage';
import { Button, ProgressBar } from '@/components/ui/primitives';
import { lessonImage } from '@/lib/scenes';
import { useStore } from '@/store/useStore';
import { todayStr, cn } from '@/lib/utils';
import { randomSeed } from '@/lib/mcShuffle';
import { onSyncStatus, syncNow, type SyncStatus } from '@/lib/sync';
import { DEPARTMENTS, HOTEL_NAMES, HOTELS, pendingJoin, saveMembership, useMembership, type Department, type Hotel } from '@/lib/teamAccess';
import type { CourseLang } from '@/types/progress';
import { fillCopy, useTeamCopy } from './copy';
import { LasEdersLogo } from './LasEdersLogo';
import { usePicCopy } from './picturesCopy';
import { TeacherCard } from './TeacherCard';
import { VideoMark, VideoShelf } from '@/features/lesson/VideoShelf';
import { useTeacherCopy } from './teacherCopy';
import { VillageScene } from './VillageScene';
import { ARRIVAL, AT_VOICE, BASICS, PLACE, TALK, dialectQuestion, doneCount, jobModules, moduleByOrder, nextLesson, otherModules, pendingTest, phrases, searchPhrases, sentenceOfDay, teamCourse, testPassed } from './plan';

const SOS = ['144', '122', '133', '140'] as const;

export default function TeamHome() {
  const c = useTeamCopy();
  const pics = usePicCopy();
  const { seen, seenStop, hotel: hotelLabel } = useTeacherCopy();
  const courseLang = useStore((s) => s.settings.courseLang);
  const completed = useStore((s) => s.progress.completedLessons);
  const name = useStore((s) => (s.settings.profiles.find((p) => p.id === s.settings.activeProfileId) ?? s.settings.profiles[0])?.name ?? '');
  const scores = useStore((s) => s.progress.quizScores);
  const membership = useMembership();
  const dept = membership?.dept ?? 'reception';
  const basics = membership?.basics ?? true;
  useEffect(() => pendingJoin.clear(), []);
  const course = teamCourse(courseLang);
  const next = nextLesson(course, dept, completed, basics);
  const pending = pendingTest(course, dept, completed, scores, basics);
  const done = course.modules.reduce((n, m) => n + doneCount(m, completed), 0);
  const total = course.modules.reduce((n, m) => n + m.lessons.length, 0);
  const day = useMemo(() => sentenceOfDay(course, dept, todayStr()), [course, dept]);

  const list = (orders: number[]) => (
    <ul className="card divide-y divide-border overflow-hidden p-0">
      {orders.map((n) => {
        const m = moduleByOrder(course, n);
        const k = doneCount(m, completed);
        return (
          <li key={m.id}>
            <Link to={`/module/${m.id}`} className="flex min-h-[60px] items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-2">
              <SceneImage src={lessonImage(m.lessons[0].id, true)} className="h-14 w-14 shrink-0 rounded-2xl" />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold leading-snug">{m.title}</span>
                {m.titleDe !== m.title && <span className="block text-sm text-muted" lang="de">{m.titleDe}</span>}
                <VideoMark lessons={m.lessons} className="mt-1" />
                {k === m.lessons.length && !testPassed(m, scores) && <span className="mt-1 block text-sm font-semibold text-primary">{c.testOpen}</span>}
              </span>
              {k === m.lessons.length ? (
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal text-white"><Check size={14} strokeWidth={3} aria-label={fillCopy(c.lessons, { done: k, total: k })} /></span>
              ) : (
                <span className="shrink-0 text-sm tabular-nums text-muted">{fillCopy(c.lessons, { done: k, total: m.lessons.length })}</span>
              )}
              <ChevronRight size={18} className="shrink-0 text-muted" aria-hidden />
            </Link>
          </li>
        );
      })}
    </ul>
  );

  const baseSection = (
    <section aria-labelledby="team-base" className="space-y-3">
      <h2 id="team-base" className="text-lg font-bold">{c.group_base}</h2>
      {list(BASICS)}
    </section>
  );
  // Oyunlar ve Gramer Bankası yalnız Türkçe açıklamalıdır.
  const turkish = (courseLang ?? 'tr') === 'tr';
  const more: [string, string][] = [['/curriculum', c.course], ['/review', c.review], ['/artikel', c.articles], ['/unterwegs', c.listen], ...(turkish ? [['/spiele', c.games], ['/grammar', c.grammar]] as [string, string][] : [])];

  return (
    <div className="mx-auto max-w-3xl pb-8">
      <header className="relative overflow-hidden text-white lg:mt-5 lg:rounded-3xl">
        <VillageScene className="h-60 w-full sm:h-72" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 bg-gradient-to-b from-[#0b1a2e]/85 to-transparent px-5 pb-12 pt-6">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white/85">{c.name}</p>
            <h1 className="mt-1 break-words text-3xl font-extrabold tracking-tight">{fillCopy(c.hello, { name })}</h1>
          </div>
          <LasEdersLogo size={92} />
        </div>
      </header>

      <div className="space-y-8 px-4 pt-4">
        {membership && !(membership.share && membership.hotel) && <SeenNotice hotel={membership.hotel} onOk={(hotel) => saveMembership(dept, basics, { share: true, hotel })} />}
        <Link to="/eder?info=1" className="block text-sm font-semibold text-primary underline-offset-4 hover:underline">{c.presentation}</Link>
        <TeacherCard />
        <section className="card space-y-4 p-5" aria-label={c.next}>
          {next ? (
            <>
              <div>
                <p className="text-sm font-semibold text-muted">{c.next}</p>
                <h2 className="mt-0.5 text-xl font-bold">{next.lesson.title}</h2>
                <p className="mt-1 text-muted">{next.lesson.canDo}</p>
              </div>
              <Link to={`/lesson/${next.lesson.id}`} className="btn-primary btn-lg w-full">{done ? c.goOn : c.start} <ArrowRight size={18} aria-hidden /></Link>
            </>
          ) : (
            <>
              <p className="font-semibold">{c.allDone}</p>
              <Link to="/review" className="btn-primary btn-lg w-full">{c.review}</Link>
            </>
          )}
          {pending && (
            <Link to={`/module/${pending.id}?test=1`} className="btn-secondary h-auto w-full py-3 text-center leading-snug">{fillCopy(c.testDo, { m: pending.title })}</Link>
          )}
          <div className="space-y-1.5">
            <ProgressBar value={(done / total) * 100} label={fillCopy(c.progress, { done, total })} />
            <p className="text-sm text-muted">{fillCopy(c.progress, { done, total })}</p>
            <SaveState />
          </div>
        </section>

        <VideoShelf team />

        <DueCards />

        <Link to="/eder/bilder" className="card flex items-center gap-3 px-4 py-3">
          <Images size={20} className="shrink-0 text-primary" aria-hidden />
          <span className="min-w-0 flex-1"><span className="block font-semibold">{pics.title}</span><span className="block text-sm text-muted">{pics.text}</span></span>
          <ChevronRight size={18} className="shrink-0 text-muted" aria-hidden />
        </Link>

        <Link to="/eder/ort" className="card flex items-center gap-3 px-4 py-3">
          <MapIcon size={20} className="shrink-0 text-primary" aria-hidden />
          <span className="min-w-0 flex-1"><span className="block font-semibold">{c.guide}</span><span className="block text-sm text-muted">{c.guideText}</span></span>
          <ChevronRight size={18} className="shrink-0 text-muted" aria-hidden />
        </Link>

        {done > 0 && (
          <Link to="/eder/hoeren" className="card flex items-center gap-3 px-4 py-3">
            <Ear size={20} className="shrink-0 text-primary" aria-hidden />
            <span className="min-w-0 flex-1"><span className="block font-semibold">{c.ear}</span><span className="block text-sm text-muted">{c.earText}</span></span>
            <ChevronRight size={18} className="shrink-0 text-muted" aria-hidden />
          </Link>
        )}

        <section aria-labelledby="team-day">
          <h2 id="team-day" className="mb-2 text-lg font-bold">{c.today}</h2>
          <div className="flex items-start gap-2">
            <SpeakButton text={day.de} size={22} className="mt-0.5" />
            <p><span className="block text-lg font-semibold leading-snug" lang="de">{day.de}</span><span className="text-muted">{day.tr}</span></p>
          </div>
        </section>

        <Finder lang={courseLang} dept={dept} />

        {basics && baseSection}

        <section aria-labelledby="team-job" className="space-y-3">
          <h2 id="team-job" className="text-lg font-bold">{c.group_job}</h2>
          <Pills items={DEPARTMENTS} value={dept} label={c.dept} names={c.dep} onPick={(d) => saveMembership(d, basics)} />
          {list(jobModules(dept))}
        </section>

        <section aria-labelledby="team-arrival" className="space-y-3">
          <h2 id="team-arrival" className="text-lg font-bold">{c.group_arrival}</h2>
          {list(ARRIVAL)}
        </section>

        <section aria-labelledby="team-place" className="space-y-3">
          <h2 id="team-place" className="text-lg font-bold">{c.group_place}</h2>
          {list(PLACE)}
        </section>

        <section aria-labelledby="team-talk" className="space-y-3">
          <h2 id="team-talk" className="text-lg font-bold">{c.group_talk}</h2>
          <DialectRound lang={courseLang} />
          {list(TALK)}
        </section>

        <section aria-labelledby="team-others" className="space-y-3">
          <h2 id="team-others" className="text-lg font-bold">{c.others}</h2>
          {list(otherModules(dept))}
        </section>

        {!basics && baseSection}

        <section aria-labelledby="team-sos" className="space-y-3">
          <h2 id="team-sos" className="text-lg font-bold">{c.sos}</h2>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SOS.map((n) => (
              <li key={n}>
                <a href={`tel:${n}`} className="card flex min-h-[64px] items-center gap-3 p-3">
                  <Phone size={18} className="shrink-0 text-danger" aria-hidden />
                  <span><span className="block text-lg font-extrabold leading-tight tabular-nums">{n}</span><span className="text-sm text-muted">{c[`sos${n}`]}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="team-more" className="space-y-3">
          <div><h2 id="team-more" className="text-lg font-bold">{c.more}</h2><p className="text-muted">{c.moreText}</p></div>
          <ul className="flex flex-wrap gap-2">
            {more.map(([to, label]) => (
              <li key={to}><Link to={to} className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface px-4 font-semibold hover:border-primary/60">{label}</Link></li>
            ))}
          </ul>
        </section>

        <p className="text-sm text-muted">{c.source}</p>
        {membership?.share && membership.hotel && (
          <div className="space-y-2">
            <p className="text-sm font-semibold">{hotelLabel}</p>
            <HotelPicker value={membership.hotel} label={hotelLabel} onPick={(hotel) => saveMembership(dept, basics, { hotel })} />
            <p className="text-sm text-muted">{seen}</p>
            <button type="button" className="min-h-[44px] text-sm font-semibold text-muted underline underline-offset-4" onClick={() => saveMembership(dept, basics, { share: false })}>{seenStop}</button>
          </div>
        )}
      </div>
    </div>
  );
}

/** Oteli ya da onayı eksik olan (panelden önce katılan ya da onayını geri alan) çalışan: önce otelini seçer, neyin görüneceğini okur. */
function SeenNotice({ hotel, onOk }: { hotel?: Hotel; onOk: (h: Hotel) => void }) {
  const c = useTeacherCopy();
  const [pick, setPick] = useState(hotel);
  return (
    <section className="card space-y-3 p-4" aria-labelledby="team-seen">
      <h2 id="team-seen" className="font-bold">{c.seenTitle}</h2>
      <p className="text-sm font-semibold">{c.hotel}</p>
      <HotelPicker value={pick} label={c.hotel} onPick={setPick} />
      <p>{c.seen}</p>
      <Button variant="secondary" disabled={!pick} onClick={() => pick && onOk(pick)}>{c.seenOk}</Button>
    </section>
  );
}

/** Günü gelen tekrar kartları: ders bitince en çok unutulan yer burasıdır. */
function DueCards() {
  const c = useTeamCopy();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const due = useLiveQuery(() => countDue(), [profileId], 0) ?? 0;
  if (!due) return null;
  return (
    <Link to="/review" className="card flex items-center gap-3 px-4 py-3">
      <RefreshCw size={20} className="shrink-0 text-primary" aria-hidden />
      <span className="min-w-0 flex-1"><span className="block font-semibold">{fillCopy(c.due, { n: due })}</span><span className="block text-sm text-muted">{c.dueText}</span></span>
      <ChevronRight size={18} className="shrink-0 text-muted" aria-hidden />
    </Link>
  );
}

/** İlerleme hesaba yazıldı mı? Yazılamadıysa açıkça söyler ve elle denetir. */
function SaveState() {
  const c = useTeamCopy();
  const [s, setS] = useState<SyncStatus>('disabled');
  useEffect(() => onSyncStatus(setS), []);
  if (s === 'disabled') return null;
  if (s === 'idle' || s === 'syncing') return <p className="text-sm text-muted" role="status">{s === 'idle' ? c.saved : c.saving}</p>;
  return (
    <div className="space-y-2 rounded-xl bg-danger/10 p-3" role="alert">
      <p className="text-sm font-semibold">{c.unsaved}</p>
      <Button variant="secondary" onClick={() => void syncNow()}>{c.saveNow}</Button>
    </div>
  );
}

function Pills<T extends string>({ items, value, label, names, onPick }: { items: readonly T[]; value?: T; label: string; names: Record<T, string>; onPick: (d: T) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {items.map((d) => (
        <button
          key={d}
          type="button"
          aria-pressed={value === d}
          onClick={() => onPick(d)}
          className={cn('min-h-[44px] rounded-full border px-4 text-sm font-semibold', value === d ? 'border-text bg-text text-bg' : 'border-border bg-surface text-text')}
        >
          {names[d]}
        </button>
      ))}
    </div>
  );
}
const HotelPicker = (p: { value?: Hotel; label: string; onPick: (h: Hotel) => void }) => <Pills items={HOTELS} names={HOTEL_NAMES} {...p} />;

function Finder({ lang, dept }: { lang: CourseLang | undefined; dept: Department }) {
  const c = useTeamCopy();
  const [q, setQ] = useState('');
  const all = useMemo(() => phrases(teamCourse(lang)), [lang]);
  const hits = useMemo(() => searchPhrases(all, q, dept), [all, q, dept]);
  return (
    <section aria-labelledby="team-find" className="space-y-3">
      <div><h2 id="team-find" className="text-lg font-bold">{c.find}</h2><p className="text-muted">{c.findHint}</p></div>
      <label className="relative block">
        <span className="sr-only">{c.findLabel}</span>
        <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="h-12 w-full rounded-xl border border-border bg-surface pl-11 pr-3 text-base text-text outline-none focus-visible:ring-2 focus-visible:ring-primary"
        />
      </label>
      <div aria-live="polite">
        {q.trim().length > 1 &&
          (hits.length ? (
            <ul className="card divide-y divide-border p-0">
              {hits.map((p) => (
                <li key={p.de} className="flex items-start gap-2 px-3 py-2.5">
                  <SpeakButton text={p.de} />
                  <p className="min-w-0 pt-0.5"><span className="block font-semibold leading-snug" lang="de">{p.de}</span><span className="text-sm text-muted">{p.tr}</span></p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">{c.none}</p>
          ))}
      </div>
    </section>
  );
}

function DialectRound({ lang }: { lang: CourseLang | undefined }) {
  const c = useTeamCopy();
  const [seed, setSeed] = useState(randomSeed);
  const [picked, setPicked] = useState<string | null>(null);
  const q = useMemo(() => dialectQuestion(teamCourse(lang), seed), [lang, seed]);
  return (
    <div className="card space-y-4 p-5">
      <div>
        <p className="text-sm font-semibold text-muted">{c.dialect}</p>
        <p className="mt-1 flex items-center gap-2 text-2xl font-extrabold"><span lang="de-AT">{q.de}</span><SpeakButton text={q.de} voice={AT_VOICE} size={22} /></p>
      </div>
      <div className="grid gap-2">
        {q.options.map((o) => {
          const right = picked !== null && o === q.answer;
          const wrong = picked === o && o !== q.answer;
          return (
            <button
              key={o}
              type="button"
              disabled={picked !== null}
              onClick={() => setPicked(o)}
              className={cn('min-h-[48px] rounded-xl border px-4 py-2 text-left font-semibold', right ? 'border-teal bg-teal/15' : wrong ? 'border-danger bg-danger/10' : 'border-border bg-surface')}
            >
              {o}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {picked !== null && (
          <div className="space-y-3">
            <p><span className="font-bold">{picked === q.answer ? c.right : fillCopy(c.wrongAnswer, { a: q.answer })}</span>{q.standard && <span className="block text-muted" lang="de">Hochdeutsch: {q.standard}</span>}</p>
            <Button variant="secondary" onClick={() => { setSeed(randomSeed()); setPicked(null); }}>{c.another}</Button>
          </div>
        )}
      </div>
    </div>
  );
}
