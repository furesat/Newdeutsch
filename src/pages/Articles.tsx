// Artikel-Trainer: der/die/das refleksi. Ders kelimelerinden isimler, Leitner kutuları (kv articles:<profileId>).
import { studiedModuleIds } from '@/lib/moduleAccess';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { Check, Lightbulb, X } from 'lucide-react';
import { PageHeader } from '@/components/Layout';
import { Button, Card, ProgressBar } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { PronunciationPractice } from '@/components/ui/PronunciationPractice';
import { practiceCourse, practiceStarters } from '@/content/course';
import { useTeamAccess } from '@/lib/teamAccess';
import {
  answerArticle,
  articleHint,
  articleStats,
  buildArticleSession,
  collectArticleNouns,
  MAX_BOX,
  NEW_PER_SESSION,
  type ArticleHint,
  type ArticleNoun,
} from '@/lib/articles';
import { loadArticles, updateArticles } from '@/lib/db';
import { recordMistake } from '@/features/mistakes/mistakeSource';
import { useStore } from '@/store/useStore';
import { haptic } from '@/lib/haptics';
import { cn } from '@/lib/utils';
import { useT } from '@/i18n';
import type { Article } from '@/types/content';

const ARTICLES: Article[] = ['der', 'die', 'das'];
/** Mevcut artikel renk token'ları (tailwind der/die/das); renk tek ipucu değil, metin de var. */
const TONE: Record<Article, string> = {
  der: 'border-der/60 bg-der/10 text-der',
  die: 'border-die/60 bg-die/10 text-die',
  das: 'border-das/60 bg-das/10 text-das',
};
const TONE_TEXT: Record<Article, string> = { der: 'text-der', die: 'text-die', das: 'text-das' };

export default function Articles() {
  const { t } = useT();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const unlockedModules = useStore((s) => s.progress.unlockedModules);
  const completedLessons = useStore((s) => s.progress.completedLessons);
  const courseLang = useStore((s) => s.settings.courseLang);
  const team = useTeamAccess();
  const course = useMemo(() => practiceCourse(courseLang, team), [courseLang, team]);
  // Çalışılan modüller: sırayla açılanlar + kilitsiz modda dersi bitirilenler.
  const unlocked = useMemo(
    () => studiedModuleIds(course, { unlockedModules: [...unlockedModules, ...practiceStarters(course)], completedLessons }),
    [course, unlockedModules, completedLessons],
  );
  const nouns = useMemo(() => collectArticleNouns(course), [course]);
  const store = useLiveQuery(() => loadArticles(profileId), [profileId]);
  const [session, setSession] = useState<ArticleNoun[] | null>(null);
  const now = Date.now();
  const stats = store ? articleStats(nouns, store, unlocked, now) : null;

  if (session && store)
    return <ArticleSession items={session} nouns={nouns} onExit={() => setSession(null)} />;

  const canStart = !!stats && stats.due + stats.fresh > 0;
  return (
    <div className="space-y-4 px-4 pb-8 pt-5">
      <PageHeader title={t('art.title')} subtitle={t('art.sub')} />
      {stats && (
        <>
          <Card className="space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-semibold">{t('art.progress', { s: stats.seen, n: stats.total })}</p>
              <p className="text-xs text-muted">{t('art.mastered', { n: stats.mastered })}</p>
            </div>
            <div className="grid grid-cols-5 items-end gap-2" role="list" aria-label={t('art.boxes')}>
              {stats.boxes.map((count, i) => {
                const max = Math.max(1, ...stats.boxes);
                return (
                  <div key={i} role="listitem" className="text-center">
                    <div className="mx-auto flex h-20 w-full items-end overflow-hidden rounded-lg bg-surface-2">
                      <div
                        className="w-full rounded-lg bg-primary/70 transition-[height]"
                        style={{ height: `${Math.round((count / max) * 100)}%` }}
                      />
                    </div>
                    <p className="mt-1 text-sm font-bold tabular-nums">{count}</p>
                    <p className="text-[10px] text-muted">{t('art.box', { n: i + 1 })}</p>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-muted">{t('art.how', { n: MAX_BOX })}</p>
          </Card>
          {canStart ? (
            <Button full size="lg" onClick={() => setSession(buildArticleSession(nouns, store!, unlocked, Date.now()))}>
              {t('art.start', { d: stats.due, f: Math.min(stats.fresh, NEW_PER_SESSION) })}
            </Button>
          ) : (
            <Card className="space-y-2 text-center text-sm">
              <p className="font-semibold">{t('art.noneDue')}</p>
              <p className="text-muted">{t('art.unlockMore')}</p>
              <Link to="/curriculum" className="inline-block py-2 font-semibold text-primary">
                {t('art.toCurriculum')}
              </Link>
            </Card>
          )}
        </>
      )}
    </div>
  );
}

function hintText(h: ArticleHint, t: ReturnType<typeof useT>['t']): string {
  switch (h.kind) {
    case 'suffix':
      return t('art.hint.suffix', { s: h.suffix, a: h.article });
    case 'compound':
      return t('art.hint.compound', { b: `${h.article} ${h.base}`, a: h.article });
    case 'season':
      return t('art.hint.season');
    case 'weather':
      return t('art.hint.weather');
  }
}

function ArticleSession({ items, nouns, onExit }: { items: ArticleNoun[]; nouns: ArticleNoun[]; onExit: () => void }) {
  const { t } = useT();
  // Yanlış bilinen isim turun sonunda bir kez daha sorulur (puana sayılmaz).
  const [queue, setQueue] = useState(items);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<Article | null>(null);
  const [score, setScore] = useState({ right: 0, wrong: 0 });
  const [retried, setRetried] = useState<Set<string>>(() => new Set());
  const item = queue[idx];
  const isRetry = idx >= items.length;

  function choose(a: Article) {
    if (picked || !item) return;
    const ok = a === item.article;
    setPicked(a);
    haptic(ok ? 'success' : 'error');
    if (isRetry) return;
    setScore((s) => (ok ? { ...s, right: s.right + 1 } : { ...s, wrong: s.wrong + 1 }));
    void updateArticles((s) => answerArticle(s, item.noun, ok)).catch(() => {});
    if (!ok) {
      recordMistake({
        source: 'article',
        item: {
          kind: 'mc',
          promptMd: `**___ ${item.noun}** (${item.tr})`,
          options: ARTICLES,
          correctIndex: ARTICLES.indexOf(item.article),
        },
      });
      if (!retried.has(item.noun)) {
        setRetried((r) => new Set(r).add(item.noun));
        setQueue((q) => [...q, item]);
      }
    }
  }
  function next() {
    setPicked(null);
    setIdx((i) => i + 1);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (!picked && ['1', '2', '3'].includes(e.key)) choose(ARTICLES[Number(e.key) - 1]);
      else if (picked && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!item) {
    const total = score.right + score.wrong;
    return (
      <div className="grid min-h-[70dvh] place-items-center px-4">
        <Card className="w-full max-w-sm space-y-3 text-center">
          <p className="text-5xl font-extrabold text-primary tabular-nums">
            {score.right}
            <span className="text-lg text-muted">/{total}</span>
          </p>
          <h2 className="text-xl font-bold">{t('art.doneTitle')}</h2>
          {score.wrong > 0 && <p className="text-sm text-muted">{t('art.doneMistakes', { n: score.wrong })}</p>}
          <Button full onClick={onExit}>
            {t('art.back')}
          </Button>
        </Card>
      </div>
    );
  }

  const correct = picked === item.article;
  const hint = picked ? articleHint(item, nouns) : null;
  return (
    <div className="space-y-5 px-4 pb-8 pt-4">
      <header className="flex items-center gap-3">
        <button type="button" onClick={onExit} aria-label={t('art.back')} className="rounded-full p-1.5 text-muted hover:bg-surface-2">
          <X size={22} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
            {isRetry ? t('art.retry') : t('art.title')}
          </p>
          <ProgressBar value={(Math.min(idx, items.length) / items.length) * 100} />
        </div>
        <span className="text-xs font-semibold tabular-nums text-muted">
          {Math.min(idx + 1, items.length)}/{items.length}
        </span>
      </header>

      <Card className="py-8 text-center">
        <p lang="de" className="text-4xl font-extrabold tracking-tight">
          {picked ? (
            <span className={cn('mr-2', TONE_TEXT[item.article])}>
              {item.article}
            </span>
          ) : (
            <span className="mr-2 text-muted">___</span>
          )}
          {item.noun}
        </p>
        <p className="mt-2 text-sm text-muted">{item.tr}</p>
      </Card>

      <div className="grid grid-cols-3 gap-3" role="group" aria-label={t('art.choose')}>
        {ARTICLES.map((a, i) => (
          <button
            key={a}
            type="button"
            lang="de"
            disabled={!!picked}
            onClick={() => choose(a)}
            aria-keyshortcuts={String(i + 1)}
            className={cn(
              'min-h-16 rounded-2xl border-2 text-xl font-extrabold transition active:scale-95 disabled:active:scale-100',
              TONE[a],
              picked && a !== item.article && a !== picked && 'opacity-40',
              picked === a && !correct && 'ring-2 ring-danger',
              picked && a === item.article && 'ring-2 ring-teal',
            )}
          >
            {a}
          </button>
        ))}
      </div>

      {picked && (
        <div className="space-y-3" aria-live="polite">
          <div className={cn('rounded-xl p-3 text-sm', correct ? 'bg-teal/15 text-teal' : 'bg-danger/15 text-danger')}>
            <p className="flex items-center gap-2 font-bold">
              {correct ? <Check size={18} /> : <X size={18} />} {correct ? t('ex.correct') : t('ex.wrong')}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-text" lang="de">
              <strong>
                {item.article} {item.noun}
              </strong>
              {item.plural && <span className="text-muted">· {item.plural}</span>}
              <SpeakButton text={`${item.article} ${item.noun}`} size={16} />
              <PronunciationPractice
                text={`${item.article} ${item.noun}`}
                className="contents"
                buttonClassName="h-8 w-8"
                feedbackClassName="basis-full"
                size={16}
              />
            </div>
          </div>
          {hint && (
            <p className="flex items-start gap-2 rounded-xl bg-surface-2 p-3 text-sm">
              <Lightbulb size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden />
              <span>{hintText(hint, t)}</span>
            </p>
          )}
          <Button full size="lg" onClick={next} autoFocus>
            {t('ex.continue')}
          </Button>
        </div>
      )}
    </div>
  );
}
