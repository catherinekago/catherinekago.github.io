import React from "react";
import "./CardGroup.scss";

const CardGroup = (props) => {
  const gridClass =
    "main-content card-group-container " + (props.maxPerRow || "");
  const cardClass = "card-container " + (props.textAlign || "left");

  return (
    <div className={gridClass}>
      {props.items.map((item, idx) => (
        <div key={idx} className={cardClass}>
          {item.title ? (
            <div className="card-header">
              {item.svg ? (
                <div className="card-icon-badge" aria-hidden="true">
                  {item.svg}
                </div>
              ) : item.icon ? (
                <img className="icon-small" src={item.icon} alt="" />
              ) : null}
              <h4 className="card-title">{item.title}</h4>
            </div>
          ) : item.svg ? (
            <div className="card-icon-badge" aria-hidden="true">
              {item.svg}
            </div>
          ) : item.icon ? (
            <img className="icon-small" src={item.icon} alt="" />
          ) : null}
          <div className="primaryMain item-text">{item.text}</div>
          {item.badges && item.badges.length > 0 && (
            <div className="card-badges">
              {item.badges.map((badge) => (
                <span
                  key={badge.label}
                  className={`card-badge card-badge-${badge.tone}`}
                >
                  {badge.label}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CardGroup;
