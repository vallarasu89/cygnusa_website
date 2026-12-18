import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { INSIGHTS } from '@/data/insights';
import {
  ArrowRight,
  Cloud,
  ShieldCheck,
  Server,
  BadgePercent,
  Receipt,
  CheckCircle2,
} from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { cn } from '@/lib/utils';
import twoStrengthsImg from '@/assets/images/two-strengths.jpg';
import multiCloudFinopsImg from '@/assets/images/multi-cloud-finops.jpg';
import enterpriseCybersecurityImg from '@/assets/images/enterprise-cybersecurity.jpg';
import softwareHardwareImg from '@/assets/images/software-hardware-channels.jpg';
import virtualCtoInsightImg from '@/assets/images/virtual-cto-insight.jpg';
import pragmaticAiInsightImg from '@/assets/images/pragmatic-ai-insight.jpg';
import zeroTrustInsightImg from '@/assets/images/zero-trust-insight.jpg';

export const Partners: React.FC = () => {
  const [resourceFilter, setResourceFilter] = useState<'all' | 'cloud' | 'security'>('all');
  const prefersReducedMotion = useReducedMotion();

  const benefits = [
    {
      icon: BadgePercent,
      title: 'Tier-1 Volume Pricing',
      description:
        'Direct authorized partner discounts across Microsoft 365, AWS, Azure, and enterprise cybersecurity licenses.',
    },
    {
      icon: Cloud,
      title: 'Certified Multi-Cloud',
      description:
        'Well-Architected deployments across AWS, Microsoft Azure, and GCP with FinOps cost governance.',
    },
    {
      icon: ShieldCheck,
      title: 'Zero-Trust Security',
      description:
        'Authorized deployment and 24/7 management for CrowdStrike, SentinelOne, Sophos, and Fortinet.',
    },
    {
      icon: Server,
      title: 'Turnkey Hardware',
      description:
        'Pre-configured Dell, HP, Lenovo, and Cisco endpoints and firewalls shipped ready for zero-touch onboarding.',
    },
    {
      icon: Receipt,
      title: 'Single-Invoice Billing',
      description:
        'Consolidated procurement, license renewal tracking, and asset lifecycle governance under one partner.',
    },
  ];

  const jointSolutions = [
    {
      title: 'Multi-Cloud & FinOps Architecture',
      description:
        'AWS, Microsoft Azure, and Google Cloud migrations engineered for 99.9% uptime, automated IaC, and 30%+ cloud cost savings.',
      image: multiCloudFinopsImg,
      href: '/services/managed-it-cloud',
      linkText: 'Explore Cloud Practice',
    },
    {
      title: 'Enterprise Cybersecurity Alliances',
      description:
        'End-to-end EDR/XDR, next-gen firewalls, and ISO 27001 / SOC 2 compliance backed by CrowdStrike, SentinelOne, and Fortinet.',
      image: enterpriseCybersecurityImg,
      href: '/services/security-compliance',
      linkText: 'Explore Security Practice',
    },
    {
      title: 'Authorized Software & Hardware Channels',
      description:
        'Direct Tier-1 procurement for Microsoft Enterprise Licensing, Dell servers, Lenovo workstations, and Cisco networking.',
      image: softwareHardwareImg,
      href: '/services/software-hardware-reseller',
      linkText: 'Explore Procurement',
    },
  ];

  const resourceImages = [
    virtualCtoInsightImg,
    pragmaticAiInsightImg,
    zeroTrustInsightImg,
  ];

  const filteredResources = INSIGHTS.filter((item) => {
    if (resourceFilter === 'cloud') {
      return item.tags.some((t) =>
        ['FinOps', 'AWS', 'Azure', 'Virtual CTO'].includes(t)
      );
    }
    if (resourceFilter === 'security') {
      return item.tags.some((t) =>
        ['Cybersecurity', 'Zero Trust', 'ISO 27001', 'Enterprise Security'].includes(t)
      );
    }
    return true;
  }).slice(0, 3);

  return (
    <>
      <SEO
        title="Technology Partners & Alliances | CYGNUSA Technologies"
        description="Explore CYGNUSA's premier technology ecosystem across AWS, Microsoft Azure, GCP, CrowdStrike, Fortinet, Dell, Lenovo, and Cisco."
        canonical="https://www.cygnusa.in/partners"
      />

      <Breadcrumbs items={[{ label: 'Partners' }]} />

      {/* ===================================================================== */}
      {/* 1. SPLIT 50/50 LIGHT EDITORIAL HERO                                   */}
      {/* ===================================================================== */}
      <section className="relative bg-gradient-to-b from-white via-cygnusa-ether/40 to-white overflow-hidden">
        <Container className="py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-cygnusa-border bg-cygnusa-void aspect-[16/11] shadow-card">
                <img
                  src={twoStrengthsImg}
                  alt="CYGNUSA Global Technology Partner Ecosystem"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </div>

            <div className="lg:col-span-6 text-center lg:text-left space-y-5 px-2 sm:px-6">
              <SectionEyebrow align="left">
                Technology Ecosystem
              </SectionEyebrow>
              <h1 className="text-3xl sm:text-[36px] lg:text-[42px] font-bold font-heading text-cygnusa-void tracking-normal leading-[1.4]">
                Two Strengths. <span className="text-cygnusa-sky">One Solution.</span>
              </h1>
              <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-relaxed max-w-xl">
                CYGNUSA partners with global cloud, cybersecurity, and enterprise hardware leaders to deliver certified architectures, volume pricing, and single-point accountability.
              </p>
              <div className="pt-2">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  withArrow
                  className="bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white px-7 py-3 text-sm font-semibold shadow-sm"
                >
                  Partner With Us
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 2. ECOSYSTEM STATEMENT + 4-PILLAR CARDS (Pure White)                  */}
      {/* ===================================================================== */}
      <section className="bg-white py-16 md:py-20">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-cygnusa-void tracking-normal leading-snug">
              CYGNUSA + Global Cloud, Security &amp; Hardware Leaders deliver <span className="text-cygnusa-sky">resilient performance and scale.</span>
            </h2>
            <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-relaxed">
              Instead of juggling fragmented vendor contracts and reseller markups, growing enterprises rely on CYGNUSA as their unified technology partner—combining vendor-neutral architecture with authorized Tier-1 procurement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
            {[
              {
                num: '01',
                text: 'Certified multi-cloud delivery across AWS, Microsoft Azure, and Google Cloud',
              },
              {
                num: '02',
                text: 'Authorized cybersecurity alliances with CrowdStrike, SentinelOne, Sophos, and Fortinet',
              },
              {
                num: '03',
                text: 'Direct hardware channels for Dell Technologies, Lenovo, HP, and Cisco',
              },
              {
                num: '04',
                text: 'Consolidated single-invoice billing and automated license lifecycle tracking',
              },
            ].map((pillar) => (
              <div
                key={pillar.num}
                className="group relative bg-cygnusa-ether/50 border border-cygnusa-border rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-card hover:border-cygnusa-sky/50 flex items-center gap-4"
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-cygnusa-void text-cygnusa-gold font-heading font-bold text-xs flex items-center justify-center shadow-sm group-hover:bg-cygnusa-sky group-hover:text-white transition-colors duration-300">
                  {pillar.num}
                </div>
                <p className="text-sm text-cygnusa-void font-sans leading-relaxed flex-1">
                  {pillar.text}
                </p>
                <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 3. 3-COLUMN JOINT BENEFITS BENTO GRID (Ether White)                   */}
      {/* ===================================================================== */}
      <section className="bg-gradient-to-b from-white via-cygnusa-ether/60 to-white py-16 md:py-24">
        <Container>
          {/* Centered Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <SectionEyebrow align="center">Ecosystem Value</SectionEyebrow>
            <h2 className="text-2xl sm:text-[28px] font-bold font-heading text-cygnusa-void tracking-normal leading-[1.65]">
              Clear, tangible benefits of our <span className="text-cygnusa-sky">joint solutions</span>
            </h2>
            <p className="text-sm text-cygnusa-mist font-sans leading-relaxed">
              Reduce licensing overhead, accelerate deployment timelines, and eliminate multi-vendor finger-pointing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* 5 Benefit Cards */}
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <motion.article
                  key={idx}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.62,
                    delay: prefersReducedMotion ? 0 : 0.07 * (idx + 1),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                  className="group relative overflow-hidden bg-white rounded-2xl border border-cygnusa-border p-6 shadow-subtle hover:shadow-card hover:border-cygnusa-sky/45 transition-[box-shadow,border-color] duration-300 flex flex-col"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-[-60%] w-2/5 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
                  />
                  <div className="relative flex flex-1 flex-col space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cygnusa-cosmic to-cygnusa-sky text-white flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold font-heading text-cygnusa-void transition-colors duration-300 group-hover:text-cygnusa-cosmic">
                      {b.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed">
                      {b.description}
                    </p>
                  </div>
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold transition-all duration-500 group-hover:w-full"
                  />
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 4. 3-COLUMN JOINT SOLUTIONS + CENTERED DARK CALLOUT BANNER (White)    */}
      {/* ===================================================================== */}
      <section className="bg-white py-16 md:py-24">
        <Container className="space-y-16">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <SectionEyebrow>What We Offer</SectionEyebrow>
            <h2 className="text-2xl sm:text-[28px] lg:text-3xl font-bold font-heading text-cygnusa-void tracking-normal">
              Solutions that help organizations simplify complexity, secure operations, and <span className="text-cygnusa-sky">reduce risk</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {jointSolutions.map((sol, idx) => (
              <motion.article
                key={idx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.62,
                  delay: prefersReducedMotion ? 0 : 0.07 * (idx + 1),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                className="group relative overflow-hidden bg-white rounded-2xl border border-cygnusa-border shadow-subtle hover:shadow-card hover:border-cygnusa-sky/45 transition-[box-shadow,border-color] duration-300 flex flex-col justify-between"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-[-60%] z-10 w-2/5 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
                />
                <div className="relative">
                  <div className="aspect-[16/10] bg-cygnusa-void overflow-hidden">
                    <img
                      src={sol.image}
                      alt={sol.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <h3 className="text-base sm:text-lg font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors duration-300">
                      {sol.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed">
                      {sol.description}
                    </p>
                  </div>
                </div>

                <div className="relative px-6 pb-6 pt-2">
                  <Link
                    to={sol.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cygnusa-sky hover:text-cygnusa-cosmic hover:underline"
                  >
                    <span>{sol.linkText}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold transition-all duration-500 group-hover:w-full"
                />
              </motion.article>
            ))}
          </div>

          {/* Centered Dark Callout Banner (Matching Reference Image) */}
          <div className="max-w-4xl mx-auto bg-cygnusa-void text-white rounded-2xl p-8 sm:p-10 shadow-xl flex flex-col items-center text-center gap-6 border border-slate-800">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cygnusa-gold font-heading block">
                Tier-1 Procurement Advantage
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white leading-snug">
                Consolidate your cloud, security &amp; hardware spend with one strategic partner
              </h3>
            </div>
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              withArrow
              className="bg-cygnusa-gold hover:bg-amber-400 text-cygnusa-void font-bold shrink-0"
            >
              Request Partner Quote
            </Button>
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 5. DARK "RESOURCES" 3-CARD SECTION (Void Black)                       */}
      {/* ===================================================================== */}
      <section className="bg-cygnusa-void py-16 md:py-24 text-white">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-4">
            <SectionEyebrow variant="dark">Resources</SectionEyebrow>
            <h2 className="text-2xl sm:text-[28px] lg:text-3xl font-bold font-heading text-white tracking-normal">
              Partner Frameworks &amp; <span className="text-cygnusa-sky">Insights</span>
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 pt-2">
              {[
                { id: 'all', label: 'All Resources' },
                { id: 'cloud', label: 'Cloud & FinOps' },
                { id: 'security', label: 'Security & ISO' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setResourceFilter(tab.id as typeof resourceFilter)}
                  className={cn(
                    'px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer',
                    resourceFilter === tab.id
                      ? 'bg-cygnusa-gold text-cygnusa-void'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredResources.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.62,
                  delay: prefersReducedMotion ? 0 : 0.07 * (idx + 1),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                className="group relative overflow-hidden bg-white text-cygnusa-void rounded-2xl border border-cygnusa-border shadow-lg hover:shadow-card hover:border-cygnusa-sky/45 transition-[box-shadow,border-color] duration-300 flex flex-col justify-between"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-[-60%] z-10 w-2/5 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
                />
                <div className="relative">
                  <div className="aspect-[16/10] bg-slate-900 overflow-hidden">
                    <img
                      src={resourceImages[idx % resourceImages.length]}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading block">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold font-heading text-cygnusa-void line-clamp-2 leading-snug transition-colors duration-300 group-hover:text-cygnusa-cosmic">
                      {item.title}
                    </h3>
                    <p className="text-xs text-cygnusa-mist font-sans line-clamp-3 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                </div>

                <div className="relative px-6 pb-6 pt-2">
                  <Link
                    to={`/insights/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cygnusa-sky hover:text-cygnusa-cosmic hover:underline"
                  >
                    <span>Read more</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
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

      <ContactCTASection />
    </>
  );
};

export default Partners;
