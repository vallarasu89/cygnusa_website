import React from 'react';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { motion, useReducedMotion } from 'framer-motion';

import brandMidasLogo from '@/assets/Trustee Logos/Picture1.png';
import airportzoLogo from '@/assets/Trustee Logos/Picture2.png';
import holidaySeasonzLogo from '@/assets/Trustee Logos/Picture3.png';
import mgmHotelsLogo from '@/assets/Trustee Logos/Picture4.png';
import academianLogo from '@/assets/Trustee Logos/Picture5.jpg';
import mediantLabsLogo from '@/assets/Trustee Logos/Picture6.png';
import buddyMentorLogo from '@/assets/Trustee Logos/Picture7.png';
import diyaAcademyLogo from '@/assets/Trustee Logos/Picture8.png';
import gozapLogo from '@/assets/Trustee Logos/Picture9.png';
import accessCxLogo from '@/assets/Trustee Logos/Picture10.jpg';
import coforgeLogo from '@/assets/Trustee Logos/Picture11.jpg';
import centumLogo from '@/assets/Trustee Logos/Picture12.png';
import rebusLogo from '@/assets/Trustee Logos/Picture13.jpg';
import yycLogo from '@/assets/Trustee Logos/Picture14.jpg';
import goldStakeLogo from '@/assets/Trustee Logos/Picture15.png';
import aaiLogo from '@/assets/Trustee Logos/Picture16.jpg';
import nitttrLogo from '@/assets/Trustee Logos/Picture17.png';
import niftLogo from '@/assets/Trustee Logos/Picture18.png';
import tvsLogo from '@/assets/Trustee Logos/Picture19.png';
import stellantisLogo from '@/assets/Trustee Logos/Picture20.png';
import agsLogo from '@/assets/Trustee Logos/Picture21.png';
import ognitronLogo from '@/assets/Trustee Logos/Picture22.png';
import watertecLogo from '@/assets/Trustee Logos/Picture23.png';
import tlcxLogo from '@/assets/Trustee Logos/tlcx-logo-fullcolor-1536x451.png';

interface ClientBrand {
  id: string;
  name: string;
  category: string;
  image: string;
}

const CLIENT_LOGOS: ClientBrand[] = [
  { id: 'tvs', name: 'TVS Group', category: 'Automotive & Mobility', image: tvsLogo },
  { id: 'stellantis', name: 'Stellantis', category: 'Global Automotive', image: stellantisLogo },
  { id: 'coforge', name: 'Coforge', category: 'Enterprise IT', image: coforgeLogo },
  { id: 'aai', name: 'Airports Authority of India', category: 'Aviation Infrastructure', image: aaiLogo },
  { id: 'airportzo', name: 'AirportZo', category: 'TravelTech', image: airportzoLogo },
  { id: 'tlcx', name: 'TLCx', category: 'Enterprise Operations', image: tlcxLogo },
  { id: 'watertec', name: 'Watertec', category: 'Manufacturing', image: watertecLogo },
  { id: 'mgm-hotels', name: 'MGM Hotels & Resorts', category: 'Hospitality', image: mgmHotelsLogo },
  { id: 'ags', name: 'AGS Health', category: 'Healthcare Tech', image: agsLogo },
  { id: 'nift', name: 'NIFT', category: 'National Institute', image: niftLogo },
  { id: 'nitttr', name: 'NITTTR', category: 'Research & Education', image: nitttrLogo },
  { id: 'centum', name: 'Centum Learning', category: 'Enterprise EdTech', image: centumLogo },
  { id: 'academian', name: 'Academian', category: 'EdTech Systems', image: academianLogo },
  { id: 'mediant-labs', name: 'Mediant Labs', category: 'Digital Engineering', image: mediantLabsLogo },
  { id: 'access-cx', name: 'Access CX', category: 'Customer Experience', image: accessCxLogo },
  { id: 'brand-midas', name: 'Brand Midas', category: 'Digital Strategy', image: brandMidasLogo },
  { id: 'holiday-seasonz', name: 'Holiday Seasonz', category: 'Travel & Hospitality', image: holidaySeasonzLogo },
  { id: 'buddy-mentor', name: 'Buddy Mentor', category: 'Career Tech', image: buddyMentorLogo },
  { id: 'diya-academy', name: 'Diya Academy', category: 'Learning Platform', image: diyaAcademyLogo },
  { id: 'gozap', name: 'GoZap', category: 'Logistics & Mobility', image: gozapLogo },
  { id: 'rebus', name: 'Rebus', category: 'Enterprise Software', image: rebusLogo },
  { id: 'yyc', name: 'YYC Accounting', category: 'Financial Advisory', image: yycLogo },
  { id: 'gold-stake', name: 'Gold Stake', category: 'FinTech & Trade', image: goldStakeLogo },
  { id: 'ognitron', name: 'Ognitron', category: 'Industrial Tech', image: ognitronLogo },
];

const HEX_CLIP = 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)';

const HexTile: React.FC<{
  brand: ClientBrand;
  delay?: number;
  fromX?: number;
}> = ({ brand, delay = 0, fromX = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.75, x: fromX }}
    whileInView={{ opacity: 1, scale: 1, x: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    whileHover={{ y: -8, scale: 1.08 }}
    whileTap={{ scale: 0.96 }}
    transition={{
      opacity: { duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] },
      x: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] },
      scale: { type: 'spring', stiffness: 360, damping: 22, delay },
      y: { type: 'spring', stiffness: 380, damping: 22 },
    }}
    className="group relative w-[108px] h-[124px] xl:w-[122px] xl:h-[140px] flex items-center justify-center hover:z-30 shrink-0 cursor-pointer hover:drop-shadow-[0_14px_24px_rgba(14,165,233,0.22)] transition-[filter] duration-200"
  >
    {/* Animated gradient border layer on hover */}
    <div
      style={{ clipPath: HEX_CLIP }}
      className="absolute inset-0 bg-slate-200/80 group-hover:bg-gradient-to-br group-hover:from-cygnusa-sky group-hover:to-cygnusa-gold transition-all duration-300"
    />
    {/* Inner white hexagon tile */}
    <div
      style={{ clipPath: HEX_CLIP }}
      className="relative w-[calc(100%-2.5px)] h-[calc(100%-2.5px)] bg-white flex items-center justify-center px-3 overflow-hidden"
    >
      {/* Subtle top-down sheen on hover */}
      <div
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-sky-100/50 to-transparent"
        aria-hidden="true"
      />
      <img
        src={brand.image}
        alt={brand.name}
        loading="lazy"
        className="relative z-10 max-h-10 max-w-[82px] xl:max-h-12 xl:max-w-[96px] w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-110 select-none"
      />
    </div>
  </motion.div>
);

export const TrustSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  // Split 24 logos cleanly into Left (12 = 4x3) and Right (12 = 4x3) honeycomb clusters
  const leftRows = [
    CLIENT_LOGOS.slice(0, 3),
    CLIENT_LOGOS.slice(3, 6),
    CLIENT_LOGOS.slice(6, 9),
    CLIENT_LOGOS.slice(9, 12),
  ];
  const rightRows = [
    CLIENT_LOGOS.slice(12, 15),
    CLIENT_LOGOS.slice(15, 18),
    CLIENT_LOGOS.slice(18, 21),
    CLIENT_LOGOS.slice(21, 24),
  ];

  return (
    <section
      id="trust"
      className="bg-cygnusa-ether-slate py-16 md:py-24 border-b border-slate-100 relative overflow-hidden"
    >
      <div id="section-trust" className="scroll-mt-24" />
      <Container>
        <div className="relative rounded-3xl bg-gradient-to-br from-white via-cygnusa-ether/50 to-sky-50/70 border border-cygnusa-border/90 shadow-card px-4 sm:px-8 lg:px-10 py-12 sm:py-16 overflow-hidden">
          {/* Soft ambient corner glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cygnusa-sky/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-cygnusa-cosmic/10 blur-3xl"
            aria-hidden="true"
          />

          {/* Centered Headline */}
          <div className="relative z-10 max-w-3xl mx-auto text-center mb-12 space-y-3">
            <SectionEyebrow>Trust isn&apos;t given, it&apos;s earned</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold font-heading text-cygnusa-void tracking-normal leading-[1.65]">
              Leading enterprises rely on <span className="text-cygnusa-sky">CYGNUSA</span> for resilient, mission-critical infrastructure.
            </h2>
            <p className="text-xs sm:text-sm text-cygnusa-mist font-sans max-w-2xl mx-auto leading-relaxed">
              Trusted by automotive leaders, global IT consultancies, aviation infrastructure operators, and fast-scaling digital enterprises.
            </p>
          </div>

          {/* Desktop Honeycomb Hexagon Layout (Left Cluster + Center CYGNUSA Hex + Right Cluster) */}
          <div className="relative z-10 hidden lg:flex items-center justify-center gap-6 xl:gap-10 px-6">
            {/* Left Honeycomb Cluster (radiates outward from center) */}
            <div className="flex flex-col items-center">
              {leftRows.map((row, rIdx) => (
                <div
                  key={`left-row-${rIdx}`}
                  className={`flex items-center gap-3 xl:gap-3.5 ${rIdx > 0 ? '-mt-4 xl:-mt-5' : ''
                    } ${rIdx % 2 === 1 ? '-translate-x-[60px] xl:-translate-x-[68px]' : ''}`}
                >
                  {row.map((brand, bIdx) => {
                    const colDist = 2 - bIdx;
                    const rowDist = Math.abs(rIdx - 1.5) * 0.35;
                    const delay = 0.12 + colDist * 0.1 + rowDist * 0.08;
                    return <HexTile key={brand.id} brand={brand} delay={delay} fromX={24} />;
                  })}
                </div>
              ))}
            </div>

            {/* Center Dark CYGNUSA Brand Hexagon with Moving Gradient Border */}
            <motion.div
              initial={{ opacity: 0, scale: 0.72 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="group relative shrink-0 w-[196px] h-[226px] xl:w-[224px] xl:h-[258px] flex items-center justify-center drop-shadow-2xl cursor-pointer"
            >
              {/* Outer Clipped Hexagon containing the rotating conic-gradient border */}
              <div
                style={{ clipPath: HEX_CLIP }}
                className="relative w-full h-full overflow-hidden flex items-center justify-center"
              >
                <motion.div
                  aria-hidden="true"
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                  style={{
                    background:
                      'conic-gradient(from 0deg, #0EA5E9, #1E3A8A, #F59E0B, #06B6D4, #0EA5E9)',
                  }}
                  className="absolute w-[170%] h-[170%]"
                />

                {/* Inner Dark Hexagon with Smooth Hover Background Color Change */}
                <div
                  style={{ clipPath: HEX_CLIP }}
                  className="relative z-10 w-[calc(100%-6px)] h-[calc(100%-6px)] bg-gradient-to-br from-cygnusa-void via-cygnusa-cosmic-navy to-cygnusa-cosmic flex flex-col items-center justify-center p-6 overflow-hidden"
                >
                  {/* Hover Background Color Layer (Refined Deep Obsidian-Gold Glow) */}
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-[#04091A] via-cygnusa-void to-[#172554] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.16),transparent_65%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(14,165,233,0.28),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(245,158,11,0.22),transparent_55%)]"
                    aria-hidden="true"
                  />
                  <img
                    src="/logos/cygnusa-emblem.png"
                    alt="CYGNUSA Technologies"
                    className="relative z-10 w-28 h-28 xl:w-32 xl:h-32 object-contain drop-shadow-md select-none"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Honeycomb Cluster (mirrors left, radiates outward from center) */}
            <div className="flex flex-col items-center">
              {rightRows.map((row, rIdx) => (
                <div
                  key={`right-row-${rIdx}`}
                  className={`flex items-center gap-3 xl:gap-3.5 ${rIdx > 0 ? '-mt-4 xl:-mt-5' : ''
                    } ${rIdx % 2 === 1 ? 'translate-x-[60px] xl:translate-x-[68px]' : ''}`}
                >
                  {row.map((brand, bIdx) => {
                    const colDist = bIdx;
                    const rowDist = Math.abs(rIdx - 1.5) * 0.35;
                    const delay = 0.12 + colDist * 0.1 + rowDist * 0.08;
                    return <HexTile key={brand.id} brand={brand} delay={delay} fromX={-24} />;
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet Responsive Hex Grid (< lg) */}
          <div className="relative z-10 lg:hidden space-y-6">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {CLIENT_LOGOS.slice(0, 12).map((brand, idx) => (
                <HexTile key={brand.id} brand={brand} delay={Math.min(idx * 0.025, 0.3)} />
              ))}
            </div>

            <div className="flex justify-center py-2">
              <div
                style={{ clipPath: HEX_CLIP }}
                className="w-36 h-40 bg-gradient-to-br from-cygnusa-void via-cygnusa-cosmic-navy to-cygnusa-cosmic flex items-center justify-center p-4 shadow-xl"
              >
                <img
                  src="/logos/cygnusa-emblem.png"
                  alt="CYGNUSA Technologies"
                  className="w-20 h-20 object-contain select-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {CLIENT_LOGOS.slice(12, 24).map((brand, idx) => (
                <HexTile key={brand.id} brand={brand} delay={Math.min(idx * 0.025, 0.3)} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
