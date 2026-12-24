import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { ArrowRight } from 'lucide-react';
import { useEnquiryModal } from '@/context/EnquiryModalContext';
import heroWaveBgImg from '@/assets/images/hero-bg.jpg';
import heroBgVideo from '@/assets/videos/cygnusa-hero-loop.mp4';

export const HeroSection: React.FC = () => {
  const { openEnquiry } = useEnquiryModal();

  return (
    <section className="relative bg-[#050b19] text-white min-h-screen flex items-center pt-24 pb-20 overflow-hidden">
      {/* Background Video */}
      <video
        src={heroBgVideo}
        poster={heroWaveBgImg}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-center opacity-100 contrast-125 saturate-125 brightness-105 pointer-events-none select-none"
        aria-hidden="true"
      />

      {/* Subtle Left-Side Text Readability Only */}
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#050b19]/65 via-[#050b19]/20 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-bold font-heading tracking-tight leading-[1.16] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
              Building the Foundation for{' '}
              <span className="text-cygnusa-sky block sm:inline">
                What&apos;s Next.
              </span>
            </h1>

            <p className="text-sm sm:text-[17px] text-white/90 font-sans leading-[1.7] max-w-2xl drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)]">
              Strategic Virtual CTO leadership, resilient hybrid cloud infrastructure, and audit-ready cybersecurity engineered for mid-market and global enterprises.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-start gap-4 sm:gap-5">
              <Link
                to="/services"
                className="group w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-sm font-semibold font-sans tracking-wide shadow-lg shadow-cygnusa-sky/25 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky/60"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={() => openEnquiry({ source: 'Hero Banner CTA' })}
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/30 bg-black/30 backdrop-blur-sm hover:bg-white/15 text-white text-sm font-semibold font-sans tracking-wide transition-all duration-200 cursor-pointer"
              >
                <span>Talk to Advisor</span>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
