import React from 'react';
import { Link } from 'react-router-dom';
import { personalData } from '../portfolioData';
import { ShieldCheck, Award, ExternalLink, ArrowRight } from 'lucide-react';

export default function RecognitionsSection() {
  const { recognitions, contact } = personalData;

  return (
    <section className="section-padding recognitions-section">
      <div className="container">
        <div className="section-header text-center">
          <div className="badge-chip">
            <ShieldCheck size={16} />
            <span>Verified Endorsements &amp; Institutional Trust</span>
          </div>
          <h2 className="section-title">
            Recognized by <span className="gradient-text">Institutions &amp; Tech Leaders</span>
          </h2>
          <p className="section-subtitle">
            Every recognition below is backed by official certificates, peer-reviewed academic service, or public-sector ICT commendations.
          </p>
        </div>

        <div className="recognitions-grid">
          {recognitions.map((item) => (
            <div key={item.id} className="card-glass recognition-card">
              <div className="recognition-top-row">
                <span className="recognition-tag">{item.credentialTag}</span>
                <span className="recognition-period">{item.period}</span>
              </div>
              <h3 className="recognition-org">{item.organization}</h3>
              <p className="recognition-role">{item.role}</p>
              <p className="recognition-summary">{item.summary}</p>
              <div className="recognition-footer">
                <Link to="/certificates" className="recognition-cert-link">
                  <Award size={14} />
                  <span>Inspect Credential</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="recognitions-cta-row">
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            <span>Endorse or Connect on LinkedIn</span>
            <ExternalLink size={14} />
          </a>
          <Link to="/contact" className="btn btn-primary btn-sm">
            <span>Share Feedback / Collaborations</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
