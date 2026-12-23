import React from "react";

import {
  FaStar,
  FaShieldAlt,
  FaHeart,
} from "react-icons/fa";

// ==========================================
// ORIGINAL FEATURES CONTENT
// ==========================================

const features = [
  {
    id: 1,
    icon: FaStar,
    color: "#f97316",
    title: "Premium Selection",
    description:
      "Curated collection of high-class companions",
  },
  {
    id: 2,
    icon: FaShieldAlt,
    color: "#3b82f6",
    title: "Verified Profiles",
    description:
      "100% genuine & discreet service guaranteed",
  },
  {
    id: 3,
    icon: FaHeart,
    color: "#ec4899",
    title: "Luxurious Experience",
    description:
      "Unforgettable moments with elite companions",
  },
];

// ==========================================
// PREMIUM EXPERIENCE COMPONENT
// ==========================================

const PremiumExperience = () => {
  return (
    <>
      <style>{`

        /* ======================================
           MAIN PREMIUM SECTION
        ====================================== */

        .premium-experience {
          position: relative;

          display: block;

          width: 100%;
          max-width: 100%;

          margin: 0;
          padding: 75px 20px;

          isolation: isolate;

          box-sizing: border-box;

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(212,175,55,0.085),
              transparent 55%
            ),
            radial-gradient(
              ellipse at 50% 100%,
              rgba(212,175,55,0.035),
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

        .premium-experience *,
        .premium-experience *::before,
        .premium-experience *::after {
          box-sizing: border-box;
        }

        /* ======================================
           GOLDEN TOP BORDER
        ====================================== */

        .experience-top-border {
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

        .experience-container {
          position: relative;

          width: 100%;
          max-width: 1250px;

          margin: 0 auto;
          padding: 0;

          text-align: center;

          z-index: 1;
        }

        /* ======================================
           PREMIUM BADGE WRAPPER
        ====================================== */

        .experience-badge-wrapper {
          display: flex;

          align-items: center;
          justify-content: center;

          width: 100%;

          margin-bottom: 24px;
        }

        /* ======================================
           PREMIUM GOLDEN BADGE
        ====================================== */

        .experience-badge {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 10px;

          padding: 11px 22px;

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

        .experience-badge svg {
          display: block;

          flex-shrink: 0;

          color: #f5d779;

          pointer-events: none;
        }

        /* ======================================
           ORIGINAL MAIN HEADING
        ====================================== */

        .experience-main-heading {
          display: block;

          width: 100%;
          max-width: 1100px;

          margin: 0 auto;
          padding: 0;

          color: #f6f2e9;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(32px, 3.8vw, 50px);

          font-weight: 500;

          line-height: 1.35;

          letter-spacing: -0.6px;

          text-align: center;

          text-wrap: balance;

          overflow-wrap: break-word;
        }

        /* ======================================
           GOLDEN HEADING
        ====================================== */

        .experience-gold-heading {
          display: block;

          margin-top: 8px;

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

        .experience-divider {
          display: flex;

          align-items: center;
          justify-content: center;

          width: 100%;

          gap: 14px;

          margin: 28px auto;

          pointer-events: none;
        }

        .experience-divider-left,
        .experience-divider-right {
          width: 95px;
          height: 1px;
        }

        .experience-divider-left {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.85)
          );
        }

        .experience-divider-right {
          background: linear-gradient(
            90deg,
            rgba(212,175,55,0.85),
            transparent
          );
        }

        .experience-divider-diamond {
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
            0 0 12px rgba(212,175,55,0.4);
        }

        /* ======================================
           ORIGINAL MAIN DESCRIPTION
        ====================================== */

        .experience-main-description {
          display: block;

          width: 100%;
          max-width: 800px;

          margin: 0 auto 48px;

          padding: 0;

          color: #d0d0d0;

          font-size: 18px;

          font-weight: 400;

          line-height: 1.9;

          letter-spacing: 0.1px;

          text-align: center;

          overflow-wrap: break-word;
        }

        /* ======================================
           FEATURES GRID
        ====================================== */

        .experience-features-grid {
          display: grid;

          grid-template-columns:
            repeat(3, minmax(0, 1fr));

          align-items: stretch;

          width: 100%;

          gap: 24px;

          margin: 0;
          padding: 0;

          list-style: none;
        }

        .experience-feature-wrapper {
          position: relative;

          display: block;

          width: 100%;
          min-width: 0;

          margin: 0;
          padding: 0;
        }

        /* ======================================
           PREMIUM FEATURE CARD
        ====================================== */

        .experience-feature-card {
          position: relative;

          display: flex;

          flex-direction: column;

          align-items: center;
          justify-content: flex-start;

          width: 100%;
          height: 100%;

          min-height: 290px;

          margin: 0;

          padding: 38px 28px 34px;

          border-radius: 22px;

          border: 1px solid
            rgba(212,175,55,0.19);

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(212,175,55,0.075),
              transparent 65%
            ),
            linear-gradient(
              145deg,
              #181818,
              #111111,
              #0b0b0b
            );

          text-align: center;

          box-shadow:
            0 10px 30px
            rgba(0,0,0,0.22),
            inset 0 1px 0
            rgba(255,255,255,0.035);

          transition:
            transform 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }

        /* ======================================
           CARD TOP GOLDEN ACCENT
        ====================================== */

        .experience-feature-card::before {
          content: "";

          position: absolute;

          top: 0;
          left: 18%;
          right: 18%;

          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(245,215,121,0.75),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           CARD BOTTOM GOLDEN ACCENT
        ====================================== */

        .experience-feature-card::after {
          content: "";

          position: absolute;

          bottom: 0;
          left: 30%;
          right: 30%;

          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.4),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           FEATURE CONTENT
        ====================================== */

        .experience-feature-content {
          position: relative;

          display: flex;

          flex-direction: column;

          align-items: center;

          width: 100%;

          margin: 0;
          padding: 0;

          z-index: 1;
        }

        /* ======================================
           PREMIUM ICON WRAPPER
        ====================================== */

        .experience-icon-wrapper {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: center;

          width: 100px;
          height: 100px;

          flex-shrink: 0;

          margin: 0 auto 24px;

          pointer-events: none;
        }

        /* ======================================
           STATIC GOLDEN OUTER RING
        ====================================== */

        .experience-icon-ring {
          position: absolute;

          inset: 0;

          border-radius: 50%;

          border: 1px solid
            rgba(212,175,55,0.29);

          background:
            rgba(212,175,55,0.025);

          pointer-events: none;
        }

        .experience-icon-ring::before {
          content: "";

          position: absolute;

          inset: 5px;

          border-radius: 50%;

          border: 1px dashed
            rgba(212,175,55,0.22);

          pointer-events: none;
        }

        .experience-icon-ring::after {
          content: "";

          position: absolute;

          top: -4px;
          left: 50%;

          width: 7px;
          height: 7px;

          transform:
            translateX(-50%)
            rotate(45deg);

          background: #f5d779;

          box-shadow:
            0 0 8px rgba(212,175,55,0.4);

          pointer-events: none;
        }

        /* ======================================
           ORIGINAL FEATURE ICON
        ====================================== */

        .experience-icon-circle {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: center;

          width: 76px;
          height: 76px;

          flex-shrink: 0;

          border-radius: 50%;

          border: 1px solid
            rgba(212,175,55,0.28);

          background: linear-gradient(
            145deg,
            #29251a,
            #191710,
            #111111
          );

          box-shadow:
            0 6px 18px
            rgba(0,0,0,0.3),
            inset 0 1px 4px
            rgba(255,255,255,0.055);

          transition:
            transform 0.3s ease,
            border-color 0.3s ease;
        }

        .experience-icon-circle svg {
          display: block;

          width: 32px;
          height: 32px;

          margin: 0;
          padding: 0;

          flex-shrink: 0;
        }

        /* ======================================
           ORIGINAL FEATURE TITLE
        ====================================== */

        .experience-feature-title {
          display: block;

          width: 100%;

          margin: 0;
          padding: 0;

          color: #f3de9c;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 26px;

          font-weight: 500;

          line-height: 1.4;

          letter-spacing: -0.3px;

          text-align: center;

          overflow-wrap: break-word;
        }

        /* ======================================
           SMALL GOLDEN DIVIDER
        ====================================== */

        .experience-card-divider {
          position: relative;

          width: 65px;
          height: 1px;

          flex-shrink: 0;

          margin: 18px auto;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37,
            transparent
          );

          pointer-events: none;
        }

        .experience-card-divider::before {
          content: "";

          position: absolute;

          top: 50%;
          left: 50%;

          width: 5px;
          height: 5px;

          transform:
            translate(-50%, -50%)
            rotate(45deg);

          background: #f5d779;

          pointer-events: none;
        }

        /* ======================================
           ORIGINAL FEATURE DESCRIPTION
        ====================================== */

        .experience-feature-description {
          display: block;

          width: 100%;
          max-width: 320px;

          margin: 0 auto;
          padding: 0;

          color: #cccccc;

          font-size: 15px;

          font-weight: 400;

          line-height: 1.85;

          letter-spacing: 0.1px;

          text-align: center;

          overflow-wrap: break-word;
        }

        /* ======================================
           DESKTOP HOVER EFFECTS
        ====================================== */

        @media (hover: hover) and (pointer: fine) {

          .experience-feature-card:hover {
            transform: translateY(-5px);

            border-color:
              rgba(212,175,55,0.5);

            box-shadow:
              0 15px 35px
              rgba(0,0,0,0.38),
              0 0 22px
              rgba(212,175,55,0.08);
          }

          .experience-feature-card:hover
          .experience-icon-circle {
            transform: scale(1.05);

            border-color:
              rgba(245,215,121,0.55);
          }

          .experience-feature-card:hover
          .experience-feature-title {
            color: #fff0b5;
          }

          .experience-feature-card:hover
          .experience-icon-ring {
            border-color:
              rgba(212,175,55,0.5);
          }
        }

        /* ======================================
           BOTTOM GOLDEN BORDER
        ====================================== */

        .experience-bottom-border {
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
           LAPTOP RESPONSIVE
        ====================================== */

        @media (max-width: 1150px) {

          .premium-experience {
            padding: 65px 20px;
          }

          .experience-main-heading {
            font-size: 42px;
          }

          .experience-features-grid {
            gap: 20px;
          }

          .experience-feature-card {
            padding: 35px 22px 30px;
          }

          .experience-feature-title {
            font-size: 24px;
          }
        }

        /* ======================================
           TABLET RESPONSIVE
        ====================================== */

        @media (max-width: 1023px) {

          .premium-experience {
            padding: 55px 18px;
          }

          .experience-main-heading {
            font-size: 37px;

            line-height: 1.4;
          }

          .experience-main-description {
            max-width: 720px;

            font-size: 16px;

            margin-bottom: 38px;
          }

          .experience-features-grid {
            gap: 16px;
          }

          .experience-feature-card {
            min-height: 270px;

            padding: 30px 16px;

            border-radius: 19px;
          }

          .experience-icon-wrapper {
            width: 88px;
            height: 88px;

            margin-bottom: 20px;
          }

          .experience-icon-circle {
            width: 67px;
            height: 67px;
          }

          .experience-icon-circle svg {
            width: 28px;
            height: 28px;
          }

          .experience-feature-title {
            font-size: 22px;
          }

          .experience-feature-description {
            font-size: 14px;
          }

          .experience-card-divider {
            margin: 16px auto;
          }

          .experience-bottom-border {
            margin-top: 38px;
          }
        }

        /* ======================================
           MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 767px) {

          .premium-experience {
            padding: 45px 16px;
          }

          .experience-badge-wrapper {
            margin-bottom: 18px;
          }

          .experience-badge {
            padding: 9px 16px;

            gap: 8px;

            font-size: 10px;

            letter-spacing: 1.6px;
          }

          .experience-badge svg {
            width: 16px;
            height: 16px;
          }

          .experience-main-heading {
            font-size: 30px;

            line-height: 1.4;

            letter-spacing: -0.4px;
          }

          .experience-gold-heading {
            margin-top: 6px;
          }

          .experience-divider {
            gap: 11px;

            margin: 23px auto;
          }

          .experience-divider-left,
          .experience-divider-right {
            width: 65px;
          }

          .experience-divider-diamond {
            width: 8px;
            height: 8px;
          }

          .experience-main-description {
            font-size: 15px;

            line-height: 1.85;

            margin-bottom: 30px;
          }

          .experience-features-grid {
            grid-template-columns: 1fr;

            gap: 17px;
          }

          .experience-feature-card {
            min-height: auto;

            padding: 29px 22px;

            border-radius: 18px;
          }

          .experience-icon-wrapper {
            width: 85px;
            height: 85px;

            margin-bottom: 18px;
          }

          .experience-icon-circle {
            width: 65px;
            height: 65px;
          }

          .experience-icon-circle svg {
            width: 27px;
            height: 27px;
          }

          .experience-feature-title {
            font-size: 24px;
          }

          .experience-feature-description {
            max-width: 400px;

            font-size: 15px;

            line-height: 1.8;
          }

          .experience-card-divider {
            margin: 15px auto;
          }

          .experience-bottom-border {
            margin-top: 32px;
          }
        }

        /* ======================================
           SMALL MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 480px) {

          .premium-experience {
            padding: 38px 12px;
          }

          .experience-main-heading {
            font-size: 26px;

            line-height: 1.4;
          }

          .experience-main-description {
            font-size: 14px;

            line-height: 1.9;
          }

          .experience-features-grid {
            gap: 14px;
          }

          .experience-feature-card {
            padding: 25px 18px;

            border-radius: 16px;
          }

          .experience-icon-wrapper {
            width: 80px;
            height: 80px;
          }

          .experience-icon-circle {
            width: 61px;
            height: 61px;
          }

          .experience-icon-circle svg {
            width: 25px;
            height: 25px;
          }

          .experience-feature-title {
            font-size: 22px;
          }

          .experience-feature-description {
            font-size: 14px;
          }

          .experience-bottom-border {
            margin-top: 28px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE
        ====================================== */

        @media (max-width: 380px) {

          .premium-experience {
            padding: 32px 10px;
          }

          .experience-main-heading {
            font-size: 23px;
          }

          .experience-badge {
            font-size: 9px;

            letter-spacing: 1.3px;
          }

          .experience-feature-card {
            padding: 23px 16px;
          }

          .experience-feature-title {
            font-size: 21px;
          }

          .experience-feature-description {
            font-size: 14px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .experience-feature-card,
          .experience-icon-circle {
            transition: none !important;
          }

          .experience-feature-card:hover,
          .experience-feature-card:hover
          .experience-icon-circle {
            transform: none !important;
          }
        }

      `}</style>

      {/* ======================================
          MAIN PREMIUM SECTION
      ====================================== */}

      <section
        className="premium-experience"
        aria-labelledby="experience-main-heading"
      >
        {/* Golden Top Border */}

        <div
          className="experience-top-border"
          aria-hidden="true"
        />

        {/* Original Background Image - Disabled */}

        {/*
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-purple-900/80">
          <img
            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
            alt="Luxury Background"
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        */}

        <div className="experience-container">

          {/* ==================================
              ORIGINAL PREMIUM BADGE
          ================================== */}

          <div className="experience-badge-wrapper">

            <div className="experience-badge">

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

              <span>Premium Experience</span>

            </div>

          </div>

          {/* ==================================
              ORIGINAL MAIN HEADING
          ================================== */}

          <h2
            id="experience-main-heading"
            className="experience-main-heading"
          >
            ENJOY THE FINEST ESCORTS EXPERIENCE WITH{" "}

            <span className="experience-gold-heading">
              OUR HIGH PROFILE CALL GIRLS
            </span>
          </h2>

          {/* Golden Divider */}

          <div
            className="experience-divider"
            aria-hidden="true"
          >
            <div className="experience-divider-left" />

            <div className="experience-divider-diamond" />

            <div className="experience-divider-right" />
          </div>

          {/* ==================================
              ORIGINAL DESCRIPTION
          ================================== */}

          <p className="experience-main-description">
            Discover Hyderabad's most exclusive companionship service with
            sophisticated ladies offering premium entertainment and unforgettable
            moments.
          </p>

          {/* ==================================
              ORIGINAL FEATURES GRID
          ================================== */}

          <ul className="experience-features-grid">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <li
                  key={feature.id}
                  className="experience-feature-wrapper"
                >

                  {/* Premium Card */}

                  <div className="experience-feature-card">

                    <div className="experience-feature-content">

                      {/* Original Feature Icon */}

                      <div
                        className="experience-icon-wrapper"
                        aria-hidden="true"
                      >

                        <div className="experience-icon-ring" />

                        <div className="experience-icon-circle">

                          <Icon
                            size={32}
                            color={feature.color}
                            aria-hidden="true"
                          />

                        </div>

                      </div>

                      {/* Original Feature Title */}

                      <h3 className="experience-feature-title">
                        {feature.title}
                      </h3>

                      {/* Small Golden Divider */}

                      <div
                        className="experience-card-divider"
                        aria-hidden="true"
                      />

                      {/* Original Feature Description */}

                      <p className="experience-feature-description">
                        {feature.description}
                      </p>

                    </div>

                  </div>

                </li>
              );
            })}

          </ul>

          {/* Original Book Now Button - Disabled */}

          {/*
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-12 rounded-full
            text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
            Book Now
          </button>
          */}

          {/* Bottom Golden Border */}

          <div
            className="experience-bottom-border"
            aria-hidden="true"
          />

        </div>
      </section>
    </>
  );
};

export default PremiumExperience;