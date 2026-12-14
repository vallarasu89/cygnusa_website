import React from 'react';
import { SEO } from '@/seo/SEO';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SectionEyebrow } from '@/components/common/SectionEyebrow';
import { ContactForm } from '@/components/forms/ContactForm';
import { Mail, Phone, Clock, ShieldCheck, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Contact: React.FC = () => {
  return (
    <>
      <SEO
        title="Contact CYGNUSA Technologies | Connect with Strategic IT Experts"
        description="Connect with CYGNUSA Technologies. Reach out to our senior technology partners in Chennai and Guwahati to discuss strategic IT consulting, cloud infrastructure, and enterprise software engineering."
        canonical="https://www.cygnusa.in/contact"
      />

      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      {/* ===================================================================== */}
      {/* 1. ENTERPRISE HERO (Void Black + Cosmic Deep + Solar Gold)            */}
      {/* ===================================================================== */}
      <section className="bg-cygnusa-void text-white py-14 md:py-20 border-b border-slate-800">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <SectionEyebrow align="left" variant="dark">
                Direct Access to Leadership
              </SectionEyebrow>
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold font-heading text-white tracking-tight leading-[1.14]">
                Connect with Our Technical Team
              </h1>
              <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl">
                Whether you are evaluating a Virtual CTO engagement, planning a cloud modernization sprint, or seeking audit-grade security compliance, our senior partners are ready to assist.
              </p>
            </div>

            {/* Right Assurance Strip */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
              <div className="bg-cygnusa-cosmic/30 border border-white/15 rounded-xl p-4 flex items-center justify-between">
                <span className="text-xs text-slate-300 font-sans">Partner Response SLA</span>
                <span className="text-sm font-bold font-heading text-cygnusa-gold">&lt; 1 Business Day</span>
              </div>
              <div className="bg-cygnusa-cosmic/30 border border-white/15 rounded-xl p-4 flex items-center justify-between">
                <span className="text-xs text-slate-300 font-sans">Confidentiality</span>
                <span className="text-sm font-bold font-heading text-white">Mutual NDA Ready</span>
              </div>
              <div className="bg-cygnusa-cosmic/30 border border-white/15 rounded-xl p-4 flex items-center justify-between">
                <span className="text-xs text-slate-300 font-sans">Managed Operations</span>
                <span className="text-sm font-bold font-heading text-cygnusa-sky">24/7/365 NOC</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ===================================================================== */}
      {/* 2. MAIN CONTACT GRID (Ether White Canvas)                             */}
      {/* ===================================================================== */}
      <section className="bg-cygnusa-ether/60 py-16 md:py-24 border-b border-cygnusa-border">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Contact Details & Office Addresses (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Direct Communication Channels */}
              <div className="group relative overflow-hidden bg-white p-6 sm:p-8 border border-cygnusa-border rounded-2xl shadow-subtle transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-card hover:border-cygnusa-sky/45 space-y-5">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cygnusa-sky/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="relative pb-3 border-b border-cygnusa-border/70 text-center">
                  <SectionEyebrow align="center" className="mb-1">
                    Direct Inquiries
                  </SectionEyebrow>
                  <h2 className="text-lg font-bold font-heading text-cygnusa-void transition-colors duration-300 group-hover:text-cygnusa-cosmic">
                    Advisory &amp; Enterprise Sales
                  </h2>
                </div>

                <div className="space-y-3">
                  <div className="group/item flex items-start gap-3.5 rounded-lg p-2 -mx-2 transition-all duration-300 hover:bg-cygnusa-ether/70 hover:translate-x-1">
                    <div className="w-9 h-9 rounded-[5px] bg-cygnusa-cosmic text-white flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 group-hover/item:bg-cygnusa-sky group-hover/item:scale-110 group-hover/item:-rotate-3">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs text-cygnusa-mist block">
                        Enterprise Advisory &amp; Sales
                      </span>
                      <a
                        href="mailto:sales@cygnusa.in"
                        className="text-sm font-semibold text-cygnusa-void hover:text-cygnusa-sky hover:underline transition-colors"
                      >
                        sales@cygnusa.in
                      </a>
                    </div>
                  </div>

                  <div className="group/item flex items-start gap-3.5 rounded-lg p-2 -mx-2 transition-all duration-300 hover:bg-cygnusa-ether/70 hover:translate-x-1">
                    <div className="w-9 h-9 rounded-[5px] bg-cygnusa-cosmic text-white flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 group-hover/item:bg-cygnusa-sky group-hover/item:scale-110 group-hover/item:-rotate-3">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs text-cygnusa-mist block">
                        Direct Phone Line
                      </span>
                      <a
                        href="tel:+919884081174"
                        className="text-sm font-semibold text-cygnusa-void hover:text-cygnusa-sky hover:underline transition-colors"
                      >
                        +91-98840 81174
                      </a>
                      <span className="text-xs text-cygnusa-mist block mt-0.5">
                        Office: +91-80438 43960
                      </span>
                    </div>
                  </div>

                  <div className="group/item flex items-start gap-3.5 rounded-lg p-2 -mx-2 transition-all duration-300 hover:bg-cygnusa-ether/70 hover:translate-x-1">
                    <div className="w-9 h-9 rounded-[5px] bg-cygnusa-cosmic text-white flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 group-hover/item:bg-cygnusa-sky group-hover/item:scale-110 group-hover/item:-rotate-3">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs text-cygnusa-mist block">
                        Operational Hours
                      </span>
                      <span className="text-xs font-semibold text-cygnusa-void block">
                        Monday – Friday: 9:00 AM – 7:00 PM IST
                      </span>
                      <span className="text-[11px] text-cygnusa-mist block mt-0.5">
                        24/7/365 Tier-1 NOC monitoring for managed accounts
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-cygnusa-border/70 flex flex-wrap gap-2.5">
                    <a
                      href="https://wa.me/919884081174"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[5px] bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp Direct
                    </a>
                    <Link
                      to="/estimate"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[5px] bg-cygnusa-ether border border-cygnusa-border hover:border-cygnusa-sky text-cygnusa-cosmic text-xs font-semibold transition-colors"
                    >
                      Project Estimator
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Office Locations */}
              <div className="group relative overflow-hidden bg-white p-6 sm:p-8 border border-cygnusa-border rounded-2xl shadow-subtle transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-card hover:border-cygnusa-sky/45 space-y-5">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-cygnusa-cosmic via-cygnusa-sky to-cygnusa-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cygnusa-sky/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="relative pb-3 border-b border-cygnusa-border/70 text-center">
                  <SectionEyebrow align="center" className="mb-1">
                    Global Footprint
                  </SectionEyebrow>
                  <h2 className="text-lg font-bold font-heading text-cygnusa-void transition-colors duration-300 group-hover:text-cygnusa-cosmic">
                    Office Locations
                  </h2>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="group/item space-y-1 flex items-start gap-2.5 rounded-lg p-2 -mx-2 transition-all duration-300 hover:bg-cygnusa-ether/70 hover:translate-x-1">
                    <MapPin className="w-4 h-4 text-cygnusa-gold shrink-0 mt-0.5 transition-transform duration-300 group-hover/item:scale-125 group-hover/item:-translate-y-0.5" />
                    <div>
                      <span className="font-bold text-cygnusa-cosmic uppercase tracking-wider block font-heading transition-colors duration-300 group-hover/item:text-cygnusa-sky">
                        Corporate &amp; Consulting Facility
                      </span>
                      <p className="text-cygnusa-mist leading-relaxed mt-0.5">
                        Express Estate, Anna Salai (No. 12 Anna Salai), Chennai, Tamil Nadu 600002, India
                      </p>
                    </div>
                  </div>

                  <div className="group/item space-y-1 pt-3 border-t border-cygnusa-border/60 flex items-start gap-2.5 rounded-lg p-2 -mx-2 transition-all duration-300 hover:bg-cygnusa-ether/70 hover:translate-x-1">
                    <MapPin className="w-4 h-4 text-cygnusa-sky shrink-0 mt-0.5 transition-transform duration-300 group-hover/item:scale-125 group-hover/item:-translate-y-0.5" />
                    <div>
                      <span className="font-bold text-cygnusa-cosmic uppercase tracking-wider block font-heading transition-colors duration-300 group-hover/item:text-cygnusa-sky">
                        Registered Headquarters
                      </span>
                      <p className="text-cygnusa-mist leading-relaxed mt-0.5">
                        50, Perumal Koil Garden, R.A. Puram, Chennai, Tamil Nadu 600028, India
                      </p>
                    </div>
                  </div>

                  <div className="group/item space-y-1 pt-3 border-t border-cygnusa-border/60 flex items-start gap-2.5 rounded-lg p-2 -mx-2 transition-all duration-300 hover:bg-cygnusa-ether/70 hover:translate-x-1">
                    <MapPin className="w-4 h-4 text-cygnusa-sky shrink-0 mt-0.5 transition-transform duration-300 group-hover/item:scale-125 group-hover/item:-translate-y-0.5" />
                    <div>
                      <span className="font-bold text-cygnusa-cosmic uppercase tracking-wider block font-heading transition-colors duration-300 group-hover/item:text-cygnusa-sky">
                        R&amp;D &amp; Academic Center
                      </span>
                      <p className="text-cygnusa-mist leading-relaxed mt-0.5">
                        IIT Research Park, IIT Guwahati Campus, Guwahati, Assam 781039, India
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-cygnusa-border/70 flex items-center gap-2 text-xs text-cygnusa-void font-medium">
                  <ShieldCheck className="w-4 h-4 text-cygnusa-green shrink-0" />
                  <span>Mutual NDAs provided prior to any architecture review.</span>
                </div>
              </div>
            </div>

            {/* Right: Interactive Consultation Form (7 cols) */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};
