import React from 'react';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Reveal } from '@/components/common/Reveal';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover & Audit',
    description:
      'Baseline your cloud footprint, security posture, and engineering bottlenecks within the first two weeks.',
  },
  {
    step: '02',
    title: 'Architect & Govern',
    description:
      'Design target multi-cloud, FinOps, and ISO 27001 controls with clear milestones and executive governance.',
  },
  {
    step: '03',
    title: 'Build & Migrate',
    description:
      'Execute zero-downtime migrations, CI/CD automation, and modular software sprints with senior engineers.',
  },
  {
    step: '04',
    title: 'Run & Optimize',
    description:
      'Operate with 24/7 NOC/SOC monitoring, continuous cost optimization, and quarterly Virtual CTO reviews.',
  },
];

export const DeliveryProcessSection: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-cygnusa-ether via-sky-50/75 to-cygnusa-ether-slate py-20 sm:py-24 lg:py-32 border-t border-cygnusa-sky/15">
      <Container>
        <Reveal className="max-w-2xl mx-auto text-center mb-12 space-y-2.5">
          <SectionEyebrow>How We Deliver</SectionEyebrow>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold font-heading text-cygnusa-void tracking-normal leading-[1.65]">
            From assessment to{' '}
            <span className="text-cygnusa-sky">24/7 autonomous</span> operations
          </h2>
        </Reveal>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Connecting Line (Desktop) */}
          <div
            className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-cygnusa-sky/30 via-cygnusa-cosmic/40 to-cygnusa-gold/50 pointer-events-none"
            aria-hidden="true"
          />

          {PROCESS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.08}>
              <div className="group relative bg-white rounded-xl border border-cygnusa-border p-6 shadow-subtle hover:shadow-xl hover:shadow-cygnusa-sky/10 hover:-translate-y-2 hover:border-cygnusa-sky/60 transition-all duration-300 ease-out h-full cursor-default">
                <div className="w-11 h-11 rounded-full bg-cygnusa-void text-cygnusa-gold group-hover:bg-cygnusa-sky group-hover:text-white group-hover:scale-110 group-hover:ring-cygnusa-sky/20 font-heading font-bold text-sm flex items-center justify-center mb-5 ring-4 ring-cygnusa-ether-slate relative z-10 transition-all duration-300">
                  {item.step}
                </div>
                <h3 className="text-base sm:text-lg font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors duration-300 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
