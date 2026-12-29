import React, { useState } from 'react';
import { ENGINEERING_INSIGHTS } from '../utils/insightsData';
import { BookOpen, Clock, ArrowRight, Sparkles, Tag } from 'lucide-react';
import TiltCard from '../components/TiltCard';
import InsightReaderModal from '../components/InsightReaderModal';
import { trackEvent } from '../utils/analytics';
import { useLanguage } from '../context/languageStore';

export default function InsightsPage() {
  const { t, lang } = useLanguage();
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
          <div className="section-header text-center" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="badge-chip">
              <Sparkles size={16} />
              <span>{t.insights.badge}</span>
            </div>
            <h1 className="section-title">
              {t.insights.titlePrefix} <span className="gradient-text">{t.insights.titleHighlight}</span>
            </h1>
            <p className="section-subtitle">{t.insights.subtitle}</p>
          </div>

          <div className="filter-pill-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${activeCat === cat ? 'active' : ''}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat === 'All' ? t.common.all : cat}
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
                      <span>{t.insights.readNoteBtn}</span>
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
