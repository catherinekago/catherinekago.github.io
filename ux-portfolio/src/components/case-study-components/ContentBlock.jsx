import React from "react";

const ContentBlock = (props) => {
  const blockAlignment =
    props.alignment === "horizontal"
      ? props.wideImage
        ? "content-horizontal content-horizontal-wide-img"
        : "content-horizontal"
      : "content-vertical";

  const hasVisual = Boolean(props.content || props.imageDescription);
  const imgContent = hasVisual ? (
    <div class="image-container">
      {props.content}
      {props.imageDescription ? (
        <p class="text-comment">{props.imageDescription}</p>
      ) : null}
    </div>
  ) : null;

  return (
    <div class={blockAlignment}>
      {props.imgPos === "left" && props.size.width >= 1000 ? imgContent : null}
      <div class={"content-vertical-small"}>
        {props.headline}
        {props.text}
      </div>
      {props.imgPos !== "left" || props.size.width <= 1000 ? imgContent : null}
      {props.text2}
    </div>
  );
};
export default ContentBlock;
