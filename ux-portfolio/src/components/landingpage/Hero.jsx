import React from "react";
import "./Hero.scss";
import ScrollIntoView from "react-scroll-into-view";
import portrait from "../../assets/images/portrait.svg";

const Hero = (props) => {
  return (
    <>
      <div class="main-background-container container-white">
        <div id="home-hero-container" class="main-content-container">
          {props.width < 600 ? (
            <img
              class="illustration-section responsive-img-top"
              src={portrait}
              alt="Portrait of Kathrin Schnizer, the creator of this portfolio."
            />
          ) : null}
          <div id="hero-text-container">
            <h1>Hi, I'm Kathrin.</h1>
            <p className="text-xl">
              HCI PhD candidate at LMU Munich researching{" "}
              <span className="text-xl text-title">
                how people read data visualizations
              </span>{" "}
              through eye tracking, EEG, and statistical modeling. Previously, I
              spent four years running user research and designing{" "}
              <span className="text-xl text-title">
                AI and enterprise tools
              </span>
              .
            </p>
            <div className="hero-jump-links">
              <ScrollIntoView behavior="smooth" selector="#research-section">
                <button type="button" className="jump-link">
                  Research projects <span aria-hidden="true">&#8595;</span>
                </button>
              </ScrollIntoView>
              <ScrollIntoView
                behavior="smooth"
                selector="#portfolio-main-container"
              >
                <button type="button" className="jump-link">
                  UX case studies <span aria-hidden="true">&#8595;</span>
                </button>
              </ScrollIntoView>
            </div>
          </div>
          {props.width > 600 ? (
            <img
              class="illustration-section responsive-img-top"
              src={portrait}
              alt="Portrait of Kathrin Schnizer, the creator of this portfolio."
            />
          ) : null}
        </div>
      </div>
    </>
  );
};
export default Hero;
