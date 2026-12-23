import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '@/components/ui/Icon';
import { useStore } from '@/store/useStore';
import { ACHIEVEMENTS } from '@/lib/gamification';
import { haptic } from '@/lib/haptics';
import { getLang, translate, useAppLang, type MessageKey } from '@/i18n';
import { badgeText } from '@/i18n/badges';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

const COLORS = ['#E63946', '#2A9D8F', '#F4A261', '#457B9D', '#E76F8E'];

function Confetti() {
  const pieces = Array.from({ length: 28 });
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
      {pieces.map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 0.3;
        const color = COLORS[i % COLORS.length];
        return (
          <motion.span
            key={i}
            initial={{ y: -40, x: 0, opacity: 1, rotate: 0 }}
            animate={{ y: '105vh', rotate: 360 + Math.random() * 360, opacity: 0 }}
            transition={{ duration: 1.6 + Math.random(), delay, ease: 'easeIn' }}
            style={{ left: `${left}%`, background: color }}
            className="absolute top-0 h-2.5 w-2.5 rounded-[2px]"
          />
        );
      })}
    </div>
  );
}

export function Celebration() {
  const celebrations = useStore((s) => s.celebrations);
  const clear = useStore((s) => s.clearCelebrations);
  const current = celebrations[0];

  useEffect(() => {
    if (!current) return;
    haptic('success');
    const t = setTimeout(clear, 3200);
    return () => clearTimeout(t);
  }, [current, clear]);

  const ach = ACHIEVEMENTS.find((a) => a.id === current);
  const lang = useAppLang();

  return (
    <AnimatePresence>
      {ach && (
        <>
          <Confetti />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 top-6 z-[70] flex justify-center px-4"
            role="status"
          >
            <motion.button
              type="button"
              onClick={clear}
              initial={{ y: -30, scale: 0.9 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 shadow-lift"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
                <Icon name={ach.icon} size={22} />
              </span>
              <span className="text-left">
                <span className="block text-xs font-semibold text-primary">{tt('cel.badge')}</span>
                <span className="block font-bold">{badgeText(ach, lang).title}</span>
                <span className="block text-xs text-muted">{badgeText(ach, lang).desc}</span>
              </span>
            </motion.button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
