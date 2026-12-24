import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { SEO } from '@/seo/SEO';
import { getOrganizationSchema, getWebsiteSchema } from '@/seo/schema';
import { HeroSection } from '@/components/sections/HeroSection';
import { PlatformCapabilitiesSection } from '@/components/sections/PlatformCapabilitiesSection';
import { TrustSection } from '@/components/sections/TrustSection';
import { Reveal } from '@/components/common/Reveal';

const lazySection = <K extends string>(
  factory: () => Promise<Record<K, React.ComponentType>>,
  name: K
) => lazy(() => factory().then((m) => ({ default: m[name] })));

const CapabilitiesShowcaseSection = lazySection(
  () => import('@/components/sections/CapabilitiesShowcaseSection'),
  'CapabilitiesShowcaseSection'
);
const ChallengesSolutionsSection = lazySection(
  () => import('@/components/sections/ChallengesSolutionsSection'),
  'ChallengesSolutionsSection'
);
const CaseStudiesSection = lazySection(
  () => import('@/components/sections/CaseStudiesSection'),
  'CaseStudiesSection'
);
const DeliveryProcessSection = lazySection(
  () => import('@/components/sections/DeliveryProcessSection'),
  'DeliveryProcessSection'
);
const FeaturedReportSection = lazySection(
  () => import('@/components/sections/FeaturedReportSection'),
  'FeaturedReportSection'
);
const InsightsSection = lazySection(
  () => import('@/components/sections/InsightsSection'),
  'InsightsSection'
);
const InteractiveGlobeSection = lazySection(
  () => import('@/components/sections/InteractiveGlobe3D'),
  'InteractiveGlobeSection'
);
const LogoRevealSection = lazySection(
  () => import('@/components/sections/LogoRevealSection'),
  'LogoRevealSection'
);
const ContactCTASection = lazySection(
  () => import('@/components/sections/ContactCTASection'),
  'ContactCTASection'
);

/**
 * Defers fetching and hydrating below-the-fold chunks (including Three.js)
 * until the user scrolls within 350px or navigates with a URL hash.
 */
const DeferUntilVisible: React.FC<{
  children: React.ReactNode;
  minHeight?: string;
}> = ({ children, minHeight = 'min-h-[420px]' }) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() =>
    typeof window !== 'undefined' && Boolean(window.location.hash)
  );

  useEffect(() => {
    if (visible) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: '350px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [visible]);

  return (
    <div ref={hostRef} className={visible ? undefined : minHeight}>
      {visible ? (
        <Suspense fallback={<div className={minHeight} aria-hidden="true" />}>
          {children}
        </Suspense>
      ) : null}
    </div>
  );
};

export const Home: React.FC = () => {
  const homeStructuredData = {
    '@graph': [getOrganizationSchema(), getWebsiteSchema()],
  };

  return (
    <>
      <SEO
        title="CYGNUSA Technologies | Enterprise IT Consulting, Cloud Infrastructure & Cybersecurity"
        description="CYGNUSA Technologies helps mid-market businesses modernize, secure, and scale through strategic IT consulting, Virtual CTO advisory, cloud infrastructure, cybersecurity, and enterprise software engineering."
        canonical="https://www.cygnusa.in/"
        structuredData={homeStructuredData}
      />

      {/* 1. Full-Bleed Enterprise Hero -> Morphs into Editorial Impact Statement */}
      <HeroSection />

      {/* 2. Platform Capabilities (2x2 Full-Bleed Overlay Showcase) */}
      <PlatformCapabilitiesSection />

      {/* 3. Customer Trust & Honeycomb Logo Grid */}
      <Reveal>
        <TrustSection />
      </Reveal>

      {/* Below-the-fold sections deferred until near viewport */}
      <DeferUntilVisible minHeight="min-h-[560px]">
        <CapabilitiesShowcaseSection />
      </DeferUntilVisible>

      <DeferUntilVisible minHeight="min-h-[560px]">
        <Reveal>
          <ChallengesSolutionsSection />
        </Reveal>
      </DeferUntilVisible>

      <DeferUntilVisible minHeight="min-h-[560px]">
        <Reveal>
          <CaseStudiesSection />
        </Reveal>
      </DeferUntilVisible>

      <DeferUntilVisible minHeight="min-h-[480px]">
        <DeliveryProcessSection />
      </DeferUntilVisible>

      <DeferUntilVisible minHeight="min-h-[420px]">
        <Reveal>
          <FeaturedReportSection />
        </Reveal>
      </DeferUntilVisible>

      <DeferUntilVisible minHeight="min-h-[460px]">
        <Reveal>
          <InsightsSection />
        </Reveal>
      </DeferUntilVisible>

      <DeferUntilVisible minHeight="min-h-[620px]">
        <Reveal>
          <InteractiveGlobeSection />
        </Reveal>
      </DeferUntilVisible>

      <DeferUntilVisible minHeight="min-h-[420px]">
        <LogoRevealSection />
      </DeferUntilVisible>

      <DeferUntilVisible minHeight="min-h-[520px]">
        <ContactCTASection />
      </DeferUntilVisible>
    </>
  );
};
