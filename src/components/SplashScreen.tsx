import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrandLogoMark } from './BrandLogo';

const SPLASH_KEY = 'marfani_studio_splash_seen';

export function SplashScreen() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      if (typeof window === 'undefined') return false;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return window.sessionStorage.getItem(SPLASH_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        window.sessionStorage.setItem(SPLASH_KEY, '1');
      } catch {
        // ignore storage errors
      }
    }, 780);
    return () => window.clearTimeout(timer);
  }, [visible]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05060C]"
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute inset-0 hero-radial-mesh opacity-90" />
          <motion.div
            initial={{ opacity: 0, scale: 0.86, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#7C3AED]/40 via-[#3B82F6]/30 to-[#22D3EE]/40 blur-2xl" />
              <BrandLogoMark size={68} className="relative drop-shadow-2xl" />
            </div>

            <div className="mt-5 font-display text-xl font-semibold tracking-tight text-white">
              Marfani Text Studio
            </div>
            <div className="mt-1 text-xs text-slate-400">
              A Marfani Technologies Product
            </div>

            <div className="mt-6 h-0.5 w-36 overflow-hidden rounded-full bg-slate-800/80">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#7C3AED] via-[#3B82F6] to-[#22D3EE]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
