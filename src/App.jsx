import React, { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import LanguageProvider from './context/LanguageProvider';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import CursorGlow from './components/CursorGlow';
import AiAssistant from './components/AiAssistant';
import { trackPageView } from './utils/analytics';
import { useLanguage } from './context/languageStore';

function LocalizedFallback() {
  const { t } = useLanguage();
  return <div className="container section-padding text-center">{t.common.loading}</div>;
}

// Immediate Home route + lazy-loaded secondary routes for fast initial paint
import Home from './pages/Home';
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const LeadershipPage = lazy(() => import('./pages/LeadershipPage'));
const CertificatesPage = lazy(() => import('./pages/CertificatesPage'));
const SkillsPage = lazy(() => import('./pages/SkillsPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const InsightsPage = lazy(() => import('./pages/InsightsPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));

function RouteTracker() {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <LanguageProvider>
      <RouteTracker />
      <div className="portfolio-app">
        <CursorGlow />
        <ParticleBackground />
        <div className="cyber-grid-overlay"></div>
        <Navbar />
        <main className="main-content-flow">
          <Suspense fallback={<LocalizedFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/leadership" element={<LeadershipPage />} />
              <Route path="/certificates" element={<CertificatesPage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              {/* Fallback route */}
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <AiAssistant />
      </div>
    </LanguageProvider>
  );
}

export default App;
