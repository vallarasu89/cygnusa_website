import React, { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/common/Button';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Reveal } from '@/components/common/Reveal';
import { Mail, Phone, MapPin, CheckCircle2, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const HOME_FAQS = [
  {
    q: 'How does CYGNUSA’s Virtual CTO engagement work?',
    a: 'You get dedicated fractional executive technology leadership—covering multi-cloud architecture, ISO 27001 readiness, vendor governance, and engineering roadmaps—at a fraction of full-time C-suite cost.',
  },
  {
    q: 'Can you audit and reduce our existing AWS, Azure, or GCP spend?',
    a: 'Yes. Our Cloud FinOps & Infrastructure team typically identifies 30%–60% in cloud OpEx savings within the first 30 days through rightsizing, reserved capacity planning, and workload optimization.',
  },
  {
    q: 'How quickly can CYGNUSA onboard a mid-market team?',
    a: 'Initial discovery and architecture baseline audits begin within 5 business days of kickoff, with full 24/7 NOC/SOC monitoring or engineering sprints operational within 2–3 weeks.',
  },
  {
    q: 'Do you support ISO 27001 and enterprise compliance readiness?',
    a: 'Yes. We implement Zero-Trust access controls, automated vulnerability scanning, managed EDR, and audit-ready documentation tailored to ISO/IEC 27001:2022 and SOC 2 requirements.',
  },
];

export const ContactCTASection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    interest: 'Multi-Cloud & FinOps',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="bg-cygnusa-ether py-16 md:py-24 border-b border-cygnusa-border relative overflow-hidden scroll-mt-24"
    >
      <div id="section-contact" className="scroll-mt-24" />

      <Container className="relative z-10 space-y-20">
        {/* Split Modern CTA Card (Dark Navy Left + White Form Right) */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-cygnusa-border shadow-xl bg-white">
            {/* Left Dark Navy Panel */}
            <div className="lg:col-span-6 bg-cygnusa-void text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden">
              <div
                className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-cygnusa-sky/10 blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <div className="space-y-5 relative z-10">
                <SectionEyebrow align="left" variant="dark">
                  Start a conversation
                </SectionEyebrow>
                <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-white tracking-tight leading-[1.18]">
                  Ready to modernize your enterprise infrastructure?
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-lg">
                  Connect with CYGNUSA&apos;s senior technology team to evaluate your infrastructure, review cloud costs, or plan an upcoming engineering sprint.
                </p>

                <ul className="space-y-2.5 pt-2">
                  {[
                    'Complimentary 45-minute architecture & FinOps review',
                    'Direct access to Virtual CTO & principal cloud engineers',
                    'Actionable 90-day modernization roadmap',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-cygnusa-gold shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 mt-8 border-t border-white/15 space-y-3 text-xs sm:text-sm text-slate-300 relative z-10">
                <a
                  href="mailto:sales@cygnusa.in"
                  className="flex items-center gap-2.5 hover:text-cygnusa-gold transition-colors"
                >
                  <Mail className="w-4 h-4 text-cygnusa-sky shrink-0" />
                  <span>sales@cygnusa.in</span>
                </a>
                <a
                  href="tel:+919884081174"
                  className="flex items-center gap-2.5 hover:text-cygnusa-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-cygnusa-sky shrink-0" />
                  <span>+91-98840 81174</span>
                </a>
                <div className="flex items-center gap-2.5 text-slate-400">
                  <MapPin className="w-4 h-4 text-cygnusa-sky shrink-0" />
                  <span>Chennai (Global HQ) • IIT Guwahati (R&amp;D Hub)</span>
                </div>
              </div>
            </div>

            {/* Right Clean White Quick-Inquiry Form */}
            <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 bg-white flex flex-col justify-center">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-cygnusa-green/15 text-cygnusa-green flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-cygnusa-void">
                    Consultation Request Received
                  </h3>
                  <p className="text-sm text-cygnusa-mist max-w-sm mx-auto">
                    Thank you, {formData.name}. Our principal architecture team will reach out within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        company: '',
                        interest: 'Multi-Cloud & FinOps',
                        message: '',
                      });
                    }}
                    className="text-xs font-semibold text-cygnusa-cosmic hover:text-cygnusa-sky underline"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-heading text-cygnusa-void">
                      Book a Free Consultation
                    </h3>
                    <p className="text-xs sm:text-sm text-cygnusa-mist mt-1">
                      Share your priorities and we&apos;ll pair you with the right specialist.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="home-cta-name" className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="home-cta-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Arjun Mehta"
                        className="w-full rounded-lg border border-cygnusa-border px-3.5 py-2.5 text-sm text-cygnusa-void placeholder:text-slate-400 focus:outline-none focus:border-cygnusa-sky focus:ring-2 focus:ring-cygnusa-sky/15 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="home-cta-email" className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="home-cta-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full rounded-lg border border-cygnusa-border px-3.5 py-2.5 text-sm text-cygnusa-void placeholder:text-slate-400 focus:outline-none focus:border-cygnusa-sky focus:ring-2 focus:ring-cygnusa-sky/15 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="home-cta-company" className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                        Company
                      </label>
                      <input
                        id="home-cta-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Enterprise Ltd."
                        className="w-full rounded-lg border border-cygnusa-border px-3.5 py-2.5 text-sm text-cygnusa-void placeholder:text-slate-400 focus:outline-none focus:border-cygnusa-sky focus:ring-2 focus:ring-cygnusa-sky/15 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="home-cta-interest" className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                        Primary Focus
                      </label>
                      <select
                        id="home-cta-interest"
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="w-full rounded-lg border border-cygnusa-border px-3.5 py-2.5 text-sm text-cygnusa-void bg-white focus:outline-none focus:border-cygnusa-sky focus:ring-2 focus:ring-cygnusa-sky/15 transition-all"
                      >
                        <option value="Multi-Cloud & FinOps">Multi-Cloud &amp; FinOps</option>
                        <option value="Virtual CTO Advisory">Virtual CTO Advisory</option>
                        <option value="Cybersecurity & ISO 27001">Cybersecurity &amp; ISO 27001</option>
                        <option value="Software Engineering">Software Engineering</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="home-cta-message" className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                      Project Brief
                    </label>
                    <textarea
                      id="home-cta-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your cloud environment, security goals, or timeline..."
                      className="w-full rounded-lg border border-cygnusa-border px-3.5 py-2.5 text-sm text-cygnusa-void placeholder:text-slate-400 focus:outline-none focus:border-cygnusa-sky focus:ring-2 focus:ring-cygnusa-sky/15 transition-all resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    withArrow
                    className="w-full font-bold shadow-sm"
                  >
                    Request Free Consultation
                  </Button>
                </form>
              )}
            </div>
          </div>
        </Reveal>

        {/* Enterprise FAQ Accordion */}
        <Reveal className="max-w-3xl mx-auto">
          <div className="text-center mb-8 space-y-2">
            <SectionEyebrow>Frequently Asked Questions</SectionEyebrow>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-cygnusa-void tracking-tight">
              Answers for technology &amp; business leaders
            </h3>
          </div>

          <div className="bg-white rounded-xl border border-cygnusa-border divide-y divide-cygnusa-border shadow-subtle overflow-hidden">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4.5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold font-heading text-cygnusa-void">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        'w-4 h-4 text-cygnusa-cosmic shrink-0 transition-transform duration-200',
                        isOpen && 'rotate-180 text-cygnusa-sky'
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
