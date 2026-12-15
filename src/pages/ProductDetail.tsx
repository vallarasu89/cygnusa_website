import React from 'react';
import { useParams } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { PageBanner } from '@/components/common/PageBanner';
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

      <PageBanner
        eyebrow={product.status}
        title={product.name}
        highlight="Enterprise Platform"
        description={product.shortDescription}
        image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
        imageAlt={product.name}
        primaryCta={{ label: 'Request Product Information', href: '/contact' }}
        secondaryCta={{ label: 'All Products', href: '/products' }}
      />

      <ContactCTASection />
    </>
  );
};
