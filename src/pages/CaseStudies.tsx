import React, { useState, useEffect, useMemo } from 'react';
import { useEnquiryModal } from '@/context/EnquiryModalContext';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { CASE_STUDIES, CaseStudyItem } from '@/data/caseStudies';
import { CheckCircle2, X } from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { Reveal } from '@/components/common/Reveal';
import { PageBanner } from '@/components/common/PageBanner';
import { cn } from '@/lib/utils';
import caseStudiesHeroImg from '@/assets/images/case-studies-hero.jpg';

const DEFAULT_CASE_IMAGE = caseStudiesHeroImg;

const FILTER_OPTIONS = [
  { label: 'All', value: 'all' },
  { label: 'Manufacturing', value: 'manufacturing' },
  { label: 'EV & FuelTech', value: 'ev-fueltech' },
  { label: 'Aviation', value: 'aviation' },
  { label: 'EdTech', value: 'edutech' },
  { label: 'FinTech', value: 'fintech' },
  { label: 'Government', value: 'government' },
  { label: 'Technology', value: 'technology' },
];

export const CaseStudies: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<CaseStudyItem | null>(null);
  const { openEnquiry } = useEnquiryModal();
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredStudies = useMemo(() => {
    if (activeFilter === 'all') return CASE_STUDIES;
    return CASE_STUDIES.filter((cs) => cs.industrySlug === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCase(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <SEO
        title="Case Studies & Proven Results | CYGNUSA Technologies"
        description="Explore verified enterprise deployments: APAC Dice App, GoFuel Ecosystem, HPCL SOP Management, Watertec PMS, and more."
        canonical="https://www.cygnusa.in/case-studies"
      />

      <Breadcrumbs items={[{ label: 'Case Studies' }]} />

      <PageBanner
        eyebrow="Proven Enterprise Results"
        title="Measurable Impact Across"
        highlight="Global Industries"
        description="Every engagement is governed by strict SLAs, transparent engineering KPIs, and measurable business outcomes across manufacturing, aviation, energy, EdTech, and enterprise operations."
        image={caseStudiesHeroImg}
        imageAlt="CYGNUSA Enterprise Case Studies"
        primaryCta={{ label: 'Start Your Project', href: '/contact' }}
        secondaryCta={{ label: 'Explore Services', href: '/services' }}
      />

      {/* ===================================================================== */}
      {/* 2. FILTERABLE 2-COLUMN EDITORIAL CASE STUDIES                         */}
      {/* ===================================================================== */}
      <section className="bg-gradient-to-b from-white via-cygnusa-ether/60 to-white py-14 md:py-24">
        <Container className="space-y-10">
          {/* Sticky Industry Filter Bar */}
          <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md py-4 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 border-b border-cygnusa-border/70 flex flex-wrap items-center gap-2">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setActiveFilter(opt.value)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs font-semibold font-heading transition-all cursor-pointer border',
                  activeFilter === opt.value
                    ? 'bg-cygnusa-cosmic text-white border-cygnusa-cosmic shadow-sm'
                    : 'bg-cygnusa-ether/60 text-cygnusa-void border-cygnusa-border hover:border-cygnusa-sky'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="space-y-8">
            {filteredStudies.map((cs, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <Reveal key={cs.id} delay={0.05}>
                  <article
                    id={cs.slug}
                    className={cn(
                      'group relative rounded-3xl border border-cygnusa-border/70 p-6 sm:p-10 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center',
                      isEven ? 'bg-slate-50/80' : 'bg-white shadow-subtle'
                    )}
                  >

                    <div
                      className={cn(
                        'lg:col-span-5 min-h-[220px] lg:min-h-full bg-cygnusa-void overflow-hidden',
                        isEven ? 'lg:order-1' : 'lg:order-2',
                        cs.id !== 'cs-1' &&
                          (isEven
                            ? 'lg:[clip-path:polygon(0_0,100%_0,85%_100%,0_100%)]'
                            : 'lg:[clip-path:polygon(15%_0,100%_0,100%_100%,0_100%)]')
                      )}
                    >
                      {cs.id === 'cs-1' ? (
                        <div className="relative w-full h-full min-h-[320px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span>Live across APAC</span>
                          </div>

                          {/* Back Browser Window */}
                          <div className="relative w-[86%] rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-rose-400" />
                              <span className="w-2 h-2 rounded-full bg-amber-400" />
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="ml-2 text-[9px] text-slate-400 font-mono truncate">
                                apacdice.cygnusa.in
                              </span>
                            </div>
                            <img
                              src="/images/case-studies/apac-dice-ui-1.png"
                              alt={`${cs.title} Dashboard`}
                              loading="lazy"
                              className="w-full h-[185px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Phone Left */}
                          <div className="absolute bottom-3 left-3 z-20 w-[27%] max-w-[102px] rounded-[18px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-1.5 transition-transform duration-500">
                            <img
                              src="/images/case-studies/apac-dice-ui-2.png"
                              alt={`${cs.title} Mobile 1`}
                              loading="lazy"
                              className="w-full h-[145px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Phone Right */}
                          <div className="absolute top-3 right-3 z-20 w-[27%] max-w-[102px] rounded-[18px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:translate-y-1.5 transition-transform duration-500">
                            <img
                              src="/images/case-studies/apac-dice-ui-3.png"
                              alt={`${cs.title} Mobile 2`}
                              loading="lazy"
                              className="w-full h-[145px] object-contain bg-white"
                            />
                          </div>
                        </div>
                      ) : (
                        <img
                          src={cs.imageUrl || DEFAULT_CASE_IMAGE}
                          alt={cs.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      )}
                    </div>

                    <div className={cn('lg:col-span-7 flex flex-col justify-between', isEven ? 'lg:order-2' : 'lg:order-1')}>
                      <div className="p-6 sm:p-8 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-sky font-heading">
                            {String(idx + 1).padStart(2, '0')} · {cs.domain}
                          </span>
                          <span className="px-3 py-0.5 bg-cygnusa-ether border border-cygnusa-border rounded-full text-[11px] font-semibold text-cygnusa-cosmic">
                            {cs.client}
                          </span>
                        </div>

                        <h2 className="text-xl font-bold font-heading text-cygnusa-void leading-snug">
                          {cs.title}
                        </h2>

                        <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed line-clamp-2">
                          {cs.challenge}
                        </p>

                        <ul className="space-y-1.5 pt-1">
                          {cs.impact.slice(0, 2).map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-cygnusa-void font-sans">
                              <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-green shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="px-6 sm:px-8 pb-6 pt-3 flex items-center justify-between gap-4 border-t border-cygnusa-border/60">
                        <span className="text-[11px] font-medium text-cygnusa-mist truncate">
                          {cs.servicesDelivered.slice(0, 3).join(' · ')}
                        </span>
                        <Button
                          type="button"
                          onClick={() => setSelectedCase(cs)}
                          variant="outline"
                          size="sm"
                          withArrow
                          className="shrink-0 border-cygnusa-cosmic/30 text-cygnusa-cosmic hover:bg-cygnusa-cosmic hover:text-white"
                        >
                          View Full Details
                        </Button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 3. CASE STUDY DETAIL MODAL                                            */}
      {/* ===================================================================== */}
      {selectedCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cygnusa-void/70 backdrop-blur-sm"
          onClick={() => setSelectedCase(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-cygnusa-border shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCase(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full border border-cygnusa-border flex items-center justify-center text-cygnusa-mist hover:text-cygnusa-void hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2 pr-10">
              <div className="flex flex-wrap items-center gap-2">
                <SectionEyebrow align="left">{selectedCase.domain}</SectionEyebrow>
                <span className="px-3 py-0.5 bg-cygnusa-ether border border-cygnusa-border rounded-full text-xs font-semibold text-cygnusa-cosmic">
                  Client: {selectedCase.client}
                </span>
              </div>
              <h2
                id="case-study-modal-title"
                className="text-xl sm:text-2xl font-bold font-heading text-cygnusa-void leading-[1.65]"
              >
                {selectedCase.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cygnusa-sky font-heading">
                  Business Challenge
                </h3>
                <p className="text-sm text-cygnusa-mist font-sans leading-relaxed">
                  {selectedCase.challenge}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading">
                  Engineered Solution
                </h3>
                <p className="text-sm text-cygnusa-mist font-sans leading-relaxed">
                  {selectedCase.solution}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cygnusa-green font-heading">
                Measurable Impact
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedCase.impact.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-cygnusa-void font-sans">
                    <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-cygnusa-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {selectedCase.servicesDelivered.map((srv, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-cygnusa-ether border border-cygnusa-border rounded-full text-xs font-medium text-cygnusa-void"
                  >
                    {srv}
                  </span>
                ))}
              </div>
              <Button
                onClick={() => {
                  const title = selectedCase.title;
                  setSelectedCase(null);
                  openEnquiry({
                    topic: 'Software & Product Engineering',
                    source: `Case Study: ${title}`,
                  });
                }}
                variant="primary"
                size="sm"
                withArrow
                className="bg-cygnusa-cosmic hover:bg-cygnusa-void text-white shrink-0 cursor-pointer"
              >
                Build a Similar Solution
              </Button>
            </div>
          </div>
        </div>
      )}

      <ContactCTASection />
    </>
  );
};
