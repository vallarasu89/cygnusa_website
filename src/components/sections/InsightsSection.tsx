import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { INSIGHTS, InsightItem } from '@/data/insights';
import { fetchDynamicInsightsData } from '@/lib/insightsApi';
import { ArrowRight } from 'lucide-react';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';

export const InsightsSection: React.FC = () => {
  const [insights, setInsights] = useState<InsightItem[]>(INSIGHTS);

  useEffect(() => {
    let active = true;
    void fetchDynamicInsightsData().then(({ insights: fetched }) => {
      if (active && fetched.length > 0) {
        setInsights(fetched);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Filter for high-impact enterprise advisory and infrastructure insights (no AI hype)
  const enterpriseInsights = insights.filter(
    (item) => !item.tags.includes('AI Integration')
  ).slice(0, 3);

  return (
    <section id="insights" className="bg-white py-20 md:py-28 scroll-mt-24 relative">
      <div id="section-insights" className="scroll-mt-24" />
      <Container>
        {/* Centered Heading: "This just in" */}
        <div className="max-w-3xl mx-auto text-center space-y-2 mb-14">
          <SectionEyebrow>NEWS, UPDATES &amp; INSIGHTS</SectionEyebrow>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-cygnusa-void tracking-normal">
            This just in
          </h2>
        </div>

        {/* 3 Clean Vertical Cards with Real Photography on Top matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {enterpriseInsights.map((item, idx) => {
            const realImages = [
              'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
              'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
              'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
            ];

            return (
              <article
                key={item.id}
                className={`relative bg-white border border-cygnusa-border rounded-2xl overflow-hidden shadow-card hover:shadow-xl hover:shadow-cygnusa-sky/10 hover:-translate-y-2 hover:border-cygnusa-sky/45 transition-all duration-300 ease-out flex flex-col justify-between group ${idx === 1 ? 'md:-translate-y-4' : ''}`}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-[-60%] z-10 w-2/5 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
                />
                <div>
                  {/* Top Real Photography Banner */}
                  <div className="aspect-[16/10] w-full relative overflow-hidden bg-cygnusa-void">
                    <img
                      src={item.imageUrl || realImages[idx % realImages.length]}
                      alt={item.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-void/70 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <span className="px-2.5 py-1 bg-cygnusa-void/90 text-white text-[11px] font-sans font-semibold rounded-[5px]">
                        {item.category}
                      </span>
                      <span className="text-xs text-white font-sans font-medium bg-cygnusa-void/75 px-2 py-0.5 rounded-[5px]">
                        {item.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-cygnusa-sky block">
                      {item.tags[0] || 'Strategic IT'}
                    </span>

                    <h3 className="text-base font-bold font-heading text-cygnusa-void hover:text-cygnusa-sky transition-colors leading-[1.65]">
                      <Link to={`/insights/${item.slug}`}>{item.title}</Link>
                    </h3>

                    <p className="text-xs text-cygnusa-mist font-sans leading-relaxed line-clamp-3">
                      {item.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    to={`/insights/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cygnusa-sky hover:text-cygnusa-sky-hover"
                  >
                    <span>Read the article</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold transition-all duration-500 group-hover:w-full"
                />
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
