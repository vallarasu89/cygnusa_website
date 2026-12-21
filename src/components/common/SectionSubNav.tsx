import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { cn } from '@/lib/utils';
import { useEnquiryModal } from '@/context/EnquiryModalContext';

export interface SubNavItem {
  id: string;
  label: string;
}

export interface SectionSubNavProps {
  items: SubNavItem[];
  ariaLabel?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export const SectionSubNav: React.FC<SectionSubNavProps> = ({
  items,
  ariaLabel = 'Section navigation',
  ctaLabel = 'Talk to Us',
  ctaHref = '/contact',
}) => {
  const { openEnquiry } = useEnquiryModal();
  const isEnquiryCta = ctaHref === '/contact';
  const sentinelRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const isClickScrollingRef = useRef(false);
  const clickTimeoutRef = useRef<number | null>(null);
  const scrollEndHandlerRef = useRef<(() => void) | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(items[0]?.id || '');
  const [isSticky, setIsSticky] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  };

  const centerTabInView = (id: string) => {
    const container = scrollRef.current;
    const tabEl = tabRefs.current[id];
    if (!container || !tabEl) return;

    const containerRect = container.getBoundingClientRect();
    const tabRect = tabEl.getBoundingClientRect();
    const delta =
      tabRect.left -
      containerRect.left -
      containerRect.width / 2 +
      tabRect.width / 2;
    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
    const targetLeft = Math.min(maxScroll, Math.max(0, container.scrollLeft + delta));

    container.scrollTo({
      left: targetLeft,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const clearScrollLock = () => {
    isClickScrollingRef.current = false;
    if (clickTimeoutRef.current !== null) {
      window.clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = null;
    }
    if (scrollEndHandlerRef.current) {
      window.removeEventListener('scrollend', scrollEndHandlerRef.current);
      scrollEndHandlerRef.current = null;
    }
  };

  const syncAfterClickScroll = () => {
    clearScrollLock();
    if (sentinelRef.current) {
      const rect = sentinelRef.current.getBoundingClientRect();
      dispatchStickyState(rect.top <= getHeaderHeight());
    }
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [items]);

  useEffect(() => {
    if (activeId) {
      centerTabInView(activeId);
    }
  }, [activeId, prefersReducedMotion]);

  useEffect(() => {
    return () => clearScrollLock();
  }, []);

  const scrollNav = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -260 : 260,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const getHeaderHeight = () =>
    document.querySelector<HTMLElement>('[data-navbar-bar="true"]')?.offsetHeight ?? 72;

  const dispatchStickyState = (stickyNow: boolean) => {
    setIsSticky((prev) => (prev === stickyNow ? prev : stickyNow));
    window.dispatchEvent(
      new CustomEvent('cygnusa:subnav-sticky', { detail: stickyNow })
    );
  };

  const handleItemClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    clearScrollLock();
    isClickScrollingRef.current = true;
    setActiveId(id);
    centerTabInView(id);
    dispatchStickyState(true);

    const target = document.getElementById(id);
    if (target) {
      const navHeight = navRef.current?.getBoundingClientRect().height ?? 64;
      const sentinelDocTop = sentinelRef.current
        ? sentinelRef.current.getBoundingClientRect().top + window.scrollY
        : 0;
      const sectionAlignY = target.getBoundingClientRect().top + window.scrollY - navHeight;
      const targetTop = Math.max(sentinelDocTop + 2, sectionAlignY);

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }

    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`);
    }

    const onScrollEnd = () => syncAfterClickScroll();
    scrollEndHandlerRef.current = onScrollEnd;
    window.addEventListener('scrollend', onScrollEnd, { once: true });
    clickTimeoutRef.current = window.setTimeout(
      syncAfterClickScroll,
      prefersReducedMotion ? 50 : 1000
    );
  };

  useEffect(() => {
    const handleScroll = () => {
      if (sentinelRef.current && !isClickScrollingRef.current) {
        const rect = sentinelRef.current.getBoundingClientRect();
        const stickyNow = rect.top <= getHeaderHeight();
        dispatchStickyState(stickyNow);
      }

      if (isClickScrollingRef.current) return;

      const threshold = (navRef.current?.getBoundingClientRect().height ?? 64) + 72;
      for (let i = items.length - 1; i >= 0; i--) {
        const el = document.getElementById(items[i].id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          setActiveId((prev) => (prev === items[i].id ? prev : items[i].id));
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.dispatchEvent(
        new CustomEvent('cygnusa:subnav-sticky', { detail: false })
      );
    };
  }, [items]);

  return (
    <>
      <div ref={sentinelRef} className="h-0" aria-hidden="true" />
      <nav
        ref={navRef}
        aria-label={ariaLabel}
        className={cn(
          'sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b transition-shadow duration-300',
          isSticky
            ? 'border-slate-200/90 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.14)]'
            : 'border-cygnusa-border shadow-sm'
        )}
      >
        <Container>
          <div className="flex items-center justify-between gap-3 py-3">
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => scrollNav('left')}
                aria-label="Scroll navigation left"
                className="relative z-10 inline-flex items-center justify-center w-8 h-8 rounded-full border border-cygnusa-border bg-white text-cygnusa-void hover:text-cygnusa-sky hover:border-cygnusa-sky transition-colors shrink-0 cursor-pointer shadow-xs"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}

            <div
              ref={scrollRef}
              onScroll={updateScrollButtons}
              className="min-w-0 flex-1 flex items-center gap-1.5 overflow-x-auto whitespace-nowrap text-xs xl:text-sm font-semibold font-sans [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[item.id] = el;
                    }}
                    href={`#${item.id}`}
                    onClick={(e) => handleItemClick(e, item.id)}
                    className={cn(
                      'relative px-3.5 py-1.5 rounded-full transition-colors shrink-0',
                      isActive
                        ? 'text-white'
                        : 'text-cygnusa-void hover:bg-slate-100'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="subnav-active-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 310, damping: 30, mass: 0.9 }
                        }
                        className="absolute inset-0 rounded-full bg-cygnusa-sky shadow-sm z-0"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </div>

            {canScrollRight && (
              <button
                type="button"
                onClick={() => scrollNav('right')}
                aria-label="Scroll navigation right"
                className="relative z-10 inline-flex items-center justify-center w-8 h-8 rounded-full border border-cygnusa-border bg-white text-cygnusa-void hover:text-cygnusa-sky hover:border-cygnusa-sky transition-colors shrink-0 cursor-pointer shadow-xs"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}

            {isEnquiryCta ? (
              <button
                type="button"
                onClick={() => openEnquiry({ topic: ctaLabel, source: 'Sub-Nav CTA' })}
                className="group hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-cygnusa-cosmic hover:bg-cygnusa-sky text-white text-sm font-semibold shadow-sm transition-all shrink-0 cursor-pointer"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
            ) : (
              <Link
                to={ctaHref}
                className="group hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-cygnusa-cosmic hover:bg-cygnusa-sky text-white text-sm font-semibold shadow-sm transition-all shrink-0"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        </Container>
      </nav>
    </>
  );
};
