import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./ProjectTeaser.scss";
import Chip from "../atoms/Chip";
import SurveyeHero from "../../assets/images/surveye_teaser.webp";
import DesignSystem from "../../assets/images/DesignSystem/ds_hero.svg";
import MVP from "../../assets/images/MVP/mvp_teaser.webp";
import CPYouHero from "../../assets/images/CPYou/you_hero.webp";
import GazeHero from "../../assets/images/GazeVisualImpairment/gaze_teaser.webp";
import AITeaser from "../../assets/images/AImatching/AImatching_teaser.webp";

const ProjectTeaser = (props) => {
  const className = "project-teaser-container " + props.teaserType;
  const images = {
    MVP: MVP,
    SurvEye: SurveyeHero,
    DesignSystem: DesignSystem,
    CPYou: CPYouHero,
    GazeVisualImpairment: GazeHero,
    AImatching: AITeaser,
  };

  const [width, setWidth] = React.useState(window.innerWidth);
  const breakpoint = 800;

  useEffect(() => {
    window.addEventListener("resize", () => setWidth(window.innerWidth));
  }, []);

  const textContainer = (
    <div className="project-teaser-text-container">
      <h3>{props.title}</h3>
      <p className="text-l primaryMain">{props.description}</p>
      <div className="chip-row-container">
        {props.locked && (
          <span
            className="lock-chip"
            title="Password protected"
            aria-label="Password protected"
          >
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
            </svg>
          </span>
        )}
        <Chip chipType="chip-primary" label={props.projectType} />

        {props.chips.map((chipLabel) => (
          <Chip key={chipLabel} chipType="chip-secondary" label={chipLabel} />
        ))}
      </div>
      {props.onClick ? (
        <button className="button-medium" onClick={props.onClick}>
          {props.button} <span aria-hidden="true">&#8594;</span>
        </button>
      ) : (
        <Link className="btn-pill button-medium" to={props.link}>
          {props.button} <span aria-hidden="true">&#8594;</span>
        </Link>
      )}
    </div>
  );

  const imageContainer = props.onClick ? (
    <Link className="project-teaser-image" onClick={props.onClick}>
      <img src={images[props.slug]} alt={props.title} loading="lazy" />
    </Link>
  ) : (
    <Link className="project-teaser-image" to={props.link}>
      <img src={images[props.slug]} alt={props.title} loading="lazy" />
    </Link>
  );

  if (props.textPosition === "text-left" && width > breakpoint) {
    return (
      <div className={className}>
        {textContainer}
        {imageContainer}
      </div>
    );
  } else {
    return (
      <div className={className}>
        {imageContainer}
        {textContainer}
      </div>
    );
  }
};
export default ProjectTeaser;
