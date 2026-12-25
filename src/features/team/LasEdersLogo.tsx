// Eder Hotels bölümünün logosu ("Viva Las Eders", resmî koyu yeşil dosya: public/images/brand/las-eders.svg).
// Renk değiştirilmez; koyu temada ve resim üstünde okunsun diye her zaman beyaz zeminde durur.
import { cn } from '@/lib/utils';

export const LAS_EDERS_SRC = '/images/brand/las-eders.svg';

/** size: zemin dahil genişlik (px). decorative: yanında bölümün adı zaten yazıyorsa ekran okuyucu atlar. */
export function LasEdersLogo({ size = 112, decorative = false, className }: { size?: number; decorative?: boolean; className?: string }) {
  return (
    <span className={cn('inline-grid shrink-0 place-items-center bg-white', size < 64 ? 'rounded-xl' : 'rounded-2xl shadow-md', className)} style={{ width: size, height: size, padding: Math.round(size * 0.09) }}>
      <img src={LAS_EDERS_SRC} alt={decorative ? '' : 'Viva Las Eders'} width={438} height={369} decoding="async" className="h-auto w-full" />
    </span>
  );
}
