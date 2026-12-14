export interface JobOpening {
  id: string;
  slug: string;
  title: string;
  department: 'Software Engineering' | 'Cloud & DevOps' | 'Cybersecurity' | 'Advisory & Delivery';
  location: 'Chennai HQ' | 'IIT Guwahati R&D Hub' | 'Hybrid (India)';
  type: 'Full-Time';
  experience: string;
  summary: string;
  responsibilities: string[];
  requiredSkills: string[];
}

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-1',
    slug: 'senior-react-typescript-engineer',
    title: 'Senior React & TypeScript Engineer',
    department: 'Software Engineering',
    location: 'Chennai HQ',
    type: 'Full-Time',
    experience: '4+ Years',
    summary:
      'Architect and deliver high-performance enterprise web portals, SaaS dashboards, and design systems using React 18, TypeScript, and Tailwind CSS.',
    responsibilities: [
      'Design modular, accessible React + TypeScript frontend architectures.',
      'Collaborate directly with Virtual CTO leads and backend Node.js engineers.',
      'Maintain strict code quality, performance budgets, and automated test coverage.',
    ],
    requiredSkills: ['React.js', 'TypeScript', 'Tailwind CSS', 'REST / GraphQL APIs', 'Git & CI/CD'],
  },
  {
    id: 'job-2',
    slug: 'fullstack-nodejs-cloud-engineer',
    title: 'Full-Stack Node.js & Cloud Engineer',
    department: 'Software Engineering',
    location: 'Hybrid (India)',
    type: 'Full-Time',
    experience: '3–6 Years',
    summary:
      'Build scalable microservices, PostgreSQL data models, and secure API integrations for logistics, aviation, and fintech enterprise clients.',
    responsibilities: [
      'Develop fault-tolerant Node.js / TypeScript backend services and APIs.',
      'Optimize PostgreSQL queries, Redis caching, and containerized deployments.',
      'Partner with QA and DevOps teams for zero-downtime releases.',
    ],
    requiredSkills: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
  },
  {
    id: 'job-3',
    slug: 'react-native-mobile-developer',
    title: 'React Native Mobile Developer',
    department: 'Software Engineering',
    location: 'Chennai HQ',
    type: 'Full-Time',
    experience: '3+ Years',
    summary:
      'Engineer field-ready iOS and Android applications with offline-first sync, QR/barcode workflows, and real-time telemetry.',
    responsibilities: [
      'Build and maintain cross-platform React Native mobile applications.',
      'Implement secure authentication, push notifications, and offline storage.',
      'Profile and optimize mobile rendering and battery/network efficiency.',
    ],
    requiredSkills: ['React Native', 'TypeScript', 'iOS & Android Builds', 'REST APIs', 'Offline Sync'],
  },
  {
    id: 'job-4',
    slug: 'cloud-devops-finops-architect',
    title: 'Cloud & DevOps Engineer (AWS / Azure)',
    department: 'Cloud & DevOps',
    location: 'Chennai HQ',
    type: 'Full-Time',
    experience: '4+ Years',
    summary:
      'Manage 24/7/365 multi-cloud infrastructure, Kubernetes orchestration, FinOps cost optimization, and automated disaster recovery.',
    responsibilities: [
      'Architect multi-region AWS and Azure environments with Infrastructure-as-Code.',
      'Enforce 99.9% uptime SLAs through proactive NOC observability and alerting.',
      'Execute cloud rightsizing and automated backup/DR verification drills.',
    ],
    requiredSkills: ['AWS / Azure', 'Kubernetes', 'Docker', 'Terraform', 'CI/CD', 'FinOps'],
  },
  {
    id: 'job-5',
    slug: 'cybersecurity-iso27001-specialist',
    title: 'Cybersecurity & ISO 27001 Specialist',
    department: 'Cybersecurity',
    location: 'IIT Guwahati R&D Hub',
    type: 'Full-Time',
    experience: '3–5 Years',
    summary:
      'Lead Zero-Trust IAM rollouts, VAPT assessments, and ISO/IEC 27001:2022 & SOC 2 readiness engagements for mid-market enterprises.',
    responsibilities: [
      'Conduct web, API, and cloud vulnerability assessments and penetration testing.',
      'Guide client engineering teams on secure SDLC and Annex A controls.',
      'Prepare audit evidence packages and incident response runbooks.',
    ],
    requiredSkills: ['ISO 27001:2022', 'VAPT / OWASP', 'Zero-Trust IAM', 'EDR Telemetry', 'SOC 2'],
  },
];
