import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
} from 'framer-motion';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';

interface LogoRevealSectionProps {
  backgroundImage?: string;
  logoMaskSvg?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  tintClassName?: string;
}

export const LogoRevealSection: React.FC<LogoRevealSectionProps> = ({
  backgroundImage = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
  logoMaskSvg = '/favicon.png',
  eyebrow = 'The CYGNUSA Promise',
  title = 'Innovating with Technology, Delivering with Strategy.',
  description = 'Engineering resilient cloud, cybersecurity, and software ecosystems built for measurable enterprise scale.',
  tintClassName = 'bg-cygnusa-cosmic/45 mix-blend-multiply',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const maskOverlayOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const logoMaskPx = useTransform(scrollYProgress, (v) => {
    const t = Math.max(0, Math.min(1, (v - 0.05) / (0.84 - 0.05)));
    const eased = 1 - Math.pow(1 - t, 2.2);
    const px = Math.round(2200 - eased * (2200 - 260));
    return `${px}px`;
  });
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.02, 1]);
  const captionOpacity = useTransform(scrollYProgress, [0.74, 0.92], [0, 1]);
  const captionY = useTransform(scrollYProgress, [0.74, 0.92], [20, 0]);

  if (prefersReducedMotion) {
    return (
      <section className="bg-white py-20 text-center border-b border-slate-100">
        <div className="mx-auto max-w-2xl px-4 space-y-4">
          <img
            src="/logos/cygnusa-logo.png"
            alt={title}
            className="mx-auto h-16 w-auto object-contain"
          />
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-cygnusa-void">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-cygnusa-mist font-sans">
            {description}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="CYGNUSA Brand Reveal"
      className="relative h-[220vh] w-full bg-white border-b border-slate-100"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-white">
        {/* Background Enterprise Photography */}
        <motion.div style={{ scale: photoScale }} className="absolute inset-0">
          <img
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div aria-hidden="true" className={`absolute inset-0 ${tintClassName}`} />
        </motion.div>

        {/* White Overlay with Shrinking CYGNUSA SVG Cutout */}
        <motion.div
          aria-hidden="true"
          style={
            {
              opacity: maskOverlayOpacity,
              '--logo-size': logoMaskPx,
              maskImage: `linear-gradient(#000, #000), url(${logoMaskSvg})`,
              WebkitMaskImage: `linear-gradient(#000, #000), url(${logoMaskSvg})`,
              maskPosition: 'center, center 38%',
              WebkitMaskPosition: 'center, center 38%',
              maskRepeat: 'no-repeat, no-repeat',
              WebkitMaskRepeat: 'no-repeat, no-repeat',
              maskSize: '100% 100%, var(--logo-size) auto',
              WebkitMaskSize: '100% 100%, var(--logo-size) auto',
              maskComposite: 'exclude',
              WebkitMaskComposite: 'xor',
            } as MotionStyle
          }
          className="pointer-events-none absolute inset-0 bg-white"
        />

        {/* Caption Revealed at End */}
        <motion.div
          style={{ opacity: captionOpacity, y: captionY }}
          className="relative z-10 mt-64 flex max-w-[640px] flex-col items-center px-4 text-center sm:mt-72 space-y-3"
        >
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-cygnusa-void tracking-normal leading-[1.65]">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-relaxed">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
