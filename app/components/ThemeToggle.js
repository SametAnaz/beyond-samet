'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { AnimatePresence, motion } from 'framer-motion';
import { ease, useStaticMotion } from '@/components/motion/entrance';
import styles from '@/styles/components/ThemeToggle.module.css';

function ThemeIcon({ isDark }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={styles.icon}>
      {isDark ? (
        <>
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </>
      ) : (
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      )}
    </svg>
  );
}

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme: theme, setTheme } = useTheme();
  const reduced = useStaticMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className={styles.placeholder} aria-hidden="true" />;
  }

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label={
        theme === 'dark' ? 'Aydınlık temaya geç' : 'Karanlık temaya geç'
      }
    >
      <AnimatePresence initial={false}>
        <motion.span
          key={theme}
          className={styles.iconSlot}
          aria-hidden="true"
          initial={reduced ? false : { rotate: -90, scale: 0.6, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={reduced ? undefined : { rotate: 90, scale: 0.6, opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.22, ease }}
        >
          <ThemeIcon isDark={theme === 'dark'} />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
