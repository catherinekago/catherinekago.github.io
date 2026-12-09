import React from "react";
import Hero from "../components/landingpage/Hero";
import ResearchSection from "../components/landingpage/ResearchSection";
import Section from "../components/atoms/Section";
import ProjectTeaser from "../components/landingpage/ProjectTeaser";
import "./Landingpage.scss";
import Contact from "./Contact";
import Carousel from "../components/landingpage/Carousel";
import { useState, useEffect } from "react";
import PasswordModal from "../components/PasswordModal";

const Portfolio = () => {
  let featuredProjects = require("../content.json").portfolio.featuredProjects;

  const size = useWindowSize();
  const [password, setPasswordRequired] = useState(undefined);
  const [securedLink, setSecuredLink] = useState(undefined);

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

  const createOpenPasswordModal = (_project, link, password) => {
    return () => {
      if (sessionStorage.getItem("cp_unlocked") === "true") {
        window.location.href = "#" + link;
        return;
      }

      setPasswordRequired(password);
      setSecuredLink(link);
      document.body.style.overflow = "hidden";
    };
  };

  const closePasswordModal = () => {
    setPasswordRequired(undefined);
    setSecuredLink(undefined);
    document.body.style.overflow = "auto";
  };

  const passwordChecker = (secret) => {
    const result = secret.trim() === password;
    if (result) {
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
      const link = securedLink;
      closePasswordModal();
      window.location.href = "#" + link;
    }

    return result;
  };

  return (
    <>
      <Hero width={size.width} />
      <ResearchSection />
      <div
        id="portfolio-main-container"
        className="main-background-container container-white"
      >
        <div className="main-content-container">
          <Section text="UX case studies" />
          {featuredProjects.map((project, index) => (
            <ProjectTeaser
              key={project.slug}
              teaserType="project-featured"
              textPosition={index % 2 === 0 ? "text-left" : "text-right"}
              title={project.title}
              slug={project.slug}
              description={project.description}
              button={project.button}
              link={project.link}
              componentKey={project.componentKey}
              projectType={project.projectType}
              chips={project.chips}
              locked={Boolean(project.password)}
              onClick={
                project.password
                  ? createOpenPasswordModal(
                      project.title,
                      project.link,
                      project.password
                    )
                  : undefined
              }
            />
          ))}
        </div>
      </div>
      <Carousel />
      <Contact section="true" />

      {/* Glassmorphism overlay */}
      {password && (
        <div
          className="glassmorphism-overlay"
          onClick={closePasswordModal}
        ></div>
      )}

      {/* Password Modal */}
      {password && (
        <PasswordModal
          closeModal={closePasswordModal}
          passwordChecker={passwordChecker}
        />
      )}
    </>
  );
};

export default Portfolio;
