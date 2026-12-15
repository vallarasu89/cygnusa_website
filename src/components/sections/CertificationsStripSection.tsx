import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const CERTIFICATIONS = [
  {
    code: 'ISO/IEC 27001:2022',
    label: 'Information Security (ISMS)',
    badge: '/logos/iso-27001.svg',
    href: '/about#certifications',
  },
  {
    code: 'ISO/IEC 20000-1:2018',
    label: 'IT Service Management (ITSM)',
    badge: '/logos/iso-20000.svg',
    href: '/about#certifications',
  },
  {
    code: 'ISO 9001:2015',
    label: 'Quality Management (QMS)',
    badge: '/logos/iso-9001.svg',
    href: '/about#certifications',
  },
] as const;

const MotionLink = motion.create(Link);

export const CertificationsStripSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Accredited ISO Certifications"
      className="relative z-20 bg-white border-b border-cygnusa-border py-12 sm:py-16"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Editorial Summary + Verify CTA */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-4"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="w-6 h-[2px] bg-cygnusa-gold rounded-full" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cygnusa-cosmic font-heading">
                Accredited Global Standards
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold font-heading text-cygnusa-void leading-snug">
              Internationally certified security, service &amp; quality governance
            </h2>

            <div className="pt-1">
              <Link
                to="/about#certifications"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-xs md:text-sm font-semibold font-sans tracking-wide whitespace-nowrap shrink-0 shadow-sm transition-all duration-200 active:scale-[0.98]"
              >
                <span>Verify Credentials</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: 3 Elevated Credential Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert, index) => (
              <MotionLink
                key={cert.code}
                to={cert.href}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : 0.08 + index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative overflow-hidden flex flex-col justify-between gap-5 rounded-2xl bg-gradient-to-br from-cygnusa-ether/70 via-white to-white border border-cygnusa-border hover:border-cygnusa-sky/60 p-6 shadow-subtle hover:shadow-xl transition-all duration-300"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-cygnusa-sky via-cygnusa-cosmic to-cygnusa-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />

                <div className="flex items-center justify-between gap-3">
                  <div className="w-14 h-14 rounded-full bg-white border border-cygnusa-border ring-4 ring-cygnusa-sky/10 flex items-center justify-center p-1.5 shadow-sm">
                    <img
                      src={cert.badge}
                      alt={`${cert.code} Certified`}
                      className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-105 select-none"
                      loading="eager"
                    />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold uppercase tracking-wider text-emerald-700 font-heading">
                    Certified
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="text-sm sm:text-base font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors">
                    {cert.code}
                  </div>
                  <div className="text-xs text-cygnusa-mist font-sans leading-relaxed">
                    {cert.label}
                  </div>
                </div>
              </MotionLink>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
