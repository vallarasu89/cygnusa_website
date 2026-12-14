import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/common/Button';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { Reveal } from '@/components/common/Reveal';
import { ArrowRight, Quote } from 'lucide-react';

interface SolutionItem {
  id: string;
  number: string;
  title: string;
  description: string;
  ctaHref: string;
  webinarLink: string;
  quote: string;
  quoteAuthor: string;
  imageUrl: string;
}

const SOLUTIONS: SolutionItem[] = [
  {
    id: 'storage-platforms',
    number: '01',
    title: 'Storage Platforms',
    description:
      'Deliver data faster with a more predictable user experience and guaranteed availability.',
    ctaHref: '/services/managed-it-cloud',
    webinarLink: 'Watch Webinar',
    quote:
      "In healthcare, we can't compromise on reliability and performance — downtime directly impacts patient care.",
    quoteAuthor: 'Mauro Guzelotto, VP Cloud Services, T-Systems',
    imageUrl:
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'data-management',
    number: '02',
    title: 'Data Management',
    description:
      'Unify disparate silos, automate governance, and unlock enterprise intelligence with zero-friction pipelines.',
    ctaHref: '/services/ai-automation',
    webinarLink: 'Explore Architecture',
    quote:
      'Consolidating our distributed telemetry into a unified data architecture reduced analysis cycle times from weeks to hours.',
    quoteAuthor: 'Siddharth N., Chief Data Officer, Coforge',
    imageUrl:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'hybrid-cloud',
    number: '03',
    title: 'Hybrid Cloud Infrastructure',
    description:
      'Bridge on-premise resilience with multi-cloud agility across AWS, Azure, and private compute clusters.',
    ctaHref: '/services/managed-it-cloud',
    webinarLink: 'Watch Briefing',
    quote:
      'CYGNUSA engineered our multi-region hybrid cloud mesh, eliminating failover downtime while slashing monthly waste by 32%.',
    quoteAuthor: 'Rajeswaran M., VP of Cloud Infrastructure',
    imageUrl:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'iaas',
    number: '04',
    title: 'Infrastructure as a Service',
    description:
      'Elastic, enterprise-grade compute and bare-metal environments tailored for mission-critical workloads.',
    ctaHref: '/solutions',
    webinarLink: 'View Blueprint',
    quote:
      'Having dedicated, SLA-backed compute nodes allowed our product engineering sprint teams to scale real-time processing seamlessly.',
    quoteAuthor: 'Elena Rostova, Head of Infrastructure',
    imageUrl:
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'ai-analytics',
    number: '05',
    title: 'AI & Analytics',
    description:
      'Operationalize private, self-hosted LLMs, automated document extraction, and high-precision RAG pipelines.',
    ctaHref: '/services/ai-automation',
    webinarLink: 'Watch AI Briefing',
    quote:
      'CYGNUSA built private, self-hosted enterprise AI models keeping our proprietary IP 100% secure while automating 70% of validation.',
    quoteAuthor: 'Karthik Sundaram, VP Digital Transformation',
    imageUrl:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'cyber-resilience',
    number: '06',
    title: 'Data Protection & Resilience',
    description:
      'Immutable air-gapped backups, Zero-Trust access, and rapid automated disaster recovery against ransomware.',
    ctaHref: '/services/security-compliance',
    webinarLink: 'Access Framework',
    quote:
      'Their Zero-Trust architecture and automated failover passed rigorous ISO 27001 audits without a single defect.',
    quoteAuthor: 'David Chen, CISO',
    imageUrl:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'customer-guarantees',
    number: '07',
    title: 'Customer Guarantees & SLAs',
    description:
      'Backed by 99.9% uptime commitments, sub-15-minute critical incident response, and SLA-enforced velocity.',
    ctaHref: '/about',
    webinarLink: 'Review SLAs',
    quote:
      "CYGNUSA doesn't just promise availability; their contractual SLAs give our executive board complete peace of mind.",
    quoteAuthor: 'Anand V., Director of Operations, TVS Group',
    imageUrl:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'flexible-consumption',
    number: '08',
    title: 'Flexible Consumption & FinOps',
    description:
      'Predictable OpEx models, transparent fractional Virtual CTO engagements, and rightsized cloud cost governance.',
    ctaHref: '/services/virtual-cto',
    webinarLink: 'Explore FinOps',
    quote:
      'Fractional Virtual CTO advisory helped us avoid a $250k executive salary while steering our architecture towards 35% higher margins.',
    quoteAuthor: 'Marcus Thorne, Chief Financial Officer',
    imageUrl:
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=80',
  },
];

export const ChallengesSolutionsSection: React.FC = () => {
  return (
    <section
      id="solutions"
      className="bg-cygnusa-ether-slate py-20 md:py-28 border-b border-cygnusa-border scroll-mt-24 relative"
    >
      <div id="section-solutions" className="scroll-mt-24" />
      <Container className="space-y-10">
        {/* Top Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <SectionEyebrow align="left">We build customer-first</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-cygnusa-void tracking-tight leading-tight">
              Your challenges drive our solutions
            </h2>
            <p className="text-sm sm:text-base text-cygnusa-mist font-sans leading-relaxed">
              Explore how CYGNUSA solves mission-critical enterprise challenges across cloud, data, AI, and security.
            </p>
          </div>

          <Button
            href="/solutions"
            variant="navy"
            size="md"
            withArrow
            className="shrink-0 self-start md:self-auto"
          >
            All Solutions
          </Button>
        </Reveal>

        {/* Responsive 3-Column Overlapping Cards Grid (No Horizontal Scroll) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SOLUTIONS.map((item, idx) => (
            <Reveal key={item.id} delay={Math.min(idx * 0.06, 0.3)} className="flex">
            <div
              className="group flex flex-col w-full"
            >
              {/* Top Rounded Image with Floating Category Pill */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-950 border border-cygnusa-border">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white text-cygnusa-cosmic text-[11px] font-semibold font-heading shadow-xs border border-cygnusa-border/60">
                  {item.number} · {item.title}
                </span>
              </div>

              {/* Overlapping White Card */}
              <div className="relative z-10 -mt-10 mx-3 sm:mx-4 flex-1 bg-white rounded-2xl border border-cygnusa-border p-5 sm:p-6 shadow-lg group-hover:-translate-y-1 group-hover:border-cygnusa-sky/50 transition-all duration-200 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading block truncate">
                    {item.quoteAuthor}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold font-heading text-cygnusa-void leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-cygnusa-mist font-sans leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Soft Ether Quote/Outcome Pill */}
                  <div className="px-3 py-2 rounded-xl bg-cygnusa-ether border border-cygnusa-border/80 flex items-start gap-2 text-xs text-cygnusa-void font-medium">
                    <Quote className="w-3.5 h-3.5 text-cygnusa-sky shrink-0 mt-0.5" />
                    <span className="line-clamp-2 italic text-[11px] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </span>
                  </div>

                  {/* Footer Action Row */}
                  <div className="pt-3 border-t border-cygnusa-border/70 flex items-center justify-between">
                    <Link
                      to={item.ctaHref}
                      className="text-xs font-semibold text-cygnusa-cosmic group-hover:text-cygnusa-sky transition-colors"
                    >
                      {item.webinarLink}
                    </Link>
                    <Link
                      to={item.ctaHref}
                      aria-label={`Explore ${item.title}`}
                      className="w-8 h-8 rounded-full border border-cygnusa-border flex items-center justify-center text-cygnusa-cosmic group-hover:bg-cygnusa-cosmic group-hover:text-white group-hover:border-cygnusa-cosmic transition-all duration-150 shrink-0"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
export default ChallengesSolutionsSection;
