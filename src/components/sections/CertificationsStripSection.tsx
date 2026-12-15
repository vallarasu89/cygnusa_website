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
      className="relative z-20 bg-gradient-to-r from-cygnusa-ether via-sky-50/80 to-cygnusa-ether border-b border-cygnusa-sky/20 py-14 sm:py-16"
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
              <span className="w-6 h-[2px] bg-cygnusa-sky rounded-full" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cygnusa-cosmic font-heading">
                Accredited Global Standards
              </span>
            </div>

            <p className="text-base sm:text-lg font-semibold font-heading text-cygnusa-void leading-snug">
              Internationally certified security, service &amp; quality governance
            </p>

            <div>
              <Link
                to="/about#certifications"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-300 hover:border-cygnusa-sky text-xs font-semibold text-cygnusa-void hover:text-cygnusa-cosmic shadow-subtle transition-all duration-200"
              >
                <span>Verify Credentials</span>
                <ArrowRight className="w-3.5 h-3.5 text-cygnusa-sky transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: 3 Elevated Credential Tiles */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CERTIFICATIONS.map((cert, index) => (
              <MotionLink
                key={cert.code}
                to={cert.href}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : 0.08 + index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col justify-between gap-4 rounded-xl bg-white border border-slate-200 hover:border-cygnusa-sky/50 p-5 shadow-subtle hover:shadow-card-hover transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-3">
                  <img
                    src={cert.badge}
                    alt={`${cert.code} Certified`}
                    className="w-12 h-12 object-contain transition-transform duration-200 group-hover:scale-105 select-none"
                    loading="eager"
                  />
                  <span className="text-[11px] font-medium font-sans text-cygnusa-mist-light group-hover:text-cygnusa-sky transition-colors">
                    0{index + 1}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-sm font-semibold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors">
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
