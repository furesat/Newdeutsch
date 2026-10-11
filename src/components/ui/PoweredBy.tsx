// "Powered by Fures" satırı (Serakıncı sitesindeki gibi): logo fures.tech'e gider. Logo: public/images/brand/fures.webp
// (fures.at ve Serakıncı ile aynı dosyadan küçültüldü).
import { cn } from '@/lib/utils';

export const FURES_URL = 'https://fures.tech';

export function PoweredByFures({ className }: { className?: string }) {
  return (
    <p className={cn('flex items-center gap-1.5 text-xs text-muted', className)}>
      <span>Powered by</span>
      <a
        href={FURES_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <img src="/images/brand/fures.webp" alt="Fures" width={58} height={19} loading="lazy" decoding="async" className="h-[19px] w-auto" />
      </a>
    </p>
  );
}
