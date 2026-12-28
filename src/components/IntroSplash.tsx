import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function DrawnM() {
  return (
    <svg
      viewBox="0 0 58 54"
      className="h-10 sm:h-14 w-auto overflow-visible inline-block -mr-0.5 -mb-1"
      aria-hidden="true"
    >
      <motion.path
        d="M 7 46 C 9 32, 11 16, 13 8 C 19 20, 25 32, 29 38 C 34 30, 41 18, 46 8 C 48 18, 49 32, 52 46"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
      />
    </svg>
  );
}

function DrawnN() {
  return (
    <svg
      viewBox="0 0 46 54"
      className="h-10 sm:h-14 w-auto overflow-visible inline-block -mr-0.5 -mb-1"
      aria-hidden="true"
    >
      <motion.path
        d="M 8 46 C 9 32, 10 18, 12 8 C 19 20, 29 34, 36 46 C 37 32, 38 18, 39 8"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.42 }}
      />
    </svg>
  );
}

function DrawnK() {
  return (
    <svg
      viewBox="0 0 44 54"
      className="h-10 sm:h-14 w-auto overflow-visible inline-block -mr-1 -mb-1"
      aria-hidden="true"
    >
      <motion.path
        d="M 10 8 C 10 21, 9 34, 9 46"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1], delay: 0.72 }}
      />
      <motion.path
        d="M 36 9 C 28 17, 19 23, 12 28 C 21 33, 29 40, 38 46"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1], delay: 0.88 }}
      />
    </svg>
  );
}

export function IntroSplash() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      if (window.sessionStorage.getItem('mk-splash-seen') === '1') return false;
    } catch {
      // Ignore storage errors
    }
    return true;
  });

  useEffect(() => {
    if (!visible) return;
    try {
      window.sessionStorage.setItem('mk-splash-seen', '1');
    } catch {
      // Ignore storage errors
    }
    const timer = setTimeout(() => setVisible(false), 1850);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg-primary)] select-none cursor-pointer no-print"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-5 px-6 text-center">
            <div className="flex flex-wrap items-baseline justify-center gap-x-3 sm:gap-x-4 gap-y-2 font-display font-semibold text-3xl sm:text-5xl tracking-tight text-[var(--text-primary)]">
              <span className="inline-flex items-baseline">
                <DrawnM />
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.35 }}
                >
                  ichael
                </motion.span>
              </span>

              <span className="inline-flex items-baseline">
                <DrawnN />
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.68 }}
                >
                  agi
                </motion.span>
              </span>

              <span className="inline-flex items-baseline">
                <DrawnK />
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 1.02 }}
                >
                  amal
                </motion.span>
              </span>
            </div>

            <div className="w-48 h-px bg-[var(--border-subtle)] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--cyan)]"
              />
            </div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.4, delay: 0.9 }}
              className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]"
            >
              AI · Data Analytics · Computer Engineering
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
