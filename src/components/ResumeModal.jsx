import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { personalData } from '../portfolioData';
import { FileText, Printer, X, Mail, Phone, MapPin, Download } from 'lucide-react';
import { fireConfetti } from '../utils/confetti';
import { trackEvent } from '../utils/analytics';
import { useLanguage } from '../context/languageStore';

function downloadAtsResume() {
  const certsText = personalData.certificates
    .map((c) => `- ${c.title} — ${c.issuer} (${c.date})`)
    .join('\n');

  const projectsText = personalData.projects
    .slice(0, 6)
    .map((p) => `- ${p.title} (${p.techStack.join(', ')}): ${p.description}`)
    .join('\n');

  const content = [
    `${personalData.fullName}`,
    `${personalData.title} | ${personalData.roleTitle}`,
    `Location: ${personalData.location}`,
    `Phone: ${personalData.contact.primaryPhone} | Alt: ${personalData.contact.altPhone1}`,
    `Email: ${personalData.contact.email}`,
    `GitHub: ${personalData.contact.github}`,
    `LinkedIn: ${personalData.contact.linkedin}`,
    '',
    'PROFESSIONAL SUMMARY',
    personalData.bio,
    `Languages: ${personalData.languagesSpoken.join(', ')}`,
    '',
    'TECHNICAL EXPERTISE',
    `Languages: ${personalData.skills.languages.map((l) => l.name).join(', ')}`,
    `Full-Stack: ${personalData.skills.fullstack.join(', ')}`,
    `Mobile & Databases: ${personalData.skills.mobileAndDatabase.join(', ')}`,
    `Workflow & Security: ${personalData.skills.toolsAndWorkflow.join(', ')}`,
    '',
    'SELECTED ENGINEERING PROJECTS',
    projectsText,
    '',
    `VERIFIED HONORS & CERTIFICATIONS (${personalData.certificates.length})`,
    certsText
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Worku-Fikadu-ATS-Resume-2026.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function ResumeModal() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    trackEvent('resume_modal_opened');

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handlePrint = () => {
    fireConfetti();
    trackEvent('resume_exported', 'print_pdf');
    window.print();
  };

  const handleAtsDownload = () => {
    fireConfetti();
    trackEvent('resume_exported', 'ats_txt');
    downloadAtsResume();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => { setIsOpen(true); fireConfetti(); }}
        className="btn btn-outline btn-resume-trigger"
        title="View & Download Worku Fikadu's Professional CV"
      >
        <FileText size={16} />
        <span>{t.common.viewCv}</span>
      </button>

      {isOpen && createPortal(
        <div className="resume-modal-backdrop" onClick={() => setIsOpen(false)}>
          <div
            className="resume-modal-content card-glass"
            role="dialog"
            aria-modal="true"
            aria-label="Official Curriculum Vitae"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="resume-modal-header">
              <div className="resume-header-titles">
                <FileText size={20} className="text-accent" />
                <h3>Official Curriculum Vitae</h3>
                <span className="resume-badge">2026 Verified</span>
              </div>
              <div className="resume-header-actions">
                <button type="button" onClick={handleAtsDownload} className="btn btn-sm btn-outline">
                  <Download size={15} />
                  <span>ATS Text (.txt)</span>
                </button>
                <button type="button" onClick={handlePrint} className="btn btn-sm btn-primary">
                  <Printer size={15} />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="resume-close-btn"
                  aria-label="Close resume modal"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Printable Document Area */}
            <div className="resume-document-printable" id="printable-resume">
              {/* Header */}
              <div className="resume-doc-header">
                <div>
                  <h1 className="resume-name">{personalData.name}</h1>
                  <h2 className="resume-role">{personalData.title}</h2>
                  <p className="resume-team-lead">{personalData.roleTitle}</p>
                </div>
                <div className="resume-contact-block">
                  <div><Phone size={13} /> {personalData.contact.primaryPhone}</div>
                  <div><Mail size={13} /> {personalData.contact.email}</div>
                  <div><MapPin size={13} /> {personalData.location}</div>
                  <div>GitHub: github.com/WorkuFikadu</div>
                </div>
              </div>

              {/* Summary */}
              <div className="resume-section-block">
                <h3 className="resume-sec-title">Professional Summary</h3>
                <p className="resume-summary-text">
                  Computer Science Graduate Candidate at Jimma University and Technical Team Leader at Goldman Tech PLC with 4+ years of hands-on software development experience. Proven track record leading multidisciplinary teams to build distributed backends, national healthcare systems (NPDMS with Fayda ID integration), municipal kebele management systems, and cross-platform mobile apps. Fluent in 4 languages: Afan Oromo, Amharic, English, and Arabic.
                </p>
              </div>

              {/* Technical Skills */}
              <div className="resume-section-block">
                <h3 className="resume-sec-title">Technical Expertise</h3>
                <div className="resume-skills-grid">
                  <div><strong>Programming:</strong> TypeScript, JavaScript (ES2025+), Python, Kotlin, Java, Dart, C++</div>
                  <div><strong>Full-Stack &amp; Edge:</strong> React 19, Next.js (App Router), Node.js, Express, Vite 8, Tailwind CSS, GraphQL</div>
                  <div><strong>Mobile:</strong> Flutter (Dart / Material 3), Kotlin (Jetpack Compose), React Native, Android SDK</div>
                  <div><strong>Databases &amp; Cache:</strong> PostgreSQL, MySQL, MongoDB, Redis, Firebase</div>
                  <div><strong>AI, Cloud &amp; Security:</strong> Gemini / LLM Prompt Engineering, Azure Container Apps &amp; KEDA, Docker, OAuth 2.0 / OWASP Zero-Trust</div>
                </div>
              </div>

              {/* Experience */}
              <div className="resume-section-block">
                <h3 className="resume-sec-title">Work &amp; Leadership Experience</h3>
                <div className="resume-item">
                  <div className="resume-item-top">
                    <h4>Technical Team Leader &amp; Full-Stack Developer</h4>
                    <span className="resume-date">Goldman Tech PLC</span>
                  </div>
                  <ul>
                    <li>Directing cross-functional engineering squads (Frontend, Backend, Mobile, UI/UX) on enterprise projects.</li>
                    <li>Architecting scalable client-server applications and managing sprint delivery following Agile/Scrum.</li>
                    <li>Conducting code reviews, enforcing security best practices, and mentoring junior engineers.</li>
                  </ul>
                </div>
              </div>

              {/* Flagship Engineering Projects */}
              <div className="resume-section-block">
                <h3 className="resume-sec-title">Selected Engineering Projects</h3>
                <ul className="resume-certs-list">
                  <li><strong>Ethiopian NPDMS:</strong> National patient record platform integrating Fayda Digital ID &amp; RBAC (React, Node.js, Express).</li>
                  <li><strong>Bosa Addis Kebele System:</strong> Municipal resident digitization &amp; National ID linking (PHP, MySQL, JWT).</li>
                  <li><strong>CBE Digital Banking Simulator:</strong> ACID-guarded digital wallet &amp; P2P transfer engine preventing double-spending.</li>
                  <li><strong>Busa Gonofa Oromia Platform:</strong> Enterprise relief logistics &amp; regional dispatch system (TypeScript, React, Node.js).</li>
                </ul>
              </div>

              {/* Education */}
              <div className="resume-section-block">
                <h3 className="resume-sec-title">Education</h3>
                <div className="resume-item">
                  <div className="resume-item-top">
                    <h4>BSc in Computer Science (Graduate Candidate)</h4>
                    <span className="resume-date">Jimma University (2023 — 2027)</span>
                  </div>
                  <p>Core focus on Data Structures, Algorithms, Distributed Databases, Software Engineering, and AI.</p>
                </div>
              </div>

              {/* Verified Certificates */}
              <div className="resume-section-block">
                <h3 className="resume-sec-title">Verified Honors &amp; Certifications ({personalData.certificates.length})</h3>
                <ul className="resume-certs-list">
                  <li><strong>Android Developer Fundamentals (Nanodegree):</strong> Udacity (Part of Accenture), July 2025.</li>
                  <li><strong>Bruh-Ethiopia Innovative Business Idea (IBI) 2025:</strong> MoLS, EDI &amp; SNV LIWAY Bootcamp.</li>
                  <li><strong>Certificate of Mastery in Advanced Full-Stack Development:</strong> YAI Software Technologies.</li>
                  <li><strong>3rd Place - IDEEZA Cohort 7 Hackathon:</strong> Nationally recognized product engineering (Nov 2026).</li>
                  <li><strong>Cursor Hackathon Jimma:</strong> Certificate of Participation, Jimma University (Nov 2026).</li>
                  <li><strong>Foundations of Artificial Intelligence (6-Week Training):</strong> InnoLearn Systems &amp; Florida University Southeast.</li>
                  <li><strong>Mastering AI with Effective Prompt Engineering:</strong> NAVT (Gov. of Nepal) &amp; ING Impact (Nov 2026).</li>
                  <li><strong>AI-200: Azure AI Cloud Solutions (Container Apps &amp; KEDA Scaling):</strong> Cloud Completion Cert #629724 (Nov 2026).</li>
                  <li><strong>Capture the Flag (CTF) Hacking Competition:</strong> Ethio Telecom — 6th Cyber Security Awareness Month (Nov 2026).</li>
                  <li><strong>Peer Reviewer Appreciation (5 Papers):</strong> 8th Int&apos;l Conference on ICT for Development for Africa (ICT4DA-2026, IEEE).</li>
                  <li><strong>3rd Africa Youth Forum 2026:</strong> Certificate of Participation, Adwa Victory Memorial Museum, Addis Ababa (Dec 2026).</li>
                  <li><strong>Youth Training on Human Rights &amp; Transitional Justice:</strong> Ethiopian Human Rights Commission (EHRC), Oct 2026.</li>
                  <li><strong>Certificate of Appreciation:</strong> Jimma City Administration - Bosa Addis Kebele ICT Digitization.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
