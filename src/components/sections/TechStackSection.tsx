import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import {
  Code2,
  Smartphone,
  Server,
  Cloud,
  Database,
  ShieldCheck,
  Workflow,
  Cpu,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type StackCategory = 'all' | 'frontend' | 'backend' | 'cloud' | 'data';

interface TechItem {
  name: string;
  category: Exclude<StackCategory, 'all'>;
  role: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TECH_STACK: TechItem[] = [
  {
    name: 'React.js',
    category: 'frontend',
    role: 'Enterprise Web Apps & Portals',
    icon: Code2,
  },
  {
    name: 'React Native & Flutter',
    category: 'frontend',
    role: 'Cross-Platform iOS & Android Apps',
    icon: Smartphone,
  },
  {
    name: 'TypeScript',
    category: 'frontend',
    role: 'Type-Safe Production Codebases',
    icon: Code2,
  },
  {
    name: 'JavaScript (ES2024)',
    category: 'frontend',
    role: 'Modern Interactive Web Experiences',
    icon: Code2,
  },
  {
    name: 'Node.js & Microservices',
    category: 'backend',
    role: 'High-Throughput API & Event Engines',
    icon: Server,
  },
  {
    name: 'REST, GraphQL & IoT APIs',
    category: 'backend',
    role: 'ERP, Telemetry & Third-Party Integrations',
    icon: Workflow,
  },
  {
    name: 'AWS, Azure & GCP',
    category: 'cloud',
    role: 'Multi-Cloud Architecture & FinOps',
    icon: Cloud,
  },
  {
    name: 'Docker & Kubernetes',
    category: 'cloud',
    role: 'Zero-Downtime Container Orchestration',
    icon: Server,
  },
  {
    name: 'PostgreSQL & Redis',
    category: 'data',
    role: 'Transactional & Real-Time Caching',
    icon: Database,
  },
  {
    name: 'Private Enterprise RAG & AI',
    category: 'data',
    role: 'Secure Document & Workflow Automation',
    icon: Cpu,
  },
  {
    name: 'Zero-Trust IAM & ISO 27001',
    category: 'cloud',
    role: 'Audit-Grade Security & Compliance',
    icon: ShieldCheck,
  },
  {
    name: 'Automated CI/CD & QA',
    category: 'backend',
    role: 'Release Governance & Test Automation',
    icon: Workflow,
  },
];

const CATEGORIES: { id: StackCategory; label: string }[] = [
  { id: 'all', label: 'All Technologies' },
  { id: 'frontend', label: 'Frontend & Mobile' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'cloud', label: 'Cloud & Security' },
  { id: 'data', label: 'Data & AI' },
];

export const TechStackSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<StackCategory>('all');

  const filtered =
    activeCategory === 'all'
      ? TECH_STACK
      : TECH_STACK.filter((t) => t.category === activeCategory);

  return (
    <section
      id="tech-stack"
      className="bg-white py-16 md:py-24 border-b border-cygnusa-border scroll-mt-24"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <SectionEyebrow align="left">
              Production Engineering Stack
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-cygnusa-void tracking-tight leading-tight">
              Technologies We Architect &amp; Scale
            </h2>
            <p className="text-sm text-cygnusa-mist font-sans leading-relaxed">
              Proven, enterprise-supported frameworks and cloud platforms powering our client deployments across automotive, aviation, energy, and SaaS.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Technology categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'px-3.5 py-2 rounded-[5px] text-xs font-semibold font-heading transition-all border',
                  activeCategory === cat.id
                    ? 'bg-cygnusa-cosmic text-white border-cygnusa-cosmic shadow-subtle'
                    : 'bg-cygnusa-ether-slate text-cygnusa-void border-cygnusa-border hover:border-cygnusa-sky/60'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filtered.map((tech) => {
            const Icon = tech.icon;
            return (
              <motion.div
                layout
                key={tech.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="group bg-cygnusa-ether-slate/60 hover:bg-white rounded-xl border border-cygnusa-border hover:border-cygnusa-sky/60 p-5 shadow-subtle hover:shadow-card transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-white border border-cygnusa-border group-hover:border-cygnusa-sky/40 flex items-center justify-center text-cygnusa-cosmic group-hover:text-cygnusa-sky transition-colors mb-3.5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold font-heading text-cygnusa-void">
                  {tech.name}
                </h3>
                <p className="text-xs text-cygnusa-mist mt-1 leading-relaxed">
                  {tech.role}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
