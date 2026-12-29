import React from 'react';
import { Link } from 'react-router-dom';
import { personalData } from '../portfolioData';
import { ArrowUp, Activity, BookOpen, Image as ImageIcon } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import { useLanguage } from '../context/languageStore';
import { getAnalyticsSnapshot } from '../utils/analytics';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { t, lang } = useLanguage();
  const metrics = getAnalyticsSnapshot();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="portfolio-footer">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <h3>{personalData.name}</h3>
            <p>{personalData.roleTitle}</p>
            <p className="footer-tagline">&ldquo;{t.footer.tagline}&rdquo;</p>
          </div>

          <div className="footer-quick-links">
            <Link to="/insights" className="footer-nav-chip">
              <BookOpen size={14} />
              <span>{t.footer.insightsLink}</span>
            </Link>
            <Link to="/gallery" className="footer-nav-chip">
              <ImageIcon size={14} />
              <span>{t.footer.galleryLink}</span>
            </Link>
          </div>

          <div className="footer-social-links">
            <a href={personalData.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon size={20} />
            </a>
            <a href={personalData.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={20} />
            </a>
            <a href={personalData.contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon size={20} />
            </a>
          </div>

          <button type="button" onClick={scrollToTop} className="scroll-top-btn" aria-label="Scroll to top">
            <ArrowUp size={20} />
          </button>
        </div>

        <div className="footer-bottom" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <p>© {CURRENT_YEAR} {personalData.name}. {t.footer.rightsReserved}</p>
          <div className="footer-meta-right">
            <span className="footer-analytics-pill" title="Cookie-free local session telemetry">
              <Activity size={13} className="text-emerald" />
              <span>{metrics.pageViews} {t.footer.viewsLabel} · {metrics.uniqueSectionsVisited} {t.footer.sectionsLabel}</span>
            </span>
            <p className="built-with">
              {t.footer.builtWith}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
