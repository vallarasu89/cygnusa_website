import React from 'react';
import { Link } from 'react-router-dom';
import { MegaMenuCategory } from '@/data/navigation';
import { ArrowRight } from 'lucide-react';
import { handleSectionLinkNavigation } from '@/lib/scrollUtils';

interface MegaMenuContentProps {
  category: MegaMenuCategory;
  onLinkClick: () => void;
}

export const MegaMenuContent: React.FC<MegaMenuContentProps> = ({
  category,
  onLinkClick,
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    handleSectionLinkNavigation(e, href, onLinkClick);
  };

  return (
    <div className="w-full h-full bg-white p-6 lg:p-7 border-r border-cygnusa-border/80 flex flex-col justify-start">
      {/* Category Heading & Description */}
      <div className="mb-4 pb-3.5 border-b border-cygnusa-border/70">
        <h3 className="text-lg sm:text-xl font-bold font-heading text-cygnusa-void tracking-tight leading-snug">
          {category.heading}
        </h3>
        <p className="mt-1.5 text-xs sm:text-[13px] text-cygnusa-mist leading-relaxed font-sans max-w-xl">
          {category.description}
        </p>
      </div>

      {/* Editorial Submenu Rows */}
      <div className="divide-y divide-cygnusa-border/50 max-h-[320px] overflow-y-auto overflow-x-hidden pr-2">
        {category.links.map((link, index) => (
          <Link
            key={index}
            to={link.href}
            onClick={(e) => handleLinkClick(e, link.href)}
            className="group block py-2.5 px-3 -mx-3 rounded-[5px] hover:bg-cygnusa-ether/60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky/40"
          >
            <div className="flex items-center justify-between text-sm font-semibold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors duration-150">
              <span>{link.title}</span>
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 text-cygnusa-sky shrink-0 ml-2" />
            </div>
            <p className="mt-0.5 text-xs text-cygnusa-mist leading-relaxed font-sans">
              {link.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};
