import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Clock3,
  Headphones,
  Mic,
  Volume2,
} from 'lucide-react';
import { useLang, LOCALES } from '@/i18n';
import { useStore } from '@/store/useStore';
import { Button, Card } from '@/components/ui/primitives';
import {
  LISTEN_EXAMPLES,
  READING_EXAMPLES,
  type GoetheQuestion,
} from '@/content/goetheA1';
import { GOETHE_TESTS, goetheTest, goetheTrack } from '@/content/goetheTests';
import { useAuth } from '@/lib/auth';
import { BackLink } from '@/components/ui/BackLink';
import { GUEST_GOETHE_TEST } from '@/lib/guestAccess';
import { recordMistake } from '@/features/mistakes/mistakeSource';
import {
  advanceGoethe,
  canEditWritten,
  canReplay,
  createGoetheAttempt,
  gradeGoethe,
  LISTEN_MS,
  listeningSlot,
  ORAL_MS,
  remainingSeconds,
  safeDraft,
  wordCount,
  wrongObjective,
  type GoetheAttempt,
} from '@/lib/goetheA1';
import {
  useTimedRecording,
  type TimedResult,
} from '@/features/speaking/useTimedRecording';
import { useMusicPlayer } from '@/features/music/MusicPlayer';
import { stopSpeaking } from '@/lib/tts';
import { playGoethe, waitAudio } from './audio';
import { GOETHE_COPY, type GoetheCopy } from './copy';
import { ExamDocument, Picture } from './Documents';
import './goethe.css';

type Setter = Dispatch<SetStateAction<GoetheAttempt | undefined>>;
const time = (seconds: number) =>
  `${Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;

export default function GoetheA1({ profileId }: { profileId: string }) {
  const lang = useLang();
  const c = GOETHE_COPY[lang];
  const useAzure = useStore((s) => s.settings.useAzureVoice);
  const music = useMusicPlayer();
  const history = useStore(
    (s) => s.progress.goetheA1?.history ?? EMPTY_HISTORY,
  );
  const [attempt, setAttempt] = useState(() =>
    safeDraft(useStore.getState().progress.goetheA1?.draft),
  );
  const latest = useRef(attempt);
  latest.current = attempt;
  const [running, setRunning] = useState(false);
  const [now, setNow] = useState(Date.now);
  const [sound, setSound] = useState<'idle' | 'playing' | 'ready' | 'error'>(
    'idle',
  );
  const [heard, setHeard] = useState(false);
  const [mode, setMode] = useState<'exam' | 'practice'>('exam');
  // Misafir yalnızca ilk deneme sınavını görür.
  const guest = useAuth().status === 'guest';
  const tests = guest ? GOETHE_TESTS.filter((t) => t.id === GUEST_GOETHE_TEST) : GOETHE_TESTS;
  const [testId, setTestId] = useState(() => {
    // Default to the first mock test without a finished attempt.
    const done = new Set(history.map((h) => h.testId ?? GOETHE_TESTS[0].id));
    return (tests.find((t) => !done.has(t.id)) ?? tests[0]).id;
  });
  const [busy, setBusy] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [retryAudio, setRetryAudio] = useState(0);
  const [focusQuestion, setFocusQuestion] = useState<string>();
  const [clips, setClips] = useState<Record<number, string>>({});
  const clipUrls = useRef(new Set<string>());
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    const urls = clipUrls.current;
    return () => {
      mounted.current = false;
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);
  function saveClip(r: TimedResult, i: number) {
    if (!mounted.current || !r.blob) return;
    const url = URL.createObjectURL(r.blob);
    clipUrls.current.add(url);
    setClips((prev) => {
      if (prev[i]) {
        URL.revokeObjectURL(prev[i]);
        clipUrls.current.delete(prev[i]);
      }
      return { ...prev, [i]: url };
    });
  }
  const controller = useRef<AbortController>();
  const stopAudio = () => {
    controller.current?.abort();
    setBusy(false);
  };
  useEffect(() => () => controller.current?.abort(), []);

  useEffect(() => {
    if (!attempt) return;
    const store = useStore.getState();
    store.saveGoethe(profileId, {
      draft: attempt,
      history: store.progress.goetheA1?.history ?? [],
    });
  }, [attempt, profileId]);

  useEffect(() => {
    if (!running || attempt?.mode !== 'exam') return;
    const tick = () => {
      const n = Date.now();
      setNow(n);
      setAttempt((a) => (a ? advanceGoethe(a, n) : a));
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    window.addEventListener('focus', tick);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', tick);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [running, attempt?.mode]);

  const stage = attempt?.stage;
  const attemptId = attempt?.id;
  const attemptMode = attempt?.mode;
  useEffect(() => {
    if (!running || stage !== 'written' || attemptMode !== 'exam') return;
    const ctrl = new AbortController();
    controller.current?.abort();
    controller.current = ctrl;
    let currentId: string | undefined;
    let playing = false;
    let failed = false;
    const tick = async () => {
      const a = latest.current;
      if (!a || ctrl.signal.aborted || failed) return;
      const slot = listeningSlot(
        a.startedAt,
        Date.now(),
        goetheTrack(goetheTest(a.testId)),
      );
      if (!slot) return;
      if (currentId !== slot.question.id) {
        currentId = slot.question.id;
        setFocusQuestion(currentId);
      }
      const count = a.plays[slot.question.id] ?? 0;
      if (
        playing ||
        count >= slot.repeats ||
        Date.now() < slot.start + 10_000 ||
        Date.now() > slot.end - 10_000
      )
        return;
      playing = true;
      setBusy(true);
      const track = new AbortController();
      const abortTrack = () => track.abort();
      ctrl.signal.addEventListener('abort', abortTrack, { once: true });
      const deadline = window.setTimeout(
        abortTrack,
        Math.max(0, slot.end - Date.now()),
      );
      try {
        for (let i = count; i < slot.repeats; i++) {
          if (Date.now() >= slot.end || track.signal.aborted) break;
          await playGoethe(slot.question.audio!, useAzure, track.signal, () =>
            setAttempt((prev) =>
              prev
                ? {
                    ...prev,
                    plays: {
                      ...prev.plays,
                      [slot.question.id]:
                        (prev.plays[slot.question.id] ?? 0) + 1,
                    },
                  }
                : prev,
            ),
          );
          if (i + 1 < slot.repeats) await waitAudio(3500, track.signal);
        }
      } catch {
        if (!ctrl.signal.aborted) {
          failed = !track.signal.aborted;
          setAudioError(true);
          setAttempt((prev) =>
            prev ? { ...prev, audioInterrupted: true } : prev,
          );
        }
      } finally {
        clearTimeout(deadline);
        ctrl.signal.removeEventListener('abort', abortTrack);
        playing = false;
        if (!ctrl.signal.aborted) setBusy(false);
      }
    };
    void tick();
    const timer = window.setInterval(() => void tick(), 500);
    return () => {
      clearInterval(timer);
      ctrl.abort();
      setBusy(false);
    };
  }, [running, stage, attemptMode, attemptId, useAzure, retryAudio]);

  async function play(text: string, id?: string) {
    music.controls.pause();
    stopSpeaking();
    stopAudio();
    const ctrl = new AbortController();
    controller.current = ctrl;
    setBusy(true);
    setAudioError(false);
    try {
      await playGoethe(text, useAzure, ctrl.signal, () => {
        if (id)
          setAttempt((a) =>
            a
              ? { ...a, plays: { ...a.plays, [id]: (a.plays[id] ?? 0) + 1 } }
              : a,
          );
      });
    } catch {
      if (!ctrl.signal.aborted) setAudioError(true);
    } finally {
      if (!ctrl.signal.aborted) setBusy(false);
    }
  }
  async function testSound() {
    music.controls.pause();
    stopSpeaking();
    stopAudio();
    const ctrl = new AbortController();
    controller.current = ctrl;
    setSound('playing');
    setHeard(false);
    try {
      await playGoethe(
        'Guten Tag. Sie hören die deutsche Stimme. Der Test beginnt nach dem Start.',
        useAzure,
        ctrl.signal,
      );
      if (!ctrl.signal.aborted) setSound('ready');
    } catch {
      if (!ctrl.signal.aborted) setSound('error');
    }
  }
  /** Yarım/biten denemeyi bırakır; sınav seçim ekranına dönülür (geçmiş korunur). */
  function discardDraft() {
    stopAudio();
    clipUrls.current.forEach((url) => URL.revokeObjectURL(url));
    clipUrls.current.clear();
    setClips({});
    setRunning(false);
    setAttempt(undefined);
    setConfirmDiscard(false);
    setHeard(false);
    setSound('idle');
    const store = useStore.getState();
    store.saveGoethe(profileId, {
      history: store.progress.goetheA1?.history ?? [],
    });
  }
  function begin(resume = false) {
    music.controls.pause();
    stopSpeaking();
    stopAudio();
    setNow(Date.now());
    if (resume && attempt)
      setAttempt({
        ...advanceGoethe(attempt, Date.now()),
        audioInterrupted:
          attempt.audioInterrupted ||
          (attempt.mode === 'exam' &&
            attempt.stage === 'written' &&
            Date.now() < attempt.startedAt + LISTEN_MS),
      });
    else setAttempt(createGoetheAttempt(mode, Date.now(), testId));
    setRunning(true);
  }
  function finish() {
    if (!attempt || !gradeGoethe(attempt).assessed) return;
    const result = gradeGoethe(attempt);
    const store = useStore.getState();
    const oldHistory = store.progress.goetheA1?.history ?? [];
    if (store.settings.activeProfileId !== profileId) return;
    if (!oldHistory.some((h) => h.id === attempt.id)) {
      store.saveGoethe(profileId, {
        draft: { ...attempt, stage: 'result' },
        history: [
          {
            id: attempt.id,
            testId: attempt.testId,
            at: Date.now(),
            mode: attempt.mode,
            total: result.total,
            raw: result.raw,
            complete: result.complete,
            audioInterrupted: attempt.audioInterrupted,
          },
          ...oldHistory,
        ].slice(0, 10),
      });
      store.markActiveToday();
      // Wrong Hören/Lesen answers go to the mistakes notebook (spaced re-asking).
      const label = `Goethe A1 · ${c.mock.replace('{n}', String(goetheTest(attempt.testId).number))}`;
      for (const q of wrongObjective(attempt)) {
        const listening = !!q.audio;
        const context = q.document ?? q.imageText;
        recordMistake({
          source: 'exam',
          ref: attempt.id,
          label: `${label} · ${listening ? 'Hören' : 'Lesen'} ${q.number}`,
          audioText: q.audio,
          item: {
            kind: 'mc',
            promptMd:
              context && !listening
                ? `${context}\n\n**${q.prompt}**`
                : q.prompt,
            options: q.options,
            correctIndex: q.answer,
            explanation: q.explanation,
          },
        });
      }
    }
    setAttempt({ ...attempt, stage: 'result' });
  }

  const sourceLinks = (
    <div className="text-xs text-muted">
      <p className="font-semibold">{c.sources}</p>
      <a
        href="https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf"
        target="_blank"
        rel="noreferrer"
        className="mr-4 inline-block py-2 underline"
      >
        Goethe · Modellsatz 2024
      </a>
      <a
        href="https://www.goethe.de/resources/files/pdf347/dfb-2025_01-start-deutsch-1_englisch.pdf"
        target="_blank"
        rel="noreferrer"
        className="inline-block py-2 underline"
      >
        Goethe · Prüfungsregeln 2025
      </a>
    </div>
  );
  const canResume = attempt && attempt.stage !== 'result';
  const needsSound = canResume
    ? attempt.mode === 'exam' &&
      attempt.stage === 'written' &&
      Date.now() < attempt.startedAt + LISTEN_MS
    : mode === 'exam';
  if (!running || !attempt)
    return (
      <div className="goethe-exam mx-auto max-w-3xl space-y-5 px-4 py-5">
        <BackLink
          to="/exam"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted"
        >
          <ArrowLeft size={18} />
          {c.back}
        </BackLink>
        <header>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            {c.badge}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold">{c.title}</h1>
          <p className="mt-2 text-muted">{c.subtitle}</p>
        </header>
        <Card className="space-y-4">
          <h2 className="font-bold">{c.structure}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {c.sections.map((name, i) => (
              <div key={name} className="rounded-xl bg-surface-2 p-3">
                <p className="font-bold">{name}</p>
                <p className="mt-1 text-xs text-muted">{c.durations[i]}</p>
              </div>
            ))}
          </div>
          <p className="text-sm leading-relaxed text-muted">{c.rules}</p>
          <p className="text-sm leading-relaxed text-muted">{c.oralNote}</p>
        </Card>
        <Card className="space-y-3">
          <p className="text-sm text-muted">{c.soundNote}</p>
          <Button
            onClick={() => void testSound()}
            disabled={sound === 'playing'}
          >
            <Volume2 size={18} />
            {sound === 'playing' ? c.audioPlaying : c.soundTest}
          </Button>
          {sound === 'ready' && (
            <label className="flex min-h-11 items-center gap-3">
              <input
                type="checkbox"
                checked={heard}
                onChange={(e) => setHeard(e.target.checked)}
              />
              {c.soundOkay}
            </label>
          )}
          {sound === 'error' && (
            <p role="alert" className="text-sm text-danger">
              {c.soundError}
            </p>
          )}
        </Card>
        {canResume ? (
          <Card className="space-y-3">
            <p className="text-sm font-semibold">
              {c.mock.replace('{n}', String(goetheTest(attempt.testId).number))} ·{' '}
              {attempt.mode === 'practice' ? c.untimed : c.timer}
            </p>
            <Button
              full
              size="lg"
              disabled={needsSound && !heard}
              onClick={() => begin(true)}
            >
              {c.resume}
            </Button>
            {confirmDiscard ? (
              <div className="space-y-2 rounded-xl bg-danger/10 p-3">
                <p className="text-sm">{c.discardWarn}</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="secondary" onClick={() => setConfirmDiscard(false)}>
                    {c.discardCancel}
                  </Button>
                  <Button variant="danger" onClick={discardDraft}>
                    {c.discardYes}
                  </Button>
                </div>
              </div>
            ) : (
              <Button variant="ghost" full onClick={() => setConfirmDiscard(true)}>
                {c.discard}
              </Button>
            )}
          </Card>
        ) : (
          <Card className="space-y-3">
            <fieldset className="space-y-1">
              <legend className="mb-1 text-sm font-bold">{c.chooseTest}</legend>
              <div className="flex flex-wrap gap-2">
                {tests.map((t) => {
                  const best = history
                    .filter((h) => (h.testId ?? GOETHE_TESTS[0].id) === t.id)
                    .reduce<number | null>(
                      (m, h) => (m === null || h.total > m ? h.total : m),
                      null,
                    );
                  return (
                    <label
                      key={t.id}
                      className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm ${testId === t.id ? 'border-primary bg-primary/10 font-semibold' : 'border-border'}`}
                    >
                      <input
                        type="radio"
                        name="goethe-test"
                        checked={testId === t.id}
                        onChange={() => setTestId(t.id)}
                      />
                      {c.mock.replace('{n}', String(t.number))}
                      {best !== null && (
                        <span className="text-xs text-muted">
                          · {c.best.replace('{n}', String(best))}
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <fieldset className="space-y-1">
              {(['exam', 'practice'] as const).map((m) => (
                <label key={m} className="flex min-h-11 items-center gap-3">
                  <input
                    type="radio"
                    name="mode"
                    checked={mode === m}
                    onChange={() => setMode(m)}
                  />
                  {c[m]}
                </label>
              ))}
            </fieldset>
            <Button
              full
              size="lg"
              disabled={needsSound && !heard}
              onClick={() => begin()}
            >
              {mode === 'exam' ? c.start : c.startPractice}
            </Button>
          </Card>
        )}
        {history.length > 0 && (
          <Card>
            <h2 className="mb-3 font-bold">{c.history}</h2>
            <ul className="space-y-2">
              {history.map((h) => (
                <li
                  key={h.id}
                  className="flex flex-wrap items-center justify-between gap-1 border-t border-border py-2 text-sm"
                >
                  <span>
                    {new Intl.DateTimeFormat(LOCALES[lang], {
                      dateStyle: 'medium',
                    }).format(h.at)}{' '}
                    ·{' '}
                    {c.mock.replace('{n}', String(goetheTest(h.testId).number))}{' '}
                    · {c[h.mode]}
                  </span>
                  <span className="font-bold">
                    {h.total}/100 · {c.estimate}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        )}
        <p className="text-xs leading-relaxed text-muted">{c.saved}</p>
        <p className="text-xs text-muted">{c.independent}</p>
        {sourceLinks}
      </div>
    );

  const seconds = remainingSeconds(
    attempt.stage === 'oral' ? attempt.oralEndsAt! : attempt.writtenEndsAt,
    now,
  );
  return (
    <div className="goethe-exam mx-auto max-w-4xl space-y-5 px-4 pb-10 pt-5">
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-3 shadow-sm">
        <div>
          <h1 className="text-lg font-extrabold">{c.title}</h1>
          <p className="text-xs text-muted">
            {c.mock.replace('{n}', String(goetheTest(attempt.testId).number))} ·{' '}
            {c.subtitle}
          </p>
        </div>
        {['written', 'oral'].includes(attempt.stage) && (
          <div className="flex items-center gap-2 rounded-xl bg-surface-2 px-3 py-2 text-sm font-bold">
            <Clock3 size={17} aria-hidden="true" />
            <span>
              {attempt.mode === 'practice' ? (
                c.untimed
              ) : (
                <>
                  <span className="sr-only">{c.timer} </span>
                  <span role="timer" aria-label={c.timer}>
                    {time(seconds)}
                  </span>
                </>
              )}
            </span>
          </div>
        )}
        <BackLink to="/exam" className="min-h-11 content-center text-xs text-muted">
          {c.back}
        </BackLink>
      </header>
      {audioError && (
        <div role="alert" className="rounded-xl bg-danger/10 p-3 text-sm">
          <p>{c.soundError}</p>
          {attempt.mode === 'exam' && attempt.stage === 'written' && (
            <Button
              className="mt-2"
              onClick={() => {
                setAudioError(false);
                setRetryAudio((v) => v + 1);
              }}
            >
              {c.play}
            </Button>
          )}
        </div>
      )}
      {attempt.audioInterrupted && (
        <p className="rounded-xl bg-warn/10 p-3 text-xs text-muted">
          {c.audioInterrupted}
        </p>
      )}
      {attempt.stage === 'written' && (
        <Written
          attempt={attempt}
          setAttempt={setAttempt}
          copy={c}
          now={now}
          focusQuestion={focusQuestion}
          busy={busy}
          play={play}
          stopAudio={stopAudio}
          clips={clips}
          saveClip={saveClip}
        />
      )}
      {attempt.stage === 'oral-ready' && (
        <Card className="space-y-4">
          <h2 className="text-xl font-bold">{c.oralReady}</h2>
          <p className="text-sm leading-relaxed">{c.oralRules}</p>
          <p className="text-sm text-muted">{c.oralNote}</p>
          <Button
            full
            size="lg"
            onClick={() => {
              stopAudio();
              setAttempt({
                ...attempt,
                stage: 'oral',
                oralEndsAt: Date.now() + ORAL_MS,
              });
            }}
          >
            {attempt.mode === 'exam' ? c.startOral : c.startOralPractice}
          </Button>
        </Card>
      )}
      {attempt.stage === 'oral' && (
        <Oral
          attempt={attempt}
          setAttempt={setAttempt}
          copy={c}
          play={play}
          stopAudio={stopAudio}
          busy={busy}
          clips={clips}
          saveClip={saveClip}
        />
      )}
      {attempt.stage === 'assessment' && (
        <Assessment
          attempt={attempt}
          setAttempt={setAttempt}
          copy={c}
          finish={finish}
          clips={clips}
        />
      )}
      {attempt.stage === 'result' && (
        <Result
          attempt={attempt}
          copy={c}
          restart={() => {
            discardDraft();
          }}
        />
      )}
      <p className="text-xs text-muted">{c.independent}</p>
      {sourceLinks}
    </div>
  );
}
const EMPTY_HISTORY: NonNullable<
  ReturnType<typeof useStore.getState>['progress']['goetheA1']
>['history'] = [];

function Written({
  attempt: a,
  setAttempt,
  copy: c,
  now,
  focusQuestion,
  busy,
  play,
  stopAudio,
  clips,
  saveClip,
}: {
  attempt: GoetheAttempt;
  setAttempt: Setter;
  copy: GoetheCopy;
  now: number;
  focusQuestion?: string;
  busy: boolean;
  play: (text: string, id?: string) => Promise<void>;
  stopAudio: () => void;
  clips: Record<number, string>;
  saveClip: (r: TimedResult, i: number) => void;
}) {
  const test = goetheTest(a.testId);
  const { hearing, reading, form, letter } = test;
  const [section, setSection] = useState(0);
  const [selected, setSelected] = useState([0, 0]);
  const [sheet, setSheet] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const lockedToListening = a.mode === 'exam' && now < a.startedAt + LISTEN_MS;
  const slot = listeningSlot(a.startedAt, now, goetheTrack(test));
  const [showExample, setShowExample] = useState(false);
  useEffect(() => {
    if (!focusQuestion) return;
    const i = hearing.findIndex((q) => q.id === focusQuestion);
    setShowExample(i === -1);
    if (i >= 0) setSelected((prev) => [i, prev[1]]);
  }, [focusQuestion, hearing]);
  const questions = section === 0 ? hearing : reading;
  const q = questions[selected[section] ?? 0];
  const visible = lockedToListening && showExample && slot ? slot.question : q;
  const edit = (patch: Partial<GoetheAttempt>) =>
    setAttempt((prev) =>
      prev && canEditWritten(prev, Date.now()) ? { ...prev, ...patch } : prev,
    );
  const choose = (id: string, answer: number) =>
    setAttempt((prev) =>
      prev && canEditWritten(prev, Date.now())
        ? { ...prev, answers: { ...prev.answers, [id]: answer } }
        : prev,
    );
  function selectQuestion(s: number, i: number) {
    if (a.mode === 'practice') stopAudio();
    setSection(s);
    setSelected((prev) => prev.map((v, j) => (j === s ? i : v)));
    setSheet(false);
    setShowExample(false);
  }
  return (
    <div className="space-y-4">
      {a.mode === 'practice' && (
        <p className="text-sm text-muted">{c.practiceHint}</p>
      )}
      <nav
        aria-label={a.mode === 'practice' ? c.practice : c.written}
        className={`grid gap-2 ${a.mode === 'practice' ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'}`}
      >
        {c.sections.slice(0, a.mode === 'practice' ? 4 : 3).map((title, i) => (
          <button
            key={title}
            type="button"
            disabled={lockedToListening && i > 0}
            onClick={() => {
              if (a.mode === 'practice') stopAudio();
              setSection(i);
              setConfirm(false);
            }}
            aria-current={section === i ? 'step' : undefined}
            className={`min-h-12 rounded-xl border p-2 text-xs font-bold ${section === i ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-surface disabled:opacity-40'}`}
          >
            {title}
          </button>
        ))}
      </nav>
      {section === 0 && a.mode === 'exam' && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl bg-info/10 p-3 text-sm"
        >
          <Headphones size={19} className="shrink-0" />
          <span>
            {!slot ? c.audioEnd : busy ? c.audioPlaying : c.audioWaiting}
            {slot &&
              ` · ${c.part} ${slot.question.part} · ${slot.question.number === 0 ? c.example : `${c.task} ${slot.question.number}`} · ${time(remainingSeconds(slot.end, now))}`}
          </span>
        </div>
      )}
      {section < 2 ? (
        <>
          {a.mode === 'practice' && (
            <label className="block text-sm font-semibold">
              {c.jumpToTask}
              <select
                className="input mt-2 w-full"
                value={selected[section]}
                onChange={(e) =>
                  selectQuestion(section, Number(e.target.value))
                }
              >
                {questions.map((item, i) => (
                  <option key={item.id} value={i}>
                    {c.part} {item.part} · {c.task} {item.number} ·{' '}
                    {a.answers[item.id] === undefined ? c.blank : c.answered}
                  </option>
                ))}
              </select>
            </label>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold">
              {c.sections[section]} · {c.part} {visible.part}
            </h2>
            <button
              type="button"
              onClick={() => setSheet(!sheet)}
              className="min-h-11 rounded-xl border border-border px-3 text-sm"
            >
              {c.sheet}
            </button>
          </div>
          {sheet && (
            <Card>
              <h3 className="mb-3 font-bold">{c.sheet}</h3>
              {[hearing, reading].map((qs, s) => (
                <fieldset
                  key={s}
                  disabled={lockedToListening && s > 0}
                  className="mb-3"
                >
                  <legend className="mb-2 text-xs font-bold text-muted">
                    {c.sections[s]}
                  </legend>
                  <div className="grid grid-cols-5 gap-2 sm:grid-cols-8">
                    {qs.map((item, i) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectQuestion(s, i)}
                        aria-label={`${c.sections[s]} ${item.number} · ${a.answers[item.id] === undefined ? c.blank : c.answered}`}
                        className={`min-h-11 rounded-lg border text-sm ${a.answers[item.id] === undefined ? 'border-border' : 'border-primary bg-primary/10'}`}
                      >
                        {item.number}
                        {a.answers[item.id] !== undefined && (
                          <Check size={11} className="mx-auto" />
                        )}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ))}
            </Card>
          )}
          <p className="text-sm text-muted">
            {section === 0 ? c.listenInstruction : c.readInstruction}{' '}
            {section === 0 &&
              c.repeats.replace('{n}', String(visible.part === 2 ? 1 : 2))}
          </p>
          {!lockedToListening && (
            <details className="rounded-xl border border-border p-3">
              <summary className="cursor-pointer text-sm font-semibold">
                {c.example} · {c.part} {q.part}
              </summary>
              <div className="mt-3 space-y-3">
                {(() => {
                  const ex = (
                    section === 0 ? LISTEN_EXAMPLES : READING_EXAMPLES
                  )[q.part - 1];
                  return (
                    <>
                      <ExamDocument q={ex} copy={c} />
                      <p lang="de">{ex.prompt}</p>
                      {ex.audio && (
                        <Button
                          disabled={busy}
                          onClick={() => void play(ex.audio!)}
                        >
                          {c.play}
                        </Button>
                      )}
                      <p lang="de">
                        {c.solution}: {ex.options[ex.answer]} · {ex.explanation}
                      </p>
                    </>
                  );
                })()}
              </div>
            </details>
          )}
          <Card className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-wide text-primary">
              {visible.number === 0
                ? c.example
                : `${c.task} ${visible.number} / 15`}
            </p>
            <ExamDocument key={visible.id} q={visible} copy={c} />
            <Question
              q={visible}
              answer={a.answers[visible.id]}
              onChoose={(v) => {
                if (visible.number > 0) choose(visible.id, v);
              }}
              copy={c}
              disabled={!canEditWritten(a, now) || visible.number === 0}
            />
            {visible.number === 0 && (
              <p lang="de" className="text-sm text-muted">
                {c.solution}: {visible.options[visible.answer]}
              </p>
            )}
            {section === 0 && canReplay(a, visible.id) && (
              <Button
                disabled={busy}
                onClick={() => void play(visible.audio!, visible.id)}
              >
                <Volume2 size={18} />
                {c.play}
                {(a.plays[visible.id] ?? 0) > 0 && (
                  <span className="text-xs font-normal opacity-80">
                    · {c.played.replace('{n}', String(a.plays[visible.id]))}
                  </span>
                )}
              </Button>
            )}
          </Card>
          <div className="flex justify-between gap-2">
            <Button
              variant="secondary"
              disabled={selected[section] === 0}
              onClick={() => selectQuestion(section, selected[section] - 1)}
            >
              {c.previous}
            </Button>
            <Button
              variant="secondary"
              disabled={selected[section] === 14}
              onClick={() => selectQuestion(section, selected[section] + 1)}
            >
              {c.next}
            </Button>
          </div>
        </>
      ) : section === 3 ? (
        <Oral
          attempt={a}
          setAttempt={setAttempt}
          copy={c}
          play={play}
          stopAudio={stopAudio}
          busy={busy}
          clips={clips}
          saveClip={saveClip}
          embedded
        />
      ) : (
        <div className="space-y-5">
          <h2 className="text-lg font-bold">{c.sections[2]}</h2>
          <Card className="space-y-4">
            <h3 className="font-bold">{c.part} 1 · Formular</h3>
            <p lang="de" className="text-sm leading-relaxed">
              {form.prompt}
            </p>
            <div className="goethe-paper space-y-3 rounded-xl border border-slate-300 p-4">
              <h4
                lang="de"
                className="border-b border-slate-300 pb-3 text-lg font-bold"
              >
                {form.title}
              </h4>
              {form.given.map(([label, value]) => (
                <p key={label} lang="de" className="text-sm">
                  <span className="font-semibold">{label}:</span> {value}
                </p>
              ))}
              {form.fields.map((field, i) => (
                <label
                  key={field.label}
                  lang="de"
                  className="block text-sm font-semibold"
                >
                  {i + 1}. {field.label}
                  <input
                    type="text"
                    value={a.form[i]}
                    onChange={(e) =>
                      edit({
                        form: a.form.map((v, j) =>
                          j === i ? e.target.value.slice(0, 100) : v,
                        ),
                      })
                    }
                    className="mt-1 w-full rounded-lg border px-3 py-2.5"
                    autoComplete="off"
                  />
                </label>
              ))}
            </div>
          </Card>
          <Card className="space-y-3">
            <h3 className="font-bold">{c.part} 2 · Brief</h3>
            <p lang="de">{letter.prompt}</p>
            <ul lang="de" className="list-disc space-y-2 pl-5 text-sm">
              {letter.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p lang="de" className="text-sm text-muted">
              {letter.instruction}
            </p>
            <label className="block text-sm font-semibold">
              {c.yourLetter}
              <textarea
                lang="de"
                rows={8}
                value={a.letter}
                onChange={(e) =>
                  edit({ letter: e.target.value.slice(0, 5000) })
                }
                className="input mt-2 w-full"
                autoComplete="off"
                spellCheck={false}
              />
            </label>
            <p className="text-xs text-muted">
              {wordCount(a.letter)} {c.words}
            </p>
          </Card>
        </div>
      )}
      {!lockedToListening && (
        <div className="rounded-xl border border-border p-4">
          {confirm ? (
            <div className="space-y-3">
              <p>
                {a.mode === 'practice' ? c.finishPracticeHint : c.submitHint}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => {
                    stopAudio();
                    edit({
                      stage:
                        a.mode === 'practice' ? 'assessment' : 'oral-ready',
                    });
                  }}
                >
                  {c.confirm}
                </Button>
                <Button variant="secondary" onClick={() => setConfirm(false)}>
                  {c.cancel}
                </Button>
              </div>
            </div>
          ) : (
            <Button full onClick={() => setConfirm(true)}>
              {a.mode === 'practice' ? c.finishPractice : c.submitWritten}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

function Question({
  q,
  answer,
  onChoose,
  disabled,
  copy: c,
}: {
  q: GoetheQuestion;
  answer?: number;
  onChoose: (value: number) => void;
  disabled: boolean;
  copy: GoetheCopy;
}) {
  return (
    <fieldset lang="de" disabled={disabled} className="space-y-3">
      <legend className="mb-3 text-base font-semibold leading-relaxed">
        {q.prompt}
      </legend>
      <div className={q.pictures ? 'grid grid-cols-3 gap-2' : 'space-y-2'}>
        {q.options.map((option, i) => (
          <label
            key={option}
            className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border p-3 ${answer === i ? 'border-primary bg-primary/10' : 'border-border'} ${q.pictures ? 'flex-col text-center' : ''}`}
          >
            {q.pictures && (
              <div className="goethe-paper grid h-24 w-full place-items-center rounded-lg">
                <Picture kind={q.pictures[i]} />
              </div>
            )}
            <span className="flex items-center gap-2">
              <input
                type="radio"
                name={q.id}
                checked={answer === i}
                onChange={() => onChoose(i)}
                aria-label={`${c.task} ${q.number}: ${option}`}
              />
              {q.options.length === 3 && <b>{String.fromCharCode(97 + i)}.</b>}
              <span>{option}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Oral({
  attempt: a,
  setAttempt,
  copy: c,
  play,
  stopAudio,
  busy,
  clips,
  saveClip,
  embedded = false,
}: {
  attempt: GoetheAttempt;
  setAttempt: Setter;
  copy: GoetheCopy;
  play: (text: string) => Promise<void>;
  stopAudio: () => void;
  busy: boolean;
  clips: Record<number, string>;
  saveClip: (r: TimedResult, i: number) => void;
  embedded?: boolean;
}) {
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      a.spoken.findIndex((v) => !v),
    ),
  );
  const rec = useTimedRecording();
  const speaking = goetheTest(a.testId).speaking;
  const task = speaking[index];
  async function stopRecording() {
    const i = index;
    saveClip(await rec.stop(), i);
  }
  async function selectTask(i: number) {
    stopAudio();
    if (recording) {
      await stopRecording();
      rec.release();
    }
    setIndex(i);
  }
  const recording = rec.status !== 'idle';
  const eligible = a.mode === 'practice' || Date.now() < a.oralEndsAt!;
  return (
    <div className="space-y-4">
      <nav className="grid grid-cols-5 gap-2" aria-label={c.oral}>
        {speaking.map((s, i) => (
          <button
            key={s.id}
            disabled={a.mode === 'exam' && (recording || busy)}
            type="button"
            onClick={() => void selectTask(i)}
            aria-current={i === index ? 'step' : undefined}
            className={`min-h-11 rounded-xl border p-2 font-bold ${i === index ? 'border-primary bg-primary/10' : 'border-border'}`}
          >
            {i + 1}
            {a.spoken[i] && <Check size={12} className="mx-auto" />}
          </button>
        ))}
      </nav>
      <Card className="space-y-4">
        <h2 lang="de" className="font-bold">
          Teil {task.part} · {task.title}
        </h2>
        <div
          lang="de"
          className="goethe-paper mx-auto grid min-h-44 max-w-sm place-items-center rounded-lg border-2 border-slate-600 p-6 text-center font-bold"
        >
          {task.part === 3 ? (
            <div role="img" aria-label={task.cardLabel}>
              <Picture kind={task.card} />
            </div>
          ) : (
            <p className="whitespace-pre-line text-lg">{task.card}</p>
          )}
        </div>
        <p lang="de" className="leading-relaxed">
          {task.instruction}
        </p>
        {task.reply && (
          <Button
            variant="secondary"
            disabled={recording || busy || !eligible}
            onClick={() => void play(task.reply!)}
          >
            <Volume2 size={18} />
            {c.partnerReply}
          </Button>
        )}
        <Button
          variant="secondary"
          disabled={recording || busy || !eligible}
          onClick={() => void play(task.partner)}
        >
          <Volume2 size={18} />
          {index === 0 ? c.introduction : c.partner}
        </Button>
        <p className="text-xs text-muted">{c.recordNote}</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            disabled={busy || rec.status === 'calibrating' || !eligible}
            onClick={() => {
              if (recording) void stopRecording();
              else {
                stopAudio();
                const limit =
                  a.mode === 'practice'
                    ? 180
                    : Math.max(
                        1,
                        Math.min(
                          180,
                          remainingSeconds(a.oralEndsAt!, Date.now()),
                        ),
                      );
                void rec.start(limit, (r) => saveClip(r, index));
              }
            }}
          >
            <Mic size={17} />
            {rec.status === 'calibrating'
              ? c.calibrating
              : recording
                ? c.stopRecord
                : c.record}
          </Button>
          {recording && (
            <span role="status" className="text-sm text-danger">
              ● {c.record}
            </span>
          )}
        </div>
        {rec.micError && (
          <p role="alert" className="text-sm text-muted">
            {c.micError}
          </p>
        )}
        {clips[index] && (
          <audio
            controls
            src={clips[index]}
            className="w-full"
            aria-label={`${c.record} ${index + 1}`}
          />
        )}
        <label className="flex min-h-12 items-center gap-3 rounded-xl border border-border p-3">
          <input
            type="checkbox"
            checked={a.spoken[index]}
            disabled={recording || busy || !eligible}
            onChange={(e) => {
              const checked = e.target.checked;
              setAttempt((prev) =>
                prev &&
                (prev.stage === 'oral' ||
                  (prev.mode === 'practice' && prev.stage === 'written')) &&
                (prev.mode === 'practice' || Date.now() < prev.oralEndsAt!)
                  ? {
                      ...prev,
                      spoken: prev.spoken.map((v, i) =>
                        i === index ? checked : v,
                      ),
                    }
                  : prev,
              );
            }}
          />
          {c.spoken}
        </label>
      </Card>
      <div className="flex justify-between gap-2">
        <Button
          variant="secondary"
          disabled={index === 0 || (a.mode === 'exam' && (recording || busy))}
          onClick={() => void selectTask(index - 1)}
        >
          {c.previous}
        </Button>
        {index < 4 ? (
          <Button
            disabled={a.mode === 'exam' && (recording || busy)}
            onClick={() => void selectTask(index + 1)}
          >
            {c.next}
          </Button>
        ) : !embedded ? (
          <Button
            disabled={recording || busy}
            onClick={() => {
              stopAudio();
              setAttempt((prev) =>
                prev ? { ...prev, stage: 'assessment' } : prev,
              );
            }}
          >
            {c.finishOral}
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function Assessment({
  attempt: a,
  setAttempt,
  copy: c,
  finish,
  clips,
}: {
  attempt: GoetheAttempt;
  setAttempt: Setter;
  copy: GoetheCopy;
  finish: () => void;
  clips: Record<number, string>;
}) {
  const test = goetheTest(a.testId);
  const criteria = [
    ...test.letter.points,
    c.formStyle,
    ...test.speaking.map(
      (s, i) =>
        `Teil ${s.part} · ${i + 1}. ${s.part === 3 ? s.cardShort : s.card}`,
    ),
  ];
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">{c.assess}</h2>
      <p className="text-sm leading-relaxed text-muted">{c.rubric}</p>
      <Card>
        <h3 className="mb-3 font-bold">{c.yourLetter}</h3>
        <p lang="de" className="whitespace-pre-wrap">
          {a.letter || '—'}
        </p>
      </Card>
      <details className="rounded-xl border border-border p-4">
        <summary className="cursor-pointer font-semibold">{c.model}</summary>
        <p lang="de" className="mt-3 whitespace-pre-wrap">
          {test.letter.model}
        </p>
      </details>
      <p className="text-sm text-muted">{c.speakingCriteria}</p>
      {Object.entries(clips).map(([index, url]) => (
        <div key={index}>
          <p className="mb-2 text-xs font-semibold">
            {c.sections[3]} · {Number(index) + 1}
          </p>
          <audio
            controls
            src={url}
            className="w-full"
            aria-label={`${c.record} ${Number(index) + 1}`}
          />
        </div>
      ))}
      {criteria.map((label, i) => (
        <fieldset
          key={i}
          className="rounded-xl border border-border bg-surface p-4"
        >
          <legend className="px-2 text-sm font-semibold">{label}</legend>
          <div className="flex flex-wrap gap-2">
            {[0, 0.5, 1].map((v, j) => (
              <label
                key={v}
                className={`flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-sm ${a.ratings[i] === v ? 'border-primary bg-primary/10' : 'border-border'}`}
              >
                <input
                  type="radio"
                  name={`rating-${i}`}
                  checked={a.ratings[i] === v}
                  onChange={() =>
                    setAttempt((prev) =>
                      prev
                        ? {
                            ...prev,
                            ratings: prev.ratings.map((r, k) =>
                              k === i ? v : r,
                            ),
                          }
                        : prev,
                    )
                  }
                />
                {[c.zero, c.half, c.full][j]}
              </label>
            ))}
          </div>
          {i >= 4 && !a.spoken[i - 4] && (
            <p className="mt-2 text-xs text-muted">
              {c.incomplete} · 0 {c.raw}
            </p>
          )}
        </fieldset>
      ))}
      <Button
        full
        size="lg"
        disabled={!gradeGoethe(a).assessed}
        onClick={finish}
      >
        {c.finish}
      </Button>
    </div>
  );
}

function Result({
  attempt: a,
  copy: c,
  restart,
}: {
  attempt: GoetheAttempt;
  copy: GoetheCopy;
  restart: () => void;
}) {
  const result = gradeGoethe(a);
  const test = goetheTest(a.testId);
  const mistakes = wrongObjective(a).length;
  return (
    <div className="space-y-4">
      <Card className="space-y-3 text-center">
        <p className="text-sm text-muted">
          {c.result} · {c.estimate}
        </p>
        <p className="text-5xl font-extrabold text-primary">
          {result.total}
          <span className="text-lg text-muted">/100</span>
        </p>
        <h2 className="text-xl font-bold">{result.passed ? c.pass : c.fail}</h2>
        <p className="text-sm">{result.complete ? c.complete : c.incomplete}</p>
        <div className="grid grid-cols-2 gap-3 text-left sm:grid-cols-4">
          {result.raw.map((raw, i) => (
            <div key={i} className="rounded-xl bg-surface-2 p-3">
              <p className="text-xs font-semibold">{c.sections[i]}</p>
              <p className="mt-1 text-lg font-bold">{raw}/15</p>
              <p className={i < 2 ? 'mt-0.5 text-[10px] font-semibold text-teal' : 'mt-0.5 text-[10px] font-semibold text-warn'}>{c.tags[i]}</p>
            </div>
          ))}
        </div>
        <p className="text-xs leading-relaxed text-muted">{c.scoreNote}</p>
      </Card>
      {mistakes > 0 && (
        <Link
          to="/mistakes"
          className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-primary/40 bg-primary/5 p-4 text-sm font-semibold"
        >
          <span>{c.toMistakes.replace('{n}', String(mistakes))}</span>
          <span aria-hidden="true">→</span>
        </Link>
      )}
      <Card className="space-y-3">
        <h3 className="font-bold">Schreiben · Teil 1</h3>
        {test.form.fields.map((f, i) => (
          <p key={f.label} lang="de" className="text-sm">
            <b>{f.label}</b>
            <br />
            {c.yours}: {a.form[i] || '—'}
            <br />
            {c.correct}: {f.answers[0]}
          </p>
        ))}
      </Card>
      <details className="rounded-xl border border-border p-4">
        <summary className="cursor-pointer font-bold">{c.review}</summary>
        <p className="mt-3 text-xs text-muted">{c.objective}</p>
        {[...test.hearing, ...test.reading].map((q) => (
          <article
            key={q.id}
            className="mt-5 space-y-2 border-t border-border pt-3"
          >
            <h3 className="text-sm font-bold">
              {q.audio ? 'Hören' : 'Lesen'} {q.number} ·{' '}
              {a.answers[q.id] === q.answer ? '✓' : '✕'}
            </h3>
            <p lang="de" className="font-semibold">
              {q.prompt}
            </p>
            <p lang="de" className="text-sm">
              {c.yours}: {q.options[a.answers[q.id]] ?? '—'} · {c.correct}:{' '}
              {q.options[q.answer]}
            </p>
            {q.audio && (
              <p lang="de" className="rounded-xl bg-surface-2 p-3 text-sm">
                {q.audio}
              </p>
            )}
            <p lang="de" className="text-sm text-muted">
              {q.explanation}
            </p>
          </article>
        ))}
      </details>
      <details className="rounded-xl border border-border p-4">
        <summary className="cursor-pointer font-bold">
          {c.model} · Schreiben / Sprechen
        </summary>
        <p lang="de" className="mt-3 whitespace-pre-wrap text-sm">
          {test.letter.model}
        </p>
        {test.speaking.map((s) => (
          <p key={s.id} lang="de" className="mt-4 whitespace-pre-wrap text-sm">
            <b>{s.title}</b>
            <br />
            {s.model}
          </p>
        ))}
      </details>
      <Button full onClick={restart}>
        {c.restart}
      </Button>
    </div>
  );
}
