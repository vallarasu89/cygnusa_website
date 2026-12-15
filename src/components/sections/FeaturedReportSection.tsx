import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { ArrowRight, BookOpen, CheckCircle2, Download, FileText } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const TAKEAWAYS = [
  'Technology roadmap, architecture & scale-readiness frameworks for SMBs',
  'ISO/IEC 27001, ISO 20000-1 & ISO 9001 aligned security and governance',
  'Senior technology leadership without the cost and rigidity of a full-time CTO',
] as const;

export const FeaturedReportSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-gradient-to-b from-white via-cygnusa-ether/30 to-white text-cygnusa-void py-20 sm:py-24 lg:py-32 border-y border-slate-200 relative overflow-hidden">
      <Container>
        <div className="rounded-3xl bg-gradient-to-br from-cygnusa-cosmic-navy via-cygnusa-void to-cygnusa-cosmic border border-cygnusa-sky/25 p-8 sm:p-12 lg:p-16 text-white shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Editorial Narrative (7 cols) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <SectionEyebrow align="left" variant="dark">
                Special Executive Research Report
              </SectionEyebrow>

              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-white tracking-tight leading-[1.2]">
                The Rise of the <span className="text-cygnusa-sky">Virtual CTO</span> &amp; Unified Cloud Architecture for Mid-Market Enterprises
              </h2>

              <p className="text-sm sm:text-base text-cygnusa-ether/80 font-sans leading-[1.75] max-w-2xl">
                Discover how forward-thinking SMBs are eliminating IT sprawl, implementing ISO-certified security controls, and scaling mission-critical systems without the cost and rigidity of a full-time CTO.
              </p>

              {/* Clean Key Takeaways */}
              <ul className="space-y-3 pt-1">
                {TAKEAWAYS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-xs sm:text-sm text-cygnusa-ether/90 font-sans"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cygnusa-sky shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  to="/insights/why-growing-smbs-need-virtual-cto-2026"
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white font-semibold text-xs sm:text-sm shadow-lg shadow-cygnusa-sky/20 transition-all duration-200"
                >
                  <span>Read the Report</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="text-xs sm:text-sm font-semibold text-cygnusa-ether hover:text-white transition-colors inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-cygnusa-sky/35 hover:border-cygnusa-sky bg-white/5"
                >
                  <Download className="w-4 h-4 text-cygnusa-sky" />
                  <span>Request PDF Summary</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Executive Whitepaper Cover Mockup (5 cols) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={prefersReducedMotion ? undefined : { y: -5 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <Link
                to="/insights/why-growing-smbs-need-virtual-cto-2026"
                className="group relative block w-full max-w-[330px] rounded-r-2xl rounded-l-md bg-white border border-slate-200 shadow-[0_24px_50px_-15px_rgba(10,30,74,0.16)] overflow-hidden transition-shadow duration-300 hover:shadow-[0_28px_60px_-14px_rgba(14,165,233,0.22)]"
              >
                {/* Left Spine Accent */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-2 bg-gradient-to-b from-cygnusa-cosmic-navy via-cygnusa-cosmic to-cygnusa-sky"
                />

                {/* Top Navy Cover Header */}
                <div className="bg-cygnusa-cosmic-navy text-white px-7 pt-7 pb-6 pl-9 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cygnusa-sky font-heading">
                      CYGNUSA Research
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-cygnusa-gold px-2.5 py-0.5 rounded-full border border-cygnusa-gold/40 bg-cygnusa-gold/10">
                      2026 Edition
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold font-heading leading-[1.3]">
                    The Modern Cloud &amp; Virtual CTO Blueprint
                  </h3>
                </div>

                {/* Cover Body */}
                <div className="px-7 py-6 pl-9 space-y-5 bg-white">
                  <p className="text-xs text-cygnusa-mist font-sans leading-relaxed">
                    Actionable architecture playbooks for mid-market leaders scaling cloud, security, and AI operations.
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="rounded-lg bg-cygnusa-ether-slate border border-slate-200/80 px-3 py-2.5">
                      <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-cygnusa-mist">
                        <BookOpen className="w-3 h-3 text-cygnusa-sky" />
                        <span>Length</span>
                      </div>
                      <div className="text-xs font-semibold text-cygnusa-void mt-0.5">
                        24 Pages
                      </div>
                    </div>

                    <div className="rounded-lg bg-cygnusa-ether-slate border border-slate-200/80 px-3 py-2.5">
                      <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-cygnusa-mist">
                        <FileText className="w-3 h-3 text-cygnusa-sky" />
                        <span>Access</span>
                      </div>
                      <div className="text-xs font-semibold text-cygnusa-void mt-0.5">
                        Executive
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-cygnusa-cosmic group-hover:text-cygnusa-sky transition-colors">
                    <span>Access Full Briefing</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
};
export default FeaturedReportSection;
