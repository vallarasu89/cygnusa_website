import React from 'react';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { useEnquiryModal } from '@/context/EnquiryModalContext';

export interface PageBannerProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
}

export const PageBanner: React.FC<PageBannerProps> = ({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imageAlt,
  primaryCta,
  secondaryCta,
}) => {
  const { openEnquiry } = useEnquiryModal();
  const isPrimaryEnquiry = primaryCta?.href === '/contact';
  return (
    <section className="bg-white">
      <Container className="py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Visual (6 cols) */}
          <Reveal direction="left" className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-cygnusa-border bg-cygnusa-ether aspect-[4/3] lg:aspect-[16/12] shadow-card">
              <img
                src={image}
                alt={imageAlt}
                className="w-full h-full object-cover object-center"
                loading="eager"
              />
            </div>
          </Reveal>

          {/* Right Narrative (6 cols) */}
          <Reveal direction="right" delay={0.1} className="lg:col-span-6 text-center lg:text-left space-y-5 px-2 sm:px-6">
            <SectionEyebrow align="left">{eyebrow}</SectionEyebrow>

            <h1 className="text-[30px] sm:text-[36px] lg:text-[40px] font-bold font-heading text-cygnusa-void leading-[1.2] tracking-normal">
              {title}{' '}
              {highlight && <span className="text-cygnusa-sky">{highlight}</span>}
            </h1>

            <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-relaxed max-w-xl mx-auto lg:mx-0">
              {description}
            </p>

            {(primaryCta || secondaryCta) && (
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                {primaryCta && (
                  <Button
                    href={isPrimaryEnquiry ? undefined : primaryCta.href}
                    onClick={
                      isPrimaryEnquiry
                        ? () => openEnquiry({ topic: `${title} ${highlight || ''}`.trim(), source: 'Page Banner' })
                        : undefined
                    }
                    variant="primary"
                    size="lg"
                    withArrow
                    className="rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white px-7 py-3 text-sm font-bold shadow-sm cursor-pointer"
                  >
                    {primaryCta.label}
                  </Button>
                )}
                {secondaryCta && (
                  <Button
                    href={secondaryCta.href}
                    variant="outline"
                    size="lg"
                    className="rounded-full border-cygnusa-border text-cygnusa-void hover:bg-cygnusa-ether px-6 py-3 text-sm font-semibold"
                  >
                    {secondaryCta.label}
                  </Button>
                )}
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
};
