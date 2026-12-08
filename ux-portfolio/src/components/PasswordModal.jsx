import React, { useState, useRef, useEffect } from "react";
import "./PasswordModal.scss";
import close from "../assets/icons/close.svg";

const PasswordModal = ({ closeModal, passwordChecker }) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isInputFocused, setInputFocused] = useState(false);

  const inputRef = useRef(null);

  useEffect(() => {
    // Focus the input field when the component mounts
    inputRef.current.focus();
  }, []); // Empty dependency array ensures this effect runs only once after initial render

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
    setError("");
  };

  const handleViewProjectClick = () => {
    if (passwordChecker && passwordChecker(password)) {
      return;
    } else {
      setError("Invalid password. Please try again.");
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleViewProjectClick();
    }
  };

  const handleInputFocus = () => {
    setInputFocused(true);
  };

  const handleInputBlur = () => {
    setInputFocused(false);
  };

  return (
    <div className="password-modal-wrapper">
      <div className="password-modal">
        <div className="password-header">
          <img
            className="icon-small"
            src={close}
            onClick={closeModal}
            alt="Close modal"
          />
        </div>
        <div className="password-body">
          <h3 className="primaryMain">Password, please!</h3>
          <div className="password-controls">
            <div className="password-input-container">
              <input
                type="password"
                id="password"
                placeholder="Password"
                value={password}
                onChange={handlePasswordChange}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                onKeyDown={handleKeyPress}
                ref={inputRef}
                style={{
                  borderColor: error
                    ? "#e10101"
                    : isInputFocused
                    ? "#000000"
                    : "#838383",
                }}
              />
              {error && <p className="error-text">{error}</p>}
            </div>
            <button type="button" onClick={handleViewProjectClick}>
              View project
            </button>
          </div>
          <p className="primaryMain text-l">
            <span className="text-l text-title">Don't know the password?</span>
            <br />
            <a
              className="inline-prose-link"
              href="mailto:kathrin.schnizer@gmail.com?subject=Portfolio%20password%20request"
            >
              Email me
            </a>{" "}
            to request it.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PasswordModal;
