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
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { cn } from '@/lib/utils';

export const Solutions: React.FC = () => {
  const subNavSentinelRef = useRef<HTMLDivElement>(null);
  const navScrollRef = useRef<HTMLDivElement>(null);

  const scrollNav = (direction: 'left' | 'right') => {
    if (!navScrollRef.current) return;
    navScrollRef.current.scrollBy({
      left: direction === 'left' ? -200 : 200,
      behavior: 'smooth',
    });
  };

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
      <section className="bg-cygnusa-void text-white py-12 sm:py-16 md:py-24 border-b border-slate-800">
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

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  withArrow
<<<<<<< HEAD
                  className="w-full sm:w-auto justify-center rounded-[5px] bg-cygnusa-gold hover:bg-amber-400 text-cygnusa-void px-7 py-3 text-sm font-bold shadow-md"
=======
                  className="bg-cygnusa-gold hover:bg-amber-400 text-cygnusa-void px-7 py-3 text-sm font-bold shadow-md"
>>>>>>> 3741fbdd6784259e404c5f18153f3805a047cd48
                >
                  Discuss Your Architecture
                </Button>
                <Button
                  href="/services"
                  variant="outline"
                  size="lg"
<<<<<<< HEAD
                  className="w-full sm:w-auto justify-center rounded-[5px] border-white/30 bg-transparent text-white hover:bg-white hover:text-cygnusa-void px-6 py-3 text-sm font-semibold"
=======
                  className="border-white/30 bg-transparent text-white hover:bg-white hover:text-cygnusa-void px-6 py-3 text-sm font-semibold"
>>>>>>> 3741fbdd6784259e404c5f18153f3805a047cd48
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
<<<<<<< HEAD
                    className="group flex items-center justify-between px-3.5 py-3 rounded-xl bg-cygnusa-void/80 border border-white/10 hover:border-cygnusa-gold/50 hover:bg-white/[0.08] hover:-translate-y-0.5 hover:shadow-lg text-xs font-medium text-slate-200 hover:text-white transition-all duration-200"
=======
                    className="group flex items-center justify-between px-4 py-2.5 rounded-full bg-cygnusa-void/70 border border-white/10 hover:border-cygnusa-sky text-xs font-medium text-slate-200 hover:text-white transition-colors"
>>>>>>> 3741fbdd6784259e404c5f18153f3805a047cd48
                  >
                    <span className="truncate flex items-center gap-2">
                      <span className="text-cygnusa-gold/80 group-hover:text-cygnusa-gold font-heading font-bold">
                        0{idx + 1}.
                      </span>
                      <span className="truncate">{sol.title}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-cygnusa-sky group-hover:text-cygnusa-gold shrink-0 ml-2 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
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
          <div className="flex items-center justify-between gap-2 sm:gap-4 py-3">
            <button
              type="button"
              onClick={() => scrollNav('left')}
              aria-label="Scroll solutions left"
              className="lg:hidden inline-flex items-center justify-center w-7 h-7 rounded-full border border-cygnusa-border bg-white text-cygnusa-mist hover:text-cygnusa-cosmic hover:border-cygnusa-cosmic/40 transition-colors shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div
              ref={navScrollRef}
              className="flex-1 flex items-center gap-5 lg:gap-6 overflow-x-auto lg:overflow-visible lg:flex-wrap whitespace-nowrap lg:whitespace-normal text-xs sm:text-[13px] font-medium font-sans text-cygnusa-mist [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {SOLUTIONS.map((sol) => (
                <a
                  key={sol.id}
                  href={`#${sol.slug}`}
                  className="hover:text-cygnusa-cosmic transition-colors shrink-0"
                >
                  {sol.title}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollNav('right')}
              aria-label="Scroll solutions right"
              className="lg:hidden inline-flex items-center justify-center w-7 h-7 rounded-full border border-cygnusa-border bg-white text-cygnusa-mist hover:text-cygnusa-cosmic hover:border-cygnusa-cosmic/40 transition-colors shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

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
              {/* Centered Section Header */}
              <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 lg:mb-12">
                <SectionEyebrow align="center">
                  0{idx + 1} · Architectural Solution
                </SectionEyebrow>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-cygnusa-void tracking-tight">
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
<<<<<<< HEAD
                  <div className="relative w-full rounded-2xl overflow-hidden border border-cygnusa-border bg-cygnusa-void shadow-card group flex flex-col justify-between min-h-[300px]">
                    <img
                      src={sol.imageUrl}
                      alt={sol.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-cygnusa-void via-cygnusa-void/40 to-transparent pointer-events-none"
                    />

                    {/* Top-Left Icon Badge */}
                    <div className="relative z-10 p-5 flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-cygnusa-void/85 backdrop-blur-md border border-cygnusa-gold/50 flex items-center justify-center text-cygnusa-gold shadow-lg">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-cygnusa-void/80 backdrop-blur-md border border-white/15 text-[11px] font-bold uppercase tracking-wider text-slate-200 font-heading">
                        0{idx + 1} · Domain
                      </span>
                    </div>

                    {/* Bottom Benchmark Overlay */}
                    <div className="relative z-10 p-5 sm:p-6">
                      <div className="rounded-xl bg-cygnusa-void/85 backdrop-blur-md border border-white/15 p-4 flex items-center justify-between gap-4">
=======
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
>>>>>>> 3741fbdd6784259e404c5f18153f3805a047cd48
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-heading block">
                            Verified Benchmark
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-white font-sans">
                            {sol.statHighlight.label}
                          </span>
                        </div>
                        <span className="text-2xl sm:text-3xl font-bold font-heading text-cygnusa-gold tracking-tight shrink-0">
                          {sol.statHighlight.value}
                        </span>
                      </div>
                    </div>
                  </Reveal>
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
                    <div className="group/card bg-white p-5 rounded-xl border border-cygnusa-border shadow-subtle hover:shadow-card hover:-translate-y-1 hover:border-cygnusa-gold/50 transition-all duration-300 space-y-2.5">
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
                    </div>

                    <div className="group/card bg-white p-5 rounded-xl border border-cygnusa-border shadow-subtle hover:shadow-card hover:-translate-y-1 hover:border-cygnusa-green/50 transition-all duration-300 space-y-2.5">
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
                    </div>
                  </div>

                  {/* Action & Related Services Bar */}
                  <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-4 border-t border-cygnusa-border/70">
                    <Button
                      href="/contact"
                      variant="primary"
                      size="md"
                      withArrow
<<<<<<< HEAD
                      className="w-full sm:w-auto justify-center rounded-[5px] bg-cygnusa-cosmic hover:bg-cygnusa-void text-white"
=======
                      className="bg-cygnusa-cosmic hover:bg-cygnusa-void text-white"
>>>>>>> 3741fbdd6784259e404c5f18153f3805a047cd48
                    >
                      Discuss Your Architecture
                    </Button>

                    {relatedServices.length > 0 && (
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1.5 text-xs">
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
