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

  const strengthIcons = [<Users key="u" size={22} />, <Layers key="l" size={22} />, <Terminal key="t" size={22} />];

  return (
    <section id="leadership" className="section-padding leadership-section" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="container">
        <div className="section-header text-center">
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
          <div className="leadership-card">
            <div className="leadership-img-box">
              <img
                src={`${import.meta.env.BASE_URL}images/goldman-team.jpg`}
                alt="Goldman Tech Team Sprints"
                className="leadership-img"
              />
              <div className="leadership-badge-overlay">
                <span>{t.leadership.teamBadge}</span>
              </div>
            </div>
            <div className="leadership-content">
              <h3>{t.leadership.teamTitle}</h3>
              <p>{t.leadership.teamDesc}</p>
              <div className="quote-pill">
                &ldquo;{business.quote}&rdquo;
              </div>
            </div>
          </div>

          <div className="leadership-card">
            <div className="leadership-img-box">
              <img
                src={`${import.meta.env.BASE_URL}images/goldman-leader.jpg`}
                alt="Worku Fikadu at Desk"
                className="leadership-img"
              />
              <div className="leadership-badge-overlay gold">
                <span>{t.leadership.execBadge}</span>
              </div>
            </div>
            <div className="leadership-content">
              <h3>{t.leadership.execTitle}</h3>
              <p>{t.leadership.execDesc}</p>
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
          {t.leadership.strengths.map((item, idx) => (
            <div key={idx} className="card-glass competency-card">
              <div className="competency-icon-wrap">
                {strengthIcons[idx % strengthIcons.length]}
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
                <span>{t.leadership.posterEnlarge}</span>
              </div>
            </div>
            <div className="poster-info">
              <span className="badge-chip">{t.leadership.posterBadge}</span>
              <h3>{t.leadership.posterTitle}</h3>
              <p>{t.leadership.posterDesc}</p>
              <div className="poster-highlights">
                <span>Business Websites</span> • <span>E-Commerce</span> • <span>Web Applications</span>
              </div>
              <div className="mt-6 poster-cta-row">
                <Link to="/services" className="btn btn-primary btn-sm">
                  <span>{t.leadership.exploreServicesBtn}</span>
                  <ArrowRight size={15} />
                </Link>
                <Link to="/gallery" className="btn btn-outline btn-sm">
                  <ImageIcon size={15} />
                  <span>{t.leadership.openGalleryBtn}</span>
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
              <h4>{t.leadership.posterTitle}</h4>
              <p>Worku Fikadu · Software Developer &amp; Technical Team Leader</p>
              <p className="modal-sub-desc">{t.leadership.posterDesc}</p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
