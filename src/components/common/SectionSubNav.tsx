import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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
  const scrollRef = useRef<HTMLDivElement>(null);
  const isClickScrollingRef = useRef(false);
  const [activeId, setActiveId] = useState<string>(items[0]?.id || '');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [items]);

  const scrollNav = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -260 : 260,
      behavior: 'smooth',
    });
  };

  const handleItemClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    isClickScrollingRef.current = true;
    setActiveId(id);
    e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 650);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (sentinelRef.current) {
        const rect = sentinelRef.current.getBoundingClientRect();
        window.dispatchEvent(
          new CustomEvent('cygnusa:subnav-sticky', { detail: rect.top <= 0 })
        );
      }

      if (isClickScrollingRef.current) return;

      for (let i = items.length - 1; i >= 0; i--) {
        const el = document.getElementById(items[i].id);
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveId(items[i].id);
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
        aria-label={ariaLabel}
        className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-cygnusa-border shadow-sm"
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
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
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
