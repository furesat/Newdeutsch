// Kulak turu (/eder/hoeren): bitirilen derslerdeki misafir ve ekip cümleleri. Önce yalnız ses; yazı istenince ya da cevaptan sonra görünür.
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Eye, Volume2 } from 'lucide-react';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { Button, ProgressBar } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { randomSeed } from '@/lib/mcShuffle';
import { speak, stopSpeaking, ttsSupported } from '@/lib/tts';
import { TEAM_HOME, useMembership } from '@/lib/teamAccess';
import { cn } from '@/lib/utils';
import { fillCopy, useTeamCopy } from './copy';
import { AT_VOICE, earRound, teamCourse, type EarQuestion } from './plan';

export default function EarRound() {
  const [seed, setSeed] = useState(randomSeed);
  return <Round key={seed} seed={seed} onAgain={() => setSeed(randomSeed())} />;
}

function Round({ seed, onAgain }: { seed: number; onAgain: () => void }) {
  const c = useTeamCopy();
  const course = teamCourse(useStore((s) => s.settings.courseLang));
  const dept = useMembership()?.dept ?? 'reception';
  const addXp = useStore((s) => s.addXp);
  const markActive = useStore((s) => s.markActiveToday);
  const rate = useStore((s) => s.settings.ttsRate);
  // Tur başında sabitlenir: ilerleme eşitlenirse sorular ortada değişmesin.
  const [round] = useState(() => earRound(dept, useStore.getState().progress.completedLessons, seed));
  const [queue, setQueue] = useState<EarQuestion[]>(round);
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const sound = ttsSupported();
  const [shown, setShown] = useState(!sound);
  const [missed, setMissed] = useState<EarQuestion[]>([]);
  const q = queue[pos];
  const titles = useMemo(() => new Map(course.modules.flatMap((m) => m.lessons.map((l) => [l.id.replace(/^(en|es|de)-/, ''), l] as const))), [course]);

  const say = (x: EarQuestion, slow = false) => speak(x.heard, { rate: slow ? 0.65 : rate, voice: x.dialect ? AT_VOICE : undefined, vary: !x.dialect });
  useEffect(() => {
    if (q && sound) say(q);
    return stopSpeaking;
    // Yalnız yeni soruda kendiliğinden çalar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos]);

  const back = <Link to={TEAM_HOME} className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-muted"><ArrowLeft size={18} aria-hidden /> {c.toHome}</Link>;

  if (!round.length)
    return <div className="mx-auto max-w-xl space-y-4 px-4 pt-5">{back}<h1 className="text-2xl font-extrabold">{c.ear}</h1><p>{c.earLocked}</p></div>;

  if (!q)
    return (
      <div className="mx-auto max-w-xl space-y-5 px-4 pb-8 pt-5">
        {back}
        <h1 className="text-2xl font-extrabold" role="status">{fillCopy(c.earScore, { done: round.length - missed.length, total: round.length })}</h1>
        {missed.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-lg font-bold">{c.earMissed}</h2>
            <ul className="card divide-y divide-border p-0">
              {missed.map((m) => {
                const l = titles.get(m.lessonId);
                return (
                  <li key={m.heard} className="flex items-start gap-2 px-3 py-3">
                    <SpeakButton text={m.heard} voice={m.dialect ? AT_VOICE : undefined} label={`${c.earPlay}: ${m.heard}`} />
                    <div className="min-w-0 pt-0.5">
                      <p lang="de"><span className="block font-semibold leading-snug">{m.heard}</span><span className="block">→ {m.answer}</span></p>
                      {l && <Link to={`/lesson/${l.id}`} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-primary">{l.title}</Link>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
        <Button size="lg" className="w-full" onClick={onAgain}>{c.another}</Button>
      </div>
    );

  const retry = pos >= round.length;
  const pick = (o: string) => {
    setPicked(o);
    setShown(true);
    stopSpeaking();
    const ok = o === q.answer;
    if (pos === 0) markActive();
    if (ok && !retry) addXp(2);
    if (!ok) {
      // Tekrarında şıkların yeri değişir: yer değil cümle hatırlansın.
      setQueue((x) => [...x, { ...q, options: [...q.options.slice(1), q.options[0]] }]);
      if (!retry) setMissed((x) => [...x, q]);
    }
  };
  const next = () => {
    setPicked(null);
    setShown(!sound);
    setPos(pos + 1);
  };

  return (
    <div className="mx-auto max-w-xl space-y-5 px-4 pb-8 pt-5">
      {back}
      <div className="space-y-2">
        <h1 className="text-2xl font-extrabold">{c.ear}</h1>
        <ProgressBar value={(pos / queue.length) * 100} label={`${pos + 1} / ${queue.length}`} />
      </div>
      <div className="card space-y-4 p-5">
        <p className="font-semibold">{c.earAsk}</p>
        {sound && (
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => say(q)}><Volume2 size={20} aria-hidden /> {c.earPlay}</Button>
            <Button variant="secondary" onClick={() => say(q, true)}>{c.earSlow}</Button>
            {!shown && <Button variant="ghost" onClick={() => setShown(true)}><Eye size={18} aria-hidden /> {c.earShow}</Button>}
          </div>
        )}
        {shown && <p className="text-xl font-bold leading-snug" lang={q.dialect ? 'de-AT' : 'de'}>„{q.heard}“</p>}
      </div>
      <div className="grid gap-2">
        {q.options.map((o) => (
          <button
            key={o}
            type="button"
            lang="de"
            disabled={picked !== null}
            onClick={() => pick(o)}
            className={cn('min-h-[52px] rounded-xl border px-4 py-2.5 text-left font-semibold', picked !== null && o === q.answer ? 'border-teal bg-teal/15' : picked === o ? 'border-danger bg-danger/10' : 'border-border bg-surface')}
          >
            {o}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {picked !== null && (
          <div className="space-y-3">
            <p className="font-bold">{picked === q.answer ? c.right : fillCopy(c.earRight, { a: q.answer })}</p>
            <Button size="lg" className="w-full" onClick={next}>{c.goOn}</Button>
          </div>
        )}
      </div>
    </div>
  );
}
