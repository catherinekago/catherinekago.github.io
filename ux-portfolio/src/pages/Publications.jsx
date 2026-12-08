import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Section from "../components/atoms/Section";
import Contact from "./Contact";
import "./Publications.scss";
import frpVisual from "../assets/images/research/frp_vis2026.svg";
import contrastPalVisual from "../assets/images/research/contrastpal.svg";
import gazeVisual from "../assets/images/research/ah2026.webp";

const peerReviewed = [
  {
    year: "In press",
    title:
      "Fixation-Related Potentials as Implicit Markers of Task Relevance in Data Visualization",
    authors: [
      "Kathrin Schnizer",
      "Francesco Chiossi",
      "Benedikt Werner",
      "Sven Mayer",
    ],
    venue: "IEEE TVCG (presented at IEEE VIS 2026)",
    type: "Journal article",
    visual: frpVisual,
    visualAlt:
      "Conceptual diagram of fixation-locked EEG and eye tracking on a bar chart",
    osfUrl: "https://osf.io/5scxy/overview",
    forthcoming: "Coming soon on IEEE Xplore",
  },
  {
    year: "2026",
    title:
      "Making Eye Contact Accessible: Augmenting Gaze in Job Interviews for People with Visual Impairments",
    authors: [
      "Markus Wieland",
      "Kathrin Schnizer",
      "Francesco Chiossi",
      "Nina Doerr",
      "Florian Lang",
      "Thomas Kosch",
      "Michael Sedlmair",
    ],
    venue: "ACM Augmented Humans (AHs)",
    award: "Honorable Mention",
    type: "Full paper",
    visual: gazeVisual,
    visualFit: "cover",
    visualAlt:
      "Visual gaze cues designed for visually impaired candidates in VR job interviews",
    paperUrl: "https://dl.acm.org/doi/10.1145/3795011.3795045",
    caseStudy: "/gaze-visual-impairment",
  },
  {
    year: "2026",
    title:
      "Towards Adjacency-Aware Categorical Color Palettes: Algorithm, Evaluation, and User Preferences",
    authors: ["Kathrin Schnizer", "Dominik Fuchs", "Sven Mayer"],
    venue: "ACM Mensch und Computer (MuC)",
    type: "Short paper",
    visual: contrastPalVisual,
    visualFit: "cover",
    visualAlt:
      "ContrastPal adjacency-aware categorical color palette comparison",
    paperUrl: "https://dl.acm.org/doi/10.1145/3820253.3831377",
  },
];

const community = [
  {
    year: "2027",
    title:
      "PhysioCHI: Rethinking Baselines for Reliable, Comparable, and Reproducible Physiological Computing Research",
    authors: [
      "Tuan Q. Nguyen",
      "Baiyu Chen",
      "Kathrin Schnizer",
      "Teodora Mitrevska",
      "J. Richard Jennings",
      "Jennifer J. McGrath",
      "Sven Mayer",
      "Benjamin Tag",
    ],
    venue: "ACM CHI 2027 Extended Abstracts, accepted",
    type: "Workshop, organizer",
  },
  {
    year: "2026",
    title:
      "PhysioCHI: Lessons Learned from Implementing Human-Centered Physiological Computing",
    authors: [
      "Kathrin Schnizer",
      "Teodora Mitrevska",
      "Benjamin Tag",
      "Abdallah El Ali",
      "Sven Mayer",
    ],
    venue: "ACM CHI 2026 Extended Abstracts",
    type: "Meet-up, organizer",
    paperUrl: "https://dl.acm.org/doi/10.1145/3772363.3778794",
  },
  {
    year: "2025",
    title:
      "User-Centered AI for Data Exploration: Rethinking GenAI's Role in Visualization",
    authors: ["Kathrin Schnizer", "Sven Mayer"],
    venue: "ACM CHI 2025 Workshop on AI Tools for Thought",
    type: "Position paper",
    paperUrl: "https://arxiv.org/abs/2504.04253",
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

const renderAuthors = (authors) =>
  authors.map((author, idx) => (
    <React.Fragment key={author}>
      {idx > 0 ? ", " : ""}
      {author === "Kathrin Schnizer" ? (
        <span className="pub-me">{author}</span>
      ) : (
        author
      )}
    </React.Fragment>
  ));

const Publications = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="main-background-container container-white publications-page">
        <div className="main-content-container publications-wrapper">
          <div className="publications-intro">
            <h1>Publications</h1>
            <p className="text-l">
              My research quantifies and predicts how people comprehend data
              visualizations using behavioral measures, eye tracking, and EEG,
              laying the foundation for reader-adaptive systems. Full citation
              list on{" "}
              <a
                className="inline-prose-link"
                href="https://scholar.google.com/citations?user=_pvP-rUAAAAJ"
                target="_blank"
                rel="noreferrer"
              >
                Google Scholar <span aria-hidden="true">&#8599;</span>
              </a>
              .
            </p>
          </div>

          <div className="pub-section">
            <Section text="Peer-reviewed papers" />
            <ul className="pub-archive-list">
              {peerReviewed.map((paper) => (
                <li key={paper.title} className="pub-archive-item pub-with-thumb">
                  <div
                    className={`pub-thumb${
                      paper.visualFit === "cover" ? " pub-thumb-cover" : ""
                    }`}
                  >
                    <img src={paper.visual} alt={paper.visualAlt} loading="lazy" />
                  </div>
                  <div className="pub-archive-main">
                    <p className="pub-archive-authors">
                      {renderAuthors(paper.authors)}
                    </p>
                    <h4 className="pub-archive-title">{paper.title}</h4>
                    <div className="pub-archive-meta-row">
                      <span className="pub-archive-venue">
                        <strong className="pub-year-inline">
                          {paper.year}
                        </strong>{" "}
                        · <em>{paper.venue}</em>
                      </span>
                      <span className="pub-badge">{paper.type}</span>
                      {paper.award && (
                        <span className="pub-badge pub-badge-award">
                          <TrophyIcon />
                          {paper.award}
                        </span>
                      )}
                    </div>
                    <div className="pub-archive-links">
                      {paper.caseStudy && (
                        <Link className="btn-pill" to={paper.caseStudy}>
                          Case study <span aria-hidden="true">&#8594;</span>
                        </Link>
                      )}
                      {paper.paperUrl && (
                        <a
                          className="outlink"
                          href={paper.paperUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Paper <span aria-hidden="true">&#8599;</span>
                        </a>
                      )}
                      {paper.osfUrl && (
                        <a
                          className="outlink"
                          href={paper.osfUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          OSF <span aria-hidden="true">&#8599;</span>
                        </a>
                      )}
                      {paper.forthcoming && (
                        <span className="pub-archive-muted">
                          {paper.forthcoming}
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="pub-section">
            <Section text="Community contributions" />
            <ul className="pub-archive-list">
              {community.map((item) => (
                <li key={item.title} className="pub-archive-item pub-with-rail">
                  <div className="pub-year-rail">{item.year}</div>
                  <div className="pub-archive-main">
                    <p className="pub-archive-authors">
                      {renderAuthors(item.authors)}
                    </p>
                    <h4 className="pub-archive-title">{item.title}</h4>
                    <div className="pub-archive-meta-row">
                      <span className="pub-archive-venue">
                        <em>{item.venue}</em>
                      </span>
                      <span className="pub-badge">{item.type}</span>
                    </div>
                    {item.paperUrl && (
                      <div className="pub-archive-links">
                        <a
                          className="outlink"
                          href={item.paperUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Paper <span aria-hidden="true">&#8599;</span>
                        </a>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <Contact section="false" />
    </>
  );
};

export default Publications;
