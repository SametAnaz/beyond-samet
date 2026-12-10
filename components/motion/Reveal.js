'use client';

import { motion } from 'framer-motion';
import { rise, useMotionReady, useStaticMotion, viewport } from './entrance';

export default function Reveal({ children, as = 'div', delay = 0, className = '', ...props }) {
  const isStatic = useStaticMotion();
  const motionReady = useMotionReady();
  const Element = motion[as];

  return (
    <Element
      {...props}
      className={`motionEntrance ${className}`}
      data-motion-ready={motionReady || undefined}
      initial={isStatic ? false : rise.hidden}
      whileInView={isStatic ? undefined : {
        ...rise.visible,
        transition: { ...rise.visible.transition, delay },
      }}
      viewport={viewport}
    >
      {children}
    </Element>
  );
}
