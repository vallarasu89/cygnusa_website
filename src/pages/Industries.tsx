import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { PageBanner } from '@/components/common/PageBanner';
import { Button } from '@/components/common/Button';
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
        image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
        imageAlt="CYGNUSA Global Industries"
        primaryCta={{ label: 'Book a Free Consultation', href: '/contact' }}
        secondaryCta={{ label: 'View Client Outcomes', href: '/case-studies' }}
      />

      {/* ===================================================================== */}
      {/* 2. INDUSTRIES 3-COLUMN EDITORIAL GRID (Ether White)                   */}
      {/* ===================================================================== */}
      <section className="bg-cygnusa-ether/60 py-16 md:py-24 border-b border-cygnusa-border">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {INDUSTRIES.map((ind, idx) => {
              const Icon = iconMap[ind.slug] || Building;
              const imgUrl =
                INDUSTRY_IMAGES[ind.slug] || INDUSTRY_IMAGES.manufacturing;
              const highlight = ind.metrics[0];

              return (
                <motion.article
                  key={ind.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.62,
                    delay: prefersReducedMotion ? 0 : 0.07 * (idx + 1),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                  className="group relative overflow-hidden bg-white rounded-2xl border border-cygnusa-border shadow-subtle hover:shadow-card hover:border-cygnusa-sky/45 transition-[box-shadow,border-color] duration-300 flex flex-col justify-between"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-[-60%] z-10 w-2/5 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
                  />
                  <div>
                    {/* Top Photography Banner */}
                    <div className="aspect-[16/10] bg-cygnusa-void relative overflow-hidden">
                      <img
                        src={imgUrl}
                        alt={ind.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-void/80 via-transparent to-transparent pointer-events-none" />

                      {/* Icon Badge */}
                      <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-cygnusa-void/90 backdrop-blur-sm border border-cygnusa-gold/50 text-cygnusa-gold group-hover:bg-cygnusa-gold group-hover:text-cygnusa-void flex items-center justify-center shadow-md transition-colors duration-300">
                        <Icon className="w-4 h-4" />
                      </div>

                      {/* Highlight Metric */}
                      {highlight && (
                        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-[5px] bg-cygnusa-void/90 border border-white/15 text-xs font-heading">
                          <span className="font-bold text-cygnusa-gold">
                            {highlight.value}
                          </span>{' '}
                          <span className="text-slate-200 text-[11px]">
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
