import React, { useState, useEffect } from "react";
import "./../../style/style.scss";

import CaseStudyDescription from "../../components/case-study-components/CaseStudyDescription";
import SurvEyeHero from "../../assets/images/surveye_hero.webp";
import surveyeTaskFlowHorizontal from "../../assets/images/surveye_task_flow_horizontal.svg";

import ProjectHero from "../../components/project-components/ProjectHero";
import CaseStudyOverview from "../../components/case-study-components/CaseStudyOverview";
import CaseStudyContent from "../../components/case-study-components/CaseStudyContent";
import ContentBlock from "../../components/case-study-components/ContentBlock";
import NextProject from "../../components/case-study-components/NextProject";
import CardGroup from "../../components/groups/CardGroup";

import surveyeIdeation from "../../assets/images/surveyeIdeation.jpg";
import surveyeInteractionFlow from "../../assets/images/surveyeInteractionFlow.jpg";
import likert1Img from "../../assets/images/SurvEye/likert_1.png";
import likert2Img from "../../assets/images/SurvEye/likert_2.png";
import slider1Img from "../../assets/images/SurvEye/slider_1.png";
import slider2Img from "../../assets/images/SurvEye/slider_2.png";
import surveyeUserstudyFeedback from "../../assets/images/surveyeUserstudyFeedback.jpg";

const SurvEye = () => {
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

  const roleText = ["UX Researcher, Designer & Developer (B.Sc. Thesis)"];
  const toolsText = ["Miro, Figma, JavaScript, WebGazer, Firebase"];
  const durationText = ["Jun 2021 – Dec 2021", "(6 months)"];

  const title = "SurvEye";
  const challenge =
    "Paper and digital questionnaires rely on manual precision, creating major barriers for people with motor impairments. Relying on a helper compromises answer anonymity, while going without assistance often excludes them from research altogether.";
  const solution =
    "I designed and implemented four browser-based gaze questionnaire prototypes (Likert scales and sliders) and evaluated them across two studies: a 12-participant within-subjects benchmark (SUS, NASA-TLX, completion time) and a 4-participant study with adults with motor impairments, yielding six core design guidelines.";
  const description = (
    <CaseStudyDescription
      roleText={roleText}
      toolsText={toolsText}
      durationText={durationText}
    />
  );

  const requirementCards = [
    {
      title: "Allow for initial inspection",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Because the eyes both inspect and select elements (the Midas touch
          problem), users must be able to read options before triggering a
          selection.
        </p>
      ),
    },
    {
      title: "Account for varying accuracy",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="2" x2="12" y2="5" />
          <line x1="12" y1="19" x2="12" y2="22" />
          <line x1="2" y1="12" x2="5" y2="12" />
          <line x1="19" y1="12" x2="22" y2="12" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Webcam eye trackers vary in spatial accuracy across users and screen
          regions, so interactive targets need generous minimum sizes.
        </p>
      ),
    },
    {
      title: "Stay robust against blinking",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Natural blinks briefly drop gaze estimates downward. Anchoring
          selection targets to the lower screen border keeps blinking from
          interrupting dwell input.
        </p>
      ),
    },
    {
      title: "Provide clear visual feedback",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <polyline points="21 3 21 9 15 9" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Show users where the system estimates their gaze, which element is
          currently targeted, and how long a fixation takes to confirm a choice.
        </p>
      ),
    },
  ];

  const discovery_contentblock_1 = (
    <ContentBlock
      size={size}
      headline={<h3>Understanding the problem</h3>}
      text={
        <p className="text-l primaryMain">
          To map where standard questionnaires break down for people with manual
          impairments, I analyzed the completion workflow and synthesized the
          barriers into a <span className="text-l text-title">task flow</span>:
        </p>
      }
      content={
        <img
          className="main-content-container"
          src={surveyeTaskFlowHorizontal}
          alt="Task flow for SurvEye: manually impaired user participates in research and must complete a questionnaire. With assistance, answers may be biased; without assistance, completion fails. Either path leads to underrepresentation in research."
        />
      }
    />
  );

  const discovery_contentblock_2 = (
    <ContentBlock
      size={size}
      text={
        <>
          <p className="text-l primaryMain">
            The task flow crystallized the{" "}
            <span className="text-l text-title">design goal</span>: enable
            people with manual impairments to complete questionnaires both{" "}
            <span className="text-l text-title">independently</span> and{" "}
            <span className="text-l text-title">anonymously</span>. Target-group
            participants later echoed this exact privacy barrier:
          </p>
          <blockquote className="case-pullquote">
            "When I am at the doctor's office, my assistants read the medical
            questionnaire to me and then I answer them verbally. I don't like it
            when everyone can hear what I say."
            <cite>Participant with cerebral palsy, Study 2</cite>
          </blockquote>
        </>
      }
    />
  );

  const design_contentblock_1 = (
    <ContentBlock
      size={size}
      headline={<h3>Exploring the solution space</h3>}
      text={
        <p className="text-l primaryMain">
          Among hands-free input modalities, voice supports independence but
          breaks anonymity in shared or assisted settings, whereas{" "}
          <span className="text-l text-title">gaze preserves both</span>. I
          reviewed prior literature on gaze-based interfaces and distilled four
          core requirements to guide the design exploration:
        </p>
      }
      content={
        <CardGroup
          items={requirementCards}
          maxPerRow="two"
          textAlign="left"
        />
      }
    />
  );

  const design_contentblock_2 = (
    <ContentBlock
      size={size}
      headline={<h3>Designing for gaze</h3>}
      text={
        <p className="text-l primaryMain">
          Guided by these requirements, I sketched{" "}
          <span className="text-l text-title">gaze-based interface concepts</span>{" "}
          for Likert items covering both discrete scales and continuous sliders.
          Together with my thesis supervisor, I evaluated the trade-offs and
          selected the four design variants with the highest potential.
        </p>
      }
      content={
        <img
          className="main-content-container"
          src={surveyeIdeation}
          alt="Miro ideation workspace showing sketches and variations for discrete and continuous gaze-based questionnaire controls."
        />
      }
    />
  );

  const design_contentblock_3 = (
    <ContentBlock
      size={size}
      text={
        <p className="text-l primaryMain">
          Next, I mapped the{" "}
          <span className="text-l text-title">states, transitions, and visual feedback</span>{" "}
          for each selected concept. The{" "}
          <span className="text-l text-title">interaction flow</span> below
          illustrates how gaze dwell, confirmation, and revision behave in one
          of the discrete variants.
        </p>
      }
      content={
        <img
          className="main-content-container"
          src={surveyeInteractionFlow}
          alt="State-transition interaction flow for one of the four selected variants, depicting dwell states, transitions, and visual feedback."
        />
      }
    />
  );

  const prototypeVariants = [
    {
      name: "Likert 1",
      desc: "Seven full-column discrete targets combining label and dwell area.",
      img: likert1Img,
      alt: "Likert 1 prototype: seven vertical gaze-sensitive columns spanning the lower half of the screen.",
    },
    {
      name: "Likert 2",
      desc: "Gaze-insensitive inspection row linked visually to large selection circles.",
      img: likert2Img,
      alt: "Likert 2 prototype: top gaze-insensitive inspection row connected by lines to seven large circular gaze targets below.",
    },
    {
      name: "Slider 1",
      desc: "Continuous slider steered by fixating left or right of the current handle.",
      img: slider1Img,
      alt: "Slider 1 prototype: top inspection slider paired with a lower gaze-sensitive area that moves the handle toward the user's fixation.",
    },
    {
      name: "Slider 2",
      desc: "Split left/right directional controls with a lower screen border stop zone.",
      img: slider2Img,
      alt: "Slider 2 prototype: two wide left and right directional buttons controlling a slider with a lower stop zone.",
    },
  ];

  const implementation_contentblock_1 = (
    <ContentBlock
      size={size}
      headline={<h3>A gaze-based web application</h3>}
      text={
        <p className="text-l primaryMain">
          I implemented all four variants (800 ms dwell selection) as a{" "}
          <a
            className="inline-prose-link"
            target="_blank"
            href="https://github.com/catherinekago/surv-eye"
            rel="noreferrer"
          >
            browser-based web prototype
          </a>{" "}
          with Firebase telemetry logging task completion time, slider error,
          and gaze coordinates. For real-time webcam tracking, I integrated{" "}
          <a
            className="inline-prose-link"
            target="_blank"
            href="https://webgazer.cs.brown.edu/"
            rel="noreferrer"
          >
            WebGazer.js
          </a>{" "}
          and added an 8-point smoothing filter to stabilize noisy cursor
          predictions.
        </p>
      }
      content={
        <div className="case-quad-panels">
          {prototypeVariants.map((variant) => (
            <figure key={variant.name} className="case-tri-panel">
              <div className="case-tri-label">
                <strong>{variant.name}</strong>
                <span>{variant.desc}</span>
              </div>
              <img src={variant.img} alt={variant.alt} />
            </figure>
          ))}
        </div>
      }
    />
  );

  const studyOutcomeCards = [
    {
      title: "Study 1: Controlled benchmark (N = 12)",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Twelve manually unrestricted participants compared all four variants.
          Statistical analysis (repeated-measures ANOVA and Friedman tests)
          showed <span className="text-l text-title">Likert 2</span>{" "}
          significantly outperformed the continuous sliders on usability,
          workload, and speed.
        </p>
      ),
    },
    {
      title: "Study 2: Target-group evaluation (N = 4)",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Four adults with motor impairments (via Pfennigparade and MFZ Giesing)
          tested the same prototypes. Two completed all conditions and validated
          Likert 2's flow; two ended early due to fatigue and webcam sensitivity
          to head movement, surfacing a clear hardware boundary.
        </p>
      ),
    },
  ];

  const evaluation_contentblock_1 = (
    <ContentBlock
      size={size}
      headline={<h3>Two-stage mixed-methods evaluation</h3>}
      text={
        <>
          <p className="text-l primaryMain">
            Both studies followed the same{" "}
            <span className="text-l text-title">
              within-subjects Latin-square protocol
            </span>
            , measuring usability (SUS), workload (NASA-TLX), and task
            completion time alongside qualitative interviews clustered into six
            recurring themes.
          </p>
          <CardGroup
            items={studyOutcomeCards}
            maxPerRow="two"
            textAlign="left"
          />
        </>
      }
      content={
        <>
          <img
            className="main-content-container"
            src={surveyeUserstudyFeedback}
            alt="Miro affinity board categorizing qualitative user-study feedback across the four SurvEye variants by recurring usability themes."
          />
          <p className="text-comment">
            Qualitative affinity clustering across all four variants, grouping
            positive feedback, friction points, and user requests into six core
            usability themes.
          </p>
        </>
      }
    />
  );

  const guidelines = [
    {
      num: "01",
      title: "Separate inspection from selection",
      desc: "Provide a gaze-insensitive reading area and time before input triggers.",
    },
    {
      num: "02",
      title: "Minimize saccades",
      desc: "Keep labels close to targets to reduce back-and-forth eye strain.",
    },
    {
      num: "03",
      title: "Keep fixations short",
      desc: "Avoid prolonged dwell times that cause dry eyes and fatigue.",
    },
    {
      num: "04",
      title: "Guide gaze with visual anchors",
      desc: "Connect labels to targets and offer stable focal points.",
    },
    {
      num: "05",
      title: "Avoid unnecessary movement",
      desc: "Limit shifting controls that pull involuntary gaze away.",
    },
    {
      num: "06",
      title: "Balance target size and spacing",
      desc: "Size and space hit areas to absorb webcam tracking noise.",
    },
  ];

  const evaluation_contentblock_2 = (
    <ContentBlock
      size={size}
      headline={<h3>Six design guidelines for gaze questionnaires</h3>}
      text={
        <>
          <p className="text-l primaryMain">
            Synthesizing the quantitative benchmarks, target-group observations,
            and six qualitative themes yielded{" "}
            <span className="text-l text-title">six core design guidelines</span>{" "}
            for gaze-based questionnaires:
          </p>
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
        </>
      }
    />
  );

  const outcome_block = (
    <div className="case-callout-card">
      <div className="case-callout-header">
        <div className="case-callout-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </div>
        <h3>Open-source WebGazer prototype & B.Sc. thesis</h3>
      </div>
      <p className="text-l primaryMain">
        Taking SurvEye end to end from problem framing and gaze-interaction
        prototyping to a 16-participant empirical evaluation laid the foundation
        for my later research on eye tracking, accessibility, and
        gaze-adaptive interfaces. The full JavaScript and WebGazer prototype is
        publicly available on GitHub.
      </p>
      <div className="case-callout-links">
        <a
          className="outlink"
          href="https://github.com/catherinekago/surv-eye"
          target="_blank"
          rel="noreferrer"
        >
          View code on GitHub <span aria-hidden="true">&#8599;</span>
        </a>
      </div>
    </div>
  );

  return (
    <>
      <ProjectHero
        image={SurvEyeHero}
        imageAlt="SurvEye gaze-based questionnaire interface prototype."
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
        content={[discovery_contentblock_1, discovery_contentblock_2]}
      />

      <CaseStudyContent
        color="grey-light"
        section="Design"
        content={[
          design_contentblock_1,
          design_contentblock_2,
          design_contentblock_3,
        ]}
      />

      <CaseStudyContent
        color="white"
        section="Prototype"
        content={[implementation_contentblock_1]}
      />

      <CaseStudyContent
        color="grey-light"
        section="Evaluation"
        content={[evaluation_contentblock_1]}
      />

      <CaseStudyContent
        color="white"
        section="Outcomes"
        content={[evaluation_contentblock_2, outcome_block]}
      />

      <NextProject />
    </>
  );
};

export default SurvEye;
