import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mouse, ShieldCheck } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useEnquiryModal } from '@/context/EnquiryModalContext';
import heroCorporateHqImg from '@/assets/images/hero-corporate-hq-v2.jpg';
import {
  HERO_HQ_CLIP_PATH,
  HERO_HQ_HEIGHT,
  HERO_HQ_WIDTH,
} from '@/assets/heroRoofClipPath';

const HERO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { openEnquiry } = useEnquiryModal();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const buildingY = useTransform(scrollYProgress, [0, 1], ['0%', '-3%']);

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: HERO_EASE },
        };

  const handleScrollDown = () => {
    const nextEl = heroRef.current?.nextElementSibling as HTMLElement | null;
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      aria-label="CYGNUSA Technologies Enterprise Hero"
      className="relative -mt-[72px] pt-[72px] min-h-[620px] h-[100svh] sm:h-auto sm:min-h-[700px] lg:h-[106svh] lg:min-h-[720px] max-h-[820px] sm:max-h-[920px] w-full flex flex-col justify-end overflow-hidden bg-[#050911]"
    >
      {/* Layer 1: Clear Aparta-Style Azure Blue Sky Backdrop with Subtle Top Zenith Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, #357CD1 0%, #4E9CEE 14%, #73C0FA 44%, #B5DFFE 78%, #D4ECFF 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[120px] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,28,64,0.28) 0%, rgba(10,28,64,0.08) 55%, rgba(10,28,64,0) 100%)',
        }}
      />

      {/* Layer 2: Refined Translucent Brand Wordmark Tucked Behind the Building Roofline */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: wordmarkY }}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: HERO_EASE }}
        className="absolute inset-x-0 top-[15.5%] sm:top-[11.5%] lg:top-[10%] z-10 max-w-[1220px] mx-auto px-3 sm:px-8 pointer-events-none select-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 225"
          className="w-full h-auto overflow-visible max-sm:scale-[1.34] origin-center"
          preserveAspectRatio="xMidYMin meet"
        >
          <defs>
            <linearGradient
              id="cygnusaHeroSkyWordmark"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.44" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <text
            x="720"
            y="175"
            textAnchor="middle"
            fill="url(#cygnusaHeroSkyWordmark)"
            fontFamily="Poppins, sans-serif"
            fontWeight="700"
            fontSize="178"
            letterSpacing="-3"
          >
            CYGNUSA
          </text>
        </svg>
      </motion.div>

      {/* Layer 3: Architectural Dark Corporate HQ Foreground Overlapping In Front of Wordmark */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: buildingY }}
        className="absolute inset-x-0 top-0 -bottom-[6%] z-20 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox={`300 205 ${HERO_HQ_WIDTH - 300} ${HERO_HQ_HEIGHT - 205}`}
          preserveAspectRatio="xMidYMax slice"
          className="w-full h-full"
        >
          <defs>
            <clipPath id="cygnusaHqRoofClip">
              <path d={HERO_HQ_CLIP_PATH} />
            </clipPath>
          </defs>
          <image
            href={heroCorporateHqImg}
            x="0"
            y="0"
            width={HERO_HQ_WIDTH}
            height={HERO_HQ_HEIGHT}
            preserveAspectRatio="none"
            clipPath="url(#cygnusaHqRoofClip)"
          />
        </svg>

        {/* Bottom & Left Architectural Contrast Scrim (Preserving Pure Sky & Roofline Above) */}
        <div
          className="absolute inset-x-0 bottom-0 h-[64%] sm:h-[56%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,11,20,0) 0%, rgba(6,11,20,0.6) 44%, rgba(5,9,17,0.95) 100%)',
          }}
        />
        <div
          className="absolute inset-y-0 left-0 w-full sm:w-[68%]"
          style={{
            background:
              'radial-gradient(ellipse at 12% 88%, rgba(5,9,17,0.72) 0%, rgba(5,9,17,0.32) 48%, rgba(5,9,17,0) 80%)',
          }}
        />
      </motion.div>

      {/* Layer 4: Foreground Overlay Content (Bottom-Left Stack + Bottom-Right Scroll Indicator) */}
      <div className="relative z-30 w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pb-10 sm:pb-28 lg:pb-36 xl:pb-40 pt-14 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8">
          {/* Bottom-Left: Eyebrow Badge + Editorial Headline + Narrative + Curved Dual CTAs */}
          <div className="max-w-[660px] space-y-3 sm:space-y-4">
            {/* Frosted Enterprise Eyebrow Pill Above Headline */}
            <motion.div
              {...fadeUp(0.04)}
              className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-slate-950/50 backdrop-blur-md border border-white/20 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.35)]"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#7DD3FC] shrink-0" />
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white/95 font-heading">
                Enterprise Technology &amp; Advisory
              </span>
            </motion.div>

            {/* Editorial Two-Line Display Headline with Sky-Cyan Gradient Accent */}
            <motion.h1
              {...fadeUp(0.11)}
              className="font-heading font-bold tracking-[-0.028em] leading-[1.1] sm:leading-[1.08] text-[30px] sm:text-[38px] lg:text-[44px] xl:text-[50px] text-white"
            >
              <span className="block drop-shadow-[0_2px_16px_rgba(5,9,17,0.5)]">
                Building the Foundation
              </span>
              <span className="block mt-1">
                <span className="font-semibold text-white/90">for </span>
                <span className="bg-gradient-to-r from-[#7DD3FC] via-[#38BDF8] to-[#E0F2FE] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(56,189,248,0.32)]">
                  What&apos;s Next.
                </span>
              </span>
            </motion.h1>

            {/* Clean Editorial Description */}
            <motion.p
              {...fadeUp(0.18)}
              className="text-[13px] sm:text-[15px] text-slate-200/90 font-sans leading-[1.6] sm:leading-[1.7] max-w-[360px] sm:max-w-[490px]"
            >
              Strategic Virtual CTO leadership, resilient hybrid cloud infrastructure,
              and audit-ready cybersecurity engineered for mid-market and global
              enterprises.
            </motion.p>

            {/* Dual Curved Pill Action Buttons */}
            <motion.div
              {...fadeUp(0.24)}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1"
            >
              <Link
                to="/services"
                className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-[12.5px] sm:text-[13.5px] font-semibold font-sans tracking-wide whitespace-nowrap shadow-sm shadow-cygnusa-sky/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>

              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    topic: 'Enterprise Technology Advisory',
                    source: 'Home Hero Talk to Advisor',
                  })
                }
                className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#0D131F]/80 hover:bg-[#0D131F]/95 backdrop-blur-md border border-white/25 hover:border-white/40 text-white text-[12.5px] sm:text-[13.5px] font-semibold font-sans whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Talk to Advisor</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7DD3FC] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>
          </div>

          {/* Bottom-Right: Minimal Scroll Down Indicator */}
          <motion.div {...fadeUp(0.32)} className="hidden sm:block shrink-0 pb-1">
            <button
              type="button"
              onClick={handleScrollDown}
              className="group inline-flex items-center gap-2 text-xs font-medium text-white/90 hover:text-white font-sans transition-colors cursor-pointer"
            >
              <span>Scroll Down</span>
              <Mouse className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
