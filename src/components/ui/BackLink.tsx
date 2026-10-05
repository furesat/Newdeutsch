// Üst sayfaya dönüş bağlantısı: önceki kayıt hedefse tarayıcı geçmişinde geri gider (döngü yok).
import type { ComponentProps } from 'react';
import { Link } from 'react-router-dom';
import { useGoBack } from '@/lib/navHistory';

export function BackLink({ to, onClick, ...rest }: ComponentProps<typeof Link> & { to: string }) {
  const goBack = useGoBack();
  return (
    <Link
      to={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        goBack(to);
      }}
      {...rest}
    />
  );
}
