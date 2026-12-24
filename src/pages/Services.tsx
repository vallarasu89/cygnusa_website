import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageBanner } from '@/components/common/PageBanner';
import { SERVICES } from '@/data/services';
import {
  Compass,
  ChevronLeft,
  ChevronRight,
  Cloud,
  ShieldCheck,
  Code,
  Cpu,
  Users,
  Building2,
  ShoppingBag,
  ArrowRight,
  Check,
  CheckCircle2,
  Zap,
  Server,
  Layers,
} from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { cn } from '@/lib/utils';
import servicesHeroImg from '@/assets/images/services-hero.webp';
import { motion, useReducedMotion } from 'framer-motion';
import { useEnquiryModal } from '@/context/EnquiryModalContext';

export const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeImageId, setActiveImageId] = useState<string | null>(null);
  const filterScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollFilters = (dir: 'left' | 'right') => {
    filterScrollRef.current?.scrollBy({
      left: dir === 'left' ? -180 : 180,
      behavior: 'smooth',
    });
  };
  const prefersReducedMotion = useReducedMotion();
  const { openEnquiry } = useEnquiryModal();

  const iconMap: Record<string, React.ElementType> = {
    Compass,
  ChevronLeft,
  ChevronRight,
    Cloud,
    ShieldCheck,
    Code,
    Cpu,
    Users,
    Building2,
    ShoppingBag,
  };

  const categories = ['All', 'Advisory', 'Operations', 'Security', 'Engineering', 'AI', 'Talent'];

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <>
      <SEO
        title="Enterprise Technology Services | CYGNUSA Technologies"
        description="Explore CYGNUSA's 8 core technology capabilities: Virtual CTO, Managed IT & Cloud, Cybersecurity & Compliance, Software Engineering, AI Integration, Staff Augmentation, Offshore Centers, and Software & Hardware Reselling."
        canonical="https://www.cygnusa.in/services"
      />

      <Breadcrumbs items={[{ label: 'Services' }]} />

      <PageBanner
        eyebrow="Enterprise Service Practices"
        title="Enterprise Technology"
        highlight="Engineered to Scale."
        description="We deliver structured technology consulting, modern software engineering, and 24/7 managed infrastructure operations tailored to fast-growth SMBs and established enterprises worldwide."
        image={servicesHeroImg}
        imageAlt="CYGNUSA Enterprise Technology Services"
        primaryCta={{ label: 'Book a Consultation', href: '/contact' }}
        secondaryCta={{ label: 'Explore Solutions', href: '/solutions' }}
      />

      <section className="bg-gradient-to-b from-white via-cygnusa-ether/60 to-white py-10">
        <Container>
          {/* Key Value Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="group relative overflow-hidden flex items-center gap-3.5 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-cygnusa-green shadow-sm shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors duration-300">ISO 27001 Certified</span>
                <span className="text-xs text-cygnusa-mist">Audit-Ready Controls</span>
              </div>
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-green via-cygnusa-sky to-cygnusa-cosmic transition-all duration-500 group-hover:w-full"
              />
            </div>

            <div className="group relative overflow-hidden flex items-center gap-3.5 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-cygnusa-cosmic shadow-sm shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors duration-300">99.9% Uptime SLA</span>
                <span className="text-xs text-cygnusa-mist">24/7/365 NOC Guard</span>
              </div>
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold transition-all duration-500 group-hover:w-full"
              />
            </div>

            <div className="group relative overflow-hidden flex items-center gap-3.5 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-cygnusa-sky shadow-sm shrink-0">
                <Server className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors duration-300">Multi-Cloud Ready</span>
                <span className="text-xs text-cygnusa-mist">AWS • Azure • GCP</span>
              </div>
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-sky via-cygnusa-cosmic to-cygnusa-gold transition-all duration-500 group-hover:w-full"
              />
            </div>

            <div className="group relative overflow-hidden flex items-center gap-3.5 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-purple-50 border border-purple-100 flex items-center justify-center text-cygnusa-violet shadow-sm shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors duration-300">100% IP Ownership</span>
                <span className="text-xs text-cygnusa-mist">Full Code Custody</span>
              </div>
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-violet via-cygnusa-sky to-cygnusa-gold transition-all duration-500 group-hover:w-full"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Category Filter Pills Bar */}
      <section className="bg-gradient-to-b from-white via-cygnusa-ether/50 to-white py-8">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => scrollFilters('left')}
                aria-label="Scroll categories left"
                className="lg:hidden shrink-0 w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-cygnusa-void hover:border-cygnusa-sky/50 shadow-sm cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div
                ref={filterScrollRef}
                className="flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden scroll-smooth py-1 flex-1"
              >
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      'shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold font-heading transition-all cursor-pointer',
                      activeCategory === cat
                        ? 'bg-cygnusa-cosmic-navy text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-cygnusa-void hover:border-cygnusa-sky/50'
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollFilters('right')}
                aria-label="Scroll categories right"
                className="lg:hidden shrink-0 w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-cygnusa-void hover:border-cygnusa-sky/50 shadow-sm cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <span className="text-xs text-cygnusa-mist font-medium">
              Showing {filteredServices.length} Enterprise {filteredServices.length === 1 ? 'Capability' : 'Capabilities'}
            </span>
          </div>
        </Container>
      </section>

      {/* Alternating 2-Column Zig-Zag Service Showcases (Matching Solutions Design) */}
      {filteredServices.map((service, index) => {
        const Icon = iconMap[service.iconName] || Code;
        const isEven = index % 2 === 0;

        return (
          <section
            key={service.id}
            id={service.slug}
            className={cn(
              'py-20 sm:py-24 lg:py-28 border-b border-slate-200/80 scroll-mt-24 overflow-hidden',
              isEven
                ? 'bg-gradient-to-b from-white via-cygnusa-ether/30 to-white'
                : 'bg-gradient-to-br from-cygnusa-ether via-sky-50/75 to-cygnusa-ether-slate'
            )}
          >
            <Container>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Visual Layered Architectural Card Mockup */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    'lg:col-span-6 flex justify-center',
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  )}
                >
                  <div className="relative w-full max-w-[460px] py-4">
                    <div
                      aria-hidden="true"
                      onClick={() => setActiveImageId(activeImageId === service.id ? null : service.id)}
                      className={cn(
                        'block absolute top-6 w-[82%] h-[84%] rounded-2xl overflow-hidden bg-cygnusa-cosmic-navy shadow-xl border border-slate-700/60 hover:z-20 cursor-pointer transition-all duration-300',
                        activeImageId === service.id ? 'z-30' : 'z-0',
                        isEven ? 'left-0 sm:-left-4 -rotate-3' : 'right-0 sm:-right-4 rotate-3'
                      )}
                    >
                      <img
                        src={service.imageUrl}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover opacity-45 hover:opacity-95 transition-opacity duration-300"
                      />
                    </div>

                    <div
                      className={cn(
                        'relative z-10 w-[90%] sm:w-[88%] rounded-2xl bg-white border border-slate-200 shadow-[0_28px_60px_-15px_rgba(10,30,74,0.18)] overflow-hidden',
                        isEven ? 'ml-auto' : 'mr-auto'
                      )}
                    >
                      <div className="relative bg-gradient-to-br from-cygnusa-sky to-cygnusa-cosmic text-white px-5 pt-5 pb-7 sm:px-7 sm:pt-7 sm:pb-8">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80 font-heading block mb-1.5 sm:mb-2">
                          0{index + 1} · {service.category}
                        </span>
                        <h3 className="text-lg sm:text-2xl font-bold font-heading leading-snug pr-10">
                          {service.title}
                        </h3>

                        <div className="absolute -bottom-5 right-5 sm:-bottom-6 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-cygnusa-sky border-4 border-white text-white flex items-center justify-center shadow-lg">
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                      </div>

                      <div className="p-5 pt-7 sm:p-7 sm:pt-8 space-y-3 sm:space-y-4 bg-white">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-cygnusa-mist font-heading block">
                          Core Stack &amp; Platforms
                        </span>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {service.techStack.slice(0, 6).map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className="text-[11px] sm:text-xs bg-cygnusa-ether-slate border border-slate-200/80 px-2.5 sm:px-3 py-1 rounded-full text-cygnusa-void font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Content Side */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    'lg:col-span-6 space-y-6',
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  )}
                >
                  <div className="space-y-3">
                    <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-cygnusa-void tracking-tight leading-[1.2]">
                      {service.title}
                    </h2>
                    <div className="w-12 h-[3px] rounded-full bg-cygnusa-sky" aria-hidden="true" />
                  </div>

                  <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-[1.75]">
                    {service.heroSummary}
                  </p>

                  <div className="space-y-3 pt-1">
                    <h3 className="text-sm font-bold font-heading text-cygnusa-void">
                      Key Deliverables &amp; Architectures
                    </h3>
                    <ul className="space-y-2.5">
                      {service.keyCapabilities.slice(0, 4).map((cap, cIdx) => (
                        <li
                          key={cIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-cygnusa-sky shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-5">
                    <Link
                      to={`/services/${service.slug}`}
                      className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-cygnusa-sky to-cygnusa-cosmic hover:opacity-95 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-cygnusa-sky/20 transition-all duration-200"
                    >
                      <span>Explore Full Service Architecture</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry({
                          topic: service.title,
                          source: 'Services Overview Scope Call',
                        })
                      }
                      className="text-xs sm:text-sm font-semibold text-cygnusa-cosmic hover:text-cygnusa-sky transition-colors cursor-pointer"
                    >
                      Request Scope Call →
                    </button>
                  </div>
                </motion.div>
              </div>
            </Container>
          </section>
        );
      })}

      {/* Enterprise Delivery Lifecycle Section (Cosmic Navy 30% structure rule) */}
      <section className="bg-gradient-to-br from-cygnusa-cosmic-navy via-cygnusa-void to-cygnusa-cosmic py-20 md:py-28 text-white relative overflow-hidden border-b border-slate-800">
        <div
          className="absolute -right-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-cygnusa-sky/15 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <Container className="relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-cygnusa-sky block">
              // ENGAGEMENT ARCHITECTURE
            </span>
            <h2 className="text-3xl sm:text-[36px] font-bold font-heading tracking-normal">
              The <span className="text-cygnusa-sky">Advise-Build-Run</span> Lifecycle
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
              Every CYGNUSA service practice operates under a three-phase institutional delivery methodology, ensuring audit-grade security, rapid execution, and seamless ongoing operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm relative group hover:border-cygnusa-sky/50 transition-colors">
              <span className="text-4xl font-extrabold font-mono text-cygnusa-sky/40 block mb-4">
                01
              </span>
              <h3 className="text-xl font-bold font-heading mb-2 text-white">
                Advise &amp; Architect
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                Comprehensive 360° technology audit, total cost of ownership (TCO) benchmarks, architectural roadmaps, and compliance baseline evaluation.
              </p>
              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-sky" />
                  <span>Architecture Blueprints</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-sky" />
                  <span>Vendor Cost Rationalization</span>
                </div>
              </div>
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-sky via-cygnusa-gold to-cygnusa-cosmic transition-all duration-500 group-hover:w-full"
              />
            </div>

            {/* Step 2 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm relative group hover:border-cygnusa-sky/50 transition-colors">
              <span className="text-4xl font-extrabold font-mono text-cygnusa-sky/40 block mb-4">
                02
              </span>
              <h3 className="text-xl font-bold font-heading mb-2 text-white">
                Build &amp; Modernize
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                Cloud-native engineering, automated CI/CD pipelines, microservices decomposition, and zero-trust security integration backed by senior architects.
              </p>
              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-sky" />
                  <span>Production-Grade Code</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-sky" />
                  <span>DevSecOps &amp; Security Scans</span>
                </div>
              </div>
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-sky via-cygnusa-gold to-cygnusa-cosmic transition-all duration-500 group-hover:w-full"
              />
            </div>

            {/* Step 3 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm relative group hover:border-cygnusa-sky/50 transition-colors">
              <span className="text-4xl font-extrabold font-mono text-cygnusa-sky/40 block mb-4">
                03
              </span>
              <h3 className="text-xl font-bold font-heading mb-2 text-white">
                Run &amp; Scale
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                24/7/365 NOC infrastructure monitoring, continuous FinOps cost governance, automated incident response, and proactive SLA-backed uptime.
              </p>
              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-sky" />
                  <span>&lt;15 Min Critical Incident SLA</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-sky" />
                  <span>Continuous FinOps Optimization</span>
                </div>
              </div>
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-sky via-cygnusa-gold to-cygnusa-cosmic transition-all duration-500 group-hover:w-full"
              />
            </div>
          </div>
        </Container>
      </section>

      <ContactCTASection />
    </>
  );
};
