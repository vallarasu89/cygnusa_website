import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import {
  Compass,
  ClipboardList,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  Headphones,
  CheckCircle2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProcessStep {
  step: number;
  title: string;
  phase: 'Advise' | 'Build' | 'Run';
  summary: string;
  deliverables: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Discovery',
    phase: 'Advise',
    summary:
      'Executive stakeholder alignment, existing infrastructure & codebase audit, and commercial KPI mapping.',
    deliverables: [
      'Current-state architecture & risk assessment',
      'Stakeholder interviews & operational bottleneck mapping',
      'Feasibility & ROI alignment brief',
    ],
    icon: Compass,
  },
  {
    step: 2,
    title: 'Requirement Analysis',
    phase: 'Advise',
    summary:
      'Translating business workflows into unambiguous functional specifications, security guardrails, and sprint milestones.',
    deliverables: [
      'System architecture & API contract blueprints',
      'ISO 27001 & regulatory compliance checklist',
      'Prioritized product backlog & release roadmap',
    ],
    icon: ClipboardList,
  },
  {
    step: 3,
    title: 'UI/UX Design',
    phase: 'Build',
    summary:
      'Enterprise information architecture, accessible component systems, and validated interactive prototypes.',
    deliverables: [
      'Role-based user flows & wireframes',
      'Design system tokens & responsive UI specs',
      'Stakeholder prototype sign-off',
    ],
    icon: PenTool,
  },
  {
    step: 4,
    title: 'Development',
    phase: 'Build',
    summary:
      'Modular TypeScript, React, Node.js, and cloud-native engineering with peer-reviewed pull requests and CI pipelines.',
    deliverables: [
      'Incremental sprint demos & milestone builds',
      'Clean, type-safe frontend, mobile & API services',
      'Infrastructure-as-Code & containerized environments',
    ],
    icon: Code2,
  },
  {
    step: 5,
    title: 'Quality Testing',
    phase: 'Build',
    summary:
      'Automated regression suites, load & performance benchmarking, and security vulnerability verification.',
    deliverables: [
      'End-to-end functional & cross-device QA',
      'API security, VAPT & OWASP verification',
      'UAT sign-off & release readiness report',
    ],
    icon: ShieldCheck,
  },
  {
    step: 6,
    title: 'Deployment',
    phase: 'Run',
    summary:
      'Zero-downtime production rollouts across AWS, Azure, or GCP with automated rollback and telemetry.',
    deliverables: [
      'Blue-green / canary production cutover',
      'SSL, IAM least-privilege & WAF hardening',
      'Live observability dashboards & runbooks',
    ],
    icon: Rocket,
  },
  {
    step: 7,
    title: 'Maintenance & Support',
    phase: 'Run',
    summary:
      '24/7/365 proactive NOC monitoring, SLA-backed incident response, FinOps optimization, and continuous feature evolution.',
    deliverables: [
      '99.9% uptime SLA & sub-15-min critical response',
      'Automated immutable backups & DR drills',
      'Quarterly architecture & cost optimization reviews',
    ],
    icon: Headphones,
  },
];

export const DevelopmentProcessSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex];
  const CurrentIcon = current.icon;

  return (
    <section
      id="process"
      className="bg-cygnusa-ether/50 py-16 md:py-24 border-b border-cygnusa-border scroll-mt-24"
    >
      <Container>
        <div className="max-w-3xl mb-12 space-y-2.5">
          <SectionEyebrow align="left">
            Our Development Process
          </SectionEyebrow>
          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-cygnusa-void tracking-tight leading-tight">
            From Discovery to 24/7 Managed Operations
          </h2>
          <p className="text-sm text-cygnusa-mist font-sans leading-relaxed">
            A disciplined 7-stage engineering lifecycle uniting CYGNUSA&apos;s Advise — Build — Run governance model.
          </p>
        </div>

        {/* 7-Step Interactive Timeline Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-8">
          {PROCESS_STEPS.map((item, idx) => {
            const Icon = item.icon;
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  'group text-left rounded-xl p-4 border transition-all duration-200 flex flex-col justify-between min-h-[116px]',
                  isActive
                    ? 'bg-cygnusa-cosmic text-white border-cygnusa-cosmic shadow-card'
                    : 'bg-white text-cygnusa-void border-cygnusa-border hover:border-cygnusa-sky/60 shadow-subtle'
                )}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={cn(
                      'text-[11px] font-bold font-heading tracking-wider',
                      isActive ? 'text-cygnusa-sky' : 'text-cygnusa-mist'
                    )}
                  >
                    0{item.step}
                  </span>
                  <Icon
                    className={cn(
                      'w-4 h-4',
                      isActive ? 'text-cygnusa-gold' : 'text-cygnusa-cosmic'
                    )}
                  />
                </div>
                <div className="mt-3">
                  <span
                    className={cn(
                      'text-[10px] font-semibold uppercase tracking-wider block mb-0.5',
                      isActive ? 'text-slate-300' : 'text-cygnusa-mist'
                    )}
                  >
                    {item.phase}
                  </span>
                  <span className="text-xs sm:text-sm font-bold font-heading leading-snug block">
                    {item.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Panel */}
        <motion.div
          key={current.step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-xl border border-cygnusa-border p-6 sm:p-8 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[5px] bg-cygnusa-ether text-cygnusa-cosmic text-xs font-semibold font-heading">
              <CurrentIcon className="w-3.5 h-3.5 text-cygnusa-sky" />
              <span>
                Stage 0{current.step} · {current.phase} Phase
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-cygnusa-void">
              {current.title}
            </h3>
            <p className="text-sm text-cygnusa-mist font-sans leading-relaxed">
              {current.summary}
            </p>
          </div>

          <div className="lg:col-span-6 bg-cygnusa-ether-slate border border-cygnusa-border rounded-xl p-5 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-cygnusa-cosmic font-heading block">
              Key Deliverables &amp; Checkpoints
            </span>
            <ul className="space-y-2.5">
              {current.deliverables.map((del) => (
                <li
                  key={del}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-cygnusa-void"
                >
                  <CheckCircle2 className="w-4 h-4 text-cygnusa-green shrink-0 mt-0.5" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
