import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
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
  Check,
  ArrowRight,
} from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { cn } from '@/lib/utils';
import { motion, useReducedMotion } from 'framer-motion';

export const Solutions: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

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

      {/* Sticky Solution Jump Bar */}
      <SectionSubNav
        ariaLabel="Solutions navigation"
        ctaLabel="Consult Our Architects"
        ctaHref="/contact"
        items={SOLUTIONS.map((sol) => ({ id: sol.slug, label: sol.title }))}
      />

      {/* Alternating 2-Column Zig-Zag Solution Showcases */}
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
              'py-20 sm:py-24 lg:py-28 border-b border-slate-200/80 scroll-mt-16 overflow-hidden',
              isEven ? 'bg-cygnusa-ether-slate' : 'bg-white'
            )}
          >
            <Container>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Visual Showcase Mockup (Alternates Left / Right) */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    'lg:col-span-6 flex justify-center',
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  )}
                >
                  {/* Layered Architectural Card Mockup */}
                  <div className="relative w-full max-w-[460px] py-4">
                    {/* Back Dark Photo Layer */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        'hidden sm:block absolute top-6 w-[82%] h-[84%] rounded-2xl overflow-hidden bg-cygnusa-cosmic-navy shadow-xl border border-slate-700/60',
                        isEven ? '-left-4 -rotate-3' : '-right-4 rotate-3'
                      )}
                    >
                      <img
                        src={sol.imageUrl}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover opacity-45"
                      />
                    </div>

                    {/* Front Elevated Solution Card */}
                    <div
                      className={cn(
                        'relative z-10 w-full sm:w-[88%] rounded-2xl bg-white border border-slate-200 shadow-[0_28px_60px_-15px_rgba(10,30,74,0.18)] overflow-hidden',
                        isEven ? 'ml-auto' : 'mr-auto'
                      )}
                    >
                      {/* Top Gradient Header */}
                      <div className="relative bg-gradient-to-br from-cygnusa-sky to-cygnusa-cosmic text-white px-7 pt-7 pb-8">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80 font-heading block mb-2">
                          0{idx + 1} · {sol.statHighlight.value} {sol.statHighlight.label}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold font-heading leading-snug pr-10">
                          {sol.title}
                        </h3>

                        {/* Floating Circular Icon */}
                        <div className="absolute -bottom-6 right-6 w-12 h-12 rounded-full bg-cygnusa-sky border-4 border-white text-white flex items-center justify-center shadow-lg">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>

                      {/* Friction Points List Inside Card */}
                      <div className="p-7 pt-8 space-y-4 bg-white">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-cygnusa-mist font-heading block">
                          Challenges Addressed
                        </span>
                        <ul className="space-y-3">
                          {sol.challenges.map((c, cIdx) => (
                            <li
                              key={cIdx}
                              className="flex items-start gap-3 text-xs sm:text-sm text-cygnusa-void/85 font-sans leading-relaxed"
                            >
                              <span className="w-2 h-2 rounded-full bg-cygnusa-sky mt-1.5 shrink-0" />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Content Side (Alternates Right / Left) */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    'lg:col-span-6 space-y-6',
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  )}
                >
                  <div className="space-y-3">
                    <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-cygnusa-void tracking-tight leading-[1.2]">
                      {sol.title}
                    </h2>
                    <div className="w-12 h-[3px] rounded-full bg-cygnusa-sky" aria-hidden="true" />
                  </div>

                  <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-[1.75]">
                    {sol.overview}
                  </p>

                  <div className="space-y-3 pt-1">
                    <h3 className="text-sm font-bold font-heading text-cygnusa-void">
                      Delivered Outcomes
                    </h3>
                    <ul className="space-y-2.5">
                      {sol.keyOutcomes.map((o, oIdx) => (
                        <li
                          key={oIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-cygnusa-sky shrink-0 mt-0.5" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-5">
                    <Link
                      to="/contact"
                      className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-cygnusa-sky to-cygnusa-cosmic hover:opacity-95 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-cygnusa-sky/20 transition-all duration-200"
                    >
                      <span>Discuss Your Architecture</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </Link>

                    {relatedServices.length > 0 && (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                        {relatedServices.map((srv) => (
                          <Link
                            key={srv.id}
                            to={`/services/${srv.slug}`}
                            className="font-semibold text-cygnusa-cosmic hover:text-cygnusa-sky hover:underline transition-colors"
                          >
                            {srv.title} →
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </Container>
          </section>
        );
      })}

      <ContactCTASection />
    </>
  );
};
