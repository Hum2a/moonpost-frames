import { useRef, type ReactNode } from 'react';

interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
  accentColor?: string;
  reducedMotion?: boolean;
}

/**
 * Adapted from React Bits (SpotlightCard + Tilt pattern) — MIT + Commons Clause License.
 * Used as part of the Moonpost Frames application; not redistributed as a library.
 */
export function SpotlightTiltCard({
  children,
  className = '',
  accentColor = 'rgba(245, 184, 46, 0.24)',
  reducedMotion = false,
}: SpotlightTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -7;
    const ry = ((x / rect.width) - 0.5) * 9;
    cardRef.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    if (shineRef.current) {
      shineRef.current.style.opacity = '1';
      shineRef.current.style.background = `radial-gradient(280px circle at ${x}px ${y}px, ${accentColor}, transparent 70%)`;
    }
  };

  const onLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
    if (shineRef.current) {
      shineRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      <div
        ref={shineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-200"
      />
      {children}
    </div>
  );
}
