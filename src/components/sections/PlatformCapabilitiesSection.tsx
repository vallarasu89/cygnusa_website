import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { ArrowRight, Cloud, ShieldCheck, Code2, Compass } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const CAPABILITIES = [
  {
    id: 'cloud',
    number: '01',
    icon: Cloud,
    tag: 'Hybrid Cloud & FinOps',
    title: 'Multi-Cloud & Enterprise Infrastructure',
    description:
      'Deliver 99.9% uptime with proactive 24/7 NOC monitoring, FinOps cloud cost optimization across AWS, Azure & GCP, and automated disaster recovery.',
    ctaText: 'Discover Cloud Architecture',
    ctaHref: '/services/managed-it-cloud',
  },
  {
    id: 'security',
    number: '02',
    icon: ShieldCheck,
    tag: 'Enterprise Cybersecurity',
    title: 'Zero-Trust Security & ISO 27001 Readiness',
    description:
      'Safeguard enterprise IP and customer data with continuous vulnerability assessments, Zero-Trust network access, and managed EDR protection.',
    ctaText: 'Explore Security Governance',
    ctaHref: '/services/security-compliance',
  },
  {
    id: 'engineering',
    number: '03',
    icon: Code2,
    tag: 'Software & Product Engineering',
    title: 'Modern Enterprise Software & SaaS',
    description:
      'Architect and scale modular TypeScript microservices, high-traffic SaaS platforms, and mobile apps with zero-downtime CI/CD pipelines.',
    ctaText: 'Explore Engineering Stack',
    ctaHref: '/services/software-engineering',
  },
  {
    id: 'advisory',
    number: '04',
    icon: Compass,
    tag: 'Strategic IT Advisory',
    title: 'Virtual CTO & Architecture Governance',
    description:
      'Bridge business strategy and engineering execution with fractional executive leadership for cloud roadmaps and vendor governance.',
    ctaText: 'Explore Virtual CTO Advisory',
    ctaHref: '/services/virtual-cto',
  },
] as const;

const MotionLink = motion.create(Link);

export const PlatformCapabilitiesSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="capabilities" className="bg-gradient-to-b from-white via-cygnusa-ether/30 to-white py-20 sm:py-24 lg:py-32 scroll-mt-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Intro */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <SectionEyebrow align="left">Platform Capabilities</SectionEyebrow>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold font-heading text-cygnusa-void tracking-tight leading-[1.2]">
              One <span className="text-cygnusa-sky">unified partner</span> for cloud, security, engineering &amp; advisory
            </h2>

            <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-[1.75] max-w-md">
              Built for mid-market enterprises that need resilient infrastructure, audit-ready governance, and senior software engineering under one roof.
            </p>
          </motion.div>

          {/* Right Column: Clean 2x2 Soft-Tinted Capability Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CAPABILITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <MotionLink
                  key={item.id}
                  to={item.ctaHref}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group rounded-2xl bg-slate-50/90 hover:bg-white border border-slate-200/90 hover:border-cygnusa-sky/45 p-7 sm:p-8 flex flex-col justify-between min-h-[260px] transition-all duration-200 hover:shadow-[0_16px_36px_-14px_rgba(10,30,74,0.12)]"
                >
                  <div className="space-y-5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cygnusa-sky to-cygnusa-cosmic text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-lg font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic leading-[1.35] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-[1.7]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 mt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cygnusa-cosmic group-hover:text-cygnusa-sky transition-colors">
                      <span>{item.ctaText}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </span>
                  </div>
                </MotionLink>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
