import React from 'react';
import { SEO } from '@/seo/SEO';
import { getOrganizationSchema, getWebsiteSchema } from '@/seo/schema';
import { HeroSection } from '@/components/sections/HeroSection';
import { CertificationsStripSection } from '@/components/sections/CertificationsStripSection';
import { PlatformCapabilitiesSection } from '@/components/sections/PlatformCapabilitiesSection';
import { TrustSection } from '@/components/sections/TrustSection';
import { CapabilitiesShowcaseSection } from '@/components/sections/CapabilitiesShowcaseSection';
import { ChallengesSolutionsSection } from '@/components/sections/ChallengesSolutionsSection';
import { CaseStudiesSection } from '@/components/sections/CaseStudiesSection';
import { TechStackSection } from '@/components/sections/TechStackSection';
import { DevelopmentProcessSection } from '@/components/sections/DevelopmentProcessSection';
import { ClientSuccessStoriesSection } from '@/components/sections/ClientSuccessStoriesSection';
import { FeaturedReportSection } from '@/components/sections/FeaturedReportSection';
import { DeliveryProcessSection } from '@/components/sections/DeliveryProcessSection';
import { InsightsSection } from '@/components/sections/InsightsSection';
import { InteractiveGlobeSection } from '@/components/sections/InteractiveGlobe3D';
import { LogoRevealSection } from '@/components/sections/LogoRevealSection';
import { CareersCTASection } from '@/components/sections/CareersCTASection';
import { ContactCTASection } from '@/components/sections/ContactCTASection';
import { Reveal } from '@/components/common/Reveal';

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

      {/* 1. Full-Bleed Enterprise Hero Banner */}
      <HeroSection />

      {/* 2. Accredited ISO Certification Badges Strip */}
      <CertificationsStripSection />

      {/* 3. Platform Capabilities (2x2 Full-Bleed Overlay Showcase) */}
      <PlatformCapabilitiesSection />

      {/* 3. Customer Trust & Honeycomb Logo Grid */}
      <Reveal>
        <TrustSection />
      </Reveal>

      {/* 4. Deep Navy Interactive Expanding Practice Pillars */}
      <CapabilitiesShowcaseSection />

      {/* 5. "Your challenges drive our solutions" Interactive Accordion */}
      <Reveal>
        <ChallengesSolutionsSection />
      </Reveal>

      {/* 6. Customer Impact Story with Floating White Card */}
      <Reveal>
        <CaseStudiesSection />
      </Reveal>

      {/* 7. 4-Step Delivery Methodology Timeline */}
      <DeliveryProcessSection />

      {/* 8. Dark High-Impact Featured Report Banner */}
      <Reveal>
        <FeaturedReportSection />
      </Reveal>

      {/* 9. "This just in" Insights & News Grid */}
      <Reveal>
        <InsightsSection />
      </Reveal>

      {/* 10. Interactive 3D Real-World Earth: Global Delivery Grid */}
      <Reveal>
        <InteractiveGlobeSection />
      </Reveal>

      {/* 11. Scroll-Driven CYGNUSA Brand Logo Reveal */}
      <LogoRevealSection />

      {/* 12. Split Modern Pre-Footer CTA Form & Enterprise FAQ Accordion */}
      <ContactCTASection />
    </>
  );
};
