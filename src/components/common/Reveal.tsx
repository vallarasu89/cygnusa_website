import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CYGNUSA_EASE, CYGNUSA_DURATION, CYGNUSA_VIEWPORT } from '@/lib/animations';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className,
  delay = 0,
  y,
  x,
  direction = 'up',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialX =
    x !== undefined ? x : direction === 'left' ? -24 : direction === 'right' ? 24 : 0;
  const initialY =
    y !== undefined ? y : direction === 'up' ? 16 : direction === 'down' ? -16 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={CYGNUSA_VIEWPORT}
      transition={{ duration: CYGNUSA_DURATION.reveal, delay, ease: CYGNUSA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
