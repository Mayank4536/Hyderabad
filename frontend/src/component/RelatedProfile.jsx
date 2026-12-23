import React, { useContext, useMemo } from "react";

import { AppContext } from "../context/AppContext";

import ProfileItem from "./ProfileItem";

// ==========================================
// MAIN RELATED PROFILE COMPONENT
// ==========================================

// Display labels by card position, not verified profile locations.
const relatedAreas = [
  "Jubilee Hills",
  "Gachibowli",
  "Jubilee Hills",
  "Kondapur",
  "Gachibowli",
  "Begumpet",
];

const RelatedProfile = ({ category }) => {
  const { profiles } = useContext(AppContext);

  // ========================================
  // ORIGINAL RELATED PROFILE FILTER
  // ========================================

  const related = useMemo(() => {
    if (!Array.isArray(profiles)) {
      return [];
    }

    return profiles
      .filter((item) => item && item.category === category)
      .slice(0, relatedAreas.length);
  }, [profiles, category]);

  return (
    <>
      <style>{`

        /* ======================================
           MAIN RELATED PROFILE SECTION
        ====================================== */

        .premium-related-section {
          position: relative;

          display: block;

          isolation: isolate;

          width: 100%;
          max-width: 100%;

          margin-top: 25px;

          padding: 70px 20px;

          box-sizing: border-box;

          background:
            radial-gradient(
              ellipse at 10% 0%,
              rgba(212,175,55,0.075),
              transparent 55%
            ),
            radial-gradient(
              ellipse at 90% 100%,
              rgba(212,175,55,0.055),
              transparent 55%
            ),
            linear-gradient(
              180deg,
              #050505 0%,
              #101010 50%,
              #050505 100%
            );

          color: #ffffff;
        }

        .premium-related-section *,
        .premium-related-section *::before,
        .premium-related-section *::after {
          box-sizing: border-box;
        }

        /* ======================================
           PREMIUM GOLDEN TOP BORDER
        ====================================== */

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
            rgba(212,175,55,0.25),
            #d4af37,
            rgba(212,175,55,0.25),
            transparent
          );

          box-shadow:
            0 0 15px rgba(212,175,55,0.12);

          pointer-events: none;
        }

        /* ======================================
           CENTER GOLDEN BACKGROUND
        ====================================== */

        .related-center-glow {
          position: absolute;

          top: 50%;
          left: 50%;

          transform: translate(-50%, -50%);

          width: 100%;
          max-width: 1000px;

          height: 500px;
          max-height: 100%;

          background: radial-gradient(
            ellipse,
            rgba(212,175,55,0.045),
            transparent 70%
          );

          pointer-events: none;

          z-index: -1;
        }

        /* ======================================
           MAIN CONTAINER
        ====================================== */

        .related-premium-container {
          position: relative;

          width: 100%;
          max-width: 1280px;

          margin: 0 auto;
          padding: 0;

          z-index: 1;
        }

        /* ======================================
           PREMIUM HEADER
        ====================================== */

        .related-premium-header {
          position: relative;

          display: flex;

          flex-direction: column;

          align-items: center;
          justify-content: center;

          width: 100%;

          margin: 0 auto 48px;

          padding: 0;

          text-align: center;
        }

        /* ======================================
           ORIGINAL EXPLORE MORE BADGE
        ====================================== */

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

          line-height: 1.5;

          letter-spacing: 3px;

          text-transform: uppercase;

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.13),
            rgba(212,175,55,0.035)
          );

          border: 1px solid
            rgba(212,175,55,0.3);

          border-radius: 50px;

          box-shadow:
            0 5px 18px rgba(212,175,55,0.05),
            inset 0 1px 0
            rgba(255,255,255,0.04);
        }

        .related-premium-badge svg {
          display: block;

          width: 17px;
          height: 17px;

          color: #f5d779;

          flex-shrink: 0;

          pointer-events: none;
        }

        /* ======================================
           ORIGINAL HEADING
        ====================================== */

        .related-premium-heading {
          position: relative;

          display: block;

          width: 100%;

          margin: 0 auto;
          padding: 0;

          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(32px, 4vw, 52px);

          font-weight: 500;

          line-height: 1.3;

          letter-spacing: 1px;

          text-align: center;

          text-wrap: balance;

          overflow-wrap: break-word;
        }

        /* ======================================
           GOLDEN GRADIENT TEXT
        ====================================== */

        .related-golden-text {
          background: linear-gradient(
            110deg,
            #b98a27,
            #f5d779,
            #fff0b3,
            #d4af37,
            #f5d779
          );

          color: #e8c76a;

          background-clip: text;

          -webkit-background-clip: text;

          -webkit-text-fill-color: transparent;
        }

        /* ======================================
           PREMIUM GOLDEN DIVIDER
        ====================================== */

        .related-premium-divider {
          display: flex;

          align-items: center;
          justify-content: center;

          gap: 14px;

          width: 100%;

          margin-top: 25px;

          pointer-events: none;
        }

        .related-divider-left {
          width: 130px;
          height: 1px;

          max-width: 35%;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .related-divider-right {
          width: 130px;
          height: 1px;

          max-width: 35%;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .related-divider-diamond {
          width: 9px;
          height: 9px;

          flex-shrink: 0;

          background: #f5d779;

          transform: rotate(45deg);

          box-shadow:
            0 0 15px rgba(212,175,55,0.65);
        }

        /* ======================================
           DESKTOP SIX PROFILE GRID
        ====================================== */

        .related-premium-grid {
          position: relative;

          display: grid;

          grid-template-columns:
            repeat(6, minmax(0, 1fr));

          column-gap: 18px;
          row-gap: 25px;

          width: 100%;

          margin: 0 auto;
          padding: 0;

          align-items: stretch;

          list-style: none;
        }

        /* ======================================
           INDIVIDUAL PROFILE WRAPPER
        ====================================== */

        .related-profile-item {
          position: relative;

          display: flex;

          flex-direction: column;

          width: 100%;
          height: 100%;

          min-width: 0;

          margin: 0;
          padding: 0;
        }

        .related-profile-item:hover,
        .related-profile-item:focus-within {
          z-index: 2;
        }

        /* ======================================
           EXISTING PROFILE ITEM COMPATIBILITY
        ====================================== */

        .related-profile-item > a {
          display: flex;

          flex-direction: column;

          width: 100%;
          height: 100%;

          min-width: 0;

          text-decoration: none;
        }

        .related-profile-item
        .luxury-profile-item {
          display: flex;

          flex-direction: column;

          width: 100%;
          height: 100%;

          min-width: 0;

          flex: 1;

          border-radius: 17px;
        }

        /* ======================================
           PROFILE IMAGE
        ====================================== */

        .related-profile-item
        .profile-item-image-wrapper {
          position: relative;

          display: block;

          width: 100%;

          aspect-ratio: 3 / 4;

          flex-shrink: 0;

          overflow: hidden;

          background: #151515;
        }

        .related-profile-item
        .profile-item-image {
          display: block;

          width: 100%;
          height: 100%;

          max-width: 100%;

          object-fit: cover;

          object-position: center top;
        }

        /* ======================================
           PROFILE DETAILS
        ====================================== */

        .related-profile-item
        .profile-item-details {
          display: flex;

          align-items: center;
          justify-content: space-between;

          width: 100%;

          min-width: 0;
          min-height: 65px;

          padding: 15px 13px;

          gap: 8px;

          flex: 1;
        }

        /* ======================================
           ORIGINAL PROFILE NAME
        ====================================== */

        .related-profile-item
        .profile-item-name {
          display: block;

          flex: 1;

          min-width: 0;

          margin: 0;
          padding: 0;

          font-size: 18px;

          font-weight: 500;

          line-height: 1.4;

          text-align: left;

          overflow-wrap: anywhere;
        }

        /* ======================================
           PREMIUM ARROW
        ====================================== */

        .related-profile-item
        .profile-item-arrow {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          width: 30px;
          height: 30px;

          flex-shrink: 0;

          border-radius: 10px;
        }

        .related-profile-item
        .profile-item-arrow svg {
          display: block;

          width: 15px;
          height: 15px;
        }

        /* ======================================
           BOTTOM GOLDEN BORDER
        ====================================== */

        .related-premium-bottom {
          position: relative;

          width: 100%;
          height: 1px;

          margin: 55px auto 0;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.2),
            rgba(212,175,55,0.65),
            rgba(212,175,55,0.2),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           LARGE DESKTOP
        ====================================== */

        @media (min-width: 1440px) {

          .related-premium-container {
            max-width: 1400px;
          }

          .related-premium-grid {
            column-gap: 22px;
            row-gap: 30px;
          }
        }

        /* ======================================
           LAPTOP THREE PROFILE LAYOUT
        ====================================== */

        @media (max-width: 1199px) {

          .related-premium-grid {
            grid-template-columns:
              repeat(3, minmax(0, 1fr));

            column-gap: 22px;
            row-gap: 28px;
          }

          .related-profile-item
          .profile-item-name {
            font-size: 21px;
          }

          .related-profile-item
          .profile-item-details {
            padding: 17px 15px;
          }

          .related-profile-item
          .profile-item-arrow {
            width: 34px;
            height: 34px;
          }
        }

        /* ======================================
           TABLET THREE PROFILE LAYOUT
        ====================================== */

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
            grid-template-columns:
              repeat(3, minmax(0, 1fr));

            column-gap: 16px;
            row-gap: 22px;
          }

          .related-profile-item
          .profile-item-name {
            font-size: 19px;
          }

          .related-profile-item
          .profile-item-details {
            padding: 15px 13px;
          }
        }

        /* ======================================
           MOBILE TWO PROFILE LAYOUT
        ====================================== */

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

          .related-premium-badge svg {
            width: 15px;
            height: 15px;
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

          /* TWO PROFILES PER ROW */

          .related-premium-grid {
            display: grid;

            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            column-gap: 14px;
            row-gap: 20px;

            width: 100%;
            max-width: 100%;

            margin: 0 auto;
            padding: 0;
          }

          .related-profile-item {
            width: 100%;
            min-width: 0;
          }

          .related-profile-item
          .luxury-profile-item {
            border-radius: 15px;
          }

          .related-profile-item
          .profile-item-image-wrapper {
            width: 100%;

            aspect-ratio: 3 / 4;
          }

          .related-profile-item
          .profile-item-details {
            min-height: 60px;

            padding: 13px 11px;

            gap: 7px;
          }

          .related-profile-item
          .profile-item-name {
            font-size: 17px;

            line-height: 1.4;
          }

          .related-profile-item
          .profile-item-arrow {
            width: 28px;
            height: 28px;

            border-radius: 9px;
          }

          .related-profile-item
          .profile-item-arrow svg {
            width: 14px;
            height: 14px;
          }

          .related-premium-bottom {
            margin-top: 35px;
          }
        }

        /* ======================================
           SMALL MOBILE TWO PROFILE LAYOUT
        ====================================== */

        @media (max-width: 480px) {

          .premium-related-section {
            padding: 35px 10px;
          }

          .related-premium-heading {
            font-size: 28px;
          }

          .related-premium-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            column-gap: 10px;
            row-gap: 16px;
          }

          .related-profile-item
          .luxury-profile-item {
            border-radius: 13px;
          }

          .related-profile-item
          .profile-item-details {
            min-height: 56px;

            padding: 12px 9px;

            gap: 6px;
          }

          .related-profile-item
          .profile-item-name {
            font-size: 16px;

            line-height: 1.4;
          }

          .related-profile-item
          .profile-item-arrow {
            width: 26px;
            height: 26px;

            border-radius: 8px;
          }

          .related-profile-item
          .profile-item-arrow svg {
            width: 13px;
            height: 13px;
          }

          .related-premium-bottom {
            margin-top: 28px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE TWO PROFILES
        ====================================== */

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
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            column-gap: 8px;
            row-gap: 14px;
          }

          .related-profile-item
          .profile-item-details {
            min-height: 52px;

            padding: 10px 8px;

            gap: 5px;
          }

          .related-profile-item
          .profile-item-name {
            font-size: 14px;
          }

          .related-profile-item
          .profile-item-arrow {
            width: 23px;
            height: 23px;
          }

          .related-profile-item
          .profile-item-arrow svg {
            width: 12px;
            height: 12px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .premium-related-section *,
          .premium-related-section *::before,
          .premium-related-section *::after {
            animation: none !important;
            transition: none !important;
          }
        }

        .premium-related-section .related-profile-item .profile-item-name {
          display: flex;
          align-items: center;
          gap: 5px;
          min-width: 0;
          font-size: clamp(13px, 1.6vw, 16px);
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .premium-related-section .related-profile-item .profile-item-name::before {
          content: "";
          flex: 0 0 1em;
          height: 1.15em;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23edc969' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z'/%3E%3Ccircle cx='12' cy='10' r='2.6'/%3E%3C/svg%3E") center / contain no-repeat;
        }
      `}</style>

      {/* ======================================
          MAIN RELATED PROFILES SECTION
      ====================================== */}

      <section
        className="premium-related-section"
        aria-labelledby="related-profiles-heading"
      >
        {/* Original Golden Top Border */}

        <div className="related-top-border" aria-hidden="true" />

        {/* Center Golden Glow */}

        <div className="related-center-glow" aria-hidden="true" />

        {/* Main Container */}

        <div className="related-premium-container">
          {/* ==================================
              PREMIUM HEADER
          ================================== */}

          <div className="related-premium-header">
            {/* Original Premium Badge */}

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
                <path d="M12 2L14.7 9.3L22 12L14.7 14.7L12 22L9.3 14.7L2 12L9.3 9.3L12 2Z" />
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
                <path d="M12 2L14.7 9.3L22 12L14.7 14.7L12 22L9.3 14.7L2 12L9.3 9.3L12 2Z" />
              </svg>
            </div>

            {/* Original Heading */}

            <h2
              id="related-profiles-heading"
              className="related-premium-heading"
            >
              RELATED <span className="related-golden-text">PROFILES</span>
            </h2>

            {/* Premium Golden Divider */}

            <div className="related-premium-divider" aria-hidden="true">
              <div className="related-divider-left" />

              <div className="related-divider-diamond" />

              <div className="related-divider-right" />
            </div>
          </div>

          {/* ==================================
              ORIGINAL RELATED PROFILES GRID
          ================================== */}

          <ul className="related-premium-grid">
            {related.map((item, index) => (
              <li
                key={item._Id ?? item._id ?? item.id ?? index}
                className="related-profile-item"
              >
                <ProfileItem
                  Id={item._Id ?? item._id ?? item.id}
                  name={relatedAreas[index]}
                  image={item.image}
                />
              </li>
            ))}
          </ul>

          {/* Bottom Golden Border */}

          <div className="related-premium-bottom" aria-hidden="true" />
        </div>
      </section>
    </>
  );
};

export default RelatedProfile;
