import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';

interface AchievementStat {
  id: string;
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
}

const VERIFIED_STATS: AchievementStat[] = [
  {
    id: 'experience',
    target: 25,
    suffix: '+',
    label: 'Years Leadership Experience',
    detail: 'Combined executive IT delivery across APAC & North America',
  },
  {
    id: 'clients',
    target: 24,
    suffix: '+',
    label: 'Enterprise & Institutional Clients',
    detail: 'Across automotive, aviation, energy, healthcare & edtech',
  },
  {
    id: 'uptime',
    target: 99.9,
    suffix: '%',
    decimals: 1,
    label: 'Managed Infrastructure SLA',
    detail: '24/7/365 proactive NOC monitoring & multi-region failover',
  },
  {
    id: 'audit',
    target: 100,
    suffix: '%',
    label: 'Compliance & Audit Readiness',
    detail: 'Aligned to ISO 27001, SOC 2 & PESO regulatory standards',
  },
];

const AnimatedCounter: React.FC<{
  target: number;
  suffix: string;
  decimals?: number;
  active: boolean;
}> = ({ target, suffix, decimals = 0, active }) => {
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState<number>(prefersReduced ? target : 0);

  useEffect(() => {
    if (!active) return;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target, prefersReduced]);

  const formatted =
    decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
};

export const CompanyAchievementsSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="achievements"
      className="bg-cygnusa-void text-white py-16 md:py-20 border-b border-slate-800"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-2.5">
            <SectionEyebrow align="left" variant="dark">
              Verified Operational Scale
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold font-heading tracking-normal leading-[1.65]">
              Engineered for Reliability, Security &amp; Measurable Outcomes
            </h2>
          </div>
          <p className="text-sm text-slate-300 font-sans max-w-md leading-relaxed">
            Every CYGNUSA engagement is governed by senior technology partners with contractual SLAs and audit-grade engineering discipline.
          </p>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {VERIFIED_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-cygnusa-cosmic-navy/60 border border-white/10 rounded-xl p-6 hover:border-cygnusa-sky/50 transition-colors"
            >
              <div className="text-3xl sm:text-[36px] font-bold font-heading text-white tracking-normal">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  active={isInView}
                />
              </div>
              <div className="mt-2 text-sm font-semibold font-heading text-cygnusa-sky">
                {stat.label}
              </div>
              <p className="mt-1.5 text-xs text-slate-300 font-sans leading-relaxed">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
