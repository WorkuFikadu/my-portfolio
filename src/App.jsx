import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import LanguageProvider from './context/LanguageProvider';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import CursorGlow from './components/CursorGlow';
import AiAssistant from './components/AiAssistant';
import { trackPageView } from './utils/analytics';

// Pages
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import LeadershipPage from './pages/LeadershipPage';
import CertificatesPage from './pages/CertificatesPage';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import ExperiencePage from './pages/ExperiencePage';
import ContactPage from './pages/ContactPage';
import InsightsPage from './pages/InsightsPage';
import GalleryPage from './pages/GalleryPage';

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
        </main>
        <Footer />
        <AiAssistant />
      </div>
    </LanguageProvider>
  );
}

export default App;
