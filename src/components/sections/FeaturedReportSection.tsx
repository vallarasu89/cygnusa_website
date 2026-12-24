import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { ArrowRight, BookOpen, CheckCircle2, Download, FileText } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useEnquiryModal } from '@/context/EnquiryModalContext';

const TAKEAWAYS = [
  'Technology roadmap, architecture & scale-readiness frameworks for SMBs',
  'ISO/IEC 27001, ISO 20000-1 & ISO 9001 aligned security and governance',
  'Senior technology leadership without the cost and rigidity of a full-time CTO',
] as const;

export const FeaturedReportSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { openEnquiry } = useEnquiryModal();

  return (
    <section className="bg-white text-cygnusa-void py-20 sm:py-24 lg:py-28 relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Narrative (6 cols) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <SectionEyebrow align="left">
              Executive Briefing
            </SectionEyebrow>

            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold font-heading text-cygnusa-void tracking-tight leading-[1.2]">
              The Rise of the <span className="text-cygnusa-sky">Virtual CTO</span> &amp; Unified Cloud Architecture
            </h2>

            <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-[1.75] max-w-xl">
              Discover how growing businesses are eliminating IT sprawl, implementing ISO-certified security controls, and scaling mission-critical systems without the cost and rigidity of a full-time CTO.
            </p>

            <div className="space-y-3 pt-1">
              {TAKEAWAYS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 text-xs sm:text-sm text-cygnusa-void font-sans"
                >
                  <CheckCircle2 className="w-4 h-4 text-cygnusa-sky shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Link
                to="/insights/why-growing-smbs-need-virtual-cto-2026"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white font-semibold text-xs sm:text-sm shadow-lg shadow-cygnusa-sky/20 transition-all duration-200"
              >
                <span>Read the Report</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    topic: 'Virtual CTO & Strategic Advisory',
                    source: 'Executive Report Summary Request',
                  })
                }
                className="text-xs sm:text-sm font-semibold text-cygnusa-cosmic hover:text-cygnusa-sky transition-colors inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-cygnusa-border hover:border-cygnusa-sky bg-white shadow-xs cursor-pointer"
              >
                <Download className="w-4 h-4 text-cygnusa-sky" />
                <span>Request PDF Summary</span>
              </button>
            </div>
          </motion.div>

          {/* Right Editorial Visual + Clean Metadata Strip (6 cols) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <Link
              to="/insights/why-growing-smbs-need-virtual-cto-2026"
              className="group block rounded-3xl overflow-hidden bg-white border border-cygnusa-border shadow-xl hover:shadow-2xl hover:border-cygnusa-sky/50 transition-all duration-300"
            >
              <div className="relative aspect-[16/10] bg-cygnusa-cosmic-navy overflow-hidden">
                <img
                  src="/images/insights/virtual-cto.webp"
                  alt="CYGNUSA Virtual CTO Executive Briefing"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-cosmic-navy/90 via-cygnusa-cosmic-navy/30 to-cygnusa-cosmic-navy/35" />

                <div className="absolute top-5 left-6 flex items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-cygnusa-cosmic-navy/85 backdrop-blur-md border border-cygnusa-gold/50 text-[10px] font-bold uppercase tracking-wider text-cygnusa-gold font-heading">
                    2026 Edition
                  </span>
                  <span className="px-3 py-1 rounded-full bg-cygnusa-cosmic-navy/85 backdrop-blur-md border border-white/25 text-[10px] font-semibold uppercase tracking-wider text-white font-heading">
                    CYGNUSA Advisory
                  </span>
                </div>

                <div className="absolute bottom-5 inset-x-6 space-y-1">
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-white leading-snug">
                    The Modern Cloud &amp; Virtual CTO Blueprint
                  </h3>
                  <p className="text-xs text-sky-100/90 font-sans">
                    Actionable architecture playbooks for leaders scaling cloud, security, and AI operations.
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 bg-white flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-5 text-xs text-cygnusa-mist font-sans">
                  <span className="inline-flex items-center gap-1.5 font-medium text-cygnusa-void">
                    <BookOpen className="w-3.5 h-3.5 text-cygnusa-sky" />
                    Executive Brief
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-cygnusa-void">
                    <FileText className="w-3.5 h-3.5 text-cygnusa-sky" />
                    ISO Certified Governance
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cygnusa-cosmic group-hover:text-cygnusa-sky transition-colors">
                  <span>Access Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
export default FeaturedReportSection;
