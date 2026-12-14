import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { INSIGHTS, InsightItem } from '@/data/insights';
import { fetchDynamicInsightBySlug, fetchDynamicInsightsData } from '@/lib/insightsApi';
import {
  Clock,
  Calendar,
  User,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { ContactCTASection } from '@/components/sections/ContactCTASection';

const ARTICLE_IMAGES = [
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
];

export const InsightDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const staticMatch = INSIGHTS.find((i) => i.slug === slug);
  const [article, setArticle] = useState<InsightItem | undefined>(staticMatch);
  const [allInsights, setAllInsights] = useState<InsightItem[]>(INSIGHTS);
  const [loading, setLoading] = useState<boolean>(!staticMatch);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setLoading(!INSIGHTS.some((i) => i.slug === slug));

    void Promise.all([fetchDynamicInsightBySlug(slug), fetchDynamicInsightsData()]).then(
      ([fetchedArticle, listData]) => {
        if (!active) return;
        setArticle(fetchedArticle);
        if (listData.insights.length > 0) {
          setAllInsights(listData.insights);
        }
        setLoading(false);
      },
    );

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-white">
        <div className="text-sm font-medium text-cygnusa-mist">Loading insight...</div>
      </div>
    );
  }

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  const articleIndex = Math.max(
    0,
    allInsights.findIndex((i) => i.slug === article.slug),
  );
  const heroImage =
    article.imageUrl || ARTICLE_IMAGES[articleIndex % ARTICLE_IMAGES.length];
  const relatedArticles = allInsights.filter((i) => i.slug !== article.slug).slice(0, 3);
  const structuredParagraphs =
    article.bodyParagraphs && article.bodyParagraphs.length > 0 ? article.bodyParagraphs : null;
  const structuredKeyAreas =
    article.keyAreasItems && article.keyAreasItems.length > 0 ? article.keyAreasItems : null;
  const contentBlocks = article.content.split('\n\n').filter(Boolean);

  return (
    <>
      <SEO
        title={`${article.title} | CYGNUSA Insights`}
        description={article.excerpt}
        canonical={`https://www.cygnusa.in/insights/${article.slug}`}
      />

      <Breadcrumbs
        items={[
          { label: 'Insights', href: '/insights' },
          { label: article.title },
        ]}
      />

      {/* ===================================================================== */}
      {/* 1. DARK EDITORIAL HEADER (Void Black + Solar Gold Metadata)           */}
      {/* ===================================================================== */}
      <header className="bg-cygnusa-void text-white py-12 md:py-16 border-b border-slate-800">
        <Container>
          <div className="mb-6">
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cygnusa-sky hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all insights</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionEyebrow align="left" variant="dark">
                {article.bannerEyebrow || article.category}
              </SectionEyebrow>

              <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-bold font-heading text-white tracking-tight leading-[1.16]">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-5 text-xs text-slate-300 pt-2 border-t border-white/15">
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-cygnusa-gold" />
                  {article.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-cygnusa-gold" />
                  {article.publishedDate}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-cygnusa-gold" />
                  {article.readTime}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-white/15 shadow-xl aspect-[16/10] bg-slate-900">
                <img
                  src={heroImage}
                  alt={article.title}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </Container>
      </header>

      {/* ===================================================================== */}
      {/* 2. EDITORIAL READING CANVAS + STICKY SIDEBAR                          */}
      {/* ===================================================================== */}
      <article className="bg-white py-14 md:py-20 border-b border-cygnusa-border">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Reading Column (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              {/* Executive Summary Callout */}
              <div className="border-l-[3px] border-cygnusa-gold bg-cygnusa-ether/60 p-5 sm:p-6 rounded-r-xl">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cygnusa-cosmic font-heading block mb-1.5">
                  Executive Summary
                </span>
                <p className="text-sm sm:text-base text-cygnusa-void font-sans leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              {/* Structured Body Content */}
              {structuredParagraphs || structuredKeyAreas ? (
                <div className="space-y-5 pt-2 font-sans text-sm sm:text-base text-cygnusa-void/90 leading-relaxed">
                  {(structuredParagraphs || []).map((para, idx) => (
                    <p key={idx} className="text-cygnusa-mist leading-[1.7]">
                      {para}
                    </p>
                  ))}

                  {structuredKeyAreas && structuredKeyAreas.length > 0 && (
                    <div className="bg-slate-50/80 border border-cygnusa-border rounded-xl p-5 sm:p-6 space-y-3">
                      {article.keyAreasHeading && (
                        <h2 className="text-base sm:text-lg font-bold font-heading text-cygnusa-cosmic">
                          {article.keyAreasHeading}
                        </h2>
                      )}
                      <ul className="space-y-3">
                        {structuredKeyAreas.map((area, lIdx) => (
                          <li
                            key={lIdx}
                            className="flex items-start gap-3 text-sm text-cygnusa-void"
                          >
                            <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-1" />
                            <span>
                              {area.subHeading ? (
                                <>
                                  <strong className="font-semibold text-cygnusa-void">
                                    {area.subHeading.endsWith(':')
                                      ? area.subHeading
                                      : `${area.subHeading}:`}
                                  </strong>{' '}
                                  {area.content}
                                </>
                              ) : (
                                area.content
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-5 pt-2 font-sans text-sm sm:text-base text-cygnusa-void/90 leading-relaxed">
                  {contentBlocks.map((block, idx) => {
                    const lines = block.split('\n').filter(Boolean);
                    const isListBlock =
                      lines.length > 1 &&
                      lines.some((l) => /^(\d+\.|-)\s/.test(l.trim()));

                    if (isListBlock) {
                      const introLine = !/^(\d+\.|-)\s/.test(lines[0].trim())
                        ? lines[0]
                        : null;
                      const listItems = introLine ? lines.slice(1) : lines;

                      return (
                        <div
                          key={idx}
                          className="bg-slate-50/80 border border-cygnusa-border rounded-xl p-5 sm:p-6 space-y-3"
                        >
                          {introLine && (
                            <h2 className="text-base sm:text-lg font-bold font-heading text-cygnusa-cosmic">
                              {introLine}
                            </h2>
                          )}
                          <ul className="space-y-3">
                            {listItems.map((rawLine, lIdx) => {
                              const cleaned = rawLine
                                .trim()
                                .replace(/^(\d+\.|-)\s*/, '');
                              const colonIdx = cleaned.indexOf(':');
                              const hasLead = colonIdx > 0 && colonIdx < 65;

                              return (
                                <li
                                  key={lIdx}
                                  className="flex items-start gap-3 text-sm text-cygnusa-void"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-1" />
                                  <span>
                                    {hasLead ? (
                                      <>
                                        <strong className="font-semibold text-cygnusa-void">
                                          {cleaned.slice(0, colonIdx + 1)}
                                        </strong>
                                        {cleaned.slice(colonIdx + 1)}
                                      </>
                                    ) : (
                                      cleaned
                                    )}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      );
                    }

                    return (
<<<<<<< HEAD
                      <div
                        key={idx}
                        className="bg-gradient-to-br from-white to-slate-50/90 border border-cygnusa-border rounded-2xl p-6 sm:p-8 shadow-subtle space-y-5"
                      >
                        {introLine && (
                          <div className="flex items-center gap-3 pb-3 border-b border-cygnusa-border/70">
                            <span className="w-1.5 h-6 rounded-full bg-gradient-to-b from-cygnusa-gold to-cygnusa-sky shrink-0" />
                            <h2 className="text-base sm:text-lg font-bold font-heading text-cygnusa-void">
                              {introLine}
                            </h2>
                          </div>
                        )}
                        <ul className="grid grid-cols-1 gap-3">
                          {listItems.map((rawLine, lIdx) => {
                            const cleaned = rawLine
                              .trim()
                              .replace(/^(\d+\.|-)\s*/, '');
                            const colonIdx = cleaned.indexOf(':');
                            const hasLead = colonIdx > 0 && colonIdx < 65;

                            return (
                              <li
                                key={lIdx}
                                className="group flex items-start gap-3.5 bg-white border border-cygnusa-border/70 rounded-xl p-4 shadow-subtle hover:shadow-card hover:border-cygnusa-sky/45 hover:-translate-y-0.5 transition-all duration-200 text-sm text-cygnusa-void"
                              >
                                <span className="shrink-0 w-7 h-7 rounded-lg bg-cygnusa-void/5 text-cygnusa-cosmic font-heading font-bold text-xs flex items-center justify-center group-hover:bg-cygnusa-sky group-hover:text-white transition-colors duration-200 mt-0.5">
                                  {String(lIdx + 1).padStart(2, '0')}
                                </span>
                                <span className="flex-1 leading-relaxed">
                                  {hasLead ? (
                                    <>
                                      <strong className="font-semibold text-cygnusa-void">
                                        {cleaned.slice(0, colonIdx + 1)}
                                      </strong>
                                      {cleaned.slice(colonIdx + 1)}
                                    </>
                                  ) : (
                                    cleaned
                                  )}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  }

                  return (
                    <p key={idx} className="text-cygnusa-mist leading-[1.7] text-center">
                      {block}
                    </p>
                  );
                })}
              </div>
=======
                      <p key={idx} className="text-cygnusa-mist leading-[1.7]">
                        {block}
                      </p>
                    );
                  })}
                </div>
              )}
>>>>>>> 3741fbdd6784259e404c5f18153f3805a047cd48

              {/* Topics Strip */}
              <div className="pt-8 border-t border-cygnusa-border flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading mr-2">
                  Topics:
                </span>
                {article.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-cygnusa-ether border border-cygnusa-border rounded-[5px] text-xs text-cygnusa-cosmic font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Sticky Sidebar (4 cols) */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Consultation CTA Card */}
              <div className="bg-cygnusa-void text-white rounded-2xl p-6 sm:p-7 border border-slate-800 space-y-4 shadow-card text-center">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cygnusa-gold font-heading block">
                  Advisory &amp; Implementation
                </span>
                <h3 className="text-lg font-bold font-heading text-white leading-snug">
                  Apply this framework to your environment
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                  Connect with our senior engineers and Virtual CTO partners for a tailored assessment of your cloud, security, or application roadmap.
                </p>
                <Button
                  href="/contact"
                  variant="primary"
                  size="md"
                  withArrow
                  className="w-full bg-cygnusa-gold hover:bg-amber-400 text-cygnusa-void font-bold"
                >
                  Book a Free Consultation
                </Button>
              </div>

              {/* Related Insights */}
              <div className="bg-white border border-cygnusa-border rounded-2xl p-5 sm:p-6 shadow-subtle space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-cygnusa-border/70">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-cygnusa-void font-heading flex items-center gap-2">
                    <span className="w-1.5 h-4 rounded-full bg-cygnusa-gold" />
                    More Insights
                  </h3>
                  <Link
                    to="/insights"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-cygnusa-sky hover:text-cygnusa-cosmic transition-colors"
                  >
                    <span>View all</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                <div className="space-y-3">
                  {relatedArticles.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/insights/${rel.slug}`}
                      className="group flex items-start justify-between gap-3 bg-cygnusa-ether/50 hover:bg-white border border-cygnusa-border/70 hover:border-cygnusa-sky/50 rounded-xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card"
                    >
                      <div className="space-y-1.5">
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-cygnusa-cosmic bg-cygnusa-sky/10 px-2 py-0.5 rounded">
                          {rel.category} · {rel.readTime}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors leading-snug">
                          {rel.title}
                        </h4>
                      </div>
                      <ArrowRight className="w-4 h-4 text-cygnusa-mist group-hover:text-cygnusa-sky shrink-0 mt-1 transition-all duration-200 group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </article>

      <ContactCTASection />
    </>
  );
};
