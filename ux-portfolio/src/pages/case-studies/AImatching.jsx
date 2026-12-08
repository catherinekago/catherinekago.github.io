import React from "react";
import { useState, useEffect } from "react";
import "./../../style/style.scss";
import "./../../components/case-study-components/CarouselProject.scss";

import AIHero from "../../assets/images/AImatching/AImatching_hero.webp";
import NextProject from "../../components/case-study-components/NextProject";

import ProjectHero from "../../components/project-components/ProjectHero";
import CaseStudyDescription from "../../components/case-study-components/CaseStudyDescription";
import CaseStudyOverview from "../../components/case-study-components/CaseStudyOverview";
import ContentBlock from "../../components/case-study-components/ContentBlock";
import CaseStudyContent from "../../components/case-study-components/CaseStudyContent";
import CardGroup from "../../components/groups/CardGroup";

import UserResearch from "../../assets/images/AImatching/AImatching_research.webp";
import UserFlow from "../../assets/images/AImatching/AImatching_userflow.webp";
import InteractionLevels from "../../assets/images/AImatching/AImatching_interactions.jpg";
import InformationArchitecture from "../../assets/images/AImatching/AImatching_IA.png";
import PoCDesign from "../../assets/images/AImatching/AImatching_PoCDesign.jpg";
import DesignIterations from "../../assets/images/AImatching/AImatching_DesignIterations.jpg";
import DesignOutcome from "../../assets/images/AImatching/AImatching_designoutcome.png";
import ClickHeatmap from "../../assets/images/AImatching/AImatching_heatmap.png";

const AImatching = () => {
  const size = useWindowSize();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Hook
  function useWindowSize() {
    // Initialize state with undefined width/height so server and client renders match
    const [windowSize, setWindowSize] = useState({
      width: undefined,
      height: undefined,
    });
    useEffect(() => {
      // Handler to call on window resize
      function handleResize() {
        // Set window width/height to state
        setWindowSize({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      }
      // Add event listener
      window.addEventListener("resize", handleResize);
      // Call handler right away so state gets updated with initial window size
      handleResize();
      // Remove event listener on cleanup
      return () => window.removeEventListener("resize", handleResize);
    }, []); // Empty array ensures that effect is only run on mount
    return windowSize;
  }

  const roleText = ["Lead UX Researcher & Designer"];
  const toolsText = ["Figma, Dovetail, Miro, DataDog"];
  const durationText = ["Jan 2024 – Jun 2024"];

  const title = "AI-Assisted Data Matching Tool";
  const challenge =
    "In-house customer consultants manually mapped up to 75,000 rows of messy customer data to an internal emission-factor database, a slow and error-prone bottleneck. An engineering Proof of Concept (PoC) showed AI could propose matches automatically, but it lacked a usable workflow, clear confidence cues, and a way to collect corrections to improve model accuracy.";
  const solution =
    "Working with a Product Owner, Domain Expert, Data Scientist, and two engineers, I led four iterative research rounds (4 discovery interviews, a 5-participant IA test, 2 usability testing rounds, and 3 hallway tests) to design an integrated search and matching interface. After rollout, in-house consultants reported cutting database search time by up to 50%, while lightweight thumbs feedback began feeding labeled corrections back into model training.";
  const description = (
    <CaseStudyDescription
      roleText={roleText}
      toolsText={toolsText}
      durationText={durationText}
    />
  );

  const block_1 = (
    <ContentBlock
      size={size}
      headline={<h3>Collecting firsthand insights</h3>}
      alignment="vertical"
      text={
        <p class="text-l primaryMain">
          Joining a cross-functional team (Product Owner, Domain Expert, Data
          Scientist, and two engineers) tasked with evolving the technical PoC,
          I started by running{" "}
          <span class="text-l text-title">four discovery interviews</span> with
          in-house customer consultants to map their existing matching workflow,
          workarounds, and early reactions to the PoC. I synthesized the
          findings in Dovetail and aligned the team around shared user problems
          before designing.
        </p>
      }
      content={
        <img
          class="main-content-container"
          src={UserResearch}
          alt={
            "Two screenshots side by side, one showing the clustered results of the user research, grouped by type of information: customer data, output, and review. The second screenshot shows the insights in which the findings were aggregated, grouped into customer data, pre-processing, output and review."
          }
        />
      }
      imageDescription={
        "A screenshot of the research repository, illustrating the final clustering of the user insights to the left, and the aggregated top-level findings to the right."
      }
      // content={
      // <img
      //   class="img-two-columns"
      //   src={}
      //   alt={
      //     ""
      //   }
      // />
      // }
    />
  );

  const keyConcepts = [
    {
      title: "Messy data",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 3h5v5" />
          <path d="M4 20 21 3" />
          <path d="M21 16v5h-5" />
          <path d="M15 15l6 6" />
          <path d="M4 4l5 5" />
        </svg>
      ),
      text: (
        <p class="text-l text-primary">
          Customer files contain duplicates and vague descriptions that
          consultants have to clean up manually.
        </p>
      ),
    },
    {
      title: "Large datasets",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18" />
          <path d="M3 15h18" />
          <path d="M9 3v18" />
        </svg>
      ),
      text: (
        <p class="text-l text-primary">
          Customer files regularly span thousands of rows that consultants had
          to check and process row by row.
        </p>
      ),
    },
    {
      title: "Rigid, slow database",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 16h14a5 5 0 0 0 5-5V8" />
          <circle cx="10" cy="11" r="5" />
          <circle cx="10" cy="11" r="2" />
          <path d="M19 6l-1.5 2" />
          <path d="M22 6l-1 2" />
        </svg>
      ),
      text: (
        <p class="text-l text-primary">
          The legacy database suffered from long loading times and required
          exact-match queries, slowing down lookups.
        </p>
      ),
    },
    {
      title: "Insufficient accuracy",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      ),
      text: (
        <p class="text-l text-primary">
          The PoC needed more labeled training data to reach reliable accuracy,
          which previously required extra manual effort.
        </p>
      ),
    },
  ];

  const block_2 = (
    <ContentBlock
      size={size}
      headline={<h3>Understanding the journey</h3>}
      alignment="vertical"
      text={
        <p class="text-l primaryMain">
          From the interviews, I mapped a{" "}
          <span class="text-l text-title">
            holistic end-to-end user flow
          </span>{" "}
          documenting consultants' workarounds from raw customer files through
          AI review, giving the team a shared map to prioritize high-impact
          improvements.
        </p>
      }
      content={
        <img
          class="main-content-container"
          src={UserFlow}
          alt={
            "A screenshot of the userflow that was derived from the research, displaying the status quo of the process. It starts with the acquisition of data from the customer, then goes into pre-processing that data. Next up is the section on identifying the best match using either the existing database, the PoC, or external sources, and finishes with the review flow that follows the path of the PoC."
          }
        />
      }
      imageDescription={
        "A screenshot of the overarching user flow that I derived from the user insights. It features the flow from initial customer data to the review process of the AI-tool's suggestions. This served us a visual guidance when prioritizing optimizations and new features to discover."
      }
    />
  );

  const block_3 = (
    <ContentBlock
      size={size}
      headline={<h3>Identifying the pains</h3>}
      alignment="vertical"
      text={
        <p class="text-l primaryMain">
          We derived four distinct pain points that our tool should address:
        </p>
      }
      content={
        <CardGroup items={keyConcepts} textAlign="left" maxPerRow="four" />
      }
    />
  );

  const block_4 = (
    <ContentBlock
      size={size}
      alignment="horizontal"
      wideImage
      text={
        <p class="text-l primaryMain">
          These pain points occurred on two intertwined levels:{" "}
          <span class="text-l text-title">micro interaction</span> (evaluating
          and selecting the best match for a single entry) and{" "}
          <span class="text-l text-title">macro interaction</span> (reviewing
          and correcting bulk suggestions across thousands of rows).
        </p>
      }
      content={
        <img
          class="img-two-columns"
          src={InteractionLevels}
          alt={
            "A visualization explaining the two interaction levels and how they relate to each other: on the micro level, we identified the need to investigate how we might enable consultants to swiftly determine the optimal match for a single data point. This micro interaction was part of the macro interaction, where we needed to focus on how we might support consultants to perform the reviewing and modifying of suggestions for an extensive data set."
          }
        />
      }
      imageDescription={
        "A conceptual draft that visualizes the two types of interactions we needed to consider and how they relate to each other."
      }
    />
  );

  const sd_block_1 = (
    <ContentBlock
      size={size}
      headline={<h3>Defining the information architecture</h3>}
      alignment="horizontal"
      text={
        <p class="text-l primaryMain">
          Because the PoC decoupled bulk matching from{" "}
          <span class="text-l text-title">single-entry search</span> (a frequent
          daily task), I designed three navigation concepts (sections, cards,
          and tabs) and evaluated them in a{" "}
          <span class="text-l text-title">
            five-participant concept test
          </span>
          . Tabs won clearly: defaulting to single search matched daily habits
          while keeping bulk matching visible at all times.
        </p>
      }
      content={
        <img
          class="img-two-columns"
          src={InformationArchitecture}
          alt={
            "An overview of the three information architecture concepts that I tested: section,s tabs and cards to organize the single search and the mass data matching. The sections were found to be overwhelming, and that one could easily miss the second section once the first one was expanded. The cards were found to add an unnecessary step to using the single search feature which is the main, daily usecase for lots of consultants. Finally, the tabs seemed to meet the users' expectations best: being directed to the single search on default matched their workflow, and having both options visible at all times increased comfort and was easier to digest."
          }
        />
      }
      imageDescription={
        "The three wireframes showcase the concepts I tested with five users, featuring their quotes from the testing sessions. It was an easy decision - the tabs were exactly what the users were looking for."
      }
    />
  );

  const sd_block_2 = (
    <ContentBlock
      size={size}
      headline={<h3>Examining the PoC design</h3>}
      alignment="vertical"
      text={
        <p class="text-l primaryMain">
          Auditing the initial single-search PoC surfaced three clear usability
          gaps:{" "}
          <span class="text-l text-title">
            missing AI capability and limitation cues
          </span>
          ,{" "}
          <span class="text-l text-title">no direct actions on results</span>,
          and a{" "}
          <span class="text-l text-title">
            vertical card layout that prevented side-by-side comparison
          </span>{" "}
          within a match group.
        </p>
      }
      content={
        <img
          class="main-content-container"
          src={PoCDesign}
          alt={
            "A screenshot highlighting the current drawbacks of the PoC design. First, it missed information on the capabilities and limitations of the AI tool which might lead to no or incorrect use. Second, the PoC just displayed the suggestions, but did not allow the user to interact with them. Lastly, the layout was not suitable for easy comparison of suggestions, as it focused on the wrong information to compare."
          }
        />
      }
      imageDescription={
        "The screenshot highlights the main challenges of the initial interface design. As the PoC focused on the technical feasibility of the AI-powered matching, the design did not take into account any user need and desired interactions."
      }
    />
  );

  const sd_block_3 = (
    <ContentBlock
      size={size}
      headline={<h3>Iterate and refine</h3>}
      alignment="vertical"
      text={
        <p class="text-l primaryMain">
          I redesigned the results into grouped comparison tables with explicit
          confidence pills and direct row actions, intentionally keeping
          selection human-led rather than auto-applying top matches so
          consultants retained accountability on emission factors. Two rounds of
          usability testing refined the hierarchy, followed by a peer design
          critique and responsive specs handed off directly to frontend
          engineering.
        </p>
      }
      content={
        <img
          class="main-content-container"
          src={DesignIterations}
          alt={
            "A visualization of the three iterations over my design, demonstrating the progress from firstly focusing on layout and information, to later refine the interactions and UI elements."
          }
        />
      }
      imageDescription={
        "Within two weeks I extensively refined and tested the designs following an iterative approach, focusing on the foundation first, and finishing with polishing and tweaking the UI components to provide visual guidance for the user."
      }
    />
  );

  const sd_block_4 = (
    <div className="case-callout-card">
      <div className="case-callout-header">
        <div className="case-callout-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7zm2.85 11.1-.85.6V16h-4v-2.3l-.85-.6A4.997 4.997 0 0 1 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.63-.8 3.16-2.15 4.1z" />
          </svg>
        </div>
        <h3>Turning a research insight into an ML feedback loop</h3>
      </div>
      <p className="text-l primaryMain">
        During usability testing, two consultants offered to{" "}
        <span className="text-l text-title">rate AI suggestions</span> if it
        took minimal effort. Partnering with our data scientist and engineers, I
        added lightweight thumbs-up/down voting to{" "}
        <span className="text-l text-title">capture labeled training data</span>{" "}
        directly inside the search workflow, validated in{" "}
        <span className="text-l text-title">three hallway tests</span> before
        launch.
      </p>
    </div>
  );

  const sd_block_5 = (
    <ContentBlock
      size={size}
      headline={<h3>The final design</h3>}
      alignment="vertical"
      text={
        <p class="text-l primaryMain">
          I finalized the responsive UI specifications, partnered closely with
          our frontend engineer through handoff, and ran final UI acceptance
          before rollout.
        </p>
      }
      content={
        <img
          class="main-content-container"
          src={DesignOutcome}
          alt={
            "A mockup displaying the single search functionality of our AI tool. It demonstrates the integration of the tabs to navigate single search and bulk matching, the search query component, and the results table."
          }
        />
      }
      imageDescription={""}
    />
  );

  const sd_block_6 = (
    <ContentBlock
      size={size}
      headline={<h3>Post-launch validation &amp; impact</h3>}
      alignment="horizontal"
      text={
        <p class="text-l primaryMain">
          Built for workflows spanning customer datasets up to 75,000 rows, the
          redesigned search interface helped in-house consultants report{" "}
          <span class="text-l text-title">
            cutting database search time by up to 50%
          </span>
          . Production DataDog click heatmaps confirmed that users actively
          switched between tabs, acted directly on top recommendations, and
          clicked the thumbs feedback controls to label AI suggestions during
          live work.
        </p>
      }
      content={
        <img
          class="img-two-columns"
          src={ClickHeatmap}
          alt={
            "Anonymized DataDog click heatmap of the shipped AI matching interface, showing strong engagement on the search bar, second tab, result action icons, and thumbs-up/down feedback controls."
          }
        />
      }
      imageDescription={
        "Anonymized DataDog production click heatmap confirming engagement with the search input, tab switch, result actions, and thumbs feedback controls."
      }
    />
  );

  const sd_block_7 = (
    <ContentBlock
      size={size}
      headline={<h3>User feedback</h3>}
      alignment="vertical"
      content={
        <div className="case-quote-grid">
          <div className="case-quote-card">
            <div className="case-quote-header">
              <span className="case-quote-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </span>
              <span className="case-quote-label">Clarity</span>
            </div>
            <p>
              "The tool gives me a{" "}
              <strong className="case-quote-highlight">good overview</strong> of
              suggestions. I immediately know which one to choose."
            </p>
          </div>
          <div className="case-quote-card">
            <div className="case-quote-header">
              <span className="case-quote-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </span>
              <span className="case-quote-label">Ease</span>
            </div>
            <p>
              "With the tool, I can just do{" "}
              <strong className="case-quote-highlight">
                one search to find all similar database entries
              </strong>
              , something I cannot do in the database itself."
            </p>
          </div>
          <div className="case-quote-card">
            <div className="case-quote-header">
              <span className="case-quote-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </span>
              <span className="case-quote-label">Speed</span>
            </div>
            <p>
              "Searching the database with the new tool is so much{" "}
              <strong className="case-quote-highlight">quicker</strong>; it is
              really nice to work with."
            </p>
          </div>
        </div>
      }
    />
  );

  const sd_block_8 = (
    <ContentBlock
      size={size}
      headline={<h3>What came next: Prototyping bulk review</h3>}
      alignment="vertical"
      text={
        <p className="text-l primaryMain">
          Before starting my PhD in June 2024, I extended this work into
          prototypes and early user tests for the{" "}
          <span className="text-l text-title">bulk matching workflow</span>. The
          designs explored{" "}
          <span className="text-l text-title">
            non-destructive duplicate merging
          </span>{" "}
          (preserving the original Excel export structure),{" "}
          <span className="text-l text-title">review triage states</span>{" "}
          (Confirmed, Uncertain, External) so users could{" "}
          <span className="text-l text-title">
            resolve easy rows fast and focus on critical cases
          </span>
          , and inline single-search lookup for alternatives.
        </p>
      }
    />
  );

  return (
    <>
      {/* Hero */}
      <ProjectHero
        image={AIHero}
        imageAlt="A visualization showing the mockup of the AI-based web tool."
      />
      <CaseStudyOverview
        title={title}
        challenge={challenge}
        solution={solution}
        description={description}
      />
      <CaseStudyContent
        color="white"
        section="Understand the target group"
        content={[block_1, block_2, block_3, block_4]}
      />

      <div className="main-background-container container-dark">
        <div className="main-content-container headline-description">
          <h2>Designing the single-query flow</h2>
          <p className="text-xl text-light">
            From PoC audit to human-in-the-loop matching
          </p>
        </div>
      </div>

      <CaseStudyContent
        color="grey-light"
        section="Explore possible solutions"
        content={[sd_block_1, sd_block_2, sd_block_3, sd_block_4]}
      />
      <CaseStudyContent
        color="white"
        section="Outcome"
        content={[sd_block_5]}
      />
      <CaseStudyContent
        color="grey-light"
        section="Impact"
        content={[sd_block_6, sd_block_7, sd_block_8]}
      />
      <NextProject
        project="Supply-Network Data Collection Platform"
        button="View case study"
        link="/data-collection"
      />
    </>
  );
};

export default AImatching;
