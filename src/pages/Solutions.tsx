import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageBanner } from '@/components/common/PageBanner';
import { SectionSubNav } from '@/components/common/SectionSubNav';
import { SOLUTIONS } from '@/data/solutions';
import { SERVICES } from '@/data/services';
import {
  CloudCog,
  RefreshCw,
  Layers,
  Briefcase,
  Server,
  Sparkles,
  Check,
  ArrowRight,
  Users,
  Smartphone,
  ExternalLink,
} from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { useEnquiryModal } from '@/context/EnquiryModalContext';
import { cn } from '@/lib/utils';
import { motion, useReducedMotion } from 'framer-motion';
import solutionsHeroImg from '@/assets/images/solutions-hero.webp';

const SOLUTION_PRODUCTS = [
  {
    id: 'flipintro',
    name: 'Flipintro',
    badge: 'Digital Identity & Networking',
    icon: Smartphone,
    tagline: 'Smart Digital Profile & Instant Business Sharing',
    description:
      'A modern digital introduction and smart business profile platform built for professionals and enterprise teams to share credentials, portfolios, and contact details seamlessly.',
    highlights: [
      'Instant QR & link-based digital profile sharing',
      'Centralized corporate team branding & directory control',
      'Lead capture & direct contact sync for sales teams',
    ],
    enquiryTopic: 'Flipintro',
    url: 'https://flipintro-uat.cygnusa.in/',
  },
  {
    id: 'hrms',
    name: 'HRMS',
    badge: 'Workforce & People Operations',
    icon: Users,
    tagline: 'End-to-End Human Resource Management System',
    description:
      'A unified HR operations platform designed to streamline employee onboarding, attendance, leave workflows, compliance tracking, and performance management across growing organizations.',
    highlights: [
      'Employee lifecycle, onboarding & role-based self-service',
      'Attendance, leave & payroll-ready compliance workflows',
      'KPI tracking, appraisals & centralized HR reporting',
    ],
    enquiryTopic: 'HRMS Product',
    url: 'https://hrms.cygnusa.in/',
  },
] as const;

export const Solutions: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { openEnquiry } = useEnquiryModal();
  const [activeImageId, setActiveImageId] = useState<string | null>(null);

  const iconMap: Record<string, React.ElementType> = {
    CloudCog,
    RefreshCw,
    Layers,
    Briefcase,
    Server,
    Sparkles,
  };

  return (
    <>
      <SEO
        title="Enterprise Technology Solutions | CYGNUSA Technologies"
        description="Explore CYGNUSA's enterprise solutions: Cloud & Infrastructure, Digital Transformation, Application Modernization, Enterprise Apps, ITaaS, and AI & Automation."
        canonical="https://www.cygnusa.in/solutions"
      />

      <Breadcrumbs items={[{ label: 'Solutions' }]} />

      <PageBanner
        eyebrow="Architectural Solutions"
        title="Unified Technology for"
        highlight="Business Growth."
        description="We design and implement resilient digital architectures that break down operational data silos, optimize infrastructure costs, and prepare enterprises for AI and multi-cloud scale."
        image={solutionsHeroImg}
        imageAlt="CYGNUSA Architectural Solutions"
        primaryCta={{ label: 'Discuss Your Architecture', href: '/contact' }}
        secondaryCta={{ label: 'Explore Underlying Services', href: '/services' }}
      />

      {/* Sticky Solution Jump Bar */}
      <SectionSubNav
        ariaLabel="Solutions navigation"
        ctaLabel="Consult Our Architects"
        ctaHref="/contact"
        items={[
          ...SOLUTIONS.map((sol) => ({ id: sol.slug, label: sol.title })),
          { id: 'products', label: 'Products' },
        ]}
      />

      {/* Alternating 2-Column Zig-Zag Solution Showcases */}
      {SOLUTIONS.map((sol, idx) => {
        const Icon = iconMap[sol.iconName] || Layers;
        const isEven = idx % 2 === 0;
        const relatedServices = SERVICES.filter((s) =>
          sol.relatedServicesSlugs.includes(s.slug)
        );

        return (
          <section
            key={sol.id}
            id={sol.slug}
            className={cn(
              'py-20 sm:py-24 lg:py-28 scroll-mt-16 overflow-hidden',
              isEven ? 'bg-gradient-to-b from-white via-cygnusa-ether/55 to-white' : 'bg-white'
            )}
          >
            <Container>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Visual Showcase Mockup (Alternates Left / Right) */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, x: isEven ? -32 : 32, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    'lg:col-span-6 flex justify-center',
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  )}
                >
                  {/* Layered Architectural Card Mockup */}
                  <div className="group relative w-full max-w-[460px] py-4">
                    {/* Back Dark Photo Layer */}
                    <motion.div
                      aria-hidden="true"
                      whileHover={{
                        zIndex: 20,
                        scale: 1.06,
                        rotate: 0,
                        y: -10,
                        x: isEven ? -12 : 12,
                      }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      onClick={() => setActiveImageId(activeImageId === sol.id ? null : sol.id)}
                      className={cn(
                        'block absolute top-6 w-[82%] h-[84%] rounded-2xl overflow-hidden bg-cygnusa-cosmic-navy shadow-xl border border-slate-700/60 cursor-pointer transition-all duration-300',
                        activeImageId === sol.id ? 'z-30' : 'z-0',
                        isEven ? 'left-0 sm:-left-4 -rotate-3' : 'right-0 sm:-right-4 rotate-3'
                      )}
                    >
                      <img
                        src={sol.imageUrl}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover opacity-45 hover:opacity-95 transition-opacity duration-500"
                      />
                    </motion.div>

                    {/* Front Elevated Solution Card */}
                    <motion.div
                      whileHover={{ y: -8, scale: 1.02 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      className={cn(
                        'relative z-10 w-[90%] sm:w-[88%] rounded-2xl bg-white border border-slate-200 shadow-[0_28px_60px_-15px_rgba(10,30,74,0.18)] overflow-hidden',
                        isEven ? 'ml-auto' : 'mr-auto'
                      )}
                    >
                      {/* Top Gradient Header */}
                      <div className="relative bg-gradient-to-br from-cygnusa-sky to-cygnusa-cosmic text-white px-7 pt-7 pb-8">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80 font-heading block mb-2">
                          0{idx + 1} · {sol.statHighlight.value} {sol.statHighlight.label}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold font-heading leading-snug pr-10">
                          {sol.title}
                        </h3>

                        {/* Floating Circular Icon */}
                        <div className="absolute -bottom-6 right-6 w-12 h-12 rounded-full bg-cygnusa-sky border-4 border-white text-white flex items-center justify-center shadow-lg">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>

                      {/* Friction Points List Inside Card */}
                      <div className="p-7 pt-8 space-y-4 bg-white">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-cygnusa-mist font-heading block">
                          Challenges Addressed
                        </span>
                        <ul className="space-y-3">
                          {sol.challenges.map((c, cIdx) => (
                            <li
                              key={cIdx}
                              className="flex items-start gap-3 text-xs sm:text-sm text-cygnusa-void/85 font-sans leading-relaxed"
                            >
                              <span className="w-2 h-2 rounded-full bg-cygnusa-sky mt-1.5 shrink-0" />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Content Side (Alternates Right / Left) */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, x: isEven ? -32 : 32, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    'lg:col-span-6 space-y-6',
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  )}
                >
                  <div className="space-y-3">
                    <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-cygnusa-void tracking-tight leading-[1.2]">
                      {sol.title}
                    </h2>
                    <div className="w-12 h-[3px] rounded-full bg-cygnusa-sky" aria-hidden="true" />
                  </div>

                  <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-[1.75]">
                    {sol.overview}
                  </p>

                  <div className="space-y-3 pt-1">
                    <h3 className="text-sm font-bold font-heading text-cygnusa-void">
                      Delivered Outcomes
                    </h3>
                    <ul className="space-y-2.5">
                      {sol.keyOutcomes.map((o, oIdx) => (
                        <li
                          key={oIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-cygnusa-sky shrink-0 mt-0.5" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry({
                          topic: 'Architecture & Solutions Consultation',
                          source: `Solution: ${sol.title}`,
                        })
                      }
                      className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-cygnusa-sky to-cygnusa-cosmic hover:opacity-95 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-cygnusa-sky/20 transition-all duration-200 cursor-pointer"
                    >
                      <span>Discuss Your Architecture</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </button>

                    {relatedServices.length > 0 && (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                        {relatedServices.map((srv) => (
                          <Link
                            key={srv.id}
                            to={`/services/${srv.slug}`}
                            className="font-semibold text-cygnusa-cosmic hover:text-cygnusa-sky hover:underline transition-colors"
                          >
                            {srv.title} →
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </Container>
          </section>
        );
      })}

      {/* Proprietary Products Section within Solutions (Flipintro & HRMS) */}
      <section
        id="products"
        className="py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-white via-cygnusa-ether/55 to-white scroll-mt-16"
      >
        <Container className="space-y-12">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <SectionEyebrow>CYGNUSA Products</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-cygnusa-void tracking-tight leading-snug">
              Ready-to-Deploy <span className="text-cygnusa-sky">Enterprise Products</span>
            </h2>
            <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-relaxed">
              Purpose-built software products engineered by CYGNUSA to modernize business networking and workforce operations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SOLUTION_PRODUCTS.map((product, idx) => {
              const ProductIcon = product.icon;
              return (
                <motion.div
                  key={product.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative overflow-hidden rounded-3xl bg-white border border-cygnusa-border hover:border-cygnusa-sky/60 p-8 sm:p-10 shadow-subtle hover:shadow-2xl transition-all duration-300 flex flex-col justify-between space-y-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cygnusa-sky via-cygnusa-cosmic to-cygnusa-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />

                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cygnusa-sky to-cygnusa-cosmic text-white flex items-center justify-center shadow-md shadow-cygnusa-sky/20">
                        <ProductIcon className="w-6 h-6" />
                      </div>
                      <span className="px-3.5 py-1 rounded-full bg-cygnusa-ether border border-cygnusa-sky/25 text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading">
                        {product.badge}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs font-semibold uppercase tracking-wider text-cygnusa-sky font-heading">
                        {product.tagline}
                      </p>
                      <p className="text-sm text-cygnusa-mist font-sans leading-relaxed pt-1">
                        {product.description}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-2 border-t border-slate-100">
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-cygnusa-void font-sans"
                        >
                          <Check className="w-4 h-4 text-cygnusa-sky shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry({
                          topic: product.enquiryTopic,
                          source: `Solutions Product: ${product.name}`,
                        })
                      }
                      className="group/btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-xs sm:text-sm font-semibold shadow-md shadow-cygnusa-sky/20 transition-all duration-200 cursor-pointer"
                    >
                      <span>Enquire About {product.name}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover/btn:translate-x-1" />
                    </button>
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-cygnusa-border bg-white hover:border-cygnusa-sky hover:text-cygnusa-sky text-cygnusa-void text-xs sm:text-sm font-semibold transition-colors duration-200"
                    >
                      <span>Visit Platform</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      <ContactCTASection />
    </>
  );
};
