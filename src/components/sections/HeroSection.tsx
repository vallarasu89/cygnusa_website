import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { ArrowRight, Cloud, Globe, Play, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useEnquiryModal } from '@/context/EnquiryModalContext';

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
    const N: [number, number][] = [
      [38.8, 18.5], [49.8, 29], [63.7, 25], [80, 34], [69.3, 41.3],
      [55.8, 54], [79, 63.6], [82.7, 65.9], [84.5, 56],
    ];
    const L: [number, number][] = [
      [0, 2], [1, 2], [2, 3], [2, 4], [4, 3], [5, 4],
      [5, 1], [4, 6], [3, 8], [6, 7], [8, 3], [1, 0],
    ];
    const GLOW: [number, number, number][] = [
      [88.9, 66, 3.2], [81.9, 78.8, 3], [96, 71.5, 2.6], [88.5, 81, 3.6],
    ];

    let W = 0;
    let H = 0;
    let DPR = 1;
    let rafId = 0;

    const size = () => {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * DPR;
      cv.height = H * DPR;
      cx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    const px = (p: [number, number]): [number, number] => [p[0] * W / 100, p[1] * H / 100];
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    const P = Array.from({ length: 46 }, () => ({
      x: rnd(0, 100), y: rnd(5, 85), r: rnd(0.5, 1.4),
      vx: rnd(0.002, 0.008), vy: rnd(-0.004, 0.002),
      a: rnd(0.15, 0.5), ph: rnd(0, 6.28),
    }));
    const T = Array.from({ length: 26 }, () => ({
      x: rnd(46, 74), y: rnd(66, 86), r: rnd(0.6, 1.1),
      ph: rnd(0, 6.28), sp: rnd(0.4, 1),
    }));
    const pulses = L.map((l, i) => ({
      l, t: (i * 0.37) % 1, sp: rnd(0.045, 0.075), wait: rnd(0, 3),
    }));

    const bez = (a: [number, number], b: [number, number], t: number): [number, number] => {
      const m: [number, number] = [
        (a[0] + b[0]) / 2,
        (a[1] + b[1]) / 2 - Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.22,
      ];
      const u = 1 - t;
      return [
        u * u * a[0] + 2 * u * t * m[0] + t * t * b[0],
        u * u * a[1] + 2 * u * t * m[1] + t * t * b[1],
      ];
    };

    const glow = (x: number, y: number, r: number, c: string, a: number) => {
      const g = cx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${c},${a})`);
      g.addColorStop(1, `rgba(${c},0)`);
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(x, y, r, 0, 6.283);
      cx.fill();
    };

    let last = 0;
    let time = 0;

    const frame = (ts: number) => {
      const dt = Math.min((ts - last) / 1000 || 0, 0.05);
      last = ts;
      if (!reduce) time += dt;
      cx.clearRect(0, 0, W, H);
      cx.globalCompositeOperation = 'lighter';
      const u = W / 1900;

      N.forEach((n, i) => {
        const p = px(n);
        const b = 0.5 + 0.5 * Math.sin(time * 0.9 + i * 1.3);
        glow(p[0], p[1], (16 + 8 * b) * u, '70,170,255', 0.10 + 0.10 * b);
        const k = (time * 0.18 + i * 0.23) % 1;
        cx.strokeStyle = `rgba(90,185,255,${0.22 * (1 - k)})`;
        cx.lineWidth = 1 * u + 0.4;
        cx.beginPath();
        cx.arc(p[0], p[1], (4 + 30 * k) * u, 0, 6.283);
        cx.stroke();
      });

      pulses.forEach((s) => {
        if (s.wait > 0) { s.wait -= dt; return; }
        if (!reduce) s.t += s.sp * dt;
        if (s.t > 1) { s.t = 0; s.wait = rnd(1.5, 4.5); }
        const a = px(N[s.l[0]]);
        const b = px(N[s.l[1]]);
        for (let k = 0; k < 10; k++) {
          const tt = s.t - k * 0.012;
          if (tt < 0) continue;
          const q = bez(a, b, tt);
          const f = Math.sin(Math.PI * tt) * (1 - k / 10);
          glow(q[0], q[1], (k ? 3 : 7) * u + 1, '120,205,255', 0.55 * f);
        }
      });

      P.forEach((p) => {
        if (!reduce) {
          p.x += p.vx * dt * 60 * 0.4;
          p.y += p.vy * dt * 60 * 0.4;
          if (p.x > 101) p.x = -1;
          if (p.y < 2) p.y = 88;
          if (p.y > 90) p.y = 3;
        }
        const tw = 0.6 + 0.4 * Math.sin(time * 0.8 + p.ph);
        cx.fillStyle = `rgba(150,205,255,${p.a * tw})`;
        cx.beginPath();
        cx.arc(p.x * W / 100, p.y * H / 100, p.r * u + 0.2, 0, 6.283);
        cx.fill();
      });

      T.forEach((t) => {
        let v = Math.max(0, Math.sin(time * t.sp + t.ph));
        v = v * v * v;
        if (v < 0.02) return;
        glow(t.x * W / 100, t.y * H / 100, 5 * u + 1, '170,220,255', 0.55 * v);
      });

      GLOW.forEach((g, i) => {
        const b = 0.5 + 0.5 * Math.sin(time * 0.7 + i * 1.7);
        glow(g[0] * W / 100, g[1] * H / 100, g[2] * W / 100 * 2.4, '60,160,255', 0.05 + 0.07 * b);
      });

      const sx = ((time * 0.035) % 1.4 - 0.2) * W;
      const wy = H * 0.935;
      const g = cx.createLinearGradient(sx - W * 0.18, 0, sx + W * 0.18, 0);
      g.addColorStop(0, 'rgba(120,200,255,0)');
      g.addColorStop(0.5, 'rgba(120,200,255,0.16)');
      g.addColorStop(1, 'rgba(120,200,255,0)');
      cx.fillStyle = g;
      cx.fillRect(sx - W * 0.18, wy - 1.5 * u, W * 0.36, 3 * u);

      cx.globalCompositeOperation = 'source-over';
      rafId = requestAnimationFrame(frame);
    };

    size();
    window.addEventListener('resize', size);
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', size);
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
        {/* Animated network & skyline overlay */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none block"
          aria-hidden="true"
        />
      </motion.div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column – Content (55%) */}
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
