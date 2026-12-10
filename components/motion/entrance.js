'use client';

import { useReducedMotion } from 'framer-motion';
import { useSyncExternalStore } from 'react';

export const ease = [0.22, 1, 0.36, 1];
export const viewport = { once: true, margin: '-10% 0px' };

export const rise = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const motionQuery = '(prefers-reduced-motion: reduce)';
const subscribeReady = () => () => {};
const getClientReady = () => true;
const getServerReady = () => false;

export function useMotionReady() {
  return useSyncExternalStore(subscribeReady, getClientReady, getServerReady);
}

function subscribe(onChange) {
  const query = window.matchMedia?.(motionQuery);
  query?.addEventListener('change', onChange);
  return () => query?.removeEventListener('change', onChange);
}

const getClientSnapshot = () => window.matchMedia?.(motionQuery).matches;
const getServerSnapshot = () => null;

export function useStaticMotion() {
  const reduced = useReducedMotion();
  const preference = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  return preference === null ? false : (preference ?? reduced) === true;
}
