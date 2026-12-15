import React, { useState, useMemo, useRef } from 'react';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import {
  ShieldCheck,
  Award,
  MapPin,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export interface OfficeMember {
  id: string;
  name: string;
  role: string;
  department: string;
  empId: string;
  avatarUrl: string;
  experience: string;
  location: string;
  bio: string;
  specialties: string[];
}

export const OFFICE_MEMBERS: OfficeMember[] = [
  {
    id: 'muthuraman',
    name: 'Muthuraman R',
    role: 'Founder & Managing Director',
    department: 'Executive Leadership',
    empId: 'CYG-001',
    avatarUrl: '/team/muthuraman-r.jpg',
    experience: '25+ Years in Enterprise Tech',
    location: 'Chennai HQ',
    bio: 'Founder and executive leader of CYGNUSA Technologies with over 25+ years guiding enterprise IT service delivery, strategic technology advisory, and digital transformations across Asia-Pacific and North America.',
    specialties: ['Enterprise IT Strategy', 'Global Delivery Leadership', 'Advise-Build-Run Model'],
  },
  {
    id: 'karthik-s',
    name: 'Karthik S.',
    role: 'Principal Cloud & DevOps Architect',
    department: 'Cloud & Infrastructure',
    empId: 'CYG-002',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    experience: '12+ Years in Multi-Cloud',
    location: 'Chennai HQ',
    bio: 'Leads AWS, Azure, and GCP architecture, Kubernetes orchestration, FinOps cost optimization, and 24/7 NOC reliability engineering.',
    specialties: ['AWS & Azure', 'Kubernetes', 'FinOps Governance'],
  },
  {
    id: 'karthik-s212',
    name: 'Karthik S.',
    role: 'Principal Cloud & DevOps Architect',
    department: 'Cloud & Infrastructure',
    empId: 'CYG-002',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    experience: '12+ Years in Multi-Cloud',
    location: 'Chennai HQ',
    bio: 'Leads AWS, Azure, and GCP architecture, Kubernetes orchestration, FinOps cost optimization, and 24/7 NOC reliability engineering.',
    specialties: ['AWS & Azure', 'Kubernetes', 'FinOps Governance'],
  },
  {
    id: 'karthik-s212',
    name: 'Karthik S.',
    role: 'Principal Cloud & DevOps Architect',
    department: 'Cloud & Infrastructure',
    empId: 'CYG-002',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    experience: '12+ Years in Multi-Cloud',
    location: 'Chennai HQ',
    bio: 'Leads AWS, Azure, and GCP architecture, Kubernetes orchestration, FinOps cost optimization, and 24/7 NOC reliability engineering.',
    specialties: ['AWS & Azure', 'Kubernetes', 'FinOps Governance'],
  }, {
    id: 'karthik-s121',
    name: 'Karthik S.',
    role: 'Principal Cloud & DevOps Architect',
    department: 'Cloud & Infrastructure',
    empId: 'CYG-002',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    experience: '12+ Years in Multi-Cloud',
    location: 'Chennai HQ',
    bio: 'Leads AWS, Azure, and GCP architecture, Kubernetes orchestration, FinOps cost optimization, and 24/7 NOC reliability engineering.',
    specialties: ['AWS & Azure', 'Kubernetes', 'FinOps Governance'],
  }, {
    id: 'karthik-s1221',
    name: 'Karthik S.',
    role: 'Principal Cloud & DevOps Architect',
    department: 'Cloud & Infrastructure',
    empId: 'CYG-002',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    experience: '12+ Years in Multi-Cloud',
    location: 'Chennai HQ',
    bio: 'Leads AWS, Azure, and GCP architecture, Kubernetes orchestration, FinOps cost optimization, and 24/7 NOC reliability engineering.',
    specialties: ['AWS & Azure', 'Kubernetes', 'FinOps Governance'],
  },
  {
    id: 'priya-n',
    name: 'Priya N.',
    role: 'Lead Full-Stack & Product Engineer',
    department: 'Software Engineering',
    empId: 'CYG-003',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    experience: '10+ Years in Web & Mobile',
    location: 'Chennai HQ',
    bio: 'Specializes in scalable React, Node.js, and cloud-native enterprise platforms, delivering high-availability web and mobile applications.',
    specialties: ['React & TypeScript', 'Cloud-Native APIs', 'Mobile Platforms'],
  },
  {
    id: 'arjun-v',
    name: 'Arjun V.',
    role: 'Cybersecurity & Compliance Lead',
    department: 'Security & Compliance',
    empId: 'CYG-004',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    experience: '11+ Years in InfoSec',
    location: 'Chennai HQ',
    bio: 'Drives ISO/IEC 27001:2022 readiness, endpoint detection & response (EDR), zero-trust hardening, and continuous security monitoring.',
    specialties: ['ISO 27001:2022', 'Zero-Trust Security', 'EDR & Hardening'],
  },
  {
    id: 'divya-m',
    name: 'Divya M.',
    role: 'AI & Automation Specialist',
    department: 'AI & Data Engineering',
    empId: 'CYG-005',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    experience: '8+ Years in AI & Data',
    location: 'Chennai HQ',
    bio: 'Designs practical AI integrations, workflow automation, intelligent chatbots, and decision intelligence dashboards for growing enterprises.',
    specialties: ['AI Integration', 'Workflow Automation', 'Decision Dashboards'],
  },
];

export const TeamLanyardSection: React.FC = () => {
  // 1. Founder member for dedicated Owner Section
  const founder = useMemo(
    () => OFFICE_MEMBERS.find((m) => m.id === 'muthuraman') || OFFICE_MEMBERS[0],
    []
  );

  // 2. Technical Specialists shown in the Team Members Section
  const teamMembers = useMemo(
    () => OFFICE_MEMBERS.filter((m) => m.id !== 'muthuraman'),
    []
  );

  // Department filter state
  const [activeFilter, setActiveFilter] = useState<string>('All');

  // Currently selected member for the 3D Hanging Lanyard
  const [selectedMemberId, setSelectedMemberId] = useState<string>(
    teamMembers[0]?.id || OFFICE_MEMBERS[1]?.id || OFFICE_MEMBERS[0].id
  );

  const selectedMember = useMemo(
    () => OFFICE_MEMBERS.find((m) => m.id === selectedMemberId) || teamMembers[0] || OFFICE_MEMBERS[0],
    [selectedMemberId, teamMembers]
  );

  // Department list for filters
  const departments = useMemo(() => {
    const depts = Array.from(new Set(teamMembers.map((m) => m.department)));
    return ['All', ...depts];
  }, [teamMembers]);

  // Filtered team list
  const filteredTeam = useMemo(() => {
    if (activeFilter === 'All') return teamMembers;
    return teamMembers.filter((m) => m.department === activeFilter);
  }, [teamMembers, activeFilter]);

  // Step controls for coverflow
  const [isFlipped, setIsFlipped] = useState(false);
  const dragStartXRef = useRef<number | null>(null);
  const didDragRef = useRef<boolean>(false);

  const handleSelectMember = (id: string) => {
    if (id === selectedMemberId) return;
    setIsFlipped(false);
    setSelectedMemberId(id);
  };

  const handleNextSpecialist = () => {
    const currentIdx = filteredTeam.findIndex((m) => m.id === selectedMember.id);
    const nextIdx = (currentIdx + 1) % filteredTeam.length;
    handleSelectMember(filteredTeam[nextIdx].id);
  };

  const handlePrevSpecialist = () => {
    const currentIdx = filteredTeam.findIndex((m) => m.id === selectedMember.id);
    const prevIdx = (currentIdx - 1 + filteredTeam.length) % filteredTeam.length;
    handleSelectMember(filteredTeam[prevIdx].id);
  };

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. SEPARATE OWNER / FOUNDER DEDICATED SECTION ("owner thani section")     */}
      {/* ========================================================================= */}
      <section id="leadership" className="py-12 md:py-16 bg-white border-b border-slate-100 overflow-hidden scroll-mt-28">
        <Container>
          {/* Split Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 pb-5 border-b border-slate-100/70">
            <div className="max-w-2xl space-y-3">
              <SectionEyebrow align="left">
                Office of the Founder &amp; Managing Director
              </SectionEyebrow>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-cygnusa-void tracking-normal leading-[1.65]">
                Visionary Leadership &amp; Strategic Governance
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-cygnusa-mist font-sans leading-relaxed max-w-md">
              Founded on the bedrock principle of senior technology accountability, business-first engineering, and mission-critical cloud modernization.
            </p>
          </div>

          {/* Compact Dark-Navy Executive Spotlight Banner */}
          <div className="rounded-3xl bg-cygnusa-void text-white border border-slate-800 shadow-xl p-6 sm:p-8 lg:p-10 relative overflow-hidden">
            <div
              className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-cygnusa-sky/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: Circular Portrait & Identity (4 cols) */}
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-center sm:items-start lg:items-center text-center sm:text-left lg:text-center gap-4">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="group relative shrink-0 cursor-default"
                >
                  <img
                    src={founder.avatarUrl}
                    alt={founder.name}
                    className="w-32 h-40 sm:w-40 sm:h-48 rounded-2xl object-cover object-top ring-4 ring-cygnusa-gold/35 shadow-lg"
                  />
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-0.5 rounded-full bg-cygnusa-gold text-cygnusa-void group-hover:bg-cygnusa-sky group-hover:text-white group-hover:scale-105 transition-all duration-300 text-[10px] font-bold uppercase tracking-wider font-heading shadow-sm">
                    {founder.empId}
                  </span>
                </motion.div>
                <div className="space-y-1 pt-1">
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-white tracking-normal">
                    {founder.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-cygnusa-sky font-sans">
                    {founder.role}
                  </p>
                  <p className="inline-flex items-center gap-1 text-xs text-slate-400 font-sans">
                    <MapPin className="w-3.5 h-3.5 text-cygnusa-gold" />
                    <span>{founder.location}</span>
                  </p>
                </div>
              </div>

              {/* Right: Quote, Bio, Metrics & Core Focus (8 cols) */}
              <div className="lg:col-span-8 space-y-5">
                <blockquote className="border-l-4 border-cygnusa-gold bg-white/5 hover:bg-white/[0.08] hover:border-cygnusa-sky rounded-r-2xl p-4 sm:p-5 text-xs sm:text-sm text-slate-100 leading-relaxed font-sans italic transition-all duration-300">
                  &ldquo;At CYGNUSA, we build technology partnerships anchored in executive accountability, uncompromising cybersecurity, and outcome-driven cloud architectures for global enterprises.&rdquo;
                </blockquote>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {founder.bio}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="group relative overflow-hidden px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cygnusa-sky/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-cygnusa-sky/10 transition-all duration-300 cursor-default">
                    <span className="block text-sm font-bold font-heading text-cygnusa-gold group-hover:text-amber-300 transition-colors duration-300">
                      {founder.experience}
                    </span>
                    <span className="text-[11px] text-slate-400 font-sans">
                      Executive Leadership
                    </span>
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-cygnusa-gold via-cygnusa-sky to-cygnusa-cosmic transition-all duration-500 group-hover:w-full"
                    />
                  </div>
                  <div className="group relative overflow-hidden px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cygnusa-sky/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-cygnusa-sky/10 transition-all duration-300 cursor-default">
                    <span className="block text-sm font-bold font-heading text-white flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-cygnusa-green group-hover:scale-110 transition-transform duration-300" />
                      ISO 27001
                    </span>
                    <span className="text-[11px] text-slate-400 font-sans">
                      Security Cleared Governance
                    </span>
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-cygnusa-green via-cygnusa-sky to-cygnusa-cosmic transition-all duration-500 group-hover:w-full"
                    />
                  </div>
                  <div className="group relative overflow-hidden px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cygnusa-sky/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-cygnusa-sky/10 transition-all duration-300 cursor-default">
                    <span className="block text-sm font-bold font-heading text-white flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-cygnusa-gold group-hover:scale-110 transition-transform duration-300" />
                      2 Hubs
                    </span>
                    <span className="text-[11px] text-slate-400 font-sans">
                      Chennai HQ &amp; IIT Guwahati
                    </span>
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-cygnusa-gold via-cygnusa-sky to-cygnusa-cosmic transition-all duration-500 group-hover:w-full"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold text-cygnusa-sky uppercase tracking-[0.14em] font-heading mr-1">
                    Core Focus:
                  </span>
                  {founder.specialties.map((spec, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-cygnusa-sky/20 border border-white/15 hover:border-cygnusa-sky/60 hover:-translate-y-0.5 transition-all duration-200 text-[11px] font-semibold text-white font-sans cursor-default"
                    >
                      <CheckCircle2 className="w-3 h-3 text-cygnusa-green shrink-0" />
                      <span>{spec}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ========================================================================= */}
      {/* 2. TEAM MEMBERS SECTION: 3D Hanging Lanyard Coverflow Gallery              */}
      {/* ========================================================================= */}
      <section id="team" className="pt-24 pb-20 md:pt-32 md:pb-28 bg-slate-50 border-b border-slate-100 overflow-hidden scroll-mt-24">
        <Container>
          {/* Centered Header */}
          <div className="max-w-3xl mx-auto text-center space-y-5 mb-12 sm:mb-14">
            <div className="space-y-3">
              <SectionEyebrow>
                Official Access Credentials
              </SectionEyebrow>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-slate-950 tracking-normal leading-[1.65]">
                Engineering &amp; Technical Specialists
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed max-w-2xl mx-auto">
                Interact with the live 3D swinging lanyard badge in the center, and rotate across specialist access credentials in the 3D gallery.
              </p>
            </div>

            {/* Department Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setActiveFilter(dept)}
                  className={cn(
                    'px-3.5 py-1.5 rounded-[5px] text-xs font-semibold transition-all duration-200 border cursor-pointer select-none',
                    activeFilter === dept
                      ? 'bg-cygnusa-cosmic text-white border-cygnusa-cosmic shadow-xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-cygnusa-cosmic/50 hover:bg-slate-50'
                  )}
                >
                  {dept === 'All' ? 'All Specialists' : dept}
                </button>
              ))}
            </div>
          </div>

          {/* ===================================================================== */}
          {/* 3D Coverflow Stage with Real Hanging 3D Lanyard in Center              */}
          {/* Box around cards removed per user request: clean seamless layout       */}
          {/* ===================================================================== */}
          <div
            className="relative w-full overflow-hidden select-none py-2 sm:py-4 min-h-[500px] sm:min-h-[540px] flex flex-col justify-between"
          >
            {/* Top Bar: Status + Interaction hint + Reset Button */}
            <div className="relative z-30 flex items-center justify-between w-full pb-3 border-b border-slate-200/80">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-800 tracking-wider uppercase font-heading">
                  OFFICIAL 3D LANYARD BADGE • {selectedMember.name}
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <span className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[11px] font-semibold text-slate-600 border border-slate-200 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-cygnusa-sky animate-ping" />
                  Drag to swing • Click badge to flip
                </span>

                <span className="text-xs font-mono text-slate-500 font-semibold">
                  {filteredTeam.findIndex((m) => m.id === selectedMember.id) + 1} / {filteredTeam.length}
                </span>

                <button
                  type="button"
                  onClick={() => handleSelectMember(filteredTeam[0].id)}
                  title="Reset to first specialist"
                  aria-label="Reset to first specialist"
                  className="p-1.5 rounded-full bg-white border border-slate-200 hover:border-cygnusa-sky text-slate-600 hover:text-cygnusa-sky transition-colors cursor-pointer shadow-2xs"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 3D Cover Flow Arc Stage (Mouse Drag + Touch Swipe + Click-to-Flip) */}
            <div
              onPointerDown={(e) => {
                dragStartXRef.current = e.clientX;
                didDragRef.current = false;
              }}
              onPointerMove={(e) => {
                if (dragStartXRef.current !== null && Math.abs(e.clientX - dragStartXRef.current) > 10) {
                  didDragRef.current = true;
                }
              }}
              onPointerUp={(e) => {
                if (dragStartXRef.current !== null) {
                  const deltaX = e.clientX - dragStartXRef.current;
                  if (deltaX < -45) {
                    handleNextSpecialist();
                  } else if (deltaX > 45) {
                    handlePrevSpecialist();
                  }
                }
                dragStartXRef.current = null;
              }}
              onPointerCancel={() => {
                dragStartXRef.current = null;
              }}
              className="relative flex-1 w-full flex items-center justify-center my-3 sm:my-4 min-h-[440px] sm:min-h-[470px] touch-pan-y cursor-grab active:cursor-grabbing"
              style={{ perspective: '1100px' }}
            >

              {/* COVERFLOW CAROUSEL TRACK: Every card persistent in DOM for 60fps buttery-smooth glide */}
              {filteredTeam.map((member, idx) => {
                const count = filteredTeam.length;
                const selectedIdx = filteredTeam.findIndex((m) => m.id === selectedMember.id);
                let offset = idx - selectedIdx;
                if (offset > count / 2) offset -= count;
                if (offset < -count / 2) offset += count;

                const isCenter = offset === 0;
                const isVisible = Math.abs(offset) <= 2;

                const spacing = 320;
                const translateX = offset * spacing;
                const translateZ = isCenter ? 25 : -80 - Math.abs(offset) * 45;
                const rotateY = isCenter ? 0 : offset < 0 ? 25 : -25;
                const scale = isCenter ? 1 : Math.max(0.78, 0.92 - Math.abs(offset) * 0.12);
                const opacity = isVisible
                  ? isCenter
                    ? 1
                    : Math.max(0.55, 0.85 - Math.abs(offset) * 0.2)
                  : 0;
                const blur = 0;
                const zIndex = isCenter ? 40 : 30 - Math.abs(offset) * 5;

                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => {
                      if (didDragRef.current) {
                        didDragRef.current = false;
                        return;
                      }
                      if (isCenter) {
                        setIsFlipped((prev) => !prev);
                      } else {
                        handleSelectMember(member.id);
                      }
                    }}
                    aria-label={`Select ${member.name} - ${member.role}`}
                    style={{
                      left: '50%',
                      transform: `translateX(calc(-50% + ${translateX}px)) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      filter: `blur(${blur}px)`,
                      zIndex,
                      pointerEvents: isVisible && !isCenter ? 'auto' : 'none',
                      transition:
                        'transform 550ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms cubic-bezier(0.22, 1, 0.36, 1), filter 550ms cubic-bezier(0.22, 1, 0.36, 1)',
                      willChange: 'transform, opacity, filter',
                    }}
                    className={cn(
                      'absolute top-2 sm:top-3 flex flex-col items-center select-none text-left bg-transparent border-0 p-0',
                      !isCenter
                        ? 'cursor-pointer group/card focus:outline-hidden hover:opacity-100 hover:z-50'
                        : 'cursor-default'
                    )}
                  >
                    {/* Hanging Woven Lanyard Strap & Metal Swivel Clamp */}
                    <div className="flex flex-col items-center pointer-events-none -mb-2 z-10">
                      {/* Woven Strap */}
                      <div className="w-5 h-12 bg-[#0a0f1d] border-x border-sky-400/80 shadow-md flex items-center justify-center overflow-hidden transition-colors group-hover/card:border-sky-300">
                        <span className="text-[6px] font-bold text-slate-200 tracking-widest uppercase rotate-90 whitespace-nowrap opacity-80 font-mono">
                          CYGNUSA
                        </span>
                      </div>
                      {/* Silver Clamp */}
                      <div className="w-6 h-3 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 rounded-xs border border-slate-500 shadow-xs" />
                      {/* Swivel Ring */}
                      <div className="w-3 h-3 rounded-full border-2 border-slate-400 shadow-2xs -mt-0.5" />
                    </div>

                    {/* Single Clean 3D-Flippable Hanging ID Card */}
                    <div
                      style={{ perspective: '1000px' }}
                      className="relative w-[200px] sm:w-[220px] aspect-[1/1.42]"
                    >
                      <motion.div
                        animate={{ rotateY: isCenter && isFlipped ? 180 : 0 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformStyle: 'preserve-3d' }}
                        className="relative w-full h-full"
                      >
                        {/* Front Face: Image + Name + Role */}
                        <div
                          style={{ backfaceVisibility: 'hidden' }}
                          className="absolute inset-0 rounded-2xl bg-slate-100 overflow-hidden border border-slate-200 shadow-2xl flex flex-col justify-between transition-colors duration-200 group-hover/card:border-cygnusa-sky"
                        >
                          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-9 h-2 rounded-full bg-slate-300/90 border border-slate-400/50 shadow-inner" />

                          <div className="relative flex-1 bg-slate-200 overflow-hidden">
                            <img
                              src={member.avatarUrl}
                              alt={member.name}
                              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/card:scale-105"
                              loading="lazy"
                            />
                          </div>

                          <div className="relative bg-cygnusa-cosmic-navy text-white px-4 pt-4 pb-4 text-center z-10">
                            <h4 className="text-sm sm:text-base font-bold font-heading text-white leading-[1.65] truncate">
                              {member.name}
                            </h4>
                            <p className="text-[10px] sm:text-[11px] font-medium text-sky-300 mt-1 truncate font-sans">
                              {member.role}
                            </p>
                          </div>
                        </div>

                        {/* Back Face: CYGNUSA Logo */}
                        <div
                          style={{
                            backfaceVisibility: 'hidden',
                            transform: 'rotateY(180deg)',
                          }}
                          className="absolute inset-0 rounded-2xl bg-cygnusa-cosmic-navy text-white overflow-hidden border border-cygnusa-sky/40 shadow-2xl flex flex-col items-center justify-between p-6"
                        >
                          <div className="w-9 h-2 rounded-full bg-white/20" />
                          <div className="flex flex-col items-center text-center space-y-3">
                            <img
                              src="/logos/cygnusa-emblem.png"
                              alt="CYGNUSA Technologies"
                              className="w-20 h-20 object-contain drop-shadow-md select-none"
                            />
                            <div>
                              <span className="block text-base font-extrabold font-heading tracking-wider text-white">
                                CYGNUSA
                              </span>
                              <span className="block text-[9px] font-bold tracking-[0.22em] text-cygnusa-sky">
                                TECHNOLOGIES
                              </span>
                            </div>
                          </div>
                          <span className="text-[10px] font-sans text-slate-400">
                            www.cygnusa.in
                          </span>
                        </div>
                      </motion.div>
                    </div>

                    {/* Member label underneath */}
                    <div className="mt-2 text-center">
                      <span className="block font-heading font-bold text-xs sm:text-sm text-slate-900 group-hover/card:text-cygnusa-sky transition-colors">
                        {member.name}
                      </span>
                      <span className="block text-[10px] font-semibold text-slate-500">
                        {member.role}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Controls Bar: Left & Right Arrows + Indicator Dots */}
            <div className="relative z-30 flex items-center justify-between w-full pt-3 sm:pt-4 border-t border-slate-200/80">
              <button
                type="button"
                onClick={handlePrevSpecialist}
                aria-label="Previous Specialist"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-cygnusa-sky text-slate-700 hover:text-cygnusa-sky transition-colors cursor-pointer text-xs font-semibold shadow-xs"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Previous</span>
              </button>

              <div className="flex items-center gap-2">
                {filteredTeam.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectMember(m.id)}
                    aria-label={`Go to ${m.name}`}
                    className={cn(
                      'transition-all duration-200 rounded-full cursor-pointer',
                      m.id === selectedMember.id
                        ? 'w-6 h-2 bg-cygnusa-sky'
                        : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
                    )}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNextSpecialist}
                aria-label="Next Specialist"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-cygnusa-sky text-slate-700 hover:text-cygnusa-sky transition-colors cursor-pointer text-xs font-semibold shadow-xs"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};
