'use client';

import { motion } from 'framer-motion';
import { rise, useMotionReady, useStaticMotion, viewport } from './entrance';

const group = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

export function Stagger({ children, as = 'div', ...props }) {
  const isStatic = useStaticMotion();
  const Element = motion[as];

  return (
    <Element
      {...props}
      variants={group}
      initial={isStatic ? false : 'hidden'}
      whileInView={isStatic ? undefined : 'visible'}
      viewport={viewport}
    >
      {children}
    </Element>
  );
}

export function StaggerItem({ children, as = 'div', className = '', ...props }) {
  const isStatic = useStaticMotion();
  const motionReady = useMotionReady();
  const Element = motion[as];

  return (
    <Element
      {...props}
      className={`motionEntrance ${className}`}
      data-motion-ready={motionReady || undefined}
      variants={isStatic ? undefined : rise}
    >
      {children}
    </Element>
  );
}
