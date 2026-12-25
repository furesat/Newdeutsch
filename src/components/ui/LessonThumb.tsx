// Ders satırındaki küçük kapak: resim + durum (bitti / oynat / kilitli ya da ders kodu).
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { SceneImage } from './SceneImage';

export function LessonThumb({ src, done, dim, className, children }: { src: string; done?: boolean; dim?: boolean; className?: string; children: ReactNode }) {
  return (
    <SceneImage src={src} className={cn('h-14 w-14 shrink-0 rounded-2xl', dim && 'module-thumb-locked', className)}>
      <span className={cn('absolute inset-0 grid place-items-center text-xs font-extrabold text-white', done ? 'bg-teal/70' : 'bg-black/35')}>{children}</span>
    </SceneImage>
  );
}
