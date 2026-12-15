import React from 'react';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { PageBanner } from '@/components/common/PageBanner';
import { ContactCTASection } from '@/components/sections/ContactCTASection';

const CULTURE_VALUES = [
  'Communicating honestly',
  'Young and agile',
  'Giving, guiding, and growing our people',
  'Never compromising on quality',
  'Unlearning and relearning',
  'Socially responsible',
  'Always striving for excellence',
];

export const Careers: React.FC = () => {
  return (
    <>
      <SEO
        title="Careers | CYGNUSA Technologies"
        description="Join the team building what's next at CYGNUSA Technologies."
        canonical="https://www.cygnusa.in/careers"
      />

      <Breadcrumbs items={[{ label: 'Careers' }]} />

      <PageBanner
        eyebrow="Careers at CYGNUSA"
        title="Join the team"
        highlight="building what's next."
        description="Our culture is built on communicating honestly, staying young and agile, giving, guiding, and growing our people, never compromising on quality, unlearning and relearning, being socially responsible, and always striving for excellence."
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
        imageAlt="CYGNUSA Engineering Culture"
        primaryCta={{ label: 'Get in Touch', href: '/contact' }}
        secondaryCta={{ label: 'About CYGNUSA', href: '/about' }}
      />

      <section className="bg-gradient-to-br from-cygnusa-ether via-sky-50/75 to-cygnusa-ether-slate py-20 sm:py-24 lg:py-28 border-b border-cygnusa-sky/15">
        <Container className="space-y-12">
          <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CULTURE_VALUES.map((val, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 text-sm font-semibold font-heading text-cygnusa-void shadow-subtle hover:border-cygnusa-sky/50 hover:shadow-card hover:-translate-y-1 transition-all duration-200 text-center"
              >
                <span className="relative z-10">{val}</span>
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-cygnusa-sky scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
              </div>
            ))}
          </Reveal>

          <Reveal className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-12 shadow-card space-y-4 text-center max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-cygnusa-void">
              Open <span className="text-cygnusa-sky">Positions</span>
            </h2>
            {/* TODO(content): Add real open roles when supplied */}
            <p className="text-sm sm:text-base text-cygnusa-mist font-sans">
              No open positions right now. Send your resume to{' '}
              <a href="mailto:sales@cygnusa.in" className="text-cygnusa-sky font-semibold hover:underline">
                sales@cygnusa.in
              </a>
              .
            </p>
            <div className="pt-2">
              <Button href="/contact" variant="primary" size="md" withArrow>
                Get in Touch
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <ContactCTASection />
    </>
  );
};
