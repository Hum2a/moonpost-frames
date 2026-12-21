import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface PreloaderStampProps {
  reducedMotion: boolean;
}

/**
 * Skippable <900ms postmark stamp preloader.
 * Automatically skipped under prefers-reduced-motion / Calm Mode.
 */
export function PreloaderStamp({ reducedMotion }: PreloaderStampProps) {
  const [visible, setVisible] = useState(() => !reducedMotion);

  useEffect(() => {
    if (reducedMotion || !visible) return;
    const timer = window.setTimeout(() => setVisible(false), 780);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, visible]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Loading Moonpost Frames"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-[#0B0A10]"
        >
          <div className="mp-halftone absolute inset-0 opacity-40" aria-hidden="true" />
          <motion.div
            initial={{ scale: 2.2, rotate: -18, opacity: 0 }}
            animate={{ scale: 1, rotate: -6, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24, duration: 0.35 }}
            className="relative flex h-56 w-56 flex-col items-center justify-center rounded-full border-4 border-dashed border-[#F5B82E] bg-[#14121D] shadow-[0_0_80px_rgba(124,58,237,0.45)]"
          >
            <div className="absolute inset-2 rounded-full border border-[#7C3AED]/80" aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold tracking-[0.28em] text-[#F5B82E]">
              POSTMARK 19:00
            </span>
            <span className="font-display mt-1 text-3xl tracking-tight text-[#F7F2E7]">
              MOONPOST
            </span>
            <span className="font-mono text-xs font-bold tracking-[0.35em] text-[#A855F7]">
              FRAMES
            </span>
            <span className="mt-3 font-mono text-[10px] tracking-[0.2em] text-[#F7F2E7]/60">
              TAP TO SKIP
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
