import React, { useState } from 'react';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { submitInquiry, SubmissionResult } from '@/lib/formSubmission';
import {
  CheckCircle2,
  AlertCircle,
  Mail,
  PhoneCall,
  Layers,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const PROJECT_TYPES = [
  { id: 'Web Application', label: 'Enterprise Web App', desc: 'React, TypeScript & Node.js portal or SaaS' },
  { id: 'Mobile App', label: 'Mobile App (iOS & Android)', desc: 'React Native or Flutter cross-platform app' },
  { id: 'ERP / Internal Platform', label: 'ERP / Operations Platform', desc: 'Custom workflow, inventory, or PMS platform' },
  { id: 'PWA', label: 'Progressive Web App (PWA)', desc: 'Offline-capable field & operations web app' },
];

const FEATURE_OPTIONS = [
  'Role-Based Access Control (SSO / MFA)',
  'Cloud Architecture & CI/CD (AWS / Azure / GCP)',
  'Third-Party ERP / Payment / IoT API Integrations',
  'Real-Time Analytics & Reporting Dashboards',
  'Private Enterprise AI / RAG Document Automation',
  'ISO 27001 / Security Hardening & VAPT',
];

const COMPLEXITY_LEVELS = [
  { id: 'Focused MVP', desc: 'Core workflows, single user role, rapid launch' },
  { id: 'Standard Enterprise', desc: 'Multi-role portals, integrations, automated QA' },
  { id: 'Mission-Critical Multi-Region', desc: 'High availability, strict compliance, 24/7 SLA' },
];

const TIMELINE_OPTIONS = [
  '4 – 8 Weeks',
  '2 – 4 Months',
  '4 – 6+ Months',
  'Flexible / Advisory First',
];

export const ProjectEstimator: React.FC = () => {
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0].id);
  const [features, setFeatures] = useState<string[]>([
    FEATURE_OPTIONS[0],
    FEATURE_OPTIONS[1],
  ]);
  const [complexity, setComplexity] = useState(COMPLEXITY_LEVELS[1].id);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const toggleFeature = (feat: string) => {
    setFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;

    setSubmitting(true);
    const res = await submitInquiry(
      `Project Quotation Request: ${projectType}`,
      {
        'Full Name': fullName,
        'Business Email': email,
        Company: company || 'Not specified',
        'Project Type': projectType,
        Complexity: complexity,
        'Target Timeline': timeline,
        'Selected Features': features.length > 0 ? features.join('; ') : 'None selected',
        'Additional Notes': notes || 'None',
      }
    );
    setResult(res);
    setSubmitting(false);
  };

  return (
    <>
      <SEO
        title="Project Scope & Quotation Builder"
        description="Configure your Web, Mobile, ERP, or PWA requirements and request a tailored engineering quotation from CYGNUSA Technologies."
        canonical="https://www.cygnusa.in/estimate"
      />

      <Breadcrumbs items={[{ label: 'Project Estimator' }]} />

      <section className="bg-cygnusa-void text-white py-14 md:py-18 border-b border-slate-800">
        <Container>
          <div className="max-w-3xl space-y-4">
            <SectionEyebrow align="left" variant="dark">
              Request for Quotation (RFQ)
            </SectionEyebrow>
            <h1 className="text-3xl sm:text-[36px] lg:text-[42px] font-bold font-heading tracking-normal leading-[1.65]">
              Project Scope &amp; Quotation Builder
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
              CYGNUSA scopes enterprise engagements based on verified architecture requirements rather than generic automated pricing. Configure your parameters below to receive a tailored technical proposal.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-gradient-to-b from-white via-cygnusa-ether/60 to-white py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Configurator (8 cols) */}
            <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-6">
              {/* 1. Project Type */}
              <div className="bg-white rounded-2xl border border-cygnusa-border p-6 shadow-subtle space-y-4">
                <h2 className="text-base font-bold font-heading text-cygnusa-void flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cygnusa-sky" />
                  1. Select Project Type
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PROJECT_TYPES.map((pt) => (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => setProjectType(pt.id)}
                      className={cn(
                        'text-left p-4 rounded-lg border transition-all',
                        projectType === pt.id
                          ? 'border-cygnusa-cosmic bg-cygnusa-ether/70 shadow-subtle'
                          : 'border-cygnusa-border bg-white hover:border-cygnusa-sky/60'
                      )}
                    >
                      <div className="text-sm font-bold font-heading text-cygnusa-void">
                        {pt.label}
                      </div>
                      <div className="text-xs text-cygnusa-mist mt-1">{pt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Required Features */}
              <div className="bg-white rounded-2xl border border-cygnusa-border p-6 shadow-subtle space-y-4">
                <h2 className="text-base font-bold font-heading text-cygnusa-void flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-cygnusa-sky" />
                  2. Required Capabilities &amp; Modules
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FEATURE_OPTIONS.map((feat) => {
                    const checked = features.includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        onClick={() => toggleFeature(feat)}
                        className={cn(
                          'flex items-start gap-2.5 text-left p-3.5 rounded-lg border text-xs sm:text-sm transition-all',
                          checked
                            ? 'border-cygnusa-cosmic bg-cygnusa-ether/70 text-cygnusa-void font-medium'
                            : 'border-cygnusa-border bg-white text-cygnusa-mist hover:border-cygnusa-sky/60'
                        )}
                      >
                        <CheckCircle2
                          className={cn(
                            'w-4 h-4 shrink-0 mt-0.5',
                            checked ? 'text-cygnusa-sky' : 'text-slate-300'
                          )}
                        />
                        <span>{feat}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Complexity & Timeline */}
              <div className="bg-white rounded-2xl border border-cygnusa-border p-6 shadow-subtle space-y-5">
                <h2 className="text-base font-bold font-heading text-cygnusa-void flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cygnusa-sky" />
                  3. Complexity &amp; Target Timeline
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {COMPLEXITY_LEVELS.map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setComplexity(lvl.id)}
                      className={cn(
                        'text-left p-3.5 rounded-lg border transition-all',
                        complexity === lvl.id
                          ? 'border-cygnusa-cosmic bg-cygnusa-ether/70'
                          : 'border-cygnusa-border bg-white hover:border-cygnusa-sky/60'
                      )}
                    >
                      <div className="text-xs font-bold font-heading text-cygnusa-void">
                        {lvl.id}
                      </div>
                      <div className="text-[11px] text-cygnusa-mist mt-1">{lvl.desc}</div>
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {TIMELINE_OPTIONS.map((tl) => (
                    <button
                      key={tl}
                      type="button"
                      onClick={() => setTimeline(tl)}
                      className={cn(
                        'px-3.5 py-2 rounded-[5px] text-xs font-semibold font-heading border transition-all',
                        timeline === tl
                          ? 'bg-cygnusa-cosmic text-white border-cygnusa-cosmic'
                          : 'bg-slate-50 text-cygnusa-void border-cygnusa-border hover:border-cygnusa-sky/60'
                      )}
                    >
                      {tl}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Contact Details */}
              <div className="bg-white rounded-2xl border border-cygnusa-border p-6 shadow-subtle space-y-4">
                <h2 className="text-base font-bold font-heading text-cygnusa-void">
                  4. Your Contact Details
                </h2>

                {result && (
                  <div
                    className={cn(
                      'p-4 rounded-lg border text-xs sm:text-sm space-y-3',
                      result.status === 'submitted'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    )}
                  >
                    <div className="flex items-start gap-2.5">
                      {result.status === 'submitted' ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      )}
                      <span>{result.message}</span>
                    </div>
                    {result.mailtoUrl && (
                      <div className="flex flex-wrap gap-3 pt-1">
                        <a
                          href={result.mailtoUrl}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-[5px] bg-cygnusa-cosmic text-white text-xs font-semibold"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          Send RFQ via Email
                        </a>
                        {result.whatsappUrl && (
                          <a
                            href={result.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-[5px] bg-emerald-600 text-white text-xs font-semibold"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            Send RFQ via WhatsApp
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name *"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-cygnusa-border rounded-[5px]"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Business Email *"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-cygnusa-border rounded-[5px]"
                  />
                </div>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company / Organization"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-cygnusa-border rounded-[5px]"
                />
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any specific integrations, compliance requirements, or goals..."
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-cygnusa-border rounded-[5px] resize-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 rounded-[5px] bg-cygnusa-cosmic hover:bg-cygnusa-void text-white text-sm font-semibold font-heading transition-colors disabled:opacity-60"
                >
                  {submitting ? 'Preparing RFQ...' : 'Request Tailored Quotation'}
                </button>
              </div>
            </form>

            {/* Right Live Scope Summary (4 cols) */}
            <aside className="lg:col-span-4 bg-white rounded-2xl border border-cygnusa-border p-6 shadow-card sticky top-24 space-y-5">
              <div className="border-b border-cygnusa-border pb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading">
                  Live Scope Summary
                </span>
                <h3 className="text-lg font-bold font-heading text-cygnusa-void mt-1">
                  Your Configuration
                </h3>
              </div>

              <dl className="space-y-3 text-xs">
                <div>
                  <dt className="text-cygnusa-mist">Project Type</dt>
                  <dd className="font-semibold text-cygnusa-void mt-0.5">{projectType}</dd>
                </div>
                <div>
                  <dt className="text-cygnusa-mist">Complexity Tier</dt>
                  <dd className="font-semibold text-cygnusa-void mt-0.5">{complexity}</dd>
                </div>
                <div>
                  <dt className="text-cygnusa-mist">Target Timeline</dt>
                  <dd className="font-semibold text-cygnusa-void mt-0.5">{timeline}</dd>
                </div>
                <div>
                  <dt className="text-cygnusa-mist">Selected Modules ({features.length})</dt>
                  <dd className="mt-1 space-y-1">
                    {features.length > 0 ? (
                      features.map((f) => (
                        <div key={f} className="text-cygnusa-void flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-green shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </div>
                      ))
                    ) : (
                      <span className="text-slate-400">No modules selected</span>
                    )}
                  </dd>
                </div>
              </dl>

              <div className="p-3.5 rounded-lg bg-cygnusa-ether border border-cygnusa-border text-[11px] text-cygnusa-void leading-relaxed">
                A senior CYGNUSA architect will review your scope and provide a milestone-based proposal within 1 business day.
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
};
