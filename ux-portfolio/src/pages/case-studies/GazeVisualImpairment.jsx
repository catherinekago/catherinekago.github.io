import React, { useState, useEffect } from "react";
import "./../../style/style.scss";

import CaseStudyDescription from "../../components/case-study-components/CaseStudyDescription";
import ah2026Hero from "../../assets/images/GazeVisualImpairment/gaze_hero.webp";
import ProjectHero from "../../components/project-components/ProjectHero";
import CaseStudyOverview from "../../components/case-study-components/CaseStudyOverview";
import CaseStudyContent from "../../components/case-study-components/CaseStudyContent";
import ContentBlock from "../../components/case-study-components/ContentBlock";
import NextProject from "../../components/case-study-components/NextProject";
import CardGroup from "../../components/groups/CardGroup";

import gazeQuestions from "../../assets/images/GazeVisualImpairment/gaze-questions.webp";
import gazeSecondaryResearch from "../../assets/images/GazeVisualImpairment/gaze-secondary-research.webp";
import gazeHighlights from "../../assets/images/GazeVisualImpairment/gaze-highlights.webp";
import vrEyes from "../../assets/images/GazeVisualImpairment/vr_eyes.png";
import vrHalo from "../../assets/images/GazeVisualImpairment/vr_halo.png";
import vrFrame from "../../assets/images/GazeVisualImpairment/vr_frame.png";
import vrCalSize1 from "../../assets/images/GazeVisualImpairment/vr_cal_size_1.png";
import vrCalSize2 from "../../assets/images/GazeVisualImpairment/vr_cal_size_2.png";
import vrCalOpacity1 from "../../assets/images/GazeVisualImpairment/vr_cal_opacity_1.png";
import vrCalOpacity2 from "../../assets/images/GazeVisualImpairment/vr_cal_opacity_2.png";
import vrCalColor1 from "../../assets/images/GazeVisualImpairment/vr_cal_color_1.png";
import vrCalColor2 from "../../assets/images/GazeVisualImpairment/vr_cal_color_2.png";

const GazeVisualImpairment = () => {
  const size = useWindowSize();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function useWindowSize() {
    const [windowSize, setWindowSize] = useState({
      width: undefined,
      height: undefined,
    });
    useEffect(() => {
      function handleResize() {
        setWindowSize({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      }
      window.addEventListener("resize", handleResize);
      handleResize();
      return () => window.removeEventListener("resize", handleResize);
    }, []);
    return windowSize;
  }

  const roleText = ["UX Researcher, Designer & VR Developer (Master's thesis)"];
  const toolsText = ["Condens, Miro, Unity"];
  const durationText = ["Jul 2023 – Dec 2023 (6 mo.)"];

  const title = "Accessible Eye Contact in VR Interviews";
  const challenge =
    "Sighted interviewers rely heavily on subconscious eye contact to judge attention, confidence, and rapport. For visually impaired job candidates, both perceiving an interviewer's gaze and expressing eye contact back are largely inaccessible, adding cognitive load in high-stakes interviews.";
  const solution =
    "Over six months, I ran secondary research, conducted 8 remote interviews with visually impaired job candidates, designed three customizable visual gaze cues (EYES, HALO, FRAME) in a Unity VR interview prototype, and piloted them with 4 participants. This work derived 6 design guidelines and informed a co-authored full paper at ACM Augmented Humans (AHs) 2026 (Best Paper Honorable Mention).";
  const description = (
    <CaseStudyDescription
      roleText={roleText}
      toolsText={toolsText}
      durationText={durationText}
    />
  );

  const discovery_contentblock_1 = (
    <ContentBlock
      size={size}
      headline={<h3>Mapping the literature &amp; opportunity space</h3>}
      text={
        <p className="text-l primaryMain">
          I began with secondary research across three areas: nonverbal gaze
          behavior, barriers faced by visually impaired job candidates, and
          existing conversational assistive technologies. Synthesizing this work
          revealed a clear gap: almost no prior research examined how visually
          impaired candidates experience and navigate{" "}
          <span className="text-l text-title">
            bidirectional gaze in job interviews
          </span>
          .
        </p>
      }
      content={
        <img
          className="main-content-container"
          src={gazeSecondaryResearch}
          alt="Diagram mapping secondary research across gaze behavior, challenges of visually impaired candidates, and existing assistive technologies."
        />
      }
    />
  );

  const discovery_contentblock_2 = (
    <ContentBlock
      size={size}
      headline={<h3>Interviewing visually impaired job candidates</h3>}
      text={
        <p className="text-l primaryMain">
          To ground the design in lived experience, I conducted{" "}
          <span className="text-l text-title">
            semi-structured remote interviews with 8 visually impaired
            participants
          </span>{" "}
          covering three themes: general job-interview challenges, the role of
          eye contact, and early reactions to gaze-augmentation concepts.
        </p>
      }
      content={
        <img
          className="main-content-container"
          src={gazeQuestions}
          alt="Overview of the three question blocks in the semi-structured interview guide."
        />
      }
    />
  );

  const discovery_contentblock_3 = (
    <ContentBlock
      size={size}
      headline={<h3>Qualitative synthesis &amp; affinity mapping</h3>}
      text={
        <p className="text-l primaryMain">
          I transcribed and coded all interview sessions in{" "}
          <a
            className="inline-prose-link"
            target="_blank"
            href="https://condens.io/"
            rel="noreferrer"
          >
            Condens
          </a>
          , clustering recurring behavioral patterns and emotional pain points
          into one core unmet user need:{" "}
          <span className="text-l text-title">
            perceiving the interviewer's gaze to gauge attention
          </span>
          .
        </p>
      }
      content={
        <img
          className="main-content-container"
          src={gazeHighlights}
          alt="Affinity mapping and coded interview highlights organized in Condens."
        />
      }
    />
  );

  const interviewFindings = [
    {
      title: "Gaze signals respect",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m11 17 2 2a1 1 0 1 0 3-3" />
          <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
          <path d="m21 3 1 11h-2" />
          <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
          <path d="M3 4h8" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Participants knew sighted interviewers associate eye contact with
          attention and respect, making it high-stakes in job interviews.
        </p>
      ),
    },
    {
      title: "High interview pressure",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Candidates felt extra pressure to prove competence and counter
          workplace misconceptions about visual impairment.
        </p>
      ),
    },
    {
      title: "Expressing gaze is exhausting",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 15s1.5-2 4-2 4 2 4 2" />
          <line x1="9" y1="9" x2="9.01" y2="9" />
          <line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Simulating eye contact without a visible anchor point required
          constant mental effort throughout the conversation.
        </p>
      ),
    },
    {
      title: "Perceiving gaze adds value",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 3h12l4 6-10 13L2 9Z" />
          <path d="M11 3 8 9l4 13 4-13-3-6" />
          <path d="M2 9h20" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Knowing when the interviewer was looking at them would help candidates
          gauge engagement, adapt persuasion, and read reactions.
        </p>
      ),
    },
  ];

  const discovery_contentblock_4 = (
    <ContentBlock
      size={size}
      headline={<h3>Four key findings from the interviews</h3>}
      content={
        <CardGroup items={interviewFindings} textAlign="left" maxPerRow="two" />
      }
    />
  );

  const design_contentblock_1 = (
    <ContentBlock
      size={size}
      headline={<h3>Designing &amp; prototyping three customizable VR cues</h3>}
      text={
        <>
          <p className="text-l primaryMain">
            To explore the design space systematically, I grounded three visual
            gaze cues in three dimensions:
          </p>
          <ul className="case-inline-bullets">
            <li>
              <strong className="text-title">Perception:</strong> supporting
              central vs. peripheral residual vision.
            </li>
            <li>
              <strong className="text-title">Spatialization:</strong> anchoring
              the cue to the interviewer vs. the headset.
            </li>
            <li>
              <strong className="text-title">Contextualization:</strong>{" "}
              signaling who is looking without disrupting conversation.
            </li>
          </ul>
          <p className="text-l primaryMain">
            I implemented the three cues in a Unity VR interview environment
            with an interactive{" "}
            <span className="text-l text-title">
              per-user calibration step for size, opacity, and color
            </span>{" "}
            so each participant could tune visibility to their residual vision.
          </p>
        </>
      }
      content={
        <div className="case-vr-showcase">
          <div className="case-tri-panels">
            <figure className="case-tri-panel">
              <div className="case-tri-label">
                <div className="case-tri-title-row">
                  <svg className="case-tri-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="8" cy="12" r="3" />
                    <circle cx="16" cy="12" r="3" />
                  </svg>
                  <strong>EYES</strong>
                </div>
                <span>High-contrast markers anchored on the interviewer's eyes.</span>
              </div>
              <img
                src={vrEyes}
                alt="Unity VR interview scene with EYES visual gaze cue."
              />
            </figure>
            <figure className="case-tri-panel">
              <div className="case-tri-label">
                <div className="case-tri-title-row">
                  <svg className="case-tri-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="8" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <strong>HALO</strong>
                </div>
                <span>Luminous ring framing the interviewer's head.</span>
              </div>
              <img
                src={vrHalo}
                alt="Unity VR interview scene with HALO visual gaze cue."
              />
            </figure>
            <figure className="case-tri-panel">
              <div className="case-tri-label">
                <div className="case-tri-title-row">
                  <svg className="case-tri-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="3" />
                  </svg>
                  <strong>FRAME</strong>
                </div>
                <span>Headset-locked border around the peripheral field of view.</span>
              </div>
              <img
                src={vrFrame}
                alt="Unity VR interview scene with FRAME visual gaze cue."
              />
            </figure>
          </div>

          <div className="case-cal-section">
            <p className="case-cal-heading">
              Per-participant calibration options
            </p>
            <div className="case-cal-groups">
              <div className="case-cal-group">
                <span className="case-cal-label">Size</span>
                <div className="case-cal-pair">
                  <img src={vrCalSize1} alt="Small cue size calibration" />
                  <img src={vrCalSize2} alt="Large cue size calibration" />
                </div>
              </div>
              <div className="case-cal-group">
                <span className="case-cal-label">Opacity</span>
                <div className="case-cal-pair">
                  <img src={vrCalOpacity1} alt="Low cue opacity calibration" />
                  <img src={vrCalOpacity2} alt="High cue opacity calibration" />
                </div>
              </div>
              <div className="case-cal-group">
                <span className="case-cal-label">Color</span>
                <div className="case-cal-pair">
                  <img src={vrCalColor1} alt="Magenta cue color calibration" />
                  <img src={vrCalColor2} alt="Yellow cue color calibration" />
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );

  const pilotFindings = [
    {
      title: "EYES · Natural, central-only",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="8" cy="12" r="3" />
          <circle cx="16" cy="12" r="3" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Felt natural and directly linked to the interviewer, but depended on
          intact central vision to perceive reliably.
        </p>
      ),
    },
    {
      title: "HALO · Best overall balance",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Stayed visually linked to the interviewer while remaining
          non-intrusive across both central and peripheral vision.
        </p>
      ),
    },
    {
      title: "FRAME · Distant & restrictive",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="3" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Perceived as restrictive and detached from the interviewer, and
          relied heavily on peripheral vision.
        </p>
      ),
    },
  ];

  const pilot_block_1 = (
    <ContentBlock
      size={size}
      headline={<h3>4-participant VR pilot study</h3>}
      text={
        <p className="text-l primaryMain">
          I piloted the prototype with{" "}
          <span className="text-l text-title">
            4 visually impaired participants
          </span>
          : each customized their visual parameters, experienced all four cue
          conditions in the simulated interview, and shared qualitative feedback
          on perceptibility, comfort, and distraction.
        </p>
      }
      content={
        <>
          <CardGroup items={pilotFindings} textAlign="left" maxPerRow="three" />
          <blockquote className="case-pullquote">
            "It was much more than what I usually perceive myself."
            <cite>Participant 3, VR pilot study</cite>
          </blockquote>
        </>
      }
    />
  );

  const guidelines = [
    {
      num: "01",
      title: "Ensure perceivability",
      desc: "Support customizable size, opacity, and contrast for diverse residual vision.",
    },
    {
      num: "02",
      title: "Acknowledge context",
      desc: "Adapt cue intensity to high-stakes social settings like job interviews.",
    },
    {
      num: "03",
      title: "Consider spatialization",
      desc: "Anchor visual cues to the interviewer rather than detaching them to the headset.",
    },
    {
      num: "04",
      title: "Support interpretation",
      desc: "Make gaze direction and mutual attention unambiguous at a glance.",
    },
    {
      num: "05",
      title: "Ensure realism",
      desc: "Keep cues natural enough to preserve rapport and conversational flow.",
    },
    {
      num: "06",
      title: "Offer discreetness",
      desc: "Avoid intrusive overlays that compete with listening and speaking.",
    },
  ];

  const pilot_block_2 = (
    <ContentBlock
      size={size}
      headline={<h3>Six design guidelines for accessible gaze cues</h3>}
      text={
        <ol className="case-guidelines-grid">
          {guidelines.map((g) => (
            <li key={g.num} className="case-guideline-item">
              <span className="case-guideline-num">{g.num}</span>
              <div className="case-guideline-body">
                <strong>{g.title}</strong>
                <span>{g.desc}</span>
              </div>
            </li>
          ))}
        </ol>
      }
    />
  );

  const outcome_block = (
    <div className="case-callout-card">
      <div className="case-callout-header">
        <div className="case-callout-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" />
          </svg>
        </div>
        <h3>Published at ACM Augmented Humans (AHs) 2026 · Honorable Mention</h3>
      </div>
      <p className="text-l primaryMain">
        The qualitative interview insights, three customizable VR gaze-cue
        concepts, and 4-participant pilot refinements from this thesis directly
        informed our co-authored full paper,{" "}
        <em>
          Making Eye Contact Accessible: Augmenting Gaze in Job Interviews for
          People with Visual Impairments
        </em>
        , which received a{" "}
        <span className="text-l text-title">Best Paper Honorable Mention</span>{" "}
        at ACM AHs 2026.
      </p>
      <div className="case-callout-links">
        <a
          className="outlink"
          href="https://dl.acm.org/doi/10.1145/3795011.3795045"
          target="_blank"
          rel="noreferrer"
        >
          Read paper <span aria-hidden="true">&#8599;</span>
        </a>
      </div>
    </div>
  );

  return (
    <>
      <ProjectHero
        image={ah2026Hero}
        imageAlt="Visual gaze cues (EYES, HALO, FRAME, and baseline) in the VR job interview environment."
      />

      <CaseStudyOverview
        title={title}
        challenge={challenge}
        solution={solution}
        description={description}
      />

      <CaseStudyContent
        color="white"
        section="Discovery"
        content={[
          discovery_contentblock_1,
          discovery_contentblock_2,
          discovery_contentblock_3,
          discovery_contentblock_4,
        ]}
      />

      <CaseStudyContent
        color="grey-light"
        section="Design & VR prototype"
        content={[design_contentblock_1]}
      />

      <CaseStudyContent
        color="white"
        section="Pilot evaluation"
        content={[pilot_block_1]}
      />

      <CaseStudyContent
        color="grey-light"
        section="Outcomes"
        content={[pilot_block_2, outcome_block]}
      />

      <NextProject />
    </>
  );
};

export default GazeVisualImpairment;
