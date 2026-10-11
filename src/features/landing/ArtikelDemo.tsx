// Landing mini oyunu: Artikel-Trainer'ın küçük provası (6 isim). Hiçbir şey kaydedilmez.
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, RotateCcw, Volume2, X } from 'lucide-react';
import { Button } from '@/components/ui/primitives';
import { speak } from '@/lib/tts';
import { cn } from '@/lib/utils';
import type { UiLang } from '@/i18n';
import type { LandingCopy } from './copy';
import { ARTICLE_DEMO, type Article } from './phrases';

const ARTICLES: Article[] = ['der', 'die', 'das'];
const TONE: Record<Article, string> = {
  der: 'from-[#7C9CF2] to-[#9A8CF5]',
  die: 'from-[#F2789A] to-[#F4A97A]',
  das: 'from-[#5CC8A8] to-[#7C9CF2]',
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
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#15151F] p-6 text-white shadow-2xl shadow-black/30 md:p-8">
      <div aria-hidden className="landing-aurora pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#9A8CF5]/35 blur-3xl" />
      <div aria-hidden className="landing-aurora pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#F2789A]/30 blur-3xl [animation-delay:-6s]" />

      <div className="relative flex items-center justify-between gap-3 text-sm font-semibold text-white/70">
        <span>{c.demoQuestion}</span>
        <span className="tabular-nums" aria-live="polite">
          {score} / {ARTICLE_DEMO.length} {c.demoScore}
        </span>
      </div>
      <div className="relative mt-3 flex gap-1.5" aria-hidden>
        {ARTICLE_DEMO.map((w, i) => (
          <span key={w.noun} className={cn('h-1.5 flex-1 rounded-full transition-colors duration-500', i < index || (i === index && picked) ? 'bg-gradient-to-r from-[#F2789A] to-[#9A8CF5]' : 'bg-white/15')} />
        ))}
      </div>

      <div className="relative mt-6 min-h-[15rem]">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-3 py-4 text-center">
              <span className="bg-gradient-to-r from-[#F2789A] via-[#C9A4F7] to-[#7C9CF2] bg-clip-text text-6xl font-extrabold text-transparent tabular-nums">
                {score}/{ARTICLE_DEMO.length}
              </span>
              <p className="text-xl font-extrabold">{c.demoDone}</p>
              <p className="max-w-sm text-white/75">{c.demoDoneText}</p>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                <Button size="lg" onClick={onStart}>{c.demoCta}</Button>
                <button type="button" onClick={again} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 font-semibold text-white/85 hover:bg-white/10">
                  <RotateCcw size={16} aria-hidden /> {c.demoAgain}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key={item.noun} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              <div className="flex items-center justify-center gap-3">
                <p lang="de" className="text-center text-5xl font-extrabold tracking-tight md:text-6xl">
                  <span className={cn('inline-block min-w-[2.2em] text-center transition-all duration-300', picked ? cn('bg-gradient-to-r bg-clip-text text-transparent', TONE[item.article]) : 'text-white/25')}>
                    {picked ? item.article : (
                      <span aria-hidden className="inline-block h-[0.85em] w-[1.9em] translate-y-[0.08em] rounded-xl border-2 border-dashed border-white/35 bg-white/5" />
                    )}
                  </span>{' '}
                  {item.noun}
                </p>
                <button
                  type="button"
                  onClick={() => speak(`${item.article} ${item.noun}`)}
                  aria-label={`${c.demoListen}: ${item.article} ${item.noun}`}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  <Volume2 size={20} aria-hidden />
                </button>
              </div>
              <p className="mt-2 text-center text-white/60">{lang === 'en' ? item.en : item.tr}</p>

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
                            ? 'border-[#F2789A]/60 bg-[#F2789A]/15 text-white/80'
                            : 'border-white/15 bg-white/5 text-white hover:border-white/40 hover:bg-white/10 disabled:opacity-40',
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
                    <span className={cn('inline-flex items-center gap-2 font-bold', right ? 'text-[#5CC8A8]' : 'text-[#F4A97A]')}>
                      {right ? <Check size={18} aria-hidden /> : <X size={18} aria-hidden />}
                      {right ? c.demoRight : <span>{c.demoWrong} <span lang="de">{item.article} {item.noun}</span></span>}
                    </span>
                    <Button onClick={next}>{c.demoNext}</Button>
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
