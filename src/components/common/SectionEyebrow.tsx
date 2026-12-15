import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionEyebrowProps {
  children: React.ReactNode;
  align?: 'center' | 'left';
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Editorial section eyebrow flanked by Solar Gold horizontal rules,
 * pairing Cosmic Deep / White tracked uppercase typography with CYGNUSA Gold.
 */
export const SectionEyebrow: React.FC<SectionEyebrowProps> = ({
  children,
  align = 'center',
  variant = 'light',
  className,
}) => {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-3',
        align === 'center' ? 'justify-center' : 'justify-start',
        className
      )}
    >
      <span className="w-6 sm:w-8 h-[2px] bg-cygnusa-gold shrink-0 rounded-full" aria-hidden="true" />
      <span
        className={cn(
          'text-[11px] sm:text-xs font-normal uppercase tracking-[0.2em] font-heading',
          variant === 'dark' ? 'text-white' : 'text-cygnusa-cosmic'
        )}
      >
        {children}
      </span>
      <span className="w-6 sm:w-8 h-[2px] bg-cygnusa-gold shrink-0 rounded-full" aria-hidden="true" />
    </div>
  );
};
