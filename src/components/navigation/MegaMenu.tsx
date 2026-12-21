import React, { useState, useEffect, useRef } from 'react';
import { NavItem } from '@/data/navigation';
import { MegaMenuSidebar } from './MegaMenuSidebar';
import { MegaMenuContent } from './MegaMenuContent';
import { MegaMenuFeatureCard } from './MegaMenuFeatureCard';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface MegaMenuProps {
  activeNavItem: NavItem;
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  activeNavItem,
  isOpen,
  onClose,
}) => {
  const categories = activeNavItem.categories || [];
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    categories[0]?.id || ''
  );
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const menuRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Sync active category when top nav item changes
  useEffect(() => {
    if (categories.length > 0) {
      setSlideDirection(1);
      setActiveCategoryId(categories[0].id);
    }
  }, [activeNavItem]);

  const handleSelectCategory = (id: string) => {
    if (id === activeCategoryId) return;
    const prevIdx = categories.findIndex((cat) => cat.id === activeCategoryId);
    const nextIdx = categories.findIndex((cat) => cat.id === id);
    if (prevIdx !== -1 && nextIdx !== -1) {
      setSlideDirection(nextIdx > prevIdx ? 1 : -1);
    } else {
      setSlideDirection(1);
    }
    setActiveCategoryId(id);
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Close on outside click (ignoring clicks on top navbar bar so button toggles work cleanly)
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest('[data-navbar-bar="true"]')) {
        return;
      }
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen || categories.length === 0) return null;

  const currentCategory =
    categories.find((cat) => cat.id === activeCategoryId) || categories[0];

  return (
    <motion.div
      ref={menuRef}
      id={`mega-menu-${activeNavItem.id}`}
      role="region"
      aria-label={`${activeNavItem.label} navigation menu`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-full left-0 w-full bg-white border-b border-cygnusa-border shadow-mega-menu z-50 overflow-hidden will-change-transform"
    >
      <div className="w-full max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Column 1: Categories Sidebar (3 cols) */}
        <div className="lg:col-span-3">
          <MegaMenuSidebar
            navId={activeNavItem.id}
            categories={categories}
            activeCategoryId={currentCategory.id}
            onSelectCategory={handleSelectCategory}
          />
        </div>

        {/* Column 2 & 3: Center Content (5 cols) + Featured Card (4 cols) */}
        <div className="lg:col-span-9 overflow-hidden">
          <AnimatePresence mode="wait" initial={false} custom={slideDirection}>
            <motion.div
              key={`${activeNavItem.id}-${currentCategory.id}`}
              custom={slideDirection}
              variants={{
                enter: (dir: number) =>
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: 28 * dir },
                center: { opacity: 1, x: 0 },
                exit: (dir: number) =>
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: -20 * dir },
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full grid grid-cols-1 lg:grid-cols-9 will-change-transform"
            >
              <div className="lg:col-span-5">
                <MegaMenuContent
                  category={currentCategory}
                  onLinkClick={onClose}
                />
              </div>

              <div className="lg:col-span-4">
                <MegaMenuFeatureCard
                  card={currentCategory.featureCard}
                  onLinkClick={onClose}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
