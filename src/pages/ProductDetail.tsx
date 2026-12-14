import React from 'react';
import { useParams } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { NotFound } from '@/pages/NotFound';
import { PRODUCTS } from '@/data/products';

export const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return <NotFound />;
  }

  return (
    <>
      <SEO
        title={`${product.name} | Products | CYGNUSA Technologies`}
        description={`${product.name} — ${product.shortDescription}`}
        canonical={`https://www.cygnusa.in/products/${product.slug}`}
      />

      <Breadcrumbs
        items={[
          { label: 'Products', href: '/products' },
          { label: product.name },
        ]}
      />

      <section className="bg-cygnusa-void text-white py-16 md:py-24 border-b border-slate-800">
        <Container>
          <Reveal className="max-w-3xl space-y-5">
            <SectionEyebrow align="left" variant="dark">
              {product.status}
            </SectionEyebrow>
            <h1 className="text-3xl sm:text-5xl lg:text-[46px] font-bold font-heading text-white tracking-tight leading-[1.12]">
              {product.name}
            </h1>
            {/* TODO(content): Replace placeholder with official product overview */}
            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
              {product.shortDescription}
            </p>
            <div className="pt-2">
              <Button href="/contact" variant="gold" size="lg" withArrow>
                Request Product Information
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <ContactCTASection />
    </>
  );
};
