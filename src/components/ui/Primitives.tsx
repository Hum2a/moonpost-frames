import { X } from 'lucide-react';
import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

export function Badge({
  tone = 'neutral',
  children,
}: {
  tone?: 'neutral' | 'ready' | 'caution' | 'danger' | 'locked';
  children: ReactNode;
}) {
  const styles: Record<string, string> = {
    neutral: 'border-[#F7F2E7]/30 bg-[#1A1626] text-[#F7F2E7]',
    ready: 'border-[#F5B82E] bg-[#F5B82E]/15 text-[#F5B82E]',
    caution: 'border-[#A855F7] bg-[#7C3AED]/25 text-[#E9D5FF]',
    danger: 'border-[#E11D48] bg-[#E11D48]/20 text-[#FECDD3]',
    locked: 'border-[#F7F2E7]/20 bg-[#0B0A10] text-[#F7F2E7]/60',
  };
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${styles[tone]}`}
    >
      {children}
    </span>
  );
}

export function Button({
  variant = 'solid',
  className = '',
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'ghost' | 'danger' | 'charge';
}) {
  const styles: Record<string, string> = {
    solid: 'bg-[#F5B82E] text-[#0B0A10] hover:bg-[#FFD54F] border-2 border-[#F5B82E]',
    ghost: 'bg-transparent text-[#F7F2E7] border-2 border-[#F7F2E7]/30 hover:border-[#F5B82E]',
    danger: 'bg-[#E11D48] text-[#F7F2E7] border-2 border-[#E11D48]',
    charge: 'mp-slash-btn bg-[#F5B82E] text-[#0B0A10] border-2 border-[#F5B82E] hover:bg-[#FFD54F]',
  };
  return (
    <button
      type={props.type ?? 'button'}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 px-5 py-2.5 font-mono font-bold transition-colors ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({
  variant = 'panel',
  className = '',
  children,
}: {
  variant?: 'panel' | 'ticket' | 'inset';
  className?: string;
  children: ReactNode;
}) {
  const base =
    variant === 'ticket'
      ? 'border-2 bg-[#0B0A10]'
      : variant === 'inset'
        ? 'border border-[#F7F2E7]/15 bg-[#14121D]'
        : 'border-2 border-[#F7F2E7]/20 bg-[#0B0A10]';
  return <div className={`${base} ${className}`}>{children}</div>;
}

export function Chip({
  selected = false,
  onClick,
  className = '',
  children,
}: {
  selected?: boolean;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`mp-slash-btn cursor-pointer border-2 px-4 py-2 transition-colors ${
        selected
          ? 'border-[#F5B82E] bg-[#F5B82E] text-[#0B0A10]'
          : 'border-[#F7F2E7]/25 bg-[#14121D] text-[#F7F2E7]/85 hover:border-[#A855F7] hover:text-[#F7F2E7]'
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function Dialogue({
  speaker,
  children,
}: {
  speaker: string;
  children: ReactNode;
}) {
  return (
    <figure
      aria-label={`${speaker} note`}
      className="border-l-4 border-[#F5B82E] bg-[#14121D] px-4 py-3"
    >
      <figcaption className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5B82E]">
        {speaker}
      </figcaption>
      <blockquote className="mt-1 text-sm leading-relaxed text-[#F7F2E7]/85">
        {children}
      </blockquote>
    </figure>
  );
}

export function Meter({
  label,
  value,
  max = 100,
  variant = 'neutral',
}: {
  label: string;
  value: number;
  max?: number;
  variant?: 'neutral' | 'health' | 'charge' | 'caution';
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const fill: Record<string, string> = {
    neutral: 'bg-[#F7F2E7]',
    health: 'bg-[#A855F7]',
    charge: 'bg-[#F5B82E]',
    caution: 'bg-[#FB923C]',
  };
  return (
    <div>
      <div className="mb-1 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#F7F2E7]/80">
        <span>{label}</span>
        <span>
          {value}/{max}
        </span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        className="h-2.5 w-full overflow-hidden border border-[#F7F2E7]/20 bg-[#14121D]"
      >
        <div className={`h-full ${fill[variant]}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function Stat({
  label,
  value,
  tone = 'neutral',
}: {
  label: string;
  value: string;
  tone?: 'neutral' | 'health' | 'charge' | 'caution';
}) {
  const colors: Record<string, string> = {
    neutral: 'text-[#F7F2E7] border-[#F7F2E7]/20',
    health: 'text-[#C084FC] border-[#7C3AED]/60',
    charge: 'text-[#F5B82E] border-[#F5B82E]/60',
    caution: 'text-[#FFD54F] border-[#F59E0B]/60',
  };
  return (
    <div className={`border-2 bg-[#0B0A10] p-4 ${colors[tone]}`}>
      <p className="font-display text-2xl sm:text-3xl">{value}</p>
      <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F7F2E7]/70">
        {label}
      </p>
    </div>
  );
}

export function Notice({
  tone = 'note',
  children,
}: {
  tone?: 'note' | 'caution' | 'danger';
  children: ReactNode;
}) {
  const styles: Record<string, string> = {
    note: 'border-[#F5B82E] bg-[#1A1626] text-[#F7F2E7]/90',
    caution: 'border-[#A855F7] bg-[#1A1626] text-[#F7F2E7]/90',
    danger: 'border-[#E11D48] bg-[#240D15] text-[#FECDD3]',
  };
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={`border-l-4 px-4 py-3 text-xs leading-relaxed sm:text-sm ${styles[tone]}`}
    >
      {children}
    </div>
  );
}

export function Dialog({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      prevFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="mp-hard-shadow relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border-2 border-[#F5B82E] bg-[#0B0A10] p-5 sm:p-7"
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#F7F2E7]/15 pb-4">
          <h3 className="font-display text-xl uppercase text-[#F7F2E7] sm:text-2xl">
            {title}
          </h3>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center border border-[#F7F2E7]/30 bg-[#14121D] text-[#F7F2E7] hover:border-[#F5B82E] hover:text-[#F5B82E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
