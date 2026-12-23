import React from "react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  MapPin,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { locations } from "../seo/seoData.js";

// ==========================================
// HYDERABAD AREAS COMPONENT
// ==========================================

const Areas = () => {
  const { pathname } = useLocation();

  // ========================================
  // AUTOMATIC PAGE DETECTION
  // ========================================

  const currentPath =
    pathname.replace(/\/+$/, "") || "/";

  const isLocationPage =
    currentPath === "/locations";

  // Homepage = H2
  // Locations Page = H1

  const HeadingTag = isLocationPage
    ? "h1"
    : "h2";

  // ========================================
  // AUTOMATIC LOCATION DATA
  // ========================================

  const areas = locations;

  return (
    <>
      <style>{`

        /* ======================================
           MAIN SECTION
        ====================================== */

        .premium-areas {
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
              rgba(212,175,55,0.065),
              transparent 55%
            ),
            linear-gradient(
              180deg,
              #050505 0%,
              #0d0d0d 50%,
              #050505 100%
            );

          color: #ffffff;
        }

        .premium-areas *,
        .premium-areas *::before,
        .premium-areas *::after {
          box-sizing: border-box;
        }

        /* ======================================
           MAIN CONTAINER
        ====================================== */

        .premium-areas .areas-container {
          position: relative;

          width: 100%;

          max-width: 1280px;

          margin: 0 auto;

          padding: 0;

          z-index: 1;
        }

        /* ======================================
           HEADER SECTION
        ====================================== */

        .premium-areas .areas-header {
          position: relative;

          width: 100%;

          max-width: 900px;

          margin: 0 auto 45px;

          text-align: center;
        }

        /* ======================================
           GOLDEN BADGE
        ====================================== */

        .premium-areas .areas-badge {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 10px;

          padding: 10px 19px;

          margin: 0 0 22px;

          border-radius: 50px;

          border: 1px solid
            rgba(212,175,55,0.28);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.12),
            rgba(212,175,55,0.035)
          );

          color: #e8c76a;

          font-size: 11px;
          font-weight: 600;

          letter-spacing: 2px;

          line-height: 1.4;

          text-transform: uppercase;

          box-shadow:
            inset 0 1px 0
            rgba(255,255,255,0.04);
        }

        .premium-areas .areas-badge-icon {
          flex-shrink: 0;

          color: #f5d779;

          pointer-events: none;
        }

        /* ======================================
           PREMIUM HEADING
        ====================================== */

        .premium-areas .areas-heading {
          display: block;

          width: 100%;

          max-width: 900px;

          margin: 0 auto;

          padding: 0;

          color: #f6f2e9;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(32px, 4vw, 52px);

          font-weight: 500;

          line-height: 1.25;

          letter-spacing: -0.8px;

          text-align: center;

          text-wrap: balance;
        }

        .premium-areas .areas-heading-gold {
          background: linear-gradient(
            120deg,
            #fff1b8 0%,
            #f5d779 30%,
            #d4af37 60%,
            #f8df91 100%
          );

          color: #e8c76a;

          -webkit-background-clip: text;
          background-clip: text;

          -webkit-text-fill-color: transparent;
        }

        /* ======================================
           SEO DESCRIPTION
        ====================================== */

        .premium-areas .areas-description {
          width: 100%;

          max-width: 790px;

          margin: 20px auto 0;

          padding: 0;

          color: #c9c9c9;

          font-size: 18px;

          font-weight: 400;

          line-height: 1.9;

          letter-spacing: 0.1px;

          text-align: center;

          overflow-wrap: break-word;
        }

        /* ======================================
           PREMIUM GOLDEN DIVIDER
        ====================================== */

        .premium-areas .areas-divider {
          display: flex;

          align-items: center;
          justify-content: center;

          gap: 13px;

          margin: 28px auto 0;

          pointer-events: none;
        }

        .premium-areas .areas-divider-left,
        .premium-areas .areas-divider-right {
          width: 85px;
          height: 1px;
        }

        .premium-areas .areas-divider-left {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.85)
          );
        }

        .premium-areas .areas-divider-right {
          background: linear-gradient(
            90deg,
            rgba(212,175,55,0.85),
            transparent
          );
        }

        .premium-areas .areas-divider-diamond {
          width: 9px;
          height: 9px;

          transform: rotate(45deg);

          background: linear-gradient(
            135deg,
            #fff0b0,
            #d4af37
          );

          box-shadow:
            0 0 12px rgba(212,175,55,0.42);
        }

        /* ======================================
           LOCATION GRID
        ====================================== */

        .premium-areas .areas-grid {
          display: grid;

          grid-template-columns:
            repeat(4, minmax(0, 1fr));

          gap: 18px;

          width: 100%;

          margin: 0;
          padding: 0;

          list-style: none;
        }

        .premium-areas .areas-card-wrapper {
          position: relative;

          width: 100%;

          min-width: 0;

          margin: 0;
          padding: 0;
        }

        /* ======================================
           PREMIUM LOCATION CARD
        ====================================== */

        .premium-areas .areas-card {
          position: relative;

          display: flex;

          justify-content: space-between;
          align-items: center;

          gap: 12px;

          width: 100%;
          height: 100%;

          min-height: 88px;

          padding: 18px 20px;

          margin: 0;

          border-radius: 16px;

          border: 1px solid
            rgba(212,175,55,0.17);

          background: linear-gradient(
            125deg,
            #171612 0%,
            #121212 45%,
            #0f0f0f 100%
          );

          color: #f0f0f0;

          text-decoration: none;

          cursor: pointer;

          touch-action: manipulation;

          -webkit-tap-highlight-color:
            transparent;

          box-shadow:
            0 5px 15px rgba(0,0,0,0.17),
            inset 0 1px 0
            rgba(255,255,255,0.025);

          transition:
            transform 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease,
            background-color 0.25s ease;
        }

        /* ======================================
           LOCATION CONTENT
        ====================================== */

        .premium-areas .areas-card-content {
          position: relative;

          display: flex;

          align-items: center;

          gap: 14px;

          min-width: 0;

          flex: 1;

          z-index: 1;
        }

        /* ======================================
           GOLDEN LOCATION ICON
        ====================================== */

        .premium-areas .areas-icon {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: center;

          width: 44px;
          height: 44px;

          flex-shrink: 0;

          border-radius: 13px;

          border: 1px solid
            rgba(212,175,55,0.2);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.15),
            rgba(212,175,55,0.045)
          );

          color: #e8c76a;

          transition:
            color 0.25s ease,
            background-color 0.25s ease,
            border-color 0.25s ease;
        }

        .premium-areas .areas-icon svg {
          display: block;

          flex-shrink: 0;

          pointer-events: none;
        }

        /* ======================================
           LOCATION NAME
        ====================================== */

        .premium-areas .areas-name {
          display: block;

          min-width: 0;

          color: #e9e9e9;

          font-size: 15px;
          font-weight: 500;

          line-height: 1.5;

          letter-spacing: 0.15px;

          text-align: left;

          overflow-wrap: break-word;

          transition: color 0.25s ease;
        }

        /* ======================================
           LOCATION ARROW
        ====================================== */

        .premium-areas .areas-arrow {
          display: flex;

          align-items: center;
          justify-content: center;

          width: 30px;
          height: 30px;

          flex-shrink: 0;

          border-radius: 9px;

          color: #a68c4c;

          background: rgba(212,175,55,0.035);

          pointer-events: none;

          transition:
            transform 0.25s ease,
            color 0.25s ease,
            background-color 0.25s ease;
        }

        /* ======================================
           DESKTOP HOVER EFFECT
        ====================================== */

        @media (hover: hover) and (pointer: fine) {

          .premium-areas .areas-card:hover {
            transform: translateY(-4px);

            border-color:
              rgba(212,175,55,0.55);

            background: linear-gradient(
              125deg,
              #211c10,
              #171510,
              #111111
            );

            box-shadow:
              0 10px 28px rgba(0,0,0,0.4),
              0 0 18px rgba(212,175,55,0.08);
          }

          .premium-areas
          .areas-card:hover
          .areas-name {
            color: #f8dc83;
          }

          .premium-areas
          .areas-card:hover
          .areas-icon {
            color: #fff0b5;

            border-color:
              rgba(212,175,55,0.45);

            background: rgba(212,175,55,0.19);
          }

          .premium-areas
          .areas-card:hover
          .areas-arrow {
            color: #f5d779;

            background: rgba(212,175,55,0.1);

            transform: translate(2px, -2px);
          }
        }

        /* ======================================
           MOBILE TOUCH FEEDBACK
        ====================================== */

        .premium-areas .areas-card:active {
          border-color: rgba(212,175,55,0.6);

          background: #211c10;
        }

        /* ======================================
           KEYBOARD ACCESSIBILITY
        ====================================== */

        .premium-areas .areas-card:focus-visible {
          outline: 2px solid #f5d779;

          outline-offset: 4px;

          border-color: #d4af37;
        }

        /* ======================================
           BOTTOM GOLDEN BORDER
        ====================================== */

        .premium-areas .areas-bottom-border {
          position: relative;

          width: 100%;
          height: 1px;

          margin: 55px auto 0;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.1),
            rgba(212,175,55,0.6),
            rgba(212,175,55,0.1),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           LAPTOP RESPONSIVE
        ====================================== */

        @media (max-width: 1150px) {

          .premium-areas .areas-grid {
            gap: 15px;
          }

          .premium-areas .areas-card {
            min-height: 82px;

            padding: 16px;
          }

          .premium-areas .areas-card-content {
            gap: 11px;
          }

          .premium-areas .areas-icon {
            width: 40px;
            height: 40px;
          }

          .premium-areas .areas-name {
            font-size: 14px;
          }

          .premium-areas .areas-arrow {
            width: 26px;
            height: 26px;
          }
        }

        /* ======================================
           TABLET RESPONSIVE
        ====================================== */

        @media (max-width: 1023px) {

          .premium-areas {
            padding: 60px 20px;
          }

          .premium-areas .areas-header {
            margin-bottom: 38px;
          }

          .premium-areas .areas-heading {
            font-size: 39px;
          }

          .premium-areas .areas-description {
            font-size: 16px;
          }

          .premium-areas .areas-grid {
            grid-template-columns:
              repeat(3, minmax(0, 1fr));

            gap: 14px;
          }

          .premium-areas .areas-card {
            min-height: 78px;

            padding: 15px;

            border-radius: 14px;
          }

          .premium-areas .areas-name {
            font-size: 14px;
          }

          .premium-areas .areas-icon {
            width: 38px;
            height: 38px;

            border-radius: 11px;
          }
        }

        /* ======================================
           MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 767px) {

          .premium-areas {
            padding: 48px 16px;
          }

          .premium-areas .areas-header {
            margin-bottom: 30px;
          }

          .premium-areas .areas-heading {
            font-size: 32px;

            line-height: 1.32;

            letter-spacing: -0.4px;
          }

          .premium-areas .areas-description {
            margin-top: 16px;

            font-size: 15px;

            line-height: 1.85;
          }

          .premium-areas .areas-badge {
            padding: 8px 15px;

            gap: 8px;

            margin-bottom: 17px;

            font-size: 10px;

            letter-spacing: 1.6px;
          }

          .premium-areas .areas-badge-icon {
            width: 13px;
            height: 13px;
          }

          .premium-areas .areas-divider {
            margin-top: 23px;

            gap: 10px;
          }

          .premium-areas .areas-divider-left,
          .premium-areas .areas-divider-right {
            width: 65px;
          }

          .premium-areas .areas-divider-diamond {
            width: 8px;
            height: 8px;
          }

          .premium-areas .areas-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            gap: 12px;
          }

          .premium-areas .areas-card {
            min-height: 72px;

            padding: 13px;

            gap: 8px;

            border-radius: 13px;
          }

          .premium-areas .areas-card-content {
            gap: 10px;
          }

          .premium-areas .areas-icon {
            width: 36px;
            height: 36px;

            border-radius: 10px;
          }

          .premium-areas .areas-icon svg {
            width: 19px;
            height: 19px;
          }

          .premium-areas .areas-name {
            font-size: 13px;

            font-weight: 500;

            line-height: 1.45;
          }

          .premium-areas .areas-arrow {
            display: none;
          }

          .premium-areas .areas-bottom-border {
            margin-top: 38px;
          }
        }

        /* ======================================
           SMALL MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 480px) {

          .premium-areas {
            padding: 40px 12px;
          }

          .premium-areas .areas-heading {
            font-size: 28px;

            line-height: 1.35;
          }

          .premium-areas .areas-description {
            font-size: 14px;

            line-height: 1.9;
          }

          .premium-areas .areas-grid {
            gap: 10px;
          }

          .premium-areas .areas-card {
            padding: 11px 10px;

            min-height: 68px;

            border-radius: 12px;
          }

          .premium-areas .areas-card-content {
            gap: 8px;
          }

          .premium-areas .areas-icon {
            width: 33px;
            height: 33px;

            border-radius: 9px;
          }

          .premium-areas .areas-icon svg {
            width: 17px;
            height: 17px;
          }

          .premium-areas .areas-name {
            font-size: 12px;

            line-height: 1.5;

            letter-spacing: 0;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE
        ====================================== */

        @media (max-width: 350px) {

          .premium-areas {
            padding: 35px 10px;
          }

          .premium-areas .areas-heading {
            font-size: 25px;
          }

          .premium-areas .areas-description {
            font-size: 13px;
          }

          .premium-areas .areas-grid {
            gap: 8px;
          }

          .premium-areas .areas-card {
            min-height: 64px;

            padding: 10px 8px;
          }

          .premium-areas .areas-card-content {
            gap: 6px;
          }

          .premium-areas .areas-icon {
            width: 29px;
            height: 29px;
          }

          .premium-areas .areas-icon svg {
            width: 16px;
            height: 16px;
          }

          .premium-areas .areas-name {
            font-size: 11px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .premium-areas .areas-card,
          .premium-areas .areas-name,
          .premium-areas .areas-icon,
          .premium-areas .areas-arrow {
            transition: none !important;
          }

          .premium-areas .areas-card:hover {
            transform: none;
          }
        }

      `}</style>

      {/* ======================================
          MAIN AREAS SECTION
      ====================================== */}

      <section
        className="premium-areas"
        aria-labelledby="areas-heading"
      >
        <div className="areas-container">

          {/* ==================================
              PREMIUM HEADER
          ================================== */}

          <div className="areas-header">

            {/* Golden Badge */}

            <div className="areas-badge">
              <Sparkles
                size={15}
                className="areas-badge-icon"
                aria-hidden="true"
              />

              <span>Explore Locations</span>

              <Sparkles
                size={15}
                className="areas-badge-icon"
                aria-hidden="true"
              />
            </div>

            {/* Automatic SEO Heading */}

            <HeadingTag
              id="areas-heading"
              className="areas-heading"
              data-seo-title={
                isLocationPage ? "true" : undefined
              }
            >
              Popular Escorts Service Areas in{" "}

              <span className="areas-heading-gold">
                Hyderabad
              </span>
            </HeadingTag>

            {/* Automatic SEO Description */}

            {isLocationPage && (
              <p
                className="areas-description"
                data-seo-description="true"
              >
                Explore Hyderabad escort service listings
                across {areas.length} locations, including
                Jubilee Hills, Gachibowli, Kukatpally and
                Hitech City. Browse profiles by area.
              </p>
            )}

            {/* Golden Divider */}

            <div
              className="areas-divider"
              aria-hidden="true"
            >
              <div className="areas-divider-left" />

              <div className="areas-divider-diamond" />

              <div className="areas-divider-right" />
            </div>
          </div>

          {/* ==================================
              AUTOMATIC LOCATION GRID
          ================================== */}

          <ul className="areas-grid">
            {areas.map(({ name, slug }) => (
              <li
                key={slug}
                className="areas-card-wrapper"
              >
                <Link
                  to={`/locations/${slug}`}
                  className="areas-card"
                >
                  {/* Location Content */}

                  <div className="areas-card-content">

                    <div className="areas-icon">
                      <MapPin
                        size={21}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>

                    <span className="areas-name">
                      {name}
                    </span>
                  </div>

                  {/* Desktop Arrow */}

                  <div className="areas-arrow">
                    <ArrowUpRight
                      size={19}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {/* Bottom Golden Border */}

          <div
            className="areas-bottom-border"
            aria-hidden="true"
          />
        </div>
      </section>
    </>
  );
};

export default Areas;