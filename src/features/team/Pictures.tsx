// Resimlerle öğren (/eder/bilder, konu: ?t=zimmer): resim + ses, çeviri yok. Yeni başlayan için ilk adım.
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check, ChevronRight, Eye, Volume2 } from 'lucide-react';
import { Button, ProgressBar } from '@/components/ui/primitives';
import { PIC_TOPICS, type PicTopic } from '@/content/team/pictures';
import { randomSeed } from '@/lib/mcShuffle';
import { TEAM_HOME, useMembership } from '@/lib/teamAccess';
import { speak, stopSpeaking, ttsSupported } from '@/lib/tts';
import { cn } from '@/lib/utils';
import { useStore } from '@/store/useStore';
import { fillCopy, useTeamCopy } from './copy';
import { full, jobTopics, otherTopics, picDone, picKey, picRound, STAGES, stagesDone, type PicQuestion, type Stage } from './pictures';
import { usePicCopy } from './picturesCopy';
import { Pic, PictureScene } from './PictureScene';

export default function Pictures() {
  const [params] = useSearchParams();
  const topic = PIC_TOPICS.find((t) => t.id === params.get('t'));
  return topic ? <Topic key={topic.id} topic={topic} /> : <Topics />;
}

const Back = ({ to, children }: { to: string; children: string }) => (
  <Link to={to} className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-muted hover:text-text"><ArrowLeft size={18} aria-hidden /> {children}</Link>
);

function Topics() {
  const c = usePicCopy();
  const home = useTeamCopy().toHome;
  const pics = useStore((s) => s.progress.pics);
  const dept = useMembership()?.dept ?? 'reception';
  const grid = (topics: readonly PicTopic[]) => (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {topics.map((t) => {
        const n = stagesDone(pics, t.id);
        return (
          <li key={t.id}>
            <Link to={`?t=${t.id}`} className="card flex h-full flex-col gap-2 p-3 transition-colors hover:border-primary/60">
              <span className="flex justify-center gap-1.5 py-1">{t.words.slice(0, 3).map((w) => <Pic key={w[0]} id={w[0]} className="h-10 w-10" />)}</span>
              <span className="font-bold leading-snug">{c.topic[t.id]}</span>
              <span className="mt-auto flex items-center gap-1 text-sm text-muted">{n === 3 && <Check size={16} className="text-teal" aria-hidden />}{fillCopy(c.done, { n })}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 pb-8 pt-5">
      <Back to={TEAM_HOME}>{home}</Back>
      <header><h1 className="text-2xl font-extrabold">{c.title}</h1><p className="mt-1 text-muted">{c.text}</p></header>
      <section className="space-y-3"><h2 className="text-lg font-bold">{c.job}</h2>{grid(jobTopics(dept))}</section>
      <section className="space-y-3"><h2 className="text-lg font-bold">{c.others}</h2>{grid(otherTopics(dept))}</section>
    </div>
  );
}

function Topic({ topic }: { topic: PicTopic }) {
  const c = usePicCopy();
  const pics = useStore((s) => s.progress.pics);
  const rate = useStore((s) => s.settings.ttsRate);
  const [round, setRound] = useState<{ stage: Stage; seed: number }>();
  const [heard, setHeard] = useState('');
  useEffect(() => stopSpeaking, []);
  if (round) return <Round key={round.seed} topic={topic} {...round} onStage={(stage) => setRound({ stage, seed: randomSeed() })} onBack={() => setRound(undefined)} />;
  const next = STAGES.find((s) => !picDone(pics, topic.id, s)) ?? 1;
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 pb-8 pt-5">
      <Back to="/eder/bilder">{c.back}</Back>
      <h1 className="text-2xl font-extrabold">{c.topic[topic.id]}</h1>
      <section className="space-y-3">
        <h2 className="text-lg font-bold">{c.look}</h2>
        <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
          {topic.words.map((w) => (
            <li key={w[0]}>
              <button type="button" onClick={() => { setHeard(w[0]); speak(full(w), { rate }); }} className={cn('flex h-full w-full flex-col items-center gap-1.5 rounded-2xl border bg-surface px-1.5 py-3', heard === w[0] ? 'border-primary' : 'border-border')}>
                <Pic id={w[0]} className="h-14 w-14" />
                <span lang="de" className="w-full hyphens-auto break-words text-center text-sm font-semibold leading-tight"><span className="block text-xs font-medium text-muted">{w[1]}</span>{w[2]}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <ol className="space-y-2.5">
        {STAGES.map((s) => {
          const ok = picDone(pics, topic.id, s);
          return (
            <li key={s}>
              <button type="button" onClick={() => setRound({ stage: s, seed: randomSeed() })} className={cn('flex min-h-[56px] w-full items-center gap-3 rounded-2xl border px-4 py-2.5 text-left font-semibold', s === next ? 'border-text bg-text text-bg' : 'border-border bg-surface')}>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-current text-sm">{ok ? <Check size={15} strokeWidth={3} aria-label={c.stageDone} /> : s}</span>
                <span className="min-w-0 flex-1">{c.stage[s]}</span>
                <ChevronRight size={18} className="shrink-0" aria-hidden />
              </button>
            </li>
          );
        })}
      </ol>
      <p className="text-sm text-muted">{c.pass}</p>
    </div>
  );
}

function Round({ topic, stage, seed, onStage, onBack }: { topic: PicTopic; stage: Stage; seed: number; onStage: (s: Stage) => void; onBack: () => void }) {
  const c = usePicCopy();
  const team = useTeamCopy();
  const rate = useStore((s) => s.settings.ttsRate);
  const { addXp, markActiveToday, recordPics } = useStore.getState();
  const [round] = useState(() => picRound(topic, stage, seed));
  const [queue, setQueue] = useState<PicQuestion[]>(round);
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [right, setRight] = useState(0);
  const sound = ttsSupported();
  const foot = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(!sound);
  const q = queue[pos];
  const say = (text: string, slow = false) => speak(text, { rate: slow ? 0.65 : rate });

  useEffect(() => {
    if (q?.kind === 'picture' && sound) say(q.say);
    return stopSpeaking;
    // Yalnız yeni soruda kendiliğinden çalar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos]);

  // Küçük telefonda „Devam et“ ekranın altında kalmasın.
  useEffect(() => {
    if (picked !== null) foot.current?.scrollIntoView?.({ block: 'nearest' });
  }, [picked]);

  if (!q) {
    const pct = Math.round((right / round.length) * 100);
    const after = STAGES.find((s) => s > stage);
    return (
      <div className="mx-auto max-w-xl space-y-5 px-4 pb-8 pt-5">
        <h1 className="text-2xl font-extrabold" role="status">{fillCopy(team.earScore, { done: right, total: round.length })}</h1>
        <p className="text-muted">{c.pass}</p>
        <div className="space-y-2.5">
          {after && pct >= 80 && <Button full size="lg" onClick={() => onStage(after)}>{c.next}</Button>}
          <Button full size="lg" variant={after && pct >= 80 ? 'secondary' : 'primary'} onClick={() => onStage(stage)}>{team.another}</Button>
          <Button full size="lg" variant="secondary" onClick={onBack}>{c.topic[topic.id]}</Button>
        </div>
      </div>
    );
  }

  const retry = pos >= round.length;
  const pick = (i: number) => {
    setPicked(i);
    setShown(true);
    const ok = i === q.answer;
    if (pos === 0) markActiveToday();
    if (ok && !retry) {
      setRight(right + 1);
      addXp(1);
    }
    if (!ok) setQueue((x) => [...x, q]);
    // Doğrusunu bir daha duy.
    if (sound) say(q.say);
  };
  const next = () => {
    // Puan ilk denemelerdir; tur, yanlışlar tekrarlanınca biter.
    if (pos + 1 >= queue.length) recordPics(picKey(topic.id, stage), Math.round((right / round.length) * 100));
    setPicked(null);
    setShown(!sound);
    setPos(pos + 1);
  };
  const state = (i: number) => (picked === null ? 'border-border' : i === q.answer ? 'border-teal bg-teal/15' : picked === i ? 'border-danger bg-danger/10' : 'border-border opacity-50');

  return (
    <div className="mx-auto max-w-xl space-y-4 px-4 pb-8 pt-5">
      <button type="button" onClick={onBack} className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-muted hover:text-text"><ArrowLeft size={18} aria-hidden /> {c.topic[topic.id]}</button>
      <ProgressBar value={(pos / queue.length) * 100} label={`${pos + 1} / ${queue.length}`} />
      <h1 className="text-xl font-extrabold">{q.kind === 'picture' ? c.which : q.kind === 'word' ? c.what : c.article}</h1>
      {q.kind === 'picture' ? (
        <>
          <div className="flex min-h-[44px] flex-wrap items-center gap-2">
            {sound && <Button onClick={() => say(q.say)}><Volume2 size={20} aria-hidden /> {team.earPlay}</Button>}
            {sound && <Button variant="secondary" onClick={() => say(q.say, true)}>{team.earSlow}</Button>}
            {!shown && <Button variant="ghost" onClick={() => setShown(true)}><Eye size={18} aria-hidden /> {team.earShow}</Button>}
          </div>
          {shown && <p lang="de" className="text-xl font-bold leading-snug">{q.say}</p>}
          <div className="mx-auto grid max-w-[46dvh] grid-cols-2 gap-3">
            {q.options.map((o, i) => (
              <button key={i} type="button" disabled={picked !== null} aria-label={fillCopy(c.pic, { n: i + 1 })} onClick={() => pick(i)} className={cn('aspect-square rounded-2xl border-2 bg-surface p-2', state(i))}>
                <PictureScene scene={o} />
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="card mx-auto grid aspect-square w-44 place-items-center p-3"><Pic id={q.pic} className="h-32 w-32" /></div>
          {q.kind === 'article' && <p lang="de" className="text-center text-xl font-bold">{picked === null ? '___' : q.options[q.answer]} {q.noun}</p>}
          <div className={cn('grid gap-2', q.kind === 'article' && 'grid-cols-3')}>
            {q.options.map((o, i) => (
              <button key={o} type="button" lang="de" disabled={picked !== null} onClick={() => pick(i)} className={cn('min-h-[52px] rounded-xl border-2 bg-surface px-4 py-2 text-lg font-semibold', q.kind === 'word' && 'text-left', state(i))}>{o}</button>
            ))}
          </div>
        </>
      )}
      <div ref={foot} aria-live="polite" className="scroll-mb-24">
        {picked !== null && (
          <div className="space-y-3">
            <p className="font-bold">{picked === q.answer ? team.right : fillCopy(team.earRight, { a: q.say })}</p>
            <Button full size="lg" onClick={next}>{team.goOn}</Button>
          </div>
        )}
      </div>
    </div>
  );
}
