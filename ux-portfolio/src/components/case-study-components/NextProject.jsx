import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Section from "../atoms/Section";
import PasswordModal from "../PasswordModal";
import "./NextProject.scss";

import AITeaser from "../../assets/images/AImatching/AImatching_teaser.webp";
import MVPTeaser from "../../assets/images/MVP/mvp_teaser.webp";
import CPYouTeaser from "../../assets/images/CPYou/you_hero.webp";
import SurvEyeTeaser from "../../assets/images/surveye_teaser.webp";
import GazeTeaser from "../../assets/images/GazeVisualImpairment/gaze_teaser.webp";

const ALL_CASE_STUDIES = [
  {
    title: "AI-Assisted Data Matching Tool",
    type: "Internal AI tool",
    link: "/AI-matching",
    image: AITeaser,
    locked: true,
    password: "alohomora",
  },
  {
    title: "Supply-Network Data Collection Platform",
    type: "0-to-1 platform",
    link: "/data-collection",
    image: MVPTeaser,
    locked: true,
    password: "alohomora",
  },
  {
    title: "ClimatePartner YOU",
    type: "Web app",
    link: "/cp-you",
    image: CPYouTeaser,
    locked: true,
    password: "alohomora",
  },
  {
    title: "SurvEye",
    type: "Gaze interface",
    link: "/surveye",
    image: SurvEyeTeaser,
    locked: false,
  },
  {
    title: "Accessible Eye Contact in VR Interviews",
    type: "VR accessibility",
    link: "/gaze-visual-impairment",
    image: GazeTeaser,
    locked: false,
  },
];

const LockIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="12"
    height="12"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
  </svg>
);

const NextProject = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [pendingProject, setPendingProject] = useState(null);

  const otherStudies = ALL_CASE_STUDIES.filter(
    (study) => study.link !== pathname
  ).slice(0, 4);

  const handleCardClick = (study) => {
    if (
      study.locked &&
      sessionStorage.getItem("cp_unlocked") !== "true"
    ) {
      setPendingProject(study);
      document.body.style.overflow = "hidden";
      return;
    }
    navigate(study.link);
  };

  const closeModal = () => {
    setPendingProject(null);
    document.body.style.overflow = "auto";
  };

  const passwordChecker = (secret) => {
    if (!pendingProject) return false;
    const ok = secret.trim() === pendingProject.password;
    if (ok) {
      sessionStorage.setItem("cp_unlocked", "true");
      if (
        window.goatcounter &&
        typeof window.goatcounter.count === "function"
      ) {
        window.goatcounter.count({
          path: "/case-study-unlocked",
          title: "Protected case studies unlocked",
          event: true,
        });
      }
      const target = pendingProject.link;
      closeModal();
      navigate(target);
    }
    return ok;
  };

  return (
    <>
      <section className="main-background-container container-dark more-projects-band">
        <div className="main-content-container more-projects-inner">
          <Section variant="section-light" text="More case studies" />
          <div className="more-projects-grid">
            {otherStudies.map((study) => (
              <button
                key={study.link}
                type="button"
                className="more-project-card"
                onClick={() => handleCardClick(study)}
              >
                <div className="more-project-thumb">
                  <img src={study.image} alt={study.title} loading="lazy" />
                </div>
                <div className="more-project-body">
                  <div className="more-project-tags">
                    {study.locked && (
                      <span
                        className="more-project-lock"
                        title="Password protected"
                        aria-label="Password protected"
                      >
                        <LockIcon />
                      </span>
                    )}
                    <span className="more-project-type">{study.type}</span>
                  </div>
                  <h4 className="more-project-title">{study.title}</h4>
                  <span className="more-project-cta">
                    View case study <span aria-hidden="true">&#8594;</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {pendingProject && (
        <div className="glassmorphism-overlay" onClick={closeModal} />
      )}
      {pendingProject && (
        <PasswordModal
          closeModal={closeModal}
          passwordChecker={passwordChecker}
        />
      )}
    </>
  );
};

export default NextProject;
