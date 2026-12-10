'use client';

import { useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useStaticMotion } from '@/components/motion/entrance';
import styles from '@/styles/blog/post.module.css';

const subscribe = () => () => {};

export default function ReadingProgress() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const reduced = useStaticMotion();
  const { scrollYProgress } = useScroll();
  const springProgress = useSpring(reduced ? 0 : scrollYProgress, { stiffness: 180, damping: 32, restDelta: .001 });

  if (!mounted) return null;

  // The page entrance briefly transforms its container. Keep the bar pinned to the viewport.
  return createPortal(
    <motion.div
      className={styles.progress}
      style={{ scaleX: reduced ? scrollYProgress : springProgress }}
      aria-hidden="true"
    />,
    document.body
  );
}
