import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useEnquiryModal } from '@/context/EnquiryModalContext';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { CASE_STUDIES, CaseStudyItem } from '@/data/caseStudies';
import { CheckCircle2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { Reveal } from '@/components/common/Reveal';
import { PageBanner } from '@/components/common/PageBanner';
import { cn } from '@/lib/utils';
import accessCxLogo from '@/assets/Trustee Logos/Picture10.jpg';
import tlcxLogo from '@/assets/Trustee Logos/tlcx-logo-fullcolor-1536x451.png';
import holidaySeasonzLogo from '@/assets/Trustee Logos/Picture3.png';
import ognitronLogo from '@/assets/Trustee Logos/Picture22.png';
import agsLogo from '@/assets/Trustee Logos/Picture21.png';
import yycLogo from '@/assets/Trustee Logos/Picture14.jpg';
import diyaLogo from '@/assets/Trustee Logos/Picture8.png';
import gofuelLogo from '@/assets/Trustee Logos/ic_logo.svg';
import brandMidasLogo from '@/assets/Trustee Logos/Picture1.png';
import mediantLabsLogo from '@/assets/Trustee Logos/Picture6.png';
import gozapLogo from '@/assets/Trustee Logos/Picture9.png';
import airportzoLogo from '@/assets/Trustee Logos/Picture2.png';
import niftLogo from '@/assets/Trustee Logos/Picture18.png';
import sundaramSrinivasanLogo from '@/assets/Trustee Logos/sundaram-srinivasan.png';
import amarprakashLogo from '@/assets/Trustee Logos/amarprakash.png';
import oliveqsolLogo from '@/assets/Trustee Logos/oliveqsol.png';

const MANAGED_CLIENT_LOGOS: { name: string; src?: string }[] = [
  { name: 'AccessCX', src: accessCxLogo },
  { name: 'TLCx', src: tlcxLogo },
  { name: 'Holiday Seasonz', src: holidaySeasonzLogo },
  { name: 'Ognitron', src: ognitronLogo },
  { name: 'AGS', src: agsLogo },
  { name: 'YYC Accounting', src: yycLogo },
  { name: 'Diya Academy', src: diyaLogo },
  { name: 'GoFuel', src: gofuelLogo },
  { name: 'BrandMidas', src: brandMidasLogo },
  { name: 'Mediant Labs', src: mediantLabsLogo },
  { name: 'GoZap', src: gozapLogo },
  { name: 'Airportzo', src: airportzoLogo },
  { name: 'NIFT', src: niftLogo },
  { name: 'OliveQSol', src: oliveqsolLogo },
  { name: 'Sundaram & Srinivasan', src: sundaramSrinivasanLogo },
  { name: 'Amarprakash', src: amarprakashLogo },
];
import caseStudiesHeroImg from '@/assets/images/case-studies-hero.jpg';

const DEFAULT_CASE_IMAGE = caseStudiesHeroImg;

const FILTER_OPTIONS = [
  { label: 'All', value: 'all' },
  { label: 'Manufacturing', value: 'manufacturing' },
  { label: 'EV & FuelTech', value: 'ev-fueltech' },
  { label: 'Aviation', value: 'aviation' },
  { label: 'EdTech', value: 'edutech' },
  { label: 'FinTech', value: 'fintech' },
  { label: 'Government', value: 'government' },
  { label: 'Technology', value: 'technology' },
];

export const CaseStudies: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<CaseStudyItem | null>(null);
  const { openEnquiry } = useEnquiryModal();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const filterScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollFilters = (dir: 'left' | 'right') => {
    filterScrollRef.current?.scrollBy({
      left: dir === 'left' ? -180 : 180,
      behavior: 'smooth',
    });
  };

  const filteredStudies = useMemo(() => {
    if (activeFilter === 'all') return CASE_STUDIES;
    return CASE_STUDIES.filter((cs) => cs.industrySlug === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCase(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <SEO
        title="Case Studies & Proven Results | CYGNUSA Technologies"
        description="Explore verified enterprise deployments: APAC Dice App, GoFuel Ecosystem, HPCL SOP Management, Watertec PMS, and more."
        canonical="https://www.cygnusa.in/case-studies"
      />

      <Breadcrumbs items={[{ label: 'Case Studies' }]} />

      <PageBanner
        eyebrow="Proven Enterprise Results"
        title="Measurable Impact Across"
        highlight="Global Industries"
        description="Every engagement is governed by strict SLAs, transparent engineering KPIs, and measurable business outcomes across manufacturing, aviation, energy, EdTech, and enterprise operations."
        image={caseStudiesHeroImg}
        imageAlt="CYGNUSA Enterprise Case Studies"
        primaryCta={{ label: 'Start Your Project', href: '/contact' }}
        secondaryCta={{ label: 'Explore Services', href: '/services' }}
      />

      {/* ===================================================================== */}
      {/* 2. FILTERABLE 2-COLUMN EDITORIAL CASE STUDIES                         */}
      {/* ===================================================================== */}
      <section className="bg-gradient-to-b from-white via-cygnusa-ether/60 to-white py-14 md:py-24">
        <Container className="space-y-10">
          {/* Sticky Industry Filter Bar */}
          <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md py-4 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 border-b border-cygnusa-border/70 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollFilters('left')}
              aria-label="Scroll industries left"
              className="lg:hidden shrink-0 w-8 h-8 rounded-full bg-white border border-cygnusa-border flex items-center justify-center text-cygnusa-void hover:border-cygnusa-sky shadow-sm cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div
              ref={filterScrollRef}
              className="flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden scroll-smooth flex-1"
            >
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setActiveFilter(opt.value)}
                  className={cn(
                    'shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold font-heading transition-all cursor-pointer border',
                    activeFilter === opt.value
                      ? 'bg-cygnusa-cosmic text-white border-cygnusa-cosmic shadow-sm'
                      : 'bg-cygnusa-ether/60 text-cygnusa-void border-cygnusa-border hover:border-cygnusa-sky'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollFilters('right')}
              aria-label="Scroll industries right"
              className="lg:hidden shrink-0 w-8 h-8 rounded-full bg-white border border-cygnusa-border flex items-center justify-center text-cygnusa-void hover:border-cygnusa-sky shadow-sm cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-8">
            {filteredStudies.map((cs, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <Reveal key={cs.id} delay={0.05}>
                  <article
                    id={cs.slug}
                    className={cn(
                      'group relative rounded-3xl p-8 sm:p-12 lg:p-14 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center',
                      isEven ? 'bg-slate-50/80' : 'bg-white'
                    )}
                  >

                    <div
                      className={cn(
                        'lg:col-span-5 min-h-[240px] lg:min-h-full overflow-hidden rounded-2xl shadow-lg',
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      )}
                    >
                      {cs.id === 'cs-1' ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span>Live across APAC</span>
                          </div>

                          {/* Back Browser Window */}
                          <div className="relative w-[86%] rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-rose-400" />
                              <span className="w-2 h-2 rounded-full bg-amber-400" />
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="ml-2 text-[9px] text-slate-400 font-mono truncate">
                                apacdice.cygnusa.in
                              </span>
                            </div>
                            <img
                              src="/images/case-studies/apac-dice-ui-1.png"
                              alt={`${cs.title} Dashboard`}
                              loading="lazy"
                              className="w-full h-[185px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Phone Left */}
                          <div className="absolute bottom-3 left-3 z-20 w-[32%] max-w-[128px] rounded-[20px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-1.5 transition-transform duration-500">
                            <img
                              src="/images/case-studies/apac-dice-ui-2.png"
                              alt={`${cs.title} Mobile 1`}
                              loading="lazy"
                              className="w-full h-auto max-h-[190px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Phone Right */}
                          <div className="absolute top-3 right-3 z-20 w-[32%] max-w-[128px] rounded-[20px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:translate-y-1.5 transition-transform duration-500">
                            <img
                              src="/images/case-studies/apac-dice-ui-3.png"
                              alt={`${cs.title} Mobile 2`}
                              loading="lazy"
                              className="w-full h-auto max-h-[190px] object-contain bg-white"
                            />
                          </div>
                        </div>
                      ) : cs.slug === 'performance-management-system' ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          {/* Ambient Glow */}
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(9,158,226,0.12)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span>KRA &amp; KPI Portal</span>
                          </div>

                          {/* Back Browser Window: KRA & KPI Dashboard */}
                          <div className="relative w-[86%] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:scale-[1.03] group-hover:-rotate-1 transition-all duration-500">
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-rose-400" />
                              <span className="w-2 h-2 rounded-full bg-amber-400" />
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="ml-2 text-[9px] text-slate-400 font-mono truncate">
                                pms.watertec.in
                              </span>
                            </div>
                            <img
                              src="/images/case-studies/pms-ui-2.png"
                              alt={`${cs.title} KRA & KPI Dashboard`}
                              loading="lazy"
                              className="w-full h-[195px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Login Card */}
                          <div className="absolute bottom-3 right-3 z-20 w-[46%] max-w-[185px] rounded-xl border border-slate-200 bg-white shadow-[0_20px_40px_-10px_rgba(10,30,74,0.25)] overflow-hidden group-hover:-translate-y-2 group-hover:rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/pms-ui-1.jpg"
                              alt={`${cs.title} Login Portal`}
                              loading="lazy"
                              className="w-full h-[112px] object-contain bg-white"
                            />
                          </div>
                        </div>
                      ) : cs.title.includes('Gold Staking') ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.12)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                            <span>Gold Stake · Bullion Portal</span>
                          </div>

                          {/* Center Browser Window: Dashboard */}
                          <div className="relative w-[86%] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:scale-[1.03] group-hover:-rotate-1 transition-all duration-500">
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-rose-400" />
                              <span className="w-2 h-2 rounded-full bg-amber-400" />
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="ml-2 text-[9px] text-slate-400 font-mono truncate">
                                portal.goldstake.in
                              </span>
                            </div>
                            <img
                              src="/images/case-studies/gold-stake-1.jpg"
                              alt={`${cs.title} Dashboard`}
                              loading="lazy"
                              className="w-full h-[195px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Purchaser List (Bottom Left) */}
                          <div className="absolute bottom-3 left-3 z-20 w-[40%] max-w-[155px] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-1.5 group-hover:-rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/gold-stake-2.png"
                              alt={`${cs.title} Purchaser List`}
                              loading="lazy"
                              className="w-full h-[95px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Preview Modal (Top Right) */}
                          <div className="absolute top-3 right-3 z-20 w-[38%] max-w-[145px] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:translate-y-1.5 group-hover:rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/gold-stake-3.jpg"
                              alt={`${cs.title} Preview`}
                              loading="lazy"
                              className="w-full h-[90px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Sign In (Bottom Right) */}
                          <div className="absolute bottom-3 right-3 z-20 w-[38%] max-w-[145px] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-2 group-hover:rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/gold-stake-4.jpg"
                              alt={`${cs.title} Sign In`}
                              loading="lazy"
                              className="w-full h-[90px] object-contain bg-white"
                            />
                          </div>
                        </div>
                      ) : cs.title.includes('Career Mentoring') ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(9,158,226,0.12)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-cygnusa-sky animate-pulse" />
                            <span>Buddy Mentor · Web &amp; Mobile LMS</span>
                          </div>

                          {/* Center Browser Window: Course Player */}
                          <div className="relative w-[70%] sm:w-[68%] mt-4 rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:scale-[1.02] transition-all duration-500">
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-rose-400" />
                              <span className="w-2 h-2 rounded-full bg-amber-400" />
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="ml-2 text-[9px] text-slate-400 font-mono truncate">
                                lms.buddymentor.ai
                              </span>
                            </div>
                            <img
                              src="/images/case-studies/buddy-mentor-1.jpg"
                              alt={`${cs.title} Course Player`}
                              loading="lazy"
                              className="w-full h-[180px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Enrollments Web Card (Top Right) */}
                          <div className="absolute top-3 right-3 z-20 w-[32%] max-w-[130px] rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden group-hover:translate-y-1 group-hover:rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/buddy-mentor-3.jpg"
                              alt={`${cs.title} Enrollments`}
                              loading="lazy"
                              className="w-full h-[76px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Mobile Phone Left (Course Streams) */}
                          <div className="absolute bottom-3 left-2.5 z-20 w-[22%] max-w-[84px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-1.5 group-hover:-rotate-2 transition-all duration-500">
                            <img
                              src="/images/case-studies/buddy-mentor-7.jpg"
                              alt={`${cs.title} Mobile Streams`}
                              loading="lazy"
                              className="w-full max-h-[155px] object-cover object-top block"
                            />
                          </div>

                          {/* Floating Mobile Phone Right (Certificate) */}
                          <div className="absolute bottom-3 right-2.5 z-20 w-[22%] max-w-[88px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-2 group-hover:rotate-2 transition-all duration-500">
                            <img
                              src="/images/case-studies/buddy-mentor-4.jpg"
                              alt={`${cs.title} Mobile Certificate`}
                              loading="lazy"
                              className="w-full h-auto block"
                            />
                          </div>
                        </div>
                      ) : cs.title.includes('Managed IT Services') || cs.title.includes('Managed Website Services') ? (
                        <div className="relative w-full h-full min-h-[380px] p-6 bg-slate-50/80 bg-enterprise-dots flex flex-col items-center justify-center gap-4 overflow-hidden">
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-2xs text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-cygnusa-sky animate-pulse" />
                            <span>Enterprise Clients Served</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2.5 w-full max-w-[360px]">
                            {MANAGED_CLIENT_LOGOS.map((logo) => (
                              <div
                                key={logo.name}
                                className="h-16 rounded-xl border border-slate-200 bg-white p-2.5 flex items-center justify-center shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                              >
                                {logo.src ? (
                                  <img
                                    src={logo.src}
                                    alt={logo.name}
                                    loading="lazy"
                                    className="max-h-10 w-auto object-contain"
                                  />
                                ) : (
                                  <span className="text-[11px] font-bold font-heading tracking-tight text-cygnusa-void text-center leading-tight">
                                    {logo.name}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : cs.title.includes('EV Fleet Management') ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.12)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                            <span>GoZap · EV Fleet &amp; Swap</span>
                          </div>

                          {/* Center Browser Window: Admin Dashboard */}
                          <div className="relative w-[70%] sm:w-[68%] mt-4 rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:scale-[1.02] transition-all duration-500">
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-rose-400" />
                              <span className="w-2 h-2 rounded-full bg-amber-400" />
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="ml-2 text-[9px] text-slate-400 font-mono truncate">
                                admin.gozap.in
                              </span>
                            </div>
                            <img
                              src="/images/case-studies/ev-fleet-5.jpg"
                              alt={`${cs.title} Admin Dashboard`}
                              loading="lazy"
                              className="w-full h-[180px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Mobile Phone Left (Home / QR Scan) */}
                          <div className="absolute bottom-3 left-2.5 z-20 w-[22%] max-w-[88px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-1.5 group-hover:-rotate-2 transition-all duration-500">
                            <img
                              src="/images/case-studies/ev-fleet-1.png"
                              alt={`${cs.title} Mobile Home`}
                              loading="lazy"
                              className="w-full h-auto block"
                            />
                          </div>

                          {/* Floating Mobile Phone Top Left (Map / Stations) */}
                          <div className="absolute top-12 left-3 z-20 w-[18%] max-w-[72px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-xl overflow-hidden group-hover:translate-y-1 group-hover:-rotate-2 transition-all duration-500">
                            <img
                              src="/images/case-studies/ev-fleet-2.png"
                              alt={`${cs.title} Stations Map`}
                              loading="lazy"
                              className="w-full h-auto block"
                            />
                          </div>

                          {/* Floating Mobile Phone Bottom Right (Swap Battery) */}
                          <div className="absolute bottom-3 right-2.5 z-20 w-[22%] max-w-[84px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-2 group-hover:rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/ev-fleet-4.png"
                              alt={`${cs.title} Battery Swap`}
                              loading="lazy"
                              className="w-full max-h-[155px] object-cover object-top block"
                            />
                          </div>
                        </div>
                      ) : cs.title.includes('Loyalty Enrollment') ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.12)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                            <span>GSR · Airport Loyalty Portal</span>
                          </div>

                          {/* Center Browser Window: Enrollment Dashboard */}
                          <div className="relative w-[70%] sm:w-[68%] mt-4 rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:scale-[1.02] transition-all duration-500">
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-rose-400" />
                              <span className="w-2 h-2 rounded-full bg-amber-400" />
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="ml-2 text-[9px] text-slate-400 font-mono truncate">
                                portal.gsrenrollment.in
                              </span>
                            </div>
                            <img
                              src="/images/case-studies/loyalty-2.png"
                              alt={`${cs.title} Dashboard`}
                              loading="lazy"
                              className="w-full h-[180px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Mobile Phone Left (Boarding Pass Scan) */}
                          <div className="absolute bottom-3 left-2.5 z-20 w-[22%] max-w-[88px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-1.5 group-hover:-rotate-2 transition-all duration-500">
                            <img
                              src="/images/case-studies/loyalty-4.png"
                              alt={`${cs.title} Boarding Pass Scan`}
                              loading="lazy"
                              className="w-full h-auto block"
                            />
                          </div>

                          {/* Floating Web Login (Top Right) */}
                          <div className="absolute top-3 right-3 z-20 w-[32%] max-w-[130px] rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden group-hover:translate-y-1 group-hover:rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/loyalty-1.jpg"
                              alt={`${cs.title} Web Portal`}
                              loading="lazy"
                              className="w-full h-[76px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Mobile Phone Bottom Right (Vistara Enrollment) */}
                          <div className="absolute bottom-3 right-2.5 z-20 w-[22%] max-w-[84px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-2 group-hover:rotate-2 transition-all duration-500">
                            <img
                              src="/images/case-studies/loyalty-3.png"
                              alt={`${cs.title} Mobile Enrollment`}
                              loading="lazy"
                              className="w-full max-h-[155px] object-cover object-top block"
                            />
                          </div>
                        </div>
                      ) : cs.title.includes('Communication & Collaboration') ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.12)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
                            <span>ProMailNet · pmnChat</span>
                          </div>

                          {/* Fanned 4-Phone Collage */}
                          <div className="relative flex items-center justify-center gap-2 pt-4">
                            <div className="w-[76px] sm:w-[86px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-xl overflow-hidden -rotate-6 translate-y-2 group-hover:-translate-y-1 group-hover:-rotate-3 transition-all duration-500">
                              <img
                                src="/images/case-studies/comm-3.jpg"
                                alt={`${cs.title} Biometric`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.06]"
                              />
                            </div>
                            <div className="relative z-20 w-[88px] sm:w-[98px] rounded-[18px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-2 group-hover:scale-105 transition-all duration-500">
                              <img
                                src="/images/case-studies/comm-2.jpg"
                                alt={`${cs.title} Dashboard`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.06]"
                              />
                            </div>
                            <div className="relative z-10 w-[80px] sm:w-[88px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-xl overflow-hidden rotate-3 translate-y-1 group-hover:-translate-y-1.5 group-hover:rotate-1 transition-all duration-500">
                              <img
                                src="/images/case-studies/comm-1.png"
                                alt={`${cs.title} Group Call`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.06]"
                              />
                            </div>
                            <div className="hidden sm:block w-[76px] sm:w-[84px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-xl overflow-hidden rotate-6 translate-y-3 group-hover:-translate-y-1 group-hover:rotate-3 transition-all duration-500">
                              <img
                                src="/images/case-studies/comm-4.jpg"
                                alt={`${cs.title} Video Call`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.06]"
                              />
                            </div>
                          </div>
                        </div>
                      ) : cs.title.includes('HR Compliance Operations') ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.1)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span>ENcomplianceHR · PF Portal</span>
                          </div>

                          {/* Center Browser Window: Dashboard */}
                          <div className="relative w-[86%] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:scale-[1.03] group-hover:-rotate-1 transition-all duration-500">
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-rose-400" />
                              <span className="w-2 h-2 rounded-full bg-amber-400" />
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="ml-2 text-[9px] text-slate-400 font-mono truncate">
                                portal.encompliancehr.com
                              </span>
                            </div>
                            <img
                              src="/images/case-studies/epf-1.png"
                              alt={`${cs.title} Dashboard`}
                              loading="lazy"
                              className="w-full h-[195px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Status & Archival Card (Bottom Left) */}
                          <div className="absolute bottom-3 left-3 z-20 w-[42%] max-w-[165px] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-1.5 group-hover:-rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/epf-2.png"
                              alt={`${cs.title} Status & Archival`}
                              loading="lazy"
                              className="w-full h-[95px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating User Admin Card (Bottom Right) */}
                          <div className="absolute bottom-3 right-3 z-20 w-[42%] max-w-[165px] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-2 group-hover:rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/epf-3.png"
                              alt={`${cs.title} User Administration`}
                              loading="lazy"
                              className="w-full h-[95px] object-contain bg-white"
                            />
                          </div>
                        </div>
                      ) : cs.title.includes('Passenger Feedback') ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.12)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                            <span>AAI · Chennai Airport QR</span>
                          </div>

                          {/* Fanned 4-Phone Collage */}
                          <div className="relative flex items-center justify-center gap-2 pt-4">
                            <div className="w-[76px] sm:w-[86px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-xl overflow-hidden -rotate-6 translate-y-2 group-hover:-translate-y-1 group-hover:-rotate-3 transition-all duration-500">
                              <img
                                src="/images/case-studies/airport-feedback-4.png"
                                alt={`${cs.title} Rating`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.06]"
                              />
                            </div>
                            <div className="relative z-20 w-[88px] sm:w-[98px] rounded-[18px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-2 group-hover:scale-105 transition-all duration-500">
                              <img
                                src="/images/case-studies/airport-feedback-1.png"
                                alt={`${cs.title} Improvement Areas`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.06]"
                              />
                            </div>
                            <div className="relative z-10 w-[80px] sm:w-[88px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-xl overflow-hidden rotate-3 translate-y-1 group-hover:-translate-y-1.5 group-hover:rotate-1 transition-all duration-500">
                              <img
                                src="/images/case-studies/airport-feedback-2.png"
                                alt={`${cs.title} Contact Info`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.12]"
                              />
                            </div>
                            <div className="hidden sm:block w-[76px] sm:w-[84px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-xl overflow-hidden rotate-6 translate-y-3 group-hover:-translate-y-1 group-hover:rotate-3 transition-all duration-500">
                              <img
                                src="/images/case-studies/airport-feedback-3.png"
                                alt={`${cs.title} Thank You`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.06]"
                              />
                            </div>
                          </div>
                        </div>
                      ) : cs.title.includes('GoFuel Ecosystem') ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.12)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                            <span>GoFuel · Mobile Ecosystem</span>
                          </div>

                          {/* Fanned 4-Phone Collage */}
                          <div className="relative flex items-center justify-center gap-2 pt-4">
                            <div className="w-[76px] sm:w-[86px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-xl overflow-hidden -rotate-6 translate-y-2 group-hover:-translate-y-1 group-hover:-rotate-3 transition-all duration-500">
                              <img
                                src="/images/case-studies/gofuel-1.jpg"
                                alt={`${cs.title} Splash`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.06]"
                              />
                            </div>
                            <div className="relative z-20 w-[88px] sm:w-[98px] rounded-[18px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-2 group-hover:scale-105 transition-all duration-500">
                              <img
                                src="/images/case-studies/gofuel-2.png"
                                alt={`${cs.title} Order Fuel`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.06]"
                              />
                            </div>
                            <div className="relative z-10 w-[80px] sm:w-[88px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-xl overflow-hidden rotate-3 translate-y-1 group-hover:-translate-y-1.5 group-hover:rotate-1 transition-all duration-500">
                              <img
                                src="/images/case-studies/gofuel-3.jpg"
                                alt={`${cs.title} Location & Schedule`}
                                loading="lazy"
                                className="w-full h-auto object-contain"
                              />
                            </div>
                            <div className="hidden sm:block w-[76px] sm:w-[84px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-xl overflow-hidden rotate-6 translate-y-3 group-hover:-translate-y-1 group-hover:rotate-3 transition-all duration-500">
                              <img
                                src="/images/case-studies/gofuel-4.jpg"
                                alt={`${cs.title} Notification`}
                                loading="lazy"
                                className="w-full h-auto object-contain"
                              />
                            </div>
                          </div>
                        </div>
                      ) : cs.title.includes('Audit Management Platform') ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.12)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                            <span>Unified Audit · Superadmin Console</span>
                          </div>

                          {/* Center Browser Window: Overall Report */}
                          <div className="relative w-[86%] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:scale-[1.03] group-hover:-rotate-1 transition-all duration-500">
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-rose-400" />
                              <span className="w-2 h-2 rounded-full bg-amber-400" />
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="ml-2 text-[9px] text-slate-400 font-mono truncate">
                                audit.cygnusa.in
                              </span>
                            </div>
                            <img
                              src="/images/case-studies/audit-1.png"
                              alt={`${cs.title} Overall Report`}
                              loading="lazy"
                              className="w-full h-[195px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Constituencies Card (Bottom Left) */}
                          <div className="absolute bottom-3 left-3 z-20 w-[44%] max-w-[175px] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-1.5 group-hover:-rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/audit-2.png"
                              alt={`${cs.title} Constituencies`}
                              loading="lazy"
                              className="w-full h-[105px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Admin Login Card (Bottom Right) */}
                          <div className="absolute bottom-3 right-3 z-20 w-[44%] max-w-[175px] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-2 group-hover:rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/audit-3.jpg"
                              alt={`${cs.title} Admin Login`}
                              loading="lazy"
                              className="w-full h-[105px] object-contain bg-white"
                            />
                          </div>
                        </div>
                      ) : cs.title.includes('SOP Management System') ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                            <span>SOP Audit · Retail Outlets</span>
                          </div>

                          {/* Center Browser Window: Consolidated Report */}
                          <div className="relative w-[86%] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:scale-[1.03] group-hover:-rotate-1 transition-all duration-500">
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-rose-400" />
                              <span className="w-2 h-2 rounded-full bg-amber-400" />
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="ml-2 text-[9px] text-slate-400 font-mono truncate">
                                sop.cygnusa.in
                              </span>
                            </div>
                            <img
                              src="/images/case-studies/sop-2.jpg"
                              alt={`${cs.title} Consolidated Report`}
                              loading="lazy"
                              className="w-full h-[195px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Mobile Audits Card (Bottom Left) */}
                          <div className="absolute bottom-3 left-3 z-20 w-[44%] max-w-[175px] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-1.5 group-hover:-rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/sop-1.jpg"
                              alt={`${cs.title} Mobile Audits`}
                              loading="lazy"
                              className="w-full h-[105px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Checklists & Reports Card (Bottom Right) */}
                          <div className="absolute bottom-3 right-3 z-20 w-[44%] max-w-[175px] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-2 group-hover:rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/sop-3.jpg"
                              alt={`${cs.title} Checklists & Reports`}
                              loading="lazy"
                              className="w-full h-[105px] object-contain bg-white"
                            />
                          </div>
                        </div>
                      ) : cs.title.includes('Medical Exam Preparation') ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.12)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                            <span>Diya Academy · Medical LMS</span>
                          </div>

                          {/* Fanned 4-Phone Collage */}
                          <div className="relative flex items-center justify-center gap-2 pt-4">
                            <div className="w-[76px] sm:w-[86px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-xl overflow-hidden -rotate-6 translate-y-2 group-hover:-translate-y-1 group-hover:-rotate-3 transition-all duration-500">
                              <img
                                src="/images/case-studies/diya-lms-1.jpg"
                                alt={`${cs.title} App Version`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.06]"
                              />
                            </div>
                            <div className="relative z-20 w-[88px] sm:w-[98px] rounded-[18px] border-[3px] border-slate-900 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-2 group-hover:scale-105 transition-all duration-500">
                              <img
                                src="/images/case-studies/diya-lms-4.jpg"
                                alt={`${cs.title} Academy Dashboard`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.06]"
                              />
                            </div>
                            <div className="relative z-10 w-[80px] sm:w-[88px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-xl overflow-hidden rotate-3 translate-y-1 group-hover:-translate-y-1.5 group-hover:rotate-1 transition-all duration-500">
                              <img
                                src="/images/case-studies/diya-lms-2.jpg"
                                alt={`${cs.title} Purchases`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.06]"
                              />
                            </div>
                            <div className="hidden sm:block w-[76px] sm:w-[84px] rounded-[16px] border-[3px] border-slate-900 bg-white shadow-xl overflow-hidden rotate-6 translate-y-3 group-hover:-translate-y-1 group-hover:rotate-3 transition-all duration-500">
                              <img
                                src="/images/case-studies/diya-lms-3.jpg"
                                alt={`${cs.title} Subjects`}
                                loading="lazy"
                                className="w-full h-auto block scale-[1.06]"
                              />
                            </div>
                          </div>
                        </div>
                      ) : cs.title.includes('Medical Exam Preparation') ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.12)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                            <span>Diya Academy · Medical LMS</span>
                          </div>

                          {/* Center Browser Window: Academy Dashboard */}
                          <div className="relative w-[86%] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:scale-[1.03] group-hover:-rotate-1 transition-all duration-500">
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-rose-400" />
                              <span className="w-2 h-2 rounded-full bg-amber-400" />
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="ml-2 text-[9px] text-slate-400 font-mono truncate">
                                admin.diyaacademy.in
                              </span>
                            </div>
                            <img
                              src="/images/case-studies/diya-lms-4.jpg"
                              alt={`${cs.title} Academy Dashboard`}
                              loading="lazy"
                              className="w-full h-[195px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Subjects Card (Bottom Left) */}
                          <div className="absolute bottom-3 left-3 z-20 w-[40%] max-w-[155px] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-1.5 group-hover:-rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/diya-lms-3.jpg"
                              alt={`${cs.title} Subjects`}
                              loading="lazy"
                              className="w-full h-[95px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating App Version Control (Top Right) */}
                          <div className="absolute top-3 right-3 z-20 w-[38%] max-w-[145px] rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden group-hover:translate-y-1.5 group-hover:rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/diya-lms-1.jpg"
                              alt={`${cs.title} App Version Control`}
                              loading="lazy"
                              className="w-full h-[90px] object-contain bg-white"
                            />
                          </div>

                          {/* Floating Purchases Card (Bottom Right) */}
                          <div className="absolute bottom-3 right-3 z-20 w-[40%] max-w-[155px] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:-translate-y-2 group-hover:rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/diya-lms-2.jpg"
                              alt={`${cs.title} Purchases`}
                              loading="lazy"
                              className="w-full h-[95px] object-contain bg-white"
                            />
                          </div>
                        </div>
                      ) : cs.title.includes('E-Commerce') ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.12)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                            <span>E-Commerce · Storefront &amp; Admin</span>
                          </div>

                          {/* Center Browser Window */}
                          <div className="relative w-[90%] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:scale-[1.03] group-hover:-rotate-1 transition-all duration-500">
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-rose-400" />
                              <span className="w-2 h-2 rounded-full bg-amber-400" />
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="ml-2 text-[9px] text-slate-400 font-mono truncate">
                                store.cygnusa.in
                              </span>
                            </div>
                            <img
                              src="/images/case-studies/ecommerce-ui-1.jpg"
                              alt={`${cs.title} Storefront`}
                              loading="lazy"
                              className="w-full h-[230px] object-contain bg-white"
                            />
                          </div>
                        </div>
                      ) : cs.slug === 'ai-recruitment-platform' ? (
                        <div className="relative w-full h-full min-h-[380px] p-5 sm:p-6 bg-slate-50/80 bg-enterprise-dots flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.14)_0%,transparent_65%)] pointer-events-none" />

                          {/* Floating Status Pill */}
                          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10px] font-semibold text-cygnusa-void">
                            <span className="w-2 h-2 rounded-full bg-cygnusa-sky animate-pulse" />
                            <span>TLCx · AI Score &amp; Integrated ATS</span>
                          </div>

                          {/* Center Browser Window: AI Score Summary */}
                          <div className="relative w-[88%] rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden group-hover:scale-[1.03] group-hover:-rotate-1 transition-all duration-500">
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-rose-400" />
                              <span className="w-2 h-2 rounded-full bg-amber-400" />
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="ml-2 text-[9px] text-slate-400 font-mono truncate">
                                ats.tlcx.ai
                              </span>
                            </div>
                            <img
                              src="/images/case-studies/ats-ai-score.png"
                              alt={`${cs.title} AI Score`}
                              loading="lazy"
                              className="w-full h-auto block bg-white"
                            />
                          </div>

                          {/* Floating Preview Card (Top Right): Interviewer Table */}
                          <div className="hidden sm:block absolute top-3 right-3 z-20 w-[35%] max-w-[150px] rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden group-hover:translate-y-1.5 group-hover:rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/ats-interviewer.jpg"
                              alt="Interviewer Candidates"
                              loading="lazy"
                              className="w-full h-auto block bg-white"
                            />
                          </div>

                          {/* Floating Preview Card (Bottom Left): Bulk Upload */}
                          <div className="hidden sm:block absolute bottom-3 left-3 z-20 w-[35%] max-w-[150px] rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden group-hover:-translate-y-1.5 group-hover:-rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/ats-bulk-upload.jpg"
                              alt="Bulk Resume Upload"
                              loading="lazy"
                              className="w-full h-auto block bg-white"
                            />
                          </div>

                          {/* Floating Preview Card (Bottom Center): Question Bank */}
                          <div className="hidden sm:block absolute bottom-2 left-1/2 -translate-x-1/2 z-20 w-[32%] max-w-[138px] rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden group-hover:-translate-y-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/ats-question-bank.jpg"
                              alt="AI Question Bank"
                              loading="lazy"
                              className="w-full h-auto block bg-white"
                            />
                          </div>

                          {/* Floating Preview Card (Bottom Right): Test Summary */}
                          <div className="hidden sm:block absolute bottom-3 right-3 z-20 w-[35%] max-w-[150px] rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden group-hover:-translate-y-1.5 group-hover:rotate-1 transition-all duration-500">
                            <img
                              src="/images/case-studies/ats-test-summary.png"
                              alt="Test Summary & Answer Breakdown"
                              loading="lazy"
                              className="w-full h-auto block bg-white"
                            />
                          </div>
                        </div>
                      ) : (
                        <img
                          src={cs.imageUrl || DEFAULT_CASE_IMAGE}
                          alt={cs.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      )}
                    </div>

                    <div className={cn('lg:col-span-7 flex flex-col justify-between', isEven ? 'lg:order-2' : 'lg:order-1')}>
                      <div className="p-6 sm:p-8 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-sky font-heading">
                            {String(idx + 1).padStart(2, '0')} · {cs.domain}
                          </span>
                          <span className="px-3 py-1 bg-cygnusa-ether border border-cygnusa-border rounded-xl text-[11px] font-semibold text-cygnusa-cosmic leading-relaxed">
                            {cs.client}
                          </span>
                        </div>

                        <h2 className="text-xl font-bold font-heading text-cygnusa-void leading-snug">
                          {cs.title}
                        </h2>

                        <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed line-clamp-2">
                          {cs.challenge}
                        </p>

                        <ul className="space-y-1.5 pt-1">
                          {cs.impact.slice(0, 2).map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-cygnusa-void font-sans">
                              <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-green shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="px-6 sm:px-8 pb-6 pt-3 flex items-center justify-between gap-4 border-t border-cygnusa-border/60">
                        <span className="text-[11px] font-medium text-cygnusa-mist truncate">
                          {cs.servicesDelivered.slice(0, 3).join(' · ')}
                        </span>
                        <Button
                          type="button"
                          onClick={() => setSelectedCase(cs)}
                          variant="outline"
                          size="sm"
                          withArrow
                          className="shrink-0 border-cygnusa-cosmic/30 text-cygnusa-cosmic hover:bg-cygnusa-cosmic hover:text-white"
                        >
                          View Full Details
                        </Button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 3. CASE STUDY DETAIL MODAL                                            */}
      {/* ===================================================================== */}
      {selectedCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cygnusa-void/70 backdrop-blur-sm"
          onClick={() => setSelectedCase(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-cygnusa-border shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCase(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full border border-cygnusa-border flex items-center justify-center text-cygnusa-mist hover:text-cygnusa-void hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2 pr-10">
              <div className="flex flex-wrap items-center gap-2">
                <SectionEyebrow align="left">{selectedCase.domain}</SectionEyebrow>
                <span className="px-3 py-0.5 bg-cygnusa-ether border border-cygnusa-border rounded-full text-xs font-semibold text-cygnusa-cosmic">
                  Client: {selectedCase.client}
                </span>
              </div>
              <h2
                id="case-study-modal-title"
                className="text-xl sm:text-2xl font-bold font-heading text-cygnusa-void leading-[1.65]"
              >
                {selectedCase.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cygnusa-sky font-heading">
                  Business Challenge
                </h3>
                <p className="text-sm text-cygnusa-mist font-sans leading-relaxed">
                  {selectedCase.challenge}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading">
                  Engineered Solution
                </h3>
                <p className="text-sm text-cygnusa-mist font-sans leading-relaxed">
                  {selectedCase.solution}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cygnusa-green font-heading">
                Measurable Impact
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedCase.impact.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-cygnusa-void font-sans">
                    <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedCase.gallery && selectedCase.gallery.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading">
                  Platform Screens ({selectedCase.gallery.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {selectedCase.gallery.map((screen, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden shadow-sm"
                    >
                      <img
                        src={screen.src}
                        alt={screen.label}
                        loading="lazy"
                        className="w-full h-36 object-cover object-top bg-white"
                      />
                      <div className="px-3 py-1.5 text-[11px] font-medium text-cygnusa-void border-t border-slate-200/80 truncate">
                        {screen.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-cygnusa-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {selectedCase.servicesDelivered.map((srv, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 sm:px-3 sm:py-1 bg-cygnusa-ether border border-cygnusa-border rounded-full text-[11px] sm:text-xs font-medium text-cygnusa-void"
                  >
                    {srv}
                  </span>
                ))}
              </div>
              <Button
                onClick={() => {
                  const title = selectedCase.title;
                  setSelectedCase(null);
                  openEnquiry({
                    topic: 'Software & Product Engineering',
                    source: `Case Study: ${title}`,
                  });
                }}
                variant="primary"
                size="sm"
                withArrow
                className="bg-cygnusa-cosmic hover:bg-cygnusa-void text-white shrink-0 cursor-pointer"
              >
                Build a Similar Solution
              </Button>
            </div>
          </div>
        </div>
      )}

      <ContactCTASection />
    </>
  );
};
