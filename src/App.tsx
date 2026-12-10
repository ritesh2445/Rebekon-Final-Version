import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { Preloader } from './components/Preloader';
import { SmoothScroll } from './components/SmoothScroll';

import { HomePage } from './pages/HomePage';

const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const HealthcarePage = lazy(() => import('./pages/HealthcarePage').then((m) => ({ default: m.HealthcarePage })));
const TopicsPage = lazy(() => import('./pages/TopicsPage').then((m) => ({ default: m.TopicsPage })));
const DeibPage = lazy(() => import('./pages/DeibPage').then((m) => ({ default: m.DeibPage })));
const PoliciesPage = lazy(() => import('./pages/PoliciesPage').then((m) => ({ default: m.PoliciesPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const MediaPage = lazy(() => import('./pages/MediaPage').then((m) => ({ default: m.MediaPage })));
const CaseStudiesPage = lazy(() => import('./pages/CaseStudiesPage').then((m) => ({ default: m.CaseStudiesPage })));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage })));
const BlogsPage = lazy(() => import('./pages/BlogsPage').then((m) => ({ default: m.BlogsPage })));
const BookOnlinePage = lazy(() => import('./pages/BookOnlinePage').then((m) => ({ default: m.BookOnlinePage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));

const PageLoader = () => (
  <div className="min-h-[55vh] flex items-center justify-center bg-white">
    <div className="w-7 h-7 rounded-full border-2 border-slate-200 border-t-[#EB008B] border-r-[#009FE3] animate-spin" />
  </div>
);

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <SmoothScroll />
        <Preloader />
        <div className="min-h-screen flex flex-col bg-[#EEF2F6] text-[#0B1221] relative">
          <Navbar />
          <main className="flex-grow pt-[77px]">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/healthcare" element={<HealthcarePage />} />
                <Route path="/topics" element={<TopicsPage />} />
                <Route path="/deib" element={<DeibPage />} />
                <Route path="/policies" element={<PoliciesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/celia" element={<AboutPage />} />
                <Route path="/media" element={<MediaPage />} />
                <Route path="/case-studies" element={<CaseStudiesPage />} />
                <Route path="/casestudies" element={<CaseStudiesPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/blogs" element={<BlogsPage />} />
                <Route path="/book-online" element={<BookOnlinePage />} />
                <Route path="/reserve" element={<BookOnlinePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/download" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </MotionConfig>
  );
};

export default App;
