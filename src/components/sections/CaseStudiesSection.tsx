import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/common/Button';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { CASE_STUDIES, CaseStudyItem } from '@/data/caseStudies';
import { Reveal } from '@/components/common/Reveal';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ProjectDetailModal } from './ProjectDetailModal';

const CASE_STUDY_IMAGES: Record<string, string> = {
  'cs-1': 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
  'cs-2': 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  'cs-3': 'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1000&q=80',
  'cs-4': 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=80',
  'cs-5': 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80',
  'cs-6': 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80',
};

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Projects' },
  { id: 'manufacturing', label: 'Automotive & Parts' },
  { id: 'energy-utilities', label: 'Energy & FuelTech' },
  { id: 'aviation', label: 'Aviation' },
  { id: 'professional-services', label: 'Enterprise HR & Ops' },
];

export const CaseStudiesSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = React.useState<CaseStudyItem | null>(null);
  const getImage = (cs: CaseStudyItem) =>
    CASE_STUDY_IMAGES[cs.id] || cs.imageUrl || CASE_STUDY_IMAGES['cs-1'];
  const featuredCases = CASE_STUDIES.filter((cs) => cs.featured).slice(0, 3);
  const primaryCase = featuredCases[0];
  const secondaryCases = featuredCases.slice(1, 3);

  return (
    <section
      id="case-studies"
      className="bg-white py-16 md:py-24 border-b border-slate-100 scroll-mt-24 relative"
    >
      <div id="section-case-studies" className="scroll-mt-24" />
      <Container>
        {/* Top Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl space-y-2.5">
            <SectionEyebrow align="left">
              Interactive Project Showcase
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-cygnusa-void tracking-normal leading-[1.65]">
              Case Studies &amp; Delivery Highlights
            </h2>
            <p className="text-sm text-cygnusa-mist font-sans leading-relaxed">
              Representative enterprise software deployments, cloud transformations, and mission-critical operations delivered across global industries.
            </p>
          </div>

          <Button
            href="/estimate"
            variant="outline"
            size="md"
            withArrow
            className="rounded-full bg-white border-cygnusa-border text-cygnusa-void hover:border-cygnusa-cosmic hover:text-cygnusa-cosmic shrink-0"
          >
            Scope Your Project
          </Button>
        </div>

        {/* Modern Asymmetric Spotlight + 2 Stacked Horizontal Case Cards */}
        {primaryCase && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left: Featured Dark Navy Spotlight Case Study (6 cols) */}
            <Reveal className="lg:col-span-6 flex">
              <Link
                to={`/case-studies#${primaryCase.id}`}
                className="group relative w-full rounded-3xl overflow-hidden bg-cygnusa-void text-white border border-slate-800 shadow-xl flex flex-col justify-between p-7 sm:p-9 min-h-[420px] hover:-translate-y-1 transition-all duration-300"
              >
                <img
                  src={CASE_STUDY_IMAGES[primaryCase.id] || primaryCase.imageUrl || CASE_STUDY_IMAGES['cs-1']}
                  alt={primaryCase.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 group-hover:opacity-50 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-void via-cygnusa-void/80 to-cygnusa-void/30" />

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-[11px] font-bold uppercase tracking-wider text-cygnusa-sky font-heading">
                    {primaryCase.domain}
                  </span>
                  {primaryCase.metrics?.[0] && (
                    <span className="px-3.5 py-1 rounded-full bg-cygnusa-green/20 text-emerald-300 border border-cygnusa-green/40 text-xs font-bold font-heading shadow-sm">
                      {primaryCase.metrics[0].value} {primaryCase.metrics[0].label}
                    </span>
                  )}
                </div>

                <div className="relative z-10 mt-auto pt-12 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-300 font-heading block">
                    {primaryCase.client}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white group-hover:text-cygnusa-sky transition-colors leading-[1.65]">
                    {primaryCase.title}
                  </h3>
                  <p className="text-sm text-slate-200 font-sans leading-relaxed line-clamp-3">
                    {primaryCase.solution}
                  </p>
                  <div className="pt-2 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-xs font-bold transition-colors">
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>

            {/* Right: 2 Stacked Horizontal Case Study Cards (6 cols) */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              {secondaryCases.map((cs, idx) => (
                <Reveal key={cs.id} delay={0.08 + idx * 0.08} className="flex-1 flex">
                <Link
                  to={`/case-studies#${cs.id}`}
                  className="group flex-1 w-full grid grid-cols-1 sm:grid-cols-12 rounded-2xl overflow-hidden bg-cygnusa-ether-slate border border-cygnusa-border shadow-subtle hover:shadow-card-hover hover:-translate-y-1 hover:border-cygnusa-sky/50 transition-all duration-300"
                >
                  <div className="sm:col-span-5 relative min-h-[190px] bg-slate-950 overflow-hidden">
                    <img
                      src={CASE_STUDY_IMAGES[cs.id] || cs.imageUrl || CASE_STUDY_IMAGES['cs-1']}
                      alt={cs.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 max-w-[calc(100%-24px)] truncate px-2.5 py-1 rounded-full bg-white/95 text-cygnusa-cosmic text-[10px] font-bold font-heading shadow-xs">
                      {cs.domain}
                    </span>
                  </div>

                  <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-3 bg-white">
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading block truncate">
                        {cs.client}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors leading-[1.65]">
                        {cs.title}
                      </h3>
                      <p className="text-xs text-cygnusa-mist font-sans leading-relaxed line-clamp-2">
                        {cs.solution}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      {cs.metrics?.[0] ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cygnusa-void">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-green shrink-0" />
                          <span className="truncate">
                            {cs.metrics[0].value} {cs.metrics[0].label}
                          </span>
                        </span>
                      ) : (
                        <span />
                      )}
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-cygnusa-cosmic group-hover:text-cygnusa-sky shrink-0">
                        <span>Read</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </Container>

      <ProjectDetailModal
        project={selectedProject}
        imageUrl={selectedProject ? getImage(selectedProject) : ''}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
