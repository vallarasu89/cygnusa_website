import React, { useState, useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PageBanner } from '@/components/common/PageBanner';
import { Button } from '@/components/common/Button';
import { INSIGHTS, InsightItem } from '@/data/insights';
import { ApiInsightCategory, fetchDynamicInsightsData } from '@/lib/insightsApi';
import { Clock, ArrowRight, Search } from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import GooeyNav from '@/components/common/GooeyNav';
import insightsHeroImg from '@/assets/images/insights-hero.jpg';
import virtualCtoInsightImg from '@/assets/images/virtual-cto-insight.jpg';
import pragmaticAiInsightImg from '@/assets/images/pragmatic-ai-insight.jpg';
import zeroTrustInsightImg from '@/assets/images/zero-trust-insight.jpg';
import finopsTcoInsightImg from '@/assets/images/finops-tco-insight.jpg';
import iso27001InsightImg from '@/assets/images/iso-27001-insight.jpg';
import roadmapCanvasInsightImg from '@/assets/images/roadmap-canvas-insight.jpg';

const ARTICLE_IMAGES = [
  virtualCtoInsightImg,
  pragmaticAiInsightImg,
  zeroTrustInsightImg,
  finopsTcoInsightImg,
  iso27001InsightImg,
  roadmapCanvasInsightImg,
];

export const Insights: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const initialCategory = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [allInsights, setAllInsights] = useState<InsightItem[]>(INSIGHTS);
  const [apiCategories, setApiCategories] = useState<ApiInsightCategory[]>([]);

  useEffect(() => {
    let active = true;
    void fetchDynamicInsightsData().then(({ categories: fetchedCats, insights }) => {
      if (!active) return;
      if (fetchedCats.length > 0) setApiCategories(fetchedCats);
      if (insights.length > 0) setAllInsights(insights);
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    if (apiCategories.length > 0) {
      return ['All', ...apiCategories.map((c) => c.name)];
    }
    return ['All', 'Tools & Templates', 'Article', 'Technology Update', 'Case Study', 'Company News'];
  }, [apiCategories]);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && categories.includes(cat)) {
      setSelectedCategory(cat);
    }
  }, [searchParams, categories]);

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const featuredInsight = allInsights.find((i) => i.isFeatured) || allInsights[0];

  const filteredInsights = useMemo(() => {
    return allInsights.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        item.category === selectedCategory ||
        (selectedCategory === 'Latest Articles' && item.category === 'Article');
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.menuTitle || '').toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [allInsights, selectedCategory, searchQuery]);

  return (
    <>
      <SEO
        title="Insights, Articles & Research | CYGNUSA Technologies"
        description="Executive perspectives, technology architecture updates, and strategic cloud guidance from the CYGNUSA Technologies team."
        canonical="https://www.cygnusa.in/insights"
      />

      <Breadcrumbs items={[{ label: 'Insights' }]} />

      {/* ===================================================================== */}
      {/* 1. ENTERPRISE HERO + FEATURED SPOTLIGHT (Void Black)                  */}
      {/* ===================================================================== */}
      <PageBanner
        eyebrow="Knowledge & Strategy"
        title="Insights & Executive"
        highlight="Perspectives."
        description="In-depth analyses, technology frameworks, and strategic guidance on Virtual CTO leadership, enterprise cybersecurity, cloud FinOps governance, and practical AI adoption."
        image={insightsHeroImg}
        imageAlt={featuredInsight?.title || 'CYGNUSA Insights'}
        primaryCta={{ label: 'Book a Free Consultation', href: '/contact' }}
        secondaryCta={{ label: 'Explore Case Studies', href: '/case-studies' }}
      />

      {/* ===================================================================== */}
      {/* 2. FILTER BAR & EDITORIAL ARTICLES GRID (Ether White)                 */}
      {/* ===================================================================== */}
      <section className="bg-gradient-to-b from-white via-cygnusa-ether/60 to-white py-14 md:py-20">
        <Container>
          {/* Category Filters + Search */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-cygnusa-border shadow-subtle mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-full">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleSelectCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1E3A8A] text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-cygnusa-mist absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search insights or topics..."
                aria-label="Search insights"
                className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm bg-slate-50 border border-cygnusa-border rounded-[5px] focus:bg-white focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/40 focus:border-cygnusa-sky transition-all"
              />
            </div>
          </div>

          {/* Articles Grid */}
          {filteredInsights.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredInsights.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.62,
                    delay: prefersReducedMotion ? 0 : 0.07 * (idx + 1),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                  className="group relative overflow-hidden bg-white rounded-2xl border border-cygnusa-border shadow-subtle hover:shadow-card hover:border-cygnusa-sky/45 transition-[box-shadow,border-color] duration-300 flex flex-col justify-between"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-[-60%] z-10 w-2/5 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
                  />
                  <div>
                    {/* Top Photography Banner */}
                    <div className="aspect-[16/10] w-full relative overflow-hidden bg-cygnusa-void">
                      <img
                        src={item.imageUrl || ARTICLE_IMAGES[idx % ARTICLE_IMAGES.length]}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                        <span className="px-2.5 py-1 bg-cygnusa-void/90 text-white text-[11px] font-semibold rounded-[5px] font-sans">
                          {item.category}
                        </span>
                        <span className="flex items-center gap-1 text-[11px] text-white bg-cygnusa-void/80 px-2 py-0.5 rounded-[5px] font-sans">
                          <Clock className="w-3 h-3" />
                          {item.readTime}
                        </span>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-6 space-y-3 text-center">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading block">
                        {item.tags[0] || 'Strategic IT'}
                      </span>

                      <h2 className="text-base font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors leading-snug">
                        <Link to={`/insights/${item.slug}`}>{item.title}</Link>
                      </h2>

                      <p className="text-xs text-cygnusa-mist leading-relaxed line-clamp-3 font-sans">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-cygnusa-border/60 flex items-center justify-between bg-slate-50/50">
                    <span className="text-[11px] text-cygnusa-mist font-sans">
                      {item.publishedDate}
                    </span>
                    <Link
                      to={`/insights/${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cygnusa-sky hover:text-cygnusa-cosmic hover:underline"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold transition-all duration-500 group-hover:w-full"
                  />
                </motion.article>
              ))}
            </div>
          ) : (

<div className="bg-white border border-cygnusa-border rounded-2xl p-12 text-center space-y-4">
              <p className="text-sm text-cygnusa-mist font-sans">
                No insights matched your current filter or search query.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  handleSelectCategory('All');
                }}
                className="rounded-full"
              >
                Reset Filters
              </Button>
            </div>
          )}
        </Container>
      </section>

      <ContactCTASection />
    </>
  );
};
