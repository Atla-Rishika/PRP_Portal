import React from "react";
import "./LoginPage.css";
import backArrowIcon from "./assets/back-arrow.png";

const LoginPage = () => {
  return (
    <div className="training-coordinator">
      <div className="training-coordinator-tab-label">training coordinator</div>

      <div className="training-coordinator-frame">
        {/* Header - TopNavBar */}
        <div className="header-topnavbar">
          <div className="nav">
            <div className="nav-brand-container">
              <div className="nav-brand-text">EduHire</div>
            </div>
            <div className="nav-links-container">
              <div className="nav-support-link">Support</div>
              <div className="nav-helpcenter-link-margin">
                <button className="nav-helpcenter-link" type="button">
                  Help Center
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* MainContent */}
        <div className="maincontent">
          {/* Nav - BackButton -> Link */}
          <button className="nav-backbutton" type="button">
            <div className="nav-backbutton-svg">
              <img
                className="nav-backbutton-vector"
                src={backArrowIcon}
                alt="Back"
              />
            </div>
            <div className="nav-backbutton-text">Back</div>
          </button>

          <div className="headersection">
            <div className="heading-1">Training Coordinator</div>
            <div className="headersection-container">
              Enter your credentials to access the portal.
            </div>
          </div>

          <div className="loginform">
            <div className="university-email-field">
              <div className="label-loginid">Log in ID</div>
              <div className="input-loginid">
                <div className="input-container-loginid">
                  <input
                    className="input-container-loginid-field"
                    type="text"
                    id="loginId"
                    name="loginId"
                    placeholder="name@university.edu"
                  />
                </div>
              </div>
            </div>

            <div className="password-field">
              <div className="label-password">Password</div>
              <div className="input-password">
                <div className="input-container-password">
                  <input
                    className="input-container-password-field"
                    type="password"
                    id="password"
                    name="password"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <div className="sign-in-button">
              <div className="button-shadow">
                <button className="button-shadow-btn" type="submit">
                  Sign In
                </button>
              </div>
            </div>
          </div>

          <div className="footerlinks">
            <div className="footerlinks-forgot-link">Forgot Password?</div>
            <div className="footerlinks-request-link">Request Access</div>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <div className="footer-container">
            <div className="footer-copyright-container">
              <div className="footer-copyright-text">
                © 2026 Placement Platform. All rights reserved.
              </div>
            </div>
            <div className="footer-links-container">
              <div className="footer-privacy-link">Privacy Policy</div>
              <div className="footer-terms-link-margin">
                <div className="footer-terms-link">Terms of Service</div>
              </div>
              <div className="footer-cookie-link-margin">
                <div className="footer-cookie-link">Cookie Policy</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
