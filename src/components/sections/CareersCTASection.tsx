import React from 'react';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { Users } from 'lucide-react';

export const CareersCTASection: React.FC = () => {
  return (
    <section
      id="careers-cta"
      className="bg-cygnusa-void text-white py-14 md:py-16 border-b border-slate-800"
    >
      <Container>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-cygnusa-cosmic/25 border border-white/10 rounded-xl p-6 sm:p-8 lg:p-10">
          <div className="space-y-2.5 max-w-2xl">
            <SectionEyebrow align="left" variant="dark">
              Careers at CYGNUSA
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading tracking-normal">
              Build Mission-Critical Enterprise Systems With Us
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              Join our engineering teams in Chennai and IIT Guwahati R&amp;D Hub. Guided by our C-Y-G-N-U-S-A values, we empower engineers to own architecture, learn continuously, and deliver zero-compromise quality.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              href="/careers"
              variant="primary"
              size="md"
              withArrow
              className="rounded-[5px] bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white font-semibold"
            >
              <Users className="w-4 h-4 mr-1.5" />
              Explore Open Roles
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};
