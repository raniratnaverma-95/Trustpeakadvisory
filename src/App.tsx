import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { ServiceBySlug } from '@/pages/ServiceBySlug';

const Home = lazy(() => import('@/pages/Home'));
const HowItWorks = lazy(() => import('@/pages/HowItWorks'));
const EligibilityCheck = lazy(() => import('@/pages/EligibilityCheck'));
const Resources = lazy(() => import('@/pages/Resources'));
const GuidePage = lazy(() => import('@/pages/GuidePage'));
const Contact = lazy(() => import('@/pages/Contact'));
const Privacy = lazy(() => import('@/pages/Legal').then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import('@/pages/Legal').then((m) => ({ default: m.Terms })));
const Disclaimer = lazy(() => import('@/pages/Legal').then((m) => ({ default: m.Disclaimer })));
const NotFound = lazy(() => import('@/pages/NotFound'));

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-live="polite">
      <span className="text-sm font-medium text-slate-500">Loading…</span>
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <Header />
          <div className="flex-1">
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services/surety-bonds" element={<ServiceBySlug slug="/services/surety-bonds" />} />
                <Route path="/services/tender-advisory" element={<ServiceBySlug slug="/services/tender-advisory" />} />
                <Route path="/services/tender-finance" element={<ServiceBySlug slug="/services/tender-finance" />} />
                <Route path="/how-it-works" element={<HowItWorks />} />
                <Route path="/eligibility-check" element={<EligibilityCheck />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/resources/:slug" element={<GuidePage />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/legal/privacy" element={<Privacy />} />
                <Route path="/legal/terms" element={<Terms />} />
                <Route path="/legal/disclaimer" element={<Disclaimer />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
          <WhatsAppFloat />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}
