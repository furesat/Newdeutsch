// Landing mini oyunu: Artikel-Trainer'ın küçük provası (6 isim). Hiçbir şey kaydedilmez.
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, RotateCcw, Volume2, X } from 'lucide-react';
import { speak } from '@/lib/tts';
import { cn } from '@/lib/utils';
import type { UiLang } from '@/i18n';
import type { LandingCopy } from './copy';
import { ARTICLE_DEMO, type Article } from './phrases';

const ARTICLES: Article[] = ['der', 'die', 'das'];
const TONE: Record<Article, string> = {
  der: 'from-[#3B82F6] to-[#1D4ED8]',
  die: 'from-[#E11D48] to-[#C8102E]',
  das: 'from-[#1E3A8A] to-[#0F1B3D]',
};

export function ArtikelDemo({ c, lang, onStart }: { c: LandingCopy; lang: UiLang; onStart: () => void }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<Article | null>(null);
  const [score, setScore] = useState(0);
  const done = index >= ARTICLE_DEMO.length;
  const item = ARTICLE_DEMO[Math.min(index, ARTICLE_DEMO.length - 1)];
  const right = picked === item.article;

  const pick = (a: Article) => {
    if (picked) return;
    setPicked(a);
    if (a === item.article) setScore((s) => s + 1);
    speak(`${item.article} ${item.noun}`);
  };
  const next = () => {
    setPicked(null);
    setIndex((i) => i + 1);
  };
  const again = () => {
    setPicked(null);
    setScore(0);
    setIndex(0);
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-border bg-white p-6 text-text shadow-2xl shadow-[#1D4ED8]/10 md:p-8">
      <div aria-hidden className="landing-aurora pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#1D4ED8]/10 blur-3xl" />
      <div aria-hidden className="landing-aurora pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#C8102E]/10 blur-3xl [animation-delay:-6s]" />

      <div className="relative flex items-center justify-between gap-3 text-sm font-semibold text-muted">
        <span>{c.demoQuestion}</span>
        <span className="tabular-nums" aria-live="polite">
          {score} / {ARTICLE_DEMO.length} {c.demoScore}
        </span>
      </div>
      <div className="relative mt-3 flex gap-1.5" aria-hidden>
        {ARTICLE_DEMO.map((w, i) => (
          <span key={w.noun} className={cn('h-1.5 flex-1 rounded-full transition-colors duration-500', i < index || (i === index && picked) ? 'bg-[#1D4ED8]' : 'bg-[#E3E9F4]')} />
        ))}
      </div>

      <div className="relative mt-6 min-h-[15rem]">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-3 py-4 text-center">
              <span className="text-6xl font-extrabold text-[#1D4ED8] tabular-nums">
                {score}/{ARTICLE_DEMO.length}
              </span>
              <p className="text-xl font-extrabold">{c.demoDone}</p>
              <p className="max-w-sm text-muted">{c.demoDoneText}</p>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                <button type="button" className="landing-btn landing-btn-red" onClick={onStart}>{c.demoCta}</button>
                <button type="button" onClick={again} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 font-semibold text-text hover:border-[#1D4ED8] hover:text-[#1D4ED8]">
                  <RotateCcw size={16} className="li-spin-back" aria-hidden /> {c.demoAgain}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key={item.noun} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              <div className="flex items-center justify-center gap-3">
                <p lang="de" className="text-center text-5xl font-extrabold tracking-tight md:text-6xl">
                  <span className={cn('inline-block min-w-[2.2em] text-center transition-all duration-300', picked ? cn('bg-gradient-to-r bg-clip-text text-transparent', TONE[item.article]) : 'text-muted/40')}>
                    {picked ? item.article : (
                      <span aria-hidden className="inline-block h-[0.85em] w-[1.9em] translate-y-[0.08em] rounded-xl border-2 border-dashed border-[#1D4ED8]/35 bg-[#1D4ED8]/5" />
                    )}
                  </span>{' '}
                  {item.noun}
                </p>
                <button
                  type="button"
                  onClick={() => speak(`${item.article} ${item.noun}`)}
                  aria-label={`${c.demoListen}: ${item.article} ${item.noun}`}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1D4ED8]/10 text-[#1D4ED8] hover:bg-[#1D4ED8]/20"
                >
                  <Volume2 size={20} className="li-sound" aria-hidden />
                </button>
              </div>
              <p className="mt-2 text-center text-muted">{lang === 'en' ? item.en : item.tr}</p>

              <div role="group" aria-label={c.demoQuestion} className="mt-6 grid grid-cols-3 gap-3">
                {ARTICLES.map((a) => {
                  const isAnswer = picked && a === item.article;
                  const isWrongPick = picked === a && !right;
                  return (
                    <motion.button
                      key={a}
                      type="button"
                      lang="de"
                      disabled={!!picked}
                      onClick={() => pick(a)}
                      whileTap={{ scale: 0.94 }}
                      animate={isWrongPick ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
                      transition={{ duration: 0.4 }}
                      className={cn(
                        'min-h-14 rounded-2xl border text-xl font-extrabold transition-colors',
                        isAnswer
                          ? cn('border-transparent bg-gradient-to-br text-white shadow-lg', TONE[a])
                          : isWrongPick
                            ? 'border-[#C8102E]/50 bg-[#C8102E]/10 text-[#C8102E]'
                            : 'border-border bg-[#F3F6FC] text-text hover:border-[#1D4ED8] hover:bg-[#1D4ED8]/5 disabled:opacity-40',
                      )}
                    >
                      {a}
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-5 flex min-h-12 items-center justify-between gap-3" aria-live="polite">
                {picked && (
                  <>
                    <span className={cn('inline-flex items-center gap-2 font-bold', right ? 'text-[#1D4ED8]' : 'text-[#C8102E]')}>
                      {right ? <Check size={18} className="li-pop-once" aria-hidden /> : <X size={18} className="li-pop-once" aria-hidden />}
                      {right ? c.demoRight : <span>{c.demoWrong} <span lang="de">{item.article} {item.noun}</span></span>}
                    </span>
                    <button type="button" className="landing-btn landing-btn-blue landing-btn-sm" onClick={next}>{c.demoNext}</button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
