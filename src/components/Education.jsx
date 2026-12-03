import React from 'react';
import { personalData } from '../portfolioData';
import { GraduationCap, Calendar } from 'lucide-react';
import { useLanguage } from '../context/languageStore';

export default function Education() {
  const { education } = personalData;
  const { t, lang } = useLanguage();

  return (
    <section id="education" className="section-padding education-section">
      <div className="container">
        <div className="section-header text-center" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="badge-chip">
            <GraduationCap size={16} />
            <span>{t.education.badge}</span>
          </div>
          <h2 className="section-title">{t.education.title}</h2>
          <p className="section-subtitle">{t.education.subtitle}</p>
        </div>

        <div className="timeline-wrapper">
          <div className="timeline-line"></div>
          
          <div className="timeline-items-list">
            {education.map((item, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-marker">
                  <div className="timeline-dot"></div>
                </div>

                <div className="timeline-content card-glass">
                  <div className="timeline-header">
                    <div>
                      <span className="timeline-period">
                        <Calendar size={14} />
                        {item.period}
                      </span>
                      <h3 className="timeline-degree">{item.degree}</h3>
                      <h4 className="timeline-institution">{item.institution}</h4>
                    </div>
                    <span className="timeline-status-badge">{item.status}</span>
                  </div>

                  <p className="timeline-description">{item.description}</p>

                  <div className="timeline-tags">
                    {item.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="timeline-tag-pill">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
