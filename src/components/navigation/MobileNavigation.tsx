import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION_DATA, NavItem } from '@/data/navigation';
import {
  buildDynamicInsightsMegaMenuCategories,
  fetchDynamicInsightsData,
} from '@/lib/insightsApi';
import { X, ChevronDown, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { cn } from '@/lib/utils';
import { handleSectionLinkNavigation } from '@/lib/scrollUtils';
import { useEnquiryModal } from '@/context/EnquiryModalContext';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  onClose,
}) => {
  const { openEnquiry } = useEnquiryModal();
  const [expandedNavId, setExpandedNavId] = useState<string | null>(null);
  const [navData, setNavData] = useState<NavItem[]>(NAVIGATION_DATA);
  const location = useLocation();

  useEffect(() => {
    let active = true;
    void fetchDynamicInsightsData().then(({ categories, insights }) => {
      if (!active || categories.length === 0) return;
      const dynamicInsightCategories = buildDynamicInsightsMegaMenuCategories(categories, insights);
      setNavData(
        NAVIGATION_DATA.map((item) =>
          item.id === 'insights' ? { ...item, categories: dynamicInsightCategories } : item,
        ),
      );
    });
    return () => {
      active = false;
    };
  }, []);

  // Close when route changes
  useEffect(() => {
    onClose();
  }, [location.pathname]);

  // Close on Escape key & lock background scroll when open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    handleSectionLinkNavigation(e, href, onClose);
  };

  const toggleSection = (id: string) => {
    setExpandedNavId((prev) => (prev === id ? null : id));
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-cygnusa-void/50 lg:hidden flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl animate-mega-menu">
        {/* Mobile Header with Logo & Close Button */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-cygnusa-border bg-white">
          <Link to="/" onClick={onClose} className="flex items-center gap-2">
            <img
              src="/logos/cygnusa-logo-transparent.png"
              alt="CYGNUSA Technologies"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-2 text-cygnusa-void hover:text-cygnusa-sky hover:bg-slate-100 rounded-[5px] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Navigation List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
          {navData.map((item: NavItem) => {
            const isExpanded = expandedNavId === item.id;
            return (
              <div key={item.id} className="border-b border-cygnusa-border/60 pb-2">
                <button
                  type="button"
                  onClick={() => toggleSection(item.id)}
                  className="w-full flex items-center justify-between py-3 text-left font-heading font-semibold text-base text-cygnusa-void hover:text-cygnusa-cosmic transition-colors"
                  aria-expanded={isExpanded}
                  aria-controls={`mobile-nav-${item.id}`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 text-slate-400 transition-transform duration-200',
                      isExpanded && 'rotate-180 text-cygnusa-sky'
                    )}
                  />
                </button>

                {/* Subcategories Accordion */}
                {isExpanded && item.categories && (
                  <div
                    id={`mobile-nav-${item.id}`}
                    className="pl-3 pr-2 py-2.5 space-y-3 bg-cygnusa-ether/60 rounded-[5px] mb-2"
                  >
                    {item.categories.map((cat) => (
                      <div key={cat.id} className="space-y-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-cygnusa-cosmic block">
                          {cat.title}
                        </span>
                        <div className="pl-2 space-y-1.5 border-l-2 border-cygnusa-sky/50">
                          {cat.links.map((link, lIdx) => (
                            <Link
                              key={lIdx}
                              to={link.href}
                              onClick={(e) => handleLinkClick(e, link.href)}
                              className="block py-1 text-sm text-cygnusa-mist hover:text-cygnusa-sky transition-colors"
                            >
                              {link.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* Quick Direct Links */}
          <div className="pt-4 space-y-2">
            <Link
              to="/about"
              onClick={onClose}
              className="block py-2 font-heading font-semibold text-sm text-cygnusa-void hover:text-cygnusa-sky"
            >
              About CYGNUSA
            </Link>
            <Link
              to="/case-studies"
              onClick={onClose}
              className="block py-2 font-heading font-semibold text-sm text-cygnusa-void hover:text-cygnusa-sky"
            >
              Case Studies
            </Link>
            <Link
              to="/contact"
              onClick={onClose}
              className="block py-2 font-heading font-semibold text-sm text-cygnusa-void hover:text-cygnusa-sky"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Mobile Drawer Footer with Contact Info & CTA */}
        <div className="p-6 border-t border-cygnusa-border bg-slate-50 space-y-4">
          <Button
            variant="primary"
            size="lg"
            className="w-full text-center rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white cursor-pointer"
            onClick={() => {
              onClose();
              openEnquiry({ source: 'Mobile Menu CTA' });
            }}
          >
            Contact Sales
          </Button>

          <div className="space-y-2 text-xs text-cygnusa-mist pt-2">
            <a
              href="mailto:sales@cygnusa.in"
              className="flex items-center gap-2 hover:text-cygnusa-sky"
            >
              <Mail className="w-3.5 h-3.5 text-cygnusa-sky" />
              <span>sales@cygnusa.in</span>
            </a>
            <a
              href="tel:+919884081174"
              className="flex items-center gap-2 hover:text-cygnusa-sky"
            >
              <Phone className="w-3.5 h-3.5 text-cygnusa-sky" />
              <span>+91-98840 81174</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
