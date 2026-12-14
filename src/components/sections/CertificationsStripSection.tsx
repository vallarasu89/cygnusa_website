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
      className="bg-cygnusa-ether-slate py-7 sm:py-9 border-b border-cygnusa-border"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10">
            {/* Left Label */}
            <div className="text-center lg:text-left space-y-1 shrink-0">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-cygnusa-cosmic font-heading">
                <span className="w-5 h-[2px] bg-cygnusa-gold rounded-full hidden sm:inline-block" aria-hidden="true" />
                <span>Accredited Global Standards</span>
              </span>
              <p className="text-xs sm:text-sm text-cygnusa-mist font-sans">
                Internationally certified security, service &amp; quality governance
              </p>
            </div>

            {/* 3 Circular ISO Seal Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 w-full lg:w-auto">
              {CERTIFICATIONS.map((cert) => (
                <Link
                  key={cert.code}
                  to={cert.href}
                  className="group flex items-center gap-3.5 rounded-2xl bg-white border border-cygnusa-border px-4 py-3 shadow-subtle hover:shadow-card hover:-translate-y-0.5 hover:border-cygnusa-sky/50 transition-all duration-200"
                >
                  <img
                    src={cert.badge}
                    alt={`${cert.code} Certified`}
                    className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 select-none"
                    loading="eager"
                  />
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors truncate">
                      {cert.code}
                    </div>
                    <div className="text-[11px] text-cygnusa-mist font-sans truncate">
                      {cert.label}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Right Quick Link */}
            <Link
              to="/about#certifications"
              className="hidden xl:inline-flex items-center gap-1.5 text-xs font-bold text-cygnusa-cosmic hover:text-cygnusa-sky transition-colors shrink-0 group"
            >
              <span>Verify Credentials</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
