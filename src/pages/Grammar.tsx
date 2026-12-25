import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, ChevronDown, ChevronRight, Search, Shapes, Sigma, MessageCircle } from 'lucide-react';
import { useT } from '@/i18n';
import { GRAMMAR_BANK, GRAMMAR_CATEGORIES, GRAMMAR_LEVELS, findGrammarTopics, type BankTopic, type GrammarCategory, type GrammarLevel } from '@/content/grammarBank';
import { GrammarBlockView } from '@/features/lesson/blocks';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { getModule } from '@/content/course';
import { PageHeader } from '@/components/Layout';
import { Button, Card, EmptyState } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';
import { LessonVideo } from '@/features/lesson/LessonVideo';
import { topicVideo } from '@/lib/lessonVideo';
import { mcSeed, randomSeed, shuffleMc } from '@/lib/mcShuffle';

type ReadingMode = 'both' | 'formula' | 'story';

function Practice({ topic }: { topic: BankTopic }) {
  const { t } = useT();
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState('');
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [seed, setSeed] = useState(randomSeed);
  const total = topic.checks.length;
  const done = index >= total;
  const check = topic.checks[Math.min(index, total - 1)];
  // Content lists the answer first; show a stable per-attempt order. Answers are compared as text.
  const options = useMemo(
    () => shuffleMc(check.options.length, check.options.indexOf(check.answer), mcSeed(seed, index, check.prompt)).order.map((i) => check.options[i]),
    [check, seed, index],
  );
  const correct = choice === check.answer;
  function submit() {
    setChecked(true);
    if (correct) setScore((n) => n + 1);
  }
  function next() {
    setIndex((i) => i + 1);
    setChoice('');
    setChecked(false);
  }
  function restart() {
    setIndex(0);
    setChoice('');
    setChecked(false);
    setScore(0);
    setSeed(randomSeed());
  }
  return (
    <Card className="space-y-3 bg-surface-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-bold">{t('gram.check')}</h4>
        {total > 1 && !done && <span className="text-xs text-muted">{t('gram.question', { i: index + 1, n: total })}</span>}
      </div>
      {done ? (
        <div role="status" className="space-y-3">
          <p className="font-bold">{t('gram.score', { n: score, total })}</p>
          <Button size="sm" variant="secondary" onClick={restart}>{t('gram.restart')}</Button>
        </div>
      ) : (
        <>
          <fieldset className="space-y-2" disabled={checked} lang="tr">
            <legend className="mb-2 text-sm font-medium">{check.prompt}</legend>
            {options.map((option) => (
              <label key={option} className={cn('flex cursor-pointer items-start gap-3 rounded-xl border border-border px-3 py-3 text-sm', choice === option && 'border-primary bg-primary/10')}>
                <input type="radio" name={`grammar-${topic.id}-${index}`} value={option} checked={choice === option} onChange={() => setChoice(option)} className="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
                <span className="min-w-0 break-words">{option}</span>
              </label>
            ))}
          </fieldset>
          {!checked ? (
            <Button size="sm" disabled={!choice} onClick={submit}>{t('gram.checkAnswer')}</Button>
          ) : (
            <>
              <div role="status" className="space-y-1 text-sm">
                <p className="font-bold">{t(correct ? 'gram.correct' : 'gram.tryAgain')}</p>
                {!correct && <p>{t('gram.answer')}: <strong>{check.answer}</strong></p>}
                <p lang="tr">{check.explanation}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {total > 1 && <Button size="sm" onClick={next}>{index + 1 < total ? t('gram.next') : t('gram.finish')}</Button>}
                <Button size="sm" variant="secondary" onClick={() => { setChoice(''); setChecked(false); if (correct) setScore((n) => n - 1); }}>{t('gram.retry')}</Button>
              </div>
            </>
          )}
        </>
      )}
      <p className="text-xs text-muted">{t('gram.practiceNote')}</p>
    </Card>
  );
}

function TopicLinks({ topic, onOpen }: { topic: BankTopic; onOpen: (id: string) => void }) {
  const { t } = useT();
  const related = topic.related.map((id) => GRAMMAR_BANK.find((g) => g.id === id)).filter((g): g is BankTopic => !!g);
  const modules = topic.modules.map((id) => getModule(id)).filter((m): m is NonNullable<ReturnType<typeof getModule>> => !!m);
  if (!related.length && !modules.length) return null;
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {related.length > 0 && (
        <section aria-labelledby={`related-${topic.id}`} className="min-w-0">
          <h4 id={`related-${topic.id}`} className="mb-2 text-sm font-bold">{t('gram.related')}</h4>
          <ul className="flex flex-wrap gap-2">
            {related.map((g) => (
              <li key={g.id}>
                <button type="button" onClick={() => onOpen(g.id)} className="min-h-11 rounded-xl border border-border bg-surface px-3 py-2 text-left text-sm hover:bg-surface-2">
                  <span className="mr-1 text-xs font-bold text-primary">{g.level}</span><span lang="tr">{g.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {modules.length > 0 && (
        <section aria-labelledby={`course-${topic.id}`} className="min-w-0">
          <h4 id={`course-${topic.id}`} className="mb-2 text-sm font-bold">{t('gram.inCourse')}</h4>
          <ul className="space-y-2">
            {modules.map((m) => (
              <li key={m.id}>
                <Link to={`/module/${m.id}`} className="flex min-h-11 items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm hover:bg-surface-2">
                  <span className="min-w-0 flex-1" lang="tr">{m.title}</span>
                  <ChevronRight size={16} aria-hidden className="shrink-0 text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function TopicLesson({ topic, mode, onOpen }: { topic: BankTopic; mode: ReadingMode; onOpen: (id: string) => void }) {
  const video = topicVideo(topic.id);
  const { t } = useT();
  return (
    <div className="space-y-5 border-t border-border p-4 sm:p-5">
      {video && <LessonVideo video={video} heading="h4" />}
      <div className={cn('grid gap-3', mode === 'both' && 'lg:grid-cols-2')}>
        {mode !== 'story' && (
          <section aria-labelledby={`formula-${topic.id}`} className="min-w-0 rounded-xl border border-primary/30 bg-primary/5 p-4">
            <h4 id={`formula-${topic.id}`} className="mb-3 flex items-center gap-2 font-bold"><Sigma size={17} aria-hidden />{t('gram.formula')}</h4>
            <p className="break-words rounded-lg bg-surface px-3 py-3 font-mono text-sm leading-relaxed" lang="tr">{topic.formula}</p>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed" lang="tr">
              {topic.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </section>
        )}
        {mode !== 'formula' && (
          <section aria-labelledby={`story-${topic.id}`} className="min-w-0 rounded-xl border border-info/30 bg-info/5 p-4">
            <h4 id={`story-${topic.id}`} className="mb-3 flex items-center gap-2 font-bold"><MessageCircle size={17} aria-hidden />{t('gram.story')}</h4>
            <p className="text-sm leading-relaxed" lang="tr">{topic.story}</p>
          </section>
        )}
      </div>
      <div lang="tr"><GrammarBlockView block={topic.block} /></div>
      {topic.moreExamples.length > 0 && (
        <section aria-labelledby={`more-${topic.id}`}>
          <h4 id={`more-${topic.id}`} className="mb-2 text-sm font-bold">{t('gram.moreExamples')}</h4>
          <ul className="space-y-2">
            {topic.moreExamples.map((ex) => (
              <li key={ex.de} className="flex items-start gap-2 rounded-xl bg-surface-2 px-3 py-2">
                <SpeakButton text={ex.de} />
                <span className="min-w-0"><span className="block break-words font-medium" lang="de">{ex.de}</span><span className="block break-words text-sm text-muted" lang="tr">{ex.tr}</span></span>
              </li>
            ))}
          </ul>
        </section>
      )}
      <Practice key={topic.id} topic={topic} />
      <TopicLinks topic={topic} onOpen={onOpen} />
    </div>
  );
}

export default function Grammar() {
  const { t } = useT();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const levelParam = params.get('level');
  const categoryParam = params.get('category');
  const level: GrammarLevel | 'all' = GRAMMAR_LEVELS.find((v) => v === levelParam) ?? 'all';
  const category: GrammarCategory | 'all' = GRAMMAR_CATEGORIES.find((v) => v === categoryParam) ?? 'all';
  const modeParam = params.get('view');
  const mode: ReadingMode = modeParam === 'formula' || modeParam === 'story' ? modeParam : 'both';
  const openId = params.get('topic');
  const filtered = useMemo(() => findGrammarTopics(q, level, category), [q, level, category]);
  const invalidTopic = !!openId && !GRAMMAR_BANK.some((g) => g.id === openId);
  const hasFilters = !!q || level !== 'all' || category !== 'all';

  useEffect(() => {
    if (!openId) return;
    const frame = requestAnimationFrame(() => document.getElementById(`topic-${openId}`)?.scrollIntoView?.({ block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, [openId]);

  function update(key: string, value: string, filter = false) {
    setParams((old) => {
      const next = new URLSearchParams(old);
      if (!value || value === 'all' || value === 'both') next.delete(key);
      else next.set(key, value);
      if (filter) next.delete('topic');
      return next;
    }, { replace: key !== 'topic' });
  }
  // Related topics may sit outside the current filters: clear them so the destination is visible.
  function openTopic(id: string) {
    setParams((old) => {
      const next = new URLSearchParams(old);
      for (const key of ['q', 'level', 'category']) next.delete(key);
      next.set('topic', id);
      return next;
    });
  }
  function reset() {
    setParams((old) => {
      const next = new URLSearchParams(old);
      for (const key of ['q', 'level', 'category', 'topic']) next.delete(key);
      return next;
    }, { replace: true });
  }

  return (
    <div className="px-4 pb-6 pt-5">
      <PageHeader title={t('more.grammar')} subtitle={t('gram.subtitle')} />
      <Card className="mb-4 space-y-3">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><BookOpen size={22} aria-hidden /></span>
          <div><p className="font-bold">{t('gram.bankCount', { n: GRAMMAR_BANK.length })}</p><p className="text-sm text-muted">{t('gram.intro')}</p></div>
        </div>
        <p className="text-xs leading-relaxed text-muted">{t('gram.levelNote')}</p>
      </Card>

      <section aria-label={t('gram.filters')} className="card mb-5 space-y-4 p-4">
        <div>
          <label htmlFor="grammar-search" className="mb-2 block text-sm font-semibold">{t('gram.searchAria')}</label>
          <div className="relative">
            <Search size={18} aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input id="grammar-search" type="search" value={q} onChange={(e) => update('q', e.target.value, true)} placeholder={t('gram.search')} aria-describedby="grammar-search-help" className="input pl-10" />
          </div>
          <p id="grammar-search-help" className="mt-2 text-xs text-muted">{t('gram.searchHelp')}</p>
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">{t('gram.level')}</legend>
          <div className="flex flex-wrap gap-2">
            {(['all', ...GRAMMAR_LEVELS] as const).map((item) => (
              <button type="button" key={item} aria-pressed={level === item} onClick={() => update('level', item, true)} className={cn('min-h-11 rounded-xl border px-3 text-sm font-semibold', level === item ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-surface text-text')}>
                {item === 'all' ? t('gram.allLevels') : item}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="grammar-category" className="mb-2 block text-sm font-semibold">{t('gram.category')}</label>
            <select id="grammar-category" className="input" value={category} onChange={(e) => update('category', e.target.value, true)}>
              <option value="all">{t('gram.allCategories')}</option>
              {GRAMMAR_CATEGORIES.map((item) => <option key={item} value={item}>{t(`gram.cat.${item}`)}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="grammar-view" className="mb-2 block text-sm font-semibold">{t('gram.view')}</label>
            <select id="grammar-view" className="input" value={mode} onChange={(e) => update('view', e.target.value)}>
              <option value="both">{t('gram.both')}</option>
              <option value="formula">{t('gram.formula')}</option>
              <option value="story">{t('gram.story')}</option>
            </select>
          </div>
        </div>
      </section>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p role="status" className="text-sm text-muted">{t('gram.results', { n: filtered.length, total: GRAMMAR_BANK.length })}</p>
        {hasFilters && <Button size="sm" variant="ghost" onClick={reset}>{t('gram.clear')}</Button>}
      </div>
      {invalidTopic && <p role="status" className="mb-3 text-sm text-muted">{t('gram.invalidTopic')}</p>}
      {filtered.length === 0 ? (
        <EmptyState icon="📐" title={t('gram.none')} desc={t('gram.noneDesc')} action={<Button size="sm" onClick={reset}>{t('gram.clear')}</Button>} />
      ) : (
        <div className="space-y-6">
          {GRAMMAR_LEVELS.map((groupLevel) => {
            const group = filtered.filter((g) => g.level === groupLevel);
            if (!group.length) return null;
            return (
              <section key={groupLevel} aria-labelledby={`grammar-level-${groupLevel}`}>
                <h2 id={`grammar-level-${groupLevel}`} className="mb-3 flex items-center gap-2 font-bold"><span className="rounded-lg bg-primary/10 px-2.5 py-1 text-primary">{groupLevel}</span><span className="text-sm text-muted">{t(`gram.group.${groupLevel}`)} · {group.length}</span></h2>
                <ul className="space-y-2">
                  {group.map((topic) => {
                    const open = openId === topic.id;
                    return (
                      <li key={topic.id} className="scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-surface" id={`topic-${topic.id}`}>
                        <h3>
                          <button type="button" id={`toggle-${topic.id}`} aria-expanded={open} aria-controls={`lesson-${topic.id}`} onClick={() => update('topic', open ? '' : topic.id)} className="flex min-h-16 w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-surface-2">
                            <span className="min-w-0"><span className="block break-words font-bold" lang="tr">{topic.title}</span><span className="mt-1 block text-xs font-normal text-muted">{t(`gram.cat.${topic.category}`)}</span></span>
                            <ChevronDown size={18} aria-hidden className={cn('shrink-0 text-muted transition-transform motion-reduce:transition-none', open && 'rotate-180')} />
                          </button>
                        </h3>
                        <div id={`lesson-${topic.id}`} role="region" aria-labelledby={`toggle-${topic.id}`} hidden={!open}>{open && <TopicLesson topic={topic} mode={mode} onOpen={openTopic} />}</div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      )}

      <Link to="/artikel" className="card mt-6 flex items-center gap-3 p-4">
        <Shapes size={22} className="shrink-0 text-primary" aria-hidden />
        <span className="min-w-0 flex-1"><span className="block font-bold">{t('more.articles')}</span><span className="block text-xs text-muted">{t('art.sub')}</span></span>
        <ChevronRight size={18} className="shrink-0 text-muted" aria-hidden />
      </Link>
      <p className="mt-4 text-xs leading-relaxed text-muted">{t('gram.contentNote')}</p>
    </div>
  );
}
