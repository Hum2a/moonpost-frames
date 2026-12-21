import { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  reducedMotion: boolean;
}

/**
 * Desktop-only custom cursor with gold reticle & violet ink trail.
 * Disabled automatically on touch devices or reduced motion.
 */
export function CustomCursor({ reducedMotion }: CustomCursorProps) {
  const [finePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });
  const enabled = finePointer && !reducedMotion;
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.classList.toggle('mp-custom-cursor-active', enabled);
    return () => {
      document.body.classList.remove('mp-custom-cursor-active');
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let trailX = -100;
    let trailY = -100;
    let hoveringInteractive = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const target = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(target?.closest('a, button, [role="button"], input, select'));
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;
      trailX += (ringX - trailX) * 0.14;
      trailY += (ringY - trailY) * 0.14;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }
      if (ringRef.current) {
        const scale = hoveringInteractive ? 1.55 : 1;
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${scale})`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX - 10}px, ${trailY - 10}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      <div
        ref={trailRef}
        className="fixed left-0 top-0 h-5 w-5 rounded-full bg-[#7C3AED]/40 blur-[2px] will-change-transform"
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border-2 border-[#F5B82E] transition-[width,height] duration-150 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-[#F7F2E7] will-change-transform"
      />
    </div>
  );
}
