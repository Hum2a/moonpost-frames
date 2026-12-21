import { CalendarClock } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { VideoEntry } from '../types/video';

interface DropCountdownProps {
  videos: VideoEntry[];
  reducedMotion: boolean;
}

function getNextDrop(videos: VideoEntry[], nowMs: number): VideoEntry | null {
  const upcoming = videos
    .filter((v) => !v.instagramOnly)
    .map((v) => ({ video: v, ms: Date.parse(v.publishDate) }))
    .filter((entry) => Number.isFinite(entry.ms) && entry.ms > nowMs)
    .sort((a, b) => a.ms - b.ms);
  return upcoming[0]?.video ?? null;
}

function formatParts(diffMs: number): { d: string; h: string; m: string; s: string } {
  const totalSec = Math.max(0, Math.floor(diffMs / 1000));
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return {
    d: String(d).padStart(2, '0'),
    h: String(h).padStart(2, '0'),
    m: String(m).padStart(2, '0'),
    s: String(s).padStart(2, '0'),
  };
}

/**
 * Live countdown stamp to the next scheduled 19:00 Europe/London YouTube Short.
 * Pauses ticking when the tab is hidden or under reduced motion (Calm Mode).
 */
export function DropCountdown({ videos, reducedMotion }: DropCountdownProps) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (reducedMotion) return;
    let id = 0;

    const start = () => {
      if (!id && !document.hidden) {
        id = window.setInterval(() => setNowMs(Date.now()), 1000);
      }
    };
    const stop = () => {
      if (id) {
        window.clearInterval(id);
        id = 0;
      }
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else {
        setNowMs(Date.now());
        start();
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    start();
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reducedMotion]);

  const nextVideo = useMemo(() => getNextDrop(videos, nowMs), [videos, nowMs]);
  if (!nextVideo) return null;

  const targetMs = Date.parse(nextVideo.publishDate);
  const parts = formatParts(targetMs - nowMs);

  return (
    <div
      aria-label={`Next drop countdown for ${nextVideo.title}`}
      className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 border-2 border-[#7C3AED]/80 bg-[#14121D]/90 px-4 py-2.5 backdrop-blur-sm"
    >
      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#C084FC]">
        <CalendarClock className="h-3.5 w-3.5 text-[#F5B82E]" aria-hidden="true" />
        Next Drop
      </span>
      <span className="font-mono text-xs font-bold text-[#F7F2E7]">
        {nextVideo.title}
      </span>
      <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#F5B82E] tabular-nums">
        <span className="bg-[#0B0A10] px-1.5 py-0.5">{parts.d}d</span>
        <span className="bg-[#0B0A10] px-1.5 py-0.5">{parts.h}h</span>
        <span className="bg-[#0B0A10] px-1.5 py-0.5">{parts.m}m</span>
        {!reducedMotion && <span className="bg-[#0B0A10] px-1.5 py-0.5">{parts.s}s</span>}
      </span>
    </div>
  );
}
