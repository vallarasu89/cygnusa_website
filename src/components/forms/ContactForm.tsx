import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, ContactFormData } from '@/lib/validation';
import { SERVICES } from '@/data/services';
import { Button } from '@/components/common/Button';
<<<<<<< HEAD
import { SearchableDropdown } from '@/components/common/SearchableDropdown';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
=======
import { submitInquiry, SubmissionResult } from '@/lib/formSubmission';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Upload,
  Mail,
  PhoneCall,
} from 'lucide-react';

const BUDGET_RANGES = [
  'Under $10,000 / Advisory Sprint',
  '$10,000 – $25,000',
  '$25,000 – $75,000',
  '$75,000+ / Enterprise Program',
  'To Be Scoped Together',
];
>>>>>>> 3741fbdd6784259e404c5f18153f3805a047cd48

export const ContactForm: React.FC = () => {
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);
  const [attachment, setAttachment] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      budgetRange: '',
      message: '',
    },
  });

  const serviceOptions = [
    ...SERVICES.map((s) => ({ value: s.title, label: s.title })),
    {
      value: 'General Strategic IT Inquiry',
      label: 'General Strategic IT Consulting',
    },
  ];

  const onSubmit = async (data: ContactFormData) => {
    setSubmissionResult(null);
    const result = await submitInquiry(
      `Consultation Request: ${data.service} (${data.company})`,
      {
        'Full Name': data.fullName,
        'Business Email': data.email,
        Phone: data.phone,
        Company: data.company,
        'Service of Interest': data.service,
        'Budget Range': data.budgetRange || 'Not specified',
        'Attachment': attachment
          ? `${attachment.name} (${Math.round(attachment.size / 1024)} KB)`
          : 'None',
        'Project Details': data.message,
      },
      attachment
    );

    setSubmissionResult(result);
    if (result.status === 'submitted') {
      reset();
      setAttachment(null);
    }
  };

  if (submissionResult?.status === 'submitted') {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-[8px] p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold font-heading text-emerald-950">
          Consultation Request Received
        </h3>
        <p className="text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
          {submissionResult.message}
        </p>
        <div className="pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSubmissionResult(null)}
          >
            Send Another Inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white border border-cygnusa-border rounded-xl p-6 sm:p-8 shadow-card space-y-5"
      noValidate
    >
      <div className="border-b border-cygnusa-border/70 pb-4 mb-2 text-center">
        <h3 className="text-xl font-bold font-heading text-cygnusa-void">
          Schedule a Technology Consultation
        </h3>
        <p className="text-xs sm:text-sm text-cygnusa-mist mt-1 font-sans">
          Tell us about your systems, goals, budget expectations, or upcoming project.
        </p>
      </div>

<<<<<<< HEAD
      {serverError && (
        <div className="p-3 bg-red-50 border border-cygnusa-error/40 text-red-500 text-xs rounded-[5px] flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{serverError}</span>
=======
      {submissionResult && (
        <div className="p-4 bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm rounded-lg space-y-3">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{submissionResult.message}</span>
          </div>
          {submissionResult.mailtoUrl && (
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={submissionResult.mailtoUrl}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[5px] bg-cygnusa-cosmic text-white text-xs font-semibold hover:bg-cygnusa-void transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                Send via Email Client
              </a>
              {submissionResult.whatsappUrl && (
                <a
                  href={submissionResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-[5px] bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  Send via WhatsApp
                </a>
              )}
            </div>
          )}
>>>>>>> 3741fbdd6784259e404c5f18153f3805a047cd48
        </div>
      )}

      {/* Grid: Full Name & Business Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-cygnusa-void mb-1.5 font-heading"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="e.g. John Doe"
            {...register('fullName')}
            aria-invalid={Boolean(errors.fullName)}
            className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border rounded-[5px] focus:bg-white focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/40 focus:border-cygnusa-sky transition-all ${
              errors.fullName ? 'border-cygnusa-error' : 'border-cygnusa-border'
            }`}
          />
          {errors.fullName && (
            <span className="text-xs text-red-500 mt-1 block">
              {errors.fullName.message}
            </span>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-cygnusa-void mb-1.5 font-heading"
          >
            Business Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="e.g. john@company.com"
            {...register('email')}
            aria-invalid={Boolean(errors.email)}
            className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border rounded-[5px] focus:bg-white focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/40 focus:border-cygnusa-sky transition-all ${
              errors.email ? 'border-cygnusa-error' : 'border-cygnusa-border'
            }`}
          />
          {errors.email && (
            <span className="text-xs text-red-500 mt-1 block">
              {errors.email.message}
            </span>
          )}
        </div>
      </div>

      {/* Grid: Phone Number & Company Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-cygnusa-void mb-1.5 font-heading"
          >
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+91-98840 81174"
            {...register('phone')}
            aria-invalid={Boolean(errors.phone)}
            className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border rounded-[5px] focus:bg-white focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/40 focus:border-cygnusa-sky transition-all ${
              errors.phone ? 'border-cygnusa-error' : 'border-cygnusa-border'
            }`}
          />
          {errors.phone && (
            <span className="text-xs text-red-500 mt-1 block">
              {errors.phone.message}
            </span>
          )}
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-wider text-cygnusa-void mb-1.5 font-heading"
          >
            Company Name <span className="text-red-500">*</span>
          </label>
          <input
            id="company"
            type="text"
            placeholder="e.g. Acme Enterprise"
            {...register('company')}
            aria-invalid={Boolean(errors.company)}
            className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border rounded-[5px] focus:bg-white focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/40 focus:border-cygnusa-sky transition-all ${
              errors.company ? 'border-cygnusa-error' : 'border-cygnusa-border'
            }`}
          />
          {errors.company && (
            <span className="text-xs text-red-500 mt-1 block">
              {errors.company.message}
            </span>
          )}
        </div>
      </div>

<<<<<<< HEAD
      {/* Service Interested In */}
      <div>
        <label
          htmlFor="service"
          className="block text-xs font-semibold uppercase tracking-wider text-cygnusa-void mb-1.5 font-heading"
        >
          Service of Interest <span className="text-red-500">*</span>
        </label>
        <SearchableDropdown
          id="service"
          value={watch('service')}
          onChange={(val) => setValue('service', val, { shouldValidate: true })}
          options={serviceOptions}
          placeholder="Select options"
          searchPlaceholder="Search input"
          error={Boolean(errors.service)}
        />
        {errors.service && (
          <span className="text-xs text-red-500 mt-1 block">
            {errors.service.message}
=======
      {/* Grid: Service & Budget Range */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="service"
            className="block text-xs font-semibold uppercase tracking-wider text-cygnusa-void mb-1.5 font-heading"
          >
            Service of Interest <span className="text-cygnusa-error">*</span>
          </label>
          <select
            id="service"
            {...register('service')}
            aria-invalid={Boolean(errors.service)}
            className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border rounded-[5px] focus:bg-white focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/40 focus:border-cygnusa-sky transition-all text-cygnusa-void ${
              errors.service ? 'border-cygnusa-error' : 'border-cygnusa-border'
            }`}
          >
            <option value="">Select a capability...</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="General Strategic IT Inquiry">
              General Strategic IT Consulting
            </option>
          </select>
          {errors.service && (
            <span className="text-xs text-cygnusa-error mt-1 block">
              {errors.service.message}
            </span>
          )}
        </div>

        <div>
          <label
            htmlFor="budgetRange"
            className="block text-xs font-semibold uppercase tracking-wider text-cygnusa-void mb-1.5 font-heading"
          >
            Estimated Budget Range
          </label>
          <select
            id="budgetRange"
            {...register('budgetRange')}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-cygnusa-border rounded-[5px] focus:bg-white focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/40 focus:border-cygnusa-sky transition-all text-cygnusa-void"
          >
            <option value="">Select budget range (optional)...</option>
            {BUDGET_RANGES.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* File Attachment */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-cygnusa-void mb-1.5 font-heading">
          Project Brief / RFP Attachment (Optional)
        </label>
        <label className="flex items-center gap-2.5 px-3.5 py-2.5 bg-slate-50 border border-dashed border-cygnusa-border hover:border-cygnusa-sky rounded-[5px] cursor-pointer text-xs text-cygnusa-mist">
          <Upload className="w-4 h-4 text-cygnusa-sky shrink-0" />
          <span className="truncate">
            {attachment
              ? `${attachment.name} (${Math.round(attachment.size / 1024)} KB)`
              : 'Attach RFP, architecture PDF, or spec (.pdf, .doc, .docx)'}
>>>>>>> 3741fbdd6784259e404c5f18153f3805a047cd48
          </span>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            className="sr-only"
            onChange={(e) => setAttachment(e.target.files?.[0] || null)}
          />
        </label>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-wider text-cygnusa-void mb-1.5 font-heading"
        >
          Project Details / Challenges <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Briefly describe your technology requirements, current tech stack, or business goals..."
          {...register('message')}
          aria-invalid={Boolean(errors.message)}
          className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border rounded-[5px] focus:bg-white focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/40 focus:border-cygnusa-sky transition-all resize-none ${
            errors.message ? 'border-cygnusa-error' : 'border-cygnusa-border'
          }`}
        ></textarea>
        {errors.message && (
          <span className="text-xs text-red-500 mt-1 block">
            {errors.message.message}
          </span>
        )}
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white font-semibold shadow-sm"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing Consultation Request...
            </span>
          ) : (
            'Book a Consultation'
          )}
        </Button>
      </div>

      <p className="text-[11px] text-center text-cygnusa-mist">
        We respect your privacy. Non-Disclosure Agreements (NDAs) available prior to technical discussions.
      </p>
    </form>
  );
};
