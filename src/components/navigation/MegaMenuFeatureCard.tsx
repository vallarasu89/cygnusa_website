import React from 'react';
import { Link } from 'react-router-dom';
import { MegaMenuCategory } from '@/data/navigation';
import { ArrowRight } from 'lucide-react';
import { handleSectionLinkNavigation } from '@/lib/scrollUtils';

interface MegaMenuFeatureCardProps {
  card: MegaMenuCategory['featureCard'];
  onLinkClick: () => void;
}

export const MegaMenuFeatureCard: React.FC<MegaMenuFeatureCardProps> = ({
  card,
  onLinkClick,
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    handleSectionLinkNavigation(e, href, onLinkClick);
  };

  return (
    <div className="w-full h-full bg-slate-50/70 p-6 lg:p-7 flex flex-col justify-start">
      <div className="bg-white border border-cygnusa-border rounded-[8px] overflow-hidden shadow-subtle hover:shadow-card transition-shadow duration-200 flex flex-col h-full">
        {/* Feature Image Banner */}
        <div className="aspect-[16/9] w-full relative overflow-hidden bg-white border-b border-cygnusa-border group p-4 flex items-center justify-center">
          <img
            src={card.image}
            alt={card.title}
            className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>

        {/* Card Body */}
        <div className="p-5 flex flex-col flex-1 justify-between">
          <div>
            <div className="inline-flex items-center gap-2 mb-1.5">
              <span className="w-4 h-[2px] bg-cygnusa-gold rounded-full" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-cygnusa-cosmic font-heading">
                Featured Focus
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-bold font-heading text-cygnusa-void leading-snug">
              {card.title}
            </h4>
            <p className="mt-1.5 text-xs text-cygnusa-mist leading-relaxed font-sans">
              {card.description}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-cygnusa-border/60">
            <Link
              to={card.linkHref}
              onClick={(e) => handleLinkClick(e, card.linkHref)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cygnusa-sky hover:text-cygnusa-cosmic transition-colors group"
            >
              <span>{card.linkText}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
