'use client';

import { motion } from 'framer-motion';
import styles from '@/styles/components/ui.module.css';
import { ease, useMotionReady, useStaticMotion, viewport } from './entrance';

const wordGroup = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const wordMotion = {
  hidden: { y: '110%' },
  visible: { y: 0, transition: { duration: 0.7, ease } },
};

export default function SplitText({ children, className, accentWord }) {
  const isStatic = useStaticMotion();
  const motionReady = useMotionReady();
  const words = children.trim().split(/\s+/);

  return (
    <motion.h1
      className={className}
      aria-label={children}
      variants={wordGroup}
      initial={isStatic ? false : 'hidden'}
      whileInView={isStatic ? undefined : 'visible'}
      viewport={viewport}
    >
      {words.map((word, index) => (
        <span key={index} aria-hidden="true">
          {index > 0 && ' '}
          <span className={styles.wordMask}>
            <motion.span
              className={`motionEntrance ${styles.word} ${word === accentWord ? styles.accent : ''}`}
              data-motion-ready={motionReady || undefined}
              variants={isStatic ? undefined : wordMotion}
            >
              {word}
            </motion.span>
          </span>
        </span>
      ))}
    </motion.h1>
  );
}
