import React from 'react';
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
    'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=900&q=80',
  'professional-services':
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  'smb-enterprises':
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
};

export const Industries: React.FC = () => {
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
      <section className="bg-cygnusa-void text-white py-14 md:py-20 border-b border-slate-800">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionEyebrow align="left" variant="dark">
                Vertical Specialization
              </SectionEyebrow>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold font-heading text-white tracking-tight leading-[1.12]">
                Technology Tailored Across Industries
              </h1>
              <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl">
                We engineer mission-critical solutions addressing strict regulatory mandates, explosive-safety standards, and specialized operational workflows across global commercial verticals.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  withArrow
                  className="bg-cygnusa-gold hover:bg-amber-400 text-cygnusa-void px-7 py-3 text-sm font-bold shadow-md"
                >
                  Book a Free Consultation
                </Button>
                <Button
                  href="/case-studies"
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-transparent text-white hover:bg-white hover:text-cygnusa-void px-6 py-3 text-sm font-semibold"
                >
                  View Client Outcomes
                </Button>
              </div>
            </div>

            {/* Right: 6 Industry Quick-Jump Grid */}
            <div className="lg:col-span-5 bg-cygnusa-cosmic/30 border border-white/15 rounded-xl p-6 space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cygnusa-gold font-heading block">
                6 Specialized Verticals
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {INDUSTRIES.map((ind) => {
                  const Icon = iconMap[ind.slug] || Building;
                  return (
                    <Link
                      key={ind.id}
                      to={`/industries/${ind.slug}`}
                      className="group flex items-center gap-2.5 px-3.5 py-2.5 rounded-[5px] bg-cygnusa-void/70 border border-white/10 hover:border-cygnusa-sky text-xs font-medium text-slate-200 hover:text-white transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5 text-cygnusa-sky shrink-0" />
                      <span className="truncate">{ind.title}</span>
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
            {INDUSTRIES.map((ind) => {
              const Icon = iconMap[ind.slug] || Building;
              const imgUrl =
                INDUSTRY_IMAGES[ind.slug] || INDUSTRY_IMAGES.manufacturing;
              const highlight = ind.metrics[0];

              return (
                <article
                  key={ind.id}
                  className="bg-white border border-cygnusa-border rounded-xl overflow-hidden shadow-subtle hover:shadow-card hover:-translate-y-1 hover:border-cygnusa-sky/50 transition-all duration-200 flex flex-col justify-between group"
                >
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
                      <div className="absolute top-3 left-3 w-9 h-9 rounded-[5px] bg-cygnusa-cosmic text-white flex items-center justify-center shadow-sm">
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
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <ContactCTASection />
    </>
  );
};
