import React from "react";

import ProfileCard from "./ProfileCard";

// ==========================================
// ORIGINAL PROFILE IMAGES
// ==========================================

import image1 from "../assets/image1.jpg";
import image2 from "../assets/image2.jpg";
import image3 from "../assets/image3.jpg";
import image4 from "../assets/image4.jpg";
import image5 from "../assets/image5.jpg";
import image6 from "../assets/image6.jpg";
import image7 from "../assets/image7.jpg";

// ==========================================
// ORIGINAL PROFILE DATA
// ==========================================

const profilesData = [
  {
    id: 1,
    image: image1,
    name: "Priya Sharma",
    age: 22,
    rating: 4.5,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
  {
    id: 2,
    image: image2,
    name: "Anjali Reddy",
    age: 25,
    rating: 4.8,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
  {
    id: 3,
    image: image3,
    name: "Sneha Kapoor",
    age: 23,
    rating: 4.3,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
  {
    id: 4,
    image: image4,
    name: "Kavya Singh",
    age: 24,
    rating: 4.6,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
  {
    id: 5,
    image: image5,
    name: "Riya Patel",
    age: 21,
    rating: 4.4,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
  {
    id: 6,
    image: image6,
    name: "Neha Gupta",
    age: 26,
    rating: 4.7,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
  {
    id: 7,
    image: image7,
    name: "Aisha Khan",
    age: 23,
    rating: 4.2,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
];

// ==========================================
// MAIN FEATURED PROFILE COMPONENT
// ==========================================

const ProfileZ = () => {
  return (
    <>
      <style>{`

        /* ======================================
           MAIN PROFILE SECTION
        ====================================== */

        .premium-profilez {
          position: relative;

          display: block;

          width: 100%;
          max-width: 100%;

          margin: 0;
          padding: 70px 20px;

          isolation: isolate;

          box-sizing: border-box;

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(212,175,55,0.075),
              transparent 60%
            ),
            radial-gradient(
              ellipse at 50% 100%,
              rgba(212,175,55,0.035),
              transparent 50%
            ),
            linear-gradient(
              180deg,
              #050505 0%,
              #101010 50%,
              #050505 100%
            );

          color: #ffffff;
        }

        .premium-profilez *,
        .premium-profilez *::before,
        .premium-profilez *::after {
          box-sizing: border-box;
        }

        /* ======================================
           PREMIUM TOP GOLDEN BORDER
        ====================================== */

        .profilez-top-border {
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
           MAIN CONTAINER
        ====================================== */

        .profilez-container {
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

        .profilez-header {
          position: relative;

          display: flex;

          flex-direction: column;

          align-items: center;
          justify-content: center;

          width: 100%;

          margin: 0 auto 42px;

          padding: 0;

          text-align: center;
        }

        /* ======================================
           PREMIUM CROWN BADGE
        ====================================== */

        .profilez-badge {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 10px;

          padding: 11px 22px;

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

        .profilez-badge svg {
          display: block;

          width: 18px;
          height: 18px;

          flex-shrink: 0;

          color: #f5d779;

          pointer-events: none;
        }

        /* ======================================
           ORIGINAL FEATURED HEADING
        ====================================== */

        .profilez-heading {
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
           ORIGINAL HEADING EMOJI
        ====================================== */

        .profilez-emoji {
          display: inline-block;

          margin-right: 8px;

          font-size: 0.75em;

          vertical-align: middle;

          line-height: 1;
        }

        /* ======================================
           GOLDEN HEADING TEXT
        ====================================== */

        .profilez-gold-text {
          background: linear-gradient(
            120deg,
            #fff1b8 0%,
            #f5d779 28%,
            #d4af37 55%,
            #f8df91 85%,
            #fff0ad 100%
          );

          color: #e8c76a;

          -webkit-background-clip: text;
          background-clip: text;

          -webkit-text-fill-color: transparent;
        }

        /* ======================================
           PREMIUM GOLDEN DIVIDER
        ====================================== */

        .profilez-divider {
          display: flex;

          align-items: center;
          justify-content: center;

          width: 100%;

          gap: 14px;

          margin: 26px auto 0;

          pointer-events: none;
        }

        .profilez-divider-left,
        .profilez-divider-right {
          width: 95px;
          height: 1px;
        }

        .profilez-divider-left {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.85)
          );
        }

        .profilez-divider-right {
          background: linear-gradient(
            90deg,
            rgba(212,175,55,0.85),
            transparent
          );
        }

        .profilez-divider-diamond {
          width: 10px;
          height: 10px;

          flex-shrink: 0;

          transform: rotate(45deg);

          background: linear-gradient(
            135deg,
            #fff0b0,
            #d4af37
          );

          box-shadow:
            0 0 12px
            rgba(212,175,55,0.4);
        }

        /* ======================================
           ORIGINAL PROFILE GRID
        ====================================== */

        .profilez-grid {
          --profilez-gap: 12px;

          display: flex;

          flex-wrap: wrap;

          justify-content: center;
          align-items: stretch;

          gap: var(--profilez-gap);

          width: 100%;

          margin: 0 auto;
          padding: 0;

          list-style: none;
        }

        /* ======================================
           DESKTOP FOUR PROFILE LAYOUT
        ====================================== */

        .profilez-item {
          position: relative;

          display: flex;

          flex-direction: column;

          flex: 0 0 calc(
            (100% - (3 * var(--profilez-gap))) / 4
          );

          min-width: 0;

          margin: 0;
          padding: 0;
        }

        /* ======================================
           PROFILE CARD ALIGNMENT
        ====================================== */

        .profilez-item > .premium-profile-wrapper {
          display: flex;

          flex-direction: column;

          width: 100%;
          min-width: 0;

          height: 100%;

          flex: 1;
        }

        .profilez-item .premium-profile-card {
          width: 100%;
          height: 100%;

          min-width: 0;

          flex: 1;
        }

        /* ======================================
           PROFILE IMAGE ALIGNMENT
        ====================================== */

        .profilez-item
        .premium-profile-image-wrapper {
          width: 100%;

          aspect-ratio: 3 / 4;

          flex-shrink: 0;
        }

        .profilez-item
        .premium-profile-image {
          display: block;

          width: 100%;
          height: 100%;

          object-fit: cover;

          object-position: center top;
        }

        /* ======================================
           PROFILE DETAILS ALIGNMENT
        ====================================== */

        .profilez-item
        .premium-profile-details {
          flex: 1;

          min-width: 0;
        }

        .profilez-item
        .premium-profile-actions {
          margin-top: auto;
        }

        /* ======================================
           BOTTOM GOLDEN BORDER
        ====================================== */

        .profilez-bottom-border {
          position: relative;

          width: 100%;
          height: 1px;

          margin: 48px auto 0;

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
           LARGE DESKTOP
        ====================================== */

        @media (min-width: 1440px) {

          .profilez-container {
            max-width: 1350px;
          }

          .profilez-grid {
            --profilez-gap: 16px;
          }

          .profilez-heading {
            font-size: 54px;
          }
        }

        /* ======================================
           LAPTOP RESPONSIVE
        ====================================== */

        @media (max-width: 1150px) {

          .premium-profilez {
            padding: 60px 18px;
          }

          .profilez-heading {
            font-size: 44px;
          }

          .profilez-header {
            margin-bottom: 38px;
          }

          .profilez-grid {
            --profilez-gap: 10px;
          }

          .profilez-bottom-border {
            margin-top: 40px;
          }
        }

        /* ======================================
           TABLET THREE PROFILE LAYOUT
        ====================================== */

        @media (max-width: 1023px) {

          .premium-profilez {
            padding: 55px 16px;
          }

          .profilez-heading {
            font-size: 39px;
          }

          .profilez-header {
            margin-bottom: 35px;
          }

          .profilez-grid {
            --profilez-gap: 12px;
          }

          .profilez-item {
            flex-basis: calc(
              (100% - (2 * var(--profilez-gap))) / 3
            );
          }

          .profilez-divider {
            margin-top: 23px;
          }

          .profilez-divider-left,
          .profilez-divider-right {
            width: 80px;
          }

          .profilez-bottom-border {
            margin-top: 38px;
          }
        }

        /* ======================================
           MOBILE SINGLE PROFILE LAYOUT
        ====================================== */

        @media (max-width: 767px) {

          .premium-profilez {
            padding: 45px 15px;
          }

          .profilez-header {
            margin-bottom: 28px;
          }

          .profilez-heading {
            font-size: 33px;

            line-height: 1.35;

            letter-spacing: -0.4px;
          }

          .profilez-emoji {
            margin-right: 5px;
          }

          .profilez-badge {
            padding: 9px 16px;

            margin-bottom: 18px;

            gap: 8px;

            font-size: 10px;

            letter-spacing: 1.6px;
          }

          .profilez-badge svg {
            width: 16px;
            height: 16px;
          }

          .profilez-divider {
            margin-top: 21px;

            gap: 11px;
          }

          .profilez-divider-left,
          .profilez-divider-right {
            width: 65px;
          }

          .profilez-divider-diamond {
            width: 8px;
            height: 8px;
          }

          /* Single Profile Per Row */

          .profilez-grid {
            display: grid;

            grid-template-columns:
              minmax(0, 1fr);

            width: 100%;
            max-width: 450px;

            gap: 24px;

            margin: 0 auto;
            padding: 0;
          }

          .profilez-item {
            display: block;

            width: 100%;
            max-width: 100%;

            min-width: 0;

            margin: 0;
            padding: 0;
          }

          /* Full Width Profile Card */

          .profilez-item
          > .premium-profile-wrapper {
            display: block;

            width: 100%;
            max-width: 100%;

            height: auto;

            margin: 0;
            padding: 0;
          }

          .profilez-item
          .premium-profile-card {
            width: 100%;

            height: auto;

            border-radius: 20px;
          }

          /* Large Profile Image */

          .profilez-item
          .premium-profile-image-wrapper {
            width: 100%;

            aspect-ratio: 3 / 4;
          }

          .profilez-item
          .premium-profile-image {
            width: 100%;
            height: 100%;

            object-fit: cover;

            object-position: center top;
          }

          /* Mobile Profile Information */

          .profilez-item
          .premium-profile-details {
            padding: 20px 18px;
          }

          .profilez-item
          .premium-profile-header {
            display: flex;

            flex-direction: row;

            align-items: center;
            justify-content: space-between;

            flex-wrap: wrap;

            gap: 10px;
          }

          .profilez-item
          .premium-profile-name {
            font-size: 25px;

            line-height: 1.35;
          }

          .profilez-item
          .premium-profile-age {
            font-size: 13px;

            padding: 7px 12px;
          }

          .profilez-item
          .premium-profile-rating {
            font-size: 19px;

            gap: 5px;

            margin-top: 14px;
          }

          .profilez-item
          .premium-profile-divider {
            margin: 19px 0;
          }

          /* WhatsApp And Call Buttons */

          .profilez-item
          .premium-profile-actions {
            display: grid;

            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            width: 100%;

            gap: 12px;
          }

          .profilez-item
          .premium-profile-button {
            width: 100%;

            min-height: 50px;

            padding: 13px 10px;

            font-size: 14px;

            border-radius: 13px;

            gap: 8px;
          }

          .profilez-item
          .premium-profile-button svg {
            width: 18px;
            height: 18px;
          }

          .profilez-bottom-border {
            margin-top: 35px;
          }
        }

        /* ======================================
           SMALL MOBILE SINGLE PROFILE
        ====================================== */

        @media (max-width: 480px) {

          .premium-profilez {
            padding: 38px 12px;
          }

          .profilez-header {
            margin-bottom: 24px;
          }

          .profilez-heading {
            font-size: 29px;

            line-height: 1.4;
          }

          .profilez-badge {
            padding: 8px 15px;

            font-size: 10px;
          }

          .profilez-grid {
            grid-template-columns:
              minmax(0, 1fr);

            gap: 22px;
          }

          .profilez-item {
            width: 100%;
          }

          .profilez-item
          > .premium-profile-wrapper {
            padding: 0;
          }

          .profilez-item
          .premium-profile-details {
            padding: 18px 16px;
          }

          .profilez-item
          .premium-profile-name {
            font-size: 24px;
          }

          .profilez-item
          .premium-profile-age {
            font-size: 12px;
          }

          .profilez-item
          .premium-profile-actions {
            gap: 10px;
          }

          .profilez-item
          .premium-profile-button {
            min-height: 48px;

            font-size: 14px;
          }

          .profilez-divider {
            margin-top: 19px;
          }

          .profilez-bottom-border {
            margin-top: 28px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE
        ====================================== */

        @media (max-width: 380px) {

          .premium-profilez {
            padding: 32px 10px;
          }

          .profilez-heading {
            font-size: 26px;
          }

          .profilez-badge {
            font-size: 9px;

            letter-spacing: 1.3px;
          }

          .profilez-grid {
            grid-template-columns:
              minmax(0, 1fr);

            gap: 18px;
          }

          .profilez-item
          .premium-profile-details {
            padding: 16px 13px;
          }

          .profilez-item
          .premium-profile-name {
            font-size: 22px;
          }

          .profilez-item
          .premium-profile-age {
            padding: 6px 10px;

            font-size: 12px;
          }

          .profilez-item
          .premium-profile-rating {
            font-size: 17px;
          }

          .profilez-item
          .premium-profile-actions {
            gap: 8px;
          }

          .profilez-item
          .premium-profile-button {
            font-size: 13px;

            min-height: 46px;

            padding: 12px 6px;

            gap: 6px;
          }

          .profilez-item
          .premium-profile-button svg {
            width: 16px;
            height: 16px;
          }

          .profilez-divider-left,
          .profilez-divider-right {
            width: 55px;
          }
        }

        /* ======================================
           VERY SMALL SCREEN
        ====================================== */

        @media (max-width: 319px) {

          .profilez-item
          .premium-profile-actions {
            grid-template-columns: 1fr;
          }

          .profilez-heading {
            font-size: 24px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .premium-profilez *,
          .premium-profilez *::before,
          .premium-profilez *::after {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>

      {/* ======================================
          MAIN FEATURED PROFILES SECTION
      ====================================== */}

      <section
        className="premium-profilez"
        aria-labelledby="featured-profiles-heading"
      >
        {/* Golden Top Border */}

        <div
          className="profilez-top-border"
          aria-hidden="true"
        />

        <div className="profilez-container">

          {/* Premium Header */}

          <div className="profilez-header">

            {/* Original Crown Badge */}

            <div className="profilez-badge">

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

              <span>Featured Collection</span>

            </div>

            {/* Original Heading */}

            <h2
              id="featured-profiles-heading"
              className="profilez-heading"
            >
              <span className="profilez-emoji">
                💫
              </span>{" "}

              Featured{" "}

              <span className="profilez-gold-text">
                Profiles
              </span>
            </h2>

            {/* Premium Golden Divider */}

            <div
              className="profilez-divider"
              aria-hidden="true"
            >
              <div className="profilez-divider-left" />

              <div className="profilez-divider-diamond" />

              <div className="profilez-divider-right" />
            </div>

          </div>

          {/* ==================================
              ORIGINAL SEVEN PROFILE CARDS
          ================================== */}

          <ul className="profilez-grid">

            {profilesData.map((profile) => (
              <li
                key={profile.id}
                className="profilez-item"
              >
                <ProfileCard
                  image={profile.image}
                  name={profile.name}
                  age={profile.age}
                  rating={profile.rating}
                  whatsappLink={profile.whatsappLink}
                  callLink={profile.callLink}
                />
              </li>
            ))}

          </ul>

          {/* Bottom Golden Border */}

          <div
            className="profilez-bottom-border"
            aria-hidden="true"
          />

        </div>
      </section>
    </>
  );
};

export default ProfileZ;