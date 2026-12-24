import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MainLayout } from '@/components/layout/MainLayout';
import { Home } from '@/pages/Home';

import { scrollToTargetElement } from '@/lib/scrollUtils';
import { EnquiryModalProvider } from '@/context/EnquiryModalContext';
import { EnquiryModal } from '@/components/common/EnquiryModal';

// Helper for lazy-loading named page exports cleanly without altering existing page files
function lazyNamed<K extends string>(
  factory: () => Promise<Record<K, React.ComponentType>>,
  exportName: K
) {
  return lazy(() =>
    factory().then((module) => ({
      default: module[exportName],
    }))
  );
}

// Route-level code-split pages (Home is eager for fast LCP; all 16 subpages lazy-loaded)
const About = lazyNamed(() => import('@/pages/About'), 'About');
const Services = lazyNamed(() => import('@/pages/Services'), 'Services');
const ServiceDetail = lazyNamed(() => import('@/pages/ServiceDetail'), 'ServiceDetail');
const Solutions = lazyNamed(() => import('@/pages/Solutions'), 'Solutions');
const Products = lazyNamed(() => import('@/pages/Products'), 'Products');
const Industries = lazyNamed(() => import('@/pages/Industries'), 'Industries');
const IndustryDetail = lazyNamed(() => import('@/pages/IndustryDetail'), 'IndustryDetail');
const CaseStudies = lazyNamed(() => import('@/pages/CaseStudies'), 'CaseStudies');
const Insights = lazyNamed(() => import('@/pages/Insights'), 'Insights');
const InsightDetail = lazyNamed(() => import('@/pages/InsightDetail'), 'InsightDetail');
const Partners = lazyNamed(() => import('@/pages/Partners'), 'Partners');
const ProjectEstimator = lazyNamed(() => import('@/pages/ProjectEstimator'), 'ProjectEstimator');
const Careers = lazyNamed(() => import('@/pages/Careers'), 'Careers');
const Contact = lazyNamed(() => import('@/pages/Contact'), 'Contact');
const PrivacyPolicy = lazyNamed(() => import('@/pages/PrivacyPolicy'), 'PrivacyPolicy');
const Terms = lazyNamed(() => import('@/pages/Terms'), 'Terms');
const NotFound = lazyNamed(() => import('@/pages/NotFound'), 'NotFound');

// Automatically scroll to top or target hash section on route change
const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      scrollToTargetElement(hash, true);
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant',
      });
    }
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <EnquiryModalProvider>
          <ScrollToTop />
          <MainLayout>
            <Suspense
              fallback={
                <div className="-mt-[72px] pt-[72px] min-h-[100svh] flex flex-col items-center justify-center bg-[#070B14] text-white px-6">
                  <div className="relative flex flex-col items-center gap-5">
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-cygnusa-sky/25 animate-ping"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border-2 border-transparent border-t-cygnusa-sky border-r-cygnusa-sky/40 animate-spin"
                      />
                      <img
                        src="/logos/cygnusa-emblem.png"
                        alt="CYGNUSA"
                        className="w-8 h-8 object-contain"
                      />
                    </div>
                    <div className="flex flex-col items-center gap-1.5">
                      <span className="text-xs font-heading font-semibold uppercase tracking-[0.28em] text-white/90">
                        CYGNUSA
                      </span>
                      <span className="text-[11px] font-mono tracking-wider text-slate-400">
                        Loading experience...
                      </span>
                    </div>
                  </div>
                </div>
              }
            >
              <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/products" element={<Products />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/industries/:slug" element={<IndustryDetail />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/insights/:slug" element={<InsightDetail />} />
              <Route path="/partners" element={<Partners />} />
              <Route path="/estimate" element={<ProjectEstimator />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/it-as-a-serviceitaas" element={<Navigate to="/services/managed-it-cloud" replace />} />
              <Route path="/services/itaas" element={<Navigate to="/services/managed-it-cloud" replace />} />
              <Route path="/thought_leadership" element={<Navigate to="/insights" replace />} />
              <Route path="/thought_leadership/*" element={<Navigate to="/insights" replace />} />
              <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </MainLayout>
          <EnquiryModal />
        </EnquiryModalProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;
