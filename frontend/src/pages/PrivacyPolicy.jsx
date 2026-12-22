import React from "react";

const PrivacyPolicy = () => {
  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-privacy {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          min-height: 100vh;

          background: linear-gradient(
            180deg,
            #050505 0%,
            #101010 45%,
            #080808 100%
          );

          color: #ffffff;
        }

        .premium-privacy,
        .premium-privacy *,
        .premium-privacy *::before,
        .premium-privacy *::after {
          box-sizing: border-box;
        }

        /* Golden Ambient Background */

        .premium-privacy::before {
          content: "";
          position: absolute;
          top: -300px;
          left: -250px;

          width: 750px;
          height: 750px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.12),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        .premium-privacy::after {
          content: "";
          position: absolute;
          bottom: -300px;
          right: -250px;

          width: 750px;
          height: 750px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.09),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Premium Header */

        .privacy-premium-header {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          padding: 80px 20px 70px;

          text-align: center;

          background: linear-gradient(
            135deg,
            #080808,
            #1b170e,
            #090909
          );

          border-bottom:
            1px solid rgba(212, 175, 55, 0.25);
        }

        .privacy-premium-header::before {
          content: "";
          position: absolute;
          inset: 0;

          background: radial-gradient(
            ellipse at center,
            rgba(212, 175, 55, 0.09),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Golden Bottom Header Border */

        .privacy-premium-header::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 50%;

          transform: translateX(-50%);

          width: 85%;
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
            0 0 20px rgba(212, 175, 55, 0.25);
        }

        .privacy-header-container {
          position: relative;
          max-width: 1150px;
          margin: 0 auto;

          animation: privacyFadeUp 0.8s ease both;
        }

        @keyframes privacyFadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Premium Shield Icon */

        .privacy-shield-wrapper {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 115px;
          height: 115px;

          margin: 0 auto 28px;
        }

        .privacy-shield-ring {
          position: absolute;
          inset: 0;

          border-radius: 50%;
          border: 1px dashed rgba(212, 175, 55, 0.45);

          animation: privacyRingRotate 28s linear infinite;
        }

        @keyframes privacyRingRotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        .privacy-shield-icon {
          display: flex;
          align-items: center;
          justify-content: center;

          width: 94px;
          height: 94px;
          border-radius: 50%;

          color: #f5d779;

          background: linear-gradient(
            135deg,
            rgba(212, 175, 55, 0.2),
            rgba(212, 175, 55, 0.04)
          );

          border: 1px solid rgba(212, 175, 55, 0.5);

          box-shadow:
            0 0 35px rgba(212, 175, 55, 0.13),
            inset 0 0 25px rgba(212, 175, 55, 0.06);

          transition: all 0.4s ease;
        }

        .privacy-shield-wrapper:hover .privacy-shield-icon {
          transform: scale(1.08);

          box-shadow:
            0 0 40px rgba(212, 175, 55, 0.3);
        }

        /* Main Heading */

        .privacy-main-heading {
          margin: 0;

          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(38px, 5vw, 65px);
          font-weight: 500;
          line-height: 1.25;
          letter-spacing: -1px;
        }

        .privacy-gold-heading {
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

          animation: privacyGoldShine 7s linear infinite;
        }

        @keyframes privacyGoldShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Premium Golden Divider */

        .privacy-premium-divider {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 14px;
          margin: 25px auto;
        }

        .privacy-divider-left {
          width: 120px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .privacy-divider-right {
          width: 120px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .privacy-divider-diamond {
          width: 9px;
          height: 9px;

          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 15px rgba(212, 175, 55, 0.65);
        }

        /* Header Description */

        .privacy-header-description {
          margin: 0 auto;
          max-width: 650px;

          color: #d4d4d4;

          font-size: 17px;
          font-weight: 400;
          line-height: 1.8;
          letter-spacing: 0.3px;
        }

        /* Main Content Container */

        .privacy-main-container {
          position: relative;

          width: 100%;
          max-width: 1150px;

          margin: 0 auto;
          padding: 60px 24px 75px;
        }

        /* Glassmorphism Content Box */

        .privacy-content-box {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          padding: 45px 42px;
          border-radius: 25px;

          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.05),
            rgba(255, 255, 255, 0.015)
          );

          border: 1px solid rgba(212, 175, 55, 0.22);

          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);

          box-shadow:
            0 20px 60px rgba(0, 0, 0, 0.45),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);

          animation: privacyFadeUp 0.9s ease both;
        }

        .privacy-content-box::before {
          content: "";
          position: absolute;
          top: 0;
          left: 10%;

          width: 80%;
          height: 2px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37,
            #f5d779,
            #d4af37,
            transparent
          );

          pointer-events: none;
        }

        /* Introduction */

        .privacy-intro {
          position: relative;

          padding: 25px 28px;
          margin-bottom: 30px;

          border-radius: 16px;

          background: linear-gradient(
            110deg,
            rgba(212, 175, 55, 0.10),
            rgba(212, 175, 55, 0.025)
          );

          border: 1px solid rgba(212, 175, 55, 0.23);
          border-left: 3px solid #d4af37;
        }

        .privacy-intro p {
          margin: 0;

          color: #e5e5e5;
          font-size: 17px;
          line-height: 1.95;
          font-weight: 400;
        }

        /* Individual Policy Sections */

        .privacy-policy-card {
          position: relative;

          margin-bottom: 22px;
          padding: 28px;

          border-radius: 18px;

          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.035),
            rgba(255, 255, 255, 0.01)
          );

          border: 1px solid rgba(255, 255, 255, 0.075);

          transition:
            border-color 0.4s ease,
            box-shadow 0.4s ease,
            background-color 0.4s ease;
        }

        .privacy-policy-card:hover {
          border-color: rgba(212, 175, 55, 0.4);
          background-color: rgba(212, 175, 55, 0.025);

          box-shadow:
            0 10px 30px rgba(0, 0, 0, 0.25);
        }

        .privacy-policy-card:last-child {
          margin-bottom: 0;
        }

        /* Section Heading */

        .privacy-section-heading {
          display: flex;
          align-items: center;
          gap: 16px;

          margin: 0 0 20px;

          color: #f5d779;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 25px;
          font-weight: 500;
          line-height: 1.4;

          overflow-wrap: anywhere;
        }

        /* Premium Section Numbers */

        .privacy-section-number {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;

          width: 46px;
          height: 46px;

          border-radius: 13px;

          color: #f5d779;

          font-family: Georgia, serif;
          font-size: 18px;
          font-weight: 600;

          background: linear-gradient(
            135deg,
            rgba(212, 175, 55, 0.16),
            rgba(212, 175, 55, 0.04)
          );

          border: 1px solid rgba(212, 175, 55, 0.28);

          transition: all 0.35s ease;
        }

        .privacy-policy-card:hover .privacy-section-number {
          color: #111111;

          background: linear-gradient(
            135deg,
            #fff0b3,
            #d4af37
          );

          border-color: #f5d779;

          box-shadow:
            0 5px 18px rgba(212, 175, 55, 0.22);
        }

        /* Paragraph Styling */

        .privacy-policy-card p {
          margin: 0;

          color: #cdcdcd;

          font-size: 16px;
          font-weight: 400;
          line-height: 1.9;
          letter-spacing: 0.15px;

          overflow-wrap: anywhere;
          text-wrap: pretty;
        }

        .premium-privacy strong {
          color: #f5d779;
          font-weight: 600;
        }

        /* Premium List Styling */

        .privacy-policy-list {
          display: flex;
          flex-direction: column;

          gap: 13px;

          margin: 16px 0 0;
          padding: 0;

          list-style: none;
        }

        .privacy-policy-list li {
          position: relative;

          padding-left: 25px;

          color: #cdcdcd;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.85;

          overflow-wrap: anywhere;

          transition: color 0.3s ease;
        }

        .privacy-policy-list li::before {
          content: "";
          position: absolute;

          top: 11px;
          left: 3px;

          width: 7px;
          height: 7px;

          background: #d4af37;

          transform: rotate(45deg);

          box-shadow:
            0 0 9px rgba(212, 175, 55, 0.35);
        }

        .privacy-policy-list li:hover {
          color: #ffffff;
        }

        /* Age Restriction Highlight */

        .privacy-age-card {
          background: linear-gradient(
            135deg,
            rgba(239, 68, 68, 0.07),
            rgba(239, 68, 68, 0.015)
          );

          border-color: rgba(239, 68, 68, 0.23);
        }

        .privacy-age-card:hover {
          border-color: rgba(239, 68, 68, 0.45);
          background-color: rgba(239, 68, 68, 0.035);
        }

        .privacy-age-card .privacy-section-heading {
          color: #fca5a5;
        }

        .privacy-age-card .privacy-section-number {
          color: #fca5a5;

          background: rgba(239, 68, 68, 0.08);

          border-color: rgba(239, 68, 68, 0.3);
        }

        .privacy-age-card:hover .privacy-section-number {
          color: #ffffff;
          background: #b91c1c;
          border-color: #ef4444;

          box-shadow:
            0 5px 18px rgba(239, 68, 68, 0.2);
        }

        /* Support And Contact */

        .privacy-contact-card {
          background: linear-gradient(
            135deg,
            rgba(212, 175, 55, 0.1),
            rgba(212, 175, 55, 0.025)
          );

          border-color: rgba(212, 175, 55, 0.35);
        }

        .privacy-contact-card strong {
          color: #f5d779;
          overflow-wrap: anywhere;
        }

        /* Bottom Decorative Border */

        .privacy-bottom-border {
          width: 100%;
          height: 1px;

          margin-top: 45px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.2),
            rgba(212, 175, 55, 0.65),
            rgba(212, 175, 55, 0.2),
            transparent
          );
        }

        /* Tablet Responsive */

        @media (max-width: 1024px) {
          .privacy-premium-header {
            padding: 65px 20px;
          }

          .privacy-main-heading {
            font-size: 48px;
          }

          .privacy-main-container {
            padding: 45px 20px 60px;
          }

          .privacy-content-box {
            padding: 35px 28px;
          }

          .privacy-policy-card {
            padding: 24px;
          }

          .privacy-section-heading {
            font-size: 23px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 768px) {
          .privacy-premium-header {
            padding: 50px 16px;
          }

          .privacy-shield-wrapper {
            width: 95px;
            height: 95px;
            margin-bottom: 22px;
          }

          .privacy-shield-icon {
            width: 78px;
            height: 78px;
          }

          .privacy-shield-icon svg {
            width: 36px;
            height: 36px;
          }

          .privacy-main-heading {
            font-size: 38px;
            letter-spacing: -0.5px;
          }

          .privacy-header-description {
            font-size: 15px;
            line-height: 1.7;
          }

          .privacy-premium-divider {
            margin: 20px auto;
          }

          .privacy-divider-left,
          .privacy-divider-right {
            width: 80px;
          }

          .privacy-main-container {
            padding: 30px 14px 45px;
          }

          .privacy-content-box {
            padding: 22px 16px;
            border-radius: 19px;
          }

          .privacy-intro {
            padding: 20px 17px;
            margin-bottom: 20px;
          }

          .privacy-intro p {
            font-size: 15px;
            line-height: 1.8;
          }

          .privacy-policy-card {
            padding: 20px 17px;
            margin-bottom: 16px;
            border-radius: 15px;
          }

          .privacy-section-heading {
            font-size: 21px;
            gap: 12px;
            margin-bottom: 16px;
          }

          .privacy-section-number {
            width: 39px;
            height: 39px;
            font-size: 16px;
            border-radius: 11px;
          }

          .privacy-policy-card p {
            font-size: 15px;
            line-height: 1.85;
          }

          .privacy-policy-list {
            gap: 11px;
          }

          .privacy-policy-list li {
            font-size: 14px;
            line-height: 1.8;
            padding-left: 20px;
          }

          .privacy-policy-list li::before {
            width: 6px;
            height: 6px;
            top: 10px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 400px) {
          .privacy-main-heading {
            font-size: 33px;
          }

          .privacy-main-container {
            padding: 25px 10px 35px;
          }

          .privacy-content-box {
            padding: 16px 12px;
            border-radius: 16px;
          }

          .privacy-policy-card {
            padding: 17px 13px;
          }

          .privacy-section-heading {
            font-size: 19px;
            gap: 10px;
          }

          .privacy-section-number {
            width: 34px;
            height: 34px;
            font-size: 14px;
          }

          .privacy-policy-card p {
            font-size: 14px;
          }

          .privacy-intro p {
            font-size: 14px;
          }
        }

        /* Reduced Motion Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .premium-privacy *,
          .premium-privacy *::before,
          .premium-privacy *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Main Privacy Policy Page */}

      <div className="premium-privacy">

        {/* Premium Header */}

        <div className="privacy-premium-header">

          <div className="privacy-header-container">

            {/* Premium Shield Icon */}

            <div
              className="privacy-shield-wrapper"
              aria-hidden="true"
            >

              <div className="privacy-shield-ring"></div>

              <div className="privacy-shield-icon">

                <svg
                  width="44"
                  height="44"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"
                  />

                  <rect
                    x="9"
                    y="10"
                    width="6"
                    height="5"
                    rx="1"
                  />

                  <path d="M10 10V8a2 2 0 0 1 4 0v2" />
                </svg>

              </div>

            </div>

            {/* Original H1 Heading */}

            <h1 className="privacy-main-heading">
              Privacy{" "}
              <span className="privacy-gold-heading">
                Policy
              </span>
            </h1>

            {/* Golden Divider */}

            <div
              className="privacy-premium-divider"
              aria-hidden="true"
            >
              <div className="privacy-divider-left"></div>

              <div className="privacy-divider-diamond"></div>

              <div className="privacy-divider-right"></div>
            </div>

            {/* Original Header Description */}

            <p className="privacy-header-description">
              Your privacy and confidentiality are our top priority
            </p>

          </div>

        </div>

        {/* Main Content */}

        <div className="privacy-main-container">

          <div className="privacy-content-box">

            {/* Intro */}

            <section className="privacy-intro">
              <p>
                At <strong>4uescort.in</strong>, we are fully committed to protecting
                your privacy. We understand the importance of discretion and ensure
                that all user information remains strictly confidential.
              </p>
            </section>

            {/* Information We Collect */}

            <section className="privacy-policy-card">

              <h2 className="privacy-section-heading">

                <span
                  className="privacy-section-number"
                  aria-hidden="true"
                >
                  01
                </span>

                Information We Collect

              </h2>

              <p>
                We collect only the minimum information required to provide our services:
              </p>

              <ul className="privacy-policy-list">
                <li>
                  Contact details provided voluntarily (phone or email).
                </li>

                <li>
                  No sensitive personal identity documents are collected.
                </li>
              </ul>

            </section>

            {/* What We DO NOT Do */}

            <section className="privacy-policy-card">

              <h2 className="privacy-section-heading">

                <span
                  className="privacy-section-number"
                  aria-hidden="true"
                >
                  02
                </span>

                What We Do NOT Do

              </h2>

              <ul className="privacy-policy-list">

                <li>
                  We do NOT sell or rent user data to third parties.
                </li>

                <li>
                  We do NOT share user details with advertisers.
                </li>

                <li>
                  We do NOT store payment or financial information.
                </li>

                <li>
                  We do NOT track users outside our website.
                </li>

              </ul>

            </section>

            {/* Usage */}

            <section className="privacy-policy-card">

              <h2 className="privacy-section-heading">

                <span
                  className="privacy-section-number"
                  aria-hidden="true"
                >
                  03
                </span>

                How Your Information Is Used

              </h2>

              <ul className="privacy-policy-list">

                <li>
                  To connect users with relevant service listings.
                </li>

                <li>
                  To improve website performance and user experience.
                </li>

                <li>
                  To respond to support or inquiry messages.
                </li>

              </ul>

            </section>

            {/* Confidentiality */}

            <section className="privacy-policy-card">

              <h2 className="privacy-section-heading">

                <span
                  className="privacy-section-number"
                  aria-hidden="true"
                >
                  04
                </span>

                Confidentiality & Anonymity

              </h2>

              <p>
                Your identity and browsing activity remain private. We never publicly
                display user data. All communication is treated as confidential.
              </p>

            </section>

            {/* Cookies */}

            <section className="privacy-policy-card">

              <h2 className="privacy-section-heading">

                <span
                  className="privacy-section-number"
                  aria-hidden="true"
                >
                  05
                </span>

                Cookies & Tracking

              </h2>

              <p>
                We use basic cookies only to ensure smooth website functionality.
                Cookies do not contain personal information and can be disabled
                through your browser settings.
              </p>

            </section>

            {/* User Rights */}

            <section className="privacy-policy-card">

              <h2 className="privacy-section-heading">

                <span
                  className="privacy-section-number"
                  aria-hidden="true"
                >
                  06
                </span>

                Your Rights as a User

              </h2>

              <ul className="privacy-policy-list">

                <li>
                  You can request deletion of your data at any time.
                </li>

                <li>
                  You can opt out of communication instantly.
                </li>

                <li>
                  You can browse most of the site without sharing personal details.
                </li>

              </ul>

            </section>

            {/* Data Security */}

            <section className="privacy-policy-card">

              <h2 className="privacy-section-heading">

                <span
                  className="privacy-section-number"
                  aria-hidden="true"
                >
                  07
                </span>

                Data Security

              </h2>

              <p>
                We use secure servers and industry-standard protections to safeguard
                user information. Access to data is strictly limited.
              </p>

            </section>

            {/* Age Restriction */}

            <section className="privacy-policy-card privacy-age-card">

              <h2 className="privacy-section-heading">

                <span
                  className="privacy-section-number"
                  aria-hidden="true"
                >
                  18+
                </span>

                Age Restriction

              </h2>

              <p>
                This website is strictly for individuals aged 18 and above. We do not
                knowingly collect data from users.
              </p>

            </section>

            {/* Policy Updates */}

            <section className="privacy-policy-card">

              <h2 className="privacy-section-heading">

                <span
                  className="privacy-section-number"
                  aria-hidden="true"
                >
                  09
                </span>

                Policy Updates

              </h2>

              <p>
                Any updates to this Privacy Policy will be reflected on this page.
                Continued use of the website indicates acceptance of changes.
              </p>

            </section>

            {/* Support And Contact */}

            <section className="privacy-policy-card privacy-contact-card">

              <h2 className="privacy-section-heading">

                <span
                  className="privacy-section-number"
                  aria-hidden="true"
                >
                  10
                </span>

                Support & Contact

              </h2>

              <p>
                If you have any concerns about privacy or data protection, please
                contact us through <strong>info.4uescort.in</strong>. We respond promptly
                and respectfully.
              </p>

            </section>

          </div>

          {/* Bottom Golden Border */}

          <div
            className="privacy-bottom-border"
            aria-hidden="true"
          ></div>

        </div>

      </div>
    </>
  );
};

export default PrivacyPolicy;