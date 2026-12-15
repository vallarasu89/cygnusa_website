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
  const enterpriseInsights = insights
    .filter((item) => !item.tags.includes('AI Integration'))
    .slice(0, 3);

  return (
    <section id="insights" className="bg-gradient-to-b from-white via-cygnusa-ether/30 to-white py-20 sm:py-24 lg:py-32 scroll-mt-24 relative">
      <div id="section-insights" className="scroll-mt-24" />
      <Container>
        {/* Centered Heading: "This just in" */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14 lg:mb-16">
          <SectionEyebrow>NEWS, UPDATES &amp; INSIGHTS</SectionEyebrow>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-cygnusa-void tracking-tight">
            This <span className="text-cygnusa-sky">just in</span>
          </h2>
        </div>

        {/* Clean Cardless Editorial Grid (Image + Content Only) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {enterpriseInsights.map((item, idx) => {
            const realImages = [
              'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
              'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
              'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
            ];

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between"
              >
                <div>
                  {/* Clean Rounded Photography */}
                  <Link
                    to={`/insights/${item.slug}`}
                    className="block aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-100"
                  >
                    <img
                      src={item.imageUrl || realImages[idx % realImages.length]}
                      alt={item.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </Link>

                  {/* Clean Content Directly Below Image */}
                  <div className="pt-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-cygnusa-sky font-heading">
                      <span>{item.category || item.tags[0] || 'Strategic IT'}</span>
                      {item.readTime && (
                        <>
                          <span className="text-slate-300" aria-hidden="true">·</span>
                          <span className="text-cygnusa-mist font-medium normal-case tracking-normal">
                            {item.readTime}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-lg font-bold font-heading text-cygnusa-void group-hover:text-cygnusa-cosmic transition-colors leading-[1.4]">
                      <Link to={`/insights/${item.slug}`}>{item.title}</Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-[1.7] line-clamp-3">
                      {item.excerpt}
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    to={`/insights/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cygnusa-cosmic group-hover:text-cygnusa-sky transition-colors"
                  >
                    <span>Read the article</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
export default InsightsSection;
