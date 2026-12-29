import React, { useState, useMemo } from 'react';
import { personalData } from '../portfolioData';
import { FolderGit2, ExternalLink, CheckCircle2, Search, BookOpen, Play } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import TiltCard from '../components/TiltCard';
import ProjectCaseStudyModal from '../components/ProjectCaseStudyModal';
import ProjectDemoModal from '../components/ProjectDemoModal';
import GitHubStatsBar from '../components/GitHubStatsBar';
import { useLanguage } from '../context/languageStore';
import { trackEvent } from '../utils/analytics';

export default function ProjectsPage() {
  const { projects } = personalData;
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [demoProject, setDemoProject] = useState(null);

  const categories = useMemo(
    () => ['All', ...new Set(projects.map((p) => p.category))],
    [projects]
  );

  const filteredProjects = projects.filter((p) => {
    const matchesFilter = filter === 'All' || p.category === filter;
    const q = search.toLowerCase();
    const matchesSearch =
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.techStack.some((t) => t.toLowerCase().includes(q));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="page-animate pt-page">
      <section className="section-padding projects-page-section">
        <div className="container">
          <div className="section-header text-center" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="badge-chip">
              <FolderGit2 size={16} />
              <span>{t.projects.badge}</span>
            </div>
            <h1 className="section-title">{t.projects.title}</h1>
            <p className="section-subtitle">
              {t.projects.subtitle} (<strong>@WorkuFikadu</strong>)
            </p>
          </div>

          <GitHubStatsBar />

          {/* Search and Category Filter Bar */}
          <div className="project-controls-bar" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="project-search-box">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder={t.projects.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-pill-bar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn ${filter === cat ? 'active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat === 'All' ? t.common.all : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid with 3D Tilt */}
          <div className="projects-grid mt-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            {filteredProjects.map((project) => (
              <TiltCard key={project.id} className="project-tilt-wrapper" maxTilt={6}>
                <div className="project-card card-glass">
                  <div className="project-card-header">
                    <span className="project-category-tag">{project.category}</span>
                    <div className="project-header-links">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-link-btn"
                          aria-label={`View ${project.title} on GitHub`}
                          title="View GitHub Repository"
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
                          aria-label="Live Demo"
                          title="View Live Demo"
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
                          <GithubIcon size={14} />
                          <span>GitHub</span>
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="no-projects-found card-glass text-center mt-6">
              <p>{t.projects.emptySearch}</p>
            </div>
          )}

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
    </div>
  );
}
