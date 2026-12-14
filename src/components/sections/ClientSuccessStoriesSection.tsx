import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { CASE_STUDIES } from '@/data/caseStudies';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const ClientSuccessStoriesSection: React.FC = () => {
  return (
    <section
      id="success-stories"
      className="bg-white py-16 md:py-24 border-b border-cygnusa-border scroll-mt-24"
    >
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-2.5">
            <SectionEyebrow align="left">
              Client Success Stories
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-cygnusa-void tracking-tight leading-tight">
              Verified Enterprise Outcomes
            </h2>
            <p className="text-sm text-cygnusa-mist font-sans leading-relaxed">
              Measured operational improvements delivered across automotive after-sales, licensed energy distribution, aviation concierge, and enterprise logistics.
            </p>
          </div>
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cygnusa-cosmic hover:text-cygnusa-sky transition-colors shrink-0"
          >
            Explore All Case Studies
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.id}
              className="bg-cygnusa-ether-slate/60 hover:bg-white rounded-xl border border-cygnusa-border hover:border-cygnusa-sky/50 p-6 sm:p-7 shadow-subtle hover:shadow-card transition-all duration-200 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading">
                    {cs.client}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-[5px] bg-white border border-cygnusa-border text-[11px] font-medium text-cygnusa-mist">
                    {cs.domain}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-heading text-cygnusa-void leading-snug">
                  {cs.title}
                </h3>
                <p className="text-xs sm:text-sm text-cygnusa-mist leading-relaxed">
                  {cs.solution}
                </p>
              </div>

              <div className="space-y-4">
                {/* Verified Metrics Strip */}
                <div className="grid grid-cols-3 gap-2.5">
                  {cs.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="bg-white border border-cygnusa-border rounded-lg p-3"
                    >
                      <div className="text-sm sm:text-base font-bold font-heading text-cygnusa-cosmic">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-cygnusa-mist leading-tight mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Top Impact & Case Study Link */}
                <div className="pt-3 border-t border-cygnusa-border/80 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-cygnusa-void min-w-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-green shrink-0" />
                    <span className="truncate">{cs.impact[0]}</span>
                  </div>
                  <Link
                    to={`/case-studies#${cs.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-cygnusa-cosmic hover:text-cygnusa-sky shrink-0"
                  >
                    Case Study
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
};
