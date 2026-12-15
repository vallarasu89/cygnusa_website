import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Quote,
} from 'lucide-react';
import { TeamLanyardSection } from '@/components/sections/TeamLanyardSection';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { cn } from '@/lib/utils';

export const About: React.FC = () => {
  const subNavSentinelRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Hand off top bar to sticky sub-nav when scrolled past the hero
  useEffect(() => {
    const handleScroll = () => {
      if (!subNavSentinelRef.current) return;
      const rect = subNavSentinelRef.current.getBoundingClientRect();
      window.dispatchEvent(
        new CustomEvent('cygnusa:subnav-sticky', { detail: rect.top <= 0 })
      );
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.dispatchEvent(
        new CustomEvent('cygnusa:subnav-sticky', { detail: false })
      );
    };
  }, []);

  const acronymValues = [
    {
      letter: 'C',
      title: 'Communicating honestly and directly',
      desc: 'Radical transparency with clients, fostering high-trust enterprise partnerships.',
    },
    {
      letter: 'Y',
      title: 'Young, agile and flexible in approach',
      desc: 'Quick adaptability to emerging tech stacks, shifting market priorities, and rapid pivots.',
    },
    {
      letter: 'G',
      title: 'Giving, guiding and growing our people',
      desc: 'Empowering engineering talent with mentorship, continuous learning, and professional elevation.',
    },
    {
      letter: 'N',
      title: 'Never compromising on quality',
      desc: 'Zero tolerance for technical debt, security shortcuts, or subpar client experiences.',
    },
    {
      letter: 'U',
      title: 'Unlearning & relearning to stay ahead',
      desc: 'Continual skill evolution, staying on the frontier of AI models, cloud patterns, and DevOps.',
    },
    {
      letter: 'S',
      title: 'Socially responsible in all actions',
      desc: 'Sustainable digital transformation and ethical governance creating positive societal impact.',
    },
    {
      letter: 'A',
      title: 'Always striving for excellence',
      desc: 'Benchmarking our solutions against world-class enterprise standards on every deployment.',
    },
  ];

  const operatingPhases = [
    {
      step: '01 · Strategic Leadership',
      title: '1. Advise — Strategic Leadership & Virtual CTO',
      description:
        'Fractional C-suite guidance, cloud architecture blueprints, vendor evaluations, and audit-grade cybersecurity roadmaps without full-time executive overhead.',
      ctaLabel: 'Explore Virtual CTO Advisory',
      ctaHref: '/services/virtual-cto',
      image:
        'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80',
    },
    {
      step: '02 · Product Engineering',
      title: '2. Build — Modern Software & AI Engineering',
      description:
        'Production TypeScript microservices, mobile apps, cross-platform workflows, and secure private RAG AI integrations with automated zero-downtime CI/CD.',
      ctaLabel: 'Explore Software Engineering',
      ctaHref: '/services/software-engineering',
      image:
        'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=900&q=80',
    },
    {
      step: '03 · Cloud Operations',
      title: '3. Run — 24/7 Managed NOC & Continuous Optimization',
      description:
        'Contractual 99.9% uptime SLAs, proactive cloud FinOps cost governance, multi-region disaster recovery, and continuous observability.',
      ctaLabel: 'Explore Managed IT & Cloud',
      ctaHref: '/services/managed-it-cloud',
      image:
        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    },
    {
      step: '04 · Audit & Compliance',
      title: '4. Govern — ISO 27001 & Security Assurance',
      description:
        'End-to-end VAPT, zero-trust identity controls, and continuous compliance evidence mapped to ISO 27001, SOC 2, and DPDP Act standards.',
      ctaLabel: 'Explore Security & Compliance',
      ctaHref: '/services/security-compliance',
      image:
        'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80',
    },
  ];

  const certifications = [
    {
      code: 'ISO/IEC 27001:2022',
      title: 'Information Security Management System (ISMS)',
      desc: 'Certified security frameworks safeguarding enterprise data, intellectual property, and client confidentiality.',
    },
    {
      code: 'ISO 20000-1:2018',
      title: 'IT Service Management System (ITSM)',
      desc: 'Standardized SLA delivery, incident governance, and continuous service improvement operations.',
    },
    {
      code: 'ISO 9001:2015',
      title: 'Quality Management System (QMS)',
      desc: 'Enterprise-grade software delivery, rigorous QA benchmarks, and structured engineering workflows.',
    },
    {
      code: '#StartupIndia',
      title: 'DPIIT Recognized Startup',
      desc: 'Department for Promotion of Industry and Internal Trade, Ministry of Commerce & Industry, Government of India.',
    },
  ];

  const companyStats = [
    {
      value: '25+ Years',
      label: 'Combined senior technology leadership & architecture advisory',
    },
    {
      value: '99.9%',
      label: 'Uptime SLA commitment backed by 24/7/365 NOC monitoring',
    },
    {
      value: '100+',
      label: 'Production-grade cloud, security & software deployments',
    },
    {
      value: '3 Continents',
      label: 'Global delivery across North America, Europe & Asia-Pacific',
    },
  ];

  return (
    <>
      <SEO
        title="About CYGNUSA Technologies | Enterprise IT Consulting & Engineering Partner"
        description="Learn about CYGNUSA Technologies, our 25+ years of combined technology leadership, Advise-Build-Run methodology, ISO certifications, and global footprint."
        canonical="https://www.cygnusa.in/about"
      />

      <Breadcrumbs items={[{ label: 'About Us' }]} />

      {/* ===================================================================== */}
      {/* 1. SPLIT 50/50 EDITORIAL HERO (Hitachi Reference + CYGNUSA Light UI)  */}
      {/* ===================================================================== */}
      <section className="bg-white border-b border-cygnusa-border">
        <Container className="py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Editorial Visual (6 cols) */}
            <div className="lg:col-span-6">
              <div className="relative rounded-xl overflow-hidden border border-cygnusa-border bg-cygnusa-ether aspect-[4/3] lg:aspect-[16/12] shadow-card">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                  alt="CYGNUSA Engineering Leadership Team"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                />
              </div>
            </div>

            {/* Right Narrative (6 cols) */}
            <div className="lg:col-span-6 text-center space-y-5 px-2 sm:px-6">
              <SectionEyebrow>
                About CYGNUSA Technologies
              </SectionEyebrow>

              <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold font-heading text-cygnusa-void tracking-tight leading-[1.15]">
                Strategic Technology Partner.{' '}
                <span className="text-cygnusa-sky">Not Just a Vendor.</span>
              </h1>

              <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-relaxed max-w-xl mx-auto">
                We help growing businesses build, modernise, secure and scale their technology ecosystem through strategic IT consulting, cloud infrastructure, and enterprise software engineering.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  withArrow
                  className="rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white px-7 py-3 text-sm font-bold shadow-sm"
                >
                  Schedule Technical Consultation
                </Button>
                <Button
                  href="#operating-model"
                  variant="outline"
                  size="lg"
                  className="rounded-full border-cygnusa-border text-cygnusa-void hover:bg-cygnusa-ether px-6 py-3 text-sm font-semibold"
                >
                  Explore Our Methodology
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 2. STICKY SECTION SUB-NAVIGATION BAR                                  */}
      {/* ===================================================================== */}
      <div ref={subNavSentinelRef} className="h-0" aria-hidden="true" />
      <nav
        aria-label="About page sections"
        className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-cygnusa-border shadow-subtle"
      >
        <Container>
          <div className="flex items-center justify-between gap-4 py-2.5 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium font-sans text-cygnusa-mist whitespace-nowrap">
              {[
                { href: '#global', label: 'Our Story' },
                { href: '#operating-model', label: 'Advise–Build–Run' },
                { href: '#values', label: 'Guiding Values' },
                { href: '#impact', label: 'Impact & Metrics' },
                { href: '#certifications', label: 'Certifications' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group relative px-3.5 py-1.5 rounded-full hover:bg-cygnusa-ether hover:text-cygnusa-cosmic hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden
                    className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold rounded-full transition-all duration-300 group-hover:w-3/4"
                  />
                </a>
              ))}
            </div>

            <Link
              to="/contact"
              className="group hidden sm:inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-xs font-semibold shadow-sm hover:shadow-md transition-all duration-200 shrink-0"
            >
              <span>Consult Our Team</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Container>
      </nav>

      {/* ===================================================================== */}
      {/* 3. ALTERNATING EDITORIAL ROWS: STORY & GLOBAL FOOTPRINT (on White)    */}
      {/* ===================================================================== */}
      <section id="global" className="bg-white py-16 md:py-24 border-b border-cygnusa-border scroll-mt-32">
        <Container className="space-y-20 md:space-y-28">
          {/* Row 1: Image Left, Text Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden bg-cygnusa-ether border border-cygnusa-border shadow-card aspect-[4/3] group">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                  alt="CYGNUSA Global Engineering Headquarters"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </div>

            <div className="lg:col-span-6 text-center space-y-5">
              <SectionEyebrow>
                Founding Vision &amp; Purpose
              </SectionEyebrow>
              <h2 className="text-2xl sm:text-[28px] font-bold font-heading text-cygnusa-void tracking-tight leading-[1.25]">
                Bridging strategic advisory with technical execution
              </h2>
              <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-relaxed">
                Founded in 2020 by veteran enterprise technologists, CYGNUSA Technologies was created to eliminate the common disconnect in IT outsourcing: consulting firms that deliver static slide decks without execution, or software shops that write code without understanding business goals.
              </p>
              <ul className="flex flex-col items-center space-y-2.5 pt-1">
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-cygnusa-void font-sans">
                  <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-0.5" />
                  <span>Incorporated 2020 · CIN: U72900TN2020PTC135633</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-cygnusa-void font-sans">
                  <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-0.5" />
                  <span>DPIIT Recognized Startup under Ministry of Commerce &amp; Industry</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Row 2: Text Left, Image Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 text-center space-y-5 order-2 lg:order-1">
              <SectionEyebrow>
                Global Delivery Footprint
              </SectionEyebrow>
              <h2 className="text-2xl sm:text-[28px] font-bold font-heading text-cygnusa-void tracking-tight leading-[1.25]">
                Chennai Global HQ &amp; IIT Guwahati R&amp;D Hub
              </h2>
              <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-relaxed">
                We embed senior technology leadership directly into executive teams. From our global engineering headquarters in Chennai and academic R&amp;D center in IIT Guwahati, we support high-growth SMBs and established enterprises across North America, Europe, the Middle East, and Asia-Pacific.
              </p>
              <ul className="flex flex-col items-center space-y-2.5 pt-1">
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-cygnusa-void font-sans">
                  <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-0.5" />
                  <span>24/7/365 NOC observability &amp; multi-timezone engineering pods</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm text-cygnusa-void font-sans">
                  <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-0.5" />
                  <span>100% vendor-neutral architecture and IP ownership</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative rounded-2xl overflow-hidden bg-cygnusa-ether border border-cygnusa-border shadow-card aspect-[4/3] group">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
                  alt="Global Enterprise Architecture Operations"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 4. INTERACTIVE LIFECYCLE: ADVISE — BUILD — RUN FRAMEWORK              */}
      {/* ===================================================================== */}
      <section
        id="operating-model"
        className="bg-cygnusa-void text-white py-16 md:py-24 border-b border-slate-800 scroll-mt-24"
      >
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-10 space-y-3">
            <SectionEyebrow variant="dark">Operating Methodology</SectionEyebrow>
            <h2 className="text-2xl sm:text-[28px] lg:text-3xl font-bold font-heading text-white tracking-tight">
              The Advise — Build — Run Framework
            </h2>
            <p className="text-sm text-slate-300 font-sans">
              Continuity from early strategic alignment all the way to 24/7 production maintenance and continuous optimization.
            </p>
          </div>

          {/* 4-Column Connected Phase Cards (All 4 Phases Visible at Once) */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Desktop Connecting Progress Line */}
            <div
              className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-cygnusa-sky/40 via-cygnusa-cosmic to-cygnusa-gold/60 pointer-events-none"
              aria-hidden="true"
            />

            {operatingPhases.map((phase, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl bg-white/[0.04] border border-white/15 hover:border-cygnusa-sky/50 hover:bg-white/[0.07] hover:-translate-y-2 hover:shadow-xl hover:shadow-cygnusa-sky/10 transition-all duration-300 ease-out overflow-hidden shadow-lg"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-[-60%] z-10 w-2/5 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
                />
                <div>
                  {/* Top Step Node + Image */}
                  <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                    <img
                      src={phase.image}
                      alt={phase.title}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-75 group-hover:scale-105 group-hover:opacity-90 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-void via-cygnusa-void/30 to-transparent" />
                    <span className="absolute top-3.5 left-3.5 w-9 h-9 rounded-full bg-cygnusa-gold text-cygnusa-void group-hover:bg-cygnusa-sky group-hover:text-white group-hover:scale-110 transition-all duration-300 text-xs font-bold font-heading flex items-center justify-center shadow-md">
                      0{idx + 1}
                    </span>
                    <span className="absolute bottom-3 left-3.5 px-2.5 py-1 rounded-full bg-cygnusa-void/85 backdrop-blur-sm border border-white/15 text-[10px] font-bold uppercase tracking-wider text-cygnusa-sky font-heading">
                      {phase.step}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-2.5">
                    <h3 className="text-base sm:text-lg font-bold font-heading text-white group-hover:text-cygnusa-sky transition-colors leading-snug">
                      {phase.title.replace(/^\d+\.\s*/, '')}
                    </h3>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed line-clamp-3">
                      {phase.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="px-5 pb-5 pt-2 border-t border-white/10">
                  <Link
                    to={phase.ctaHref}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cygnusa-gold hover:text-amber-300 transition-colors"
                  >
                    <span>{phase.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold transition-all duration-500 group-hover:w-full"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 5. GUIDING VALUES: C-Y-G-N-U-S-A BENTO GRID (on Ether White)          */}
      {/* ===================================================================== */}
      <section id="values" className="bg-cygnusa-ether py-16 md:py-24 border-b border-cygnusa-border scroll-mt-32">
        <Container>
          {/* Centered Section Header */}
          <motion.div
            className="max-w-2xl mx-auto text-center space-y-3 mb-12"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionEyebrow>Guiding Principles</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold font-heading text-cygnusa-void tracking-tight leading-tight">
              The CYGNUSA Guiding Values
            </h2>
            <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-relaxed">
              Our culture, engineering standards, and client partnerships are anchored in the CYGNUSA acronym.
            </p>
          </motion.div>

          {/* 7 Value Cards (centered 4 + 3 layout on desktop) */}
          <div className="flex flex-wrap justify-center gap-6">

            {/* 7 Value Cards */}
            {acronymValues.map((val, idx) => (
              <motion.article
                key={val.letter}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.62,
                  delay: prefersReducedMotion ? 0 : 0.07 * (idx + 1),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                className="group relative overflow-hidden bg-white rounded-2xl border border-cygnusa-border p-6 shadow-subtle hover:shadow-card hover:border-cygnusa-sky/45 transition-[box-shadow,border-color] duration-300 flex flex-col w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-3 -top-6 font-heading font-bold text-[92px] leading-none text-cygnusa-ether select-none transition-colors duration-500 group-hover:text-sky-100/80"
                >
                  {val.letter}
                </span>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-[-60%] w-2/5 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
                />
                <div className="relative flex flex-1 flex-col space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cygnusa-cosmic to-cygnusa-sky text-white font-heading font-bold text-base flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    {val.letter}
                  </div>
                  <h3 className="text-sm sm:text-base font-bold font-heading text-cygnusa-void leading-snug transition-colors duration-300 group-hover:text-cygnusa-cosmic">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed">
                    {val.desc}
                  </p>
                </div>
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold transition-all duration-500 group-hover:w-full"
                />
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 6. INTERACTIVE TEAM LANYARD SECTION                                   */}
      {/* ===================================================================== */}
      <TeamLanyardSection />

      {/* ===================================================================== */}
      {/* 7. EXECUTIVE ASSURANCE QUOTE + 4 KPI METRIC STRIP (on White)          */}
      {/* ===================================================================== */}
      <section id="impact" className="bg-white py-16 md:py-24 border-b border-cygnusa-border scroll-mt-32">
        <Container className="space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 text-center space-y-5">
              <SectionEyebrow>Outcome-Driven Delivery</SectionEyebrow>
              <h2 className="text-2xl sm:text-[28px] lg:text-3xl font-bold font-heading text-cygnusa-void tracking-tight leading-tight">
                Innovating with Technology, Delivering with Strategy
              </h2>
              <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-relaxed max-w-xl mx-auto">
                From strategic architecture blueprints to 24/7 managed operations, our team is accountable for measurable commercial outcomes.
              </p>
              <div className="pt-1 flex justify-center">
                <Button
                  href="/services"
                  variant="outline"
                  size="md"
                  withArrow
                  className="rounded-full border-cygnusa-border text-cygnusa-void hover:border-cygnusa-sky hover:text-cygnusa-sky hover:bg-cygnusa-ether/50 px-6"
                >
                  Explore our services
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="group rounded-2xl bg-cygnusa-void border border-cygnusa-cosmic hover:border-cygnusa-sky/50 p-8 sm:p-10 text-white shadow-lg hover:shadow-2xl hover:shadow-cygnusa-sky/10 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                <div
                  className="pointer-events-none absolute -right-16 -top-16 w-56 h-56 rounded-full bg-cygnusa-sky/10 blur-3xl group-hover:bg-cygnusa-sky/20 transition-colors duration-500"
                  aria-hidden="true"
                />
                <Quote className="relative z-10 w-8 h-8 text-cygnusa-gold group-hover:text-cygnusa-sky group-hover:scale-110 transition-all duration-300 mb-4" />
                <blockquote className="relative z-10 text-base sm:text-lg font-medium font-sans leading-relaxed">
                  "Every architecture recommendation we present is backed by our in-house engineering sprint pods ready to build and run it with 99.9% SLA accountability."
                </blockquote>
                <div className="relative z-10 mt-6 pt-4 border-t border-white/15 text-xs sm:text-sm font-sans text-slate-300">
                  <span className="font-semibold text-cygnusa-gold">CYGNUSA Executive Leadership</span> · Chennai &amp; IIT Guwahati
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyStats.map((stat, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-xl border border-cygnusa-border p-6 shadow-subtle hover:shadow-xl hover:shadow-cygnusa-sky/10 hover:-translate-y-1.5 hover:border-cygnusa-sky/50 transition-all duration-300 ease-out relative overflow-hidden cursor-default"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-[-60%] z-10 w-2/5 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
                />
                <span className="relative z-10 block text-2xl sm:text-3xl font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-sky transition-colors duration-300 tracking-tight">
                  {stat.value}
                </span>
                <p className="relative z-10 text-xs sm:text-sm text-cygnusa-mist font-sans mt-2">
                  {stat.label}
                </p>
                <div
                  className={cn(
                    'absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r',
                    idx % 2 === 0
                      ? 'from-cygnusa-cosmic to-cygnusa-sky'
                      : 'from-cygnusa-sky to-cygnusa-green'
                  )}
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 8. DARK "CERTIFIED ENTERPRISE QUALITY & SECURITY" SECTION (Void)      */}
      {/* ===================================================================== */}
      <section
        id="certifications"
        className="bg-cygnusa-void py-16 md:py-24 text-white scroll-mt-32"
      >
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <SectionEyebrow variant="dark">
              Accredited Standards &amp; Governance
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-[28px] lg:text-3xl font-bold font-heading text-white tracking-tight">
              Certified Enterprise Quality &amp; Security
            </h2>
            <p className="text-sm text-slate-300 font-sans">
              We adhere to internationally audited frameworks to ensure maximum data protection, service reliability, and engineering discipline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden bg-white text-cygnusa-void rounded-xl p-6 shadow-lg hover:shadow-2xl hover:shadow-emerald-500/15 hover:-translate-y-2 transition-all duration-300 ease-out flex flex-col justify-between space-y-4 cursor-default"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-[-60%] z-10 w-2/5 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
                />
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-[5px] bg-emerald-50 border border-emerald-100 flex items-center justify-center text-cygnusa-green group-hover:bg-cygnusa-green group-hover:text-white group-hover:scale-110 transition-all duration-300 mb-4">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-cygnusa-green block mb-1.5 font-heading">
                    {cert.code}
                  </span>
                  <h3 className="text-base font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors duration-300 mb-2 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-cygnusa-mist leading-relaxed font-sans">
                    {cert.desc}
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-cygnusa-green">
                  <CheckCircle2 className="w-3.5 h-3.5 transition-transform duration-300 group-hover:scale-110" />
                  <span>Audited &amp; Verified</span>
                </div>
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-green via-cygnusa-sky to-cygnusa-cosmic transition-all duration-500 group-hover:w-full"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Pre-Footer Action CTA */}
      <ContactCTASection />
    </>
  );
};
