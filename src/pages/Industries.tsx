import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageBanner } from '@/components/common/PageBanner';
import { INDUSTRIES } from '@/data/industries';
import {
  Factory,
  Fuel,
  Plane,
  ShoppingCart,
  Landmark,
  Building,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import industriesHeroImg from '@/assets/images/industries-hero.jpg';

const INDUSTRY_IMAGES: Record<string, string> = {
  manufacturing:
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80',
  'energy-utilities':
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
  aviation:
    'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80',
  'retail-distribution':
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80',
  'professional-services':
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  'smb-enterprises':
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
};

export const Industries: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const iconMap: Record<string, React.ElementType> = {
    manufacturing: Factory,
    'energy-utilities': Fuel,
    aviation: Plane,
    'retail-distribution': ShoppingCart,
    'professional-services': Landmark,
    'smb-enterprises': Building,
  };

  return (
    <>
      <SEO
        title="Industry Solutions | CYGNUSA Technologies"
        description="Explore CYGNUSA's enterprise technology solutions across Manufacturing, Energy & Utilities, Aviation, Retail, Professional Services, and SMBs."
        canonical="https://www.cygnusa.in/industries"
      />

      <Breadcrumbs items={[{ label: 'Industries' }]} />

      {/* ===================================================================== */}
      {/* 1. ENTERPRISE HERO (Void Black + Cosmic Deep + Solar Gold)            */}
      {/* ===================================================================== */}
      <PageBanner
        eyebrow="Vertical Specialization"
        title="Technology Tailored"
        highlight="Across Industries."
        description="We engineer mission-critical solutions addressing strict regulatory mandates, explosive-safety standards, and specialized operational workflows across global commercial verticals."
        image={industriesHeroImg}
        imageAlt="CYGNUSA Global Industries"
        primaryCta={{ label: 'Book a Free Consultation', href: '/contact' }}
        secondaryCta={{ label: 'View Client Outcomes', href: '/case-studies' }}
      />

      {/* ===================================================================== */}
      {/* 2. INDUSTRIES 3-COLUMN EDITORIAL GRID (Ether White)                   */}
      {/* ===================================================================== */}
      <section className="bg-gradient-to-br from-cygnusa-ether via-sky-50/75 to-cygnusa-ether-slate py-20 sm:py-24 lg:py-28 border-b border-cygnusa-sky/15">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {INDUSTRIES.map((ind, idx) => {
              const Icon = iconMap[ind.slug] || Building;
              const imgUrl =
                ind.imageUrl || INDUSTRY_IMAGES[ind.slug] || INDUSTRY_IMAGES.manufacturing;
              const highlight = ind.metrics[0];

              return (
                <motion.article
                  key={ind.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : Math.min(idx * 0.05, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  className="group relative overflow-hidden bg-white rounded-2xl border border-slate-200 shadow-subtle hover:shadow-[0_20px_45px_-15px_rgba(14,165,233,0.18)] hover:border-cygnusa-sky/50 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Clean Photography Banner */}
                    <div className="aspect-[16/10] bg-cygnusa-cosmic-navy relative overflow-hidden">
                      <img
                        src={imgUrl}
                        alt={ind.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Overlapping Gradient Icon + Highlight Pill */}
                    <div className="relative z-10 px-6 -mt-6 flex items-center justify-between gap-2">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cygnusa-sky to-cygnusa-cosmic text-white flex items-center justify-center shadow-lg ring-4 ring-white">
                        <Icon className="w-5 h-5" />
                      </div>
                      {highlight && (
                        <div className="px-3 py-1 rounded-full bg-cygnusa-ether border border-cygnusa-sky/25 text-[11px] font-heading">
                          <span className="font-bold text-cygnusa-cosmic">
                            {highlight.value}
                          </span>{' '}
                          <span className="text-cygnusa-mist">
                            {highlight.label}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h2 className="text-lg font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors">
                          <Link to={`/industries/${ind.slug}`}>{ind.title}</Link>
                        </h2>
                        <p className="text-xs text-cygnusa-mist leading-relaxed font-sans mt-2">
                          {ind.heroSummary}
                        </p>
                      </div>

                      <div className="space-y-2 pt-3 border-t border-cygnusa-border/60">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic block font-heading">
                          Domain Solutions
                        </span>
                        {ind.keySolutions.slice(0, 3).map((sol, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 text-xs text-cygnusa-void/85 font-sans"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-green mt-0.5 shrink-0" />
                            <span>{sol}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-cygnusa-border/60 bg-slate-50/50">
                    <Link
                      to={`/industries/${ind.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cygnusa-sky hover:text-cygnusa-cosmic hover:underline"
                    >
                      <span>Explore Industry Architecture</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold transition-all duration-500 group-hover:w-full"
                  />
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      <ContactCTASection />
    </>
  );
};
