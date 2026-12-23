import React from 'react';
import { motion, MotionValue, useReducedMotion } from 'framer-motion';

interface HeroAbstractGlassVisualProps {
  parallaxY?: MotionValue<string>;
}

/**
 * AgenAI-inspired sculptural 3D translucent glass & fluid ribbon visual
 * crafted strictly in CYGNUSA's deep navy (#0F172A, #0A1E4A, #1E3A8A),
 * electric sky blue (#099EE2), and akasha cyan (#06B6D4) palette.
 *
 * Uses multi-layered optical SVG gradients, Gaussian depth blur folds,
 * Fresnel specular rim lighting, and subtle Framer Motion drift to achieve
 * high-resolution glossy liquid-glass depth without raster dependencies.
 */
export const HeroAbstractGlassVisual: React.FC<HeroAbstractGlassVisualProps> = ({
  parallaxY,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      style={prefersReducedMotion ? undefined : { y: parallaxY }}
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Base icy satin atmospheric wash — keeps left 45% airy & luminous */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 72% at 22% 38%, rgba(255,255,255,0.98) 0%, rgba(244,248,253,0.92) 48%, rgba(226,238,252,0.55) 100%)',
        }}
      />

      {/* Soft left-edge satin silver curve (subtle depth echo like reference image) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.42, 0.58, 0.42], x: [0, 8, 0] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-[22%] top-[8%] w-[52%] h-[92%] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at 70% 50%, rgba(255,255,255,0) 42%, rgba(148,163,184,0.16) 66%, rgba(15,23,42,0.06) 80%, transparent 94%)',
          filter: 'blur(26px)',
        }}
      />

      {/* Ambient electric cyan/blue caustic glow anchored on right 55% */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.07, 1], opacity: [0.55, 0.78, 0.55] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-[18%] right-[-8%] w-[68%] h-[110%] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at 58% 44%, rgba(6,182,212,0.22) 0%, rgba(9,158,226,0.18) 32%, rgba(30,58,138,0.14) 58%, transparent 78%)',
          filter: 'blur(52px)',
        }}
      />

      {/* Primary sculptural 3D sweeping glass ribbon composition */}
      <svg
        viewBox="0 0 1440 820"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMaxYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          {/* Heavy soft optical blur for deep studio depth folds */}
          <filter id="cy-blur-xl" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="38" />
          </filter>
          <filter id="cy-blur-lg" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="20" />
          </filter>
          <filter id="cy-blur-md" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <filter id="cy-blur-sm" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="4" />
          </filter>

          {/* Outer luminous cyan-blue glass halo gradient */}
          <linearGradient id="cy-glow-sweep" x1="820" y1="20" x2="1420" y2="760" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.92" />
            <stop offset="32%" stopColor="#099EE2" stopOpacity="0.95" />
            <stop offset="68%" stopColor="#1E3A8A" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#0A1E4A" stopOpacity="0.96" />
          </linearGradient>

          {/* Deep cosmic navy inner curved fold gradient (AgenAI dark-edge signature) */}
          <linearGradient id="cy-deep-fold" x1="940" y1="180" x2="1460" y2="820" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#099EE2" stopOpacity="0.6" />
            <stop offset="28%" stopColor="#1E3A8A" stopOpacity="0.94" />
            <stop offset="62%" stopColor="#0A1E4A" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="1" />
          </linearGradient>

          {/* Translucent upper glass ribbon surface */}
          <linearGradient id="cy-glass-ribbon-1" x1="760" y1="-40" x2="1480" y2="680" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="22%" stopColor="#BAE6FD" stopOpacity="0.68" />
            <stop offset="48%" stopColor="#099EE2" stopOpacity="0.85" />
            <stop offset="76%" stopColor="#1E3A8A" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#0A1E4A" stopOpacity="0.95" />
          </linearGradient>

          {/* Frosted curved glass mid-layer */}
          <linearGradient id="cy-glass-ribbon-2" x1="880" y1="90" x2="1320" y2="840" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.92" />
            <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="56%" stopColor="#38BDF8" stopOpacity="0.75" />
            <stop offset="82%" stopColor="#06B6D4" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.9" />
          </linearGradient>

          {/* Silver-white pearlescent inner highlight curve */}
          <linearGradient id="cy-specular-white" x1="850" y1="10" x2="1390" y2="750" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="35%" stopColor="#E0F2FE" stopOpacity="0.85" />
            <stop offset="68%" stopColor="#38BDF8" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.4" />
          </linearGradient>

          {/* Crisp electric cyan edge highlight */}
          <linearGradient id="cy-cyan-rim" x1="780" y1="0" x2="1440" y2="700" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#06B6D4" stopOpacity="0.95" />
            <stop offset="75%" stopColor="#099EE2" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.3" />
          </linearGradient>

          {/* Secondary subtle cool glass arc behind content area */}
          <linearGradient id="cy-soft-satin-arc" x1="560" y1="0" x2="1200" y2="820" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.3" />
          </linearGradient>

          {/* Soft volumetric sphere reflection glow */}
          <radialGradient id="cy-orb-light" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="38%" stopColor="#BAE6FD" stopOpacity="0.52" />
            <stop offset="72%" stopColor="#099EE2" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
          </radialGradient>

          {/* Bottom-right liquid obsidian/navy pool */}
          <radialGradient id="cy-obsidian-curve" cx="65%" cy="62%" r="60%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.98" />
            <stop offset="48%" stopColor="#0A1E4A" stopOpacity="0.94" />
            <stop offset="78%" stopColor="#1E3A8A" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#099EE2" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Layer 1: Gentle sweeping translucent satin shadow arc bridging center-right */}
        <motion.path
          d="M 640,-80 C 860,120 960,360 880,620 C 830,780 740,860 660,920 L 1500,920 L 1500,-80 Z"
          fill="url(#cy-soft-satin-arc)"
          filter="url(#cy-blur-xl)"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  transform: [
                    'translate(0px, 0px)',
                    'translate(-14px, 8px)',
                    'translate(0px, 0px)',
                  ],
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Layer 2: Dramatic luminous electric blue-cyan halo ribbon sweep (replaces red glow in reference) */}
        <motion.path
          d="M 860,-90 C 1020,40 1200,190 1295,410 C 1380,605 1350,760 1260,890 L 1520,890 L 1520,-90 Z"
          fill="url(#cy-glow-sweep)"
          filter="url(#cy-blur-xl)"
          opacity="0.72"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: [0.64, 0.8, 0.64],
                  transform: [
                    'translate(0px, 0px) scale(1)',
                    'translate(-10px, -6px) scale(1.02)',
                    'translate(0px, 0px) scale(1)',
                  ],
                }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '1220px 410px' }}
        />

        {/* Layer 3: Sculptural wide frosted-glass curved ribbon */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -14, 0],
                  rotate: [0, 0.8, 0],
                }
          }
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '1150px 410px' }}
        >
          <path
            d="M 790,-80 C 980,75 1135,230 1190,445 C 1245,660 1175,805 1070,900 L 1365,900 C 1445,735 1470,515 1385,305 C 1295,95 1125,-35 960,-110 Z"
            fill="url(#cy-glass-ribbon-1)"
            opacity="0.9"
          />

          {/* Soft deep navy internal refraction crease */}
          <path
            d="M 960,-60 C 1110,90 1235,245 1295,465 C 1345,650 1310,795 1240,900 L 1495,900 L 1495,-60 Z"
            fill="url(#cy-deep-fold)"
            filter="url(#cy-blur-lg)"
            opacity="0.82"
          />
        </motion.g>

        {/* Layer 4: Signature deep cosmic navy curved corner fold (high-contrast anchor) */}
        <motion.path
          d="M 1110,880 C 1170,715 1245,585 1335,445 C 1395,355 1445,270 1500,195 L 1500,880 Z"
          fill="url(#cy-obsidian-curve)"
          filter="url(#cy-blur-md)"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: [0.9, 1, 0.9],
                  x: [0, -8, 0],
                }
          }
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Layer 5: Floating layered translucent glass ribbon arc (sweeping S-wave) */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, 12, 0],
                  x: [0, -8, 0],
                }
          }
          transition={{ duration: 10.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M 885,-60 C 985,120 1070,295 1045,495 C 1020,690 925,795 835,880 L 1030,880 C 1135,760 1225,605 1225,400 C 1225,205 1135,45 1035,-80 Z"
            fill="url(#cy-glass-ribbon-2)"
            opacity="0.62"
            filter="url(#cy-blur-sm)"
          />

          {/* Razor-smooth frosted glass inner surface */}
          <path
            d="M 920,-40 C 1030,135 1115,310 1090,510 C 1065,705 965,810 880,880 L 995,880 C 1095,775 1185,620 1185,420 C 1185,220 1100,60 1000,-65 Z"
            fill="url(#cy-specular-white)"
            opacity="0.34"
          />
        </motion.g>

        {/* Layer 6: Soft Studio Specular Volumetric Light Orb */}
        <motion.circle
          cx="1115"
          cy="355"
          r="250"
          fill="url(#cy-orb-light)"
          filter="url(#cy-blur-lg)"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  r: [240, 265, 240],
                  opacity: [0.55, 0.78, 0.55],
                }
          }
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Layer 7: Crisp Glowing Electric Cyan & White Fresnel Rim Highlights */}
        <motion.path
          d="M 855,-45 C 1020,105 1155,260 1200,468 C 1240,652 1175,790 1085,875"
          stroke="url(#cy-cyan-rim)"
          strokeWidth="3.5"
          strokeLinecap="round"
          filter="url(#cy-blur-sm)"
          opacity="0.92"
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.75, 1, 0.75] }
          }
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M 858,-45 C 1023,105 1158,260 1203,468 C 1243,652 1178,790 1088,875"
          stroke="url(#cy-specular-white)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.88"
        />

        {/* Secondary delicate white specular glass reflection ridge */}
        <motion.path
          d="M 945,-35 C 1095,120 1215,280 1265,485 C 1308,660 1260,795 1195,880"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.58"
          filter="url(#cy-blur-sm)"
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.42, 0.72, 0.42] }
          }
          transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Inner floating luminous crescent reflection */}
        <motion.path
          d="M 1030,115 C 1105,235 1140,365 1125,515 C 1110,635 1065,730 1005,810"
          stroke="url(#cy-cyan-rim)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Subtle outer pearl edge tracing the far-right dark fold */}
        <path
          d="M 1215,875 C 1280,720 1345,575 1415,435"
          stroke="#38BDF8"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.48"
          filter="url(#cy-blur-sm)"
        />
      </svg>

      {/* Ultra-soft left-side readability feather so headline text is always razor sharp */}
      <div
        className="absolute inset-y-0 left-0 w-[56%] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0.92) 0%, rgba(248,251,255,0.72) 55%, rgba(248,251,255,0) 100%)',
        }}
      />

      {/* Top/Bottom delicate inner glass sheen vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 18%, rgba(255,255,255,0) 82%, rgba(248,251,255,0.55) 100%)',
        }}
      />
    </motion.div>
  );
};

export default HeroAbstractGlassVisual;
