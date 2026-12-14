import React, { useEffect } from "react";

import { Route, Routes, Link, useLocation } from "react-router-dom";

import "./Navbar.scss";
import About from "../pages/About";
import Landingpage from "../pages/Landingpage";
import Publications from "../pages/Publications";
import Contact from "../pages/Contact";
import Legal from "../pages/Legal";
import SurvEye from "../pages/case-studies/SurvEye";
import DesignSystem from "../pages/case-studies/DesignSystem";
import MVP from "../pages/case-studies/MVP";
import CPYou from "../pages/projects/CPYou";
import GazeVisualImpairment from "../pages/case-studies/GazeVisualImpairment";
import AImatching from "../pages/case-studies/AImatching";

const pageTitles = {
  "/": "Kathrin Schnizer | HCI & UX Researcher",
  "/publications": "Publications | Kathrin Schnizer",
  "/about": "About & CV | Kathrin Schnizer",
  "/contact": "Contact | Kathrin Schnizer",
  "/legal": "Legal & Privacy | Kathrin Schnizer",
  "/AI-matching": "AI-Assisted Data Matching | Kathrin Schnizer",
  "/data-collection": "Supply-Network Data Collection | Kathrin Schnizer",
  "/cp-you": "ClimatePartner YOU | Kathrin Schnizer",
  "/surveye": "SurvEye | Kathrin Schnizer",
  "/gaze-visual-impairment": "Accessible Eye Contact in VR | Kathrin Schnizer",
  "/design-system": "Design System Rework | Kathrin Schnizer",
};

const Navbar = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const title =
      pageTitles[pathname] || "Kathrin Schnizer | HCI & UX Researcher";
    document.title = title;

    let attempts = 0;
    const sendHit = () => {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path: pathname, title });
        if (window.location.search) {
          window.history.replaceState(
            null,
            "",
            window.location.pathname + window.location.hash
          );
        }
        return true;
      }
      return false;
    };

    if (!sendHit()) {
      const timer = setInterval(() => {
        attempts += 1;
        if (sendHit() || attempts >= 15) {
          clearInterval(timer);
        }
      }, 200);
      return () => clearInterval(timer);
    }
  }, [pathname]);
  const styles = {
    // Setting a different color for each route
    // Can also be classes or other custom styling
    color: {
      ["/contact"]: "nav-container light",
      ["/legal"]: "nav-container light",
      ["/design-system"]: "nav-container light",
      ["/surveye"]: "nav-container light",
      ["/data-collection"]: "nav-container light",
      ["/about"]: "nav-container light",
      ["/publications"]: "nav-container light",
      ["/"]: "nav-container light",
      ["/cp-you"]: "nav-container light",
      ["/gaze-visual-impairment"]: "nav-container light",
      ["/AI-matching"]: "nav-container light",
    },
  };

  return (
    <>
      <div class={styles.color[pathname]}>
        <nav>
          <Link id="nav-home" to="/" aria-label="Kathrin Schnizer home">
            <span className="nav-brand-monogram" aria-hidden="true">
              KS
            </span>
            <span className="nav-brand-dot" aria-hidden="true" />
            <span className="nav-brand-name">Kathrin Schnizer</span>
            <span className="nav-brand-role"> / HCI Researcher</span>
          </Link>
          <div id="nav-items-container">
            <Link
              className={`nav-item text-l${
                pathname === "/" ||
                [
                  "/AI-matching",
                  "/data-collection",
                  "/cp-you",
                  "/gaze-visual-impairment",
                  "/surveye",
                  "/design-system",
                ].includes(pathname)
                  ? " active"
                  : ""
              }`}
              to="/"
            >
              Portfolio
            </Link>
            <Link
              className={`nav-item text-l${
                pathname === "/publications" ? " active" : ""
              }`}
              to="/publications"
            >
              Publications
            </Link>
            <Link
              className={`nav-item text-l${
                pathname === "/about" ? " active" : ""
              }`}
              to="/about"
            >
              About & CV
            </Link>
            <Link
              className={`nav-item text-l${
                pathname === "/contact" ? " active" : ""
              }`}
              to="/contact"
            >
              Contact
            </Link>
          </div>
        </nav>
      </div>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/publications" element={<Publications />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="/surveye" element={<SurvEye />} />
        <Route path="/design-system" element={<DesignSystem />} />
        <Route path="/AI-matching" element={<AImatching />} />
        <Route path="/data-collection" element={<MVP />} />
        <Route path="/cp-you" element={<CPYou />} />
        <Route
          path="/gaze-visual-impairment"
          element={<GazeVisualImpairment />}
        />
      </Routes>
    </>
  );
};
export default Navbar;
