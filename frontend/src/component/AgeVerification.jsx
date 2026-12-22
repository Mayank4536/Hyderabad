import React from "react";
import { useLocation } from "react-router-dom";
import { getPageSEO } from "../seo/seoData.js";

const AgeVerification = ({ onVerify }) => {

  const { pathname } = useLocation();
  const page = getPageSEO(pathname);

  // Accept Age Verification
  const handleYes = () => {
    onVerify();
  };

  // Exit Website
  const handleExit = () => {
    window.location.replace("https://www.google.com");
  };

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .age-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;

          display: flex;
          align-items: center;
          justify-content: center;

          padding: 20px;
          overflow-y: auto;

          background: rgba(0, 0, 0, 0.82);

          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);

          animation: ageOverlayFade 0.4s ease;
        }

        .age-overlay *,
        .age-overlay *::before,
        .age-overlay *::after {
          box-sizing: border-box;
        }

        @keyframes ageOverlayFade {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        /* Main Popup */

        .age-popup {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          max-width: 490px;
          margin: auto;
          padding: 42px 36px;

          text-align: center;
          border-radius: 26px;

          background: linear-gradient(
            145deg,
            #191919 0%,
            #101010 45%,
            #080808 100%
          );

          border: 1px solid rgba(212, 175, 55, 0.35);

          box-shadow:
            0 30px 100px rgba(0, 0, 0, 0.85),
            0 0 50px rgba(212, 175, 55, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.06);

          animation: agePopupEntry 0.6s
            cubic-bezier(0.22, 1, 0.36, 1);
        }

        @keyframes agePopupEntry {
          from {
            opacity: 0;
            transform: translateY(35px) scale(0.92);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* Golden Ambient Background */

        .age-popup::before {
          content: "";
          position: absolute;
          top: -180px;
          left: 50%;
          transform: translateX(-50%);

          width: 500px;
          height: 450px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.13),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        .age-popup::after {
          content: "";
          position: absolute;
          bottom: -180px;
          right: -180px;

          width: 350px;
          height: 350px;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.07),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Top Golden Border */

        .age-top-border {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);

          width: 75%;
          height: 2px;

          background: linear-gradient(
            90deg,
            transparent,
            #b8860b,
            #f5d779,
            #b8860b,
            transparent
          );

          box-shadow:
            0 0 18px rgba(212, 175, 55, 0.4);
        }

        /* Website Logo */

        .age-brand {
          display: inline-block;
          margin-bottom: 28px;

          font-size: 32px;
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -1px;

          background: linear-gradient(
            110deg,
            #b98a27,
            #f5d779,
            #fff0b3,
            #d4af37,
            #f5d779
          );

          background-size: 200% auto;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          animation: ageLogoShine 6s linear infinite;
        }

        @keyframes ageLogoShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Age Badge */

        .age-badge-wrapper {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 106px;
          height: 106px;

          margin: 0 auto 26px;
        }

        .age-badge-ring {
          position: absolute;
          inset: 0;

          border-radius: 50%;
          border: 1px dashed rgba(212, 175, 55, 0.45);

          animation: ageRingRotate 25s linear infinite;
        }

        @keyframes ageRingRotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        .age-badge {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 86px;
          height: 86px;
          border-radius: 50%;

          background: linear-gradient(
            145deg,
            rgba(212, 175, 55, 0.18),
            rgba(212, 175, 55, 0.03)
          );

          border: 1.5px solid rgba(245, 215, 121, 0.75);

          box-shadow:
            0 0 30px rgba(212, 175, 55, 0.13),
            inset 0 0 22px rgba(212, 175, 55, 0.08);
        }

        .age-badge-number {
          font-size: 35px;
          font-weight: 800;
          letter-spacing: -1px;
          line-height: 1;

          background: linear-gradient(
            135deg,
            #fff0b3,
            #d4af37
          );

          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Main Heading */

        .age-title {
          margin: 0 0 18px;

          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 32px;
          font-weight: 500;
          line-height: 1.25;
          letter-spacing: -0.5px;
        }

        .age-title-gold {
          color: #f5d779;
        }

        /* Golden Divider */

        .age-divider {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 12px;
          margin-bottom: 25px;
        }

        .age-divider-left {
          width: 75px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .age-divider-right {
          width: 75px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .age-divider-diamond {
          width: 7px;
          height: 7px;

          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 12px rgba(212, 175, 55, 0.55);
        }

        /* Warning Box */

        .age-warning-box {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 10px;
          padding: 14px 16px;
          margin-bottom: 22px;

          border-radius: 12px;

          background: rgba(239, 68, 68, 0.055);
          border: 1px solid rgba(239, 68, 68, 0.2);
        }

        .age-warning-icon {
          flex-shrink: 0;
          color: #f87171;
        }

        .age-warning-text {
          margin: 0;

          color: #f0d6d6;
          font-size: 13px;
          font-weight: 500;
          line-height: 1.65;
          text-align: left;
        }

        .age-warning-highlight {
          color: #ff8585;
          font-weight: 700;
        }

        /* Question */

        .age-question {
          margin: 0 0 28px;

          color: #d1d1d1;
          font-size: 16px;
          font-weight: 400;
          line-height: 1.7;
        }

        .age-question strong {
          color: #f5d779;
          font-weight: 600;
        }

        /* Action Buttons */

        .age-buttons {
          display: flex;
          align-items: stretch;
          justify-content: center;
          gap: 14px;
        }

        .age-button {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          display: inline-flex;
          align-items: center;
          justify-content: center;

          flex: 1;
          gap: 8px;

          min-height: 52px;
          padding: 15px 12px;

          border-radius: 13px;

          font-size: 14px;
          font-weight: 600;
          line-height: 1.4;

          cursor: pointer;

          transition:
            transform 0.3s ease,
            background-color 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }

        /* Yes Button */

        .age-yes-button {
          color: #111111;

          background: linear-gradient(
            120deg,
            #b98a27,
            #f5d779,
            #d4af37
          );

          border: 1px solid rgba(255, 230, 152, 0.75);

          box-shadow:
            0 5px 20px rgba(212, 175, 55, 0.18);
        }

        .age-yes-button::before {
          content: "";
          position: absolute;
          top: 0;
          left: -130%;

          width: 70%;
          height: 100%;

          transform: skewX(-25deg);

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.5),
            transparent
          );

          transition: left 0.7s ease;
          pointer-events: none;
          z-index: -1;
        }

        .age-yes-button:hover::before {
          left: 150%;
        }

        .age-yes-button:hover {
          transform: translateY(-3px);

          box-shadow:
            0 10px 28px rgba(212, 175, 55, 0.32);
        }

        /* Exit Button */

        .age-exit-button {
          color: #fca5a5;

          background: linear-gradient(
            135deg,
            rgba(220, 38, 38, 0.15),
            rgba(220, 38, 38, 0.06)
          );

          border: 1px solid rgba(239, 68, 68, 0.4);
        }

        .age-exit-button:hover {
          color: #ffffff;

          background: #b91c1c;
          border-color: #ef4444;

          transform: translateY(-3px);

          box-shadow:
            0 8px 25px rgba(220, 38, 38, 0.25);
        }

        .age-button:active {
          transform: scale(0.97);
        }

        .age-button:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        /* Bottom Section */

        .age-footer {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 8px;
          margin-top: 26px;
          padding-top: 20px;

          border-top: 1px solid rgba(255, 255, 255, 0.09);

          color: #a3a3a3;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .age-footer svg {
          color: #d4af37;
          flex-shrink: 0;
        }

        /* Mobile Responsive */

        @media (max-width: 520px) {
          .age-overlay {
            padding: 16px;
          }

          .age-popup {
            padding: 32px 22px;
            border-radius: 22px;
          }

          .age-brand {
            font-size: 28px;
            margin-bottom: 24px;
          }

          .age-badge-wrapper {
            width: 94px;
            height: 94px;
            margin-bottom: 22px;
          }

          .age-badge {
            width: 76px;
            height: 76px;
          }

          .age-badge-number {
            font-size: 31px;
          }

          .age-title {
            font-size: 28px;
          }

          .age-warning-box {
            padding: 12px;
          }

          .age-warning-text {
            font-size: 12px;
          }

          .age-question {
            font-size: 15px;
            margin-bottom: 24px;
          }

          .age-buttons {
            gap: 12px;
          }

          .age-button {
            padding: 14px 10px;
            font-size: 13px;
            min-height: 50px;
          }

          .age-footer {
            font-size: 10px;
            letter-spacing: 1px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 390px) {
          .age-popup {
            padding: 28px 18px;
          }

          .age-title {
            font-size: 25px;
          }

          .age-buttons {
            flex-direction: column;
          }

          .age-button {
            width: 100%;
            font-size: 14px;
          }

          .age-divider-left,
          .age-divider-right {
            width: 55px;
          }
        }

        /* Small Height Screens */

        @media (max-height: 650px) {
          .age-overlay {
            align-items: flex-start;
          }

          .age-popup {
            padding-top: 24px;
            padding-bottom: 24px;
          }

          .age-brand {
            margin-bottom: 18px;
          }

          .age-badge-wrapper {
            width: 80px;
            height: 80px;
            margin-bottom: 16px;
          }

          .age-badge {
            width: 64px;
            height: 64px;
          }

          .age-badge-number {
            font-size: 27px;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .age-overlay,
          .age-overlay *,
          .age-overlay *::before,
          .age-overlay *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Main Overlay */}

      <div className="age-overlay">
        {/* Premium Popup */}

        <div
          className="age-popup"
          role="dialog"
          aria-modal="true"
          aria-labelledby="age-title"
          aria-describedby="age-warning age-question"
        >
          {/* Golden Top Border */}

          <div className="age-top-border"></div>

          {page && (
            <header style={{position:"relative",zIndex:2,marginBottom:16}}>
              <h1 style={{fontSize:22,lineHeight:1.25,color:"#f6d588",marginBottom:8}}>{page.heading}</h1>
              <p style={{fontSize:14,lineHeight:1.5,color:"#eee"}}>{page.description}</p>
            </header>
          )}

          {/* Website Brand */}

          <div className="age-brand">4uescort</div>

          {/* Premium 18+ Badge */}

          <div className="age-badge-wrapper">
            <div className="age-badge-ring"></div>

            <div className="age-badge">
              <span className="age-badge-number">18+</span>
            </div>
          </div>

          {/* Main Heading */}

          <h2 id="age-title" className="age-title">
            Age <span className="age-title-gold">Verification</span>
          </h2>

          {/* Golden Divider */}

          <div className="age-divider" aria-hidden="true">
            <div className="age-divider-left"></div>

            <div className="age-divider-diamond"></div>

            <div className="age-divider-right"></div>
          </div>

          {/* Original Warning Message */}

          <div className="age-warning-box">
            <svg
              className="age-warning-icon"
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path
                d="M10.29 3.86L1.82 18a2 2 0 0 0
                1.71 3h16.94a2 2 0 0 0
                1.71-3L13.71 3.86a2 2 0 0
                0-3.42 0z"
              />

              <path d="M12 9v4" />

              <path d="M12 17h.01" />
            </svg>

            <p id="age-warning" className="age-warning-text">
              <span className="age-warning-highlight">WARNING:</span> This
              Website Contains Explicit Adult Content.
            </p>
          </div>

          {/* Original Age Question */}

          <p id="age-question" className="age-question">
            Are you above <strong>18 years old</strong> to enter this website?
          </p>

          {/* Action Buttons */}

          <div className="age-buttons">
            {/* Yes Button */}

            <button
              type="button"
              onClick={handleYes}
              className="age-button age-yes-button"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>

              <span>Yes, I'm above 18</span>
            </button>

            {/* Exit Button */}

            <button
              type="button"
              onClick={handleExit}
              className="age-button age-exit-button"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>

              <span>No, Exit</span>
            </button>
          </div>

          {page && (
            <nav aria-label="Directory" style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"10px 16px",marginTop:22,position:"relative",zIndex:2}}>
              {page.links.map(([url,label]) => (
                <a key={url} href={url} style={{color:"#f6d588",fontSize:14,textDecoration:"underline",padding:"4px 0"}}>{label}</a>
              ))}
            </nav>
          )}
          {/* Bottom Information */}

          <div className="age-footer">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />

              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>

            <span>Restricted to Adults Only</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default AgeVerification;
