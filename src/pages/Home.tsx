import React from 'react';
import { SEO } from '@/seo/SEO';
import { getOrganizationSchema, getWebsiteSchema } from '@/seo/schema';
import { HeroSection } from '@/components/sections/HeroSection';
import { TrustSection } from '@/components/sections/TrustSection';
import { CompanyAchievementsSection } from '@/components/sections/CompanyAchievementsSection';
import { ChallengesSolutionsSection } from '@/components/sections/ChallengesSolutionsSection';
import { CaseStudiesSection } from '@/components/sections/CaseStudiesSection';
import { TechStackSection } from '@/components/sections/TechStackSection';
import { DevelopmentProcessSection } from '@/components/sections/DevelopmentProcessSection';
import { ClientSuccessStoriesSection } from '@/components/sections/ClientSuccessStoriesSection';
import { FeaturedReportSection } from '@/components/sections/FeaturedReportSection';
import { InsightsSection } from '@/components/sections/InsightsSection';
import { InteractiveGlobeSection } from '@/components/sections/InteractiveGlobe3D';
import { LogoRevealSection } from '@/components/sections/LogoRevealSection';
import { CareersCTASection } from '@/components/sections/CareersCTASection';
import { ContactCTASection } from '@/components/sections/ContactCTASection';

export const Home: React.FC = () => {
  const homeStructuredData = {
    '@graph': [getOrganizationSchema(), getWebsiteSchema()],
  };

  return (
    <>
      <SEO
        title="CYGNUSA Technologies | Enterprise IT Consulting, Cloud Infrastructure & Cybersecurity"
        description="CYGNUSA Technologies helps mid-market businesses modernise, secure and scale through strategic IT consulting, Virtual CTO advisory, cloud infrastructure, cybersecurity and enterprise software engineering."
        canonical="https://www.cygnusa.in/"
        structuredData={homeStructuredData}
      />

      {/* 1. Hero with Floating Overlapping White Card */}
      <HeroSection />

      {/* 2. Customer Trust & Social Proof Statement */}
      <TrustSection />

      {/* 3. Verified Company Achievements & Animated Statistics */}
      <CompanyAchievementsSection />

      {/* 4. Interactive Challenges & Solutions Accordion */}
      <ChallengesSolutionsSection />

      {/* 5. Interactive Project Showcase with Category Filtering & Detail Modal */}
      <CaseStudiesSection />

      {/* 6. Interactive Technology Stack Showcase */}
      <TechStackSection />

      {/* 7. 7-Step Interactive Development Process Timeline */}
      <DevelopmentProcessSection />

      {/* 8. Client Success Stories & Verified Outcomes */}
      <ClientSuccessStoriesSection />

      {/* 9. Dark High-Impact Featured Report Banner */}
      <FeaturedReportSection />

      {/* 10. Insights & News Grid */}
      <InsightsSection />

      {/* 11. Interactive 3D Real-World Earth: Global Delivery Grid */}
      <InteractiveGlobeSection />

      {/* 12. Scroll-Driven CYGNUSA Brand Logo Reveal */}
      <LogoRevealSection />

      {/* 13. Careers & Company Culture CTA */}
      <CareersCTASection />

      {/* 14. Minimal Fluid Pre-Footer CTA */}
      <ContactCTASection />
    </>
  );
};
