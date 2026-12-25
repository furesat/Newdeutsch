// Maria Alm rehberi (/eder/ort): ilk günler, otobüs hattı, gondollar, adresler. İçerik: src/content/team/guide.ts.
import { useState, type ReactNode } from 'react';
import { LasEdersLogo } from './LasEdersLogo';
import { Link } from 'react-router-dom';
import { ArrowLeft, CableCar, ExternalLink, MapPin, Phone } from 'lucide-react';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { useStore } from '@/store/useStore';
import { TEAM_HOME } from '@/lib/teamAccess';
import { cn } from '@/lib/utils';
import { BUSES, BUS_SAY, BUS_TIP, FIRST, FIRST_SAY, g, GUIDE_DATE, HEALTH, HOUSES, LIFE, LIFTS, LIFT_FACT, LIFT_SAY, LINKS, mapUrl, PLACES, PLACE_SAY, sayText, STOPS, TRIPS, WORK, type Fact, type G, type Say } from '@/content/team/guide';
import { fillCopy, useTeamCopy } from './copy';

export default function PlaceGuide() {
  const c = useTeamCopy();
  const lang = useStore((s) => s.settings.courseLang) ?? 'tr';
  const x = (t: G) => g(t, lang);
  const profile = useStore((s) => s.settings.activeProfileId);
  const facts = (list: (Fact & { when?: G })[]) => (
    <ul className="card divide-y divide-border p-0">
      {list.map((f) => (
        <li key={f.title[3]} className="space-y-0.5 px-4 py-3">
          <h3 className="font-bold">{x(f.title)}</h3>
          {f.when && <p className="text-sm font-semibold text-muted">{x(f.when)}</p>}
          <p>{x(f.text)}</p>
          {f.web && <Out href={f.web} label={`${c.guideWeb}: ${x(f.title)}`}>{c.guideWeb}</Out>}
        </li>
      ))}
    </ul>
  );
  const says = (list: Say[]) => (
    <div>
      <h3 className="text-sm font-semibold text-muted">{c.guideSay}</h3>
      <ul>
        {list.map((s) => (
          <li key={s.de} className="flex items-start gap-2 py-1.5">
            <SpeakButton text={s.de} label={`${c.earPlay}: ${s.de}`} />
            <p className="min-w-0 pt-0.5"><span className="block font-semibold leading-snug" lang="de">{s.de}</span><span className="text-sm text-muted">{sayText(s, lang)}</span></p>
          </li>
        ))}
      </ul>
    </div>
  );
  const sections: [string, string, ReactNode][] = [
    ['first', c.guideFirst, (
      <>
        <FirstSteps key={profile} profile={profile} x={x} />
        {says(FIRST_SAY)}
      </>
    )],
    ['houses', c.guideHouses, facts(HOUSES)],
    ['work', c.guideWork, facts(WORK)],
    ['life', c.guideLife, facts(LIFE)],
    ['bus', c.guideBus, (
      <>
        <ol className="card p-4" aria-label={c.guideLine}>
          {STOPS.map((s, i) => (
            <li key={s.name} className={cn('relative pl-9', i < STOPS.length - 1 && 'pb-4')}>
              {i < STOPS.length - 1 && <span aria-hidden className="absolute bottom-0 left-[11px] top-3 w-0.5 bg-primary/40" />}
              <span aria-hidden className={cn('absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full border-2 border-primary', s.lift ? 'bg-surface text-primary' : 'bg-surface')}>{s.lift && <CableCar size={13} />}</span>
              <p><span className="block font-bold leading-snug" lang="de">{s.name}</span><span className="text-muted">{x(s.text)}</span></p>
            </li>
          ))}
        </ol>
        <ul className="card divide-y divide-border p-0">
          {BUSES.map((b) => (
            <li key={b.line} className="flex items-start gap-3 px-4 py-3">
              <span className="min-w-[4rem] shrink-0 rounded-lg bg-primary-soft px-2 py-1 text-center text-sm font-extrabold text-primary">{b.line}</span>
              <p className="min-w-0"><span className="block font-semibold">{x(b.name)}</span><span className="text-muted">{x(b.text)}</span></p>
            </li>
          ))}
        </ul>
        <p>{x(BUS_TIP)}</p>
        <Out href={LINKS.timetable}>{c.guideTimetable}</Out>
        {says(BUS_SAY)}
      </>
    )],
    ['lifts', c.guideLifts, (
      <>
        <ul className="card divide-y divide-border p-0">
          {LIFTS.map((l) => (
            <li key={l.name} className="space-y-0.5 px-4 py-3">
              <h3 className="text-lg font-bold" lang="de">{l.name}</h3>
              <p className="font-semibold">{x(l.where)}</p>
              <p>{x(l.text)}</p>
              <p className="text-sm text-muted">{fillCopy(x(LIFT_FACT), { a: l.from, b: l.to, n: l.seats })}</p>
              <MapLink q={l.map} label={`${c.guideMap}: ${l.name}`}>{c.guideMap}</MapLink>
            </li>
          ))}
        </ul>
        <p>{c.guideLiftHours}</p>
        <Out href={LINKS.lifts}>{c.guideLiftStatus}</Out>
        {says(LIFT_SAY)}
      </>
    )],
    ['trips', c.guideTrips, facts(TRIPS)],
    ['places', c.guidePlaces, (
      <>
        <ul className="card divide-y divide-border p-0">
          {PLACES.map((p) => (
            <li key={p.name} className="px-4 py-3">
              <p className="text-sm font-semibold text-muted">{x(p.what)}</p>
              <h3 className="font-bold" lang="de">{p.name}</h3>
              {p.text && <p>{x(p.text)}</p>}
              <div className="flex flex-wrap gap-x-5">
                <MapLink q={p.addr.startsWith(p.name) ? p.addr : `${p.name}, ${p.addr}`} label={`${c.guideMap}: ${p.name}`}>{p.addr}</MapLink>
                {p.tel && <a href={`tel:${p.tel.replace(/ /g, '')}`} className={action}><Phone size={16} aria-hidden />{p.tel}</a>}
                {p.web && <Out href={p.web} label={`${c.guideWeb}: ${p.name}`}>{c.guideWeb}</Out>}
              </div>
            </li>
          ))}
        </ul>
        <ul className="grid gap-2 sm:grid-cols-2">
          {HEALTH.map((h) => (
            <li key={h.tel}><a href={`tel:${h.tel}`} className="card flex min-h-[64px] items-center gap-3 p-3"><Phone size={18} className="shrink-0 text-danger" aria-hidden /><span><span className="block text-lg font-extrabold leading-tight tabular-nums">{h.tel}</span><span className="text-sm text-muted">{x(h.text)}</span></span></a></li>
          ))}
        </ul>
        {says(PLACE_SAY)}
      </>
    )],
  ];

  return (
    <div className="mx-auto max-w-2xl space-y-8 px-4 pb-8 pt-5">
      <header className="space-y-3">
        <Link to={TEAM_HOME} className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-muted"><ArrowLeft size={18} aria-hidden /> {c.toHome}</Link>
        <div className="flex items-center gap-3"><LasEdersLogo size={56} decorative /><h1 className="text-2xl font-extrabold">{c.guide}</h1></div>
        <p>{c.guideText}</p>
        <nav aria-label={c.guide}>
          <ul className="flex flex-wrap gap-2">
            {sections.map(([id, title]) => (
              <li key={id}><button type="button" onClick={() => document.getElementById(`guide-${id}`)?.scrollIntoView({ block: 'start' })} className="min-h-[44px] rounded-full border border-border bg-surface px-4 font-semibold">{title}</button></li>
            ))}
          </ul>
        </nav>
      </header>
      {sections.map(([id, title, body]) => (
        <section key={id} aria-labelledby={`guide-${id}`} className="space-y-3">
          <h2 id={`guide-${id}`} className="scroll-mt-20 text-xl font-bold">{title}</h2>
          {body}
        </section>
      ))}
      <p className="text-sm text-muted">{fillCopy(c.guideSource, { d: x(GUIDE_DATE) })}</p>
    </div>
  );
}

/** İşaretli ilk işler: profile özel, yalnız bu cihazda. */
function readDone(key: string): string[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(data) ? data.filter((v) => FIRST.some((f) => f.id === v)) : [];
  } catch {
    return [];
  }
}
function FirstSteps({ profile, x }: { profile: string; x: (t: G) => string }) {
  const c = useTeamCopy();
  const key = `deutschweg:eder-first:${profile}`;
  const [done, setDone] = useState(() => readDone(key));
  const [failed, setFailed] = useState(false);
  const toggle = (id: string) => {
    const next = done.includes(id) ? done.filter((v) => v !== id) : [...done, id];
    setDone(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  };
  return (
    <>
      <p className="font-semibold" role="status">{fillCopy(c.guideDone, { done: done.length, total: FIRST.length })}</p>
      <ol className="card divide-y divide-border p-0">
        {FIRST.map((f) => (
          <li key={f.id} className="px-4 py-3">
            <label className="flex min-h-[44px] cursor-pointer items-start gap-3">
              <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-primary" checked={done.includes(f.id)} onChange={() => toggle(f.id)} />
              <span className="min-w-0"><span className="block font-bold">{x(f.title)}</span><span className="block">{x(f.text)}</span></span>
            </label>
            {f.link && <div className="pl-8"><Out href={f.link} label={`${c.guideOfficial}: ${x(f.title)}`}>{c.guideOfficial}</Out></div>}
          </li>
        ))}
      </ol>
      <p className={cn('text-sm', failed ? 'font-semibold text-danger' : 'text-muted')} role={failed ? 'alert' : undefined}>{failed ? c.guideNoSave : c.guideDevice}</p>
    </>
  );
}

const action = 'inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-primary';
function Out({ href, label, children }: { href: string; label?: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={action}>{children}<ExternalLink size={15} aria-hidden /></a>;
}
function MapLink({ q, label, children }: { q: string; label: string; children: ReactNode }) {
  return <a href={mapUrl(q)} target="_blank" rel="noreferrer" aria-label={label} className={action}><MapPin size={16} className="shrink-0" aria-hidden />{children}</a>;
}
