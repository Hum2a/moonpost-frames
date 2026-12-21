import { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  reducedMotion: boolean;
}

/**
 * Desktop-only custom cursor with gold reticle & violet ink trail.
 * Uses demand-driven rAF: sleeps automatically when idle or tab is hidden,
 * wakes on pointer motion. Zero idle CPU burn.
 */
export function CustomCursor({ reducedMotion }: CustomCursorProps) {
  const [finePointer, setFinePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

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
    let destroyed = false;

    const scheduleTick = () => {
      if (!rafId && !destroyed && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const target = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(target?.closest('a, button, [role="button"], input, select'));
      scheduleTick();
    };

    const onVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      rafId = 0;
      if (destroyed || document.hidden) return;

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

      const settled =
        Math.abs(mouseX - ringX) < 0.15 &&
        Math.abs(mouseY - ringY) < 0.15 &&
        Math.abs(ringX - trailX) < 0.15 &&
        Math.abs(ringY - trailY) < 0.15;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      destroyed = true;
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) window.cancelAnimationFrame(rafId);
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
        className="fixed left-0 top-0 h-9 w-9 rounded-full border-2 border-[#F5B82E] will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-[#F7F2E7] will-change-transform"
      />
    </div>
  );
}
