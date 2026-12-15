import React, { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/common/Button';
import { SearchableDropdown } from '@/components/common/SearchableDropdown';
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
    interest: '',
    message: '',
  });

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    company?: string;
    interest?: string;
    message?: string;
  }>({});

  const validate = () => {
    const nextErrors: typeof errors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Full name must be at least 2 characters';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address';
    }
    if (!formData.company.trim()) {
      nextErrors.company = 'Company name is required';
    }
    if (!formData.interest.trim()) {
      nextErrors.interest = 'Please select a primary focus';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please provide at least 10 characters describing your project';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Dark Executive Card */}
            <div className="group lg:col-span-6 bg-gradient-to-br from-cygnusa-void via-[#0f1f44] to-cygnusa-void text-white rounded-2xl p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden border border-slate-800 shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:border-cygnusa-gold/40 hover:shadow-[0_24px_60px_-15px_rgba(245,158,11,0.18)]">
              {/* Hover Light Sweep */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-[-60%] z-20 w-2/5 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
              />
              {/* Subtle Dot-Matrix & Ambient Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.08] pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
              />
              <div
                className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-cygnusa-gold/15 blur-3xl pointer-events-none transition-transform duration-700 group-hover:scale-125"
                aria-hidden="true"
              />
              <div
                className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-cygnusa-sky/15 blur-3xl pointer-events-none transition-transform duration-700 group-hover:scale-125"
                aria-hidden="true"
              />

              <div className="space-y-5 relative z-10 text-center">
                <SectionEyebrow align="center" variant="dark">
                  Start a conversation
                </SectionEyebrow>
                <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-white tracking-tight leading-[1.18]">
                  Ready to modernize your enterprise infrastructure?
                </h2>
                <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-lg mx-auto">
                  Connect with CYGNUSA&apos;s senior technology team to evaluate your infrastructure, review cloud costs, or plan an upcoming engineering sprint.
                </p>

                <ul className="space-y-2.5 pt-2">
                  {[
                    'Complimentary 45-minute architecture & FinOps review',
                    'Direct access to Virtual CTO & principal cloud engineers',
                    'Actionable 90-day modernization roadmap',
                  ].map((point) => (
                    <li
                      key={point}
                      className="group flex items-center gap-3 text-xs sm:text-sm text-slate-100 bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-cygnusa-sky/50 rounded-xl px-4 py-3 backdrop-blur-sm transition-all duration-300 ease-out hover:translate-x-1.5 hover:shadow-lg hover:shadow-cygnusa-sky/10 cursor-default"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cygnusa-gold group-hover:text-cygnusa-sky group-hover:scale-110 transition-all duration-300 shrink-0" />
                      <span className="transition-colors duration-300 group-hover:text-white">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-300 relative z-10">
                <a
                  href="mailto:sales@cygnusa.in"
                  className="flex items-center gap-2.5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 rounded-lg px-3.5 py-2.5 hover:text-cygnusa-gold transition-colors"
                >
                  <Mail className="w-4 h-4 text-cygnusa-sky shrink-0" />
                  <span className="truncate">sales@cygnusa.in</span>
                </a>
                <a
                  href="tel:+919884081174"
                  className="flex items-center gap-2.5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 rounded-lg px-3.5 py-2.5 hover:text-cygnusa-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-cygnusa-sky shrink-0" />
                  <span>+91-98840 81174</span>
                </a>
                <div className="sm:col-span-2 flex items-start gap-2.5 text-slate-400 px-1 pt-1 leading-relaxed">
                  <MapPin className="w-4 h-4 text-cygnusa-sky shrink-0 mt-0.5" />
                  <span>Chennai (Global HQ) • IIT Guwahati (R&amp;D Hub)</span>
                </div>
              </div>
            </div>

            {/* Right Clean White Quick-Inquiry Form */}
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 bg-white rounded-2xl flex flex-col justify-center">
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
                        interest: '',
                        message: '',
                      });
                    }}
                    className="text-xs font-semibold text-cygnusa-cosmic hover:text-cygnusa-sky underline"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="home-cta-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Arjun Mehta"
                        aria-invalid={Boolean(errors.name)}
                        className={cn(
                          'w-full rounded-lg border px-3.5 py-2.5 text-sm text-cygnusa-void placeholder:text-slate-400 focus:outline-none focus:border-cygnusa-sky focus:ring-2 focus:ring-cygnusa-sky/15 transition-all',
                          errors.name ? 'border-red-500' : 'border-cygnusa-border'
                        )}
                      />
                      {errors.name && (
                        <span className="text-xs text-red-500 mt-1 block">
                          {errors.name}
                        </span>
                      )}
                    </div>
                    <div>
                      <label htmlFor="home-cta-email" className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="home-cta-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className={cn(
                          'w-full rounded-lg border px-3.5 py-2.5 text-sm text-cygnusa-void placeholder:text-slate-400 focus:outline-none focus:border-cygnusa-sky focus:ring-2 focus:ring-cygnusa-sky/15 transition-all',
                          errors.email ? 'border-red-500' : 'border-cygnusa-border'
                        )}
                      />
                      {errors.email && (
                        <span className="text-xs text-red-500 mt-1 block">
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="home-cta-company" className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                        Company <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="home-cta-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => {
                          setFormData({ ...formData, company: e.target.value });
                          if (errors.company) setErrors({ ...errors, company: undefined });
                        }}
                        placeholder="Enterprise Ltd."
                        aria-invalid={Boolean(errors.company)}
                        className={cn(
                          'w-full rounded-lg border px-3.5 py-2.5 text-sm text-cygnusa-void placeholder:text-slate-400 focus:outline-none focus:border-cygnusa-sky focus:ring-2 focus:ring-cygnusa-sky/15 transition-all',
                          errors.company ? 'border-red-500' : 'border-cygnusa-border'
                        )}
                      />
                      {errors.company && (
                        <span className="text-xs text-red-500 mt-1 block">
                          {errors.company}
                        </span>
                      )}
                    </div>
                    <div>
                      <label htmlFor="home-cta-interest" className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                        Primary Focus <span className="text-red-500">*</span>
                      </label>
                      <SearchableDropdown
                        id="home-cta-interest"
                        value={formData.interest}
                        onChange={(val) => {
                          setFormData({ ...formData, interest: val });
                          if (errors.interest) setErrors({ ...errors, interest: undefined });
                        }}
                        options={[
                          { value: 'Multi-Cloud & FinOps', label: 'Multi-Cloud & FinOps' },
                          { value: 'Virtual CTO Advisory', label: 'Virtual CTO Advisory' },
                          { value: 'Cybersecurity & ISO 27001', label: 'Cybersecurity & ISO 27001' },
                          { value: 'Software Engineering', label: 'Software Engineering' },
                        ]}
                        placeholder="Select options"
                        searchPlaceholder="Search input"
                        error={Boolean(errors.interest)}
                      />
                      {errors.interest && (
                        <span className="text-xs text-red-500 mt-1 block">
                          {errors.interest}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="home-cta-message" className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                      Project Brief <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="home-cta-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tell us about your cloud environment, security goals, or timeline..."
                      aria-invalid={Boolean(errors.message)}
                      className={cn(
                        'w-full rounded-lg border px-3.5 py-2.5 text-sm text-cygnusa-void placeholder:text-slate-400 focus:outline-none focus:border-cygnusa-sky focus:ring-2 focus:ring-cygnusa-sky/15 transition-all resize-none',
                        errors.message ? 'border-red-500' : 'border-cygnusa-border'
                      )}
                    />
                    {errors.message && (
                      <span className="text-xs text-red-500 mt-1 block">
                        {errors.message}
                      </span>
                    )}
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

          <div className="space-y-3">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={cn(
                    'bg-white rounded-xl border transition-all duration-300 overflow-hidden',
                    isOpen
                      ? 'border-cygnusa-sky/50 shadow-card'
                      : 'border-cygnusa-border shadow-subtle hover:border-cygnusa-sky/30'
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4.5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors duration-200 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold font-heading text-cygnusa-void">
                      {faq.q}
                    </span>
                    <span
                      className={cn(
                        'w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300',
                        isOpen ? 'bg-cygnusa-sky/10 text-cygnusa-sky' : 'bg-slate-100 text-cygnusa-cosmic'
                      )}
                    >
                      <ChevronDown
                        className={cn(
                          'w-4 h-4 transition-transform duration-300 ease-out',
                          isOpen && 'rotate-180'
                        )}
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.25, ease: 'easeOut' },
                        }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial={{ y: -6 }}
                          animate={{ y: 0 }}
                          exit={{ y: -6 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="px-6 pb-5 pt-1 text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed border-t border-cygnusa-border/40"
                        >
                          {faq.a}
                        </motion.div>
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
