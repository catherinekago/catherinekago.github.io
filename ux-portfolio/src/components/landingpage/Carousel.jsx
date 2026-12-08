import React from "react";
import Section from "../atoms/Section";
import "./Carousel.scss";

const DisciplineIcon = ({ discipline }) => {
  if (discipline === "engineering") {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
      </svg>
    );
  }
  if (discipline === "product") {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M21 8c-1.45 0-2.26 1.44-1.93 2.51l-3.55 3.56c-.3-.09-.74-.09-1.04 0l-2.55-2.55C12.27 10.45 11.46 9 10 9c-1.45 0-2.27 1.44-1.93 2.52l-4.56 4.55C2.44 15.74 1 16.55 1 18c0 1.1.9 2 2 2 1.45 0 2.26-1.44 1.93-2.51l4.55-4.56c.3.09.74.09 1.04 0l2.55 2.55C12.73 16.55 13.54 18 15 18c1.45 0 2.27-1.44 1.93-2.52l3.56-3.55c1.07.33 2.51-.48 2.51-1.93 0-1.1-.9-2-2-2z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.38 0 2.5-1.12 2.5-2.5 0-.61-.23-1.2-.64-1.67-.08-.1-.13-.21-.13-.33 0-.28.22-.5.5-.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 8 6.5 8 8 8.67 8 9.5 7.33 11 6.5 11zm3-4C8.67 7 8 6.33 8 5.5S8.67 4 9.5 4s1.5.67 1.5 1.5S10.33 7 9.5 7zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 4 14.5 4s1.5.67 1.5 1.5S15.33 7 14.5 7zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 8 17.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
    </svg>
  );
};

const renderQuote = (quote, highlight) => {
  if (!highlight || !quote.includes(highlight)) {
    return quote;
  }
  const [before, after] = quote.split(highlight);
  return (
    <>
      {before}
      <strong className="testimonial-highlight">{highlight}</strong>
      {after}
    </>
  );
};

const Carousel = () => {
  const testimonials = require("../../content.json").portfolio.testimonials;

  return (
    <div className="main-background-container" id="carousel-container">
      <div className="main-content-container testimonials-wrapper">
        <Section variant="section-dark" text="Working with me" />
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-icon">
                  <DisciplineIcon discipline={testimonial.discipline} />
                </div>
                <div className="testimonial-person">
                  <h4 className="primaryMain">{testimonial.name}</h4>
                  <p className="text-m text-dark">{testimonial.occupation}</p>
                </div>
              </div>
              <p className="text-l primaryMain">
                "{renderQuote(testimonial.quote, testimonial.highlight)}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel;
