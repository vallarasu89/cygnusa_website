import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { INSIGHTS, InsightItem } from '@/data/insights';
import { ApiInsightCategory, fetchDynamicInsightsData } from '@/lib/insightsApi';
import { Clock, ArrowRight, Search, FileText } from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { cn } from '@/lib/utils';

const ARTICLE_IMAGES = [
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
];

export const Insights: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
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
      <section className="bg-cygnusa-void text-white py-14 md:py-20 border-b border-slate-800">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionEyebrow align="left" variant="dark">
                Knowledge &amp; Strategy
              </SectionEyebrow>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold font-heading text-white tracking-tight leading-[1.12]">
                Insights &amp; Executive Perspectives
              </h1>
              <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl">
                In-depth analyses, technology frameworks, and strategic guidance on Virtual CTO leadership, enterprise cybersecurity, cloud FinOps governance, and practical AI adoption.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  withArrow
                  className="rounded-[5px] bg-cygnusa-gold hover:bg-amber-400 text-cygnusa-void px-7 py-3 text-sm font-bold shadow-md"
                >
                  Book a Free Consultation
                </Button>
                <Button
                  href="/case-studies"
                  variant="outline"
                  size="lg"
                  className="rounded-[5px] border-white/30 bg-transparent text-white hover:bg-white hover:text-cygnusa-void px-6 py-3 text-sm font-semibold"
                >
                  Explore Case Studies
                </Button>
              </div>
            </div>

            {/* Right: Featured Research Card */}
            {featuredInsight && (
              <div className="lg:col-span-5">
                <div className="bg-white text-cygnusa-void rounded-xl overflow-hidden border border-white/15 shadow-xl">
                  <div className="aspect-[16/9] bg-slate-900 relative overflow-hidden">
                    <img
                      src={featuredInsight.imageUrl || ARTICLE_IMAGES[0]}
                      alt={featuredInsight.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[5px] bg-cygnusa-gold text-cygnusa-void text-[10px] font-bold uppercase tracking-wider font-heading flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      Featured Research
                    </span>
                  </div>
                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-cygnusa-mist">
                      <span className="font-semibold text-cygnusa-cosmic uppercase tracking-wider font-heading">
                        {featuredInsight.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {featuredInsight.readTime}
                      </span>
                    </div>
                    <h2 className="text-base font-bold font-heading text-cygnusa-void leading-snug line-clamp-2">
                      {featuredInsight.title}
                    </h2>
                    <Link
                      to={`/insights/${featuredInsight.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cygnusa-sky hover:text-cygnusa-cosmic hover:underline pt-1"
                    >
                      <span>Read Full Report</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 2. FILTER BAR & EDITORIAL ARTICLES GRID (Ether White)                 */}
      {/* ===================================================================== */}
      <section className="bg-cygnusa-ether/60 py-14 md:py-20 border-b border-cygnusa-border">
        <Container>
          {/* Category Filters + Search */}
          <div className="bg-white p-4 sm:p-5 rounded-xl border border-cygnusa-border shadow-subtle mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={cn(
                    'px-4 py-2 rounded-[5px] text-xs font-semibold font-heading transition-colors cursor-pointer',
                    selectedCategory === cat
                      ? 'bg-cygnusa-cosmic text-white shadow-xs'
                      : 'bg-cygnusa-ether/70 border border-cygnusa-border text-cygnusa-void hover:border-cygnusa-cosmic/50'
                  )}
                >
                  {cat}
                </button>
              ))}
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
                <article
                  key={item.id}
                  className="bg-white border border-cygnusa-border rounded-xl overflow-hidden shadow-subtle hover:shadow-card hover:-translate-y-1 hover:border-cygnusa-sky/50 transition-all duration-200 flex flex-col justify-between group"
                >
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
                    <div className="p-6 space-y-3">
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
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-cygnusa-border rounded-xl p-12 text-center space-y-4">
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
                className="rounded-[5px]"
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
