import React, { useState, useEffect } from "react";
import "./../../style/style.scss";
import ProjectHero from "../../components/project-components/ProjectHero";
import CaseStudyOverview from "../../components/case-study-components/CaseStudyOverview";
import CaseStudyDescription from "../../components/case-study-components/CaseStudyDescription";
import ContentBlock from "../../components/case-study-components/ContentBlock";
import CaseStudyContent from "../../components/case-study-components/CaseStudyContent";
import NextProject from "../../components/case-study-components/NextProject";
import BeforeAfterSlider from "../../components/case-study-components/BeforeAfterSlider";
import CardGroup from "../../components/groups/CardGroup";

import mvp_hero from "../../assets/images/MVP/mvp_hero.webp";
import mvp_discovery_personas from "../../assets/images/MVP/mvp_discovery_personas.svg";
import mvp_design_userflow from "../../assets/images/MVP/mvp_design_flow.webp";
import mvp_partner_product from "../../assets/images/MVP/mvp_partner_product.png";
import mvp_customer_product from "../../assets/images/MVP/mvp_customer_product.png";
import mvp_partner_before_main from "../../assets/images/MVP/mvp_partner_before_main.png";
import mvp_partner_refined_main from "../../assets/images/MVP/mvp_partner_refined_main.png";

const MVP = () => {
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

  const roleText = ["UX Researcher & Designer (team & solo)"];
  const toolsText = ["Figma, Dovetail, Miro"];
  const durationText = ["Oct 2021 – Dec 2023", "(26 months)"];

  const title = "Supply-Network Data Collection Platform";
  const challenge =
    "Enterprise companies rely on firsthand data from their partner organizations for strategic reporting, yet partners often do not know where to start, how to gather the required figures, or how to juggle competing spreadsheets and platforms across customers.";
  const solution =
    "We created a scalable, two-sided platform for major German and UK retailers and their global supply networks that streamlines recurring data sharing between partner organizations and multiple companies, pairing guided input with automated data-quality recommendations.";
  const description = (
    <CaseStudyDescription
      roleText={roleText}
      toolsText={toolsText}
      durationText={durationText}
    />
  );

  const personas = [
    {
      title: "Consultants",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Needed a standardized process that cuts down the manual administrative
          work of collecting partner data on behalf of enterprise customers.
        </p>
      ),
    },
    {
      title: "Retail customers",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
          <line x1="9" y1="22" x2="9" y2="18" />
          <line x1="15" y1="22" x2="15" y2="18" />
          <line x1="9" y1="6" x2="9.01" y2="6" />
          <line x1="15" y1="6" x2="15.01" y2="6" />
          <line x1="9" y1="10" x2="9.01" y2="10" />
          <line x1="15" y1="10" x2="15.01" y2="10" />
          <line x1="9" y1="14" x2="9.01" y2="14" />
          <line x1="15" y1="14" x2="15.01" y2="14" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Needed reliable access to firsthand data across their supply networks
          to track progress and make strategic decisions.
        </p>
      ),
    },
    {
      title: "Partner organizations",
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
          Needed a low-friction way to fulfill recurring customer data requests
          and maintain commercial partnerships.
        </p>
      ),
    },
  ];

  const discovery_contentblock_1 = (
    <ContentBlock
      size={size}
      headline={<h3>Stakeholder interviews & unmet needs</h3>}
      text={
        <p className="text-l primaryMain">
          We conducted{" "}
          <span className="text-l text-title">persona interviews</span> with all
          three stakeholder groups to uncover the{" "}
          <span className="text-l text-title">primary unmet needs</span> our
          two-sided platform had to address:
        </p>
      }
      content={
        <CardGroup items={personas} textAlign="left" maxPerRow="three" />
      }
    />
  );

  const discovery_contentblock_2 = (
    <ContentBlock
      imgType="confidential"
      size={size}
      headline={<h3>Personas & empathy maps</h3>}
      text={
        <p className="text-l primaryMain">
          From the interviews and usability sessions, I extracted the key
          insights in Dovetail, created the{" "}
          <span className="text-l text-title">personas</span>, and built{" "}
          <span className="text-l text-title">empathy maps</span> jointly with
          the team to align product, engineering, and consulting around all
          three perspectives.
        </p>
      }
      content={
        <img
          className="main-content-container"
          src={mvp_discovery_personas}
          alt="Stacked stakeholder personas and an empathy map covering say, think, do, and feel quadrants, anonymized with placeholder labels."
        />
      }
      imageDescription="Aggregated persona and empathy-map synthesis used to keep all three stakeholder groups aligned across the design process."
    />
  );

  const design_contentblock_1 = (
    <ContentBlock
      imgType="confidential"
      size={size}
      headline={<h3>Mapping the two-sided user flow</h3>}
      text={
        <p className="text-l text-primary">
          We mapped interlocking{" "}
          <span className="text-l text-title text-primary">user flows</span> for
          both customers and partner organizations, then gathered early feedback
          from internal consultants.
        </p>
      }
      content={
        <img
          className="main-content-container"
          src={mvp_design_userflow}
          alt="Combined customer and partner organization user flows showing where customer invitations trigger partner onboarding and reporting steps, anonymized for confidentiality."
        />
      }
      imageDescription="High-level two-sided flow connecting customer invitation and data-management steps with partner onboarding and submission."
    />
  );

  const keyConcepts = [
    {
      title: "Onboarding",
      badges: [{ label: "Customer", tone: "customer" }],
      text: (
        <p className="text-l text-primary">
          Letting customers invite their partner organizations directly into the
          platform.
        </p>
      ),
    },
    {
      title: "Progress tracking",
      badges: [{ label: "Customer", tone: "customer" }],
      text: (
        <p className="text-l text-primary">
          Giving customers a live overview of invitation status and submitted
          partner data.
        </p>
      ),
    },
    {
      title: "Recurrence",
      badges: [
        { label: "Customer", tone: "customer" },
        { label: "Partner", tone: "partner" },
      ],
      text: (
        <p className="text-l text-primary">
          Supporting annual data collection cycles without forcing partners to
          start from scratch each year.
        </p>
      ),
    },
    {
      title: "Registration",
      badges: [{ label: "Partner", tone: "partner" }],
      text: (
        <p className="text-l text-primary">
          Streamlining self-service account setup for invited partner
          organizations.
        </p>
      ),
    },
    {
      title: "Guided data entry",
      badges: [{ label: "Partner", tone: "partner" }],
      text: (
        <p className="text-l text-primary">
          Structured forms tailored to collect consistent figures from partners
          at varying levels of expertise.
        </p>
      ),
    },
    {
      title: "Embedded knowledge",
      badges: [{ label: "Partner", tone: "partner" }],
      text: (
        <p className="text-l text-primary">
          Integrating short videos and recommendations to scale consultants'
          domain knowledge inside the UI.
        </p>
      ),
    },
  ];

  const design_contentblock_2 = (
    <ContentBlock
      size={size}
      headline={<h3>Core platform capabilities</h3>}
      text={
        <p className="text-l primaryMain">
          Grounded in stakeholder feedback, our ideation centered on six{" "}
          <span className="text-l text-title text-primary">key concepts</span>{" "}
          spanning both sides of the platform:
        </p>
      }
      content={
        <CardGroup items={keyConcepts} textAlign="left" maxPerRow="three" />
      }
    />
  );

  const design_contentblock_3 = (
    <ContentBlock
      size={size}
      headline={<h3>Interactive prototyping, customer trial & real-data check</h3>}
      text={
        <p className="text-l text-primary">
          Iterating alongside a senior designer, I turned static screens into{" "}
          <span className="text-l text-title text-primary">
            interactive Figma prototypes with full state transitions
          </span>
          . We tested the end-to-end flow in a holistic trial with a retail
          customer and three of their partner organizations, and stress-tested
          our data model against{" "}
          <span className="text-l text-title text-primary">
            20+ real partner datasets
          </span>{" "}
          before finalizing the MVP.
        </p>
      }
    />
  );

  const delivery_contentblock = (
    <ContentBlock
      size={size}
      headline={<h3>Two-sided platform dashboards</h3>}
      text={
        <p className="text-l text-primary">
          I finalized the UI designs,{" "}
          <span className="text-l text-title text-primary">
            responsive breakpoints, documentation, and engineering handoff
            artifacts
          </span>
          . Both interfaces shipped side by side (slightly modified below for
          confidentiality):
        </p>
      }
      content={
        <div className="case-quad-panels">
          <figure className="case-tri-panel">
            <div className="case-tri-label">
              <strong>
                <span className="case-inline-role-tag customer">Customer</span>{" "}
                dashboard
              </strong>
              <span>
                Invite partner organizations, monitor submission status in real
                time, and analyze supply-network data.
              </span>
            </div>
            <img
              src={mvp_customer_product}
              alt="Final anonymized customer dashboard showing partner invitation counts, submission progress by category, and a searchable partner status table."
            />
          </figure>
          <figure className="case-tri-panel">
            <div className="case-tri-label">
              <strong>
                <span className="case-inline-role-tag partner">Partner</span>{" "}
                organization dashboard
              </strong>
              <span>
                Register, submit recurring figures with guided help, track
                completion, and benchmark against peers.
              </span>
            </div>
            <img
              src={mvp_partner_product}
              alt="Final anonymized partner organization dashboard showing guided data-entry cards, status indicators, embedded knowledge videos, and benchmarking charts."
            />
          </figure>
        </div>
      }
    />
  );

  const refinementCards = [
    {
      title: "Clarify the recurring cycle",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <polyline points="21 3 21 9 15 9" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Replaced the linear progress bar with a circular cycle graphic and
          on-demand "Learn why" guidance explaining annual re-entry.
        </p>
      ),
    },
    {
      title: "Support incremental editing",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Replaced view-only published states with direct editing and clear
          checklists showing which sub-fields are still missing.
        </p>
      ),
    },
    {
      title: "Highlight open actions",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Added amber top-border status markers and consistent primary CTA
          placement so required tasks stand out at a glance.
        </p>
      ),
    },
  ];

  const refinement_contentblock = (
    <ContentBlock
      size={size}
      headline={<h3>Iterating the partner dashboard from live feedback</h3>}
      text={
        <p className="text-l text-primary">
          After launch, I led the post-launch trial and iteration alongside{" "}
          <span className="text-l text-title text-primary">
            first-level support
          </span>{" "}
          and{" "}
          <span className="text-l text-title text-primary">key customers</span>.
          Synthesizing live usability and support feedback revealed that
          partners treated submission as a one-off task rather than a{" "}
          <span className="text-l text-title text-primary">
            recurring annual cycle
          </span>
          , leading to three targeted updates on the partner dashboard:
        </p>
      }
      content={
        <div className="case-split-cards-visual">
          <CardGroup items={refinementCards} textAlign="left" />
          <figure className="case-split-visual">
            <BeforeAfterSlider
              beforeSrc={mvp_partner_before_main}
              afterSrc={mvp_partner_refined_main}
              beforeAlt="Original shipped partner dashboard with a linear progress bar and view-only published cards."
              afterAlt="Updated partner dashboard incorporating the circular reporting cycle graphic, editable published data cards with sub-field checklists, amber required-action markers, and consistent primary CTAs."
              initialPosition={46}
            />
            <figcaption className="text-comment">
              Drag the slider to compare the initial MVP (left) against the
              post-launch iteration (right).
            </figcaption>
          </figure>
        </div>
      }
    />
  );

  const impactCards = [
    {
      title: "One-click consultant onboarding",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Reduced consultants' manual setup work to a single action to grant
          each enterprise customer access to the platform.
        </p>
      ),
    },
    {
      title: "1,600+ partners invited",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          As of January 2024, retail customers had invited{" "}
          <span className="text-l text-title">1,600+ partner organizations</span>{" "}
          to submit recurring supply-network data through the platform.
        </p>
      ),
    },
    {
      title: "Enter once, share many",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Partners submit their data once and share it with multiple customers,
          while live usage telemetry helped us tailor guidance to their
          expertise.
        </p>
      ),
    },
  ];

  const impact_contentblock = (
    <ContentBlock
      size={size}
      headline={<h3>Measurable impact across all three groups</h3>}
      content={
        <CardGroup items={impactCards} textAlign="left" maxPerRow="three" />
      }
    />
  );

  return (
    <>
      <ProjectHero
        image={mvp_hero}
        imageAlt="Supply-Network Data Collection Platform showing customer and partner dashboards."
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
        section="Design & validation"
        content={[
          design_contentblock_1,
          design_contentblock_2,
          design_contentblock_3,
        ]}
      />

      <CaseStudyContent
        color="white"
        section="Shipped product"
        content={[delivery_contentblock]}
      />

      <CaseStudyContent
        color="grey-light"
        section="Post-launch iteration"
        content={[refinement_contentblock]}
      />

      <CaseStudyContent
        color="white"
        section="Impact"
        content={[impact_contentblock]}
      />

      <NextProject />
    </>
  );
};

export default MVP;
