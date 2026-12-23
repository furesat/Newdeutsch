// Öğretmen paneli (/eder/lehrer): ekipten herkesin dersleri ve test sonuçları. Erişimi veritabanı denetler
// (supabase/migrations/0007_team_teachers.sql); bu sayfa yalnız gelen özeti gösterir ve cihaza yazmaz.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Download, RefreshCw } from 'lucide-react';
import { Button, EmptyState, ProgressBar } from '@/components/ui/primitives';
import { useAppLang, useT } from '@/i18n';
import { DEPARTMENTS, HOTEL_NAMES, HOTELS, TEAM_HOME, useMembership, type Department, type Hotel } from '@/lib/teamAccess';
import { cn, daysBetween, todayStr } from '@/lib/utils';
import type { Course } from '@/types/content';
import { fillCopy, useTeamCopy } from './copy';
import { teamCourse } from './plan';
import { useTeacherCopy } from './teacherCopy';
import { activeIn, idle, lastDay, lessonsDone, lessonsIn, lessonTotal, loadOverview, passed, sortStudents, testRows, toCsv, type Overview, type OverviewError, type Sort, type Student } from './teacher';

/** Yüzde, dilin yazımıyla (tr %75, de 75 %); satır sonunda bölünmez. */
const usePct = () => {
  const { locale } = useT();
  return (n: number) => new Intl.NumberFormat(locale, { style: 'percent' }).format(n / 100).replace(/\s/g, '\u00A0');
};

const SORTS: Sort[] = ['name', 'progress', 'last'];

export default function TeacherPanel() {
  const c = useTeacherCopy();
  const dep = useTeamCopy().dep;
  const course = teamCourse(useAppLang());
  const member = useMembership();
  const { t } = useT();
  const pct = usePct();
  const [data, setData] = useState<Overview | OverviewError>();
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState<'person' | 'test'>('person');
  const [dept, setDept] = useState<Department | ''>('');
  const [hotel, setHotel] = useState<Hotel | ''>('');
  const [sort, setSort] = useState<Sort>('name');
  const today = todayStr();

  const load = useCallback(async () => {
    setBusy(true);
    const next = await loadOverview();
    // Yenileme başarısızsa eldeki liste durur.
    setData((old) => (next === 'error' && old && typeof old === 'object' ? old : next));
    setBusy(false);
  }, []);
  useEffect(() => void load(), [load]);

  const all = useMemo(() => (data && typeof data === 'object' ? data.students : []), [data]);
  const list = useMemo(() => sortStudents(all.filter((s) => (!dept || s.dept === dept) && (!hotel || s.hotel === hotel)), sort, course), [all, dept, hotel, sort, course]);

  const back = (
    <Link to={member ? TEAM_HOME : '/app'} className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-muted hover:text-text">
      <ArrowLeft size={18} aria-hidden /> {member ? c.backTeam : t('nav.home')}
    </Link>
  );

  if (!data)
    return (
      <div className="mx-auto max-w-4xl px-4 py-5">{back}<p role="status" className="mt-6 text-muted">{c.loading}</p></div>
    );
  if (typeof data === 'string')
    return (
      <div className="mx-auto max-w-4xl space-y-4 px-4 py-5">
        {back}
        <h1 className="text-2xl font-extrabold">{c[data]}</h1>
        <p className="text-muted">{c[`${data}Text`]}</p>
        {data === 'error' && <Button onClick={() => void load()} disabled={busy}>{c.retry}</Button>}
      </div>
    );

  const results = list.flatMap((s) => [...s.tests.values()].map((x) => x.best));
  const stats: [string, string | number][] = [
    [c.people, list.length],
    [c.active, list.filter((s) => !idle(s, today)).length],
    [c.passed, list.reduce((n, s) => n + passed(s, course), 0)],
    [c.average, results.length ? pct(results.reduce((a, b) => a + b, 0) / results.length) : '–'],
  ];

  function download() {
    const csv = toCsv(list, course, { name: c.csvName, hotel: c.hotelCol, dept: c.dept, lessons: c.csvLessons, last: c.csvLast, test: c.csvTest }, dep);
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `eder-team-${today}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-5">
      {back}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">{c.title}</h1>
          <p className="mt-1 font-semibold">{data.scope === 'all' ? c.allHotels : HOTEL_NAMES[data.scope]}</p>
          <p className="text-muted">{c.text}</p>
        </div>
        <Button variant="secondary" onClick={() => void load()} disabled={busy}><RefreshCw size={16} className={cn(busy && 'animate-spin')} aria-hidden /> {c.refresh}</Button>
      </header>

      {data.waiting > 0 && <p className="card px-4 py-3">{fillCopy(c.waiting, { n: data.waiting })}</p>}

      {!all.length ? (
        <EmptyState title={c.empty} desc={c.emptyText} />
      ) : (
        <>
          <dl className="card grid grid-cols-2 gap-x-4 gap-y-4 p-4 sm:grid-cols-4">
            {stats.map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="text-sm leading-snug text-muted">{label}</dt>
                <dd className="text-2xl font-extrabold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex gap-2" role="group" aria-label={c.view}>
            {([['person', c.byPerson], ['test', c.byTest]] as const).map(([v, label]) => (
              <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={cn('min-h-[44px] flex-1 rounded-full border px-4 font-semibold sm:flex-none sm:px-8', view === v ? 'border-text bg-text text-bg' : 'border-border bg-surface text-text')}>
                {label}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {data.scope === 'all' && <Pick label={c.hotelCol} value={hotel} onChange={(v) => setHotel(v as Hotel | '')} options={[['', c.allHotels], ...HOTELS.map((h) => [h, HOTEL_NAMES[h]] as [string, string])]} />}
            <Pick label={c.dept} value={dept} onChange={(v) => setDept(v as Department | '')} options={[['', c.allDepts], ...DEPARTMENTS.map((d) => [d, dep[d]] as [string, string])]} />
            {view === 'person' && <Pick label={c.sort} value={sort} onChange={(v) => setSort(v as Sort)} options={SORTS.map((s) => [s, c[`sort_${s}`]])} />}
          </div>

          {!list.length ? (
            <p className="text-muted">{c.noneInDept}</p>
          ) : view === 'person' ? (
            <ul className="space-y-3">
              {list.map((s) => <li key={s.key}><Person s={s} course={course} tags={[data.scope === 'all' ? (s.hotel ? HOTEL_NAMES[s.hotel] : c.noHotel) : '', s.dept ? dep[s.dept] : ''].filter(Boolean).join(' · ')} today={today} /></li>)}
            </ul>
          ) : (
            <ul className="card divide-y divide-border p-0">
              {testRows(list, course).map((r) => (
                <li key={r.order} className="space-y-1.5 px-4 py-3">
                  <h2 className="font-bold leading-snug">{course.modules.find((m) => m.order === r.order)!.title}</h2>
                  <p className="text-sm text-muted">
                    {fillCopy(c.taken, { n: r.taken, total: list.length })}
                    {r.average !== undefined && ` · ${fillCopy(c.passedN, { n: r.passed })} · ${fillCopy(c.avg, { n: pct(r.average) })}`}
                  </p>
                  {r.below.length > 0 && <p className="text-sm">{fillCopy(c.below, { names: r.below.map((s) => `${s.name} (${pct(s.tests.get(r.order)!.best)})`).join(', ') })}</p>}
                </li>
              ))}
            </ul>
          )}

          {list.length > 0 && <Button variant="secondary" onClick={download}><Download size={16} aria-hidden /> {c.csv}</Button>}
          <p className="text-sm text-muted">{fillCopy(c.note, { n: pct(course.modules[0].test.passScore) })}</p>
        </>
      )}
    </div>
  );
}

function Pick({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-semibold">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="min-h-[44px] w-full rounded-xl border border-border bg-surface px-3 text-base text-text">
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

function Person({ s, course, tags, today }: { s: Student; course: Course; tags: string; today: string }) {
  const c = useTeacherCopy();
  const { locale } = useT();
  const pct = usePct();
  const total = lessonTotal(course);
  const done = lessonsDone(s, course);
  const last = lastDay(s);
  const day = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
  const ago = !last ? c.never : last >= today ? c.today : daysBetween(last, today) === 1 ? c.yesterday : fillCopy(c.daysAgo, { n: daysBetween(last, today) });
  const synced = new Date(s.synced);
  return (
    <details className="card group p-0">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1 space-y-1.5">
          <span className="flex flex-wrap items-baseline gap-x-2">
            <span className="break-words text-lg font-bold leading-snug">{s.name}</span>
            {tags && <span className="text-sm text-muted">{tags}</span>}
          </span>
          <ProgressBar value={(done / total) * 100} label={fillCopy(c.lessons, { done, total })} />
          <span className="block text-sm text-muted">{fillCopy(c.lessons, { done, total })} · {fillCopy(c.tests, { done: passed(s, course), total: course.modules.length })}</span>
          <span className={cn('block text-sm', idle(s, today) ? 'font-semibold text-text' : 'text-muted')}>{fillCopy(c.last, { d: ago })}{last && idle(s, today) ? ` · ${c.idle}` : ''}</span>
        </span>
        <ChevronDown size={18} className="shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="space-y-3 border-t border-border px-4 py-3">
        <p className="text-sm">{fillCopy(c.days14, { n: activeIn(s, today, 14) })}{Number.isNaN(synced.getTime()) ? '' : ` ${fillCopy(c.synced, { d: synced.toLocaleString(locale, { dateStyle: 'medium', timeStyle: 'short' }) })}`}</p>
        <table className="w-full text-left text-sm">
          <thead className="text-muted">
            <tr><th scope="col" className="py-1 pr-2 font-semibold">{c.module}</th><th scope="col" className="py-1 pr-2 font-semibold">{c.lessonCol}</th><th scope="col" className="py-1 font-semibold">{c.csvTest}</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {course.modules.map((m) => {
              const r = s.tests.get(m.order);
              return (
                <tr key={m.id} className="align-top">
                  <th scope="row" className="py-2 pr-2 font-semibold leading-snug">{m.title}</th>
                  <td className="whitespace-nowrap py-2 pr-2 tabular-nums">{lessonsIn(s, course, m.order)}/{m.lessons.length}</td>
                  <td className="py-2">
                    {!r ? <span className="text-muted">{c.notTaken}</span> : (
                      <>
                        <span className="font-bold tabular-nums">{pct(r.best)}</span> <span className={r.best >= m.test.passScore ? 'text-teal' : 'text-danger'}>{r.best >= m.test.passScore ? c.passedMark : c.failedMark}</span>
                        {r.date && <span className="block text-muted">{c.lastTry}: {pct(r.last ?? r.best)}, {day(r.date)}{r.tries && r.tries > 1 ? `, ${fillCopy(c.tries, { n: r.tries })}` : ''}</span>}
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </details>
  );
}
