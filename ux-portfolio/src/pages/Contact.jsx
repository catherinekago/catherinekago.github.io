import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Contact.scss";
import "./../style/style.scss";

const EMAIL = "kathrin.schnizer@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/kathrin-schnizer";
const SCHOLAR_URL =
  "https://scholar.google.com/citations?user=_pvP-rUAAAAJ&hl=en";

const MailIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

const CopyIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
  </svg>
);

const CheckIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const ScholarIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M12 3 1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z" />
  </svg>
);

const Contact = (props) => {
  const isFooter = props.section !== undefined;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isFooter) {
      window.scrollTo(0, 0);
    }
  }, [isFooter]);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(EMAIL).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  if (isFooter) {
    return (
      <footer className="main-background-container container-dark contact-banner">
        <div className="main-content-container contact-banner-inner">
          <div className="contact-banner-left">
            <a className="contact-banner-email" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <p className="contact-banner-meta">
              Kathrin Schnizer · HCI &amp; UX Researcher ·{" "}
              <Link className="contact-banner-legal" to="/legal">
                Legal &amp; Privacy
              </Link>
            </p>
          </div>
          <div className="contact-banner-actions" aria-label="Links">
            <a
              className="contact-banner-icon"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              className="contact-banner-icon"
              href={SCHOLAR_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Google Scholar"
              title="Google Scholar"
            >
              <ScholarIcon />
            </a>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <div className="main-background-container container-white contact-page">
      <div className="main-content-container contact-page-wrapper">
        <div className="contact-page-header">
          <h1>Contact</h1>
          <p className="text-l">
            Want to chat about data visualizations, making sense of noisy human
            behavior, or opportunities in industry research and UX?
          </p>
        </div>

        <div className="contact-cards-grid" aria-label="Ways to reach out">
          <div className="contact-card contact-card-email">
            <a className="contact-card-main" href={`mailto:${EMAIL}`}>
              <span className="contact-card-icon">
                <MailIcon />
              </span>
              <span className="contact-card-body">
                <span className="contact-card-title">Email</span>
                <span className="contact-card-sub">{EMAIL}</span>
              </span>
            </a>
            <button
              type="button"
              className="contact-copy-btn"
              onClick={handleCopyEmail}
              aria-label={copied ? "Email copied" : "Copy email address"}
              title={copied ? "Copied!" : "Copy email"}
            >
              {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
            </button>
          </div>

          <a
            className="contact-card"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-card-icon">
              <LinkedInIcon />
            </span>
            <span className="contact-card-body">
              <span className="contact-card-title">
                LinkedIn <span aria-hidden="true">&#8599;</span>
              </span>
              <span className="contact-card-sub">Connect &amp; message</span>
            </span>
          </a>

          <a
            className="contact-card"
            href={SCHOLAR_URL}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-card-icon">
              <ScholarIcon />
            </span>
            <span className="contact-card-body">
              <span className="contact-card-title">
                Google Scholar <span aria-hidden="true">&#8599;</span>
              </span>
              <span className="contact-card-sub">Publications</span>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
