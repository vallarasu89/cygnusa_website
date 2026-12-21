import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { ArrowRight, Cloud, Globe, Play, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useEnquiryModal } from '@/context/EnquiryModalContext';
import heroCommandCenterImg from '@/assets/images/hero-command-center.jpg';

const TRUST_INDICATORS = [
  { icon: ShieldCheck, label: 'ISO 27001, 20000-1 & 9001 Certified' },
  { icon: Cloud, label: 'Cloud & AI First Methodology' },
  { icon: Globe, label: 'Global Delivery Model' },
] as const;

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { openEnquiry } = useEnquiryModal();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const cx = cv.getContext('2d');
    if (!cx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0;
    let H = 0;
    let DPR = 1;
    let time = 0;
    let last = 0;
    let rafId = 0;

    const size = () => {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * DPR;
      cv.height = H * DPR;
      cx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    const r = (a: number, b: number) => a + Math.random() * (b - a);

    // Connected network nodes concentrated on the right 55% of the hero
    const nodes = Array.from({ length: 28 }, () => ({
      nx: r(0.46, 0.96),
      ny: r(0.14, 0.86),
      ax: r(0.004, 0.014),
      ay: r(0.006, 0.018),
      ph: r(0, Math.PI * 2),
      sp: r(0.25, 0.6),
      rad: r(1.8, 3.4),
      gold: Math.random() < 0.25,
    }));

    const links: { a: number; b: number; t: number; sp: number }[] = [];
    nodes.forEach((a, i) => {
      const dists: [number, number][] = [];
      nodes.forEach((b, j) => {
        if (j !== i) dists.push([Math.hypot(a.nx - b.nx, a.ny - b.ny), j]);
      });
      dists.sort((p, q) => p[0] - q[0]);
      for (let k = 0; k < 2; k++) {
        const j = dists[k][1];
        if (dists[k][0] < 0.22 && !links.some((l) => l.a === j && l.b === i)) {
          links.push({ a: i, b: j, t: r(0, 1), sp: r(0.14, 0.28) });
        }
      }
    });

    // Rising ambient light motes
    const motes = Array.from({ length: 24 }, () => ({
      nx: r(0.45, 0.97),
      ny: r(0.15, 0.95),
      vy: r(0.012, 0.032),
      len: r(10, 24),
      a: r(0.18, 0.45),
      gold: Math.random() < 0.3,
    }));

    const draw = (dt: number) => {
      time += dt;
      cx.clearRect(0, 0, W, H);

      // 1. Pulsing concentric radar/orbital rings on the right
      const rx = W * 0.74;
      const ry = H * 0.48;
      for (let i = 0; i < 3; i++) {
        const prog = ((time * 0.14 + i * 0.33) % 1);
        const radius = (0.06 + prog * 0.26) * Math.min(W, H);
        const alpha = (1 - prog) * 0.22;
        cx.strokeStyle = `rgba(14,165,233,${alpha})`;
        cx.lineWidth = 1.25;
        cx.beginPath();
        cx.arc(rx, ry, radius, 0, Math.PI * 2);
        cx.stroke();
      }

      // 2. Network links & traveling data packets
      const coords = nodes.map((n) => [
        (n.nx + Math.sin(time * n.sp + n.ph) * n.ax) * W,
        (n.ny + Math.cos(time * n.sp * 0.85 + n.ph) * n.ay) * H,
      ]);

      links.forEach((l) => {
        const [x1, y1] = coords[l.a];
        const [x2, y2] = coords[l.b];
        cx.strokeStyle = 'rgba(56,189,248,0.18)';
        cx.lineWidth = 1;
        cx.beginPath();
        cx.moveTo(x1, y1);
        cx.lineTo(x2, y2);
        cx.stroke();

        l.t = (l.t + dt * l.sp) % 1;
        const px = x1 + (x2 - x1) * l.t;
        const py = y1 + (y2 - y1) * l.t;
        const g = cx.createRadialGradient(px, py, 0, px, py, 8);
        g.addColorStop(0, 'rgba(125,211,252,0.85)');
        g.addColorStop(1, 'rgba(14,165,233,0)');
        cx.fillStyle = g;
        cx.beginPath();
        cx.arc(px, py, 8, 0, Math.PI * 2);
        cx.fill();
      });

      // 3. Glowing nodes
      nodes.forEach((n, i) => {
        const [x, y] = coords[i];
        const pulse = 0.65 + 0.35 * Math.sin(time * 1.6 + n.ph);
        const rgb = n.gold ? '251,191,36' : '56,189,248';
        const g = cx.createRadialGradient(x, y, 0, x, y, n.rad * 4);
        g.addColorStop(0, `rgba(${rgb},${0.55 * pulse})`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        cx.fillStyle = g;
        cx.beginPath();
        cx.arc(x, y, n.rad * 4, 0, Math.PI * 2);
        cx.fill();

        cx.fillStyle = `rgba(${rgb},${0.9 * pulse})`;
        cx.beginPath();
        cx.arc(x, y, n.rad * 0.65, 0, Math.PI * 2);
        cx.fill();
      });

      // 4. Rising ambient light motes
      motes.forEach((m) => {
        m.ny -= dt * m.vy;
        if (m.ny < 0.08) m.ny = 0.96;
        const x = m.nx * W;
        const y = m.ny * H;
        const rgb = m.gold ? '251,191,36' : '125,211,252';
        const grad = cx.createLinearGradient(x, y, x, y + m.len);
        grad.addColorStop(0, `rgba(${rgb},${m.a})`);
        grad.addColorStop(1, `rgba(${rgb},0)`);
        cx.strokeStyle = grad;
        cx.lineWidth = 1.5;
        cx.beginPath();
        cx.moveTo(x, y);
        cx.lineTo(x, y + m.len);
        cx.stroke();
      });
    };

    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      draw(dt);
      rafId = requestAnimationFrame(tick);
    };

    size();
    window.addEventListener('resize', size);
    if (reduce) {
      draw(0);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener('resize', size);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);
  return (
    <section className="relative bg-cygnusa-cosmic text-white pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-28 lg:pb-24 overflow-hidden">
      {/* Solid dark navy base matching hero image */}
      <div
        className="absolute inset-0 bg-[#06122b] pointer-events-none"
        aria-hidden="true"
      />

      {/* Full-Bleed Enterprise Data Center Photography (Seamless Left Dissolve) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.01 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="block absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        {/* Mobile/tablet readability scrim */}
        <div className="lg:hidden absolute inset-0 bg-[#06122b]/70 z-[1]" />
        <img src={heroCommandCenterImg} alt="" className="w-full h-full object-cover object-right" style={{ WebkitMaskImage: 'linear-gradient(to right, transparent 18%, rgba(0,0,0,0.45) 38%, rgba(0,0,0,0.92) 58%, rgba(0,0,0,1) 75%)', maskImage: 'linear-gradient(to right, transparent 18%, rgba(0,0,0,0.45) 38%, rgba(0,0,0,0.92) 58%, rgba(0,0,0,1) 75%)' }} loading="eager" decoding="async" />
        <img
          src="/images/hero/hero-enterprise-rich.jpg"
          alt=""
          className="w-full h-full object-cover object-right-bottom"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 24%, rgba(0,0,0,0.35) 42%, rgba(0,0,0,0.9) 58%, rgba(0,0,0,1) 70%)',
            maskImage:
              'linear-gradient(to right, transparent 24%, rgba(0,0,0,0.35) 42%, rgba(0,0,0,0.9) 58%, rgba(0,0,0,1) 70%)',
          }}
          loading="eager"
          decoding="async"
        />
        {/* Reduced CYGNUSA sky-blue atmospheric overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-cygnusa-sky/10 via-transparent to-transparent" />
        {/* Top navbar contrast & bottom edge blend */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1E4A]/55 via-transparent via-30% to-cygnusa-cosmic/20" />
        {/* Rich multi-layered enterprise network & orbital animation */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none block"
          aria-hidden="true"
        />
      </motion.div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column â€“ Content (55%) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Eyebrow Heading */}
            <div className="inline-flex items-center gap-2 sm:gap-3">
              <span className="w-6 sm:w-8 h-[2px] bg-cygnusa-sky rounded-full shrink-0" aria-hidden="true" />
              <span className="text-[10px] sm:text-xs font-semibold font-sans uppercase tracking-[0.14em] sm:tracking-[0.2em] text-cygnusa-ether/90">
                Enterprise Technology &amp; Cloud Infrastructure
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[28px] sm:text-5xl lg:text-[52px] xl:text-[56px] font-bold font-heading tracking-tight leading-[1.16] text-white max-w-2xl">
              Building the foundation for{' '}
              <span className="text-cygnusa-sky block sm:inline">what&apos;s next</span>
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-[17px] text-cygnusa-ether/85 font-sans leading-[1.7] max-w-xl">
              Mission-critical cloud infrastructure, audit-ready cybersecurity, and strategic technology leadership engineered for fast-growing mid-market enterprises.
            </p>

            {/* Trust Indicators */}
            <div className="pt-1 flex flex-wrap items-center gap-x-6 gap-y-3">
              {TRUST_INDICATORS.map(({ icon: Icon, label }) => (
                <div key={label} className="inline-flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full border border-cygnusa-sky/30 bg-cygnusa-cosmic/40 flex items-center justify-center text-cygnusa-sky shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium font-sans text-cygnusa-ether/90">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="pt-2 sm:pt-3 flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => openEnquiry({ source: 'Hero Banner CTA' })}
                className="group w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-sm font-semibold font-sans tracking-wide shadow-lg shadow-cygnusa-sky/25 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky/60 cursor-pointer"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </button>

              <Link
                to="/services"
                className="group inline-flex items-center gap-3 text-sm font-semibold font-sans text-white hover:text-cygnusa-sky transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cygnusa-sky/60 rounded-full pr-2"
              >
                <span className="w-10 h-10 rounded-full border border-cygnusa-sky/35 bg-cygnusa-cosmic/40 group-hover:border-cygnusa-sky group-hover:bg-cygnusa-sky/20 flex items-center justify-center transition-all duration-200">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5 text-white group-hover:text-cygnusa-sky transition-colors" />
                </span>
                <span>Explore the platform</span>
              </Link>

              <a
                href="#capabilities"
                className="text-sm font-medium font-sans text-cygnusa-ether/90 hover:text-white underline underline-offset-4 decoration-cygnusa-sky/40 hover:decoration-cygnusa-sky transition-colors"
              >
                Watch overview
              </a>
            </div>
          </motion.div>

          {/* Right Column (Desktop): Clean Breathing Room for Integrated Banner Visual */}
          <div className="hidden lg:block lg:col-span-5 relative min-h-[380px]" />

          {/* Mobile & Tablet Banner Visual */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden"
          >
            <div className="relative rounded-2xl overflow-hidden border border-cygnusa-sky/25 shadow-2xl aspect-[16/9] bg-cygnusa-cosmic-navy">
              <img
                src="/images/hero/hero-enterprise-rich.jpg"
                alt="CYGNUSA cloud, cybersecurity, and engineering team"
                className="w-full h-full object-cover object-right"
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cygnusa-cosmic-navy/45 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Subtle CYGNUSA Brand Curved Gradient Shape at Bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-20 sm:h-28 pointer-events-none select-none overflow-hidden z-10"
        aria-hidden="true"
      >
        <motion.svg
          animate={prefersReducedMotion ? undefined : { x: [0, -24, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="-mx-6 w-[calc(100%+48px)] h-full"
        >
          <defs>
            <linearGradient id="cygnusa-hero-wave-1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.38" />
              <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="cygnusa-hero-wave-2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#F0F9FF" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.32" />
            </linearGradient>
          </defs>
          <path
            d="M0 44C260 12 540 96 860 72C1120 52 1290 22 1440 36V120H0V44Z"
            fill="url(#cygnusa-hero-wave-1)"
          />
          <path
            d="M0 72C320 108 620 24 980 58C1190 78 1340 86 1440 68V120H0V72Z"
            fill="url(#cygnusa-hero-wave-2)"
          />
        </motion.svg>
      </div>
    </section>
  );
};
