import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from './Container';
import { useEnquiryModal } from '@/context/EnquiryModalContext';
import {
  ArrowRight,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Twitter,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { openEnquiry } = useEnquiryModal();

  return (
    <footer className="relative bg-gradient-to-b from-cygnusa-cosmic-navy via-cygnusa-void to-[#04091A] text-white font-sans overflow-hidden">
      {/* Top CYGNUSA Brand Gradient Bar */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-cygnusa-sky via-cygnusa-cosmic to-cygnusa-gold"
      />

      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-cygnusa-sky/10 blur-3xl pointer-events-none"
      />

      <Container className="relative z-10 pt-12 pb-8 sm:pt-16 sm:pb-10">
        {/* Main 12-Column Enterprise Footer Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 pb-10 sm:pb-12 border-b border-white/10">
          {/* Left Brand & Direct Contact (4 cols) */}
          <div className="col-span-2 lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block" aria-label="CYGNUSA Technologies">
              <img
                src="/logos/cygnusa-logo-white.png"
                alt="CYGNUSA Technologies"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </Link>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              6th Generation IT Frontier — Unified Technology, Global Security &amp; AI Innovation for Small &amp; Medium Businesses.
            </p>

            {/* Direct Contact Details */}
            <div className="space-y-2 text-xs text-cygnusa-ether/85 pt-1">
              <a
                href="mailto:sales@cygnusa.in"
                className="flex items-center gap-2.5 hover:text-cygnusa-sky transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cygnusa-sky shrink-0" />
                <span>sales@cygnusa.in</span>
              </a>
              <a
                href="tel:+919884081174"
                className="flex items-center gap-2.5 hover:text-cygnusa-sky transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-cygnusa-sky shrink-0" />
                <span>+91-98840-81174</span>
              </a>
              <div className="flex items-center gap-2.5 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-cygnusa-gold shrink-0" />
                <span>Chennai, India · Global Delivery</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://www.linkedin.com/company/cygnusa-technologies"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center text-white/80 hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white hover:shadow-lg hover:shadow-[#0A66C2]/30 hover:-translate-y-0.5 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/cygnusatech"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center text-white/80 hover:bg-cygnusa-sky hover:border-cygnusa-sky hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                aria-label="Twitter / X"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/cygnusatech"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center text-white/80 hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:border-transparent hover:text-white hover:shadow-lg hover:shadow-pink-500/30 hover:-translate-y-0.5 transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Company Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5 text-xs">
            <h4 className="font-bold font-heading uppercase tracking-[0.14em] text-cygnusa-sky text-[11px]">
              Company
            </h4>
            <ul className="space-y-2.5 text-slate-300">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About CYGNUSA
                </Link>
              </li>
              <li>
                <Link to="/about#approach" className="hover:text-white transition-colors">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link to="/about#leadership" className="hover:text-white transition-colors">
                  Leadership
                </Link>
              </li>
              <li>
                <Link to="/about#global" className="hover:text-white transition-colors">
                  Global Reach
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5 text-xs">
            <h4 className="font-bold font-heading uppercase tracking-[0.14em] text-cygnusa-sky text-[11px]">
              Services
            </h4>
            <ul className="space-y-2.5 text-slate-300">
              <li>
                <Link to="/services/virtual-cto" className="hover:text-white transition-colors">
                  Virtual CTO Advisory
                </Link>
              </li>
              <li>
                <Link to="/services/managed-it-cloud" className="hover:text-white transition-colors">
                  Managed IT &amp; Cloud
                </Link>
              </li>
              <li>
                <Link to="/services/security-compliance" className="hover:text-white transition-colors">
                  Security &amp; Compliance
                </Link>
              </li>
              <li>
                <Link to="/services/software-engineering" className="hover:text-white transition-colors">
                  Software Engineering
                </Link>
              </li>
              <li>
                <Link to="/services/ai-automation" className="hover:text-white transition-colors">
                  AI &amp; Automation
                </Link>
              </li>
              <li>
                <Link to="/services/software-reseller" className="hover:text-white transition-colors">
                  Software Reseller
                </Link>
              </li>
              <li>
                <Link to="/services/hardware-reseller" className="hover:text-white transition-colors">
                  Hardware Reseller
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions, Products & Industries (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5 text-xs">
            <h4 className="font-bold font-heading uppercase tracking-[0.14em] text-cygnusa-sky text-[11px]">
              Solutions &amp; Products
            </h4>
            <ul className="space-y-2.5 text-slate-300">
              <li>
                <Link to="/solutions#cloud-infrastructure" className="hover:text-white transition-colors">
                  Cloud &amp; Infrastructure
                </Link>
              </li>
              <li>
                <Link to="/solutions#digital-transformation" className="hover:text-white transition-colors">
                  Digital Transformation
                </Link>
              </li>
              <li>
                <Link to="/solutions#products" className="hover:text-white transition-colors">
                  Flipintro
                </Link>
              </li>
              <li>
                <Link to="/solutions#products" className="hover:text-white transition-colors">
                  HRMS
                </Link>
              </li>
              <li>
                <Link to="/industries/aviation" className="hover:text-white transition-colors">
                  Aviation &amp; Hospitality
                </Link>
              </li>
              <li>
                <Link to="/industries/manufacturing" className="hover:text-white transition-colors">
                  Manufacturing
                </Link>
              </li>
            </ul>
          </div>

          {/* Governance & Quick Enquiry (2 cols) */}
          <div className="lg:col-span-2 space-y-4 text-xs">
            <h4 className="font-bold font-heading uppercase tracking-[0.14em] text-cygnusa-sky text-[11px]">
              Governance &amp; Trust
            </h4>
            <ul className="space-y-2.5 text-cygnusa-ether/85">
              <li className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-cygnusa-gold shrink-0" />
                <span>ISO/IEC 27001:2022</span>
              </li>
              <li className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-cygnusa-gold shrink-0" />
                <span>ISO 20000-1:2018</span>
              </li>
              <li className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-cygnusa-gold shrink-0" />
                <span>ISO 9001:2015</span>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => openEnquiry({ source: 'Footer Quick Enquiry' })}
              className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
            >
              <span>Quick Enquiry</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-300 gap-4 text-center sm:text-left">
          <p>© {new Date().getFullYear()} CYGNUSA Technologies Private Limited. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-2">
            <span className="text-slate-400">CIN: U72900TN2020PTC135633</span>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};
