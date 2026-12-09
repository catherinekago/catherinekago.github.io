import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Contact from "./Contact";
import cvPdf from "../assets/pdfs/Kathrin_Schnizer_CV.pdf";
import "./About.scss";

const navSections = [
  { id: "cv-education", label: "Education" },
  { id: "cv-experience", label: "Work experience" },
  { id: "cv-skills", label: "Methods & tools" },
  { id: "cv-community", label: "Research community" },
  { id: "cv-seminars", label: "Seminars & schools" },
];

const educationItems = [
  {
    period: "06/2024 – present",
    current: true,
    title: "PhD in Human-Computer Interaction",
    org: "LMU Munich",
    meta: "Expected graduation: 12/28",
  },
  {
    period: "10/2022 – 02/2024",
    title: "M.Sc. Human-Computer Interaction",
    org: "LMU Munich",
    meta: "UX & assistive technologies · Grade 1.16 (1.0 = best)",
    notePrefix: "Master's thesis: ",
    noteLink: {
      label: "Accessible eye contact in VR",
      to: "/gaze-visual-impairment",
    },
    noteSuffix: " (informed an ACM AHs 2026 Best Paper Honorable Mention).",
  },
  {
    period: "10/2018 – 04/2022",
    title: "B.Sc. Media Informatics",
    org: "LMU Munich",
    meta: "Focus on HCI · Grade 1.11 (top 10%)",
    notePrefix: "Bachelor's thesis: ",
    noteLink: {
      label: "SurvEye",
      to: "/surveye",
    },
    noteSuffix:
      ", gaze-based questionnaire interfaces for people with manual impairments.",
  },
  {
    period: "10/2015 – 07/2018",
    title: "B.A. Phonetics and Speech Processing",
    org: "LMU Munich",
    meta: "Focus on Psycholinguistics · Grade 1.25",
  },
];

const experienceItems = [
  {
    period: "06/2024 – present",
    current: true,
    title: "Doctoral Researcher",
    org: "Human-Centered Ubiquitous Media Group · LMU Munich · Munich, Germany",
    bullets: [
      {
        lead: "Mixed-methods research:",
        text: "Controlled lab experiments, crowdsourced studies, and statistical modeling in R and Python to quantify and predict how people read data visualizations.",
      },
      {
        lead: "Implicit comprehension & accessibility:",
        text: "Evaluated chart comprehension across 25 participants using eye tracking and EEG in Python (IEEE TVCG, in press), and built a WCAG-accessible color palette tool tested with 39 crowdworkers (ACM MuC 2026).",
      },
      {
        lead: "Teaching:",
        text: "Teach one practical course per semester (20–30 students) in Creative Coding, UI Design, and Physiological Sensing, coaching teams from prototype to user study.",
      },
      {
        lead: "Supervision & mentoring:",
        text: "Supervised 8 completed bachelor's and master's theses end-to-end (including co-authored IEEE TVCG work) and mentored 2 international CS research interns.",
      },
    ],
  },
  {
    period: "05/2020 – 06/2024",
    title: "UX & UI Designer",
    subtitle: "Student employee until Dec 2023",
    org: "ClimatePartner · Munich, Germany",
    bullets: [
      {
        lead: "Internal AI tool:",
        text: "Cut consultants' search time by up to 50% (user-reported) on datasets up to 75,000 rows by integrating user research into an AI data matching tool with product owners and engineers.",
      },
      {
        lead: "Two-sided data management tool:",
        text: "Designed a 0-to-1 emissions data collection platform for major German and UK retailers and their global supply networks, validated via persona interviews and click-prototype usability studies.",
      },
      {
        lead: "Research repository:",
        text: "Conducted and synthesized about 50 persona interviews and 30+ usability tests in a shared Dovetail repository to align product, design, and engineering across three products.",
      },
      {
        lead: "Design system:",
        text: "Maintained multi-product Figma workspaces and restructured component hierarchy, documentation templates, and release workflows.",
      },
    ],
  },
];

const skillGroups = [
  {
    label: "User research",
    tags: [
      "Research design",
      "Qualitative & quantitative methods",
      "Persona interviews",
      "Usability studies",
      "Thematic analysis",
    ],
  },
  {
    label: "Statistics & experiments",
    tags: [
      "Experimental design",
      "Lab & crowdsourced studies",
      "Mixed-effects models",
      "Bayesian tests",
    ],
  },
  {
    label: "Programming & tools",
    tags: [
      "R",
      "Python",
      "Dovetail",
      "Figma",
      "PsychoPy",
      "EyeLink 1000 Desktop",
      "Brain Products R-Net EEG (LiveAmp)",
    ],
  },
  {
    label: "Languages",
    tags: ["German (native)", "English (fluent)"],
  },
];

const communityGroups = [
  {
    label: "Organization",
    entries: [
      { role: "Conference Workshop", detail: "PhysioCHI · ACM CHI 2027" },
      { role: "Conference Meet-Up", detail: "PhysioCHI · ACM CHI 2026" },
      {
        role: "Conference",
        detail: "Local Organization Chair, IS-EUD 2025 · Munich, hosted by LMU Munich",
        link: {
          label: "Organizers",
          url: "https://iseud2025.ubicomp.net/organizers.html",
        },
      },
      { role: "Open Lab Day", detail: "Open Lab Day 2025 · LMU Munich" },
    ],
  },
  {
    label: "Volunteering",
    entries: [{ role: "Student Volunteer", detail: "IS-EUD 2025 · Munich" }],
  },
  {
    label: "Reviewing",
    entries: [
      {
        role: "Conferences",
        detail: "ACM CHI 2025, ACM CHI 2026, ACM MuC 2025, ACM MuC 2026, ACM AHs 2027",
      },
      {
        role: "Research Grant",
        detail: "Humboldt Research Fellowship",
      },
    ],
  },
];

const seminarItems = [
  {
    period: "07/2027",
    title: "Human-Workflow Interaction",
    org: "GI-Dagstuhl Seminar 27273 · Invited participant · Schloss Dagstuhl, Germany",
    url: "https://www.dagstuhl.de/en/seminars/seminar-calendar/seminar-details/27273",
  },
  {
    period: "02/2027",
    title:
      "Neurophysiological Signals for Information Interaction: Foundations and Futures",
    org: "Dagstuhl Seminar 27082 · Invited participant · Schloss Dagstuhl, Germany",
    url: "https://www.dagstuhl.de/en/seminars/seminar-calendar/seminar-details/27082",
  },
  {
    period: "01/2026",
    title: "Research Training: Applied AI in HCI",
    org: "Winter school by Prof. Albrecht Schmidt · Hirschegg, Austria",
  },
  {
    period: "02/2025",
    title: "Machine Learning and Artificial Intelligence for HCI",
    org: "Winter school by Prof. Albrecht Schmidt · Hirschegg, Austria",
  },
];

const SectionHeading = ({ text }) => (
  <div className="cv-section-heading">
    <div className="cv-section-line" aria-hidden="true" />
    <h2 className="cv-section-label">{text}</h2>
  </div>
);

const About = () => {
  const [activeId, setActiveId] = useState(navSections[0].id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const elements = navSections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  };

  return (
    <>
      <div className="main-background-container container-white about-page">
        <div className="main-content-container about-wrapper">
          <div className="about-header">
            <h1>About &amp; CV</h1>
            <a
              className="btn-pill btn-pill-accent"
              href={cvPdf}
              target="_blank"
              rel="noreferrer"
              onClick={() => {
                if (
                  window.goatcounter &&
                  typeof window.goatcounter.count === "function"
                ) {
                  window.goatcounter.count({
                    path: "/cv-download",
                    title: "CV PDF download",
                    event: true,
                  });
                }
              }}
            >
              Download industry CV (PDF) <span aria-hidden="true">&#8599;</span>
            </a>
          </div>

          <div className="about-layout">
            <aside className="cv-sidebar" aria-label="CV sections">
              <ul className="cv-toc">
                {navSections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      className={`cv-toc-link${
                        activeId === section.id ? " active" : ""
                      }`}
                      onClick={() => scrollToSection(section.id)}
                    >
                      {section.label}
                    </button>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="cv-content">
              <section id="cv-education" className="cv-section">
                <SectionHeading text="Education" />
                <div className="cv-card-stack">
                  {educationItems.map((item) => (
                    <div key={item.title} className="cv-card">
                      <span className="cv-entry-date">
                        {item.current && (
                          <span className="cv-current-dot" aria-hidden="true" />
                        )}
                        {item.period}
                      </span>
                      <h3 className="cv-entry-title">{item.title}</h3>
                      <p className="cv-entry-org">
                        {item.org} · {item.meta}
                      </p>
                      {item.noteLink && (
                        <p className="cv-entry-note">
                          {item.notePrefix}
                          <Link
                            className="inline-prose-link"
                            to={item.noteLink.to}
                          >
                            {item.noteLink.label}
                          </Link>
                          {item.noteSuffix}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <section id="cv-experience" className="cv-section">
                <SectionHeading text="Work experience" />
                <div className="cv-card-stack">
                  {experienceItems.map((item) => (
                    <div key={item.title} className="cv-card">
                      <span className="cv-entry-date">
                        {item.current && (
                          <span className="cv-current-dot" aria-hidden="true" />
                        )}
                        {item.period}
                      </span>
                      <div className="cv-entry-title-group">
                        <h3 className="cv-entry-title">{item.title}</h3>
                        {item.subtitle && (
                          <span className="cv-entry-subtitle">
                            ({item.subtitle})
                          </span>
                        )}
                      </div>
                      <p className="cv-entry-org">{item.org}</p>
                      <ul className="cv-bullets">
                        {item.bullets.map((bullet) => (
                          <li key={bullet.lead}>
                            <strong className="cv-bullet-lead">
                              {bullet.lead}
                            </strong>{" "}
                            {bullet.text}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section id="cv-skills" className="cv-section">
                <SectionHeading text="Methods & tools" />
                <div className="cv-card">
                  <div className="cv-kv-list cv-kv-list-compact">
                    {skillGroups.map((group) => (
                      <div key={group.label} className="cv-kv-row">
                        <div className="cv-kv-label">{group.label}</div>
                        <div className="cv-tag-row">
                          {group.tags.map((tag) => (
                            <span key={tag} className="cv-badge">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="cv-community" className="cv-section">
                <SectionHeading text="Research community" />
                <div className="cv-card">
                  <div className="cv-kv-list">
                    {communityGroups.map((group) => (
                      <div key={group.label} className="cv-kv-row">
                        <div className="cv-kv-label">{group.label}</div>
                        <ul className="cv-kv-items">
                          {group.entries.map((entry) => (
                            <li key={entry.role + entry.detail}>
                              <strong className="cv-kv-role">
                                {entry.role}
                              </strong>
                              {" · "}
                              {entry.detail}
                              {entry.link && (
                                <>
                                  {" "}
                                  <a
                                    className="outlink cv-inline-outlink"
                                    href={entry.link.url}
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    {entry.link.label}{" "}
                                    <span aria-hidden="true">&#8599;</span>
                                  </a>
                                </>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="cv-seminars" className="cv-section">
                <SectionHeading text="Invited seminars & research schools" />
                <div className="cv-card">
                  <div className="cv-entries">
                    {seminarItems.map((item) => (
                      <div key={item.title} className="cv-entry">
                        <span className="cv-entry-date">{item.period}</span>
                        <h3 className="cv-entry-title">{item.title}</h3>
                        <p className="cv-entry-org">{item.org}</p>
                        {item.url && (
                          <div className="cv-links">
                            <a
                              className="outlink"
                              href={item.url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Seminar page{" "}
                              <span aria-hidden="true">&#8599;</span>
                            </a>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Contact section="false" />
    </>
  );
};

export default About;
