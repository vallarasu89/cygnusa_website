import React, { useState, useMemo, useRef } from 'react';
import aravindhanImg from '@/assets/images/team-aravindhan.webp';
import lanyardOfficeBg from '@/assets/images/about-hero.webp';
import { Container } from '@/components/layout/Container';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import {
  ShieldCheck,
  Award,
  MapPin,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  User,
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
    bio: 'Founder and executive leader of CYGNUSA Technologies with over 25 years guiding enterprise IT service delivery, strategic technology advisory, and digital transformations across Asia-Pacific and North America.',
    specialties: ['Enterprise IT Strategy', 'Global Delivery Leadership', 'Advise-Build-Run Model'],
  },
  {
    id: 'lokesh-b',
    name: 'Lokesh B',
    role: 'Tech Architect',
    department: 'Management',
    empId: 'CYG-002',
    avatarUrl: '/team/lokesh-b.webp',
    experience: 'Delivery & Operations',
    location: 'Chennai HQ',
    bio: 'Leads project delivery, client coordination, and engineering operations across CYGNUSA web, mobile, and enterprise software engagements.',
    specialties: ['Delivery Management', 'Client Operations', 'Agile Governance'],
  },
  {
    id: 'vallarasu-k',
    name: 'Vallarasu K',
    role: 'Front-End UI & Experience Architect',
    department: 'Web Engineering',
    empId: 'CYG-003',
    avatarUrl: '/team/vallarasu-k.jpg',
    experience: 'Web Applications',
    location: 'Chennai HQ',
    bio: 'Engineers responsive, high-performance enterprise web applications and modern frontend architectures.',
    specialties: ['React & TypeScript', 'Web Applications', 'UI Engineering'],
  },
  {
    id: 'pravin-kumar-r',
    name: 'Pravin Kumar R',
    role: 'AI Fullstack & Strategic Architect',
    department: 'Full Stack Engineering',
    empId: 'CYG-004',
    avatarUrl: '',
    experience: 'Full Stack Systems',
    location: 'Chennai HQ',
    bio: 'Builds end-to-end scalable web platforms, backend APIs, and database architectures for enterprise clients.',
    specialties: ['Frontend & APIs', 'Database Design', 'Cloud Deployment'],
  },
  {
    id: 'praveen-kumar-s',
    name: 'Praveen Kumar S',
    role: 'Mobile Experience Architect',
    department: 'Mobile Engineering',
    empId: 'CYG-005',
    avatarUrl: '/team/praveen-kumar-s.webp',
    experience: 'iOS & Android Apps',
    location: 'Chennai HQ',
    bio: 'Develops cross-platform and native mobile applications engineered for reliability and seamless user experiences.',
    specialties: ['Mobile Apps', 'iOS & Android', 'API Integration'],
  },
  {
    id: 'jaasir-ahamed',
    name: 'Jaasir Ahamed',
    role: 'AI & Full Stack Innovator',
    department: 'Full Stack Engineering',
    empId: 'CYG-006',
    avatarUrl: '/team/jaasir-ahamed.webp',
    experience: 'Full Stack Systems',
    location: 'Chennai HQ',
    bio: 'Architects and delivers full-stack enterprise applications, REST services, and data-driven portals.',
    specialties: ['Full Stack Web', 'Backend Services', 'System Integration'],
  },
  {
    id: 'aravindhan-s',
    name: 'Aravindhan S',
    role: 'Next-Gen Web Crafter',
    department: 'Web Engineering',
    empId: 'CYG-007',
    avatarUrl: aravindhanImg,
    experience: 'Web Development',
    location: 'Chennai HQ',
    bio: 'Supports modern web application development, responsive UI implementation, and quality testing.',
    specialties: ['Web UI', 'Frontend Components', 'QA Support'],
  },
  {
    id: 'madhan-kumar',
    name: 'Madhan Kumar',
    role: 'AI & Engineering Catalyst',
    department: 'Software Engineering',
    empId: 'CYG-008',
    avatarUrl: '/team/madhan-kumar.webp',
    experience: 'Engineering Trainee',
    location: 'Chennai HQ',
    bio: 'Contributes to software development sprints, application testing, and engineering delivery workflows.',
    specialties: ['Software Engineering', 'Web Technologies', 'Testing'],
  },
  {
    id: 'gunasekaran',
    name: 'Gunasekaran',
    role: 'IT Support',
    department: 'IT Operations',
    empId: 'CYG-009',
    avatarUrl: '/team/gunasekaran.webp',
    experience: 'IT Support & Infrastructure',
    location: 'Chennai HQ',
    bio: 'Manages enterprise IT support, endpoint troubleshooting, and daily infrastructure operations to keep systems reliable.',
    specialties: ['IT Support', 'Endpoint Management', 'Infrastructure Ops'],
  },
  {
    id: 'prasanth-sundhar',
    name: 'Prasanth Sundhar',
    role: 'Data Analyst',
    department: 'Data & Analytics',
    empId: 'CYG-010',
    avatarUrl: '',
    experience: 'Data Analytics & BI',
    location: 'Chennai HQ',
    bio: 'Transforms enterprise operational datasets into actionable dashboards, performance reports, and data-driven insights.',
    specialties: ['Data Analysis', 'Reporting & BI', 'SQL & Insights'],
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
      <section id="leadership" className="py-12 md:py-16 bg-white overflow-hidden scroll-mt-28">
        <Container>
          {/* Split Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 pb-5 border-b border-slate-200/70">
            <div className="max-w-2xl space-y-3">
              <SectionEyebrow align="left">
                Office of the Founder &amp; Managing Director
              </SectionEyebrow>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-cygnusa-void tracking-normal leading-[1.65]">
                Visionary Leadership &amp; <span className="text-cygnusa-sky">Strategic Governance</span>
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

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-2.5">
                  <span className="text-[10px] font-bold text-cygnusa-sky uppercase tracking-[0.14em] font-heading mr-1 shrink-0">
                    Core Focus:
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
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
          </div>
        </Container>
      </section>

      {/* ========================================================================= */}
      {/* 2. TEAM MEMBERS SECTION: 3D Hanging Lanyard Coverflow Gallery              */}
      {/* ========================================================================= */}
      <section id="team" className="pt-24 pb-20 md:pt-32 md:pb-28 bg-slate-50 overflow-hidden scroll-mt-24">
        <Container>
          {/* Centered Header */}
          <div className="max-w-3xl mx-auto text-center space-y-5 mb-12 sm:mb-14">
            <div className="space-y-3">
              <SectionEyebrow>
                Official Access Credentials
              </SectionEyebrow>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-slate-950 tracking-normal leading-[1.65]">
                Engineering &amp; <span className="text-cygnusa-sky">Technical Specialists</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed max-w-2xl mx-auto">
                Interact with the live 3D swinging lanyard badge in the center, and rotate across specialist access credentials in the 3D gallery.
              </p>
            </div>

            {/* Department Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 max-w-4xl mx-auto">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setActiveFilter(dept)}
                  className={cn(
                    'px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 border cursor-pointer select-none',
                    activeFilter === dept
                      ? 'bg-cygnusa-sky text-white border-cygnusa-sky shadow-sm shadow-cygnusa-sky/25'
                      : 'bg-white text-cygnusa-mist border-cygnusa-border hover:border-cygnusa-sky/50 hover:text-cygnusa-cosmic'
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
            className="relative w-full overflow-hidden select-none py-2 sm:py-4 min-h-[470px] sm:min-h-[510px] flex flex-col justify-between"
          >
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
                const translateZ = isCenter ? 0 : -80 - Math.abs(offset) * 45;
                const rotateY = isCenter ? 0 : offset < 0 ? 25 : -25;
                const scale = isCenter ? 1 : Math.max(0.78, 0.92 - Math.abs(offset) * 0.12);
                const opacity = isVisible
                  ? isCenter
                    ? 1
                    : Math.max(0.55, 0.85 - Math.abs(offset) * 0.2)
                  : 0;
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
                      transform: isCenter
                        ? 'translateX(-50%)'
                        : `translateX(calc(-50% + ${translateX}px)) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex,
                      pointerEvents: isVisible && !isCenter ? 'auto' : 'none',
                      transition:
                        'transform 550ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms cubic-bezier(0.22, 1, 0.36, 1)',
                      willChange: isCenter ? 'auto' : 'transform, opacity',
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

                          <div className="relative flex-1 bg-gradient-to-br from-cygnusa-ether via-sky-50 to-slate-100 overflow-hidden flex items-center justify-center">
                            {member.avatarUrl ? (
                              <>
                                {member.id === 'aravindhan-s' && (
                                  <img
                                    src={lanyardOfficeBg}
                                    alt=""
                                    aria-hidden="true"
                                    className="absolute inset-0 w-full h-full object-cover blur-[3px] scale-110 brightness-90 pointer-events-none"
                                  />
                                )}
                                <img
                                  src={member.avatarUrl}
                                  alt={member.name}
                                  className="relative z-10 w-full h-full object-cover object-top transition-transform duration-500 group-hover/card:scale-105"
                                  loading="lazy"
                                />
                              </>
                            ) : (
                              <div className="flex flex-col items-center justify-center gap-2 p-4">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cygnusa-sky to-cygnusa-cosmic text-white flex items-center justify-center shadow-lg shadow-cygnusa-sky/20 ring-4 ring-white">
                                  <User className="w-10 h-10" />
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="relative bg-cygnusa-cosmic-navy text-white px-4 pt-4 pb-4 text-center z-10">
                            <h3 className="text-sm sm:text-base font-bold font-heading text-white leading-[1.65] truncate">
                              {member.name}
                            </h3>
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
