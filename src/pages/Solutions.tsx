import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { PageBanner } from '@/components/common/PageBanner';
import { SectionSubNav } from '@/components/common/SectionSubNav';
import { SOLUTIONS } from '@/data/solutions';
import { SERVICES } from '@/data/services';
import {
  CloudCog,
  RefreshCw,
  Layers,
  Briefcase,
  Server,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { cn } from '@/lib/utils';

export const Solutions: React.FC = () => {

  const iconMap: Record<string, React.ElementType> = {
    CloudCog,
    RefreshCw,
    Layers,
    Briefcase,
    Server,
    Sparkles,
  };

  return (
    <>
      <SEO
        title="Enterprise Technology Solutions | CYGNUSA Technologies"
        description="Explore CYGNUSA's enterprise solutions: Cloud & Infrastructure, Digital Transformation, Application Modernisation, Enterprise Apps, ITaaS, and AI & Automation."
        canonical="https://www.cygnusa.in/solutions"
      />

      <Breadcrumbs items={[{ label: 'Solutions' }]} />

      <PageBanner
        eyebrow="Architectural Solutions"
        title="Unified Technology for"
        highlight="Business Growth."
        description="We design and implement resilient digital architectures that break down operational data silos, optimize infrastructure costs, and prepare enterprises for AI and multi-cloud scale."
        image="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
        imageAlt="CYGNUSA Architectural Solutions"
        primaryCta={{ label: 'Discuss Your Architecture', href: '/contact' }}
        secondaryCta={{ label: 'Explore Underlying Services', href: '/services' }}
      />

      {/* ===================================================================== */}
      {/* 2. STICKY SOLUTION JUMP BAR (Takes over top-0 on scroll)              */}
      {/* ===================================================================== */}
      <SectionSubNav
        ariaLabel="Solutions navigation"
        ctaLabel="Consult Our Architects"
        ctaHref="/contact"
        items={SOLUTIONS.map((sol) => ({ id: sol.slug, label: sol.title }))}
      />

      {/* ===================================================================== */}
      {/* 3. ALTERNATING EDITORIAL SOLUTION SHOWCASES                           */}
      {/* ===================================================================== */}
      {SOLUTIONS.map((sol, idx) => {
        const Icon = iconMap[sol.iconName] || Layers;
        const isEven = idx % 2 === 0;
        const relatedServices = SERVICES.filter((s) =>
          sol.relatedServicesSlugs.includes(s.slug)
        );

        return (
          <section
            key={sol.id}
            id={sol.slug}
            className={cn(
              'py-16 md:py-24 border-b border-cygnusa-border scroll-mt-16',
              isEven ? 'bg-white' : 'bg-cygnusa-ether/60'
            )}
          >
            <Container>
              {/* Centered Section Header */}
              <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 lg:mb-12">
                <SectionEyebrow align="center">
                  0{idx + 1} · Architectural Solution
                </SectionEyebrow>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-cygnusa-void tracking-normal">
                  {sol.title}
                </h2>
                <p className="text-sm sm:text-base text-cygnusa-mist leading-relaxed font-sans">
                  {sol.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                {/* Visual Photography + Floating Benchmark Card (5 cols) */}
                <div
                  className={cn(
                    'lg:col-span-5 flex',
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  )}
                >
                  <Reveal className="relative rounded-2xl overflow-hidden border border-cygnusa-border bg-cygnusa-void shadow-card hover:shadow-xl transition-all duration-300 group">
                    <div className="absolute top-0 inset-x-0 z-10 h-1 bg-gradient-to-r from-cygnusa-sky/80 via-cygnusa-cosmic/80 to-cygnusa-gold/80 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={sol.imageUrl}
                        alt={sol.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 bg-cygnusa-void text-white flex items-center justify-between gap-4 border-t border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-cygnusa-cosmic flex items-center justify-center text-white shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-heading block">
                            Verified Benchmark
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-white font-sans">
                            {sol.statHighlight.label}
                          </span>
                        </div>
                        <span className="text-2xl sm:text-3xl font-bold font-heading text-cygnusa-gold tracking-normal shrink-0">
                          {sol.statHighlight.value}
                        </span>
                      </div>
                    </div>
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-0 z-20 h-[3px] w-0 bg-gradient-to-r from-cygnusa-gold via-cygnusa-sky to-cygnusa-cosmic transition-all duration-500 group-hover:w-full"
                    />
                  </div>
                </div>

                {/* Friction vs Outcomes + Action Bar (7 cols) */}
                <div
                  className={cn(
                    'lg:col-span-7 flex flex-col justify-between space-y-6',
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  )}
                >

                  {/* 2-Column Friction Points vs Business Outcomes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="group/card bg-white p-5 rounded-2xl border border-cygnusa-border shadow-subtle hover:shadow-card hover:-translate-y-1 hover:border-cygnusa-gold/50 transition-all duration-300 space-y-2.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-cygnusa-void flex items-center gap-1.5 font-heading">
                        <AlertCircle className="w-4 h-4 text-cygnusa-gold shrink-0 transition-transform duration-300 group-hover/card:scale-110" />
                        Common Friction Points
                      </span>
                      <ul className="space-y-2 text-xs text-cygnusa-mist font-sans leading-relaxed">
                        {sol.challenges.map((c, cIdx) => (
                          <li key={cIdx} className="flex items-start gap-2 transition-transform duration-200 hover:translate-x-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-cygnusa-gold mt-1.5 shrink-0" />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                      <span
                        aria-hidden
                        className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-gold via-amber-400 to-cygnusa-sky transition-all duration-500 group-hover/card:w-full"
                      />
                    </div>

                    <div className="group/card bg-white p-5 rounded-2xl border border-cygnusa-border shadow-subtle hover:shadow-card hover:-translate-y-1 hover:border-cygnusa-green/50 transition-all duration-300 space-y-2.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-cygnusa-cosmic flex items-center gap-1.5 font-heading">
                        <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 transition-transform duration-300 group-hover/card:scale-110" />
                        Delivered Outcomes
                      </span>
                      <ul className="space-y-2 text-xs text-cygnusa-void font-sans leading-relaxed">
                        {sol.keyOutcomes.map((o, oIdx) => (
                          <li key={oIdx} className="flex items-start gap-2 transition-transform duration-200 hover:translate-x-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-green mt-0.5 shrink-0" />
                            <span>{o}</span>
                          </li>
                        ))}
                      </ul>
                      <span
                        aria-hidden
                        className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-green via-cygnusa-sky to-cygnusa-cosmic transition-all duration-500 group-hover/card:w-full"
                      />
                    </div>
                  </div>

                  {/* Action & Related Services Bar */}
                  <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-4 border-t border-cygnusa-border/70">
                    <Button
                      href="/contact"
                      variant="primary"
                      size="md"
                      withArrow
                      className="bg-cygnusa-cosmic hover:bg-cygnusa-void text-white"
                    >
                      Discuss Your Architecture
                    </Button>

                    {relatedServices.length > 0 && (
                      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs">
                        <span className="text-cygnusa-mist font-medium">
                          Related Services:
                        </span>
                        {relatedServices.map((srv) => (
                          <Link
                            key={srv.id}
                            to={`/services/${srv.slug}`}
                            className="font-semibold text-cygnusa-sky hover:text-cygnusa-cosmic hover:underline transition-colors"
                          >
                            {srv.title} →
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      <ContactCTASection />
    </>
  );
};
