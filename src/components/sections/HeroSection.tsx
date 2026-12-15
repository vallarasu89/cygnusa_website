import React from 'react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/common/Button';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { CheckCircle2 } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative bg-cygnusa-void text-white pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28 overflow-hidden">
      {/* Full-Bleed Software Team Background + Dark Cosmic Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=80"
          alt="CYGNUSA Software Engineering Workstation"
          className="w-full h-full object-cover object-center opacity-45"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cygnusa-void/80 via-cygnusa-cosmic/45 to-cygnusa-void/90" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center space-y-6"
        >
          <SectionEyebrow align="center" variant="dark">
            Enterprise Technology &amp; Cloud Infrastructure
          </SectionEyebrow>

          <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold font-heading tracking-normal leading-[1.3] text-white">
            Building the foundation for{' '}
            <span className="text-cygnusa-sky">what&apos;s next</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-200 font-sans max-w-2xl mx-auto leading-relaxed">
            Mission-critical cloud infrastructure, audit-ready cybersecurity, and strategic technology leadership engineered for fast-growing mid-market enterprises.
          </p>

          {/* Trust Highlights */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cygnusa-sky shrink-0" />
              <span>ISO 27001 Ready</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cygnusa-sky shrink-0" />
              <span>AWS, Azure &amp; GCP Certified</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cygnusa-sky shrink-0" />
              <span>24/7 Global NOC &amp; SOC</span>
            </span>
          </div>

          {/* Dual Action CTAs */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              withArrow
              className="rounded-full bg-white text-cygnusa-void hover:bg-cygnusa-sky hover:text-white px-8 py-3.5 text-sm font-bold transition-all shadow-lg"
            >
              Book a Consultation
            </Button>
            <Button
              href="/services"
              variant="outline"
              size="lg"
              className="rounded-full border-white/35 text-white bg-white/10 hover:bg-white hover:text-cygnusa-void px-8 py-3.5 text-sm font-semibold transition-all backdrop-blur-sm"
            >
              Explore the platform
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
