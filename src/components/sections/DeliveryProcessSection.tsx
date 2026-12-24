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
    <section className="bg-[#F4F9FF] py-20 sm:py-24 lg:py-32">
      <Container>
        <Reveal className="max-w-2xl mx-auto text-center mb-12 space-y-2.5">
          <SectionEyebrow>How We Deliver</SectionEyebrow>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold font-heading text-cygnusa-void tracking-normal leading-[1.65]">
            From assessment to{' '}
            <span className="text-cygnusa-sky">24/7 autonomous</span> operations
          </h2>
        </Reveal>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Connecting Line (Desktop) */}
          <div
            className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-cygnusa-sky/30 via-cygnusa-cosmic/40 to-cygnusa-gold/50 pointer-events-none"
            aria-hidden="true"
          />

          {PROCESS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.08}>
              <div className="group relative bg-white rounded-2xl border border-cygnusa-border/80 p-5 sm:p-6 shadow-subtle hover:shadow-xl hover:shadow-cygnusa-sky/10 hover:-translate-y-1.5 hover:border-cygnusa-sky/60 transition-all duration-300 ease-out h-full cursor-default flex sm:flex-col items-start gap-4 sm:gap-0">
                <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-cygnusa-void text-cygnusa-gold group-hover:bg-cygnusa-sky group-hover:text-white group-hover:scale-110 group-hover:ring-cygnusa-sky/20 font-heading font-bold text-xs sm:text-sm flex items-center justify-center sm:mb-5 ring-4 ring-cygnusa-ether-slate relative z-10 transition-all duration-300">
                  {item.step}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors duration-300 mb-1.5 sm:mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
