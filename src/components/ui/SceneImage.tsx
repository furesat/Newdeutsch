// Atmosferik sahne görseli (public/images/**). Yüklenene kadar ve hata olursa yumuşak alacakaranlık
// gradyanı görünür; görsel gelince yavaşça belirir. Dekoratifse alt="" bırakın.
import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { isPortrait } from '@/lib/scenes';

export function SceneImage({
  src,
  alt = '',
  eager = false,
  className,
  imgClassName,
  children,
}: {
  src?: string;
  alt?: string;
  eager?: boolean;
  className?: string;
  imgClassName?: string;
  children?: ReactNode;
}) {
  const [state, setState] = useState<'loading' | 'ok' | 'error'>('loading');
  return (
    <div className={cn('scene relative overflow-hidden', isPortrait(src) && 'portrait-scene', className)}>
      {src && state !== 'error' && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setState('ok')}
          onError={() => setState('error')}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out',
            state === 'ok' ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
        />
      )}
      {children}
    </div>
  );
}
