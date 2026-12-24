import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useParams, Navigate, Link, useLocation } from 'react-router-dom';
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
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Reveal } from '@/components/common/Reveal';
import { PageBanner } from '@/components/common/PageBanner';
import { SectionSubNav } from '@/components/common/SectionSubNav';
import { cn } from '@/lib/utils';
import serviceDetailRoadmapImg from '@/assets/images/service-detail-roadmap.webp';
import serviceDetailVendorCostImg from '@/assets/images/service-detail-vendor-cost.webp';
import serviceDetailSecurityImg from '@/assets/images/service-detail-security.webp';
import serviceDetailCloudImg from '@/assets/images/multi-cloud-finops.webp';
import serviceDetailAdvisoryImg from '@/assets/images/virtual-cto-insight.webp';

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
      { value: '25+ Years', label: 'Senior technology leadership & architecture experience' },
      { value: 'Vendor-Neutral', label: 'Objective vendor & cost optimization advisory' },
      { value: 'ISO Certified', label: 'ISO 27001, ISO 20000-1 & ISO 9001 governed delivery' },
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
        subtitle: 'For complex multi-region modernization',
        specs: [
          'Dedicated principal architect + Virtual CTO pod',
          'Scale-readiness & application modernization',
          'Security & compliance governance',
          'Always-on escalation & board-level oversight',
        ],
      },
    ],
    faqs: [
      {
        q: 'What organizations benefit from a Virtual CTO?',
        a: 'Small and Medium Businesses (SMBs) and growing organizations benefit most when they need senior architectural leadership, vendor and cost optimization, and board-level tech strategy without the cost and rigidity of a full-time CTO.',
      },
      {
        q: 'How is CYGNUSA Virtual CTO different from traditional consulting?',
        a: 'We do not hand over static slide decks. Our fractional CTOs embed into your leadership team and are backed by in-house cloud, security, and software engineering pods ready to execute.',
      },
      {
        q: 'Are your technology recommendations vendor-neutral?',
        a: 'Yes. Our advisory is independent and focused on translating your business vision into an executable, cost-optimized technology strategy.',
      },
      {
        q: 'How quickly can a Virtual CTO engagement start?',
        a: 'We initiate our technology roadmap and architecture assessment promptly after kickoff and establish a clear execution cadence.',
      },
    ],
  },
  'managed-it-cloud': {
    heroKicker: 'Shared IT Services & Cloud Operations',
    stats: [
      { value: 'SLA-Driven', label: 'Predictable IT operations & always-on support model' },
      { value: 'Zero Dependency', label: 'Zero person-dependent IT operations & governance' },
      { value: 'ISO 20000-1', label: 'Certified IT service management & security controls' },
    ],
    tiers: [
      {
        name: 'Core Monitoring',
        subtitle: '24/7 observability & alerting',
        specs: [
          'IT helpdesk & remote support',
          'Cloud infrastructure management',
          'Network & device management',
          'Backup, DR & monitoring',
        ],
      },
      {
        name: 'Managed Cloud Pro',
        subtitle: 'Full cloud management & SLA support',
        highlight: true,
        specs: [
          'AWS & Microsoft Azure infrastructure management',
          'SLA-driven support model with always-on coverage',
          'Vendor & cloud cost optimization',
          'Backup, disaster recovery & continuous monitoring',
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
        a: 'We audit idle compute, rightsize instances, optimize storage tiers, and streamline licensing to lower IT cost without sacrificing reliability.',
      },
      {
        q: 'What happens during a critical outage?',
        a: 'Our always-on support model uses continuous monitoring, automated backups, and disaster recovery runbooks to restore operations rapidly under defined SLAs.',
      },
      {
        q: 'Do we retain full root and account ownership?',
        a: 'Always. All cloud accounts, IAM roles, and infrastructure configurations remain under your company ownership.',
      },
    ],
  },
};

const DEFAULT_VSP_CONFIG: ServiceVspConfig = {
  heroKicker: '6th Generation IT Practice',
  stats: [
    { value: '25+ Years', label: 'Leadership experience across IT & consulting' },
    { value: '8 Regions', label: 'Global delivery across India, US, Europe & APAC' },
    { value: 'ISO Certified', label: 'ISO 27001, ISO 20000-1 & ISO 9001 aligned delivery' },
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
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    return () => clearTimeout(timer);
  }, [hash, slug]);
  const [activeTab, setActiveTab] = useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    setActiveTab(0);
    setOpenFaqIdx(0);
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
  const platformTabs = service.keyCapabilities.map((cap, idx) => ({
    label: cap.split('&')[0].split('(')[0].trim(),
    fullTitle: cap,
    description:
      service.benefits[idx] ||
      service.businessChallenges[idx] ||
      service.shortDescription,
    challengeSolved: service.businessChallenges[idx] || service.shortDescription,
    image:
      idx === 0
        ? serviceDetailRoadmapImg
        : idx === 1
          ? serviceDetailVendorCostImg
          : idx === 2
            ? serviceDetailSecurityImg
            : idx === 3
              ? serviceDetailCloudImg
              : idx === 4
                ? serviceDetailAdvisoryImg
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

      <PageBanner
        eyebrow={`${service.category} · ${config.heroKicker}`}
        title={service.title}
        highlight={service.tagline}
        description={service.heroSummary}
        image={service.imageUrl}
        imageAlt={service.title}
        primaryCta={{ label: 'Book a Free Consultation', href: '/contact' }}
        secondaryCta={{ label: 'Compare Engagement Tiers', href: '#portfolio' }}
      />

      <SectionSubNav
        ariaLabel="Service sections"
        ctaLabel="Book Consultation"
        ctaHref="/contact"
        items={[
          { id: 'methodology', label: 'Methodology' },
          { id: 'spotlight', label: 'Capabilities' },
          { id: 'portfolio', label: 'Engagement Tiers' },
          { id: 'assurance', label: 'ISO Assurance' },
        ]}
      />

      {/* ===================================================================== */}
      {/* 2. "RUN ON JUST ONE" — 4-COLUMN VALUE PILLAR STRIP                    */}
      {/* ===================================================================== */}
      <section id="methodology" className="bg-cygnusa-ether/60 py-16 md:py-24 border-b border-cygnusa-border scroll-mt-24">
        <Container>
          <Reveal className="max-w-2xl mx-auto text-center mb-14 space-y-3">
            <SectionEyebrow>Unified Methodology</SectionEyebrow>
            <h2 className="text-2xl sm:text-[28px] lg:text-3xl font-bold font-heading text-cygnusa-void tracking-normal">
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
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cygnusa-sky to-cygnusa-cosmic text-white flex items-center justify-center shadow-sm shadow-cygnusa-sky/25">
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
      <section id="spotlight" className="bg-white py-16 md:py-24 border-b border-cygnusa-border scroll-mt-24">
        <Container>
          <Reveal className="max-w-2xl mx-auto text-center mb-12 space-y-3">
            <SectionEyebrow>The Power of One Partner</SectionEyebrow>
            <h2 className="text-2xl sm:text-[28px] lg:text-3xl font-bold font-heading text-cygnusa-void tracking-normal">
              Modernize mission-critical operations
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Vertical Interactive Selector Cards */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {platformTabs.map((tab, idx) => {
                const isActive = activeTab === idx;
                const TabIcon = [ShieldCheck, Award, Layers, Zap, CheckCircle2][idx % 5];
                return (
                  <Reveal key={idx} delay={idx * 0.06}>
                    <button
                      type="button"
                      onClick={() => setActiveTab(idx)}
                      className={cn(
                        'relative w-full text-left p-5 rounded-2xl border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex items-start gap-4 hover:translate-x-1.5',
                        isActive
                          ? 'border-transparent translate-x-1.5'
                          : 'bg-white/60 border-cygnusa-border hover:bg-white hover:border-cygnusa-cosmic/40'
                      )}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeCapabilityHighlight"
                          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                          className="absolute inset-0 rounded-2xl bg-white border border-cygnusa-sky shadow-card ring-1 ring-cygnusa-sky/20 pointer-events-none"
                        />
                      )}
                      <span
                        className={cn(
                          'relative z-10 w-9 h-9 rounded-full text-xs font-bold font-heading flex items-center justify-center shrink-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                          isActive
                            ? 'bg-gradient-to-br from-cygnusa-sky to-cygnusa-cosmic text-white shadow-sm shadow-cygnusa-sky/25 scale-105'
                            : 'bg-cygnusa-ether text-cygnusa-cosmic border border-cygnusa-border'
                        )}
                      >
                        <TabIcon className="w-4 h-4" />
                      </span>
                      <div className="relative z-10 space-y-1">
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
              <div className="h-full bg-cygnusa-void text-white rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col justify-between transition-all duration-500 ease-out">
                <div className="relative h-52 sm:h-60 bg-slate-900 overflow-hidden">
                  <img
                    src={platformTabs[activeTab].image}
                    alt={platformTabs[activeTab].fullTitle}
                    className="w-full h-full object-cover object-top opacity-85 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-void via-cygnusa-void/40 to-transparent" />
                  <span className="absolute bottom-4 left-6 px-3.5 py-1 rounded-full bg-cygnusa-gold text-cygnusa-void text-[11px] font-bold uppercase tracking-wider font-heading">
                    0{activeTab + 1} · Core Capability
                  </span>
                </div>

                <div className="p-5 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-4"
                    >
                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-white leading-snug">
                        {platformTabs[activeTab].fullTitle}
                      </h3>
                      <p className="text-sm text-slate-300 font-sans leading-relaxed">
                        {platformTabs[activeTab].description}
                      </p>

                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-cygnusa-gold font-heading block">
                          Challenge Addressed
                        </span>
                        <p className="text-xs sm:text-sm text-slate-200 font-sans">
                          {platformTabs[activeTab].challengeSolved}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>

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
      <section id="portfolio" className="bg-cygnusa-ether/60 py-16 md:py-24 border-b border-cygnusa-border scroll-mt-24">
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-12 space-y-3">
            <SectionEyebrow>Engagement Portfolio</SectionEyebrow>
            <h2 className="text-2xl sm:text-[28px] lg:text-3xl font-bold font-heading text-cygnusa-void tracking-normal">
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
                  'group relative overflow-hidden rounded-2xl border p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-xl',
                  tier.highlight
                    ? 'bg-cygnusa-void text-white border-slate-800 shadow-xl'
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
                      <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-sky-300 font-heading">
                        <span className="w-2 h-2 rounded-full bg-cygnusa-sky animate-pulse" />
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
                            tier.highlight ? 'text-cygnusa-sky' : 'text-cygnusa-green'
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
                        ? 'bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white font-bold'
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
              <div className="mt-12 p-5 sm:p-6 rounded-2xl bg-white/80 border border-cygnusa-border shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cygnusa-void font-heading shrink-0">
                  <span className="w-2 h-2 rounded-full bg-cygnusa-sky" />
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
                        className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-cygnusa-ether/70 border border-cygnusa-border hover:bg-cygnusa-sky hover:border-cygnusa-sky hover:text-white hover:-translate-y-0.5 hover:shadow-md hover:shadow-cygnusa-sky/20 text-xs rounded-full text-cygnusa-void font-sans font-semibold transition-all duration-200 shrink-0 cursor-default"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cygnusa-sky group-hover:bg-white transition-colors" />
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
      <section id="assurance" className="bg-cygnusa-void py-16 md:py-20 text-white border-b border-slate-800 scroll-mt-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-cygnusa-gold font-heading block">
                ISO-Audited Assurance
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white leading-[1.65]">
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
                  className="relative overflow-hidden bg-gradient-to-br from-cygnusa-cosmic/60 to-cygnusa-void/80 border border-white/10 border-t-2 border-t-cygnusa-sky rounded-2xl p-5 sm:p-6 space-y-2.5 shadow-lg hover:border-cygnusa-sky/50 hover:-translate-y-1 transition-all duration-300"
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
        <section id="related-case-studies" className="bg-white py-16 md:py-24 border-b border-cygnusa-border scroll-mt-24">
          <Container>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <SectionEyebrow align="left">
                  Resources &amp; Insights
                </SectionEyebrow>
                <h2 className="text-2xl sm:text-[28px] font-bold font-heading text-cygnusa-void tracking-normal">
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

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Left: Featured Dark Navy Spotlight Case Study (6 cols) */}
              {relatedCases[0] && (
                <Reveal className="lg:col-span-6 flex">
                  <Link
                    to={`/case-studies#${relatedCases[0].slug}`}
                    className="group relative w-full rounded-3xl overflow-hidden bg-cygnusa-void text-white border border-slate-800 shadow-xl flex flex-col justify-end p-7 sm:p-9 min-h-[420px] hover:-translate-y-1 transition-all duration-300"
                  >
                    <img
                      src={
                        relatedCases[0].imageUrl ||
                        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'
                      }
                      alt={relatedCases[0].title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 group-hover:opacity-50 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-void via-cygnusa-void/80 to-cygnusa-void/30" />

                    <div className="relative z-10 mt-auto pt-12 space-y-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-sky-300 font-heading block">
                        {relatedCases[0].client}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white group-hover:text-cygnusa-sky transition-colors leading-[1.65]">
                        {relatedCases[0].title}
                      </h3>
                      <p className="text-sm text-slate-200 font-sans leading-relaxed line-clamp-3">
                        {relatedCases[0].solution}
                      </p>
                      <div className="pt-2 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-xs font-bold transition-colors">
                        <span>Read Case Study</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              )}

              {/* Right: 2 Stacked Horizontal Case Study Cards (6 cols) when >= 3, or 2nd Spotlight Card when 2 */}
              {relatedCases.length === 2 && relatedCases[1] && (
                <Reveal delay={0.08} className="lg:col-span-6 flex">
                  <Link
                    to={`/case-studies#${relatedCases[1].slug}`}
                    className="group relative w-full rounded-3xl overflow-hidden bg-cygnusa-void text-white border border-slate-800 shadow-xl flex flex-col justify-end p-7 sm:p-9 min-h-[420px] hover:-translate-y-1 transition-all duration-300"
                  >
                    <img
                      src={
                        relatedCases[1].imageUrl ||
                        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'
                      }
                      alt={relatedCases[1].title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 group-hover:opacity-50 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-void via-cygnusa-void/80 to-cygnusa-void/30" />

                    <div className="relative z-10 mt-auto pt-12 space-y-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-sky-300 font-heading block">
                        {relatedCases[1].client}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white group-hover:text-cygnusa-sky transition-colors leading-[1.65]">
                        {relatedCases[1].title}
                      </h3>
                      <p className="text-sm text-slate-200 font-sans leading-relaxed line-clamp-3">
                        {relatedCases[1].solution}
                      </p>
                      <div className="pt-2 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-xs font-bold transition-colors">
                        <span>Read Case Study</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              )}

              {relatedCases.length >= 3 && (
                <div className="lg:col-span-6 flex flex-col gap-6">
                  {relatedCases.slice(1, 3).map((cs, idx) => (
                    <Reveal key={cs.id} delay={0.08 + idx * 0.08} className="flex-1 flex">
                      <Link
                        to={`/case-studies#${cs.slug}`}
                        className="group flex-1 w-full grid grid-cols-1 sm:grid-cols-12 rounded-2xl overflow-hidden bg-cygnusa-ether-slate border border-cygnusa-border shadow-subtle hover:shadow-card-hover hover:-translate-y-1 hover:border-cygnusa-sky/50 transition-all duration-300"
                      >
                        <div className="sm:col-span-5 relative min-h-[190px] bg-slate-950 overflow-hidden">
                          <img
                            src={
                              cs.imageUrl ||
                              'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'
                            }
                            alt={cs.title}
                            loading="lazy"
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-3 bg-white">
                          <div className="space-y-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading block truncate">
                              {cs.client}
                            </span>
                            <h3 className="text-base sm:text-lg font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors leading-[1.65]">
                              {cs.title}
                            </h3>
                            <p className="text-xs text-cygnusa-mist font-sans leading-relaxed line-clamp-2">
                              {cs.solution}
                            </p>
                          </div>

                          <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                            {cs.metrics?.[0] ? (
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cygnusa-void">
                                <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-sky shrink-0" />
                                <span className="truncate">
                                  {cs.metrics[0].value} {cs.metrics[0].label}
                                </span>
                              </span>
                            ) : (
                              <span />
                            )}
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-cygnusa-cosmic group-hover:text-cygnusa-sky shrink-0">
                              <span>Read</span>
                              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </Container>
        </section>
      )}

      {/* ===================================================================== */}
      {/* 7. SERVICE-SPECIFIC FAQS                                              */}
      {/* ===================================================================== */}
      {config.faqs && config.faqs.length > 0 && (
        <section id="faqs" className="bg-cygnusa-ether/50 py-16 md:py-20 border-b border-cygnusa-border scroll-mt-24">
          <Container className="max-w-4xl">
            <div className="text-center space-y-2 mb-10">
              <SectionEyebrow align="center">Frequently Asked Questions</SectionEyebrow>
              <h2 className="text-2xl sm:text-[28px] font-bold font-heading text-cygnusa-void tracking-normal">
                {service.title} FAQs
              </h2>
            </div>

            <div className="space-y-3">
              {config.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-cygnusa-border bg-white overflow-hidden shadow-subtle"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 transition-colors"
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
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-sm text-cygnusa-mist font-sans leading-relaxed border-t border-slate-100">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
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
