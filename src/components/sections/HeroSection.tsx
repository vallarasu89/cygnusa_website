import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { ArrowRight, Cloud, Database, Globe, Play, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const TRUST_INDICATORS = [
  { icon: ShieldCheck, label: 'ISO 27001, 20000-1 & 9001 Certified' },
  { icon: Cloud, label: 'Cloud & AI First Methodology' },
  { icon: Globe, label: 'Global Delivery Model' },
] as const;

const LAPTOP_SERVICE_ICONS = [
  {
    id: 'cloud',
    title: 'Cloud Infrastructure',
    icon: Cloud,
    href: '/services/managed-it-cloud',
    offsetClass: 'mt-0',
    emergeOffset: { x: 40, y: 70 },
    delay: 0.25,
    floatDuration: 5.8,
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    icon: ShieldCheck,
    href: '/services/security-compliance',
    offsetClass: 'mt-7',
    emergeOffset: { x: 0, y: 75 },
    delay: 0.4,
    floatDuration: 6.8,
  },
  {
    id: 'data',
    title: 'Data Solutions',
    icon: Database,
    href: '/solutions',
    offsetClass: 'mt-0',
    emergeOffset: { x: -40, y: 70 },
    delay: 0.55,
    floatDuration: 7.6,
  },
] as const;

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative bg-cygnusa-cosmic text-white pt-28 pb-24 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32 overflow-hidden">
      {/* CYGNUSA Brand Base Gradient with Bright Sky Highlight */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#152C6B] via-cygnusa-cosmic to-cygnusa-sky/45 pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle Breathing Sky Ambient Glow */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.35, 0.65, 0.35], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-24 top-10 w-[480px] h-[480px] rounded-full bg-cygnusa-sky/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Desktop Full-Bleed Enterprise Data Center Photography (Seamless Left Dissolve) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.01 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:block absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <img
          src="/images/hero/enterprise-datacenter-engineer.jpg"
          alt=""
          className="w-full h-full object-cover object-[right_18%]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 15%, rgba(0,0,0,0.45) 36%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,1) 68%)',
            maskImage:
              'linear-gradient(to right, transparent 15%, rgba(0,0,0,0.45) 36%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,1) 68%)',
          }}
          loading="eager"
          decoding="async"
        />
        {/* Reduced CYGNUSA sky-blue atmospheric overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-cygnusa-sky/10 via-transparent to-transparent" />
        {/* Light top & bottom edge blend */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#152C6B]/15 via-transparent via-25% to-cygnusa-cosmic/20" />
      </motion.div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column – Content (55%) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Eyebrow Heading */}
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[2px] bg-cygnusa-sky rounded-full shrink-0" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-semibold font-sans uppercase tracking-[0.2em] text-cygnusa-ether/90">
                Enterprise Technology &amp; Cloud Infrastructure
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-bold font-heading tracking-tight leading-[1.16] text-white max-w-2xl">
              Building the foundation for{' '}
              <span className="text-cygnusa-sky block sm:inline">what&apos;s next</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-[17px] text-cygnusa-ether/85 font-sans leading-[1.7] max-w-xl">
              Mission-critical cloud infrastructure, audit-ready cybersecurity, and strategic technology leadership engineered for fast-growing mid-market enterprises.
            </p>

            {/* Trust Indicators */}
            <div className="pt-1 flex flex-wrap items-center gap-x-6 gap-y-3">
              {TRUST_INDICATORS.map(({ icon: Icon, label }) => (
                <div key={label} className="inline-flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full border border-cygnusa-sky/30 bg-cygnusa-cosmic/40 flex items-center justify-center text-cygnusa-sky shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium font-sans text-cygnusa-ether/90">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-5 sm:gap-6">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-sm font-semibold font-sans tracking-wide shadow-lg shadow-cygnusa-sky/25 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky/60"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/services"
                className="group inline-flex items-center gap-3 text-sm font-semibold font-sans text-white hover:text-cygnusa-sky transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky/60 rounded-full pr-2"
              >
                <span className="w-10 h-10 rounded-full border border-cygnusa-sky/35 bg-cygnusa-cosmic/40 group-hover:border-cygnusa-sky group-hover:bg-cygnusa-sky/20 flex items-center justify-center transition-all duration-200">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5 text-white group-hover:text-cygnusa-sky transition-colors" />
                </span>
                <span>Explore the platform</span>
              </Link>

              <a
                href="#capabilities"
                className="text-sm font-medium font-sans text-cygnusa-ether/90 hover:text-white underline underline-offset-4 decoration-cygnusa-sky/40 hover:decoration-cygnusa-sky transition-colors"
              >
                Watch overview
              </a>
            </div>
          </motion.div>

          {/* Right Column (Desktop): Staggered Horizontal Glass Icon Nodes Emerging from Laptop */}
          <div className="hidden lg:block lg:col-span-5 relative min-h-[380px]">
            <div className="absolute bottom-[132px] -left-24 flex items-start gap-5">
              {LAPTOP_SERVICE_ICONS.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    initial={
                      prefersReducedMotion
                        ? false
                        : {
                            opacity: 0,
                            x: item.emergeOffset.x,
                            y: item.emergeOffset.y,
                            scale: 0.65,
                          }
                    }
                    animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: prefersReducedMotion ? 0 : item.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={item.offsetClass}
                  >
                    <motion.div
                      animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                      transition={{
                        duration: item.floatDuration,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: item.delay,
                      }}
                    >
                      <Link
                        to={item.href}
                        aria-label={item.title}
                        title={item.title}
                        className="group relative flex items-center justify-center w-14 h-14 rounded-2xl bg-cygnusa-cosmic-navy/65 hover:bg-cygnusa-sky/25 backdrop-blur-md border border-cygnusa-sky/35 hover:border-cygnusa-sky/80 text-cygnusa-sky hover:text-white shadow-[0_0_20px_rgba(14,165,233,0.2)] hover:shadow-[0_0_26px_rgba(14,165,233,0.4)] hover:-translate-y-1 transition-all duration-200"
                      >
                        <Icon className="w-6 h-6" />
                        <span className="pointer-events-none absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-cygnusa-cosmic-navy/90 border border-cygnusa-sky/35 px-3 py-1 text-[11px] font-medium font-sans text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-lg">
                          {item.title}
                        </span>
                      </Link>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mobile & Tablet Photography + Clean Non-Overlapping Icon Row */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden space-y-4"
          >
            <div className="relative rounded-2xl overflow-hidden border border-cygnusa-sky/25 shadow-2xl aspect-[16/10]">
              <img
                src="/images/hero/enterprise-datacenter-engineer.jpg"
                alt="Enterprise IT infrastructure engineer working inside a modern data center"
                className="w-full h-full object-cover object-center"
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-cosmic-navy/50 via-cygnusa-sky/10 to-transparent pointer-events-none" />
            </div>

            <div className="flex items-center justify-center gap-4">
              {LAPTOP_SERVICE_ICONS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.id}
                    to={item.href}
                    aria-label={item.title}
                    title={item.title}
                    className="flex items-center justify-center w-12 h-12 rounded-xl bg-cygnusa-cosmic-navy/70 backdrop-blur-md border border-cygnusa-sky/35 text-cygnusa-sky hover:text-white hover:border-cygnusa-sky/75 shadow-[0_0_16px_rgba(14,165,233,0.18)] transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Subtle CYGNUSA Brand Curved Gradient Shape at Bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-20 sm:h-28 pointer-events-none select-none overflow-hidden z-10"
        aria-hidden="true"
      >
        <motion.svg
          animate={prefersReducedMotion ? undefined : { x: [0, -24, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="-mx-6 w-[calc(100%+48px)] h-full"
        >
          <defs>
            <linearGradient id="cygnusa-hero-wave-1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.38" />
              <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="cygnusa-hero-wave-2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#F0F9FF" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.32" />
            </linearGradient>
          </defs>
          <path
            d="M0 44C260 12 540 96 860 72C1120 52 1290 22 1440 36V120H0V44Z"
            fill="url(#cygnusa-hero-wave-1)"
          />
          <path
            d="M0 72C320 108 620 24 980 58C1190 78 1340 86 1440 68V120H0V72Z"
            fill="url(#cygnusa-hero-wave-2)"
          />
        </motion.svg>
      </div>
    </section>
  );
};
