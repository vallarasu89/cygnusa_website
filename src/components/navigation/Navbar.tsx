import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NAVIGATION_DATA, NavItem } from '@/data/navigation';
import {
  buildDynamicInsightsMegaMenuCategories,
  fetchDynamicInsightsData,
} from '@/lib/insightsApi';
import { MegaMenu } from './MegaMenu';
import { MobileNavigation } from './MobileNavigation';
import { Search, Menu, ArrowRight, ChevronDown, X } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { scrollToTargetElement } from '@/lib/scrollUtils';
import { useEnquiryModal } from '@/context/EnquiryModalContext';

export const Navbar: React.FC = () => {
  const { openEnquiry } = useEnquiryModal();
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [hideForSubNav, setHideForSubNav] = useState(false);
  const [navData, setNavData] = useState<NavItem[]>(NAVIGATION_DATA);
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const isHome = location.pathname === '/' || location.pathname === '';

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

  // Page Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const activeNavItem = navData.find((item) => item.id === activeMenuId);

  // Flatten navigation items for fast instant search suggestions
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const matches: Array<{ title: string; subtitle: string; href: string }> = [];
    const seen = new Set<string>();

    for (const item of navData) {
      if (item.label.toLowerCase().includes(q) && !seen.has(item.href)) {
        seen.add(item.href);
        matches.push({ title: item.label, subtitle: 'Section', href: item.href });
      }
      for (const cat of item.categories ?? []) {
        for (const link of cat.links) {
          if (
            (link.title.toLowerCase().includes(q) ||
              link.description.toLowerCase().includes(q)) &&
            !seen.has(link.href + link.title)
          ) {
            seen.add(link.href + link.title);
            matches.push({
              title: link.title,
              subtitle: `${item.label} · ${cat.title}`,
              href: link.href,
            });
          }
        }
      }
    }
    return matches.slice(0, 6);
  }, [navData, searchQuery]);

  // Close submenu, search and reset sub-nav override on route change
  useEffect(() => {
    setActiveMenuId(null);
    setSearchOpen(false);
    setSearchQuery('');
    setHideForSubNav(false);
  }, [location.pathname]);

  // Listen for sticky page sub-nav handoff
  useEffect(() => {
    const handleSubNavSticky = (e: Event) => {
      const customEvent = e as CustomEvent<boolean>;
      const shouldHide = Boolean(customEvent.detail);
      setHideForSubNav(shouldHide);
      if (shouldHide) {
        setActiveMenuId(null);
        setSearchOpen(false);
      }
    };
    window.addEventListener('cygnusa:subnav-sticky', handleSubNavSticky);
    return () => window.removeEventListener('cygnusa:subnav-sticky', handleSubNavSticky);
  }, []);

  // Scroll detection: keep transparent white header until the hero banner exits
  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.querySelector('[data-hero-banner="true"]');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        const isHeroLight = heroEl.getAttribute('data-hero-light') === 'true';
        setIsScrolled(isHeroLight || rect.bottom <= 84);
      } else {
        setIsScrolled(window.scrollY > 36);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [location.pathname]);

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    const hasSubNav = Boolean(item.categories && item.categories.length > 0);
    if (hasSubNav) {
      e.preventDefault();
      setSearchOpen(false);
      setActiveMenuId((prev) => (prev === item.id ? null : item.id));
      return;
    }

    setActiveMenuId(null);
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

  const isSkyTransparent = isHome && !isScrolled && !activeMenuId && !searchOpen;

  return (
    <>
      {/* Global Page Scroll Progress Bar */}
      <div
        className={cn(
          'fixed top-0 left-0 right-0 h-[2.5px] pointer-events-none z-50 overflow-hidden transition-colors duration-300',
          isSkyTransparent ? 'bg-transparent' : 'bg-slate-200/35'
        )}
      >
        <motion.div
          style={{ scaleX }}
          className="h-full w-full bg-gradient-to-r from-[#0A1E4A] via-[#099EE2] to-[#06B6D4] origin-left shadow-[0_0_8px_rgba(9,158,226,0.45)]"
        />
      </div>

      <header
        className={cn(
          'sticky top-0 w-full transition-[transform,opacity,background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] border-b',
          isSkyTransparent
            ? 'bg-transparent border-transparent shadow-none'
            : 'bg-white/95 backdrop-blur-xl border-slate-200/85 shadow-[0_8px_32px_-12px_rgba(15,23,42,0.1)]',
          hideForSubNav
            ? 'z-20 -translate-y-full opacity-0 pointer-events-none'
            : 'z-40'
        )}
      >
        <div
          data-navbar-bar="true"
          className="w-full bg-transparent h-[72px]"
        >
          <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
            {/* Left: Official CYGNUSA Logo — fixed size & smooth opacity crossfade across states */}
            <Link
              to="/"
              className="relative flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky rounded hover:opacity-90 transition-opacity duration-200"
              aria-label="CYGNUSA Technologies Home"
              onClick={() => setActiveMenuId(null)}
            >
              <img
                src="/logos/cygnusa-logo-transparent.png"
                alt="CYGNUSA Technologies"
                className={cn(
                  'w-auto object-contain h-9 sm:h-10 md:h-[42px] transition-opacity duration-300 ease-out',
                  isSkyTransparent ? 'opacity-0' : 'opacity-100'
                )}
              />
              <img
                src="/logos/cygnusa-logo-hero.png"
                alt=""
                aria-hidden="true"
                className={cn(
                  'absolute inset-0 w-full h-full object-contain drop-shadow-[0_2px_12px_rgba(10,30,74,0.38)] transition-opacity duration-300 ease-out pointer-events-none',
                  isSkyTransparent ? 'opacity-100' : 'opacity-0'
                )}
              />
            </Link>

            {/* Centre: Minimal Editorial Desktop Menu (Click-Only Submenus with Smooth Gliding Underline) */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 h-full" aria-label="Main Navigation">
              {navData.map((item) => {
                const isOpen = activeMenuId === item.id;
                const isCurrentPath = location.pathname.startsWith(item.href) && item.href !== '/';
                const isActive = isOpen || isCurrentPath;
                const hasSubNav = Boolean(item.categories && item.categories.length > 0);

                return (
                  <div
                    key={item.id}
                    className="relative h-full flex items-center"
                  >
                    <Link
                      to={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') setActiveMenuId(null);
                      }}
                      aria-expanded={hasSubNav ? isOpen : undefined}
                      aria-haspopup={hasSubNav || undefined}
                      aria-controls={hasSubNav ? `mega-menu-${item.id}` : undefined}
                      className={cn(
                        'group relative flex items-center gap-1 px-2.5 xl:px-3.5 py-2 text-[13px] font-medium font-sans tracking-[-0.01em] whitespace-nowrap transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky/40 rounded bg-transparent',
                        isSkyTransparent
                          ? 'text-white/95 hover:text-white drop-shadow-[0_1px_4px_rgba(15,23,42,0.12)]'
                          : isActive
                            ? 'text-[#0A1E4A] font-semibold'
                            : 'text-[#0F172A]/80 hover:text-[#0F172A]'
                      )}
                    >
                      <span>{item.label}</span>
                      {hasSubNav && (
                        <ChevronDown
                          className={cn(
                            'w-3 h-3 transition-transform duration-300 ease-out shrink-0',
                            isSkyTransparent
                              ? isOpen
                                ? 'rotate-180 text-white'
                                : 'text-white/80 group-hover:text-white'
                              : isOpen
                                ? 'rotate-180 text-[#099EE2]'
                                : 'text-slate-400 group-hover:text-[#0A1E4A]'
                          )}
                        />
                      )}
                      {!isSkyTransparent && isActive && (
                        <motion.span
                          layoutId="cygnusa-navbar-active-bar"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 420, damping: 34 }
                          }
                          aria-hidden="true"
                          className="absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-[#0A1E4A] to-[#099EE2]"
                        />
                      )}
                    </Link>
                  </div>
                );
              })}
            </nav>

            {/* Right: Search + CTA Button */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Refined Search Trigger */}
              <button
                type="button"
                onClick={() => {
                  setActiveMenuId(null);
                  setSearchOpen((prev) => !prev);
                }}
                className={cn(
                  'p-2 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky',
                  isSkyTransparent
                    ? 'text-white/95 hover:text-white hover:bg-white/15 bg-transparent'
                    : searchOpen
                      ? 'bg-slate-100 text-[#099EE2]'
                      : 'text-[#0F172A]/80 hover:text-[#099EE2] hover:bg-slate-100/70 bg-transparent'
                )}
                aria-label="Search website"
                aria-expanded={searchOpen}
                title="Search website"
              >
                {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
              </button>

              {/* CTA Button: Clean Curved White Pill over Sky Hero, Exact CYGNUSA Sky Pill on Scroll/Inner Pages */}
              <div className="hidden sm:block">
                <button
                  type="button"
                  onClick={() => {
                    setActiveMenuId(null);
                    openEnquiry({ source: 'Header Talk to Us' });
                  }}
                  className={cn(
                    'group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold font-sans tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer active:scale-[0.98]',
                    isSkyTransparent
                      ? 'bg-white hover:bg-sky-50 text-[#0F172A] shadow-sm hover:-translate-y-0.5'
                      : 'bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white shadow-sm hover:-translate-y-0.5'
                  )}
                >
                  <span>Talk to Us</span>
                  {!isSkyTransparent && (
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  )}
                </button>
              </div>

              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                onClick={() => {
                  setActiveMenuId(null);
                  setMobileMenuOpen(true);
                }}
                className={cn(
                  'lg:hidden p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky bg-transparent',
                  isSkyTransparent
                    ? 'text-white hover:text-white/80'
                    : 'text-cygnusa-void hover:text-cygnusa-sky'
                )}
                aria-label="Open mobile menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Global Mega Menu Dropdown (Opens Strictly on Click with Smooth Motion) */}
        <AnimatePresence>
          {activeNavItem && (
            <motion.div
              key="mega-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
              }
              onClick={() => setActiveMenuId(null)}
              className="fixed inset-0 top-[72px] bg-slate-950/15 backdrop-blur-[2px] z-40"
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {activeNavItem && (
            <MegaMenu
              key="cygnusa-mega-menu-panel"
              activeNavItem={activeNavItem}
              isOpen={Boolean(activeMenuId)}
              onClose={() => setActiveMenuId(null)}
            />
          )}
        </AnimatePresence>

        {/* Global Search Overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              key="navbar-search-panel"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-slate-200/80 bg-white/95 backdrop-blur-xl py-4 px-4 sm:px-8 shadow-lg overflow-hidden"
            >
              <div className="max-w-2xl mx-auto space-y-3">
                <div className="flex items-center gap-3">
                  <Search className="w-4 h-4 text-[#099EE2] shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search solutions, services, case studies or insights..."
                    autoFocus
                    className="w-full bg-transparent border-none text-sm text-cygnusa-void focus:outline-none placeholder:text-slate-400 font-sans"
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') setSearchOpen(false);
                      if (e.key === 'Enter' && searchResults.length > 0) {
                        navigate(searchResults[0].href);
                        setSearchOpen(false);
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="text-[11px] font-semibold text-cygnusa-mist hover:text-cygnusa-void uppercase px-2 py-1 rounded bg-slate-100"
                  >
                    ESC
                  </button>
                </div>

                {searchResults.length > 0 && (
                  <div className="pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {searchResults.map((result) => (
                      <Link
                        key={result.href + result.title}
                        to={result.href}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg hover:bg-[#F0F9FF] transition-colors group"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#0F172A] group-hover:text-[#0A1E4A] truncate">
                            {result.title}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {result.subtitle}
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#099EE2] shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
};
