import React, { useState, useEffect, useRef } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { getServiceSchema } from '@/seo/schema';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { SERVICES } from '@/data/services';
import { CASE_STUDIES } from '@/data/caseStudies';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { EditorialCaseCard } from '@/components/common/EditorialCaseCard';
import { Reveal } from '@/components/common/Reveal';
import { cn } from '@/lib/utils';

interface ServiceVspConfig {
  heroKicker: string;
  stats: { value: string; label: string }[];
  faqs: { q: string; a: string }[];
  tiers: {
    name: string;
    subtitle: string;
    highlight?: boolean;
    specs: string[];
  }[];
}

const SERVICE_VSP_CONFIG: Record<string, ServiceVspConfig> = {
  'virtual-cto': {
    heroKicker: 'Strategic Executive Advisory',
    stats: [
      { value: '60%', label: 'Executive cost savings vs. full-time CTO hire' },
      { value: '40%', label: 'Average reduction in redundant cloud & SaaS spend' },
      { value: '99.9%', label: 'Production availability across governed architectures' },
    ],
    tiers: [
      {
        name: 'Advisory Retainer',
        subtitle: 'For seed & Series-A leadership teams',
        specs: [
          '10–15 hrs/month fractional CTO access',
          'Quarterly technology & budget roadmap',
          'Vendor contract & SaaS license audit',
          'Monthly executive board reporting',
        ],
      },
      {
        name: 'Growth CTO',
        subtitle: 'For scaling mid-market enterprises',
        highlight: true,
        specs: [
          '25–40 hrs/month embedded leadership',
          'Multi-cloud & microservices governance',
          'ISO 27001 / SOC 2 readiness oversight',
          'Engineering hiring & sprint KPI alignment',
        ],
      },
      {
        name: 'Enterprise Transformation',
        subtitle: 'For complex multi-region modernisation',
        specs: [
          'Dedicated principal architect + CTO pod',
          'M&A technical due diligence & integration',
          'Full FinOps & AI adoption governance',
          '24/7 NOC & incident escalation oversight',
        ],
      },
    ],
    faqs: [
      {
        q: 'What organizations benefit from a Virtual CTO?',
        a: 'Fast-growing SMBs, funded startups, and mid-market enterprises that need senior architectural leadership, vendor governance, and board-level tech strategy without $250k+ full-time executive overhead.',
      },
      {
        q: 'How is CYGNUSA Virtual CTO different from traditional consulting?',
        a: 'We do not hand over static slide decks. Our fractional CTOs embed into your leadership team and are backed by in-house cloud, security, and software engineering pods ready to execute.',
      },
      {
        q: 'Are your technology recommendations vendor-neutral?',
        a: 'Yes, 100%. Our advisory is completely independent of software reseller quotas or proprietary hardware lock-in.',
      },
      {
        q: 'How quickly can a Virtual CTO engagement start?',
        a: 'We initiate our 360° Tech & Architecture Audit within 5 business days of kickoff and deliver an actionable 12-month roadmap in the first 30 days.',
      },
    ],
  },
  'managed-it-cloud': {
    heroKicker: '24/7 Cloud & NOC Operations',
    stats: [
      { value: '99.9%', label: 'Guaranteed infrastructure uptime SLA' },
      { value: '35%', label: 'Average monthly cloud spend reduction via FinOps' },
      { value: '15 min', label: 'Critical severity-1 incident response time' },
    ],
    tiers: [
      {
        name: 'Core Monitoring',
        subtitle: '24/7 observability & alerting',
        specs: [
          '24/7/365 NOC telemetry & uptime checks',
          'Automated daily immutable backups',
          'Monthly patch & OS security updates',
          'Standard business-hours escalation',
        ],
      },
      {
        name: 'Managed Cloud Pro',
        subtitle: 'Full multi-cloud SLA & FinOps',
        highlight: true,
        specs: [
          'AWS, Azure & GCP unified management',
          '99.9% uptime SLA with 15-min response',
          'Quarterly FinOps cost rightsizing',
          'Tested multi-region disaster recovery',
        ],
      },
      {
        name: 'Enterprise Resilient',
        subtitle: 'Mission-critical zero-downtime ops',
        specs: [
          'Dedicated SRE & Kubernetes pod',
          'Active-active failover architecture',
          'ISO 20000-1 & ISO 27001 audit evidence',
          'Custom compliance & SIEM integration',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which cloud providers do you manage?',
        a: 'We manage single-cloud, multi-cloud, and hybrid environments across AWS, Microsoft Azure, Google Cloud Platform, and on-premise infrastructure.',
      },
      {
        q: 'How do you reduce monthly cloud bills?',
        a: 'Our FinOps engineers audit idle compute, rightsize instances, optimize storage tiers, and implement reserved/spot capacity strategies—typically saving 25–40%.',
      },
      {
        q: 'What happens during a critical outage?',
        a: 'Our 24/7/365 NOC receives real-time telemetry alerts and initiates automated runbooks and senior SRE escalation within 15 minutes.',
      },
      {
        q: 'Do we retain full root and account ownership?',
        a: 'Always. All cloud accounts, IAM roles, and Terraform infrastructure-as-code repositories remain 100% under your company ownership.',
      },
    ],
  },
};

const DEFAULT_VSP_CONFIG: ServiceVspConfig = {
  heroKicker: 'Enterprise Practice',
  stats: [
    { value: '99.9%', label: 'Production reliability & SLA commitment' },
    { value: '40%', label: 'Average operational efficiency improvement' },
    { value: '100%', label: 'ISO 27001 aligned delivery & code ownership' },
  ],
  tiers: [
    {
      name: 'Discovery & Audit',
      subtitle: 'Rapid assessment & blueprint',
      specs: [
        'Comprehensive architecture & risk audit',
        'Prioritized 90-day execution roadmap',
        'Security & compliance gap analysis',
        'Fixed-scope deliverable documentation',
      ],
    },
    {
      name: 'Dedicated Delivery',
      subtitle: 'End-to-end engineering & governance',
      highlight: true,
      specs: [
        'Dedicated senior CYGNUSA delivery pod',
        'Bi-weekly agile sprint demonstrations',
        'Automated CI/CD & QA test coverage',
        'Direct Slack, Jira & GitHub integration',
      ],
    },
    {
      name: 'Managed Scale',
      subtitle: 'Long-term 24/7 operations & optimization',
      specs: [
        '24/7 monitoring & SLA-backed support',
        'Continuous performance & cost tuning',
        'Ongoing security patching & audits',
        'Quarterly executive KPI reviews',
      ],
    },
  ],
  faqs: [
    {
      q: 'How does CYGNUSA structure project engagements?',
      a: 'We offer flexible engagement models including fixed-scope discovery audits, dedicated agile sprint pods, and ongoing SLA-backed managed services.',
    },
    {
      q: 'How do you ensure security and compliance?',
      a: 'All delivery follows ISO/IEC 27001:2022 controls, zero-trust access principles, and encrypted CI/CD pipelines.',
    },
    {
      q: 'Will our internal team own the code and IP?',
      a: 'Yes, 100%. Every line of code, documentation, and infrastructure template is committed directly to your repositories with full IP ownership.',
    },
    {
      q: 'How soon can we get started?',
      a: 'Following an initial technical discovery call, we can assemble your tailored delivery team and begin onboarding within 5 to 7 business days.',
    },
  ],
};

export const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [activeTab, setActiveTab] = useState<number>(0);

  useEffect(() => {
    setActiveTab(0);
  }, [slug]);

  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const config = SERVICE_VSP_CONFIG[service.slug] || DEFAULT_VSP_CONFIG;

  const serviceSchema = getServiceSchema(
    service.title,
    service.shortDescription,
    `https://www.cygnusa.in/services/${service.slug}`
  );

  const relatedCases = CASE_STUDIES.filter((cs) =>
    service.relatedCaseStudySlugs.includes(cs.slug)
  );

  // 4-column "Run on just one" value strip
  const fourPillars = service.ourApproach.slice(0, 4).map((item, idx) => {
    const [title, desc] = item.includes(':')
      ? item.split(/:(.+)/)
      : [`Pillar 0${idx + 1}`, item];
    const icons = [Layers, Zap, ShieldCheck, Award];
    return {
      title: title.trim(),
      description: (desc || item).trim(),
      Icon: icons[idx % icons.length],
    };
  });

  // Interactive tabs for "The power of a unified practice"
  const platformTabs = service.keyCapabilities.slice(0, 4).map((cap, idx) => ({
    label: cap.split('&')[0].split('(')[0].trim(),
    fullTitle: cap,
    description:
      service.benefits[idx] ||
      service.businessChallenges[idx] ||
      service.shortDescription,
    challengeSolved: service.businessChallenges[idx] || service.shortDescription,
    image:
      idx === 0
        ? service.imageUrl
        : idx === 1
        ? service.diagramUrl
        : service.heroImage,
  }));

  return (
    <>
      <SEO
        title={`${service.title} | ${service.category} | CYGNUSA Technologies`}
        description={service.heroSummary}
        canonical={`https://www.cygnusa.in/services/${service.slug}`}
        structuredData={serviceSchema}
      />

      <Breadcrumbs
        items={[
          { label: 'Services', href: '/services' },
          { label: service.title },
        ]}
      />

      {/* ===================================================================== */}
      {/* 1. VSP ONE BLOCK HERO: Dark High-Impact Product/Service Banner        */}
      {/* ===================================================================== */}
      <section className="relative bg-cygnusa-void text-white py-16 md:py-24 border-b border-slate-800 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url(${service.heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cygnusa-void via-cygnusa-void/95 to-cygnusa-cosmic/70 pointer-events-none" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-7 text-center lg:text-left space-y-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-cygnusa-gold font-heading block">
                {service.category} · {config.heroKicker}
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-[46px] font-bold font-heading text-white tracking-tight leading-[1.12]">
                {service.title}
              </h1>

              <p className="text-lg sm:text-xl font-medium text-sky-200 font-heading">
                {service.tagline}
              </p>

              <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {service.heroSummary}
              </p>

              <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  withArrow
                  className="w-full sm:w-auto justify-center bg-cygnusa-gold hover:bg-amber-400 text-cygnusa-void px-7 py-3 text-sm font-bold shadow-md"
                >
                  Book a Free Consultation
                </Button>
                <Button
                  href="#portfolio"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto justify-center border-white/30 bg-transparent text-white hover:bg-white hover:text-cygnusa-void px-6 py-3 text-sm font-semibold"
                >
                  Compare Engagement Tiers
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-white/15 shadow-2xl bg-slate-900 aspect-[16/10]">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 2. "RUN ON JUST ONE" — 4-COLUMN VALUE PILLAR STRIP (Pure White)       */}
      {/* ===================================================================== */}
      <section className="bg-white py-16 md:py-24 border-b border-cygnusa-border">
        <Container>
          <Reveal className="max-w-2xl mx-auto text-center mb-14 space-y-3">
            <SectionEyebrow>Unified Methodology</SectionEyebrow>
            <h2 className="text-2xl sm:text-[28px] lg:text-3xl font-bold font-heading text-cygnusa-void tracking-tight">
              Built for reliability, speed, and scale
            </h2>
            <p className="text-sm text-cygnusa-mist font-sans">
              Four foundational pillars powering every CYGNUSA {service.title} engagement.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {fourPillars.map((pillar, idx) => {
              const PillarIcon = pillar.Icon;
              return (
                <Reveal
                  key={idx}
                  delay={idx * 0.08}
                  className="group relative overflow-hidden rounded-2xl border border-cygnusa-border bg-white p-5 sm:p-6 shadow-subtle hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 space-y-3 text-center sm:text-left"
                >
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cygnusa-sky/80 via-cygnusa-cosmic/80 to-cygnusa-gold/80 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                  <div className="w-10 h-10 rounded-xl bg-cygnusa-cosmic text-white flex items-center justify-center shadow-xs mx-auto sm:mx-0">
                    <PillarIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold font-heading text-cygnusa-cosmic leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed">
                    {pillar.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 3. INTERACTIVE TABBED PLATFORM SPOTLIGHT (Ether White #F0F9FF)        */}
      {/* ===================================================================== */}
      <section className="bg-cygnusa-ether py-16 md:py-24 border-b border-cygnusa-border">
        <Container>
          <Reveal className="max-w-2xl mx-auto text-center mb-12 space-y-3">
            <SectionEyebrow>The Power of One Partner</SectionEyebrow>
            <h2 className="text-2xl sm:text-[28px] lg:text-3xl font-bold font-heading text-cygnusa-void tracking-tight">
              Modernize mission-critical operations
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Vertical Interactive Selector Cards */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {platformTabs.map((tab, idx) => {
                const isActive = activeTab === idx;
                return (
                  <Reveal key={idx} delay={idx * 0.06}>
                    <button
                      type="button"
                      onClick={() => setActiveTab(idx)}
                      className={cn(
                        'w-full text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-start gap-4',
                        isActive
                          ? 'bg-white border-cygnusa-sky shadow-card ring-1 ring-cygnusa-sky/20'
                          : 'bg-white/60 border-cygnusa-border hover:bg-white hover:border-cygnusa-cosmic/40'
                      )}
                    >
                      <span
                        className={cn(
                          'w-9 h-9 rounded-full text-xs font-bold font-heading flex items-center justify-center shrink-0 transition-colors',
                          isActive
                            ? 'bg-cygnusa-sky text-white'
                            : 'bg-cygnusa-ether text-cygnusa-cosmic border border-cygnusa-border'
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <div className="space-y-1">
                        <span className="text-sm sm:text-base font-bold font-heading text-cygnusa-void block">
                          {tab.label}
                        </span>
                        <p className="text-xs text-cygnusa-mist font-sans line-clamp-2">
                          {tab.fullTitle}
                        </p>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {/* Right: Dark Cosmic Spotlight Card */}
            <Reveal delay={0.12} className="lg:col-span-7">
              <div className="h-full bg-cygnusa-void text-white rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col justify-between">
                <div className="relative h-52 sm:h-60 bg-slate-900 overflow-hidden">
                  <img
                    src={platformTabs[activeTab].image}
                    alt={platformTabs[activeTab].fullTitle}
                    className="w-full h-full object-cover opacity-85 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-void via-cygnusa-void/40 to-transparent" />
                  <span className="absolute bottom-4 left-6 px-3.5 py-1 rounded-full bg-cygnusa-gold text-cygnusa-void text-[11px] font-bold uppercase tracking-wider font-heading">
                    0{activeTab + 1} · Core Capability
                  </span>
                </div>

                <div className="p-5 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-white leading-snug">
                      {platformTabs[activeTab].fullTitle}
                    </h3>
                    <p className="text-sm text-slate-300 font-sans leading-relaxed">
                      {platformTabs[activeTab].description}
                    </p>

                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-cygnusa-gold font-heading block">
                        Challenge Addressed
                      </span>
                      <p className="text-xs sm:text-sm text-slate-200 font-sans">
                        {platformTabs[activeTab].challengeSolved}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-center sm:justify-start">
                    <Button
                      href="/contact"
                      variant="primary"
                      size="md"
                      withArrow
                      className="w-full sm:w-auto justify-center bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white"
                    >
                      Schedule a technical walkthrough
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 4. PORTFOLIO & ENGAGEMENT TIERS COMPARISON (Pure White)               */}
      {/* ===================================================================== */}
      <section id="portfolio" className="bg-white py-16 md:py-24 border-b border-cygnusa-border scroll-mt-24">
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-12 space-y-3">
            <SectionEyebrow>Engagement Portfolio</SectionEyebrow>
            <h2 className="text-2xl sm:text-[28px] lg:text-3xl font-bold font-heading text-cygnusa-void tracking-tight">
              {service.title} Engagement Models
            </h2>
            <p className="text-sm text-cygnusa-mist font-sans">
              Flexible delivery tiers calibrated to your operational scale and internal team maturity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.tiers.map((tier, idx) => (
              <Reveal
                key={idx}
                delay={idx * 0.08}
                className={cn(
                  'group relative overflow-hidden rounded-2xl border p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl',
                  tier.highlight
                    ? 'bg-cygnusa-cosmic text-white border-cygnusa-cosmic shadow-xl'
                    : 'bg-white text-cygnusa-void border-cygnusa-border shadow-subtle'
                )}
              >
                <div
                  className={cn(
                    'absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-cygnusa-sky/80 via-cygnusa-gold/80 to-cygnusa-sky/80 transition-transform duration-300 origin-left',
                    tier.highlight ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  )}
                />
                <div className="space-y-4">
                  <div className="space-y-1">
                    {tier.highlight && (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-gold font-heading block">
                        Recommended Tier
                      </span>
                    )}
                    <h3 className="text-lg font-bold font-heading">
                      {tier.name}
                    </h3>
                    <p
                      className={cn(
                        'text-xs font-sans',
                        tier.highlight ? 'text-sky-100' : 'text-cygnusa-mist'
                      )}
                    >
                      {tier.subtitle}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-3 border-t border-current/10">
                    {tier.specs.map((spec, sIdx) => (
                      <li
                        key={sIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm font-sans"
                      >
                        <Check
                          className={cn(
                            'w-4 h-4 shrink-0 mt-0.5',
                            tier.highlight ? 'text-cygnusa-gold' : 'text-cygnusa-green'
                          )}
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-center">
                  <Button
                    href="/contact"
                    variant={tier.highlight ? 'primary' : 'outline'}
                    size="md"
                    className={cn(
                      'w-auto px-6',
                      tier.highlight
                        ? 'bg-cygnusa-gold hover:bg-amber-400 text-cygnusa-void font-bold'
                        : 'border-cygnusa-cosmic text-cygnusa-cosmic hover:bg-cygnusa-cosmic hover:text-white'
                    )}
                  >
                    Request Scope &amp; Pricing
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Tech Stack & Standards Row */}
          {service.techStack.length > 0 && (() => {
            const scrollRef = useRef<HTMLDivElement>(null);
            const scrollTech = (dir: 'left' | 'right') => {
              if (!scrollRef.current) return;
              scrollRef.current.scrollBy({
                left: dir === 'left' ? -180 : 180,
                behavior: 'smooth',
              });
            };
            return (
              <div className="mt-12 pt-8 border-t border-cygnusa-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-cygnusa-mist font-heading shrink-0">
                  Supported Platforms &amp; Standards
                </span>
                <div className="flex items-center gap-2 min-w-0 max-w-full sm:max-w-[65%]">
                  <button
                    type="button"
                    onClick={() => scrollTech('left')}
                    aria-label="Scroll platforms left"
                    className="sm:hidden inline-flex items-center justify-center w-7 h-7 rounded-full border border-cygnusa-border bg-white text-cygnusa-mist hover:text-cygnusa-cosmic hover:border-cygnusa-sky/60 transition-colors shrink-0 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div
                    ref={scrollRef}
                    className="flex items-center gap-2 overflow-x-auto sm:overflow-visible sm:flex-wrap whitespace-nowrap sm:whitespace-normal [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                  >
                    {service.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-1 bg-cygnusa-ether border border-cygnusa-border hover:bg-cygnusa-sky hover:border-cygnusa-sky hover:text-white hover:-translate-y-0.5 hover:shadow-md hover:shadow-cygnusa-sky/20 text-xs rounded-full text-cygnusa-void font-sans font-medium transition-all duration-200 shrink-0 cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollTech('right')}
                    aria-label="Scroll platforms right"
                    className="sm:hidden inline-flex items-center justify-center w-7 h-7 rounded-full border border-cygnusa-border bg-white text-cygnusa-mist hover:text-cygnusa-cosmic hover:border-cygnusa-sky/60 transition-colors shrink-0 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })()}
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 5. RECOGNITION & 3 BOLD METRICS BANNER (Cosmic Deep -> Sky Gradient)  */}
      {/* ===================================================================== */}
      <section className="bg-cygnusa-void py-16 md:py-20 text-white border-b border-slate-800">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-cygnusa-gold font-heading block">
                ISO-Audited Assurance
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white leading-tight">
                Enterprise-grade SLAs backed by 25+ years of leadership
              </h2>
              <p className="text-sm text-slate-300 font-sans leading-relaxed">
                Every {service.title} engagement is governed by ISO/IEC 27001:2022, ISO 20000-1, and ISO 9001 quality standards.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {config.stats.map((stat, idx) => (
                <Reveal
                  key={idx}
                  delay={idx * 0.08}
                  className="bg-cygnusa-cosmic/40 border border-cygnusa-cosmic/80 rounded-xl p-6 space-y-2 hover:-translate-y-1 transition-transform duration-300"
                >
                  <span className="block text-3xl sm:text-4xl font-bold font-heading text-cygnusa-gold">
                    {stat.value}
                  </span>
                  <p className="text-xs text-slate-200 font-sans leading-relaxed">
                    {stat.label}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 6. RESOURCES & RELATED CASE STUDIES (Ether White #F0F9FF)             */}
      {/* ===================================================================== */}
      {relatedCases.length > 0 && (
        <section className="bg-cygnusa-ether py-16 md:py-24 border-b border-cygnusa-border">
          <Container>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <SectionEyebrow align="left">
                  Resources &amp; Insights
                </SectionEyebrow>
                <h2 className="text-2xl sm:text-[28px] font-bold font-heading text-cygnusa-void tracking-tight">
                  Related Case Studies
                </h2>
              </div>
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-cygnusa-sky hover:underline"
              >
                <span>View all case studies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {relatedCases.map((cs) => (
                <EditorialCaseCard
                  key={cs.id}
                  cs={cs}
                  imageUrl={
                    cs.imageUrl ||
                    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'
                  }
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ===================================================================== */}
      {/* 8. PRE-FOOTER CONTACT CTA                                             */}
      {/* ===================================================================== */}
      <ContactCTASection />
    </>
  );
};

export default ServiceDetail;
