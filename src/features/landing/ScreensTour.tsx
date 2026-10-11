// "Uygulamadan bir bakış": masaüstünde soldaki adımlar kaydırıldıkça sağdaki yapışkan telefon ekranı değişir;
// mobilde her adımın altında kendi ekranı. Gerçek ekran görüntüleri: scripts/landing-screens.mjs.
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { LandingCopy } from './copy';
import { Reveal } from './motion';
import { LANDING_SCREENS, screenSrc } from './stats';

function Phone({ src, alt, eager = false, className }: { src: string; alt: string; eager?: boolean; className?: string }) {
  return (
    <div className={cn('rounded-[2.6rem] border border-white/10 bg-black p-2 shadow-2xl shadow-black/50 ring-1 ring-white/5', className)}>
      <img src={src} alt={alt} width={540} height={1170} loading={eager ? 'eager' : 'lazy'} decoding="async" className="aspect-[540/1170] w-full rounded-[2.1rem] object-cover" />
    </div>
  );
}

export function ScreensTour({ c, lang }: { c: LandingCopy; lang: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="mx-auto mt-10 max-w-6xl px-4">
      {/* Desktop: scrollytelling */}
      <div className="hidden gap-12 md:grid md:grid-cols-[1fr_minmax(0,320px)] lg:grid-cols-[1fr_minmax(0,340px)]">
        <ol>
          {LANDING_SCREENS.map((name, i) => (
            <motion.li
              key={name}
              onViewportEnter={() => setActive(i)}
              viewport={{ amount: 0.6 }}
              className="flex min-h-[70vh] items-center first:min-h-[55vh] last:min-h-[60vh]"
            >
              <div className={cn('max-w-md transition-all duration-500', active === i ? 'opacity-100' : 'opacity-35')}>
                <span className="text-sm font-bold uppercase tracking-widest text-primary tabular-nums">0{i + 1}</span>
                <h3 className="mt-2 text-3xl font-extrabold leading-tight">{c.screens[i].title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted">{c.screens[i].text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
        <div className="relative">
          <div className="sticky top-24">
            <div aria-hidden className="landing-aurora absolute inset-x-6 top-1/4 -z-0 h-2/3 rounded-full bg-gradient-to-b from-[#F2789A]/40 via-[#9A8CF5]/35 to-[#7C9CF2]/30 blur-3xl" />
            <div className="relative grid">
              <AnimatePresence initial={false}>
                <motion.div
                  key={LANDING_SCREENS[active]}
                  className="col-start-1 row-start-1"
                  initial={{ opacity: 0, y: 30, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.97 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Phone src={screenSrc(LANDING_SCREENS[active], lang)} alt={c.screens[active].alt} />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-5 flex justify-center gap-2" aria-hidden>
              {LANDING_SCREENS.map((name, i) => (
                <span key={name} className={cn('h-1.5 rounded-full transition-all duration-500', i === active ? 'w-8 bg-primary' : 'w-1.5 bg-border')} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: stacked */}
      <ol className="space-y-14 md:hidden">
        {LANDING_SCREENS.map((name, i) => (
          <li key={name}>
            <Reveal>
              <span className="text-sm font-bold uppercase tracking-widest text-primary tabular-nums">0{i + 1}</span>
              <h3 className="mt-1 text-2xl font-extrabold">{c.screens[i].title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{c.screens[i].text}</p>
            </Reveal>
            <Reveal delay={0.1} className="relative mx-auto mt-6 max-w-[250px]">
              <div aria-hidden className="absolute inset-x-4 top-1/4 h-2/3 rounded-full bg-gradient-to-b from-[#F2789A]/35 to-[#7C9CF2]/30 blur-3xl" />
              <Phone src={screenSrc(name, lang)} alt={c.screens[i].alt} className="relative" />
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
