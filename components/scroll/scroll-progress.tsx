'use client';

import { useEffect, useRef } from 'react';
import { useScroll, useSpring } from 'motion/react';

type Edge = NonNullable<NonNullable<Parameters<typeof useScroll>[0]>['offset']>;

interface ScrollProgressProps {
  children: React.ReactNode;
  className?: string;
  offset?: Edge;
}

/**
 * Publishes how far this element has scrolled as the CSS variable --p (0 to 1).
 * All movement lives in CSS, so without JavaScript or with reduced motion the
 * page simply shows its settled layout.
 */
export function ScrollProgress({ children, className, offset = ['start end', 'end start'] }: ScrollProgressProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const eased = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.35 });

  useEffect(() => {
    const write = (value: number) => {
      const page = document.documentElement;
      // At the end of the page nothing more can scroll, so finish every entrance.
      const atEnd = page.scrollHeight - window.innerHeight - window.scrollY < 4;
      ref.current?.style.setProperty('--p', (atEnd ? 1 : Math.min(1, Math.max(0, value))).toFixed(4));
    };
    write(scrollYProgress.get());
    return eased.on('change', write);
  }, [eased, scrollYProgress]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
