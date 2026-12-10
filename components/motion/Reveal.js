'use client';

import { useEffect, useRef } from 'react';

export default function Reveal({ children, as: Element = 'div', delay = 0, style, ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (
      !node ||
      !window.IntersectionObserver ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.dataset.plotted = 'true';
        observer.disconnect();
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <Element ref={ref} style={{ ...style, '--plot-delay': delay + 's' }} {...props}>
      {children}
    </Element>
  );
}
