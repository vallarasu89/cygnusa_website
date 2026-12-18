import React, { useEffect, useMemo, useState } from 'react';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { PageBanner } from '@/components/common/PageBanner';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import careersHeroImg from '@/assets/images/careers-hero.jpg';
import { fetchActiveJobOpenings, PublicJobOpening } from '@/lib/careersApi';
import {
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Search,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const CULTURE_VALUES = [
  'Communicating honestly',
  'Young and agile',
  'Giving, guiding, and growing our people',
  'Never compromising on quality',
  'Unlearning and relearning',
  'Socially responsible',
  'Always striving for excellence',
];

export const Careers: React.FC = () => {
  const [jobs, setJobs] = useState<PublicJobOpening[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedJobId, setExpandedJobId] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    void fetchActiveJobOpenings().then((items) => {
      if (!active) return;
      setJobs(items);
      if (items.length > 0) {
        setExpandedJobId(items[0].jobId);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const departments = useMemo(() => {
    const unique = Array.from(new Set(jobs.map((j) => j.department).filter(Boolean)));
    return ['All', ...unique];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesDept =
        selectedDepartment === 'All' || job.department === selectedDepartment;
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q) ||
        job.requiredSkills.some((s) => s.toLowerCase().includes(q));
      return matchesDept && matchesQuery;
    });
  }, [jobs, selectedDepartment, searchQuery]);

  return (
    <>
      <SEO
        title="Careers | CYGNUSA Technologies"
        description="Join the team building what's next at CYGNUSA Technologies."
        canonical="https://www.cygnusa.in/careers"
      />

      <Breadcrumbs items={[{ label: 'Careers' }]} />

      <PageBanner
        eyebrow="Careers at CYGNUSA"
        title="Join the team"
        highlight="building what's next."
        description="Our culture is built on communicating honestly, staying young and agile, giving, guiding, and growing our people, never compromising on quality, unlearning and relearning, being socially responsible, and always striving for excellence."
        image={careersHeroImg}
        imageAlt="CYGNUSA Engineering Culture"
        primaryCta={{ label: 'Get in Touch', href: '/contact' }}
        secondaryCta={{ label: 'About CYGNUSA', href: '/about' }}
      />

      <section className="bg-gradient-to-b from-white via-cygnusa-ether/60 to-white py-20 sm:py-24 lg:py-28">
        <Container className="space-y-12">
          <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CULTURE_VALUES.map((val, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 text-sm font-semibold font-heading text-cygnusa-void shadow-subtle hover:border-cygnusa-sky/50 hover:shadow-card hover:-translate-y-1 transition-all duration-200 text-center"
              >
                <span className="relative z-10">{val}</span>
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-cygnusa-sky scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
              </div>
            ))}
          </Reveal>

          {/* Open Positions */}
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <SectionEyebrow align="left">Open Roles</SectionEyebrow>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-cygnusa-void">
                  Open Positions
                </h2>
                <p className="text-sm text-cygnusa-mist font-sans">
                  Explore current opportunities across our engineering, cloud, and advisory teams.
                </p>
              </div>
              {!loading && jobs.length > 0 && (
                <div className="text-xs font-semibold uppercase tracking-wider text-cygnusa-cosmic bg-cygnusa-ether border border-cygnusa-border px-3.5 py-2 rounded-lg self-start md:self-auto">
                  {filteredJobs.length} {filteredJobs.length === 1 ? 'Position' : 'Positions'} Open
                </div>
              )}
            </div>

            {/* Filters */}
            {!loading && jobs.length > 0 && (
              <div className="bg-cygnusa-ether/50 p-4 rounded-xl border border-cygnusa-border flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {departments.map((dept) => (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => setSelectedDepartment(dept)}
                      className={cn(
                        'px-3.5 py-2 rounded-[5px] text-xs font-semibold font-heading transition-colors cursor-pointer',
                        selectedDepartment === dept
                          ? 'bg-cygnusa-cosmic text-white shadow-xs'
                          : 'bg-white border border-cygnusa-border text-cygnusa-void hover:border-cygnusa-sky',
                      )}
                    >
                      {dept}
                    </button>
                  ))}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 text-cygnusa-mist absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search roles, skills, location..."
                    aria-label="Search open positions"
                    className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm bg-white border border-cygnusa-border rounded-[5px] focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/40 focus:border-cygnusa-sky"
                  />
                </div>
              </div>
            )}

            {/* Job Cards */}
            {loading ? (
              <div className="rounded-2xl border border-cygnusa-border bg-white p-10 text-center text-sm text-cygnusa-mist">
                Loading open positions...
              </div>
            ) : filteredJobs.length > 0 ? (
              <div className="space-y-4">
                {filteredJobs.map((job) => {
                  const isExpanded = expandedJobId === job.jobId;
                  const applyHref = job.applyEmail
                    ? `mailto:${job.applyEmail}?subject=${encodeURIComponent(
                        `Application for ${job.title}`,
                      )}`
                    : '/contact';

                  return (
                    <article
                      key={job.jobId}
                      className="rounded-2xl border border-cygnusa-border bg-white shadow-subtle hover:shadow-card hover:border-cygnusa-sky/50 transition-all duration-200 overflow-hidden"
                    >
                      <div className="p-6 sm:p-7 space-y-4">
                        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                          <div className="space-y-2.5 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="px-2.5 py-1 rounded-[5px] bg-cygnusa-ether border border-cygnusa-border text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading">
                                {job.department}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs text-cygnusa-mist bg-slate-50 border border-cygnusa-border px-2.5 py-1 rounded-[5px]">
                                <Briefcase className="w-3.5 h-3.5 text-cygnusa-sky" />
                                {job.employmentType}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs text-cygnusa-mist bg-slate-50 border border-cygnusa-border px-2.5 py-1 rounded-[5px]">
                                <Clock className="w-3.5 h-3.5 text-cygnusa-sky" />
                                {job.experience}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs text-cygnusa-mist bg-slate-50 border border-cygnusa-border px-2.5 py-1 rounded-[5px]">
                                <MapPin className="w-3.5 h-3.5 text-cygnusa-sky" />
                                {job.location}
                              </span>
                              {job.salaryRange && (
                                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-[5px]">
                                  {job.salaryRange}
                                </span>
                              )}
                            </div>

                            <h3 className="text-lg sm:text-xl font-bold font-heading text-cygnusa-void">
                              {job.title}
                            </h3>

                            <p className="text-sm text-cygnusa-mist font-sans leading-relaxed max-w-3xl">
                              {job.summary}
                            </p>
                          </div>

                          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedJobId(isExpanded ? null : job.jobId)
                              }
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[5px] border border-cygnusa-border text-xs font-semibold text-cygnusa-void hover:border-cygnusa-sky hover:text-cygnusa-cosmic transition cursor-pointer"
                            >
                              <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                              <ChevronDown
                                className={cn(
                                  'w-4 h-4 transition-transform duration-200',
                                  isExpanded && 'rotate-180',
                                )}
                              />
                            </button>

                            {job.applyEmail ? (
                              <a
                                href={applyHref}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[5px] bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-xs sm:text-sm font-semibold transition shadow-sm"
                              >
                                <Mail className="w-3.5 h-3.5" />
                                <span>Apply Now</span>
                              </a>
                            ) : (
                              <Button href="/contact" variant="primary" size="md" withArrow>
                                Apply Now
                              </Button>
                            )}
                          </div>
                        </div>

                        {job.requiredSkills.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            {job.requiredSkills.map((skill, sIdx) => (
                              <span
                                key={sIdx}
                                className="px-2.5 py-1 rounded-[5px] bg-slate-50 border border-cygnusa-border text-xs font-medium text-cygnusa-cosmic"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {isExpanded && (
                        <div className="border-t border-cygnusa-border bg-cygnusa-ether/35 px-6 sm:px-7 py-5 space-y-3">
                          {job.responsibilities.length > 0 && (
                            <>
                              <h4 className="text-xs font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading">
                                Key Responsibilities
                              </h4>
                              <ul className="space-y-2">
                                {job.responsibilities.map((item, rIdx) => (
                                  <li
                                    key={rIdx}
                                    className="flex items-start gap-2.5 text-sm text-cygnusa-void"
                                  >
                                    <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </>
                          )}
                          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-cygnusa-mist border-t border-cygnusa-border/60">
                            <span>
                              Send your resume to{' '}
                              <a
                                href={`mailto:${job.applyEmail || 'sales@cygnusa.in'}`}
                                className="text-cygnusa-sky font-semibold hover:underline"
                              >
                                {job.applyEmail || 'sales@cygnusa.in'}
                              </a>
                            </span>
                            <Button href="/contact" variant="outline" size="sm" withArrow>
                              Contact Recruitment Team
                            </Button>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : (
              <Reveal className="rounded-2xl border border-cygnusa-border bg-white p-8 sm:p-10 shadow-subtle space-y-4">
                <h3 className="text-xl font-bold font-heading text-cygnusa-void">
                  {jobs.length === 0
                    ? 'No open positions right now'
                    : 'No positions match your search'}
                </h3>
                <p className="text-sm sm:text-base text-cygnusa-mist font-sans">
                  {jobs.length === 0 ? (
                    <>
                      No active open positions right now. Send your resume to{' '}
                      <a
                        href="mailto:sales@cygnusa.in"
                        className="text-cygnusa-sky font-semibold hover:underline"
                      >
                        sales@cygnusa.in
                      </a>
                      .
                    </>
                  ) : (
                    'Try clearing your search filter or selecting a different department.'
                  )}
                </p>
                <div className="pt-2 flex gap-3">
                  {jobs.length > 0 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="md"
                      onClick={() => {
                        setSelectedDepartment('All');
                        setSearchQuery('');
                      }}
                    >
                      Reset Filters
                    </Button>
                  )}
                  <Button href="/contact" variant="primary" size="md" withArrow>
                    Get in Touch
                  </Button>
                </div>
              </Reveal>
            )}
          </div>
        </Container>
      </section>

      <ContactCTASection />
    </>
  );
};
