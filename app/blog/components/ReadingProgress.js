'use client';

import { useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { motion, useScroll } from 'framer-motion';
import styles from '@/styles/blog/post.module.css';

const subscribe = () => () => {};

export default function ReadingProgress() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const { scrollYProgress } = useScroll();

  if (!mounted) return null;

  return createPortal(
    <div className={styles.progress} aria-hidden="true">
      <motion.div style={{ scaleX: scrollYProgress }} />
    </div>,
    document.body
  );
}
