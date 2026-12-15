import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Reveal } from '@/components/common/Reveal';
import { ArrowRight, CheckCircle2, Cloud, ShieldCheck, Code2, Compass } from 'lucide-react';

const CAPABILITIES = [
  {
    id: 'cloud',
    number: '01',
    icon: Cloud,
    tag: 'Hybrid Cloud & FinOps',
    title: 'Multi-Cloud & Enterprise Infrastructure',
    description:
      'Deliver 99.9% uptime with proactive 24/7 NOC monitoring, FinOps cloud cost optimization across AWS, Azure & GCP, and automated disaster recovery.',
    bullets: [
      '24/7 autonomous NOC monitoring & sub-15-min response',
      'Up to 60% cloud OpEx reduction via FinOps rightsizing',
    ],
    metric: '99.9% Uptime SLA',
    ctaText: 'Discover Cloud Architecture',
    ctaHref: '/services/managed-it-cloud',
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'security',
    number: '02',
    icon: ShieldCheck,
    tag: 'Enterprise Cybersecurity',
    title: 'Zero-Trust Security & ISO 27001 Readiness',
    description:
      'Safeguard enterprise IP and customer data with continuous vulnerability assessments, Zero-Trust network access, and managed EDR protection.',
    bullets: [
      'Audit-grade ISO/IEC 27001:2022 controls & governance',
      '24/7 managed EDR threat hunting & automated failover',
    ],
    metric: 'ISO 27001 Ready',
    ctaText: 'Explore Security Governance',
    ctaHref: '/services/security-compliance',
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'engineering',
    number: '03',
    icon: Code2,
    tag: 'Software & Product Engineering',
    title: 'Modern Enterprise Software & SaaS',
    description:
      'Architect and scale modular TypeScript microservices, high-traffic SaaS platforms, and mobile apps with zero-downtime CI/CD pipelines.',
    bullets: [
      'Modular cloud-native APIs & high-throughput platforms',
      'Automated zero-downtime CI/CD & strict code governance',
    ],
    metric: 'Zero-Downtime CI/CD',
    ctaText: 'Explore Engineering Stack',
    ctaHref: '/services/software-engineering',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'advisory',
    number: '04',
    icon: Compass,
    tag: 'Strategic IT Advisory',
    title: 'Virtual CTO & Architecture Governance',
    description:
      'Bridge business strategy and engineering execution with fractional executive leadership for cloud roadmaps and vendor governance.',
    bullets: [
      'Fractional C-suite leadership without full-time overhead',
      'Quarterly architecture reviews, vendor audits & TCO models',
    ],
    metric: 'Up to 60% OpEx Savings',
    ctaText: 'Explore Virtual CTO Advisory',
    ctaHref: '/services/virtual-cto',
    image:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
  },
] as const;

export const PlatformCapabilitiesSection: React.FC = () => {
  return (
    <section className="bg-cygnusa-void text-white py-16 md:py-24">
      <Container>
        {/* Split Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-2.5">
            <SectionEyebrow align="left" variant="dark">Platform Capabilities</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-white tracking-normal leading-[1.4]">
              One unified partner for cloud, security, engineering &amp; advisory
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cygnusa-sky hover:text-white transition-colors shrink-0 group"
          >
            <span>View all enterprise services</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* 2x2 Full-Bleed Image Overlay Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={idx * 0.08}>
                <Link
                  to={item.ctaHref}
                  className="group relative block rounded-2xl overflow-hidden bg-cygnusa-void text-white border border-slate-800 shadow-card hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full"
                >
                  {/* Top Image Header */}
                  <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-900">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-void via-cygnusa-void/20 to-transparent" />

                    {/* Top Overlay Row */}
                    <div className="absolute top-4 inset-x-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cygnusa-void/85 backdrop-blur-sm border border-white/15 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-sky-300 font-heading">
                        <Icon className="w-3.5 h-3.5 text-cygnusa-sky shrink-0" />
                        <span>
                          {item.number} · {item.tag}
                        </span>
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/95 text-cygnusa-void text-[10px] sm:text-[11px] font-bold font-heading shadow-sm shrink-0">
                        {item.metric}
                      </span>
                    </div>
                  </div>

                  {/* Solid Dark Navy Card Body */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-white group-hover:text-cygnusa-sky transition-colors leading-[1.45]">
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed max-w-xl">
                        {item.description}
                      </p>

                      <ul className="space-y-1.5 pt-1">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-center gap-2 text-xs text-slate-200 font-medium"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-sky shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-cygnusa-sky group-hover:text-sky-300 transition-colors">
                        <span>{item.ctaText}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
