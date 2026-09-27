// iOS "büyük başlık": sayfanın büyük başlığı kaydırılıp görünmez olunca üstte küçük, ortalı,
// buzlu başlık çubuğu belirir. Yalnız uygulamada kullanılır; web'de hiç render edilmez.
import { useEffect, useState, type RefObject } from 'react';
import { cn } from '@/lib/utils';

export function CompactTitleBar({ title, targetRef }: { title: string; targetRef: RefObject<HTMLElement> }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = targetRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [targetRef]);

  return (
    <div
      aria-hidden
      className={cn(
        'compact-title pointer-events-none fixed inset-x-0 top-0 z-40 lg:hidden pt-[env(safe-area-inset-top,0px)] transition-opacity duration-200',
        shown ? 'opacity-100' : 'opacity-0',
      )}
    >
      <div className="flex h-11 items-center justify-center px-16">
        <span className="truncate text-[17px] font-semibold">{title}</span>
      </div>
    </div>
  );
}
