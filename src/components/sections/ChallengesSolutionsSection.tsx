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

const SOLUTIONS = [
  {
    id: 'storage-platforms',
    number: '01',
    icon: HardDrive,
    title: 'Storage Platforms',
    description:
      'Deliver data faster with a more predictable user experience and guaranteed availability.',
    ctaHref: '/services/managed-it-cloud',
    webinarLink: 'Watch Webinar',
    quote:
      "In healthcare, we can't compromise on reliability and performance — downtime directly impacts patient care.",
    quoteAuthor: 'Mauro Guzelotto, VP Cloud Services, T-Systems',
    imageUrl:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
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
    quote:
      'Consolidating our distributed telemetry into a unified data architecture reduced analysis cycle times from weeks to hours.',
    quoteAuthor: 'Siddharth N., Chief Data Officer, Coforge',
    imageUrl:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'hybrid-cloud',
    number: '03',
    icon: Cloud,
    title: 'Hybrid Cloud Infrastructure',
    description:
      'Bridge on-premise resilience with multi-cloud agility across AWS, Azure, and private compute clusters.',
    ctaHref: '/services/managed-it-cloud',
    webinarLink: 'Watch Briefing',
    quote:
      'CYGNUSA engineered our multi-region hybrid cloud mesh, eliminating failover downtime while slashing monthly waste by 32%.',
    quoteAuthor: 'Rajeswaran M., VP of Cloud Infrastructure',
    imageUrl:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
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
    quote:
      'Having dedicated, SLA-backed compute nodes allowed our product engineering sprint teams to scale real-time processing seamlessly.',
    quoteAuthor: 'Elena Rostova, Head of Infrastructure',
    imageUrl:
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'ai-analytics',
    number: '05',
    icon: Cpu,
    title: 'AI & Analytics',
    description:
      'Operationalize private, self-hosted LLMs, automated document extraction, and high-precision RAG pipelines.',
    ctaHref: '/services/ai-automation',
    webinarLink: 'Watch AI Briefing',
    quote:
      'CYGNUSA built private, self-hosted enterprise AI models keeping our proprietary IP 100% secure while automating 70% of validation.',
    quoteAuthor: 'Karthik Sundaram, VP Digital Transformation',
    imageUrl:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'cyber-resilience',
    number: '06',
    icon: ShieldCheck,
    title: 'Data Protection & Resilience',
    description:
      'Immutable air-gapped backups, Zero-Trust access, and rapid automated disaster recovery against ransomware.',
    ctaHref: '/services/security-compliance',
    webinarLink: 'Access Framework',
    quote:
      'Their Zero-Trust architecture and automated failover passed rigorous ISO 27001 audits without a single defect.',
    quoteAuthor: 'David Chen, CISO',
    imageUrl:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'customer-guarantees',
    number: '07',
    icon: CheckCircle2,
    title: 'Customer Guarantees & SLAs',
    description:
      'Backed by 99.9% uptime commitments, sub-15-minute critical incident response, and SLA-enforced velocity.',
    ctaHref: '/about',
    webinarLink: 'Review SLAs',
    quote:
      "CYGNUSA doesn't just promise availability; their contractual SLAs give our executive board complete peace of mind.",
    quoteAuthor: 'Anand V., Director of Operations, TVS Group',
    imageUrl:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'flexible-consumption',
    number: '08',
    icon: TrendingUp,
    title: 'Flexible Consumption & FinOps',
    description:
      'Predictable OpEx models, transparent fractional Virtual CTO engagements, and rightsized cloud cost governance.',
    ctaHref: '/services/virtual-cto',
    webinarLink: 'Explore FinOps',
    quote:
      'Fractional Virtual CTO advisory helped us avoid a $250k executive salary while steering our architecture towards 35% higher margins.',
    quoteAuthor: 'Marcus Thorne, Chief Financial Officer',
    imageUrl:
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=80',
  },
] as const;

const MotionLink = motion.create(Link);

export const ChallengesSolutionsSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const visibleSolutions = showAll ? SOLUTIONS : SOLUTIONS.slice(0, 3);

  return (
    <section
      id="solutions"
      className="bg-gradient-to-br from-cygnusa-ether via-sky-50/75 to-cygnusa-ether-slate py-20 sm:py-24 lg:py-32 scroll-mt-24 relative border-y border-cygnusa-sky/15"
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
