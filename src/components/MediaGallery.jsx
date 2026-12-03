import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { personalData } from '../portfolioData';
import { Image as ImageIcon, ZoomIn, X } from 'lucide-react';

export default function MediaGallery() {
  const { mediaShowcase } = personalData;
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem]);

  const categories = ['All', ...new Set(mediaShowcase.map((m) => m.category))];

  const filteredMedia = activeCategory === 'All'
    ? mediaShowcase
    : mediaShowcase.filter((m) => m.category === activeCategory);

  return (
    <section id="gallery" className="section-padding gallery-section">
      <div className="container">
        <div className="section-header text-center">
          <div className="badge-chip">
            <ImageIcon size={16} />
            <span>Media &amp; Visual Showcase</span>
          </div>
          <h2 className="section-title">Executive Portraits, Squads &amp; Posters</h2>
          <p className="section-subtitle">
            Curated visual highlights from Goldman Tech PLC leadership sprints, executive portraits, and technical roadmaps.
          </p>
        </div>

        <div className="filter-pill-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="media-gallery-grid">
          {filteredMedia.map((item) => (
            <div key={item.id || item.title} className="media-gallery-card card-glass">
              <div className="media-thumb-box" onClick={() => setSelectedItem(item)}>
                <img src={item.image} alt={item.title} className="media-thumb-img" />
                <div className="cert-hover-overlay">
                  <ZoomIn size={26} className="zoom-icon" />
                  <span>View Full Visual</span>
                </div>
                {item.category && (
                  <span className="cert-category-badge">{item.category}</span>
                )}
              </div>
              <div className="media-card-body">
                <h3>{item.title}</h3>
                <p className="media-card-sub">{item.subtitle}</p>
                {item.description && <p className="media-card-desc">{item.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedItem && createPortal(
        <div className="modal-lightbox-backdrop" onClick={() => setSelectedItem(null)}>
          <div
            className="modal-lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close visual preview"
            >
              <X size={24} />
            </button>
            <div className="modal-image-wrapper">
              <img src={selectedItem.image} alt={selectedItem.title} className="modal-cert-full" />
            </div>
            <div className="modal-caption-bar">
              <h4>{selectedItem.title}</h4>
              <p>{selectedItem.subtitle}</p>
              {selectedItem.description && <p className="modal-sub-desc">{selectedItem.description}</p>}
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
