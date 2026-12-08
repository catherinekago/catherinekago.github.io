import React, { useState, useEffect } from "react";
import "./../../style/style.scss";
import "./../../components/case-study-components/CarouselProject.scss";

import CPYouHero from "../../assets/images/CPYou/you_hero.webp";
import NextProject from "../../components/case-study-components/NextProject";
import you_personas from "../../assets/images/CPYou/you_personas.png";
import you_brand from "../../assets/images/CPYou/you_brand.webp";
import you_feature_1 from "../../assets/images/CPYou/you_feature_1.png";
import you_feature_2 from "../../assets/images/CPYou/you_feature_2.png";
import you_feature_3 from "../../assets/images/CPYou/you_feature_3.png";
import you_feature_4 from "../../assets/images/CPYou/you_feature_4.png";
import you_potential_1 from "../../assets/images/CPYou/you_potential_1.png";
import you_potential_2 from "../../assets/images/CPYou/you_potential_2.png";
import you_potential_3 from "../../assets/images/CPYou/you_potential_3.png";

import ProjectHero from "../../components/project-components/ProjectHero";
import CaseStudyDescription from "../../components/case-study-components/CaseStudyDescription";
import CaseStudyOverview from "../../components/case-study-components/CaseStudyOverview";
import ContentBlock from "../../components/case-study-components/ContentBlock";
import CaseStudyContent from "../../components/case-study-components/CaseStudyContent";
import CardGroup from "../../components/groups/CardGroup";

const CPYou = () => {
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

  const roleText = ["UX Researcher & Designer (team of 2)"];
  const toolsText = ["Figma, Dovetail, Miro"];
  const durationText = ["Jun 2020 – Dec 2021", "(19 months)"];

  const title = "ClimatePartner YOU";
  const challenge =
    "Engaging in climate action starts with understanding how everyday habits affect emissions. Yet existing calculators felt dense and discouraging, leaving people unsure how to estimate their footprint or whether individual choices actually matter.";
  const solution =
    "We researched, designed, and publicly launched a mobile-first responsive web calculator grounded in 30+ persona interviews and roughly 30 usability tests. By replacing exact technical inputs with approachable proxy estimations and motivating framing, it made climate action accessible across varying levels of prior knowledge (later sunset during a company restructuring and rebrand).";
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
      alignment="horizontal"
      headline={<h3>User interviews & six personas</h3>}
      text={
        <p className="text-l primaryMain">
          We interviewed{" "}
          <span className="text-l text-title">30+ potential users</span> and
          synthesized <span className="text-l text-title">six personas</span>{" "}
          spanning different levels of climate knowledge, motivation, and
          available time. Across every group, one shared need stood out:{" "}
          <span className="text-l text-title">
            understanding how everyday lifestyle choices contribute to emissions
          </span>
          .
        </p>
      }
      content={
        <img
          className="img-two-columns"
          src={you_personas}
          alt="Stacked abstract persona cards showing each user group's climate knowledge, motivation, and available time."
        />
      }
    />
  );

  const block_2 = (
    <ContentBlock
      size={size}
      alignment="vertical"
      headline={<h3>Moving from guilt to motivating clarity</h3>}
      text={
        <p className="text-l primaryMain">
          Participants valued peace of mind, community, and credibility, yet{" "}
          <span className="text-l text-title">
            doubted whether individual actions could make a meaningful
            difference
          </span>
          . Moving away from doomsday framing, we shaped a{" "}
          <span className="text-l text-title">
            clear, playful, and empowering brand voice
          </span>{" "}
          centered on approachable personal action.
        </p>
      }
      content={
        <img
          className="main-content-container"
          src={you_brand}
          alt="Brand collage combining bold colors, playful geometric patterns, approachable graphics, and direct messaging."
        />
      }
      imageDescription="Brand system combining bold colors, playful patterns, and direct statements to reframe climate action."
    />
  );

  const featureContent = [
    {
      title: <p className="text-l text-title primaryMain">Consider effort</p>,
      desc: "Choose a 3-minute quick estimate or a 10-minute deep dive.",
      imgSource: you_feature_1,
      alt: "Calculator screen letting users choose between a 3-minute quick calculation and a 10-minute detailed calculation.",
    },
    {
      title: <p className="text-l text-title primaryMain">Easy estimations</p>,
      desc: "Approximate habits with relatable cues instead of exact figures.",
      imgSource: you_feature_2,
      alt: "Calculator screen allowing users to enter diet habits using simple visual estimations.",
    },
    {
      title: <p className="text-l text-title primaryMain">Show impact</p>,
      desc: "Break total emissions down clearly by lifestyle category.",
      imgSource: you_feature_3,
      alt: "Results overview breaking down a user's carbon footprint by lifestyle category.",
    },
    {
      title: <p className="text-l text-title primaryMain">Educate</p>,
      desc: "Put personal emissions in context against global averages.",
      imgSource: you_feature_4,
      alt: "Comparison screen contrasting an individual's footprint with the global average.",
    },
  ];

  const featureItems = featureContent.map((item, index) => (
    <div key={index} className="project-carousel-item-container you-yellow">
      <div className="carousel-project-header">
        <div className="carousel-project-item-number you-red">
          <p className="text-l text-title text-white">{index + 1}</p>
        </div>
        {item.title}
        {item.desc && <p className="carousel-project-desc">{item.desc}</p>}
      </div>
      <img
        className="carousel-project-image"
        src={item.imgSource}
        alt={item.alt}
      />
    </div>
  ));

  const block_3 = (
    <ContentBlock
      size={size}
      alignment="vertical"
      headline={<h3>Four key steps of the calculator flow</h3>}
      text={
        <p className="text-l primaryMain">
          Usability testing revealed two distinct needs: while informed, engaged
          users wanted accurate, granular calculations, many others wanted to
          act but had no clue about their exact figures. To serve both, we
          paired a{" "}
          <span className="text-l text-title">
            3-minute vs. 10-minute effort choice
          </span>{" "}
          with{" "}
          <span className="text-l text-title">guided proxy estimations</span>{" "}
          (such as apartment square meters and heating system type), shaping{" "}
          <span className="text-l text-title">
            four overarching steps of the calculator experience
          </span>
          :
        </p>
      }
      content={
        <div className="project-feature-grid cols-4">{featureItems}</div>
      }
    />
  );

  const potentialContent = [
    {
      title: (
        <p className="text-l text-title primaryMain centered">
          Individual <br /> reduction plans
        </p>
      ),
      quote:
        '"How would a specific lifestyle change impact my emissions? Where should I start?"',
      imgSource: you_potential_1,
      alt: "Wireframe for personalized reduction plans letting users compare the impact of specific lifestyle measures.",
    },
    {
      title: (
        <p className="text-l text-title primaryMain centered">
          Handle <br /> unavoidable emissions
        </p>
      ),
      quote:
        '"What if I cannot reduce my emissions further, but want to take action?"',
      imgSource: you_potential_2,
      alt: "Wireframe showing how users could explore climate impact projects to balance unavoidable emissions.",
    },
    {
      title: (
        <p className="text-l text-title primaryMain centered">
          Track <br /> your progress
        </p>
      ),
      quote:
        '"I want to track my progress and monitor how the actions I take impact my footprint in the long run."',
      imgSource: you_potential_3,
      alt: "Wireframe showing longitudinal progress tracking as users log emissions and reduction measures over time.",
    },
  ];

  const potentialItems = potentialContent.map((item, index) => (
    <div key={index} className="project-carousel-item-container">
      <div className="carousel-project-header">
        <div className="carousel-project-item-number you-red">
          <p className="text-l text-title text-white">{index + 1}</p>
        </div>
        {item.title}
        {item.quote && <p className="carousel-project-quote">{item.quote}</p>}
      </div>
      <img
        className="carousel-project-image"
        src={item.imgSource}
        alt={item.alt}
      />
    </div>
  ));

  const block_4 = (
    <ContentBlock
      size={size}
      alignment="vertical"
      headline={<h3>Opportunities uncovered in usability testing</h3>}
      text={
        <p className="text-l primaryMain">
          Usability tests on our interactive prototypes surfaced{" "}
          <span className="text-l text-title">
            three high-value follow-up directions
          </span>{" "}
          to turn one-off footprint calculations into ongoing, tangible climate
          action:
        </p>
      }
      content={
        <div className="project-feature-grid cols-3">{potentialItems}</div>
      }
    />
  );

  const contributionCards = [
    {
      title: "60+ interviews & usability tests",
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
          Ran 30+ persona interviews and roughly 30 usability tests to validate
          proxy-estimation flows, launch the calculator publicly, and shape
          follow-up roadmap directions.
        </p>
      ),
    },
    {
      title: "Responsive design & handoff",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Owned responsive mobile and desktop layouts, formalized component
          behavior across breakpoints, and documented specifications for
          engineering handoff.
        </p>
      ),
    },
    {
      title: "Atomic Figma design system",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      ),
      text: (
        <p className="text-l text-primary">
          Built a standalone design system from scratch (atoms, molecules, and
          organisms) that streamlined developer documentation and enabled a
          rapid rebrand.
        </p>
      ),
    },
  ];

  const contributions_block = (
    <ContentBlock
      size={size}
      headline={<h3>Research, responsive UI & design system ownership</h3>}
      content={
        <CardGroup
          items={contributionCards}
          textAlign="left"
          maxPerRow="three"
        />
      }
    />
  );

  return (
    <>
      <ProjectHero
        image={CPYouHero}
        imageAlt="ClimatePartner YOU mobile carbon footprint calculator screens."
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
        content={[block_1]}
      />

      <CaseStudyContent
        color="grey-light"
        section="Brand & tone"
        content={[block_2]}
      />

      <CaseStudyContent
        color="white"
        section="Calculator experience"
        content={[block_3]}
      />

      <CaseStudyContent
        color="grey-light"
        section="Future opportunities"
        content={[block_4]}
      />

      <CaseStudyContent
        color="white"
        section="Key contributions"
        content={[contributions_block]}
      />

      <NextProject />
    </>
  );
};

export default CPYou;
