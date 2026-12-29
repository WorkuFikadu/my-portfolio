import React, { useState } from 'react';
import { personalData } from '../portfolioData';
import { FolderGit2, ExternalLink, CheckCircle2, BookOpen, Play } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import ProjectCaseStudyModal from './ProjectCaseStudyModal';
import ProjectDemoModal from './ProjectDemoModal';
import GitHubStatsBar from './GitHubStatsBar';
import { useLanguage } from '../context/languageStore';
import { trackEvent } from '../utils/analytics';

export default function Projects() {
  const { projects } = personalData;
  const { t, lang } = useLanguage();
  const [selectedProject, setSelectedProject] = useState(null);
  const [demoProject, setDemoProject] = useState(null);

  return (
    <section id="projects" className="section-padding projects-section">
      <div className="container">
        <div className="section-header text-center" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="badge-chip">
            <FolderGit2 size={16} />
            <span>{t.projects.badge}</span>
          </div>
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="section-subtitle">{t.projects.subtitle}</p>
        </div>

        <GitHubStatsBar />

        <div className="projects-grid" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-card-header">
                <span className="project-category-tag">{project.category}</span>
                <div className="project-header-links">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-link-btn"
                      aria-label="View Source on GitHub"
                    >
                      <GithubIcon size={18} />
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-link-btn primary"
                      aria-label="View Live Project"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-features-list">
                  <span className="features-label">{t.projects.highlightsLabel}</span>
                  <ul>
                    {project.features.map((feature, fIdx) => (
                      <li key={fIdx}>
                        <CheckCircle2 size={15} className="feature-check" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="project-footer">
                <div className="tech-tags-list">
                  {project.techStack.map((tech, tIdx) => (
                    <span key={tIdx} className="tech-badge">{tech}</span>
                  ))}
                </div>

                <div className="project-actions-row">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(project);
                      trackEvent('case_study_open', project.id);
                    }}
                    className="btn btn-sm btn-primary"
                  >
                    <BookOpen size={14} />
                    <span>{t.projects.caseStudyBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDemoProject(project);
                      trackEvent('demo_preview_open', project.id);
                    }}
                    className="btn btn-sm btn-secondary"
                  >
                    <Play size={13} />
                    <span>{t.projects.livePreviewBtn}</span>
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline"
                    >
                      <span>{t.projects.sourceBtn}</span>
                      <GithubIcon size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <ProjectCaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ProjectDemoModal
          project={demoProject}
          onClose={() => setDemoProject(null)}
        />
      </div>
    </section>
  );
}
