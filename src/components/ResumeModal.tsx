import { useEffect, useState } from "react";
import { MdClose, MdDownload } from "react-icons/md";
import {
  careerEntries,
  personalInfo,
  projectsData,
  RoleKey,
  roleProfiles,
} from "../data/portfolioData";
import { smoother } from "./Navbar";
import "./styles/ResumeModal.css";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ResumeModal = ({ isOpen, onClose }: ResumeModalProps) => {
  const [activeRole, setActiveRole] = useState<RoleKey>("fullstack");

  useEffect(() => {
    if (!isOpen) return;

    smoother?.paused(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      smoother?.paused(false);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const profile = roleProfiles[activeRole];
  const prioritizedProjects = [
    ...projectsData.filter(
      (p) => p.id !== "focusflow" && p.roleKeys.includes(activeRole)
    ),
    ...projectsData.filter(
      (p) => p.id !== "focusflow" && !p.roleKeys.includes(activeRole)
    ),
  ];

  return (
    <div
      className="resume-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Abhishek Kumar Dual-Role ATS Resume"
    >
      <div
        className="resume-modal-panel"
        onClick={(e) => e.stopPropagation()}
        data-cursor="disable"
      >
        <div className="resume-modal-toolbar">
          <div className="resume-role-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeRole === "fullstack"}
              className={`resume-role-tab ${
                activeRole === "fullstack" ? "active" : ""
              }`}
              onClick={() => setActiveRole("fullstack")}
            >
              Full Stack Developer
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeRole === "ai"}
              className={`resume-role-tab ${
                activeRole === "ai" ? "active" : ""
              }`}
              onClick={() => setActiveRole("ai")}
            >
              AI Engineer
            </button>
          </div>
          <div className="resume-modal-actions">
            <button
              type="button"
              className="resume-print-btn"
              onClick={() => window.print()}
            >
              <MdDownload /> Print / Save PDF
            </button>
            <button
              type="button"
              className="resume-close-btn"
              onClick={onClose}
              aria-label="Close resume modal"
            >
              <MdClose />
            </button>
          </div>
        </div>

        <div className="resume-sheet">
          <header className="resume-sheet-header">
            <div>
              <h2>{personalInfo.fullName}</h2>
              <p className="resume-role-badge">{profile.label}</p>
            </div>
            <div className="resume-contact-line">
              <span>{personalInfo.phone}</span>
              <span>·</span>
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              <span>·</span>
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <span>·</span>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <span>·</span>
              <span>{personalInfo.location}</span>
            </div>
          </header>

          <section className="resume-block">
            <h3>ATS Summary</h3>
            <p className="resume-summary">{profile.atsSummary}</p>
            <div className="resume-keyword-row">
              {profile.coreKeywords.map((kw) => (
                <span className="resume-keyword-pill" key={kw}>
                  {kw}
                </span>
              ))}
            </div>
          </section>

          <section className="resume-block">
            <h3>Education</h3>
            <div className="resume-row-between">
              <div>
                <strong>{personalInfo.education.institution}</strong>
                <div className="resume-muted">
                  {personalInfo.education.degree}
                </div>
              </div>
              <div className="resume-right">
                <strong>{personalInfo.education.duration}</strong>
                <div className="resume-muted">
                  CGPA: {personalInfo.education.cgpa}
                </div>
              </div>
            </div>
          </section>

          <section className="resume-block">
            <h3>Technical Skills</h3>
            <div className="resume-skills-grid">
              {profile.skillGroups.map((group) => (
                <div className="resume-skill-group" key={group.category}>
                  <strong>{group.category}:</strong>{" "}
                  <span>{group.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-block">
            <h3>Work Experience</h3>
            <div className="resume-entry">
              <div className="resume-row-between">
                <div>
                  <strong>{careerEntries[0].role}</strong>
                  <span className="resume-muted">
                    {" "}
                    — {careerEntries[0].company}
                  </span>
                </div>
                <strong>{careerEntries[0].period}</strong>
              </div>
              <ul>
                {careerEntries[0].bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="resume-block">
            <h3>Technical Projects ({profile.label} Focus)</h3>
            {prioritizedProjects.map((project) => (
              <div className="resume-entry" key={project.id}>
                <div className="resume-row-between">
                  <div>
                    <strong>{project.title}</strong>
                    <span className="resume-muted">
                      {" "}
                      | {project.roleType}
                    </span>
                  </div>
                  <span className="resume-project-tag">
                    {project.roleKeys.includes(activeRole)
                      ? "Primary Match"
                      : "Cross-Domain"}
                  </span>
                </div>
                <ul>
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-block">
            <h3>Achievements &amp; Leadership</h3>
            <ul>
              {personalInfo.achievements.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong> {item.detail}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
