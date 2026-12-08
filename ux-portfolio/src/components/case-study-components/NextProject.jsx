import React from "react";
import { Link } from "react-router-dom";
import "./NextProject.scss";

const NextProject = (props) => {
  return (
    <div class="container-dark next-project-container">
      <p class="text-light next-text">
        Next: <span class="text-light text-title">{props.project}</span>
      </p>
      <Link className="btn-pill button-medium" to={props.link}>
        {props.button} <span aria-hidden="true">&#8594;</span>
      </Link>
    </div>
  );
};
export default NextProject;
