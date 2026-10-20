import { forwardRef } from 'react';
import { getLang, translate } from '@/i18n';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { FileText, KeyRound, Mic, Music, NotebookPen, Ruler, Search, Sparkles, Star, Volume2, type LucideIcon } from 'lucide-react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'lg' | 'md' | 'sm';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  full?: boolean;
}

const variantClass: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
  danger: 'btn bg-danger text-white hover:brightness-105 shadow-soft',
};
const sizeClass: Record<Size, string> = {
  lg: 'btn-lg',
  md: 'btn-md',
  sm: 'h-9 px-3 text-sm rounded-lg',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', full, className, ...rest }, ref) => (
    <button
      ref={ref}
      className={cn(variantClass[variant], sizeClass[size], full && 'w-full', className)}
      {...rest}
    />
  ),
);
Button.displayName = 'Button';

export function Card({
  className,
  children,
  ...rest
}: { className?: string; children: ReactNode } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('card p-4', className)} {...rest}>
      {children}
    </div>
  );
}

export function Chip({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <span className={cn('chip', className)}>{children}</span>;
}

export function ProgressBar({ value, className, label }: { value: number; className?: string; label?: string }) {
  return (
    <div
      className={cn('h-2 w-full overflow-hidden rounded-full bg-surface-2', className)}
      role="progressbar"
      aria-label={label ?? translate(getLang(), 'a11y.progress')}
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-primary transition-[width] duration-500"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

export function ProgressRing({
  value,
  size = 96,
  stroke = 9,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(var(--surface-2))" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgb(var(--primary))"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (pct / 100) * c}
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-xl bg-surface-2', className)} />;
}

// Boş durum emojileri yerine tasarıma uyan cam rozetli ikonlar (çağrı yerleri emoji geçmeye devam edebilir).
const EMOJI_GLYPHS: Record<string, LucideIcon> = {
  '🔍': Search,
  '📄': FileText,
  '⭐': Star,
  '🎵': Music,
  '🎉': Sparkles,
  '🎙️': Mic,
  '🔈': Volume2,
  '🔑': KeyRound,
  '📐': Ruler,
  '📒': NotebookPen,
};

function EmptyGlyph({ icon }: { icon: ReactNode }) {
  if (typeof icon !== 'string') return <>{icon}</>;
  const Glyph = EMOJI_GLYPHS[icon];
  if (!Glyph) return <div className="text-3xl">{icon}</div>;
  return (
    <div className="glass grid h-14 w-14 place-items-center rounded-[18px] text-text">
      <Glyph size={26} strokeWidth={1.8} aria-hidden />
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  desc,
  action,
}: {
  icon?: ReactNode;
  title: string;
  desc?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border px-6 py-10 text-center">
      {icon && <EmptyGlyph icon={icon} />}
      <h3 className="text-lg font-bold">{title}</h3>
      {desc && <p className="max-w-xs text-sm text-muted">{desc}</p>}
      {action}
    </div>
  );
}
