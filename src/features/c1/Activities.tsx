import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Card, Button } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { useLang } from '@/i18n';
import { useStore } from '@/store/useStore';
import { wordCount, outputReady, type C1Activity, type C1ActivityProgress } from '@/content/c1activities';
import { AiFeedback } from '@/features/speaking/AiFeedback';
import { useTimedRecording, type TimedResult } from '@/features/speaking/useTimedRecording';
import { C1_COPY } from './copy';

const Live = lazy(() => import('@/features/speaking/LiveConversation').then((m) => ({ default: m.LiveConversationSession })));
const EMPTY: C1ActivityProgress = { answer: '', revision: '', checked: [], completed: false };

export function C1Activities({ activities }: { activities: C1Activity[] }) {
  const profileId = useStore((s) => s.settings.activeProfileId);
  return <div className="space-y-4">{activities.map((a) => <Activity key={`${profileId}:${a.id}`} activity={a} profileId={profileId} />)}</div>;
}

function Activity({ activity: a, profileId }: { activity: C1Activity; profileId: string }) {
  const lang = useLang();
  const c = C1_COPY[lang];
  const stored = useStore((s) => s.progress.c1Activities?.[a.id]);
  const save = useStore((s) => s.saveC1Activity);
  const [showTranscript, setShowTranscript] = useState(false);
  const [selected, setSelected] = useState<number | undefined>(stored?.selected);
  const [checkedChoice, setCheckedChoice] = useState(stored?.selected !== undefined);
  const [answer, setAnswer] = useState(stored?.answer ?? '');
  const [revision, setRevision] = useState(stored?.revision ?? '');
  const [checked, setChecked] = useState<boolean[]>(stored?.checked ?? []);
  const [review, setReview] = useState(stored?.reviewed === true || stored?.completed === true);
  const [live, setLive] = useState(false);
  const [audio, setAudio] = useState<{ url: string; blob: Blob; stamp: number } | null>(null);
  const rec = useTimedRecording();
  useEffect(() => () => { if (audio) URL.revokeObjectURL(audio.url); }, [audio]);
  const capture = useCallback((value: string) => setAnswer(value.slice(0, 6000)), []);
  const transcribe = useCallback((value: string) => setAnswer((old) => old || value.slice(0, 6000)), []);
  const task = { kind: 'explain' as const, context: 'c1' as const, title: `${a.title}: ${a.prompt}`.slice(0, 200), points: a.rubric ?? [] };

  function endRecording(r: TimedResult) {
    rec.release();
    if (r.blob) setAudio({ url: URL.createObjectURL(r.blob), blob: r.blob, stamp: r.startedAt });
  }
  function reviewAnswer() {
    setReview(true);
    setLive(false);
    save(profileId, a.id, { ...EMPTY, answer, reviewed: true });
  }
  function saveRevision() {
    const value = { answer, revision, checked, reviewed: true, completed: false };
    if (outputReady(a, value)) save(profileId, a.id, { ...value, completed: true });
  }

  return <Card className="space-y-3">
    <div className="flex items-start justify-between gap-2"><h3 className="font-bold">{a.title}</h3>{stored?.completed && <span className="text-xs text-teal">{c.done}</span>}</div>
    {a.stimulusDe && <div className="space-y-2">
      {a.listen && <div className="flex items-center gap-2"><SpeakButton text={a.stimulusDe} label={c.listen} /><button type="button" className="text-xs text-primary underline" aria-expanded={showTranscript} onClick={() => setShowTranscript((v) => !v)}>{showTranscript ? c.hide : c.transcript}</button></div>}
      {(!a.listen || showTranscript) && <p lang="de" className="whitespace-pre-line text-sm leading-relaxed">{a.stimulusDe}</p>}
    </div>}
    <p className="text-sm">{a.prompt}</p>
    {a.kind === 'choice' ? <>
      <fieldset className="space-y-2" disabled={!!stored?.completed}>
        <legend className="sr-only">{a.title}</legend>
        {a.options!.map((option, i) => <label key={i} className="flex cursor-pointer items-start gap-2 rounded-lg border border-border p-3 text-sm">
          <input type="radio" name={a.id} checked={selected === i} onChange={() => { setSelected(i); setCheckedChoice(false); }} />
          <span lang="de">{option}</span>
        </label>)}
      </fieldset>
      {!stored?.completed && <Button disabled={selected === undefined || checkedChoice} onClick={() => {
        setCheckedChoice(true);
        save(profileId, a.id, { ...EMPTY, selected, completed: selected === a.correct });
      }}>{c.check}</Button>}
      {checkedChoice && <div role="status" className="space-y-2 text-sm">
        <p className={selected === a.correct ? 'text-teal' : 'text-warn'}>{selected === a.correct ? c.correct : c.wrong}</p>
        <p>{a.explanation}</p>
        {selected !== a.correct && <Button variant="secondary" onClick={() => { setCheckedChoice(false); setSelected(undefined); }}>{c.retry}</Button>}
      </div>}
    </> : <>
      {a.scenarioId && <>
        <Button variant="secondary" onClick={() => setLive((v) => !v)}>{live ? c.close : c.live}</Button>
        {live && <Suspense fallback={<p role="status">{c.preparing}</p>}><Live header={null} scenarioId={a.scenarioId} onTranscript={capture} /></Suspense>}
      </>}
      {!review && <>
        {a.seconds && <div className="space-y-2">
          <Button variant="secondary" disabled={rec.status === 'calibrating'} onClick={() => {
            if (rec.status === 'recording') void rec.stop().then(endRecording);
            else void rec.start(a.seconds!, endRecording);
          }}>{rec.status === 'recording' ? c.stop : rec.status === 'calibrating' ? c.preparing : `${c.record} (${a.seconds} s)`}</Button>
          {rec.status === 'recording' && <p role="status">{c.recording}</p>}
          {rec.micError && <p role="status" className="text-sm text-muted">{c.mic}</p>}
          {audio && <><audio controls src={audio.url} className="w-full" /><AiFeedback key={audio.stamp} blob={audio.blob} task={task} onTranscript={transcribe} /></>}
        </div>}
        <label className="block text-sm font-semibold" htmlFor={`${a.id}-answer`}>{c.answer}</label>
        <textarea id={`${a.id}-answer`} lang="de" rows={6} maxLength={6000} value={answer} onChange={(e) => setAnswer(e.target.value)} onBlur={() => save(profileId, a.id, { ...EMPTY, answer, reviewed: false })} className="w-full rounded-lg border border-border bg-surface-2 p-3" />
        <p className="text-xs text-muted">{wordCount(answer)} · {c.minimum.replace('{n}', String(a.minWords))}</p>
        <Button disabled={wordCount(answer) < a.minWords! || rec.status !== 'idle'} onClick={reviewAnswer}>{c.check}</Button>
      </>}
      {review && <>
        <p lang="de" className="whitespace-pre-line rounded-lg bg-surface-2 p-3 text-sm">{answer}</p>
        <AiFeedback key={answer} transcript={answer} task={task} />
        <h4 className="text-sm font-bold">{c.model}</h4>
        <div className="flex items-start gap-2"><p lang="de" className="flex-1 whitespace-pre-line text-sm leading-relaxed">{a.modelDe}</p><SpeakButton text={a.modelDe!} label={c.listen} /></div>
        <p className="text-sm text-muted">{c.revise}</p>
        <label className="block text-sm font-semibold" htmlFor={`${a.id}-revision`}>{c.revision}</label>
        <textarea id={`${a.id}-revision`} lang="de" rows={6} maxLength={6000} value={revision} onChange={(e) => setRevision(e.target.value)} onBlur={() => save(profileId, a.id, { answer, revision, checked, reviewed: true, completed: stored?.completed === true && stored.revision === revision })} className="w-full rounded-lg border border-border bg-surface-2 p-3" />
        <fieldset className="space-y-2"><legend className="mb-2 text-sm font-bold">{c.criteria}</legend>
          {a.rubric!.map((point, i) => <label key={point} className="flex items-start gap-2 text-sm"><input type="checkbox" checked={checked[i] ?? false} onChange={(e) => { const next = a.rubric!.map((_, j) => j === i ? e.target.checked : !!checked[j]); setChecked(next); save(profileId, a.id, { answer, revision, checked: next, reviewed: true, completed: false }); }} /><span>{point}</span></label>)}
        </fieldset>
        <p className="text-xs text-muted">{c.self}</p>
        <Button disabled={!outputReady(a, { answer, revision, checked, completed: false })} onClick={saveRevision}>{c.save}</Button>
        <p className="text-xs text-muted" role="status">{stored?.completed ? c.saved : c.changed}</p>
        <Button variant="secondary" onClick={() => { setReview(false); setAudio(null); setRevision(''); setChecked([]); save(profileId, a.id, EMPTY); }}>{c.retry}</Button>
      </>}
    </>}
  </Card>;
}
