'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { ease, useMotionReady, useStaticMotion } from '@/components/motion/entrance';

export default function Template({ children }) {
  const pathname = usePathname();
  const isStatic = useStaticMotion();
  const motionReady = useMotionReady();

  if (pathname === '/admin' || pathname?.startsWith('/admin/')) return children;

  return (
    <motion.div
      className="motionEntrance"
      data-motion-ready={motionReady || undefined}
      initial={isStatic ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: isStatic ? 0 : 0.35, ease }}
    >
      {children}
    </motion.div>
  );
}
