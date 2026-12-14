import React from 'react';
import { Link } from 'react-router-dom';
import { CaseStudyItem } from '@/data/caseStudies';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface EditorialCaseCardProps {
  cs: CaseStudyItem;
  imageUrl: string;
  onQuickView?: (cs: CaseStudyItem) => void;
}

/**
 * Overlapping editorial case study card:
 * Top 16:10 photography with floating domain tag, overlapped by a clean white
 * content card with client kicker, title, summary, tech tags, verified metric pill, and action row.
 */
export const EditorialCaseCard: React.FC<EditorialCaseCardProps> = ({
  cs,
  imageUrl,
  onQuickView,
}) => {
  const topMetric = cs.metrics[0];
  const highlightText = topMetric
    ? `${topMetric.value} ${topMetric.label}`
    : cs.impact[0] || 'Production verified deployment';

  return (
    <article className="group flex flex-col h-full">
      {/* Top Image Frame */}
      <div className="relative rounded-xl overflow-hidden bg-cygnusa-void aspect-[16/10] border border-cygnusa-border shadow-subtle">
        <img
          src={imageUrl}
          alt={cs.title}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
        />
        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-[5px] bg-white text-cygnusa-cosmic text-[11px] font-semibold font-heading shadow-xs border border-cygnusa-border/60">
          {cs.domain}
        </span>
      </div>

      {/* Overlapping Elevated White Card */}
      <div className="relative z-10 -mt-10 mx-3 sm:mx-4 flex-1 bg-white rounded-xl border border-cygnusa-border p-5 sm:p-6 shadow-card group-hover:shadow-card-hover group-hover:-translate-y-1 group-hover:border-cygnusa-sky/50 transition-all duration-200 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading block truncate">
            {cs.client}
          </span>

          <h3 className="text-base sm:text-[17px] font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors leading-snug line-clamp-2">
            <Link to={`/case-studies#${cs.slug}`}>{cs.title}</Link>
          </h3>

          <p className="text-xs text-cygnusa-mist font-sans leading-relaxed line-clamp-3">
            {cs.solution || cs.challenge}
          </p>
        </div>

        <div className="space-y-4">
          {/* Technology Stack Tags */}
          {cs.technologiesUsed.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {cs.technologiesUsed.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-[4px] bg-slate-100 border border-cygnusa-border/70 text-[10px] font-medium text-cygnusa-void"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Verified Outcome Highlight Pill */}
          <div className="px-3 py-2 rounded-[5px] bg-cygnusa-ether border border-cygnusa-border/80 flex items-center gap-2 text-xs text-cygnusa-void font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-cygnusa-green shrink-0" />
            <span className="truncate">{highlightText}</span>
          </div>

          {/* Bottom Action Row */}
          <div className="pt-3 border-t border-cygnusa-border/70 flex items-center justify-between gap-2">
            {onQuickView ? (
              <button
                type="button"
                onClick={() => onQuickView(cs)}
                className="text-xs font-semibold text-cygnusa-cosmic hover:text-cygnusa-sky transition-colors"
              >
                Inspect Project
              </button>
            ) : (
              <Link
                to={`/case-studies#${cs.slug}`}
                className="text-xs font-semibold text-cygnusa-cosmic group-hover:text-cygnusa-sky transition-colors"
              >
                Read Case Study
              </Link>
            )}
            <Link
              to={`/case-studies#${cs.slug}`}
              aria-label={`Read ${cs.title}`}
              className="w-8 h-8 rounded-full border border-cygnusa-border flex items-center justify-center text-cygnusa-cosmic group-hover:bg-cygnusa-cosmic group-hover:text-white group-hover:border-cygnusa-cosmic transition-all duration-150 shrink-0"
            >
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
