import React from 'react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/common/Button';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import heroBannerBg from '@/assets/images/Iinformation-technology.jpg';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-cygnusa-void text-white pt-28 pb-16 sm:pt-28 sm:pb-24 lg:pt-36 lg:pb-32 border-b border-slate-800 overflow-hidden">
      {/* Full-Bleed Background Photography + Enterprise Gradient Scrim */}
      <div className="absolute inset-0 z-0 bg-slate-950">
        <img
          src={heroBannerBg}
          alt="CYGNUSA Information Technology Banner"
          className="w-full h-full object-cover object-center brightness-[0.55] contrast-105 opacity-80"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cygnusa-void/85 via-cygnusa-void/75 to-cygnusa-cosmic-navy/90" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto text-center space-y-6"
        >
          <SectionEyebrow variant="dark">
            Enterprise Technology &amp; Cloud Infrastructure
          </SectionEyebrow>

          <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-bold font-heading tracking-normal leading-[1.65] text-white">
            Building the foundation for{' '}
            <span className="text-cygnusa-sky">what&apos;s next</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-200 font-sans max-w-2xl mx-auto leading-relaxed">
            Mission-critical cloud infrastructure, audit-ready cybersecurity, and strategic technology leadership engineered for fast-growing mid-market enterprises.
          </p>

          {/* Trust Highlights */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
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
              className="rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white px-8 py-3.5 text-sm font-bold transition-all shadow-lg"
            >
              Book a Consultation
            </Button>
            <Button
              href="/services"
              variant="outline"
              size="lg"
              className="rounded-full border-white/30 text-white bg-white/5 hover:bg-white hover:text-cygnusa-void px-8 py-3.5 text-sm font-semibold transition-all"
            >
              Explore the platform
            </Button>
          </div>

          {/* Integrated Bottom KPI Row */}
          <div className="pt-8 mt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { value: '99.9%', label: 'Uptime SLA' },
              { value: 'Up to 60%', label: 'Cloud OpEx Savings' },
              { value: 'ISO 27001', label: 'Zero-Trust Controls' },
              { value: '24/7', label: 'Managed Operations' },
            ].map((kpi, idx) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.2 + idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="px-3 py-2.5 rounded-lg bg-white/5 border border-white/10"
              >
                <div className="text-lg sm:text-xl font-bold font-heading text-white">
                  {kpi.value}
                </div>
                <div className="text-[11px] sm:text-xs text-sky-200/90 font-sans">
                  {kpi.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
