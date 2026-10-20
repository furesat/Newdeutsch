// Uygulama içi "geri" düğmeleri: hedef sayfa geçmişte bir önceki sayfaysa tarayıcıda geri gider
// (yeni kayıt eklemez → geri/ileri döngüsü olmaz); değilse hedefe gider. React Router her kayda
// history.state.idx yazar; hangi idx'in hangi adres olduğunu burada tutarız.
import { useCallback, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const entries = new Map<number, string>();

function currentIdx(): number {
  const idx = (window.history.state as { idx?: unknown } | null)?.idx;
  return typeof idx === 'number' ? idx : 0;
}

/** App içinde bir kez: her adres değişiminde idx → yol kaydı. */
export function useTrackNavHistory(): void {
  const { pathname, search } = useLocation();
  useEffect(() => {
    entries.set(currentIdx(), pathname + search);
  }, [pathname, search]);
}

/** Geri: önceki kayıt `to` ise history.back, değilse `to`'ya git. `to` yoksa geçmiş varsa geri, yoksa ana sayfa. */
export function useGoBack(): (to?: string) => void {
  const navigate = useNavigate();
  return useCallback(
    (to?: string) => {
      const idx = currentIdx();
      const prev = idx > 0 ? entries.get(idx - 1) : undefined;
      if (idx > 0 && (to === undefined || prev === to)) navigate(-1);
      else navigate(to ?? '/app');
    },
    [navigate],
  );
}

/** Testler için. */
export function __resetNavHistory(): void {
  entries.clear();
}
