import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CYGNUSA_EASE, CYGNUSA_DURATION, CYGNUSA_VIEWPORT } from '@/lib/animations';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className,
  delay = 0,
  y = 16,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={CYGNUSA_VIEWPORT}
      transition={{ duration: CYGNUSA_DURATION.reveal, delay, ease: CYGNUSA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
