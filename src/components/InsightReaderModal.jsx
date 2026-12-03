import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { X, Clock, Tag, ArrowRight, CheckCircle2, Code2 } from 'lucide-react';

export default function InsightReaderModal({ article, onClose }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!article) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  const handleDiscuss = () => {
    onClose();
    navigate('/contact', {
      state: {
        prefillSubject: `Architecture Discussion: ${article.title}`,
        prefillMessage: `Hello Worku, I read your engineering insight "${article.title}" and would like to discuss applying a similar architecture to our project.`
      }
    });
  };

  return createPortal(
    <div className="case-study-backdrop" onClick={onClose}>
      <div
        className="case-study-dialog card-glass insight-reader-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={article.title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="case-study-header">
          <div>
            <div className="insight-modal-meta">
              <span className="project-category-tag">{article.category}</span>
              <span className="insight-read-pill">
                <Clock size={12} /> {article.readTime}
              </span>
              <span className="insight-date-pill">{article.date}</span>
            </div>
            <h3>{article.title}</h3>
          </div>
          <button
            type="button"
            className="case-study-close-btn"
            onClick={onClose}
            aria-label="Close article"
          >
            <X size={19} />
          </button>
        </div>

        <div className="case-study-body">
          <p className="case-study-overview">{article.summary}</p>

          {article.sections.map((sec, idx) => (
            <div key={idx} className="insight-section-block">
              <h4>{sec.heading}</h4>
              <p>{sec.body}</p>
            </div>
          ))}

          {article.codeSnippet && (
            <div className="insight-code-block">
              <div className="insight-code-header">
                <Code2 size={14} className="text-accent" />
                <span>Reference Implementation Snippet</span>
              </div>
              <pre><code>{article.codeSnippet}</code></pre>
            </div>
          )}

          <div className="case-study-section">
            <span className="features-label">Key Architectural Takeaways</span>
            <ul className="case-study-features">
              {article.takeaways.map((tip, i) => (
                <li key={i}>
                  <CheckCircle2 size={15} className="feature-check" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="tech-tags-list">
            {article.tags.map((tag) => (
              <span key={tag} className="tech-badge">
                <Tag size={11} /> {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="case-study-footer">
          <button type="button" onClick={onClose} className="btn btn-outline btn-sm">
            Close Article
          </button>
          <button type="button" onClick={handleDiscuss} className="btn btn-primary btn-sm">
            <span>Discuss This Architecture</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
