import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION_DATA, NavItem } from '@/data/navigation';
import {
  buildDynamicInsightsMegaMenuCategories,
  fetchDynamicInsightsData,
} from '@/lib/insightsApi';
import { MegaMenu } from './MegaMenu';
import { MobileNavigation } from './MobileNavigation';
import { Search, Menu, ArrowRight, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';
import { scrollToTargetElement } from '@/lib/scrollUtils';
import { useEnquiryModal } from '@/context/EnquiryModalContext';

export const Navbar: React.FC = () => {
  const { openEnquiry } = useEnquiryModal();
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hideForSubNav, setHideForSubNav] = useState(false);
  const [navData, setNavData] = useState<NavItem[]>(NAVIGATION_DATA);
  const location = useLocation();
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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

  // Page Scroll Progress Bar (Hitachi Vantara Reference)
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const activeNavItem = navData.find((item) => item.id === activeMenuId);

  // Close submenu and reset sub-nav override on route change
  useEffect(() => {
    setActiveMenuId(null);
    setHideForSubNav(false);
  }, [location.pathname]);

  // Listen for sticky page sub-nav handoff
  useEffect(() => {
    const handleSubNavSticky = (e: Event) => {
      const customEvent = e as CustomEvent<boolean>;
      setHideForSubNav(Boolean(customEvent.detail));
      if (customEvent.detail) {
        setActiveMenuId(null);
      }
    };
    window.addEventListener('cygnusa:subnav-sticky', handleSubNavSticky);
    return () => window.removeEventListener('cygnusa:subnav-sticky', handleSubNavSticky);
  }, []);

  // Scroll detection for sticky header transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (itemId: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveMenuId(itemId);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveMenuId(null);
    }, 220);
  };

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    setActiveMenuId(null);
    const isHome = location.pathname === '/' || location.pathname === '';
    if (isHome) {
      if (item.id === 'solutions') {
        e.preventDefault();
        scrollToTargetElement('solutions', true);
        return;
      }
      if (item.id === 'why-cygnusa') {
        e.preventDefault();
        scrollToTargetElement('trust', true);
        return;
      }
      if (item.id === 'insights') {
        e.preventDefault();
        scrollToTargetElement('insights', true);
        return;
      }
    }
  };

  return (
    <>
      {/* Global Page Scroll Progress Bar (CYGNUSA Brand Theme) */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-slate-200/40 pointer-events-none z-50 overflow-hidden">
        <motion.div
          style={{ scaleX }}
          className="h-full w-full bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cyan-400 origin-left shadow-[0_0_8px_rgba(14,165,233,0.5)]"
        />
      </div>

      <header
        onMouseLeave={handleMouseLeave}
        className={cn(
          'z-40 w-full transition-all duration-200',
          location.pathname === '/'
            ? cn(
              'fixed top-0 left-0 right-0',
              isScrolled ? 'bg-white border-b border-cygnusa-border shadow-sm' : 'bg-transparent border-b border-transparent'
            )
            : 'sticky top-0 bg-white border-b border-cygnusa-border shadow-subtle',
          hideForSubNav && '-translate-y-full opacity-0 pointer-events-none'
        )}
      >
        <div
          className={cn(
            'w-full bg-transparent transition-all duration-200',
            isScrolled ? 'h-[76px]' : 'h-[84px]'
          )}
        >
          <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
            {/* Left: The Official CYGNUSA Logo */}
            <Link
              to="/"
              className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky rounded transition-transform duration-150 hover:opacity-95"
              aria-label="CYGNUSA Technologies Home"
              onClick={() => setActiveMenuId(null)}
            >
              <img
                src={!isScrolled && location.pathname === '/' ? '/logos/cygnusa-logo-white.png' : '/logos/cygnusa-logo.jpg'}
                alt="CYGNUSA Technologies"
                className={cn(
                  'w-auto object-contain transition-all duration-200',
                  !isScrolled && location.pathname === '/'
                    ? 'h-9 sm:h-10 md:h-11'
                    : 'h-11 sm:h-12 md:h-14'
                )}
              />
            </Link>

            {/* Centre: Desktop Menu with Clean Enterprise Navigation */}
            <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1 h-full" aria-label="Main Navigation">
              {NAVIGATION_DATA.map((item) => {
                const isOpen = activeMenuId === item.id;
                const isCurrentPath = location.pathname.startsWith(item.href) && item.href !== '/';
                const isActive = isOpen || isCurrentPath;
                const hasSubNav = Boolean(item.categories && item.categories.length > 0);

                return (
                  <div
                    key={item.id}
                    className="relative h-full flex items-center"
                    onMouseEnter={() => handleMouseEnter(item.id)}
                    onFocus={() => handleMouseEnter(item.id)}
                  >
                    <Link
                      to={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') setActiveMenuId(null);
                      }}
                      aria-expanded={isOpen}
                      aria-haspopup={hasSubNav}
                      aria-controls={hasSubNav ? `mega-menu-${item.id}` : undefined}
                      className={cn(
                        'group flex items-center gap-1 px-2.5 xl:px-3 py-2 text-xs md:text-sm font-semibold font-sans tracking-normal whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky/40 rounded-full bg-transparent',
                        !isScrolled && location.pathname === '/'
                          ? isActive
                            ? 'text-cygnusa-sky font-semibold'
                            : 'text-white hover:text-cygnusa-sky'
                          : isActive
                            ? 'text-cygnusa-cosmic font-semibold'
                            : 'text-cygnusa-void hover:text-cygnusa-cosmic'
                      )}
                    >
                      <span>{item.label}</span>
                      {hasSubNav && (
                        <ChevronDown
                          className={cn(
                            'w-3.5 h-3.5 transition-transform duration-200 shrink-0',
                            isOpen
                              ? 'rotate-180 text-cygnusa-sky'
                              : !isScrolled && location.pathname === '/'
                                ? 'text-slate-300 group-hover:text-cygnusa-sky'
                                : 'text-slate-400 group-hover:text-cygnusa-cosmic'
                          )}
                        />
                      )}
                    </Link>
                  </div>
                );
              })}
            </nav>

            {/* Right: Search + Unique Premium Action Button */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              {/* Refined Search Trigger */}
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                className={cn(
                  'p-2.5 hover:text-cygnusa-sky transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky bg-transparent',
                  !isScrolled && location.pathname === '/' ? 'text-white' : 'text-cygnusa-void'
                )}
                aria-label="Search website"
                title="Search website"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Enterprise CTA Button */}
              <div className="hidden sm:block">
                <button
                  type="button"
                  onClick={() => openEnquiry({ source: 'Header Talk to Us' })}
                  className="group inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-xs md:text-sm font-semibold font-sans tracking-wide whitespace-nowrap shrink-0 shadow-sm transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <span>Talk to Us</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </button>
              </div>

              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className={cn(
                  'lg:hidden p-2 hover:text-cygnusa-sky transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky bg-transparent',
                  !isScrolled && location.pathname === '/' ? 'text-white' : 'text-cygnusa-void'
                )}
                aria-label="Open mobile menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Global Mega Menu Dropdown with Smooth Animation & Dimmed Backdrop */}
        <AnimatePresence>
          {activeNavItem && (
            <div key={`mega-wrapper-${activeNavItem.id}`}>
              {/* Dimmed backdrop overlay below navbar to focus on the submenu */}
              <motion.div
                key="mega-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={() => setActiveMenuId(null)}
                className={cn(
                  'fixed inset-0 bg-transparent z-40',
                  isScrolled ? 'top-[76px]' : 'top-[84px]'
                )}
              />

              <MegaMenu
                activeNavItem={activeNavItem}
                isOpen={Boolean(activeMenuId)}
                onClose={() => setActiveMenuId(null)}
                onMouseEnter={() => {
                  if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                }}
                onMouseLeave={handleMouseLeave}
              />
            </div>
          )}
        </AnimatePresence>

        {/* Global Search Overlay */}
        {searchOpen && (
          <div className="border-t border-cygnusa-border bg-slate-50 py-3.5 px-4 sm:px-8 animate-mega-menu shadow-md">
            <div className="max-w-2xl mx-auto flex items-center gap-3">
              <Search className="w-5 h-5 text-cygnusa-sky" />
              <input
                type="text"
                placeholder="Search solutions, services, case studies or insights..."
                autoFocus
                className="w-full bg-transparent border-none text-sm text-cygnusa-void focus:outline-none placeholder:text-slate-400 font-sans"
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setSearchOpen(false);
                }}
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs font-semibold text-cygnusa-mist hover:text-cygnusa-void uppercase px-2 py-1 rounded bg-slate-200/60"
              >
                ESC
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
};
