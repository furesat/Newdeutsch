import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { addMinutes, type AcademyProgress } from '@/academy/engine';
import { loadAcademyProgress, saveAcademyProgress, type SaveState } from '@/academy/client';
import type { AcademyCatalog } from '@/academy/types';

interface Ctx {
  catalog: AcademyCatalog;
  progress: AcademyProgress;
  update: (fn: (p: AcademyProgress) => AcademyProgress) => void;
  saveState: SaveState;
  aiConfigured: boolean;
}

const AcademyCtx = createContext<Ctx | null>(null);

export function useAcademy(): Ctx {
  const c = useContext(AcademyCtx);
  if (!c) throw new Error('useAcademy outside AcademyProvider');
  return c;
}

export function AcademyProvider({
  userId,
  catalog,
  aiConfigured,
  children,
  fallback,
}: {
  userId: string;
  catalog: AcademyCatalog;
  aiConfigured: boolean;
  children: ReactNode;
  fallback: ReactNode;
}) {
  const [progress, setProgress] = useState<AcademyProgress | null>(null);
  const [saveState, setSaveState] = useState<SaveState>('saved');
  const latest = useRef<AcademyProgress | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let alive = true;
    void loadAcademyProgress(userId).then((p) => {
      if (!alive) return;
      latest.current = p;
      setProgress(p);
    });
    return () => {
      alive = false;
    };
  }, [userId]);

  const flush = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    const p = latest.current;
    if (!p) return;
    setSaveState('saving');
    void saveAcademyProgress(userId, p).then(setSaveState);
  }, [userId]);

  const update = useCallback(
    (fn: (p: AcademyProgress) => AcademyProgress) => {
      if (!latest.current) return;
      const next = fn(latest.current);
      if (next === latest.current) return;
      latest.current = next;
      setProgress(next);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(flush, 1500);
    },
    [flush],
  );

  // Study time: one minute per minute the academy is open and visible.
  useEffect(() => {
    const id = setInterval(() => {
      if (typeof document === 'undefined' || document.visibilityState === 'visible') update((p) => addMinutes(p, 1));
    }, 60_000);
    const onHide = () => {
      if (document.visibilityState === 'hidden' && timer.current) flush();
    };
    document.addEventListener('visibilitychange', onHide);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onHide);
      if (timer.current) flush();
    };
  }, [update, flush]);

  if (!progress) return <>{fallback}</>;
  return <AcademyCtx.Provider value={{ catalog, progress, update, saveState, aiConfigured }}>{children}</AcademyCtx.Provider>;
}
