import React, { useState } from 'react';
import { ENGINEERING_INSIGHTS } from '../utils/insightsData';
import { BookOpen, Clock, ArrowRight, Sparkles, Tag } from 'lucide-react';
import TiltCard from '../components/TiltCard';
import InsightReaderModal from '../components/InsightReaderModal';
import { trackEvent } from '../utils/analytics';

export default function InsightsPage() {
  const [activeCat, setActiveCat] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const categories = ['All', ...new Set(ENGINEERING_INSIGHTS.map((a) => a.category))];

  const filtered = activeCat === 'All'
    ? ENGINEERING_INSIGHTS
    : ENGINEERING_INSIGHTS.filter((a) => a.category === activeCat);

  const handleOpenArticle = (article) => {
    setSelectedArticle(article);
    trackEvent('insight_opened', article.id);
  };

  return (
    <div className="page-animate pt-page">
      <section className="section-padding insights-section">
        <div className="container">
          <div className="section-header text-center">
            <div className="badge-chip">
              <Sparkles size={16} />
              <span>Technical Blog &amp; Architecture Notes</span>
            </div>
            <h1 className="section-title">
              Engineering <span className="gradient-text">Insights &amp; Notes</span>
            </h1>
            <p className="section-subtitle">
              Deep dives into real systems Worku Fikadu has built and reviewed—from Fayda ID healthcare integration and ACID fintech ledgers to Azure KEDA scaling and IEEE ICT4DA-2026 research.
            </p>
          </div>

          <div className="filter-pill-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${activeCat === cat ? 'active' : ''}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="insights-grid">
            {filtered.map((article) => (
              <TiltCard key={article.id} className="insight-tilt-wrap" maxTilt={6}>
                <article className="card-glass insight-card">
                  <div className="insight-card-top">
                    <span className="project-category-tag">{article.category}</span>
                    <span className="insight-read-pill">
                      <Clock size={13} />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="insight-title">{article.title}</h2>
                  <p className="insight-summary">{article.summary}</p>

                  <div className="tech-tags-list">
                    {article.tags.map((tag) => (
                      <span key={tag} className="tech-badge">
                        <Tag size={11} /> {tag}
                      </span>
                    ))}
                  </div>

                  <div className="insight-card-footer">
                    <span className="insight-date">{article.date}</span>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => handleOpenArticle(article)}
                    >
                      <BookOpen size={14} />
                      <span>Read Technical Note</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </article>
              </TiltCard>
            ))}
          </div>

          <InsightReaderModal
            article={selectedArticle}
            onClose={() => setSelectedArticle(null)}
          />
        </div>
      </section>
    </div>
  );
}
