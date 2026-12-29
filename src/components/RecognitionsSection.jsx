import React from 'react';
import { Link } from 'react-router-dom';
import { personalData } from '../portfolioData';
import { ShieldCheck, Award, ExternalLink, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/languageStore';

export default function RecognitionsSection() {
  const { recognitions, contact } = personalData;
  const { t, lang } = useLanguage();

  return (
    <section className="section-padding recognitions-section" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="container">
        <div className="section-header text-center">
          <div className="badge-chip">
            <ShieldCheck size={16} />
            <span>{t.recognitions.badge}</span>
          </div>
          <h2 className="section-title">
            {t.recognitions.titlePrefix} <span className="gradient-text">{t.recognitions.titleHighlight}</span>
          </h2>
          <p className="section-subtitle">{t.recognitions.subtitle}</p>
        </div>

        <div className="recognitions-grid">
          {recognitions.map((item) => {
            const loc = t.recognitions.items?.[item.id];
            return (
              <div key={item.id} className="card-glass recognition-card">
                <div className="recognition-top-row">
                  <span className="recognition-tag">{loc?.tag || item.credentialTag}</span>
                  <span className="recognition-period">{item.period}</span>
                </div>
                <h3 className="recognition-org">{loc?.org || item.organization}</h3>
                <p className="recognition-role">{loc?.role || item.role}</p>
                <p className="recognition-summary">{loc?.summary || item.summary}</p>
                <div className="recognition-footer">
                  <Link to="/certificates" className="recognition-cert-link">
                    <Award size={14} />
                    <span>{t.recognitions.inspectCredBtn}</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="recognitions-cta-row">
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            <span>{t.recognitions.endorseBtn}</span>
            <ExternalLink size={14} />
          </a>
          <Link to="/contact" className="btn btn-primary btn-sm">
            <span>{t.recognitions.feedbackBtn}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
