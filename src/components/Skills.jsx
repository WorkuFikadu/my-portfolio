import React from 'react';
import { personalData } from '../portfolioData';
import { Code, Server, Smartphone, Wrench, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/languageStore';

export default function Skills() {
  const { skills } = personalData;
  const { t, lang } = useLanguage();

  return (
    <section id="skills" className="section-padding skills-section">
      <div className="container">
        <div className="section-header text-center" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="badge-chip">
            <Code size={16} />
            <span>{t.skills.badge}</span>
          </div>
          <h2 className="section-title">{t.skills.title}</h2>
          <p className="section-subtitle">{t.skills.subtitle}</p>
        </div>

        <div className="skills-layout-grid" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {/* Programming Languages with Progress Bars */}
          <div className="skill-category-card">
            <div className="category-header">
              <div className="category-icon-box blue">
                <Code size={22} />
              </div>
              <div>
                <h3>{t.skills.langsTitle}</h3>
                <p>{t.skills.langsSub}</p>
              </div>
            </div>

            <div className="skill-bars-list">
              {skills.languages.map((langItem) => (
                <div key={langItem.name} className="skill-bar-item">
                  <div className="skill-bar-info">
                    <span className="skill-name">{langItem.name}</span>
                    <span className="skill-percent">{langItem.level}%</span>
                  </div>
                  <div className="skill-progress-track">
                    <div
                      className="skill-progress-fill"
                      style={{ width: `${langItem.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Full-Stack Web Development */}
          <div className="skill-category-card">
            <div className="category-header">
              <div className="category-icon-box purple">
                <Server size={22} />
              </div>
              <div>
                <h3>{t.skills.fullstackTitle}</h3>
                <p>{t.skills.fullstackSub}</p>
              </div>
            </div>

            <ul className="badges-grid-list">
              {skills.fullstack.map((item, idx) => (
                <li key={idx} className="skill-badge-item">
                  <CheckCircle size={16} className="text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile & Database Systems */}
          <div className="skill-category-card">
            <div className="category-header">
              <div className="category-icon-box emerald">
                <Smartphone size={22} />
              </div>
              <div>
                <h3>{t.skills.mobileDbTitle}</h3>
                <p>{t.skills.mobileDbSub}</p>
              </div>
            </div>

            <ul className="badges-grid-list">
              {skills.mobileAndDatabase.map((item, idx) => (
                <li key={idx} className="skill-badge-item">
                  <CheckCircle size={16} className="text-emerald" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & Methodologies */}
          <div className="skill-category-card">
            <div className="category-header">
              <div className="category-icon-box amber">
                <Wrench size={22} />
              </div>
              <div>
                <h3>{t.skills.toolsTitle}</h3>
                <p>{t.skills.toolsSub}</p>
              </div>
            </div>

            <ul className="badges-grid-list">
              {skills.toolsAndWorkflow.map((item, idx) => (
                <li key={idx} className="skill-badge-item">
                  <CheckCircle size={16} className="text-amber" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
