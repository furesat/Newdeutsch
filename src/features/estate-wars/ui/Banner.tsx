// Estate Wars — the red ribbon headline that slides in over the table for key moments.
import type { Banner } from '../animations/banners';

/** Decorative: the board ticker already announces the same event to screen readers. */
export function RibbonBanner({ banner }: { banner: Banner }) {
  return (
    <div className={`ew-banner ew-banner-${banner.tone}`} aria-hidden="true">
      <span className="ew-banner-title">{banner.title}</span>
      {banner.sub && <span className="ew-banner-sub">{banner.sub}</span>}
    </div>
  );
}
