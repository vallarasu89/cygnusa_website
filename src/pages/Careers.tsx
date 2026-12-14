import React, { useState } from 'react';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { JOB_OPENINGS, JobOpening } from '@/data/careers';
import { submitInquiry, SubmissionResult } from '@/lib/formSubmission';
import {
  MapPin,
  Briefcase,
  Clock,
  CheckCircle2,
  Upload,
  X,
  AlertCircle,
  Mail,
  PhoneCall,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const CULTURE_PILLARS = [
  { letter: 'C', title: 'Communicating honestly & directly' },
  { letter: 'Y', title: 'Young, agile & flexible in approach' },
  { letter: 'G', title: 'Giving, guiding & growing our people' },
  { letter: 'N', title: 'Never compromising on quality' },
  { letter: 'U', title: 'Unlearning & relearning to stay ahead' },
  { letter: 'S', title: 'Socially responsible in all actions' },
  { letter: 'A', title: 'Always striving for excellence' },
];

const DEPARTMENTS = [
  'All',
  'Software Engineering',
  'Cloud & DevOps',
  'Cybersecurity',
];

export const Careers: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState('All');
  const [applyingRole, setApplyingRole] = useState<JobOpening | null>(null);

  // Application form state
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const filteredJobs =
    selectedDept === 'All'
      ? JOB_OPENINGS
      : JOB_OPENINGS.filter((j) => j.department === selectedDept);

  const openApplicationModal = (job: JobOpening) => {
    setApplyingRole(job);
    setResult(null);
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingRole || !applicantName.trim() || !applicantEmail.trim()) return;

    setSubmitting(true);
    const res = await submitInquiry(
      `Career Application: ${applyingRole.title}`,
      {
        Role: applyingRole.title,
        Location: applyingRole.location,
        'Full Name': applicantName,
        Email: applicantEmail,
        Phone: applicantPhone || 'Not provided',
        'LinkedIn / Portfolio': portfolioUrl || 'Not provided',
        'Resume File': resumeFile ? `${resumeFile.name} (${Math.round(resumeFile.size / 1024)} KB)` : 'Not attached',
        'Cover Note': coverNote || 'None',
      },
      resumeFile
    );
    setResult(res);
    setSubmitting(false);
  };

  return (
    <>
      <SEO
        title="Careers & Company Culture"
        description="Explore open engineering, cloud, DevOps, and cybersecurity roles at CYGNUSA Technologies in Chennai and IIT Guwahati R&D Hub."
        canonical="https://www.cygnusa.in/careers"
      />

      <Breadcrumbs items={[{ label: 'Careers' }]} />

      {/* Hero */}
      <section className="bg-cygnusa-void text-white py-14 md:py-20 border-b border-slate-800">
        <Container>
          <div className="max-w-3xl space-y-4">
            <SectionEyebrow align="left" variant="dark">
              Careers &amp; Culture
            </SectionEyebrow>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold font-heading tracking-tight leading-tight">
              Engineer Enterprise Systems With Ownership
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
              At CYGNUSA Technologies, engineers work directly alongside senior architects and founders—solving real operational challenges across automotive, aviation, energy, and SaaS.
            </p>
          </div>
        </Container>
      </section>

      {/* Company Culture (C-Y-G-N-U-S-A) */}
      <section className="bg-white py-14 md:py-18 border-b border-cygnusa-border">
        <Container>
          <div className="max-w-2xl mb-8 space-y-2">
            <SectionEyebrow align="left">Our Culture</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-cygnusa-void">
              The CYGNUSA Values That Guide How We Work
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CULTURE_PILLARS.map((pillar) => (
              <div
                key={pillar.letter}
                className="bg-cygnusa-ether-slate border border-cygnusa-border rounded-xl p-5 flex items-start gap-3.5"
              >
                <span className="w-9 h-9 rounded-lg bg-cygnusa-cosmic text-white font-bold font-heading flex items-center justify-center shrink-0">
                  {pillar.letter}
                </span>
                <p className="text-xs sm:text-sm font-semibold font-heading text-cygnusa-void leading-snug pt-0.5">
                  {pillar.title}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Open Positions */}
      <section className="bg-cygnusa-ether/60 py-14 md:py-20 border-b border-cygnusa-border">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <SectionEyebrow align="left">Open Roles</SectionEyebrow>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-cygnusa-void">
                Current Opportunities ({filteredJobs.length})
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter jobs by department">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={selectedDept === dept}
                  onClick={() => setSelectedDept(dept)}
                  className={cn(
                    'px-3.5 py-2 rounded-[5px] text-xs font-semibold font-heading border transition-all',
                    selectedDept === dept
                      ? 'bg-cygnusa-cosmic text-white border-cygnusa-cosmic'
                      : 'bg-white text-cygnusa-void border-cygnusa-border hover:border-cygnusa-sky/60'
                  )}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {filteredJobs.map((job) => (
              <article
                key={job.id}
                className="bg-white rounded-xl border border-cygnusa-border p-6 sm:p-7 shadow-subtle hover:shadow-card transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-cygnusa-mist">
                      <span className="px-2.5 py-0.5 rounded-[5px] bg-cygnusa-ether text-cygnusa-cosmic font-semibold font-heading">
                        {job.department}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-cygnusa-sky" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-cygnusa-sky" />
                        {job.type}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-cygnusa-sky" />
                        {job.experience}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold font-heading text-cygnusa-void">
                      {job.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-cygnusa-mist leading-relaxed max-w-3xl">
                      {job.summary}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-void font-heading block mb-1.5">
                          Key Responsibilities
                        </span>
                        <ul className="space-y-1">
                          {job.responsibilities.map((r) => (
                            <li key={r} className="flex items-start gap-2 text-xs text-cygnusa-mist">
                              <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-green shrink-0 mt-0.5" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-void font-heading block mb-1.5">
                          Required Skills
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {job.requiredSkills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-[5px] bg-slate-100 border border-cygnusa-border text-[11px] font-medium text-cygnusa-void"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => openApplicationModal(job)}
                      className="px-5 py-2.5 rounded-[5px] bg-cygnusa-cosmic hover:bg-cygnusa-void text-white text-xs sm:text-sm font-semibold font-heading transition-colors"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Application Modal */}
      {applyingRole && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cygnusa-void/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          onClick={() => setApplyingRole(null)}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-cygnusa-border shadow-mega-menu p-6 sm:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-cygnusa-border pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-sky font-heading">
                  Apply for Position
                </span>
                <h3 id="apply-modal-title" className="text-lg font-bold font-heading text-cygnusa-void mt-0.5">
                  {applyingRole.title}
                </h3>
                <p className="text-xs text-cygnusa-mist mt-0.5">
                  {applyingRole.location} · {applyingRole.experience}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setApplyingRole(null)}
                aria-label="Close application form"
                className="p-1.5 rounded-md text-cygnusa-mist hover:text-cygnusa-void hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {result ? (
              <div className="space-y-4">
                <div
                  className={cn(
                    'p-4 rounded-lg border text-xs sm:text-sm flex items-start gap-2.5',
                    result.status === 'submitted'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                  )}
                >
                  {result.status === 'submitted' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <span>{result.message}</span>
                </div>
                {result.mailtoUrl && (
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={result.mailtoUrl}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[5px] bg-cygnusa-cosmic text-white text-xs font-semibold"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Email Application (Attach Resume)
                    </a>
                    {result.whatsappUrl && (
                      <a
                        href={result.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[5px] bg-emerald-600 text-white text-xs font-semibold"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        WhatsApp HR
                      </a>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-cygnusa-border rounded-[5px]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="Email Address *"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-cygnusa-border rounded-[5px]"
                  />
                  <input
                    type="tel"
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-cygnusa-border rounded-[5px]"
                  />
                </div>
                <input
                  type="url"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  placeholder="LinkedIn or GitHub URL"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-cygnusa-border rounded-[5px]"
                />
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-cygnusa-void mb-1.5 font-heading">
                    Resume (PDF / DOCX)
                  </label>
                  <label className="flex items-center gap-2.5 px-3.5 py-2.5 bg-slate-50 border border-dashed border-cygnusa-border hover:border-cygnusa-sky rounded-[5px] cursor-pointer text-xs text-cygnusa-mist">
                    <Upload className="w-4 h-4 text-cygnusa-sky shrink-0" />
                    <span className="truncate">
                      {resumeFile ? resumeFile.name : 'Choose resume file (.pdf, .doc, .docx)'}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="sr-only"
                      onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                    />
                  </label>
                </div>
                <textarea
                  rows={3}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Brief note about your relevant projects..."
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-cygnusa-border rounded-[5px] resize-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 rounded-[5px] bg-cygnusa-cosmic hover:bg-cygnusa-void text-white text-sm font-semibold font-heading transition-colors disabled:opacity-60"
                >
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
