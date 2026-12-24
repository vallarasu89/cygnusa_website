import React from 'react';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageBanner } from '@/components/common/PageBanner';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { useEnquiryModal } from '@/context/EnquiryModalContext';
import { Check, ExternalLink, Smartphone, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import solutionsHeroImg from '@/assets/images/solutions-hero.webp';

const PRODUCTS = [
  {
    id: 'flipintro',
    name: 'Flipintro',
    badge: 'Digital Identity & Networking',
    icon: Smartphone,
    tagline: 'Smart Digital Profile & Instant Business Sharing',
    description:
      'Flipintro replaces traditional paper business cards with an interactive, always-up-to-date digital identity platform. Share your profile, portfolio, and contact details via NFC or QR in seconds—built for modern enterprise teams and executives.',
    features: [
      'Instant NFC & QR-based profile sharing with zero app install',
      'Centralized team directory & brand-consistent templates',
      'Real-time analytics on profile views and lead captures',
      'CRM & contact export integration for sales teams',
    ],
    image: '/images/products/flipintro.webp',
    url: 'https://flipintro-uat.cygnusa.in/',
  },
  {
    id: 'workforce',
    name: 'WorkForce',
    badge: 'HR & Workforce Operations',
    icon: Users,
    tagline: 'Unified Attendance, Shift & Performance Management',
    description:
      'WorkForce streamlines end-to-end workforce operations—from shift scheduling and geo-fenced attendance to appraisal cycles and compliance reporting—engineered for distributed and multi-site enterprises.',
    features: [
      'Geo-fenced & biometric-ready attendance tracking',
      'Automated shift rostering, leave workflows, and approvals',
      'KPI & quarterly performance review dashboards',
      'Role-based access control & audit-ready payroll exports',
    ],
    image: '/images/products/workforce.webp',
    url: 'https://hrms.cygnusa.in/',
  },
];

export const Products: React.FC = () => {
  const { openEnquiry } = useEnquiryModal();

  return (
    <>
      <SEO
        title="Products"
        description="Explore CYGNUSA Technologies' proprietary enterprise products, Flipintro and WorkForce, built to streamline digital identity and workforce operations."
        canonical="https://www.cygnusa.in/products"
      />

      <Breadcrumbs items={[{ label: 'Products' }]} />

      <PageBanner
        eyebrow="CYGNUSA Products"
        title="Proprietary Platforms Built for"
        highlight="Modern Enterprises"
        description="Purpose-built software products engineered by CYGNUSA to simplify digital identity, workforce operations, and enterprise productivity."
        image={solutionsHeroImg}
        imageAlt="CYGNUSA Enterprise Software Products"
        primaryCta={{ label: 'Request Product Demo', href: '/contact' }}
        secondaryCta={{ label: 'Explore Solutions', href: '/solutions' }}
      />

      <div>
        {PRODUCTS.map((product, idx) => {
          const isEven = idx % 2 === 0;
          const Icon = product.icon;

          return (
            <section
              key={product.id}
              id={product.id}
              className={cn(
                'py-16 sm:py-20 lg:py-24 scroll-mt-20',
                isEven ? 'bg-slate-50/80' : 'bg-white'
              )}
            >
              <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Visual */}
                  <Reveal
                    direction={isEven ? 'left' : 'right'}
                    className={cn(
                      'lg:col-span-6',
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    )}
                  >
                    <div className="relative rounded-2xl overflow-hidden border border-cygnusa-border bg-white shadow-xl group">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-auto max-h-[460px] object-contain bg-slate-50 group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cygnusa-void/90 text-white text-xs font-semibold shadow-md">
                        <Icon className="w-3.5 h-3.5 text-cygnusa-sky" />
                        <span>{product.badge}</span>
                      </div>
                    </div>
                  </Reveal>

                  {/* Narrative */}
                  <Reveal
                    direction={isEven ? 'right' : 'left'}
                    delay={0.08}
                    className={cn(
                      'lg:col-span-6 space-y-5',
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    )}
                  >
                    <div className="space-y-2">
                      <SectionEyebrow align="left">{product.badge}</SectionEyebrow>
                      <h2 className="text-2xl sm:text-[36px] font-bold font-heading text-cygnusa-void">
                        {product.name}
                      </h2>
                    </div>

                    <p className="text-sm sm:text-base font-semibold text-cygnusa-cosmic font-heading">
                      {product.tagline}
                    </p>

                    <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-relaxed">
                      {product.description}
                    </p>

                    <div className="space-y-2.5 pt-1">
                      <h3 className="text-sm font-bold font-heading text-cygnusa-void">
                        Key Capabilities
                      </h3>
                      <ul className="space-y-2">
                        {product.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-cygnusa-void/85 font-sans"
                          >
                            <Check className="w-4 h-4 text-cygnusa-sky shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Button
                        onClick={() =>
                          openEnquiry({
                            topic: product.name,
                            source: `Product Page: ${product.name}`,
                          })
                        }
                        variant="primary"
                        size="md"
                        withArrow
                        className="rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white cursor-pointer"
                      >
                        Request {product.name} Demo
                      </Button>
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-cygnusa-border bg-white hover:border-cygnusa-sky hover:text-cygnusa-sky text-cygnusa-void text-sm font-semibold transition-colors duration-200"
                      >
                        <span>Visit Platform</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </Reveal>
                </div>
              </Container>
            </section>
          );
        })}
      </div>

      <ContactCTASection />
    </>
  );
};

export default Products;
