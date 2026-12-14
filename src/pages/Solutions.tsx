import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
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
} from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { cn } from '@/lib/utils';

export const Solutions: React.FC = () => {
  const subNavSentinelRef = useRef<HTMLDivElement>(null);

  // Hand off top bar to sticky sub-nav when scrolled past the hero
  useEffect(() => {
    const handleScroll = () => {
      if (!subNavSentinelRef.current) return;
      const rect = subNavSentinelRef.current.getBoundingClientRect();
      window.dispatchEvent(
        new CustomEvent('cygnusa:subnav-sticky', { detail: rect.top <= 0 })
      );
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.dispatchEvent(
        new CustomEvent('cygnusa:subnav-sticky', { detail: false })
      );
    };
  }, []);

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

      {/* ===================================================================== */}
      {/* 1. ENTERPRISE HERO (Void Black + Cosmic Deep + Solar Gold)            */}
      {/* ===================================================================== */}
      <section className="bg-cygnusa-void text-white py-16 md:py-24 border-b border-slate-800">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <SectionEyebrow align="left" variant="dark">
                Architectural Solutions
              </SectionEyebrow>
              <h1 className="text-3xl sm:text-5xl lg:text-[46px] font-bold font-heading text-white tracking-tight leading-[1.12]">
                Unified Technology for Business Growth
              </h1>
              <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl">
                We design and implement resilient digital architectures that break down operational data silos, optimize infrastructure costs, and prepare enterprises for AI and multi-cloud scale.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  withArrow
                  className="bg-cygnusa-gold hover:bg-amber-400 text-cygnusa-void px-7 py-3 text-sm font-bold shadow-md"
                >
                  Discuss Your Architecture
                </Button>
                <Button
                  href="/services"
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-transparent text-white hover:bg-white hover:text-cygnusa-void px-6 py-3 text-sm font-semibold"
                >
                  Explore Underlying Services
                </Button>
              </div>
            </Reveal>

            {/* Right Quick-Select Matrix */}
            <Reveal delay={0.12} className="lg:col-span-5 bg-cygnusa-cosmic/30 border border-white/15 rounded-2xl p-6 space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cygnusa-gold font-heading block">
                6 Core Solution Domains
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SOLUTIONS.map((sol, idx) => (
                  <a
                    key={sol.id}
                    href={`#${sol.slug}`}
                    className="group flex items-center justify-between px-4 py-2.5 rounded-full bg-cygnusa-void/70 border border-white/10 hover:border-cygnusa-sky text-xs font-medium text-slate-200 hover:text-white transition-colors"
                  >
                    <span className="truncate">
                      0{idx + 1}. {sol.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-cygnusa-sky shrink-0 ml-2 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 2. STICKY SOLUTION JUMP BAR (Takes over top-0 on scroll)              */}
      {/* ===================================================================== */}
      <div ref={subNavSentinelRef} className="h-0" aria-hidden="true" />
      <nav
        aria-label="Solutions navigation"
        className="sticky top-0 z-50 bg-white border-b border-cygnusa-border shadow-subtle"
      >
        <Container>
          <div className="flex items-center justify-between gap-4 py-3 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-5 sm:gap-7 text-xs sm:text-sm font-medium font-sans text-cygnusa-mist whitespace-nowrap">
              {SOLUTIONS.map((sol) => (
                <a
                  key={sol.id}
                  href={`#${sol.slug}`}
                  className="hover:text-cygnusa-cosmic transition-colors"
                >
                  {sol.title}
                </a>
              ))}
            </div>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-cygnusa-cosmic hover:bg-cygnusa-void text-white text-xs font-semibold transition-colors shrink-0"
            >
              <span>Consult Our Architects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Container>
      </nav>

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
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Visual Photography + Stat Strip (5 cols) */}
                <div
                  className={cn(
                    'lg:col-span-5',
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
                        <div className="w-10 h-10 rounded-xl bg-cygnusa-cosmic flex items-center justify-center text-white shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-wider text-slate-400 font-heading block">
                            Verified Benchmark
                          </span>
                          <span className="text-xs font-semibold text-white font-sans">
                            {sol.statHighlight.label}
                          </span>
                        </div>
                      </div>
                      <span className="text-2xl sm:text-3xl font-bold font-heading text-cygnusa-gold tracking-tight">
                        {sol.statHighlight.value}
                      </span>
                    </div>
                  </Reveal>
                </div>

                {/* Narrative & Friction vs Outcomes (7 cols) */}
                <div
                  className={cn(
                    'lg:col-span-7 space-y-6',
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  )}
                >
                  <div className="space-y-3">
                    <SectionEyebrow align="left">
                      0{idx + 1} · Architectural Solution
                    </SectionEyebrow>
                    <h2 className="text-2xl sm:text-3xl font-bold font-heading text-cygnusa-void tracking-tight">
                      {sol.title}
                    </h2>
                    <p className="text-sm sm:text-base text-cygnusa-mist leading-relaxed font-sans">
                      {sol.overview}
                    </p>
                  </div>

                  {/* 2-Column Friction Points vs Business Outcomes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-xl border border-cygnusa-border shadow-subtle space-y-2.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-cygnusa-void flex items-center gap-1.5 font-heading">
                        <AlertCircle className="w-4 h-4 text-cygnusa-gold shrink-0" />
                        Common Friction Points
                      </span>
                      <ul className="space-y-2 text-xs text-cygnusa-mist font-sans leading-relaxed">
                        {sol.challenges.map((c, cIdx) => (
                          <li key={cIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-cygnusa-gold mt-1.5 shrink-0" />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white p-5 rounded-xl border border-cygnusa-border shadow-subtle space-y-2.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-cygnusa-cosmic flex items-center gap-1.5 font-heading">
                        <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0" />
                        Delivered Outcomes
                      </span>
                      <ul className="space-y-2 text-xs text-cygnusa-void font-sans leading-relaxed">
                        {sol.keyOutcomes.map((o, oIdx) => (
                          <li key={oIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-green mt-0.5 shrink-0" />
                            <span>{o}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Action & Related Services Bar */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-cygnusa-border/70">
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
                      <div className="flex flex-wrap items-center gap-3 text-xs">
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
