import { useEffect, useRef, type ReactNode } from 'react';

interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
  accentColor?: string;
  reducedMotion?: boolean;
}

/**
 * Adapted from React Bits (SpotlightCard + Tilt pattern) — MIT + Commons Clause License.
 * Caches bounding rect on pointer enter and batches style updates in rAF to avoid
 * forced synchronous layout reflows during fast pointer movement.
 */
export function SpotlightTiltCard({
  children,
  className = '',
  accentColor = 'rgba(245, 184, 46, 0.24)',
  reducedMotion = false,
}: SpotlightTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);
  const pendingRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const onEnter = () => {
    if (reducedMotion || !cardRef.current) return;
    rectRef.current = cardRef.current.getBoundingClientRect();
  };

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = rectRef.current ?? cardRef.current.getBoundingClientRect();
    rectRef.current = rect;
    pendingRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        const point = pendingRef.current;
        const card = cardRef.current;
        const r = rectRef.current;
        if (!point || !card || !r) return;

        const rx = (point.y / r.height - 0.5) * -7;
        const ry = (point.x / r.width - 0.5) * 9;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        if (shineRef.current) {
          shineRef.current.style.opacity = '1';
          shineRef.current.style.background = `radial-gradient(280px circle at ${point.x}px ${point.y}px, ${accentColor}, transparent 70%)`;
        }
      });
    }
  };

  const onLeave = () => {
    rectRef.current = null;
    pendingRef.current = null;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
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
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative transition-transform duration-200 ease-out ${className}`}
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
