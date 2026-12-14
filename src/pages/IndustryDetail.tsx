import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { INDUSTRIES } from '@/data/industries';
import { CASE_STUDIES } from '@/data/caseStudies';
import {
  Factory,
  Fuel,
  Plane,
  ShoppingCart,
  Landmark,
  Building,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';

const INDUSTRY_IMAGES: Record<string, string> = {
  manufacturing:
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
  'energy-utilities':
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  aviation:
    'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=80',
  'retail-distribution':
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
  'professional-services':
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
  'smb-enterprises':
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
};

export const IndustryDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const industry = INDUSTRIES.find((i) => i.slug === slug);

  if (!industry) {
    return <Navigate to="/industries" replace />;
  }

  const iconMap: Record<string, React.ElementType> = {
    manufacturing: Factory,
    'energy-utilities': Fuel,
    aviation: Plane,
    'retail-distribution': ShoppingCart,
    'professional-services': Landmark,
    'smb-enterprises': Building,
  };
  const Icon = iconMap[industry.slug] || Building;
  const heroImage =
    INDUSTRY_IMAGES[industry.slug] || INDUSTRY_IMAGES.manufacturing;

  const relatedCases = CASE_STUDIES.filter((cs) =>
    industry.caseStudySlugs.includes(cs.slug)
  );

  return (
    <>
      <SEO
        title={`${industry.title} IT Solutions | CYGNUSA Technologies`}
        description={industry.heroSummary}
        canonical={`https://www.cygnusa.in/industries/${industry.slug}`}
      />

      <Breadcrumbs
        items={[
          { label: 'Industries', href: '/industries' },
          { label: industry.title },
        ]}
      />

      {/* ===================================================================== */}
      {/* 1. DARK ENTERPRISE HERO (Void Black + Solar Gold CTA)                 */}
      {/* ===================================================================== */}
      <section className="bg-cygnusa-void text-white py-14 md:py-20 border-b border-slate-800">
        <Container>
          <div className="mb-6">
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cygnusa-sky hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Industries</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5 text-center">
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-[5px] bg-cygnusa-cosmic text-white flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <SectionEyebrow align="center" variant="dark">
                  Industry Focus
                </SectionEyebrow>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold font-heading text-white tracking-tight leading-[1.14]">
                {industry.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto">
                {industry.heroSummary}
              </p>

              <div className="pt-2 flex flex-wrap justify-center gap-4">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  withArrow
                  className="bg-cygnusa-gold hover:bg-amber-400 text-cygnusa-void font-bold shadow-md"
                >
                  Schedule Industry Consultation
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-white/15 shadow-xl aspect-[16/10] bg-slate-900">
                <img
                  src={heroImage}
                  alt={industry.title}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 2. TAILORED SOLUTIONS & VERIFIED METRICS (Ether White)                */}
      {/* ===================================================================== */}
      <section className="bg-cygnusa-ether/60 py-16 md:py-24 border-b border-cygnusa-border">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Solutions List (7 cols) */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 border border-cygnusa-border rounded-2xl shadow-card space-y-6">
              <div className="pb-5 border-b border-cygnusa-border/70 text-center space-y-2">
                <SectionEyebrow align="center">
                  Domain Architecture
                </SectionEyebrow>
                <h2 className="text-xl sm:text-2xl font-bold font-heading text-cygnusa-void">
                  Tailored Solutions for {industry.title}
                </h2>
              </div>

              <div className="space-y-3.5">
                {industry.keySolutions.map((sol, idx) => (
                  <div
                    key={idx}
                    className="group p-4 sm:p-5 rounded-xl bg-slate-50/80 border border-cygnusa-border/80 hover:bg-white hover:border-cygnusa-sky/50 hover:shadow-subtle hover:-translate-y-0.5 transition-all duration-200 flex items-start gap-4"
                  >
                    <div className="w-9 h-9 rounded-lg bg-cygnusa-cosmic/10 text-cygnusa-cosmic group-hover:bg-cygnusa-cosmic group-hover:text-white flex items-center justify-center text-xs font-bold font-heading shrink-0 transition-colors duration-200">
                      0{idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors">
                          {sol}
                        </h3>
                        <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0" />
                      </div>
                      <p className="text-xs text-cygnusa-mist mt-1 leading-relaxed font-sans">
                        Engineered to meet specific industry benchmarks, regulatory compliance, and operational efficiency.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Performance Metrics & Case Study (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-cygnusa-void text-white p-6 sm:p-7 rounded-2xl border border-slate-800 shadow-card space-y-5">
                <div className="text-center">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cygnusa-gold font-heading block mb-1">
                    Proven Impact
                  </span>
                  <h3 className="text-lg font-bold font-heading text-white">
                    Verified Performance Metrics
                  </h3>
                </div>

                <div className="space-y-3">
                  {industry.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-cygnusa-cosmic/35 border border-white/15 rounded-xl flex items-center justify-between gap-4"
                    >
                      <span className="text-xs text-slate-200 font-sans font-medium">
                        {m.label}
                      </span>
                      <span className="text-2xl font-bold font-heading text-cygnusa-gold shrink-0">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {relatedCases.length > 0 && (
                <div className="group relative overflow-hidden bg-white p-6 sm:p-7 border border-cygnusa-border rounded-2xl shadow-card hover:border-cygnusa-sky/50 hover:-translate-y-1 transition-all duration-300 space-y-3.5 text-center">
                  <span className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-md bg-cygnusa-cosmic/10 text-[10px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading">
                    Featured Case Study
                  </span>
                  <h4 className="text-base sm:text-lg font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors leading-snug">
                    {relatedCases[0].title}
                  </h4>
                  <p className="text-xs text-cygnusa-mist font-sans line-clamp-3 leading-relaxed">
                    {relatedCases[0].challenge}
                  </p>
                  <div className="pt-2 border-t border-cygnusa-border/60 flex justify-center">
                    <Link
                      to="/case-studies"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cygnusa-sky hover:text-cygnusa-cosmic transition-colors"
                    >
                      <span>Read Full Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold transition-all duration-500 group-hover:w-full"
                  />
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      <ContactCTASection />
    </>
  );
};
