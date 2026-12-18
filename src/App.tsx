import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MainLayout } from '@/components/layout/MainLayout';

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

// Route-level code-split pages
const Home = lazyNamed(() => import('@/pages/Home'), 'Home');
const About = lazyNamed(() => import('@/pages/About'), 'About');
const Services = lazyNamed(() => import('@/pages/Services'), 'Services');
const ServiceDetail = lazyNamed(() => import('@/pages/ServiceDetail'), 'ServiceDetail');
const Solutions = lazyNamed(() => import('@/pages/Solutions'), 'Solutions');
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
                <div className="min-h-[60vh] flex items-center justify-center bg-white">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-cygnusa-sky border-t-transparent" />
                </div>
              }
            >
              <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/industries/:slug" element={<IndustryDetail />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/insights/:slug" element={<InsightDetail />} />
              <Route path="/partners" element={<Partners />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:slug" element={<ProductDetail />} />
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
