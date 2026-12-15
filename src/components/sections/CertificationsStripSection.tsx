import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/common/Reveal';
import { ArrowRight } from 'lucide-react';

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

export const CertificationsStripSection: React.FC = () => {
  return (
    <section
      aria-label="Accredited ISO Certifications"
      className="relative z-20 -mt-8 pb-8 sm:pb-12"
    >
      <Container>
        <Reveal>
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xl p-6 sm:p-8 space-y-6">
            {/* Top Header Row */}
            <div className="flex flex-col items-center text-center gap-3">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-cygnusa-cosmic font-heading">
                  <span className="w-5 h-[2px] bg-cygnusa-gold rounded-full" aria-hidden="true" />
                  <span>Accredited Global Standards</span>
                  <span className="w-5 h-[2px] bg-cygnusa-gold rounded-full" aria-hidden="true" />
                </span>
                <p className="text-xs sm:text-sm text-cygnusa-mist font-sans">
                  Internationally certified security, service &amp; quality governance
                </p>
              </div>

              <Link
                to="/about#certifications"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-cygnusa-border bg-white text-xs font-bold text-cygnusa-cosmic hover:border-cygnusa-sky/50 hover:text-cygnusa-sky shadow-subtle transition-all shrink-0 group"
              >
                <span>Verify Credentials</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* 3 ISO Certification Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {CERTIFICATIONS.map((cert) => (
                <Link
                  key={cert.code}
                  to={cert.href}
                  className="group relative overflow-hidden flex items-center gap-4 rounded-2xl bg-white border border-cygnusa-border p-4 sm:p-5 shadow-subtle hover:shadow-card hover:-translate-y-0.5 hover:border-cygnusa-sky/50 transition-all duration-200"
                >
                  <img
                    src={cert.badge}
                    alt={`${cert.code} Certified`}
                    className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 select-none"
                    loading="eager"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-sm font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors">
                      {cert.code}
                    </div>
                    <div className="text-xs text-cygnusa-mist font-sans leading-[1.65]">
                      {cert.label}
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold transition-all duration-300 group-hover:w-full"
                  />
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
