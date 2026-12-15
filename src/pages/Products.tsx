import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Reveal } from '@/components/common/Reveal';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { PRODUCTS } from '@/data/products';
import { ArrowRight, Layers } from 'lucide-react';

export const Products: React.FC = () => {
  return (
    <>
      <SEO
        title="Products | CYGNUSA Technologies"
        description="Explore CYGNUSA enterprise software products: HYPERSTOCK, HYPER4MANCE, HYPER-LX, and Flipintro."
        canonical="https://www.cygnusa.in/products"
      />

      <Breadcrumbs items={[{ label: 'Products' }]} />

      <section className="bg-cygnusa-void text-white py-16 md:py-24 border-b border-slate-800">
        <Container>
          <Reveal className="max-w-3xl mx-auto text-center space-y-4">
            <SectionEyebrow align="center" variant="dark">
              Enterprise Software
            </SectionEyebrow>
            <h1 className="text-3xl sm:text-5xl lg:text-[46px] font-bold font-heading text-white tracking-tight leading-[1.12]">
              CYGNUSA Products
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
              Purpose-built software platforms engineered for enterprise operations, performance, and digital workflows.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24 border-b border-cygnusa-border">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRODUCTS.map((product, idx) => (
              <Reveal key={product.slug} delay={idx * 0.08}>
                <Link
                  to={`/products/${product.slug}`}
                  className="group relative overflow-hidden rounded-2xl border border-cygnusa-border bg-white p-8 shadow-subtle hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full space-y-6"
                >
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cygnusa-sky/80 via-cygnusa-cosmic/80 to-cygnusa-gold/80 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-cygnusa-cosmic text-white flex items-center justify-center">
                        <Layers className="w-5 h-5" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-cygnusa-ether border border-cygnusa-border text-[11px] font-semibold text-cygnusa-cosmic font-heading">
                        {product.status}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-sky transition-colors">
                      {product.name}
                    </h2>
                    {/* TODO(content): Add official product description for ${product.name} */}
                    <p className="text-sm text-cygnusa-mist font-sans">
                      {product.shortDescription}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-cygnusa-sky">
                    <span>View Product</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTASection />
    </>
  );
};
