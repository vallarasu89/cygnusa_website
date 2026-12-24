import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEnquiryModal } from '@/context/EnquiryModalContext';
import heroItDatacenterImg from '@/assets/images/hero-it-datacenter.webp';
import slotCloudArchitectureImg from '@/assets/images/slot-cloud-architecture.webp';
import slotSoftwareGrowthImg from '@/assets/images/slot-software-growth.webp';

gsap.registerPlugin(ScrollTrigger);

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CYCLE_INTERVAL_MS = 4200;

const HERO_MESSAGES = [
  {
    id: 'ai',
    prefix1: 'Transforming',
    accent1: 'business',
    prefix2: 'with',
    accent2: 'intelligent AI.',
    linkLabel: 'AI & Intelligent Automation',
    isEnquiry: false,
    href: '/services/ai-automation',
  },
  {
    id: 'clarity',
    prefix1: 'Turning',
    accent1: 'complexity',
    prefix2: 'into',
    accent2: 'clarity.',
    linkLabel: 'Book a Strategy Call',
    isEnquiry: true,
    href: '/contact',
  },
  {
    id: 'cloud',
    prefix1: 'Scaling',
    accent1: 'enterprise',
    prefix2: 'with',
    accent2: 'resilient cloud.',
    linkLabel: 'Managed IT & Cloud',
    isEnquiry: false,
    href: '/services/managed-it-cloud',
  },
  {
    id: 'security',
    prefix1: 'Protecting',
    accent1: 'data',
    prefix2: 'with',
    accent2: 'zero-trust security.',
    linkLabel: 'Security & Compliance',
    isEnquiry: false,
    href: '/services/security-compliance',
  },
  {
    id: 'digital-engineering',
    prefix1: 'Modernizing',
    accent1: 'apps',
    prefix2: 'with',
    accent2: 'digital engineering.',
    linkLabel: 'Digital Engineering',
    isEnquiry: false,
    href: '/services/software-engineering',
  },
  {
    id: 'vcto',
    prefix1: 'Connecting',
    accent1: 'your vision',
    prefix2: 'with',
    accent2: 'senior CTOs.',
    linkLabel: 'Virtual CTO Advisory',
    isEnquiry: false,
    href: '/services/virtual-cto',
  },
] as const;

const Split3DWord: React.FC<{ text: string; reducedMotion: boolean }> = ({
  text,
  reducedMotion,
}) => {
  if (reducedMotion) {
    return <span className="text-cygnusa-sky">{text}</span>;
  }

  return (
    <span
      className="inline-flex flex-wrap text-cygnusa-sky pb-[0.16em] pt-[0.06em] -mb-[0.16em] -mt-[0.06em]"
      style={{ perspective: '1000px' }}
    >
      {text.split('').map((char, i) => (
        <motion.span
          key={`${text}-${i}`}
          initial={{ y: '85%', rotateX: -75, opacity: 0 }}
          animate={{ y: '0%', rotateX: 0, opacity: 1 }}
          exit={{ y: '-75%', rotateX: 65, opacity: 0 }}
          transition={{
            duration: 0.42,
            delay: i * 0.022,
            ease: HERO_EASE,
          }}
          className="inline-block origin-bottom will-change-transform"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
};

const SLOT_TWO_IMAGES = [slotCloudArchitectureImg, slotSoftwareGrowthImg];
const SLOT_THREE_IMAGES = [slotSoftwareGrowthImg, slotCloudArchitectureImg];

interface TargetRect {
  left: number;
  top: number;
  width: number;
  height: number;
  heroWidth: number;
  heroHeight: number;
}

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const targetSlotRef = useRef<HTMLSpanElement>(null);
  const mediaBoxRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const editorialRef = useRef<HTMLDivElement>(null);
  const targetRectRef = useRef<TargetRect | null>(null);

  const prefersReducedMotion = useReducedMotion() ?? false;
  const { openEnquiry } = useEnquiryModal();

  const [inlineTick, setInlineTick] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  const currentMsg = HERO_MESSAGES[msgIndex];

  const measureSlot = useCallback(() => {
    const heroEl = heroRef.current;
    const slotEl = targetSlotRef.current;
    if (!heroEl || !slotEl) return;
    const hRect = heroEl.getBoundingClientRect();
    const sRect = slotEl.getBoundingClientRect();
    targetRectRef.current = {
      left: sRect.left - hRect.left,
      top: sRect.top - hRect.top,
      width: sRect.width,
      height: sRect.height,
      heroWidth: hRect.width,
      heroHeight: hRect.height,
    };
  }, []);

  // Zero-rerender GPU scroll choreography: shrinks hero media straight into "Together [slot], we"
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    if (prefersReducedMotion || !mq.matches) return;

    const container = heroRef.current;
    if (!container) return;

    const raf = window.requestAnimationFrame(measureSlot);
    window.addEventListener('resize', measureSlot);

    const applyProgress = (p: number) => {
      const easeP = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      const tr = targetRectRef.current;

      if (mediaBoxRef.current && tr) {
        const tx = tr.left * easeP;
        const ty = tr.top * easeP;
        const sx = 1 + (tr.width / tr.heroWidth - 1) * easeP;
        const sy = 1 + (tr.height / tr.heroHeight - 1) * easeP;
        mediaBoxRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${sx}, ${sy})`;
        mediaBoxRef.current.style.borderRadius = `${(easeP * 10).toFixed(1)}px`;
      }

      if (scrimRef.current) {
        scrimRef.current.style.opacity = String(Math.max(0, 1 - p * 2.4));
      }

      const overlayOpacity = Math.max(0, 1 - p * 3.4);
      if (heroTextRef.current) {
        heroTextRef.current.style.opacity = String(overlayOpacity);
        heroTextRef.current.style.transform = `translate3d(0, ${-p * 55}px, 0)`;
        heroTextRef.current.style.pointerEvents = overlayOpacity < 0.08 ? 'none' : 'auto';
      }

      if (editorialRef.current) {
        const edOpacity = Math.max(0, Math.min(1, (p - 0.32) / 0.4));
        editorialRef.current.style.opacity = String(edOpacity);
        editorialRef.current.style.transform = `translate3d(0, ${(1 - edOpacity) * 18}px, 0)`;
        editorialRef.current.style.pointerEvents = edOpacity > 0.5 ? 'auto' : 'none';
      }

      container.setAttribute('data-hero-light', p >= 0.25 ? 'true' : 'false');
    };

    const st = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: '+=1500',
      pin: true,
      scrub: 1.15,
      onUpdate: (self) => applyProgress(self.progress),
      onRefresh: measureSlot,
    });

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', measureSlot);
      st.kill();
    };
  }, [prefersReducedMotion, measureSlot]);

  // Cycle headline & link content smoothly over the single video backdrop
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % HERO_MESSAGES.length);
    }, CYCLE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  // Cycle inline media slots 2 & 3 on white editorial view
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setInlineTick((prev) => prev + 1);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  return (
    <section
      ref={heroRef}
      data-hero-banner="true"
      data-hero-light="false"
      aria-label="CYGNUSA Technologies Hero"
      className="relative -mt-[72px] pt-[72px] h-[100svh] min-h-[640px] max-h-[980px] w-full flex flex-col justify-center overflow-hidden bg-white text-white"
    >
      {/* Layer A: White Editorial Impact Statement (Revealed around the shrinking video/photo) */}
      <div
        ref={editorialRef}
        style={{ opacity: 0, pointerEvents: 'none' }}
        className="hidden md:flex absolute inset-0 z-10 items-center bg-white text-[#0F172A] pt-[72px] will-change-[opacity,transform]"
      >
        <div className="w-full max-w-[1280px] mx-auto px-8 lg:px-16">
          <h2 className="font-heading font-bold tracking-[-0.032em] leading-[1.15] text-[44px] lg:text-[64px] xl:text-[76px] text-[#0F172A]">
            <span className="block">
              Together
              <span
                ref={targetSlotRef}
                aria-hidden="true"
                className="inline-block align-middle mx-3 relative w-[1.85em] h-[1.05em] -translate-y-[0.06em]"
              />
              , we
            </span>
            <span className="block">solve complex</span>
            <span className="block">
              challenges
              <span
                aria-hidden="true"
                className="inline-block align-middle mx-3 relative w-[1.85em] h-[1.05em] rounded-lg overflow-hidden bg-slate-200 shadow-sm -translate-y-[0.06em]"
              >
                <img
                  src={SLOT_TWO_IMAGES[inlineTick % SLOT_TWO_IMAGES.length]}
                  alt=""
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-cover"
                />
              </span>{' '}
              <span className="text-cygnusa-sky">and help</span>
            </span>
            <span className="block">
              <span
                aria-hidden="true"
                className="inline-block align-middle mr-3 relative w-[1.85em] h-[1.05em] rounded-lg overflow-hidden bg-slate-200 shadow-sm -translate-y-[0.06em]"
              >
                <img
                  src={SLOT_THREE_IMAGES[inlineTick % SLOT_THREE_IMAGES.length]}
                  alt=""
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-cover"
                />
              </span>{' '}
              <span className="text-cygnusa-sky">businesses thrive.</span>
            </span>
          </h2>
        </div>
      </div>

      {/* Layer B: Single Focused Hero Video (with automatic animated image fallback) */}
      <div
        ref={mediaBoxRef}
        style={{ transformOrigin: 'top left' }}
        className="absolute inset-0 z-20 pointer-events-none select-none overflow-hidden bg-[#0A0D14] shadow-xl will-change-transform"
        aria-hidden="true"
      >
        {!videoFailed && !prefersReducedMotion ? (
          <video
            src="/videos/hero-banner.mp4"
            preload="metadata"
            autoPlay
            loop
            muted
            playsInline
            onError={() => setVideoFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <motion.img
            src={heroItDatacenterImg}
            alt=""
            initial={prefersReducedMotion ? false : { scale: 1.1 }}
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1.02, 1.09, 1.02], x: ['0%', '-2%', '0%'] }
            }
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
            loading="eager"
            decoding="sync"
          />
        )}

        {/* Subtle Cinema Light Sweep */}
        {!prefersReducedMotion && (
          <motion.div
            animate={{ x: ['-65%', '125%'] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-y-0 w-[45%] pointer-events-none mix-blend-screen opacity-35"
            style={{
              background:
                'linear-gradient(105deg, transparent 0%, rgba(56,189,248,0.16) 45%, rgba(255,255,255,0.12) 55%, transparent 100%)',
            }}
          />
        )}

        {/* Dark Scrim (Fades out smoothly as video/photo shrinks to center) */}
        <div ref={scrimRef} className="absolute inset-0 pointer-events-none will-change-opacity">
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(8,12,20,0.86) 0%, rgba(8,12,20,0.54) 52%, rgba(8,12,20,0.28) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 top-0 h-[140px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,12,20,0.68) 0%, rgba(8,12,20,0) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-44"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,12,20,0) 0%, rgba(8,12,20,0.84) 100%)',
            }}
          />
        </div>
      </div>

      {/* Layer C: Split-Letter Rotating Headline & Direct Link (No Bottom Carousel) */}
      <div
        ref={heroTextRef}
        className="relative z-30 w-full max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16 will-change-[opacity,transform]"
      >
        <div className="max-w-[1160px] space-y-6 sm:space-y-8">
          <h1 className="font-heading font-bold tracking-[-0.032em] leading-[1.12] text-[34px] sm:text-[50px] lg:text-[64px] xl:text-[74px] text-white">
            <span className="block md:whitespace-nowrap">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentMsg.prefix1}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: HERO_EASE }}
                  className="inline-block mr-3 sm:mr-4"
                >
                  {currentMsg.prefix1}
                </motion.span>
              </AnimatePresence>
              <span className="inline-block overflow-hidden align-bottom py-2 -my-2">
                <AnimatePresence mode="wait">
                  <Split3DWord
                    key={currentMsg.accent1}
                    text={currentMsg.accent1}
                    reducedMotion={prefersReducedMotion}
                  />
                </AnimatePresence>
              </span>
            </span>

            <span className="block mt-1 md:whitespace-nowrap">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentMsg.prefix2}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: HERO_EASE }}
                  className="inline-block mr-3 sm:mr-4"
                >
                  {currentMsg.prefix2}
                </motion.span>
              </AnimatePresence>
              <span className="inline-block overflow-hidden align-bottom py-2 -my-2">
                <AnimatePresence mode="wait">
                  <Split3DWord
                    key={currentMsg.accent2}
                    text={currentMsg.accent2}
                    reducedMotion={prefersReducedMotion}
                  />
                </AnimatePresence>
              </span>
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-6 pt-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMsg.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, x: 10 }}
                transition={{ duration: 0.35, ease: HERO_EASE }}
              >
                {currentMsg.isEnquiry ? (
                  <button
                    type="button"
                    onClick={() =>
                      openEnquiry({
                        topic: 'Enterprise Technology Advisory',
                        source: 'Home Hero Primary Link',
                      })
                    }
                    className="group inline-flex items-center gap-2.5 text-xl sm:text-2xl font-bold font-heading text-white hover:text-cygnusa-sky transition-colors cursor-pointer"
                  >
                    <span>{currentMsg.linkLabel}</span>
                    <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 group-hover:translate-x-1.5" />
                  </button>
                ) : (
                  <Link
                    to={currentMsg.href}
                    className="group inline-flex items-center gap-2.5 text-xl sm:text-2xl font-bold font-heading text-white hover:text-cygnusa-sky transition-colors"
                  >
                    <span>{currentMsg.linkLabel}</span>
                    <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 group-hover:translate-x-1.5" />
                  </Link>
                )}
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() =>
                openEnquiry({
                  topic: 'Enterprise Technology Advisory',
                  source: 'Home Hero Talk to Our Experts',
                })
              }
              className="group relative overflow-hidden inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/40 hover:border-cygnusa-sky bg-white/5 hover:bg-cygnusa-sky text-white text-sm font-semibold font-sans transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <span className="relative z-10">Talk to Our Experts</span>
              <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
