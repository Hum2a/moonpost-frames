import { useEffect, useRef, type ReactNode } from 'react';

interface MagnetButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  disabled?: boolean;
}

/**
 * Adapted from React Bits (Magnet pattern) — MIT + Commons Clause License.
 * Caches bounding rect on enter and throttles transform updates via rAF.
 */
export function MagnetButton({
  children,
  className = '',
  strength = 0.24,
  disabled = false,
}: MagnetButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);
  const targetRef = useRef<{ dx: number; dy: number } | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const onEnter = () => {
    if (disabled || !ref.current) return;
    rectRef.current = ref.current.getBoundingClientRect();
  };

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = rectRef.current ?? ref.current.getBoundingClientRect();
    rectRef.current = rect;
    targetRef.current = {
      dx: (e.clientX - (rect.left + rect.width / 2)) * strength,
      dy: (e.clientY - (rect.top + rect.height / 2)) * strength,
    };

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        const target = targetRef.current;
        if (target && ref.current) {
          ref.current.style.transform = `translate3d(${target.dx}px, ${target.dy}px, 0)`;
        }
      });
    }
  };

  const onLeave = () => {
    rectRef.current = null;
    targetRef.current = null;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  return (
    <div
      ref={ref}
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-block transition-transform duration-200 ease-out ${className}`}
    >
      {children}
    </div>
  );
}
