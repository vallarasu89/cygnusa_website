import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/common/Button';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cloud,
  Cpu,
  Database,
  HardDrive,
  Server,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import iaasImg from '@/assets/images/Iinformation-technology.jpg';
import vendorCostImg from '@/assets/images/service-detail-vendor-cost.jpg';

const SOLUTIONS = [
  {
    id: 'storage-platforms',
    number: '01',
    icon: HardDrive,
    title: 'Storage Platforms',
    description:
      'Deliver data faster with a more predictable user experience and guaranteed availability.',
    ctaHref: '/services/managed-it-cloud',
    webinarLink: 'Explore Cloud & MSP',
    imageUrl: '/images/challenges/storage-platforms.webp',
  },
  {
    id: 'data-management',
    number: '02',
    icon: Database,
    title: 'Data Management',
    description:
      'Unify disparate silos, automate governance, and unlock enterprise intelligence with zero-friction pipelines.',
    ctaHref: '/services/ai-automation',
    webinarLink: 'Explore Architecture',
    imageUrl: '/images/challenges/data-management.webp',
  },
  {
    id: 'hybrid-cloud',
    number: '03',
    icon: Cloud,
    title: 'Hybrid Cloud Infrastructure',
    description:
      'Bridge on-premise resilience with multi-cloud agility across AWS, Azure, and private compute clusters.',
    ctaHref: '/services/managed-it-cloud',
    webinarLink: 'Explore Cloud Services',
    imageUrl: '/images/challenges/hybrid-cloud.webp',
  },
  {
    id: 'iaas',
    number: '04',
    icon: Server,
    title: 'Infrastructure as a Service',
    description:
      'Elastic, enterprise-grade compute and bare-metal environments tailored for mission-critical workloads.',
    ctaHref: '/solutions',
    webinarLink: 'View Blueprint',
    imageUrl: iaasImg,
  },
  {
    id: 'ai-analytics',
    number: '05',
    icon: Cpu,
    title: 'AI & Analytics',
    description:
      'Operationalize AI workflows, API-based integrations, and decision intelligence dashboards.',
    ctaHref: '/services/ai-automation',
    webinarLink: 'Explore AI Services',
    imageUrl: '/images/challenges/ai-analytics.webp',
  },
  {
    id: 'cyber-resilience',
    number: '06',
    icon: ShieldCheck,
    title: 'Data Protection & Resilience',
    description:
      'Endpoint Detection & Response (EDR), anti-ransomware, continuous monitoring, and backup & disaster recovery.',
    ctaHref: '/services/security-compliance',
    webinarLink: 'Explore Security',
    imageUrl: '/images/challenges/cyber-resilience.webp',
  },
  {
    id: 'customer-guarantees',
    number: '07',
    icon: CheckCircle2,
    title: 'Customer Guarantees & SLAs',
    description:
      'Backed by SLA-driven support models, proactive monitoring, and transparent governance.',
    ctaHref: '/about',
    webinarLink: 'About CYGNUSA',
    imageUrl: '/images/challenges/customer-guarantees.webp',
  },
  {
    id: 'flexible-consumption',
    number: '08',
    icon: TrendingUp,
    title: 'Vendor & Cost Optimization',
    description:
      'Transparent pricing & governance, fractional Virtual CTO engagements, and software license optimization.',
    ctaHref: '/services/virtual-cto',
    webinarLink: 'Explore Virtual CTO',
    imageUrl: vendorCostImg,
  },
] as const;

const EMBLEM_PLACEMENTS = [
  'top-[38%] left-[62%] -translate-x-1/2 -translate-y-1/2 h-11',
  'top-[34%] left-[30%] -translate-x-1/2 -translate-y-1/2 h-10',
  'bottom-8 right-9 h-10',
  'top-8 left-9 h-10',
] as const;

const MotionLink = motion.create(Link);

export const ChallengesSolutionsSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const visibleSolutions = showAll ? SOLUTIONS : SOLUTIONS.slice(0, 3);

  return (
    <section
      id="solutions"
      className="bg-[#F4F9FF] py-20 sm:py-24 lg:py-32 scroll-mt-24 relative"
    >
      <div id="section-solutions" className="scroll-mt-24" />

      <Container className="space-y-12 lg:space-y-14">
        {/* Top Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-2xl space-y-3">
            <SectionEyebrow align="left">We build customer-first</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold font-heading text-cygnusa-void tracking-tight leading-[1.25]">
              Your challenges drive{' '}
              <span className="text-cygnusa-sky">our solutions</span>
            </h2>
            <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-[1.7]">
              Explore how CYGNUSA solves mission-critical enterprise challenges across cloud, data, AI, and security.
            </p>
          </div>

          <Button
            href="/solutions"
            variant="navy"
            size="md"
            withArrow
            className="shrink-0 self-start md:self-auto"
          >
            All Solutions
          </Button>
        </motion.div>

        {/* Rich Enterprise Solution Cards (3 Initially, Expands to All 8 on View All) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {visibleSolutions.map((item, idx) => {
            const Icon = item.icon;
            return (
              <MotionLink
                key={item.id}
                to={item.ctaHref}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                transition={{
                  duration: 0.38,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative rounded-2xl bg-white border border-slate-200 hover:border-cygnusa-sky/50 overflow-hidden flex flex-col justify-between shadow-[0_8px_28px_-10px_rgba(10,30,74,0.08)] hover:shadow-[0_24px_50px_-15px_rgba(14,165,233,0.2)] transition-all duration-300"
              >
                {/* Top Hover Accent Sweep */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 z-20 h-[3px] bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-cosmic scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />

                {/* Clean Photo Header */}
                <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-cosmic-navy/25 via-transparent to-transparent" />
                  <img
                    src="/logos/cygnusa-emblem.png"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className={`pointer-events-none absolute z-10 w-auto object-contain brightness-0 invert opacity-45 group-hover:opacity-65 mix-blend-overlay transition-opacity duration-300 select-none ${
                      EMBLEM_PLACEMENTS[idx % EMBLEM_PLACEMENTS.length]
                    }`}
                  />
                </div>

                {/* Overlapping Gradient Icon Badge */}
                <div className="relative z-10 px-7 -mt-6 flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cygnusa-sky to-cygnusa-cosmic text-white flex items-center justify-center shadow-lg ring-4 ring-white group-hover:scale-105 transition-transform duration-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-cygnusa-ether border border-cygnusa-sky/20 text-[11px] font-semibold font-heading text-cygnusa-cosmic">
                    {item.number}
                  </span>
                </div>

                {/* Rich Card Body */}
                <div className="p-7 pt-4 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="text-lg sm:text-xl font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-[1.65]">
                      {item.description}
                    </p>
                  </div>

                  {/* Footer CTA */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-cygnusa-cosmic group-hover:text-cygnusa-sky transition-colors">
                      {item.webinarLink}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-cygnusa-ether text-cygnusa-cosmic flex items-center justify-center group-hover:bg-cygnusa-sky group-hover:text-white transition-all duration-200">
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </MotionLink>
            );
          })}
        </div>

        {/* View All / Show Less Toggle */}
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-300 hover:border-cygnusa-sky text-xs sm:text-sm font-semibold text-cygnusa-void hover:text-cygnusa-cosmic shadow-subtle transition-all duration-200"
          >
            <span>{showAll ? 'Show Less' : `View All (${SOLUTIONS.length})`}</span>
            {showAll ? (
              <ChevronUp className="w-4 h-4 text-cygnusa-sky transition-transform duration-150 group-hover:-translate-y-0.5" />
            ) : (
              <ChevronDown className="w-4 h-4 text-cygnusa-sky transition-transform duration-150 group-hover:translate-y-0.5" />
            )}
          </button>
        </div>
      </Container>
    </section>
  );
};
export default ChallengesSolutionsSection;
