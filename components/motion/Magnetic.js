'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import styles from '@/styles/components/ui.module.css';
import { useStaticMotion } from './entrance';

const spring = { stiffness: 300, damping: 22, mass: 0.4 };

export default function Magnetic({ children }) {
  const reduced = useStaticMotion();
  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const x = useSpring(offsetX, spring);
  const y = useSpring(offsetY, spring);

  function followPointer(event) {
    if (reduced || event.pointerType === 'touch' || !matchMedia('(pointer: fine)').matches) return;

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const dx = ((event.clientX - left) / width - 0.5) * 12;
    const dy = ((event.clientY - top) / height - 0.5) * 12;
    const limit = Math.max(1, Math.hypot(dx, dy) / 6);
    offsetX.set(dx / limit);
    offsetY.set(dy / limit);
  }

  function reset() {
    offsetX.set(0);
    offsetY.set(0);
  }

  return (
    <span className={styles.magnetic} onPointerMove={followPointer} onPointerLeave={reset}>
      <motion.span className={styles.pointerMotion} style={{ x, y }}>
        {children}
      </motion.span>
    </span>
  );
}
