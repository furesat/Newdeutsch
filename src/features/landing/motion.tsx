// Landing hareket parçaları (framer-motion). Azaltılmış harekette Landing'in MotionConfig'i animasyonları kapatır;
// IntersectionObserver olmayan ortamlarda (eski tarayıcı, test) içerik hemen görünür.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const canObserve = typeof window !== 'undefined' && 'IntersectionObserver' in window;

/** Görünür alana girince yumuşakça yükselip belirir. */
export function Reveal({ children, className, delay = 0, y = 24 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  if (!canObserve) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Sayı görünür olunca 0'dan hedefe sayar (azaltılmış harekette doğrudan hedef). */
export function CountUp({ to, format, suffix = '' }: { to: number; format: (n: number) => string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(canObserve && !reduce ? 0 : to);
  useEffect(() => {
    if (!inView || reduce || !canObserve) return;
    const controls = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {format(value)}
      {suffix}
    </span>
  );
}

/** Kelimeleri sırayla değiştirir; ekran okuyucu için tam liste ayrı verilir. */
export function RotatingWord({ words, className }: { words: readonly string[]; className?: string }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || words.length < 2) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => window.clearInterval(id);
  }, [reduce, words.length]);
  return (
    <span className={cn('relative inline-grid', className)}>
      <span className="sr-only">{words.join(', ')}</span>
      {/* Widest word keeps the width stable. */}
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {[...words].sort((a, b) => b.length - a.length)[0]}
      </span>
      <motion.span
        key={words[i]}
        aria-hidden
        className="col-start-1 row-start-1"
        initial={{ opacity: 0, y: '0.6em', filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {words[i]}
      </motion.span>
    </span>
  );
}

/** Sonsuz kayan şerit (CSS); üzerine gelince durur, azaltılmış harekette elle kaydırılır. */
export function Marquee({ children, reverse = false, label }: { children: ReactNode; reverse?: boolean; label?: string }) {
  return (
    <div className="landing-marquee group relative overflow-hidden motion-reduce:overflow-x-auto" aria-label={label} role={label ? 'region' : undefined} tabIndex={0}>
      <div className={cn('landing-marquee-track flex w-max gap-3', reverse && 'landing-marquee-reverse')}>
        <div className="flex gap-3">{children}</div>
        <div aria-hidden className="flex gap-3">{children}</div>
      </div>
    </div>
  );
}
