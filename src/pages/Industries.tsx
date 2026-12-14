import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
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
      <section className="bg-cygnusa-void text-white py-12 sm:py-14 md:py-20 border-b border-slate-800">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5 text-center">
              <SectionEyebrow align="center" variant="dark">
                Vertical Specialization
              </SectionEyebrow>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold font-heading text-white tracking-tight leading-[1.25]">
                Technology Tailored Across Industries
              </h1>
              <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto">
                We engineer mission-critical solutions addressing strict regulatory mandates, explosive-safety standards, and specialized operational workflows across global commercial verticals.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  withArrow
                  className="w-full sm:w-auto justify-center bg-cygnusa-gold hover:bg-amber-400 text-cygnusa-void px-7 py-3 text-sm font-bold shadow-md"
                >
                  Book a Free Consultation
                </Button>
                <Button
                  href="/case-studies"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto justify-center border-white/30 bg-transparent text-white hover:bg-white hover:text-cygnusa-void px-6 py-3 text-sm font-semibold"
                >
                  View Client Outcomes
                </Button>
              </div>
            </div>

            {/* Right: 6 Industry Executive Index */}
            <div className="lg:col-span-5 relative overflow-hidden bg-gradient-to-b from-[#0f1d3d] to-cygnusa-void border border-white/15 border-t-2 border-t-cygnusa-gold rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cygnusa-gold font-heading">
                  6 Specialized Verticals
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 bg-white/[0.06] px-2 py-0.5 rounded">
                  Index
                </span>
              </div>

              <div className="divide-y divide-white/[0.08]">
                {INDUSTRIES.map((ind, idx) => {
                  const Icon = iconMap[ind.slug] || Building;
                  const metric = ind.metrics[0];
                  return (
                    <Link
                      key={ind.id}
                      to={`/industries/${ind.slug}`}
                      className="group flex items-center justify-between gap-3 py-3 px-2.5 -mx-2.5 rounded-lg border-l-2 border-l-transparent hover:border-l-cygnusa-gold hover:bg-white/[0.05] transition-all duration-200"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="text-[11px] font-bold font-heading text-slate-500 group-hover:text-cygnusa-gold transition-colors w-5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <Icon className="w-4 h-4 text-cygnusa-sky group-hover:text-cygnusa-gold shrink-0 transition-colors" />
                        <span className="text-xs sm:text-sm font-medium text-slate-200 group-hover:text-white truncate">
                          {ind.title}
                        </span>
                      </span>

                      <span className="flex items-center gap-2 shrink-0">
                        {metric && (
                          <span className="hidden sm:inline-block text-[10px] font-semibold text-cygnusa-gold/90 bg-cygnusa-gold/10 px-2 py-0.5 rounded">
                            {metric.value}
                          </span>
                        )}
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-cygnusa-gold group-hover:translate-x-1 transition-all duration-200" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </section>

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
