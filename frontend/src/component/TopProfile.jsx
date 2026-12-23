import React, { useContext } from "react";

import { AppContext } from "../context/AppContext";

import ProfileItem from "./ProfileItem";

// ==========================================
// TOP PROFILE COMPONENT
// ==========================================

// Display labels for the first 14 cards, in source order.
const areaLabels = [
  "Jubilee Hills", "Jubilee Hills", "Amberpet", "Hitech City",
  "Begumpet", "Begumpet", "Hussain Sagar", "Kondapur",
  "Kondapur", "Manikonda", "Gachibowli", "Gachibowli",
  "Charminar", "Musheerabad",
];

const TopProfile = () => {
  const { profiles } = useContext(AppContext);

  // Original 14 Profiles

  const latestProfiles = Array.isArray(profiles)
    ? profiles.slice(0, 14)
    : [];

  return (
    <>
      <style>{`

        /* ======================================
           MAIN PROFILE SECTION
        ====================================== */

        .premium-top-profile {
          position: relative;
          isolation: isolate;

          display: block;

          width: 100%;
          max-width: 100%;

          margin: 0 auto;
          padding: 75px 20px;

          color: #ffffff;

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(212,175,55,0.075),
              transparent 60%
            ),
            radial-gradient(
              ellipse at 50% 100%,
              rgba(212,175,55,0.035),
              transparent 55%
            ),
            linear-gradient(
              180deg,
              #050505 0%,
              #101010 45%,
              #0b0b0b 75%,
              #050505 100%
            );
        }

        .premium-top-profile,
        .premium-top-profile *,
        .premium-top-profile *::before,
        .premium-top-profile *::after {
          box-sizing: border-box;
        }

        /* ======================================
           GOLDEN TOP BORDER
        ====================================== */

        .top-profile-border {
          position: absolute;

          top: 0;
          left: 0;

          width: 100%;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.15),
            rgba(245,215,121,0.65),
            rgba(212,175,55,0.15),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           GOLDEN BACKGROUND GLOW
        ====================================== */

        .top-profile-center-glow {
          position: absolute;

          top: 0;
          left: 50%;

          transform: translateX(-50%);

          width: 100%;
          max-width: 1000px;

          height: 380px;

          background: radial-gradient(
            ellipse at center top,
            rgba(212,175,55,0.055),
            transparent 70%
          );

          pointer-events: none;

          z-index: 0;
        }

        /* ======================================
           MAIN CONTAINER
        ====================================== */

        .top-profile-container {
          position: relative;

          width: 100%;
          max-width: 1320px;

          margin: 0 auto;
          padding: 0;

          z-index: 1;
        }

        /* ======================================
           PREMIUM HEADER
        ====================================== */

        .top-profile-header {
          position: relative;

          display: flex;
          flex-direction: column;

          align-items: center;
          justify-content: center;

          width: 100%;

          margin: 0 auto 45px;
          padding: 0;

          text-align: center;
        }

        /* ======================================
           PREMIUM COLLECTION BADGE
        ====================================== */

        .top-profile-badge {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 11px;

          max-width: 100%;

          padding: 11px 23px;

          margin-bottom: 22px;

          border-radius: 50px;

          border: 1px solid
            rgba(212,175,55,0.28);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.13),
            rgba(212,175,55,0.035)
          );

          color: #efd17a;

          font-size: 11px;
          font-weight: 600;

          line-height: 1.5;

          letter-spacing: 2.2px;

          text-transform: uppercase;

          box-shadow:
            inset 0 1px 0
            rgba(255,255,255,0.04),
            0 5px 18px
            rgba(0,0,0,0.15);
        }

        .top-profile-badge svg {
          display: block;

          width: 18px;
          height: 18px;

          flex-shrink: 0;

          color: #f5d779;

          pointer-events: none;
        }

        /* ======================================
           ORIGINAL TOP PROFILES HEADING
        ====================================== */

        .top-profile-heading {
          display: block;

          width: 100%;

          margin: 0 auto;
          padding: 0;

          color: #f6f2e9;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(34px, 4vw, 54px);

          font-weight: 500;

          line-height: 1.3;

          letter-spacing: -0.8px;

          text-align: center;

          text-wrap: balance;

          overflow-wrap: break-word;
        }

        /* ======================================
           GOLDEN HEADING TEXT
        ====================================== */

        .top-profile-gold-text {
          color: #e8c76a;

          background: linear-gradient(
            120deg,
            #fff1b8 0%,
            #f5d779 28%,
            #d4af37 55%,
            #f8df91 85%,
            #fff0ad 100%
          );

          -webkit-background-clip: text;
          background-clip: text;

          -webkit-text-fill-color: transparent;
        }

        /* ======================================
           PREMIUM GOLDEN DIVIDER
        ====================================== */

        .top-profile-divider {
          display: flex;

          align-items: center;
          justify-content: center;

          width: 100%;

          gap: 14px;

          margin: 26px auto 0;

          pointer-events: none;
        }

        .top-profile-divider-left,
        .top-profile-divider-right {
          width: 130px;
          max-width: 35%;

          height: 1px;
        }

        .top-profile-divider-left {
          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .top-profile-divider-right {
          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .top-profile-diamond {
          width: 9px;
          height: 9px;

          flex-shrink: 0;

          transform: rotate(45deg);

          background: linear-gradient(
            135deg,
            #fff0b0,
            #d4af37
          );

          box-shadow:
            0 0 15px
            rgba(212,175,55,0.55);
        }

        /* ======================================
           DESKTOP FIVE COLUMN PROFILE GRID
        ====================================== */

        .top-profile-grid {
          display: grid;

          grid-template-columns:
            repeat(5, minmax(0, 1fr));

          column-gap: 20px;
          row-gap: 28px;

          align-items: stretch;

          width: 100%;
          max-width: 100%;

          margin: 0 auto;
          padding: 0;

          list-style: none;
        }

        /* ======================================
           INDIVIDUAL PROFILE WRAPPER
        ====================================== */

        .top-profile-item-wrapper {
          position: relative;

          display: flex;
          flex-direction: column;

          width: 100%;
          max-width: 100%;

          min-width: 0;

          height: 100%;

          margin: 0;
          padding: 0;
        }

        .top-profile-item-wrapper:focus-within {
          z-index: 2;
        }

        /* ======================================
           PROFILE ITEM COMPATIBILITY
        ====================================== */

        .top-profile-item-wrapper > a {
          display: flex;
          flex-direction: column;

          width: 100%;
          max-width: 100%;

          min-width: 0;

          height: 100%;

          flex: 1;

          text-decoration: none;

          -webkit-tap-highlight-color: transparent;
        }

        .top-profile-item-wrapper
        .luxury-profile-item {
          width: 100%;
          max-width: 100%;

          min-width: 0;

          height: 100%;

          flex: 1;

          border-radius: 19px;
        }

        /* ======================================
           PROFILE IMAGE RESPONSIVE
        ====================================== */

        .top-profile-item-wrapper img {
          display: block;

          max-width: 100%;

          object-fit: cover;
          object-position: center top;
        }

        /* ======================================
           PROFILE DETAILS
        ====================================== */

        .top-profile-item-wrapper
        .profile-item-details {
          width: 100%;
          min-width: 0;

          padding: 17px 15px;

          gap: 10px;
        }

        .top-profile-item-wrapper
        .profile-item-name {
          min-width: 0;

          font-size: 20px;

          line-height: 1.4;

          overflow-wrap: anywhere;
        }

        /* ======================================
           PROFILE ARROW
        ====================================== */

        .top-profile-item-wrapper
        .profile-item-arrow {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          width: 33px;
          height: 33px;

          flex-shrink: 0;
        }

        .top-profile-item-wrapper
        .profile-item-arrow svg {
          width: 16px;
          height: 16px;

          flex-shrink: 0;
        }

        /* ======================================
           KEYBOARD ACCESSIBILITY
        ====================================== */

        .top-profile-item-wrapper
        > a:focus-visible {
          outline: 2px solid #f5d779;

          outline-offset: 4px;

          border-radius: 19px;
        }

        /* ======================================
           DESKTOP HOVER SUPPORT
        ====================================== */

        @media (hover: hover) and (pointer: fine) {

          .top-profile-item-wrapper:hover {
            z-index: 2;
          }
        }

        /* ======================================
           GOLDEN BOTTOM BORDER
        ====================================== */

        .top-profile-bottom-border {
          position: relative;

          width: 100%;
          height: 1px;

          margin: 50px auto 0;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.12),
            rgba(212,175,55,0.65),
            rgba(212,175,55,0.12),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           LARGE DESKTOP RESPONSIVE
        ====================================== */

        @media (min-width: 1440px) {

          .top-profile-container {
            max-width: 1400px;
          }

          .top-profile-grid {
            column-gap: 24px;
            row-gap: 32px;
          }

          .top-profile-heading {
            font-size: 54px;
          }
        }

        /* ======================================
           LAPTOP RESPONSIVE
        ====================================== */

        @media (max-width: 1200px) {

          .premium-top-profile {
            padding: 65px 18px;
          }

          .top-profile-header {
            margin-bottom: 40px;
          }

          .top-profile-heading {
            font-size: 45px;
          }

          .top-profile-grid {
            column-gap: 16px;
            row-gap: 24px;
          }

          .top-profile-item-wrapper
          .profile-item-details {
            padding: 15px 12px;
            gap: 8px;
          }

          .top-profile-item-wrapper
          .profile-item-name {
            font-size: 18px;
          }

          .top-profile-bottom-border {
            margin-top: 42px;
          }
        }

        /* ======================================
           TABLET FOUR COLUMN LAYOUT
        ====================================== */

        @media (max-width: 1023px) {

          .premium-top-profile {
            padding: 55px 16px;
          }

          .top-profile-header {
            margin-bottom: 36px;
          }

          .top-profile-heading {
            font-size: 40px;
          }

          .top-profile-grid {
            grid-template-columns:
              repeat(4, minmax(0, 1fr));

            column-gap: 16px;
            row-gap: 22px;
          }

          .top-profile-divider {
            margin-top: 23px;
          }

          .top-profile-divider-left,
          .top-profile-divider-right {
            width: 100px;
          }

          .top-profile-item-wrapper
          .luxury-profile-item {
            border-radius: 17px;
          }

          .top-profile-item-wrapper
          .profile-item-arrow {
            width: 30px;
            height: 30px;
          }

          .top-profile-bottom-border {
            margin-top: 38px;
          }
        }

        /* ======================================
           SMALL TABLET THREE COLUMN LAYOUT
        ====================================== */

        @media (max-width: 767px) {

          .premium-top-profile {
            padding: 45px 14px;
          }

          .top-profile-header {
            margin-bottom: 30px;
          }

          .top-profile-heading {
            font-size: 35px;

            line-height: 1.35;

            letter-spacing: -0.5px;
          }

          .top-profile-badge {
            gap: 8px;

            padding: 9px 17px;

            margin-bottom: 18px;

            font-size: 10px;

            letter-spacing: 1.6px;
          }

          .top-profile-badge svg {
            width: 16px;
            height: 16px;
          }

          .top-profile-divider {
            gap: 11px;

            margin-top: 21px;
          }

          .top-profile-divider-left,
          .top-profile-divider-right {
            width: 80px;
          }

          .top-profile-diamond {
            width: 8px;
            height: 8px;
          }

          .top-profile-grid {
            grid-template-columns:
              repeat(3, minmax(0, 1fr));

            column-gap: 13px;
            row-gap: 20px;
          }

          .top-profile-item-wrapper
          .profile-item-details {
            padding: 14px 11px;

            gap: 7px;
          }

          .top-profile-item-wrapper
          .profile-item-name {
            font-size: 17px;
          }

          .top-profile-item-wrapper
          .profile-item-arrow {
            width: 28px;
            height: 28px;
          }

          .top-profile-item-wrapper
          .profile-item-arrow svg {
            width: 14px;
            height: 14px;
          }

          .top-profile-bottom-border {
            margin-top: 34px;
          }
        }

        /* ======================================
           MOBILE TWO COLUMN LAYOUT
        ====================================== */

        @media (max-width: 639px) {

          .premium-top-profile {
            padding: 42px 12px;
          }

          .top-profile-header {
            margin-bottom: 28px;
          }

          .top-profile-heading {
            font-size: 33px;
          }

          .top-profile-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            column-gap: 12px;
            row-gap: 18px;
          }

          .top-profile-item-wrapper
          .luxury-profile-item {
            border-radius: 16px;
          }

          .top-profile-item-wrapper
          .profile-item-details {
            padding: 14px 12px;

            gap: 8px;
          }

          .top-profile-item-wrapper
          .profile-item-name {
            font-size: 18px;

            line-height: 1.35;
          }

          .top-profile-item-wrapper
          .profile-item-arrow {
            width: 29px;
            height: 29px;
          }

          .top-profile-divider-left,
          .top-profile-divider-right {
            width: 70px;
          }

          .top-profile-bottom-border {
            margin-top: 32px;
          }
        }

        /* ======================================
           SMALL MOBILE TWO COLUMN LAYOUT
        ====================================== */

        @media (max-width: 480px) {

          .premium-top-profile {
            padding: 38px 10px;
          }

          .top-profile-header {
            margin-bottom: 24px;
          }

          .top-profile-heading {
            font-size: 30px;

            line-height: 1.4;

            letter-spacing: -0.4px;
          }

          .top-profile-badge {
            padding: 8px 15px;

            margin-bottom: 16px;

            font-size: 10px;

            letter-spacing: 1.4px;
          }

          .top-profile-divider {
            margin-top: 18px;
          }

          .top-profile-divider-left,
          .top-profile-divider-right {
            width: 65px;
          }

          .top-profile-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            column-gap: 10px;
            row-gap: 16px;
          }

          .top-profile-item-wrapper
          .luxury-profile-item {
            border-radius: 14px;
          }

          .top-profile-item-wrapper
          .profile-item-details {
            padding: 12px 9px;

            gap: 6px;
          }

          .top-profile-item-wrapper
          .profile-item-name {
            font-size: 16px;

            line-height: 1.4;
          }

          .top-profile-item-wrapper
          .profile-item-arrow {
            width: 26px;
            height: 26px;
          }

          .top-profile-item-wrapper
          .profile-item-arrow svg {
            width: 13px;
            height: 13px;
          }

          .top-profile-bottom-border {
            margin-top: 28px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE TWO COLUMNS
        ====================================== */

        @media (max-width: 360px) {

          .premium-top-profile {
            padding: 32px 8px;
          }

          .top-profile-header {
            margin-bottom: 22px;
          }

          .top-profile-heading {
            font-size: 27px;
          }

          .top-profile-badge {
            padding: 8px 13px;

            font-size: 9px;

            letter-spacing: 1.2px;
          }

          .top-profile-badge svg {
            width: 15px;
            height: 15px;
          }

          .top-profile-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            column-gap: 8px;
            row-gap: 14px;
          }

          .top-profile-item-wrapper
          .luxury-profile-item {
            border-radius: 12px;
          }

          .top-profile-item-wrapper
          .profile-item-details {
            padding: 11px 8px;

            gap: 5px;
          }

          .top-profile-item-wrapper
          .profile-item-name {
            font-size: 15px;
          }

          .top-profile-item-wrapper
          .profile-item-arrow {
            width: 24px;
            height: 24px;
          }

          .top-profile-item-wrapper
          .profile-item-arrow svg {
            width: 12px;
            height: 12px;
          }

          .top-profile-divider-left,
          .top-profile-divider-right {
            width: 55px;
          }

          .top-profile-bottom-border {
            margin-top: 25px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .premium-top-profile *,
          .premium-top-profile *::before,
          .premium-top-profile *::after {
            animation: none !important;
            transition: none !important;
          }
        }

        .premium-top-profile .top-profile-item-wrapper .profile-item-name {
          display: flex;
          align-items: center;
          gap: 5px;
          min-width: 0;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.35;
          letter-spacing: 0;
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .premium-top-profile .top-profile-item-wrapper .profile-item-name::before {
          content: "";
          flex: 0 0 0.9em;
          height: 1.1em;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23edc969' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z'/%3E%3Ccircle cx='12' cy='10' r='2.6'/%3E%3C/svg%3E") center / contain no-repeat;
        }

        @media (max-width: 1023px) {
          .premium-top-profile .top-profile-item-wrapper .profile-item-name { font-size: 14px; }
        }
        @media (max-width: 480px) {
          .premium-top-profile .top-profile-item-wrapper .profile-item-name { font-size: 13px; }
        }
        @media (max-width: 380px) {
          .premium-top-profile .top-profile-item-wrapper .profile-item-name { font-size: 12px; }
        }
      `}</style>

      {/* ======================================
          MAIN TOP PROFILE SECTION
      ====================================== */}

      <section
        className="premium-top-profile"
        aria-labelledby="top-profiles-heading"
      >
        {/* Golden Top Border */}

        <div
          className="top-profile-border"
          aria-hidden="true"
        />

        {/* Golden Background Glow */}

        <div
          className="top-profile-center-glow"
          aria-hidden="true"
        />

        {/* Main Container */}

        <div className="top-profile-container">

          {/* ==================================
              PREMIUM HEADER
          ================================== */}

          <div className="top-profile-header">

            {/* Original Crown Badge */}

            <div className="top-profile-badge">

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M2 4l5 6 5-7 5 7 5-6-2 13H4L2 4z"
                />

                <path d="M5 21h14" />
              </svg>

              <span>Premium Collection</span>

            </div>

            {/* Original Heading */}

            <h2
              id="top-profiles-heading"
              className="top-profile-heading"
            >
              Top{" "}

              <span className="top-profile-gold-text">
                Profiles
              </span>
            </h2>

            {/* Premium Golden Divider */}

            <div
              className="top-profile-divider"
              aria-hidden="true"
            >
              <div className="top-profile-divider-left" />

              <div className="top-profile-diamond" />

              <div className="top-profile-divider-right" />
            </div>

          </div>

          {/* ==================================
              ORIGINAL 14 PROFILES
          ================================== */}

          <ul className="top-profile-grid">

            {latestProfiles.map((item, index) => (
              <li
                key={item._Id ?? item._id ?? item.id ?? index}
                className="top-profile-item-wrapper"
              >
                <ProfileItem
                  Id={item._Id ?? item._id ?? item.id}
                  image={item.image}
                  name={areaLabels[index]}
                />
              </li>
            ))}

          </ul>

          {/* Bottom Golden Border */}

          <div
            className="top-profile-bottom-border"
            aria-hidden="true"
          />

        </div>
      </section>
    </>
  );
};

export default TopProfile;