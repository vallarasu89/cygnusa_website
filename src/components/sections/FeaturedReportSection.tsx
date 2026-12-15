import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/common/Button';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { ArrowRight, Download, CheckCircle2 } from 'lucide-react';

export const FeaturedReportSection: React.FC = () => {
  return (
    <section className="bg-cygnusa-void text-white py-16 md:py-24 border-b border-slate-800 relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <SectionEyebrow align="left" variant="dark">
              Special Executive Research Report
            </SectionEyebrow>

            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold font-heading text-white tracking-normal leading-[1.16]">
              The Rise of the Virtual CTO &amp; Unified Cloud Architecture for Mid-Market Enterprises
            </h2>

            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl">
              Discover how forward-thinking companies are eliminating cloud sprawl, implementing ISO 27001 zero-trust controls, and scaling mission-critical systems without hiring full-time $250k+ C-suite executives.
            </p>

            {/* Key Report Takeaways */}
            <ul className="space-y-2.5 pt-1">
              <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 font-sans">
                <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-0.5" />
                <span>24 pages of benchmark data, cloud FinOps frameworks &amp; TCO models</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 font-sans">
                <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-0.5" />
                <span>ISO/IEC 27001:2022 zero-trust compliance &amp; vendor governance roadmaps</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 font-sans">
                <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-0.5" />
                <span>Fractional executive architecture models delivering up to 60% OpEx savings</span>
              </li>
            </ul>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Button
                href="/insights/why-growing-smbs-need-virtual-cto-2026"
                variant="primary"
                size="lg"
                withArrow
                className="rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white px-7 font-bold text-xs sm:text-sm shadow-md transition-all"
              >
                Read the Report
              </Button>
              <Link
                to="/contact"
                className="text-xs sm:text-sm font-semibold text-slate-300 hover:text-cygnusa-sky transition-colors inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 hover:border-cygnusa-sky/60"
              >
                <Download className="w-4 h-4" />
                <span>Request PDF Summary</span>
              </Link>
            </div>
          </div>

          {/* Right Overlapping Report Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="group">
              <div className="relative rounded-xl overflow-hidden aspect-[16/10] border border-white/15 bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80"
                  alt="The Modern Cloud & Virtual CTO Blueprint"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-[5px] bg-cygnusa-gold text-cygnusa-void text-[11px] font-bold font-heading uppercase tracking-wider shadow-xs">
                  2026 Research Edition
                </span>
              </div>

              <div className="relative z-10 -mt-10 mx-3 sm:mx-4 bg-white text-cygnusa-void rounded-xl border border-cygnusa-border p-5 sm:p-6 shadow-xl group-hover:-translate-y-1 group-hover:border-cygnusa-sky/50 transition-all duration-200 space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading block">
                    CYGNUSA Research · 24 Pages
                  </span>
                  <h3 className="text-base sm:text-lg font-bold font-heading text-cygnusa-void leading-[1.65]">
                    The Modern Cloud &amp; Virtual CTO Blueprint
                  </h3>
                  <p className="text-xs text-cygnusa-mist font-sans leading-relaxed">
                    Actionable architecture playbooks for mid-market leaders scaling cloud, security, and AI operations.
                  </p>
                </div>

                <div className="px-3 py-2 rounded-[5px] bg-cygnusa-ether border border-cygnusa-border/80 flex items-center gap-2 text-xs text-cygnusa-void font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-green shrink-0" />
                  <span>Unrestricted Executive Access</span>
                </div>

                <div className="pt-3 border-t border-cygnusa-border/70 flex items-center justify-between">
                  <Link
                    to="/insights/why-growing-smbs-need-virtual-cto-2026"
                    className="text-xs font-semibold text-cygnusa-cosmic group-hover:text-cygnusa-sky transition-colors"
                  >
                    Access Full Briefing
                  </Link>
                  <Link
                    to="/insights/why-growing-smbs-need-virtual-cto-2026"
                    aria-label="Read executive research report"
                    className="w-8 h-8 rounded-full border border-cygnusa-border flex items-center justify-center text-cygnusa-cosmic group-hover:bg-cygnusa-cosmic group-hover:text-white group-hover:border-cygnusa-cosmic transition-all duration-150 shrink-0"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
