import React, { useEffect } from "react";
import "./Legal.scss";

const Legal = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="main-background-container container-white legal-page">
      <div className="main-content-container legal-wrapper">
        <h1>Legal &amp; Privacy</h1>

        <section className="legal-section">
          <div className="legal-section-heading">
            <div className="legal-section-line" aria-hidden="true" />
            <h2 className="legal-section-label">Imprint (Impressum)</h2>
          </div>
          <div className="legal-card">
            <p>
              <strong>Responsible for this website</strong>
            </p>
            <p>
              Kathrin Schnizer
              <br />
              Munich, Germany
            </p>
            <p>
              <strong>Contact:</strong>{" "}
              <a
                className="inline-prose-link"
                href="mailto:kathrin.schnizer@gmail.com"
              >
                kathrin.schnizer@gmail.com
              </a>
            </p>
          </div>
        </section>

        <section className="legal-section">
          <div className="legal-section-heading">
            <div className="legal-section-line" aria-hidden="true" />
            <h2 className="legal-section-label">Privacy policy (GDPR)</h2>
          </div>
          <div className="legal-card">
            <div className="legal-block">
              <h3>1. Hosting (GitHub Pages)</h3>
              <p>
                This website is hosted on GitHub Pages, provided by GitHub, Inc.
                (88 Colin P Kelly Jr St, San Francisco, CA 94107, USA). When you
                visit this site, GitHub automatically collects standard server
                log files (such as IP address, date and time of access, browser
                type, and operating system) to ensure technical stability and
                security (Art. 6(1)(f) GDPR). Details are available in the{" "}
                <a
                  className="inline-prose-link"
                  href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub Privacy Statement
                </a>
                .
              </p>
            </div>

            <div className="legal-block">
              <h3>2. Self-hosted fonts &amp; privacy-friendly analytics</h3>
              <p>
                All web fonts used on this website are self-hosted locally; no
                requests are made to Google Fonts or other external font CDNs.
                To measure aggregated site interactions (such as page views, CV
                downloads, and protected case-study unlocks), this site uses{" "}
                <a
                  className="inline-prose-link"
                  href="https://www.goatcounter.com/help/privacy"
                  target="_blank"
                  rel="noreferrer"
                >
                  GoatCounter
                </a>
                , a cookieless, privacy-friendly analytics service (Art. 6(1)(f)
                GDPR). GoatCounter does not set cookies, does not store IP
                addresses or personal identifiers, and does not track visitors
                across websites.
              </p>
            </div>

            <div className="legal-block">
              <h3>3. Session storage for protected case studies</h3>
              <p>
                When you enter the password to view protected case studies, a
                single strictly functional flag is stored in your browser's{" "}
                <code>sessionStorage</code> so you do not need to re-enter the
                password during the same tab session. It is deleted
                automatically when you close the tab.
              </p>
            </div>

            <div className="legal-block">
              <h3>4. Contact via email</h3>
              <p>
                If you send an email to{" "}
                <a
                  className="inline-prose-link"
                  href="mailto:kathrin.schnizer@gmail.com"
                >
                  kathrin.schnizer@gmail.com
                </a>
                , your message and contact details are processed solely to
                respond to your inquiry (Art. 6(1)(b) and (f) GDPR) and are not
                shared with third parties.
              </p>
            </div>

            <div className="legal-block">
              <h3>5. Your rights</h3>
              <p>
                Under the GDPR, you have the right to request access to,
                rectification or erasure of, or restriction of processing of
                your personal data, as well as the right to lodge a complaint
                with a data protection supervisory authority.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Legal;
