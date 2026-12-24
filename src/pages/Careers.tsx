import React, { useEffect, useMemo, useState } from 'react';
import { SEO } from '@/seo/SEO';
import { getJobPostingSchema } from '@/seo/schema';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { PageBanner } from '@/components/common/PageBanner';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import careersHeroImg from '@/assets/images/careers-hero.webp';
import whyEngineeringImg from '@/assets/images/about-phase-build.webp';
import whyGlobalImg from '@/assets/images/about-global-footprint.webp';
import whyMentorshipImg from '@/assets/images/featured-engineering-talent.webp';
import whyCertsImg from '@/assets/images/featured-delivery-governance.webp';
import { fetchActiveJobOpenings, PublicJobOpening } from '@/lib/careersApi';
import {
  Award,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  Globe,
  Mail,
  MapPin,
  Rocket,
  Search,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const WHY_JOIN_CARDS = [
  {
    icon: Rocket,
    image: whyEngineeringImg,
    title: 'High-Impact Engineering',
    description:
      'Architect and ship mission-critical cloud, AI, and cybersecurity platforms rather than repetitive maintenance.',
  },
  {
    icon: Globe,
    image: whyGlobalImg,
    title: 'Global Enterprise Exposure',
    description:
      'Collaborate directly with enterprise clients across India, APAC, the Middle East, and Africa.',
  },
  {
    icon: Sparkles,
    image: whyMentorshipImg,
    title: 'Ownership & Mentorship',
    description:
      'Work in a flat, agile structure with direct mentorship from principal architects and Virtual CTOs.',
  },
  {
    icon: Award,
    image: whyCertsImg,
    title: 'Sponsored Certifications',
    description:
      'Continuous learning stipends and sponsorship for AWS, Azure, ISO 27001, and security credentials.',
  },
];

const HIRING_STEPS = [
  {
    step: '01',
    title: 'Application Review',
    description: 'Our talent team reviews your profile and portfolio within 48 hours.',
  },
  {
    step: '02',
    title: 'Technical Discussion',
    description: 'A practical conversation with an engineering lead or practice head—no trick puzzles.',
  },
  {
    step: '03',
    title: 'Architecture & Case Round',
    description: 'Deep dive into real-world problem solving relevant to your domain.',
  },
  {
    step: '04',
    title: 'Leadership & Offer',
    description: 'Culture alignment chat with leadership followed by a transparent offer.',
  },
];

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
        structuredData={
          jobs.length > 0
            ? jobs.map((job) =>
                getJobPostingSchema({
                  title: job.title,
                  description: job.summary,
                  location: job.location,
                  employmentType: job.employmentType,
                })
              )
            : undefined
        }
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
          <Reveal className="grid grid-cols-1 sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-2.5 sm:gap-3.5">
            {CULTURE_VALUES.map((val, idx) => (
              <div
                key={idx}
                className="group w-full sm:w-auto inline-flex items-center gap-2.5 rounded-full border border-cygnusa-border bg-white px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold font-heading text-cygnusa-void shadow-subtle hover:border-cygnusa-sky hover:bg-cygnusa-ether/40 hover:-translate-y-0.5 hover:shadow-card transition-all duration-200"
              >
                <span className="shrink-0 w-6 h-6 rounded-full bg-cygnusa-sky/10 text-cygnusa-sky text-[11px] font-bold flex items-center justify-center group-hover:bg-cygnusa-sky group-hover:text-white transition-colors">
                  0{idx + 1}
                </span>
                <span>{val}</span>
              </div>
            ))}
          </Reveal>

          {/* Open Positions */}
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <SectionEyebrow align="left">Open Roles</SectionEyebrow>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-cygnusa-void">
                  Open <span className="text-cygnusa-sky">Positions</span>
                </h2>
                <p className="text-sm text-cygnusa-mist font-sans">
                  Explore current opportunities across our engineering, cloud, and advisory teams.
                </p>
              </div>
              {!loading && jobs.length > 0 && (
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white bg-cygnusa-void px-4 py-2 rounded-full shadow-sm self-start md:self-auto">
                  <span className="w-2 h-2 rounded-full bg-cygnusa-sky animate-pulse" />
                  {filteredJobs.length} {filteredJobs.length === 1 ? 'Position' : 'Positions'} Open
                </div>
              )}
            </div>

            {/* Filters */}
            {!loading && jobs.length > 0 && (
              <div className="bg-white/90 backdrop-blur-sm p-4 sm:p-5 rounded-2xl border border-cygnusa-border shadow-subtle flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {departments.map((dept) => (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => setSelectedDepartment(dept)}
                      className={cn(
                        'px-4 py-2 rounded-full text-xs font-semibold font-heading transition-all duration-200 cursor-pointer',
                        selectedDepartment === dept
                          ? 'bg-cygnusa-sky text-white shadow-sm shadow-cygnusa-sky/25'
                          : 'bg-cygnusa-ether/70 border border-cygnusa-border text-cygnusa-void hover:border-cygnusa-sky hover:bg-white',
                      )}
                    >
                      {dept}
                    </button>
                  ))}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 text-cygnusa-mist absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search roles, skills, location..."
                    aria-label="Search open positions"
                    className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-cygnusa-ether/40 border border-cygnusa-border rounded-full focus:bg-white focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/40 focus:border-cygnusa-sky transition-colors"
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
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
                      className="group relative flex flex-col justify-between rounded-2xl border border-cygnusa-border bg-white shadow-subtle hover:shadow-card-hover hover:-translate-y-1 hover:border-cygnusa-sky/50 transition-all duration-300 overflow-hidden"
                    >
                      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cygnusa-sky via-cygnusa-cosmic to-cygnusa-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                      {/* Soft Ether Card Header */}
                      <div className="bg-gradient-to-r from-cygnusa-ether via-sky-50/70 to-white border-b border-cygnusa-border/70 px-6 py-5 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-3 py-0.5 rounded-full bg-white border border-cygnusa-border text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading shadow-2xs">
                            {job.department}
                          </span>
                          {job.salaryRange && (
                            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                              {job.salaryRange}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors">
                          {job.title}
                        </h3>
                      </div>

                      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs text-cygnusa-mist bg-cygnusa-ether/70 border border-cygnusa-border px-3 py-1 rounded-full">
                              <Briefcase className="w-3.5 h-3.5 text-cygnusa-sky" />
                              {job.employmentType}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs text-cygnusa-mist bg-cygnusa-ether/70 border border-cygnusa-border px-3 py-1 rounded-full">
                              <Clock className="w-3.5 h-3.5 text-cygnusa-sky" />
                              {job.experience}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs text-cygnusa-mist bg-cygnusa-ether/70 border border-cygnusa-border px-3 py-1 rounded-full">
                              <MapPin className="w-3.5 h-3.5 text-cygnusa-sky" />
                              {job.location}
                            </span>
                          </div>

                          <p className="text-sm text-cygnusa-mist font-sans leading-relaxed">
                            {job.summary}
                          </p>
                        </div>

                        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">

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

      {/* Why Work With Us */}
      <section className="bg-white py-16 sm:py-20 border-t border-cygnusa-border">
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-12 space-y-2.5">
            <SectionEyebrow>Life at CYGNUSA</SectionEyebrow>
            <h2 className="text-2xl sm:text-[36px] font-bold font-heading text-cygnusa-void tracking-normal">
              Why Build Your Career <span className="text-cygnusa-sky">With Us</span>
            </h2>
            <p className="text-sm text-cygnusa-mist font-sans">
              We combine startup agility with enterprise-grade engineering standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_JOIN_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal
                  key={card.title}
                  delay={idx * 0.06}
                  className="group rounded-2xl border border-cygnusa-border bg-white overflow-hidden shadow-subtle hover:shadow-card-hover hover:-translate-y-1 hover:border-cygnusa-sky/50 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-36 overflow-hidden bg-slate-900">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-void/60 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 w-9 h-9 rounded-lg bg-white/95 text-cygnusa-sky flex items-center justify-center shadow-sm">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-5 space-y-2 flex-1">
                    <h3 className="text-base font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Hiring Process */}
      <section className="bg-cygnusa-ether/50 py-16 sm:py-20 border-t border-cygnusa-border">
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-12 space-y-2.5">
            <SectionEyebrow>How We Hire</SectionEyebrow>
            <h2 className="text-2xl sm:text-[36px] font-bold font-heading text-cygnusa-void tracking-normal">
              A Transparent <span className="text-cygnusa-sky">4-Step Process</span>
            </h2>
            <p className="text-sm text-cygnusa-mist font-sans">
              Respectful of your time, focused on real-world skills and mutual fit.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIRING_STEPS.map((item, idx) => (
              <Reveal
                key={item.step}
                delay={idx * 0.07}
                className="rounded-2xl border border-cygnusa-border bg-white p-6 space-y-3 shadow-subtle hover:shadow-card-hover hover:-translate-y-1 hover:border-cygnusa-sky/50 transition-all duration-300"
              >
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-cygnusa-void text-sky-300 text-xs font-bold font-heading">
                  Step {item.step}
                </span>
                <h3 className="text-base font-bold font-heading text-cygnusa-void">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>

          {/* General Talent Network CTA */}
          <Reveal className="mt-12 rounded-2xl border border-cygnusa-border bg-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-subtle">
            <div className="space-y-1.5">
              <h3 className="text-lg sm:text-xl font-bold font-heading text-cygnusa-void">
                Don&apos;t see a role that fits?
              </h3>
              <p className="text-sm text-cygnusa-mist font-sans">
                Send us your resume anyway—we&apos;re always looking for exceptional engineers, architects, and consultants.
              </p>
            </div>
            <Button
              href="mailto:careers@cygnusa.in?subject=General%20Application%20-%20CYGNUSA%20Careers"
              variant="primary"
              size="md"
              withArrow
              className="shrink-0 bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white"
            >
              Join Talent Network
            </Button>
          </Reveal>
        </Container>
      </section>

      <ContactCTASection />
    </>
  );
};
