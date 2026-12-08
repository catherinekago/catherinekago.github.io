import React from "react";
import { Link } from "react-router-dom";
import Section from "../atoms/Section";
import "./ResearchSection.scss";
import frpVisual from "../../assets/images/research/frp_vis2026.svg";
import contrastPalVisual from "../../assets/images/research/contrastpal.svg";
import gazeVisual from "../../assets/images/research/ah2026.webp";

const selectedResearch = [
  {
    title: "Measuring Chart Comprehension Implicitly",
    roleVenue: "First author · IEEE TVCG (VIS '26)",
    type: "Journal article",
    visual: frpVisual,
    visualAlt:
      "Conceptual diagram of fixation-locked EEG and eye tracking on a bar chart",
    takeaway:
      "Combined eye tracking and EEG across 25 participants to detect whether a chart element is task-relevant at the moment of fixation, without explicit user input.",
    osfUrl: "https://osf.io/5scxy/overview",
    forthcoming: "Coming soon on IEEE Xplore",
  },
  {
    title: "Accessible Eye Contact in VR Interviews",
    roleVenue: "Co-author · ACM AHs '26",
    award: "Honorable Mention",
    type: "Full paper",
    visual: gazeVisual,
    visualFit: "cover",
    visualAlt:
      "Visual gaze cues designed for visually impaired candidates in VR job interviews",
    takeaway:
      "Interviewed 8 visually impaired job candidates and piloted three VR gaze cues to make nonverbal interview signals perceptually accessible.",
    paperUrl: "https://dl.acm.org/doi/10.1145/3795011.3795045",
    caseStudy: "/gaze-visual-impairment",
  },
  {
    title: "WCAG-Accessible Color Palettes for Charts",
    roleVenue: "First author · ACM MuC '26",
    type: "Short paper",
    visual: contrastPalVisual,
    visualFit: "cover",
    visualAlt:
      "ContrastPal adjacency-aware categorical color palette comparison",
    takeaway:
      "Built a Python simulated-annealing algorithm optimizing for the 3.0 WCAG contrast threshold across adjacent color segments, evaluated with 39 crowdworkers.",
    paperUrl: "https://dl.acm.org/doi/10.1145/3820253.3831377",
  },
];

const TrophyIcon = () => (
  <svg
    className="award-icon"
    viewBox="0 0 24 24"
    width="13"
    height="13"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" />
  </svg>
);

const ResearchSection = () => {
  return (
    <div
      id="research-section"
      className="main-background-container container-grey-light"
    >
      <div className="main-content-container research-wrapper">
        <div className="research-header">
          <Section text="Research projects" />
          <p className="text-l research-agenda">
            I research quantitative methods that measure and predict how people
            read data visualizations from reading time, eye tracking, and EEG,
            as a foundation for reader-adaptive systems.
          </p>
        </div>

        <div className="pub-group">
          <div className="pub-list">
            {selectedResearch.map((paper) => (
              <article key={paper.title} className="pub-card">
                <div
                  className={`pub-visual${
                    paper.visualFit === "cover" ? " pub-visual-cover" : ""
                  }`}
                >
                  <img src={paper.visual} alt={paper.visualAlt} loading="lazy" />
                </div>
                <div className="pub-body">
                  <div className="pub-badges">
                    <span className="pub-badge">{paper.type}</span>
                    {paper.award && (
                      <span className="pub-badge pub-badge-award">
                        <TrophyIcon />
                        {paper.award}
                      </span>
                    )}
                  </div>
                  <h4 className="pub-title">{paper.title}</h4>
                  <p className="pub-meta text-m">{paper.roleVenue}</p>
                  <p className="pub-takeaway text-l">{paper.takeaway}</p>
                  <div className="pub-links">
                    {paper.caseStudy && (
                      <Link className="btn-pill" to={paper.caseStudy}>
                        Case study <span aria-hidden="true">&#8594;</span>
                      </Link>
                    )}
                    {paper.paperUrl && (
                      <a
                        className="outlink pub-paper-link"
                        href={paper.paperUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Paper <span aria-hidden="true">&#8599;</span>
                      </a>
                    )}
                    {paper.osfUrl && (
                      <a
                        className="outlink pub-paper-link"
                        href={paper.osfUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        OSF <span aria-hidden="true">&#8599;</span>
                      </a>
                    )}
                    {paper.forthcoming && (
                      <span className="pub-forthcoming text-m">
                        {paper.forthcoming}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="research-footer">
            <Link className="btn-pill" to="/publications">
              All publications <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResearchSection;
