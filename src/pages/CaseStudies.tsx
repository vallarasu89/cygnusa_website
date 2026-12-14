import React from 'react';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { CASE_STUDIES } from '@/data/caseStudies';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';

const CASE_IMAGES: Record<string, string> = {
  'apac-dice-app':
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
  'gofuel-ecosystem':
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  'sop-management-system':
    'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=80',
  'performance-management-system':
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
};

export const CaseStudies: React.FC = () => {
  return (
    <>
      <SEO
        title="Customer Success Stories & Case Studies | CYGNUSA Technologies"
        description="Read verified case studies from CYGNUSA Technologies across automotive after-sales, licensed fuel-tech distribution, aviation ground handling, and enterprise logistics."
        canonical="https://www.cygnusa.in/case-studies"
      />

      <Breadcrumbs items={[{ label: 'Case Studies' }]} />

      {/* ===================================================================== */}
      {/* 1. ENTERPRISE HERO (Void Black + Cosmic Deep + Solar Gold)            */}
      {/* ===================================================================== */}
      <section className="bg-cygnusa-void text-white py-14 md:py-20 border-b border-slate-800">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionEyebrow align="left" variant="dark">
                Proven Track Record
              </SectionEyebrow>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold font-heading text-white tracking-tight leading-[1.12]">
                Customer Success Stories &amp; Case Studies
              </h1>
              <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl">
                Real-world engineering challenges solved through strategic advisory, custom software engineering, and mission-critical cloud operations.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  withArrow
                  className="bg-cygnusa-gold hover:bg-amber-400 text-cygnusa-void font-bold shadow-md"
                >
                  Discuss Your Project
                </Button>
              </div>
            </div>

            {/* Right Quick-Jump Case List */}
            <div className="lg:col-span-5 bg-cygnusa-cosmic/30 border border-white/15 rounded-xl p-6 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cygnusa-gold font-heading block">
                Featured Deployments
              </span>
              <div className="space-y-2">
                {CASE_STUDIES.map((cs, idx) => (
                  <a
                    key={cs.id}
                    href={`#${cs.slug}`}
                    className="group flex items-center justify-between px-3.5 py-2.5 rounded-[5px] bg-cygnusa-void/70 border border-white/10 hover:border-cygnusa-sky text-xs font-medium text-slate-200 hover:text-white transition-colors"
                  >
                    <span className="truncate">
                      0{idx + 1}. {cs.client} — {cs.domain}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-cygnusa-sky shrink-0 ml-2 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 2. CASE STUDIES DETAIL FEED (Ether White)                             */}
      {/* ===================================================================== */}
      <section className="bg-cygnusa-ether/60 py-14 md:py-24 border-b border-cygnusa-border">
        <Container>
          <div className="space-y-12 md:space-y-16">
            {CASE_STUDIES.map((cs) => {
              const cardImg =
                CASE_IMAGES[cs.slug] || cs.imageUrl || CASE_IMAGES['apac-dice-app'];

              return (
                <article
                  key={cs.id}
                  id={cs.slug}
                  className="bg-white border border-cygnusa-border rounded-xl overflow-hidden shadow-card scroll-mt-24"
                >
                  {/* Top Header + Image Split */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-cygnusa-border/70">
                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <SectionEyebrow align="left">{cs.domain}</SectionEyebrow>
                        <span className="px-3 py-1 bg-cygnusa-ether border border-cygnusa-border rounded-[5px] text-xs font-semibold text-cygnusa-cosmic">
                          Client: {cs.client}
                        </span>
                      </div>

                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-heading text-cygnusa-void leading-tight">
                        {cs.title}
                      </h2>
                    </div>

                    <div className="lg:col-span-5 bg-cygnusa-void aspect-[16/9] lg:aspect-auto lg:min-h-[220px] overflow-hidden">
                      <img
                        src={cardImg}
                        alt={cs.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 sm:p-8 lg:p-10 space-y-8">
                    {/* Challenge & Solution Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="bg-slate-50 p-5 sm:p-6 rounded-xl border border-cygnusa-border space-y-2">
                        <h3 className="text-xs font-bold font-heading uppercase tracking-wider text-cygnusa-void">
                          The Enterprise Challenge
                        </h3>
                        <p className="text-xs sm:text-sm text-cygnusa-mist leading-relaxed font-sans">
                          {cs.challenge}
                        </p>
                      </div>

                      <div className="bg-cygnusa-ether/70 p-5 sm:p-6 rounded-xl border border-cygnusa-border space-y-2">
                        <h3 className="text-xs font-bold font-heading uppercase tracking-wider text-cygnusa-cosmic">
                          CYGNUSA&apos;s Solution
                        </h3>
                        <p className="text-xs sm:text-sm text-cygnusa-void leading-relaxed font-sans">
                          {cs.solution}
                        </p>
                      </div>
                    </div>

                    {/* Impact & Verified Metrics */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-7 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading">
                          Delivered Impact &amp; Operational Outcomes
                        </h4>
                        <ul className="space-y-2.5 text-xs sm:text-sm text-cygnusa-mist font-sans">
                          {cs.impact.map((imp, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-0.5" />
                              <span>{imp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {cs.metrics.map((m, idx) => (
                          <div
                            key={idx}
                            className="p-4 bg-cygnusa-void text-white rounded-xl border border-slate-800 flex flex-col justify-center"
                          >
                            <span className="text-xl sm:text-2xl font-bold font-heading text-cygnusa-gold">
                              {m.value}
                            </span>
                            <span className="text-[11px] text-slate-300 leading-tight mt-1 font-sans">
                              {m.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies Footer */}
                    <div className="pt-5 border-t border-cygnusa-border/70 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-cygnusa-mist mr-1">
                          Stack:
                        </span>
                        {cs.technologiesUsed.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 bg-cygnusa-ether border border-cygnusa-border text-xs rounded-[5px] text-cygnusa-cosmic font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <Button
                        href="/contact"
                        variant="primary"
                        size="sm"
                        withArrow
                        className="bg-cygnusa-cosmic hover:bg-cygnusa-void text-white"
                      >
                        Build a Similar Solution
                      </Button>
                    </div>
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
