// Konuşmacı kulağı (SPEAKING_LAB_SPEC §5.5) v2: aynı cümle farklı seslerden (Avusturya/Almanya/İsviçre),
// uyarlanan hız ve seviyede. Görevler: anlamı seç · ana bilgiyi yakala · aksanı tahmin et.
// Lehçeye yakın satırlar yalnızca Avusturya sesleriyle okunur ve her zaman standart Almancasıyla gösterilir.
// Telefon cümleleri cihazda telefon hattı filtresinden geçer. Zayıf aksan daha sık gelir.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Ear, Mic, Phone, Play, Sparkles, UserRound } from 'lucide-react';
import type { EarLine } from '@/content/speaking';
import { addAttempt, getAttemptsSince, listVoices, voicesForLines } from '@/lib/db';
import type { HumanVoice } from '@/types/lab';
import { fetchGeminiSpeech, getAccessStatus } from '@/lib/labAi';
import type { BlockResult } from '@/lib/labPlanner';
import { fetchSpeech, pickVolume, SPEAKER_POOL, type Speaker, type SpeakerAccent } from '@/lib/speakerPool';
import {
  ACCENTS,
  accentAccuracy,
  accentStats,
  earPool,
  isPhoneLine,
  pickAccentSpeaker,
  pickEarSpeakers,
  pickRateIn,
  rateBand,
  type AccentStats,
  type EarOptions,
  type EarTask,
} from '@/lib/earTrainer';
import { phoneFilter } from '@/lib/phoneAudio';
import { Button, Card, Chip, EmptyState, ProgressBar } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { LOCALES, getLang, translate, useT, type MessageKey } from '@/i18n';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

type Phase = 'loading' | 'unavailable' | 'listening' | 'answer' | 'reveal' | 'done';

interface Take extends Speaker {
  rate: number;
  volume: number;
  url: string;
  /** Gerçek ses (kayıt istasyonu): kişinin adı. */
  human?: string;
  /** Deneysel Gemini sesi: bölge tarzı. */
  ai?: 'salzburg' | 'wien' | 'tirol';
}

function humanTake(v: HumanVoice): Take {
  return { voice: `human:${v.id}`, accent: v.accent, rate: 1, volume: 1, url: URL.createObjectURL(v.blob), human: v.speaker };
}

async function loadVoices(ids: string[]): Promise<Map<string, HumanVoice[]>> {
  try {
    return await voicesForLines(ids);
  } catch {
    return new Map();
  }
}

const NOT_UNDERSTOOD = 'Anlamadım';
const EMPTY_STATS: AccentStats = { 'de-AT': { n: 0, correct: 0 }, 'de-DE': { n: 0, correct: 0 }, 'de-CH': { n: 0, correct: 0 } };
const DEFAULT_OPTS: EarOptions = { task: 'meaning', dialect: false, phone: false };
const STATS_DAYS = 30;

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function loadStats(): Promise<AccentStats> {
  try {
    return accentStats(await getAttemptsSince(Date.now() - STATS_DAYS * 86_400_000));
  } catch {
    return EMPTY_STATS;
  }
}

function accentLabel(a: SpeakerAccent) {
  return tt(`accent.${a}` as MessageKey);
}

/** Bir cümlenin seçenekleri (görev türüne göre) ve doğru cevap. */
function questionFor(line: EarLine, task: EarTask, accent: SpeakerAccent): { options: string[]; right: string; prompt: string } {
  if (task === 'accent') return { options: ACCENTS.map(accentLabel), right: accentLabel(accent), prompt: tt('ear.q.accent') };
  if (task === 'detail' && line.key)
    return { options: [...shuffle(line.key.options), NOT_UNDERSTOOD], right: line.key.options[0], prompt: line.key.q };
  return { options: [...shuffle([line.tr, ...line.distractors]), NOT_UNDERSTOOD], right: line.tr, prompt: 'Was hast du verstanden?' };
}

export function SpeakerEarSession({
  header,
  count = 5,
  options = DEFAULT_OPTS,
  prefer = [],
  onDone,
  fallback,
}: {
  header: React.ReactNode;
  count?: number;
  options?: EarOptions;
  /** Gerçek sesi olan cümle kimlikleri: tura önce bunlar girer. */
  prefer?: string[];
  onDone: (r: BlockResult) => void;
  /** Ses servisi yoksa (oturum içinde) gösterilecek yerel alternatif. */
  fallback?: React.ReactNode;
}) {
  const markActive = useStore((s) => s.markActiveToday);
  const addXp = useStore((s) => s.addXp);
  const [round] = useState(() => {
    const pool = shuffle(earPool(options));
    const pref = new Set(prefer);
    // Gerçek sesli cümleler en fazla turun yarısı kadar öne alınır; tur yine karışık sıralanır.
    const recorded = pool.filter((l) => pref.has(l.id)).slice(0, Math.ceil(count / 2));
    const rest = pool.filter((l) => !recorded.includes(l));
    return shuffle([...recorded, ...rest.slice(0, count - recorded.length)]);
  });
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('loading');
  const [takes, setTakes] = useState<Take[]>([]);
  const [heard, setHeard] = useState(0);
  const [question, setQuestion] = useState<{ options: string[]; right: string; prompt: string } | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [firstCorrect, setFirstCorrect] = useState<boolean | null>(null);
  const [knew, setKnew] = useState(0);
  const stats = useRef<Promise<AccentStats> | null>(null);
  const voices = useRef<Promise<Map<string, HumanVoice[]>> | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const urls = useRef<string[]>([]);
  const itemStart = useRef(Date.now());

  const line: EarLine | undefined = round[idx];
  const phone = line ? isPhoneLine(line, options) : false;

  function release() {
    audio.current?.pause();
    for (const u of urls.current) URL.revokeObjectURL(u);
    urls.current = [];
  }

  useEffect(() => {
    let alive = true;
    const l = round[idx];
    if (!l) return;
    setPhase('loading');
    setHeard(0);
    setPicked(null);
    setFirstCorrect(null);
    setQuestion(null);
    itemStart.current = Date.now();
    stats.current ??= loadStats();
    voices.current ??= loadVoices(round.map((r) => r.id));
    void Promise.all([stats.current, voices.current])
      .then(async ([st, humans]) => {
        const own = humans.get(l.id) ?? [];
        const human = own.length ? own[Math.floor(Math.random() * own.length)] : undefined;
        const band = rateBand(st);
        // Aksan görevinde her aksandan bir ses; çalınan hedef zayıf aksana ağırlıklı.
        const speakers =
          options.task === 'accent'
            ? (() => {
                const target = pickAccentSpeaker(st);
                const others = ACCENTS.filter((a) => a !== target.accent).map((a) => {
                  const v = SPEAKER_POOL.filter((s) => s.accent === a);
                  return v[Math.floor(Math.random() * v.length)];
                });
                return [target, ...others];
              })()
            : pickEarSpeakers(l, st);
        const usePhone = isPhoneLine(l, options);
        const t: Take[] = await Promise.all(
          speakers.map(async (s) => {
            const rate = pickRateIn(band);
            let blob = await fetchSpeech(l.de, s.voice);
            if (usePhone) blob = await phoneFilter(blob);
            return { ...s, rate, volume: pickVolume(), url: URL.createObjectURL(blob) };
          }),
        );
        // Gerçek ses varsa ilk dinleme o olur (aksan görevinde hedef olarak), sentetikler karşılaştırma için kalır.
        const drop = (x: Take | undefined) => x && URL.revokeObjectURL(x.url);
        if (human) {
          const h = humanTake(human);
          if (options.task === 'accent') drop(t.splice(t.findIndex((x) => x.accent === h.accent), 1)[0]);
          else drop(t.pop());
          t.unshift(h);
        }
        // Deneysel Gemini "bölge tarzı" ikinci dinleme olur; başarısızsa Azure sesleriyle devam.
        if (options.gemini && options.task !== 'accent') {
          try {
            let g = await fetchGeminiSpeech(l.de, options.gemini);
            if (usePhone) g = await phoneFilter(g);
            drop(t.pop());
            t.splice(1, 0, { voice: `gemini:${options.gemini}`, accent: 'de-AT', rate: 1, volume: 1, url: URL.createObjectURL(g), ai: options.gemini });
          } catch {
            // yoksay
          }
        }
        urls.current.push(...t.map((x) => x.url));
        if (!alive) return;
        setTakes(t);
        setQuestion(questionFor(l, options.task, t[0].accent));
        play(t[0]);
        setHeard(1);
      })
      .catch(() => alive && setPhase('unavailable'));
    return () => {
      alive = false;
      release();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  function play(t: Take, then: Phase = 'answer') {
    audio.current?.pause();
    const a = new Audio(t.url);
    a.volume = t.volume;
    a.playbackRate = t.rate;
    audio.current = a;
    setPhase((p) => (p === 'reveal' ? p : 'listening'));
    const done = () => setPhase((p) => (p === 'listening' ? then : p));
    a.onended = done;
    a.onerror = done;
    Promise.resolve(a.play()).catch(done);
  }

  function choose(o: string) {
    if (!line || !question) return;
    setPicked(o);
    const correct = o === question.right;
    if (firstCorrect === null) {
      setFirstCorrect(correct);
      if (correct) setKnew((k) => k + 1);
      void addAttempt({
        id: `ear-${itemStart.current}-${line.id}`,
        exerciseType: 'speaker-ear',
        contentId: line.id,
        startedAt: itemStart.current,
        durationMs: Date.now() - itemStart.current,
        metrics: {},
        correct,
        accent: takes[0]?.accent,
        earTask: options.task,
      }).catch(() => {});
      // İkinci şans: başka bir konuşmacıdan (aksan görevinde yok).
      if (!correct && options.task !== 'accent' && takes[1]) {
        setPicked(null);
        setHeard(2);
        play(takes[1]);
        return;
      }
    }
    setPhase('reveal');
  }

  function next() {
    if (idx + 1 >= round.length) {
      release();
      markActive();
      addXp(knew * 2);
      setPhase('done');
      return;
    }
    setIdx((i) => i + 1);
  }

  if (!round.length || phase === 'unavailable') {
    if (round.length && fallback) return <>{fallback}</>;
    return (
      <div className="px-4 pt-2">
        {header}
        <EmptyState icon="🔈" title={round.length ? tt('ear.need') : tt('ear.emptyPool')} desc={round.length ? tt('ear.needDesc') : ''} />
        <Button full variant="secondary" className="mt-4" onClick={() => onDone({ kind: 'ear', knew: 0, total: 0 })}>
          {tt('ear.skip')}
        </Button>
      </div>
    );
  }

  if (phase === 'done') {
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        {header}
        <Card className="space-y-2 text-center">
          <p className="text-lg font-bold">{tt('ear.done')}</p>
          <p className="text-3xl font-extrabold text-teal">
            {knew}/{round.length}
          </p>
          <p className="text-sm text-muted">{tt('ear.firstListen')}</p>
          <Button full onClick={() => onDone({ kind: 'ear', knew, total: round.length })}>
            {tt('ex.continue')}
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-4 pt-2">
      {header}
      <ProgressBar value={(idx / round.length) * 100} className="mb-4" />

      <Card className="space-y-3">
        {phone && (
          <p className="flex items-center gap-1.5 text-xs font-semibold text-muted">
            <Phone size={14} aria-hidden /> {tt('ear.phone')}
          </p>
        )}
        {phase === 'loading' && <p className="py-6 text-center font-bold text-muted">{tt('ear.loading')}</p>}
        {phase === 'listening' && (
          <p className="py-6 text-center text-lg font-bold" aria-live="polite">
            <Ear size={20} className="mr-2 inline" /> {tt('lab.listen')} {heard > 1 && <span className="text-sm text-muted">{tt('ear.other')}</span>}
          </p>
        )}
        {(phase === 'answer' || phase === 'reveal') && question && (
          <>
            <p className="text-lg font-bold">{heard > 1 && phase === 'answer' ? tt('ear.again') : question.prompt}</p>
            <div className="grid gap-2">
              {question.options.map((o) => {
                const isRight = o === question.right;
                return (
                  <button
                    key={o}
                    type="button"
                    disabled={phase === 'reveal'}
                    onClick={() => choose(o)}
                    className={cn(
                      'rounded-xl border px-3 py-3 text-left text-sm font-semibold transition-colors',
                      phase === 'reveal' && isRight && 'border-teal bg-teal/15',
                      phase === 'reveal' && picked === o && !isRight && 'border-danger bg-danger/10',
                      phase !== 'reveal' && 'border-border hover:bg-surface-2',
                    )}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </Card>

      {phase === 'reveal' && line && (
        <Card className="mt-4 space-y-3 border-primary/40 bg-primary-soft">
          <p className="font-bold" lang="de">
            {line.de}
          </p>
          {line.std && (
            <p className="text-sm" lang="de">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted">{tt('ear.std')} </span>
              {line.std}
            </p>
          )}
          <p className="text-sm text-muted">{line.tr}</p>
          {line.words && line.words.length > 0 && (
            <ul className="flex flex-wrap gap-1.5" aria-label={tt('ear.words')}>
              {line.words.map(([at, std]) => (
                <li key={at} lang="de" className="rounded-full bg-surface px-2.5 py-1 text-xs">
                  <strong>{at}</strong> = {std}
                </li>
              ))}
            </ul>
          )}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-muted">{tt('ear.compare')}</p>
            {takes.map((t, i) => (
              <button
                key={`${t.voice}-${i}`}
                type="button"
                onClick={() => play(t, 'reveal')}
                className="flex w-full items-center gap-2 rounded-lg bg-surface px-3 py-2 text-left text-sm"
                aria-label={tt('ear.speakerAria', { n: i + 1, a: accentLabel(t.accent) })}
              >
                <Play size={16} className="shrink-0 text-primary" />
                <span className="flex-1 font-semibold">
                  {t.human ? (
                    <>
                      <UserRound size={14} className="mr-1 inline text-primary" aria-hidden />
                      {t.human}
                    </>
                  ) : t.ai ? (
                    <>
                      <Sparkles size={14} className="mr-1 inline text-primary" aria-hidden />
                      {tt(`ear.gemini.${t.ai}` as MessageKey)}
                    </>
                  ) : (
                    tt('ear.speaker', { n: i + 1 })
                  )}
                </span>
                <Chip>{t.human ? tt('ear.real') : t.ai ? tt('ear.aiChip') : accentLabel(t.accent)}</Chip>
                {!t.human && !t.ai && (
                  <span className="tabular-nums text-xs text-muted">{t.rate.toLocaleString(LOCALES[getLang()], { minimumFractionDigits: 2, maximumFractionDigits: 2 })}×</span>
                )}
              </button>
            ))}
          </div>
        </Card>
      )}

      <div className="mt-auto pb-6 pt-5">
        {phase === 'answer' && heard > 1 && takes[1] && (
          <Button full size="lg" variant="secondary" onClick={() => play(takes[1])}>
            {tt('lab.listenAgain')}
          </Button>
        )}
        {phase === 'reveal' && (
          <Button full size="lg" onClick={next}>
            {idx + 1 >= round.length ? tt('lab.finish') : tt('lab.nextItem')}
          </Button>
        )}
      </div>
    </div>
  );
}

/** Başlangıç ekranı: görev türü, lehçe/telefon seçenekleri ve aksan profilin. */
export function SpeakerEarSetup({
  header,
  onStart,
  onStation,
}: {
  header: React.ReactNode;
  onStart: (opts: EarOptions, count: number, prefer: string[]) => void;
  onStation: () => void;
}) {
  const { t } = useT();
  const [opts, setOpts] = useState<EarOptions>({ task: 'meaning', dialect: true, phone: false, gemini: null });
  const [speechOk, setSpeechOk] = useState(false);
  const [count, setCount] = useState(5);
  const [stats, setStats] = useState<AccentStats | null>(null);
  const [recorded, setRecorded] = useState<string[]>([]);
  useEffect(() => {
    let alive = true;
    void loadStats().then((s) => alive && setStats(s));
    void Promise.resolve()
      .then(() => getAccessStatus())
      .then((s) => alive && setSpeechOk(!!(s?.speechConfigured && s.authorized)))
      .catch(() => {});
    void Promise.resolve()
      .then(() => listVoices())
      .then((v) => alive && setRecorded([...new Set(v.map((x) => x.lineId))]))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  const poolSize = useMemo(() => earPool(opts).length, [opts]);
  const tasks: EarTask[] = ['meaning', 'detail', 'accent'];

  return (
    <div className="space-y-4 px-4 pb-8 pt-2">
      {header}
      <Card className="space-y-3">
        <fieldset className="space-y-1">
          <legend className="mb-1 text-sm font-semibold">{t('ear.task')}</legend>
          {tasks.map((k) => (
            <label key={k} className="flex min-h-11 items-start gap-3 py-1 text-sm">
              <input type="radio" name="ear-task" className="mt-1" checked={opts.task === k} onChange={() => setOpts((o) => ({ ...o, task: k }))} />
              <span>
                <span className="block font-medium">{t(`ear.task.${k}` as MessageKey)}</span>
                <span className="block text-xs text-muted">{t(`ear.task.${k}.d` as MessageKey)}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <label className={cn('flex min-h-11 items-start gap-3 py-1 text-sm', opts.task === 'accent' && 'opacity-50')}>
          <input type="checkbox" className="mt-1" disabled={opts.task === 'accent'} checked={opts.dialect} onChange={(e) => setOpts((o) => ({ ...o, dialect: e.target.checked }))} />
          <span>
            <span className="block font-medium">{t('ear.optDialect')}</span>
            <span className="block text-xs text-muted">{t('ear.optDialect.d')}</span>
          </span>
        </label>
        <label className="flex min-h-11 items-start gap-3 py-1 text-sm">
          <input type="checkbox" className="mt-1" checked={opts.phone} onChange={(e) => setOpts((o) => ({ ...o, phone: e.target.checked }))} />
          <span>
            <span className="block font-medium">{t('ear.optPhone')}</span>
            <span className="block text-xs text-muted">{t('ear.optPhone.d')}</span>
          </span>
        </label>
        {speechOk && (
          <label className={cn('block text-sm', opts.task === 'accent' && 'opacity-50')}>
            <span className="block font-medium">{t('ear.optGemini')}</span>
            <span className="block text-xs text-muted">{t('ear.optGemini.d')}</span>
            <select
              className="input mt-1"
              disabled={opts.task === 'accent'}
              value={opts.gemini ?? ''}
              onChange={(e) => setOpts((o) => ({ ...o, gemini: (e.target.value || null) as EarOptions['gemini'] }))}
            >
              <option value="">{t('ear.gemini.off')}</option>
              {(['salzburg', 'wien', 'tirol'] as const).map((s) => (
                <option key={s} value={s}>
                  {t(`ear.gemini.${s}` as MessageKey)}
                </option>
              ))}
            </select>
          </label>
        )}
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">{t('ear.count')}</span>
          {[5, 10].map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={count === n}
              onClick={() => setCount(n)}
              className={cn('min-h-11 rounded-xl border px-4 text-sm font-semibold', count === n ? 'border-primary bg-primary/10 text-primary' : 'border-border')}
            >
              {n}
            </button>
          ))}
        </div>
      </Card>

      {stats && ACCENTS.some((a) => stats[a].n > 0) && (
        <Card className="space-y-2">
          <p className="text-sm font-semibold">{t('ear.profile')}</p>
          {ACCENTS.map((a) => {
            const pct = Math.round(accentAccuracy(stats[a]) * 100);
            return (
              <div key={a} className="flex items-center gap-3 text-sm">
                <span className="w-20 shrink-0">{accentLabel(a)}</span>
                <ProgressBar value={stats[a].n ? pct : 0} className="flex-1" />
                <span className="w-16 shrink-0 text-right text-xs tabular-nums text-muted">
                  {stats[a].n ? `${stats[a].correct}/${stats[a].n}` : '—'}
                </span>
              </div>
            );
          })}
          <p className="text-xs text-muted">{t('ear.profile.d')}</p>
        </Card>
      )}

      <Button full size="lg" disabled={!poolSize} onClick={() => onStart(opts, Math.min(count, poolSize), recorded)}>
        {t('ear.start')}
      </Button>

      <button type="button" onClick={onStation} className="card flex w-full items-center gap-3 p-3 text-left">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
          <Mic size={20} aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-bold">{t('vs.title')}</span>
          <span className="block text-xs text-muted">{recorded.length ? t('vs.entryN', { n: recorded.length }) : t('vs.entry')}</span>
        </span>
      </button>
    </div>
  );
}
