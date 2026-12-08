import React, { useState } from "react";

const BeforeAfterSlider = ({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  initialPosition = 46,
}) => {
  const [position, setPosition] = useState(initialPosition);

  return (
    <div className="before-after-slider">
      <img
        className="before-after-img before-after-base"
        src={afterSrc}
        alt={afterAlt}
        draggable={false}
      />
      <img
        className="before-after-img before-after-overlay"
        src={beforeSrc}
        alt={beforeAlt}
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        draggable={false}
      />

      <span
        className="before-after-badge before-after-badge-left"
        style={{ opacity: position > 14 ? 1 : 0 }}
        aria-hidden="true"
      >
        Before
      </span>
      <span
        className="before-after-badge before-after-badge-right"
        style={{ opacity: position < 86 ? 1 : 0 }}
        aria-hidden="true"
      >
        After
      </span>

      <div
        className="before-after-divider"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      >
        <div className="before-after-handle">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 3 12 9 6" />
            <polyline points="15 6 21 12 15 18" />
          </svg>
        </div>
      </div>

      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="before-after-range"
        aria-label="Compare before and after partner dashboard designs"
      />
    </div>
  );
};

export default BeforeAfterSlider;
