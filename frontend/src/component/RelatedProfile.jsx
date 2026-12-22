import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import ProfileItem from "./ProfileItem";

const RelatedProfile = ({ category }) => {
  const { profiles } = useContext(AppContext);

  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (profiles.length > 0) {
      let profilesCopy = profiles.slice();

      profilesCopy = profilesCopy.filter(
        (item) => category === item.category
      );

      setRelated(profilesCopy.slice(0, 6));
    } else {
      setRelated([]);
    }
  }, [profiles, category]);

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-related-section {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          margin-top: 25px;
          padding: 70px 20px;

          background: linear-gradient(
            180deg,
            #050505 0%,
            #101010 50%,
            #050505 100%
          );
        }

        .premium-related-section,
        .premium-related-section *,
        .premium-related-section *::before,
        .premium-related-section *::after {
          box-sizing: border-box;
        }

        /* Golden Ambient Background */

        .premium-related-section::before {
          content: "";
          position: absolute;
          top: -300px;
          left: -250px;

          width: 700px;
          height: 700px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.10),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        .premium-related-section::after {
          content: "";
          position: absolute;
          bottom: -300px;
          right: -250px;

          width: 700px;
          height: 700px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.08),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Premium Golden Top Border */

        .related-top-border {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);

          width: 85%;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.25),
            #d4af37,
            rgba(212, 175, 55, 0.25),
            transparent
          );

          box-shadow:
            0 0 15px rgba(212, 175, 55, 0.12);
        }

        /* Center Background Glow */

        .related-center-glow {
          position: absolute;
          top: 50%;
          left: 50%;

          transform: translate(-50%, -50%);

          width: 100%;
          max-width: 1000px;
          height: 500px;

          background: radial-gradient(
            ellipse,
            rgba(212, 175, 55, 0.045),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Main Container */

        .related-premium-container {
          position: relative;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          z-index: 1;
        }

        /* Premium Header */

        .related-premium-header {
          text-align: center;
          margin-bottom: 48px;

          animation: relatedHeaderEntry 0.8s ease both;
        }

        @keyframes relatedHeaderEntry {
          from {
            opacity: 0;
            transform: translateY(25px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Premium Badge */

        .related-premium-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;

          padding: 10px 22px;
          margin-bottom: 22px;

          color: #f5d779;

          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;

          background: rgba(212, 175, 55, 0.075);

          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 50px;

          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);

          box-shadow:
            0 5px 18px rgba(212, 175, 55, 0.05);
        }

        .related-premium-badge svg {
          color: #f5d779;
          flex-shrink: 0;

          animation: relatedSparkle 3s ease-in-out infinite;
        }

        @keyframes relatedSparkle {
          0%, 100% {
            opacity: 0.65;
            transform: scale(1);
          }

          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }

        /* Original Heading */

        .related-premium-heading {
          position: relative;
          margin: 0;

          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 500;
          line-height: 1.3;
          letter-spacing: 1px;

          text-align: center;
          text-wrap: balance;
        }

        /* Golden Gradient Text */

        .related-golden-text {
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

          animation: relatedGoldShine 7s linear infinite;
        }

        @keyframes relatedGoldShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Premium Golden Divider */

        .related-premium-divider {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 14px;
          margin-top: 25px;
        }

        .related-divider-left {
          width: 130px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .related-divider-right {
          width: 130px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .related-divider-diamond {
          width: 9px;
          height: 9px;

          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 15px rgba(212, 175, 55, 0.65);
        }

        /* Related Profiles Grid */

        .related-premium-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));

          column-gap: 18px;
          row-gap: 25px;

          width: 100%;
          margin: 0 auto;

          align-items: stretch;
        }

        /* Individual Profile Wrapper */

        .related-profile-item {
          position: relative;

          width: 100%;
          height: 100%;
          min-width: 0;

          animation: relatedCardEntry 0.65s
            cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes relatedCardEntry {
          from {
            opacity: 0;
            transform: translateY(35px) scale(0.96);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .related-profile-item:hover {
          z-index: 2;
        }

        .related-profile-item:focus-within {
          z-index: 2;
        }

        /* Existing ProfileItem Compatibility */

        .related-profile-item > a {
          display: flex;
          flex-direction: column;

          width: 100%;
          height: 100%;
          min-width: 0;

          text-decoration: none;
        }

        .related-profile-item .luxury-profile-item {
          height: 100%;
          border-radius: 17px;
        }

        .related-profile-item .profile-item-details {
          padding: 15px 13px;
          gap: 8px;
        }

        .related-profile-item .profile-item-name {
          font-size: 18px;
          line-height: 1.4;
        }

        .related-profile-item .profile-item-arrow {
          width: 30px;
          height: 30px;
        }

        .related-profile-item .profile-item-arrow svg {
          width: 15px;
          height: 15px;
        }

        /* Bottom Golden Border */

        .related-premium-bottom {
          width: 100%;
          height: 1px;

          margin-top: 55px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.2),
            rgba(212, 175, 55, 0.65),
            rgba(212, 175, 55, 0.2),
            transparent
          );
        }

        /* Large Desktop */

        @media (min-width: 1440px) {
          .related-premium-container {
            max-width: 1400px;
          }

          .related-premium-grid {
            column-gap: 22px;
            row-gap: 30px;
          }
        }

        /* Laptop Responsive */

        @media (max-width: 1199px) {
          .related-premium-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));

            column-gap: 22px;
            row-gap: 28px;
          }

          .related-profile-item .profile-item-name {
            font-size: 21px;
          }

          .related-profile-item .profile-item-details {
            padding: 17px 15px;
          }
        }

        /* Tablet Responsive */

        @media (max-width: 1023px) {
          .premium-related-section {
            padding: 55px 18px;
          }

          .related-premium-header {
            margin-bottom: 40px;
          }

          .related-premium-heading {
            font-size: 42px;
          }

          .related-premium-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));

            column-gap: 16px;
            row-gap: 22px;
          }

          .related-profile-item .profile-item-name {
            font-size: 19px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 767px) {
          .premium-related-section {
            margin-top: 18px;
            padding: 40px 14px;
          }

          .related-premium-header {
            margin-bottom: 32px;
          }

          .related-premium-badge {
            padding: 9px 17px;
            margin-bottom: 18px;

            gap: 8px;

            font-size: 10px;
            letter-spacing: 2px;
          }

          .related-premium-heading {
            font-size: 32px;
            line-height: 1.35;
            letter-spacing: 0.5px;
          }

          .related-premium-divider {
            margin-top: 20px;
          }

          .related-divider-left,
          .related-divider-right {
            width: 85px;
          }

          .related-divider-diamond {
            width: 7px;
            height: 7px;
          }

          .related-premium-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));

            column-gap: 14px;
            row-gap: 20px;
          }

          .related-profile-item .luxury-profile-item {
            border-radius: 15px;
          }

          .related-profile-item .profile-item-details {
            padding: 13px 11px;
            gap: 7px;
          }

          .related-profile-item .profile-item-name {
            font-size: 17px;
          }

          .related-profile-item .profile-item-arrow {
            width: 28px;
            height: 28px;
          }

          .related-premium-bottom {
            margin-top: 35px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 480px) {
          .premium-related-section {
            padding: 35px 10px;
          }

          .related-premium-heading {
            font-size: 28px;
          }

          .related-premium-grid {
            column-gap: 10px;
            row-gap: 16px;
          }

          .related-profile-item .luxury-profile-item {
            border-radius: 13px;
          }

          .related-profile-item .profile-item-details {
            padding: 12px 9px;
            gap: 6px;
          }

          .related-profile-item .profile-item-name {
            font-size: 16px;
          }

          .related-profile-item .profile-item-arrow {
            width: 26px;
            height: 26px;
          }

          .related-profile-item .profile-item-arrow svg {
            width: 13px;
            height: 13px;
          }
        }

        /* Extra Small Mobile */

        @media (max-width: 360px) {
          .premium-related-section {
            padding: 30px 8px;
          }

          .related-premium-heading {
            font-size: 24px;
          }

          .related-premium-badge {
            font-size: 9px;
            letter-spacing: 1.5px;
          }

          .related-premium-grid {
            column-gap: 8px;
            row-gap: 14px;
          }

          .related-profile-item .profile-item-name {
            font-size: 14px;
          }

          .related-profile-item .profile-item-arrow {
            width: 23px;
            height: 23px;
          }
        }

        /* Reduced Motion Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .premium-related-section *,
          .premium-related-section *::before,
          .premium-related-section *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Main Related Profiles Section */}

      <section
        className="premium-related-section"
        aria-labelledby="related-profiles-heading"
      >

        {/* Golden Top Border */}

        <div
          className="related-top-border"
          aria-hidden="true"
        ></div>

        {/* Center Golden Glow */}

        <div
          className="related-center-glow"
          aria-hidden="true"
        ></div>

        {/* Main Container */}

        <div className="related-premium-container">

          {/* Premium Header */}

          <div className="related-premium-header">

            {/* Premium Badge */}

            <div className="related-premium-badge">

              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M12 2L14.7 9.3L22 12L14.7 14.7L12 22L9.3 14.7L2 12L9.3 9.3L12 2Z"
                />
              </svg>

              <span>Explore More</span>

              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M12 2L14.7 9.3L22 12L14.7 14.7L12 22L9.3 14.7L2 12L9.3 9.3L12 2Z"
                />
              </svg>

            </div>

            {/* Original Heading */}

            <h2
              id="related-profiles-heading"
              className="related-premium-heading"
            >
              RELATED{" "}
              <span className="related-golden-text">
                PROFILES
              </span>
            </h2>

            {/* Premium Golden Divider */}

            <div
              className="related-premium-divider"
              aria-hidden="true"
            >
              <div className="related-divider-left"></div>

              <div className="related-divider-diamond"></div>

              <div className="related-divider-right"></div>
            </div>

          </div>

          {/* Original Related Profiles Grid */}

          <div
            onClick={() => window.scrollTo(0, 0)}
            className="related-premium-grid"
          >
            {related.map((item, index) => (
              <div
                key={item._Id ?? index}
                className="related-profile-item"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <ProfileItem
                  Id={item._Id}
                  name={item.name}
                  image={item.image}
                />
              </div>
            ))}
          </div>

          {/* Bottom Golden Border */}

          <div
            className="related-premium-bottom"
            aria-hidden="true"
          ></div>

        </div>
      </section>
    </>
  );
};

export default RelatedProfile;