import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { MainLayout } from '@/components/layout/MainLayout';

// Pages
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Services } from '@/pages/Services';
import { ServiceDetail } from '@/pages/ServiceDetail';
import { Solutions } from '@/pages/Solutions';
import { Industries } from '@/pages/Industries';
import { IndustryDetail } from '@/pages/IndustryDetail';
import { CaseStudies } from '@/pages/CaseStudies';
import { Insights } from '@/pages/Insights';
import { InsightDetail } from '@/pages/InsightDetail';
import { Partners } from '@/pages/Partners';
import { Products } from '@/pages/Products';
import { ProductDetail } from '@/pages/ProductDetail';
import { Careers } from '@/pages/Careers';
import { Contact } from '@/pages/Contact';
import { PrivacyPolicy } from '@/pages/PrivacyPolicy';
import { Terms } from '@/pages/Terms';
import { NotFound } from '@/pages/NotFound';

import { scrollToTargetElement } from '@/lib/scrollUtils';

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
const Careers = lazyNamed(() => import('@/pages/Careers'), 'Careers');
const ProjectEstimator = lazyNamed(() => import('@/pages/ProjectEstimator'), 'ProjectEstimator');
const Contact = lazyNamed(() => import('@/pages/Contact'), 'Contact');
const PrivacyPolicy = lazyNamed(() => import('@/pages/PrivacyPolicy'), 'PrivacyPolicy');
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
        <ScrollToTop />
        <MainLayout>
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
        </MainLayout>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;
