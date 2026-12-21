import { useEffect, useRef } from 'react';

interface MoonCanvasProps {
  reducedMotion: boolean;
}

/**
 * Lightweight 2D canvas starfield + gold/violet impact sparks for the Hero.
 * Automatically pauses when scrolled off-screen, when the tab is hidden,
 * or under reduced motion — zero idle CPU/GPU burn.
 */
export function MoonCanvas({ reducedMotion }: MoonCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = Math.max(1, canvas.offsetWidth);
    let height = Math.max(1, canvas.offsetHeight);
    let rafId = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let destroyed = false;

    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, canvas.offsetWidth);
      height = Math.max(1, canvas.offsetHeight);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const particles = Array.from({ length: 72 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.15 - Math.random() * 0.35,
      color: idx % 3 === 0 ? '#F5B82E' : idx % 3 === 1 ? '#A855F7' : '#F7F2E7',
      alpha: 0.25 + Math.random() * 0.65,
    }));

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const renderFrame = () => {
      rafId = 0;
      if (destroyed || reducedMotion || !isVisible || !isPageVisible) return;

      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
      }
      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const syncLoop = () => {
      if (reducedMotion || !isVisible || !isPageVisible) {
        stopLoop();
        if (reducedMotion) drawStatic();
      } else if (!rafId) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onVisibility = () => {
      isPageVisible = !document.hidden;
      syncLoop();
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            resizeCanvas();
            if (reducedMotion || !rafId) drawStatic();
          })
        : null;
    resizeObserver?.observe(canvas);

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
              syncLoop();
            },
            { threshold: 0.01 },
          )
        : null;
    intersectionObserver?.observe(canvas);

    document.addEventListener('visibilitychange', onVisibility);
    drawStatic();
    syncLoop();

    return () => {
      destroyed = true;
      stopLoop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
