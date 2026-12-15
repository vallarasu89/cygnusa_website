import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CaseStudyItem } from '@/data/caseStudies';
import { X, CheckCircle2, ArrowRight, Layers } from 'lucide-react';
import { Button } from '@/components/common/Button';

interface ProjectDetailModalProps {
  project: CaseStudyItem | null;
  imageUrl: string;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  imageUrl,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-cygnusa-void/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-cygnusa-border shadow-mega-menu"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Banner Image */}
        <div className="relative h-52 sm:h-64 bg-cygnusa-void overflow-hidden">
          <img
            src={imageUrl}
            alt={project.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-void/90 via-cygnusa-void/40 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 text-cygnusa-void hover:bg-white flex items-center justify-center shadow-sm transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <span className="inline-block px-2.5 py-1 rounded-[5px] bg-cygnusa-sky text-white text-[11px] font-semibold font-heading mb-2">
              {project.domain}
            </span>
            <h3
              id="project-modal-title"
              className="text-xl sm:text-2xl font-bold font-heading leading-[1.65]"
            >
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">
              Client: {project.client}
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Key Verified Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="bg-cygnusa-ether border border-cygnusa-border rounded-lg p-3.5"
              >
                <div className="text-lg sm:text-xl font-bold font-heading text-cygnusa-cosmic">
                  {m.value}
                </div>
                <div className="text-xs text-cygnusa-mist mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-cygnusa-void font-heading">
                Business Challenge
              </h4>
              <p className="text-sm text-cygnusa-mist leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-cygnusa-void font-heading">
                Engineered Solution
              </h4>
              <p className="text-sm text-cygnusa-mist leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Measurable Outcomes */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cygnusa-void font-heading">
              Verified Project Outcomes
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.impact.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs sm:text-sm text-cygnusa-void"
                >
                  <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Stack */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cygnusa-void font-heading flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-cygnusa-sky" />
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologiesUsed.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-[5px] bg-slate-100 border border-cygnusa-border text-xs font-medium text-cygnusa-void"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-cygnusa-border flex flex-wrap items-center justify-between gap-3">
            <Link
              to={`/case-studies#${project.slug}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cygnusa-cosmic hover:text-cygnusa-sky transition-colors"
            >
              View Full Case Study
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Button
              href="/estimate"
              variant="primary"
              size="sm"
              withArrow
              onClick={onClose}
              className="rounded-[5px]"
            >
              Scope a Similar Project
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
