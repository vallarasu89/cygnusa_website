import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cygnusa: {
          // Primary Brand Colors (30% / Main Identity) — linked to src/styles/variables.css
          sky: 'rgb(var(--color-cygnusa-sky-rgb) / <alpha-value>)',
          'sky-hover': 'rgb(var(--color-cygnusa-sky-hover-rgb) / <alpha-value>)',
          'sky-light': 'rgb(var(--color-ether-white-rgb) / <alpha-value>)',
          cosmic: 'rgb(var(--color-cosmic-deep-rgb) / <alpha-value>)',
          'cosmic-deep': 'rgb(var(--color-cosmic-deep-rgb) / <alpha-value>)',
          'cosmic-navy': 'rgb(var(--color-cosmic-navy-rgb) / <alpha-value>)',
          void: 'rgb(var(--color-void-black-rgb) / <alpha-value>)',

          // Secondary Neutrals & Surfaces (60%)
          ether: 'rgb(var(--color-ether-white-rgb) / <alpha-value>)',
          'ether-slate': 'rgb(var(--color-ether-slate-rgb) / <alpha-value>)',
          mist: 'rgb(var(--color-silver-mist-rgb) / <alpha-value>)',
          'mist-light': 'rgb(var(--color-mist-light-rgb) / <alpha-value>)',
          surface: 'rgb(var(--color-surface-white-rgb) / <alpha-value>)',
          border: 'rgb(var(--color-border-subtle-rgb) / <alpha-value>)',

          // Secondary Semantic
          green: 'rgb(var(--color-abundance-green-rgb) / <alpha-value>)',

          // Complementary Palette (10% Single Accent per composition)
          gold: 'rgb(var(--color-solar-gold-rgb) / <alpha-value>)',
          violet: 'rgb(var(--color-crown-violet-rgb) / <alpha-value>)',
          cyan: 'rgb(var(--color-akasha-cyan-rgb) / <alpha-value>)',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'Poppins', 'sans-serif'],
        sans: ['var(--font-body)', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05)',
        'card': '0 4px 6px -1px rgba(15, 23, 42, 0.04), 0 2px 4px -2px rgba(15, 23, 42, 0.04)',
        'card-hover': '0 10px 15px -3px rgba(15, 23, 42, 0.08), 0 4px 6px -4px rgba(15, 23, 42, 0.04)',
        'mega-menu': '0 20px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.05)',
      },
      maxWidth: {
        'site': '1320px',
      },
    },
  },
  plugins: [],
};

export default config;
