import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { personalData } from '../portfolioData';
import { Users, Shield, Layers, Terminal, ZoomIn, X, ArrowRight, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../context/languageStore';

export default function Leadership() {
  const { business } = personalData;
  const { t, lang } = useLanguage();
  const [posterOpen, setPosterOpen] = useState(false);

  useEffect(() => {
    if (!posterOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPosterOpen(false);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [posterOpen]);

  const coreStrengths = [
    {
      title: "Team Collaboration & Mentorship",
      desc: "Directing daily standups, code reviews, and coordinating multi-disciplinary squads across frontend, backend, UI/UX, and mobile.",
      icon: <Users size={22} />
    },
    {
      title: "Clean Code & System Architecture",
      desc: "Prioritizing modular architectures, high maintainability, strict typing, and scalable schema models for Ethiopian business needs.",
      icon: <Layers size={22} />
    },
    {
      title: "Agile Execution & Delivery",
      desc: "Translating client requirements into actionable sprint backlogs, test coverage, and continuous deployments.",
      icon: <Terminal size={22} />
    }
  ];

  return (
    <section id="leadership" className="section-padding leadership-section">
      <div className="container">
        <div className="section-header text-center" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="badge-chip">
            <Shield size={16} />
            <span>{t.leadership.badge}</span>
          </div>
          <h2 className="section-title">{t.leadership.title}</h2>
          <p className="section-subtitle">
            {business.tagline} — {t.leadership.subtitle}
          </p>
        </div>

        {/* Highlight Showcase Cards */}
        <div className="leadership-showcase-grid">
          {/* Card 1: Team Photo */}
          <div className="leadership-card">
            <div className="leadership-img-box">
              <img
                src={`${import.meta.env.BASE_URL}images/goldman-team.jpg`}
                alt="Goldman Tech Team Sprints"
                className="leadership-img"
              />
              <div className="leadership-badge-overlay">
                <span>Teamwork Builds Great Products</span>
              </div>
            </div>
            <div className="leadership-content">
              <h3>Engineering Leadership & Team Synergy</h3>
              <p>
                Leading cross-functional developers (Frontend, Backend, UI/UX, Mobile) at Goldman Tech PLC to engineer reliable software systems for local and international markets.
              </p>
              <div className="quote-pill">
                "{business.quote}"
              </div>
            </div>
          </div>

          {/* Card 2: Executive Desk */}
          <div className="leadership-card">
            <div className="leadership-img-box">
              <img
                src={`${import.meta.env.BASE_URL}images/goldman-leader.jpg`}
                alt="Worku Fikadu at Desk"
                className="leadership-img"
              />
              <div className="leadership-badge-overlay gold">
                <span>Lead · Code · Mentor · Build</span>
              </div>
            </div>
            <div className="leadership-content">
              <h3>Strategic Execution & Product Delivery</h3>
              <p>
                Driving product vision from ideation through architecture to live production. Ensuring systems are scalable, secure, and deliver tangible economic value.
              </p>
              <div className="business-role-tag">
                <span>{business.role}</span>
                <span className="dot-sep">•</span>
                <span>{business.handle}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Competencies Row */}
        <div className="leadership-competencies-grid">
          {coreStrengths.map((item, idx) => (
            <div key={idx} className="card-glass competency-card">
              <div className="competency-icon-wrap">
                {item.icon}
              </div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Official Goldman Tech PLC Brand Showcase Poster */}
        <div className="leadership-poster-strip mt-12">
          <div className="poster-card-glass">
            <div className="poster-image-box leadership-brand-poster-box" onClick={() => setPosterOpen(true)}>
              <img
                src={`${import.meta.env.BASE_URL}images/goldman-brand-poster.jpg`}
                alt="Goldman Tech PLC — Worku Fikadu Brand Poster"
                className="poster-img leadership-brand-poster-img"
              />
              <div className="cert-hover-overlay">
                <ZoomIn size={28} className="zoom-icon" />
                <span>Enlarge Brand Poster</span>
              </div>
            </div>
            <div className="poster-info">
              <span className="badge-chip">Goldman Tech PLC · Brand Identity</span>
              <h3>Build · Solve · Lead — Innovating for a Digital Ethiopia</h3>
              <p>
                Turning bold ideas into modern, responsive, and user-friendly web applications, business websites, and e-commerce systems built for real-world scale and reliability.
              </p>
              <div className="poster-highlights">
                <span>Business Websites</span> • <span>E-Commerce</span> • <span>Web Applications</span>
              </div>
              <div className="mt-6 poster-cta-row">
                <Link to="/services" className="btn btn-primary btn-sm">
                  <span>Explore Engineering Services</span>
                  <ArrowRight size={15} />
                </Link>
                <Link to="/gallery" className="btn btn-outline btn-sm">
                  <ImageIcon size={15} />
                  <span>Open Full Media Gallery</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {posterOpen && createPortal(
        <div className="modal-lightbox-backdrop" onClick={() => setPosterOpen(false)}>
          <div
            className="modal-lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-label="Goldman Tech PLC Brand Showcase"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-button"
              onClick={() => setPosterOpen(false)}
              aria-label="Close poster preview"
            >
              <X size={24} />
            </button>
            <div className="modal-image-wrapper">
              <img
                src={`${import.meta.env.BASE_URL}images/goldman-brand-poster.jpg`}
                alt="Goldman Tech PLC — Worku Fikadu Brand Poster"
                className="modal-cert-full"
              />
            </div>
            <div className="modal-caption-bar">
              <h4>Goldman Tech PLC — Build · Solve · Lead</h4>
              <p>Worku Fikadu · Software Developer &amp; Technical Team Leader</p>
              <p className="modal-sub-desc">Turning ideas into modern, responsive, and impactful business websites, e-commerce platforms, and custom web applications.</p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
