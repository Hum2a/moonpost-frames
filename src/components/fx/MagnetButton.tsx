import { useRef, type ReactNode } from 'react';

interface MagnetButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  disabled?: boolean;
}

/**
 * Adapted from React Bits (Magnet pattern) — MIT + Commons Clause License.
 * Used as part of the Moonpost Frames application; not redistributed as a library.
 */
export function MagnetButton({
  children,
  className = '',
  strength = 0.24,
  disabled = false,
}: MagnetButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    ref.current.style.transform = `translate3d(${relX * strength}px, ${relY * strength}px, 0)`;
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-block transition-transform duration-200 ease-out ${className}`}
    >
      {children}
    </div>
  );
}
