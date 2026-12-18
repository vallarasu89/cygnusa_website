import React from 'react';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Reveal } from '@/components/common/Reveal';

export const Terms: React.FC = () => {
  return (
    <>
      <SEO
        title="Terms of Service | CYGNUSA Technologies"
        description="Terms of Service for CYGNUSA Technologies."
        canonical="https://www.cygnusa.in/terms"
      />

      <Breadcrumbs items={[{ label: 'Terms of Service' }]} />

      <section className="bg-white py-16 md:py-24">
        <Container className="max-w-3xl space-y-6">
          <Reveal className="space-y-4">
            <h1 className="text-3xl sm:text-[36px] font-bold font-heading text-cygnusa-void tracking-normal">
              Terms of <span className="text-cygnusa-sky">Service</span>
            </h1>
            {/* TODO(content): Replace draft notice with approved legal Terms of Service */}
            <div className="rounded-2xl border border-cygnusa-border bg-cygnusa-ether p-6 text-sm text-cygnusa-void font-sans">
              Draft — pending legal review.
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
};
