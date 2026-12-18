import React, { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Reveal } from '@/components/common/Reveal';
import { useEnquiryModal } from '@/context/EnquiryModalContext';
import { ArrowRight, Mail, Phone, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const HOME_FAQS = [
  {
    q: 'How does CYGNUSA’s Virtual CTO engagement work?',
    a: 'Our Virtual CTO service embeds senior technology leadership into your business—covering technology roadmaps, architecture, vendor & cost optimization, security governance, and board-level advisory without the cost and rigidity of a full-time CTO.',
  },
  {
    q: 'Can you help optimize our existing cloud and software spend?',
    a: 'Yes. Through our Virtual CTO advisory, Managed IT & Cloud Services, and Authorised Software Reseller practice, we audit licensing, optimize infrastructure utilization, and eliminate redundant technology spend.',
  },
  {
    q: 'How does CYGNUSA support ongoing IT operations and security?',
    a: 'We provide SLA-driven Managed IT & Cloud Services, Endpoint Detection & Response (EDR), anti-ransomware protection, continuous monitoring, and backup & disaster recovery for predictable IT operations.',
  },
  {
    q: 'What international quality and security standards does CYGNUSA follow?',
    a: 'CYGNUSA Technologies is certified under ISO/IEC 27001 (Information Security), ISO/IEC 20000-1:2018 (IT Service Management), and ISO 9001:2015 (Quality Management).',
  },
];

export const ContactCTASection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { openEnquiry } = useEnquiryModal();

  return (
    <section
      id="contact"
      className="bg-[#F4F9FF] py-20 sm:py-24 lg:py-28 relative overflow-hidden scroll-mt-24"
    >
      <div id="section-contact" className="scroll-mt-24" />

      <Container className="relative z-10 space-y-20">
        {/* Clean Popup-Triggered Pre-Footer CTA Banner */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cygnusa-cosmic-navy via-cygnusa-void to-cygnusa-cosmic border border-cygnusa-sky/25 p-8 sm:p-12 lg:p-16 text-white shadow-2xl">
            <div
              className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-cygnusa-sky/15 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -left-24 -bottom-24 w-72 h-72 rounded-full bg-cygnusa-gold/10 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
              <div className="max-w-2xl space-y-4">
                <SectionEyebrow align="left" variant="dark">
                  Technology Partner. Not Just a Vendor.
                </SectionEyebrow>
                <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold font-heading text-white leading-[1.2] tracking-tight">
                  Ready to strengthen your{' '}
                  <span className="text-cygnusa-sky">technology ecosystem?</span>
                </h2>
                <p className="text-sm sm:text-base text-cygnusa-ether/80 font-sans leading-relaxed">
                  We don&apos;t just support technology—we strengthen businesses. Connect with our senior leadership team for Virtual CTO advisory, managed IT &amp; cloud, security, or custom software engineering.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => openEnquiry({ source: 'Pre-Footer CTA Banner' })}
                  className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-sm font-semibold font-sans tracking-wide shadow-lg shadow-cygnusa-sky/25 transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </button>

                <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-end gap-2 sm:gap-4 text-xs text-cygnusa-ether/85">
                  <a
                    href="mailto:sales@cygnusa.in"
                    className="inline-flex items-center gap-1.5 hover:text-cygnusa-sky transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-cygnusa-sky" />
                    <span>sales@cygnusa.in</span>
                  </a>
                  <span className="hidden sm:inline text-white/25" aria-hidden="true">•</span>
                  <a
                    href="tel:+919884081174"
                    className="inline-flex items-center gap-1.5 hover:text-cygnusa-sky transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-cygnusa-sky" />
                    <span>+91-98840-81174</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Frequently Asked Questions */}
        <Reveal delay={0.1}>
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2.5">
              <SectionEyebrow>Quick Answers</SectionEyebrow>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-cygnusa-void tracking-tight">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-3">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={cn(
                      'rounded-2xl border bg-white transition-all duration-200 overflow-hidden',
                      isOpen
                        ? 'border-cygnusa-sky/50 shadow-md'
                        : 'border-cygnusa-border hover:border-cygnusa-sky/30'
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold font-heading text-cygnusa-void">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={cn(
                          'w-4 h-4 text-cygnusa-sky shrink-0 transition-transform duration-200',
                          isOpen && 'rotate-180'
                        )}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="px-6 pb-5 text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed border-t border-slate-100 pt-3">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
