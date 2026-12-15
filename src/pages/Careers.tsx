import React from 'react';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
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

      <section className="bg-cygnusa-ether/60 py-16 md:py-24 border-b border-cygnusa-border">
        <Container className="space-y-12">
          <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CULTURE_VALUES.map((val, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl border border-cygnusa-border bg-cygnusa-ether/50 p-5 text-sm font-semibold font-heading text-cygnusa-void shadow-subtle hover:bg-white hover:border-cygnusa-sky/50 hover:shadow-card hover:-translate-y-1.5 transition-all duration-300 text-center"
              >
                <span className="relative z-10">{val}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold transition-all duration-300 group-hover:w-full"
                />
              </div>
            ))}
          </Reveal>

          <Reveal className="rounded-2xl border border-cygnusa-border bg-white p-8 sm:p-10 shadow-subtle space-y-4 text-center">
            <h2 className="text-2xl font-bold font-heading text-cygnusa-void">
              Open Positions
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
