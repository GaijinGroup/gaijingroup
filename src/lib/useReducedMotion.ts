import { useEffect, useState } from 'react';

const MOTION_PREF_KEY = 'gaijin_reduced_motion';

export function useReducedMotion() {
  const [systemPrefersReduced, setSystemPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [manualReduced, setManualReduced] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(MOTION_PREF_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setSystemPrefersReduced(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const reduced = systemPrefersReduced || manualReduced;

  useEffect(() => {
    document.documentElement.setAttribute('data-reduced-motion', reduced ? 'true' : 'false');
  }, [reduced]);

  const toggleReducedMotion = () => {
    setManualReduced((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(MOTION_PREF_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return {
    reduced,
    systemPrefersReduced,
    manualReduced,
    toggleReducedMotion,
  };
}
