import React, { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { CASE_STUDIES, CaseStudyItem } from '@/data/caseStudies';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { EditorialCaseCard } from '@/components/common/EditorialCaseCard';
import { ProjectDetailModal } from '@/components/sections/ProjectDetailModal';
import { Button } from '@/components/common/Button';
import { cn } from '@/lib/utils';

const CASE_STUDY_IMAGES: Record<string, string> = {
  'cs-1':
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
  'cs-2':
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  'cs-3':
    'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=80',
  'cs-4':
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
};

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Projects' },
  { id: 'manufacturing', label: 'Automotive & Parts' },
  { id: 'energy-utilities', label: 'Energy & FuelTech' },
  { id: 'aviation', label: 'Aviation' },
  { id: 'professional-services', label: 'Enterprise HR & Ops' },
];

export const CaseStudiesSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<CaseStudyItem | null>(null);

  const visibleCases =
    activeFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.industrySlug === activeFilter);

  const getImage = (cs: CaseStudyItem) =>
    CASE_STUDY_IMAGES[cs.id] || cs.imageUrl || CASE_STUDY_IMAGES['cs-1'];

  return (
    <section
      id="case-studies"
      className="bg-cygnusa-ether/70 py-16 md:py-24 border-b border-cygnusa-border scroll-mt-24 relative"
    >
      <div id="section-case-studies" className="scroll-mt-24" />
      <Container>
        {/* Top Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl space-y-2.5">
            <SectionEyebrow align="left">
              Interactive Project Showcase
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-cygnusa-void tracking-tight leading-tight">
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
            className="rounded-[5px] bg-white border-cygnusa-border text-cygnusa-void hover:border-cygnusa-cosmic hover:text-cygnusa-cosmic shrink-0"
          >
            Scope Your Project
          </Button>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filter projects by industry"
        >
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === opt.id}
              onClick={() => setActiveFilter(opt.id)}
              className={cn(
                'px-3.5 py-2 rounded-[5px] text-xs font-semibold font-heading border transition-all',
                activeFilter === opt.id
                  ? 'bg-cygnusa-cosmic text-white border-cygnusa-cosmic shadow-subtle'
                  : 'bg-white text-cygnusa-void border-cygnusa-border hover:border-cygnusa-sky/60'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Overlapping Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {visibleCases.map((cs) => (
            <EditorialCaseCard
              key={cs.id}
              cs={cs}
              imageUrl={getImage(cs)}
              onQuickView={setSelectedProject}
            />
          ))}
        </div>
      </Container>

      <ProjectDetailModal
        project={selectedProject}
        imageUrl={selectedProject ? getImage(selectedProject) : ''}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default CaseStudiesSection;
