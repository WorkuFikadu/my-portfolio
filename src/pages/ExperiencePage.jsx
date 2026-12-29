import React from 'react';
import { Briefcase, Brain, Star, Terminal, Code, Cpu } from 'lucide-react';
import { useLanguage } from '../context/languageStore';

export default function ExperiencePage() {
  const { t, lang } = useLanguage();
  const compIcons = [
    <Brain key="b" size={24} className="text-accent" />,
    <Code key="c" size={24} className="text-emerald" />,
    <Cpu key="p" size={24} className="text-secondary" />,
    <Star key="s" size={24} className="text-amber" />
  ];

  return (
    <div className="page-animate pt-page">
      <section className="section-padding experience-page-section">
        <div className="container">
          <div className="section-header text-center" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="badge-chip">
              <Briefcase size={16} />
              <span>{t.experience.badge}</span>
            </div>
            <h1 className="section-title">{t.experience.titlePrefix} <span className="gradient-text">{t.experience.titleHighlight}</span></h1>
            <p className="section-subtitle">{t.experience.subtitle}</p>
          </div>

          <div className="experience-detailed-layout" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            {/* Practical Training List */}
            <div className="training-column">
              <h2 className="column-title">
                <Terminal size={22} className="text-accent" />
                <span>{t.experience.trainingHeading}</span>
              </h2>

              <div className="training-cards-list">
                {t.experience.trainingItems.map((item, idx) => (
                  <div key={idx} className="card-glass training-card">
                    <div className="training-badge-pill">{item.badge}</div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Competencies */}
            <div className="competencies-column">
              <h2 className="column-title">
                <Star size={22} className="text-amber" />
                <span>{t.experience.competenciesHeading}</span>
              </h2>

              <div className="competencies-grid-block">
                {t.experience.competencyItems.map((comp, idx) => (
                  <div key={idx} className="card-glass comp-item-card">
                    <div className="comp-icon-box">
                      {compIcons[idx % compIcons.length]}
                    </div>
                    <h4>{comp.title}</h4>
                    <p>{comp.desc}</p>
                  </div>
                ))}
              </div>

              {/* Callout quote */}
              <div className="engineering-quote-box card-glass">
                <p>
                  <em>&ldquo;{t.experience.quote}&rdquo;</em>
                </p>
                <span className="quote-author">— Worku Fikadu</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
