import { useEffect, useState } from 'react';

export function useReducedMotion(): {
  systemReduced: boolean;
  userCalmMode: boolean;
  setUserCalmMode: (value: boolean) => void;
  reducedMotion: boolean;
} {
  const [systemReduced, setSystemReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [userCalmMode, setUserCalmMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('mp-calm-mode') === 'true';
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setSystemReduced(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const reducedMotion = systemReduced || userCalmMode;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.reducedMotion = reducedMotion ? 'true' : 'false';
    window.localStorage.setItem('mp-calm-mode', userCalmMode ? 'true' : 'false');
  }, [reducedMotion, userCalmMode]);

  return { systemReduced, userCalmMode, setUserCalmMode, reducedMotion };
}
