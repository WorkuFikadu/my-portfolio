import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { personalData } from '../portfolioData';
import { Award, ExternalLink, Calendar, X, ZoomIn } from 'lucide-react';
import { useLanguage } from '../context/languageStore';

export default function Certificates() {
  const { t, lang } = useLanguage();
  const [selectedCert, setSelectedCert] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    if (!selectedCert) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  const categories = [
    'All',
    'Full-Stack Development',
    'Mobile Development',
    'Artificial Intelligence',
    'Cybersecurity',
    'Hackathon & Honors',
    'Academic & Research',
    'Innovation & Entrepreneurship',
    'Leadership & Youth Forums',
    'Public Sector Impact & ICT'
  ];

  const filteredCertificates = activeFilter === 'All'
    ? personalData.certificates
    : personalData.certificates.filter(c => c.category === activeFilter);

  return (
    <section id="certificates" className="section-padding certificates-section">
      <div className="container">
        <div className="section-header text-center" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="badge-chip">
            <Award size={16} />
            <span>{t.certificates.badge}</span>
          </div>
          <h2 className="section-title">{t.certificates.title}</h2>
          <p className="section-subtitle">{t.certificates.subtitle}</p>
        </div>

        {/* Filter Pills */}
        <div className="filter-pill-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat === 'All' ? t.common.all : cat}
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        <div className="certificates-grid" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {filteredCertificates.map((cert) => (
            <div key={cert.id} className="certificate-card">
              <div className="cert-img-container" onClick={() => setSelectedCert(cert)}>
                <img src={cert.image} alt={cert.title} className="cert-thumbnail" />
                <div className="cert-hover-overlay">
                  <ZoomIn size={28} className="zoom-icon" />
                  <span>{t.certificates.viewFull}</span>
                </div>
                <div className="cert-category-badge">{cert.category}</div>
              </div>

              <div className="cert-card-body">
                <div className="cert-meta-row">
                  <span className="cert-date">
                    <Calendar size={14} />
                    {cert.date}
                  </span>
                  {cert.mentor && (
                    <span className="cert-mentor">
                      {t.certificates.mentorLabel} {cert.mentor}
                    </span>
                  )}
                </div>

                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{t.certificates.issuedBy} <strong>{cert.issuer}</strong></p>
                {cert.credentialId && (
                  <p className="cert-credential-id">{t.certificates.credIdLabel} <code>{cert.credentialId}</code></p>
                )}
                <p className="cert-desc">{cert.description}</p>

                <div className="cert-actions cert-actions-row">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="btn btn-sm btn-outline btn-block"
                  >
                    <span>{t.certificates.inspectBtn}</span>
                    <ExternalLink size={14} />
                  </button>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-primary cert-verify-link"
                    >
                      <span>{t.certificates.verifyBtn}</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Poster Showcase Banner */}
        <div className="media-poster-strip mt-12">
          <div className="poster-card-glass">
            <div className="poster-image-box" onClick={() => setSelectedCert({
              title: "The Web Development Journey & Architecture",
              issuer: "Worku Fikadu — Jimma University & Goldman Tech PLC",
              image: `${import.meta.env.BASE_URL}images/poster-web-dev-journey.jpg`,
              description: "Full-Stack Development Roadmap detailing HTML5 structure, CSS3 styling, JavaScript logic, and React application architecture."
            })}>
              <img 
                src={`${import.meta.env.BASE_URL}images/poster-web-dev-journey.jpg`} 
                alt="Web Development Journey Roadmap"
                className="poster-img"
              />
              <div className="cert-hover-overlay">
                <ZoomIn size={28} className="zoom-icon" />
                <span>{t.certificates.enlargePoster}</span>
              </div>
            </div>
            <div className="poster-info" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <span className="badge-chip">{t.certificates.roadmapBadge}</span>
              <h3>{t.certificates.roadmapTitle}</h3>
              <p>{t.certificates.roadmapDesc}</p>
              <div className="poster-highlights">
                <span>Code Smart</span> • <span>Build Scalable</span> • <span>Deliver Impact</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Viewer rendered via portal to avoid page-animate transform containing block */}
        {selectedCert && createPortal(
          <div className="modal-lightbox-backdrop" onClick={() => setSelectedCert(null)}>
            <div
              className="modal-lightbox-content"
              role="dialog"
              aria-modal="true"
              aria-label={selectedCert.title}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
              >
                <X size={24} />
              </button>
              <div className="modal-image-wrapper">
                <img src={selectedCert.image} alt={selectedCert.title} className="modal-cert-full" />
              </div>
              <div className="modal-caption-bar">
                <h4>{selectedCert.title}</h4>
                <p>{selectedCert.issuer} {selectedCert.date && `• ${selectedCert.date}`}</p>
                {selectedCert.description && <p className="modal-sub-desc">{selectedCert.description}</p>}
                {selectedCert.verifyUrl && (
                  <div className="mt-2">
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-primary"
                    >
                      <span>Verify Official Credential</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
      </div>
    </section>
  );
}
