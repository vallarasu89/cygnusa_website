import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Reveal } from '@/components/common/Reveal';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const EXPANDING_PILLARS = [
  {
    id: 'cloud',
    number: '01',
    title: 'Cloud Infrastructure',
    subtitle: 'Resilient Multi-Region Architecture',
    description:
      'Eliminate downtime and cloud sprawl with automated disaster recovery, Kubernetes orchestration, and FinOps cost governance.',
    href: '/solutions#cloud-infrastructure',
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'security',
    number: '02',
    title: 'Security & Compliance',
    subtitle: 'ISO 27001 & Zero-Trust Controls',
    description:
      'Protect enterprise IP and customer data with continuous threat detection, identity governance, and audit-ready compliance.',
    href: '/services/security-compliance',
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'vcto',
    number: '03',
    title: 'Virtual CTO Advisory',
    subtitle: 'Executive Technology Leadership',
    description:
      'Align engineering velocity with business outcomes through board-level technology strategy without full-time C-suite overhead.',
    href: '/services/virtual-cto',
    image:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'engineering',
    number: '04',
    title: 'Product Engineering',
    subtitle: 'Enterprise Web & Mobile Platforms',
    description:
      'Build high-throughput APIs, SaaS applications, and legacy modernizations engineered for long-term maintainability.',
    href: '/services/software-engineering',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'ai',
    number: '05',
    title: 'Data & AI Automation',
    subtitle: 'Enterprise Intelligence Workflows',
    description:
      'Deploy governed data pipelines and practical AI automation tailored to regulated mid-market operations.',
    href: '/solutions',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
  },
];

export const CapabilitiesShowcaseSection: React.FC = () => {
  const [activePillar, setActivePillar] = useState<string>('cloud');

  return (
    <section className="bg-gradient-to-b from-white via-cygnusa-ether/30 to-white text-cygnusa-void py-20 sm:py-24 lg:py-32 relative overflow-hidden">
      <Container>
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <SectionEyebrow align="left">
              Core Practice Pillars
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold font-heading text-cygnusa-void tracking-normal leading-[1.65]">
              Unified capabilities across your entire{' '}
              <span className="text-cygnusa-sky">technology lifecycle</span>
            </h2>
          </div>
          <Link
            to="/solutions"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cygnusa-cosmic hover:text-cygnusa-sky transition-colors shrink-0 group"
          >
            <span>View all solutions</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Interactive Expanding Horizontal Accordion (Desktop) / Stacked Cards (Mobile) */}
        <div className="flex flex-col lg:flex-row gap-3 lg:h-[420px]">
          {EXPANDING_PILLARS.map((pillar) => {
            const isActive = activePillar === pillar.id;
            return (
              <div
                key={pillar.id}
                onMouseEnter={() => setActivePillar(pillar.id)}
                onClick={() => setActivePillar(pillar.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActivePillar(pillar.id);
                  }
                }}
                aria-expanded={isActive}
                className={cn(
                  'relative rounded-xl overflow-hidden cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] border border-white/15 bg-cygnusa-void text-white flex flex-col justify-end',
                  isActive
                    ? 'lg:flex-[2.6] min-h-[280px] lg:min-h-0 border-cygnusa-sky/50 shadow-2xl'
                    : 'lg:flex-[1.15] min-h-[110px] lg:min-h-0 hover:border-white/30'
                )}
              >
                {/* Background Photo */}
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  loading="lazy"
                  className={cn(
                    'absolute inset-0 w-full h-full object-cover transition-all duration-700',
                    isActive ? 'scale-105 opacity-55' : 'scale-100 opacity-30 grayscale'
                  )}
                />
                <div
                  className={cn(
                    'absolute inset-0 transition-opacity duration-500',
                    isActive
                      ? 'bg-gradient-to-t from-cygnusa-void via-cygnusa-void/70 to-cygnusa-void/20'
                      : 'bg-cygnusa-void/80 hover:bg-cygnusa-void/70'
                  )}
                />

                {/* Content */}
                <div
                  className={cn(
                    'relative z-10 flex flex-col justify-between h-full',
                    isActive ? 'p-5 sm:p-7' : 'p-4 xl:p-5'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'text-xs font-bold font-heading tracking-wider px-2.5 py-1 rounded-[5px]',
                        isActive
                          ? 'bg-cygnusa-sky text-white'
                          : 'bg-white/10 text-slate-300'
                      )}
                    >
                      {pillar.number}
                    </span>
                  </div>

                  <div className="mt-auto space-y-2 min-w-0">
                    <h3
                      className={cn(
                        'font-bold font-heading text-white break-words transition-all duration-300',
                        isActive ? 'text-xl sm:text-2xl leading-[1.35]' : 'text-sm xl:text-base leading-[1.4]'
                      )}
                    >
                      {pillar.title}
                    </h3>

                    {isActive && (
                      <div className="space-y-3 pt-1 animate-fadeIn">
                        <p className="text-xs font-semibold uppercase tracking-wider text-cygnusa-sky">
                          {pillar.subtitle}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed max-w-md">
                          {pillar.description}
                        </p>
                        <Link
                          to={pillar.href}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-xs font-bold transition-colors"
                        >
                          <span>Explore Pillar</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
