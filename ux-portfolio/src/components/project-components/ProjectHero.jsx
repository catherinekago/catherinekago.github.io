import React from "react";
import "./../../style/style.scss";

const ProjectHero = (props) => {
  if (props.framed) {
    return (
      <div className="project-hero-framed">
        <img src={props.image} alt={props.imageAlt} />
      </div>
    );
  }

  return (
    <img
      class={"img-vertical img-project-hero"}
      src={props.image}
      alt={props.imageAlt}
    />
  );
};
export default ProjectHero;
