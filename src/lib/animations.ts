import type { Transition, Variants } from 'framer-motion';

export const CYGNUSA_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const CYGNUSA_DURATION = {
  fast: 0.18,
  normal: 0.35,
  reveal: 0.72,
} as const;

export const CYGNUSA_VIEWPORT = {
  once: true,
  amount: 0.12,
} as const;

export const REVEAL_TRANSITION: Transition = {
  duration: CYGNUSA_DURATION.reveal,
  ease: CYGNUSA_EASE,
};

export const MEGA_MENU_VARIANTS: Variants = {
  hidden: { opacity: 0, y: -6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: CYGNUSA_DURATION.fast, ease: CYGNUSA_EASE },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: 0.14, ease: CYGNUSA_EASE },
  },
};

export const CARD_HOVER_CLASS =
  'transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl';

export const getStaggerDelay = (index: number, step = 0.08): number =>
  index * step;
