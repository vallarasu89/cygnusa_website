import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SearchableDropdown } from '@/components/common/SearchableDropdown';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  PhoneCall,
  X,
} from 'lucide-react';
import { useEnquiryModal } from '@/context/EnquiryModalContext';
import { contactFormSchema, ContactFormData } from '@/lib/validation';
import { SERVICES } from '@/data/services';
import { submitInquiry, SubmissionResult } from '@/lib/formSubmission';

const PRODUCT_AND_GENERAL_TOPICS = [
  'Flipintro',
  'HRMS Product',
  'Architecture & Solutions Consultation',
  'General Strategic IT Inquiry',
];

export const EnquiryModal: React.FC = () => {
  const { isOpen, topic, source, closeEnquiry } = useEnquiryModal();
  const prefersReducedMotion = useReducedMotion();
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);

  const topicOptions = [
    ...SERVICES.map((s) => s.title),
    ...PRODUCT_AND_GENERAL_TOPICS,
  ];

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      company: '',
      service: topic || '',
      budgetRange: 'To Be Scoped Together',
      message: '',
    },
  });

  useEffect(() => {
    if (isOpen) {
      setSubmissionResult(null);
      if (topic) {
        setValue('service', topic, { shouldValidate: false });
      }
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, topic, setValue]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeEnquiry();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeEnquiry]);

  const onSubmit = async (data: ContactFormData) => {
    setSubmissionResult(null);
    const result = await submitInquiry(
      `Quick Enquiry (${source}): ${data.service} (${data.company})`,
      {
        'Full Name': data.fullName,
        'Business Email': data.email,
        Phone: data.phone,
        Company: data.company,
        'Topic / Interest': data.service,
        'Enquiry Source': source,
        'Project Details': data.message,
      }
    );

    setSubmissionResult(result);
    if (result.status === 'submitted') {
      reset({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        service: topic || '',
        budgetRange: 'To Be Scoped Together',
        message: '',
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center p-4 sm:pt-10 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-cygnusa-void/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Top-Right Roll-Out Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85, x: 80, y: -80, rotate: 1.5 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.88, x: 60, y: -60, rotate: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top right' }}
            className="relative z-10 w-full max-w-xl max-h-[90dvh] sm:max-h-[88vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-cygnusa-void"
          >
            {/* Header Strip */}
            <div className="relative shrink-0 bg-cygnusa-void px-4 py-4 sm:px-8 sm:py-6 text-white border-b-2 border-cygnusa-sky/40">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  {/* <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cygnusa-sky/15 border border-cygnusa-sky/30 text-[10px] font-bold uppercase tracking-[0.16em] text-cygnusa-sky font-heading">
                    <Sparkles className="w-3 h-3 text-cygnusa-sky" />
                    <span>Quick Enterprise Enquiry</span>
                  </div> */}
                  <h2
                    id="enquiry-modal-title"
                    className="text-xl sm:text-2xl font-bold font-heading text-white leading-snug tracking-tight"
                  >
                    Connect with CYGNUSA Leadership
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 font-sans">
                    Share your requirements below and our senior advisory team will respond promptly.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeEnquiry}
                  aria-label="Close enquiry popup"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-cygnusa-sky/20 border border-white/10 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-8 flex-1 overflow-y-auto bg-slate-50/70">
              {submissionResult?.status === 'submitted' ? (
                <div className="py-6 text-center space-y-5">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="text-lg font-bold font-heading text-cygnusa-void">
                      Enquiry Received
                    </h3>
                    <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed">
                      {submissionResult.message}
                    </p>
                  </div>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={closeEnquiry}
                      className="px-6 py-2.5 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmissionResult(null)}
                      className="px-5 py-2.5 rounded-full border border-cygnusa-border text-xs font-semibold text-cygnusa-cosmic hover:border-cygnusa-sky transition-colors cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  {submissionResult && (
                    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 space-y-2">
                      <div className="flex items-start gap-2 font-semibold">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                        <span>{submissionResult.message}</span>
                      </div>
                      <div className="flex flex-wrap gap-3 pl-6">
                        {submissionResult.mailtoUrl && (
                          <a
                            href={submissionResult.mailtoUrl}
                            className="inline-flex items-center gap-1.5 font-semibold text-cygnusa-cosmic hover:underline"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Send via Email</span>
                          </a>
                        )}
                        <a
                          href="tel:+919884081174"
                          className="inline-flex items-center gap-1.5 font-semibold text-cygnusa-cosmic hover:underline"
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          <span>+91-98840-81174</span>
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Your name"
                        {...register('fullName')}
                        className="w-full rounded-xl border border-cygnusa-border bg-white px-3.5 py-2.5 text-sm text-cygnusa-void placeholder:text-slate-400 focus:border-cygnusa-sky focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/20"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-[11px] text-rose-600">{errors.fullName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                        Business Email <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="you@company.com"
                        {...register('email')}
                        className="w-full rounded-xl border border-cygnusa-border bg-white px-3.5 py-2.5 text-sm text-cygnusa-void placeholder:text-slate-400 focus:border-cygnusa-sky focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-[11px] text-rose-600">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        inputMode="tel"
                        placeholder="+91 98840 81174"
                        {...register('phone')}
                        onInput={(e) => {
                          e.currentTarget.value = e.currentTarget.value.replace(/[^0-9+\-\s()]/g, '');
                        }}
                        className="w-full rounded-xl border border-cygnusa-border bg-white px-3.5 py-2.5 text-sm text-cygnusa-void placeholder:text-slate-400 focus:border-cygnusa-sky focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/20"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-[11px] text-rose-600">{errors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                        Company <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Company name"
                        {...register('company')}
                        className="w-full rounded-xl border border-cygnusa-border bg-white px-3.5 py-2.5 text-sm text-cygnusa-void placeholder:text-slate-400 focus:border-cygnusa-sky focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/20"
                      />
                      {errors.company && (
                        <p className="mt-1 text-[11px] text-rose-600">{errors.company.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                      Service or Product of Interest <span className="text-rose-500">*</span>
                    </label>
                    <SearchableDropdown
                      id="enquiry-service"
                      value={watch('service') || ''}
                      onChange={(val: string) => setValue('service', val, { shouldValidate: true })}
                      options={[
                        ...(topic && !topicOptions.includes(topic) ? [{ value: topic, label: topic }] : []),
                        ...topicOptions.map((opt) => ({ value: opt, label: opt })),
                      ]}
                      placeholder="Select a service or product..."
                      searchPlaceholder="Search service or product"
                      error={Boolean(errors.service)}
                    />
                    {errors.service && (
                      <p className="mt-1 text-[11px] text-rose-600">{errors.service.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cygnusa-void mb-1.5">
                      Short Requirement / Message <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Briefly share your goals, timeline, or demo request..."
                      {...register('message')}
                      className="w-full rounded-xl border border-cygnusa-border bg-white px-3.5 py-2.5 text-sm text-cygnusa-void placeholder:text-slate-400 focus:border-cygnusa-sky focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/20 resize-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-[11px] text-rose-600">{errors.message.message}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <Link
                      to="/contact"
                      onClick={closeEnquiry}
                      className="text-xs font-medium text-cygnusa-mist hover:text-cygnusa-sky transition-colors"
                    >
                      Have an RFP to attach? Open full contact page →
                    </Link>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover disabled:opacity-60 text-white text-xs sm:text-sm font-semibold shadow-md shadow-cygnusa-sky/20 transition-all duration-200 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Enquiry</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
