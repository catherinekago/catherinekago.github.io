import React from "react";
import "./ProjectFooter.scss";

const ProjectFooter = () => {
  return (
    <div className="main-background-container container-dark project-footer">
      <div className="main-content-container project-footer-inner">
        <p>This site is carefully and soulfully hand-crafted.</p>
        <p>
          Illustrations courtesy of{" "}
          <a
            className="inline-link"
            href="https://www.freepik.com/"
            target="_blank"
            rel="noreferrer"
          >
            Freepik
          </a>{" "}
          and{" "}
          <a
            className="inline-link"
            href="https://storyset.com/"
            target="_blank"
            rel="noreferrer"
          >
            Storyset
          </a>
          .
        </p>
      </div>
    </div>
  );
};

export default ProjectFooter;
