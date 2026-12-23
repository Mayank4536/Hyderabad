import React from "react";
import { Link, useLocation } from "react-router-dom";

import {
  MapPin,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const Areas = () => {
  // ==========================================
  // AUTOMATIC PAGE DETECTION
  // ==========================================

  const { pathname } = useLocation();

  const currentPath =
    pathname.replace(/\/+$/, "") || "/";

  const isLocationPage =
    currentPath === "/locations";

  // Homepage = H2
  // Locations Page = H1

  const HeadingTag = isLocationPage ? "h1" : "h2";

  // ==========================================
  // HYDERABAD LOCAL AREAS
  // ==========================================

  const areas = [
    { name: "Jubilee Hills", slug: "jubilee-hills" },
    { name: "Amberpet", slug: "amberpet" },
    { name: "Hitech City", slug: "hitech-city" },
    { name: "Begumpet", slug: "begumpet" },
    { name: "Hussain Sagar", slug: "hussain-sagar" },
    { name: "Kondapur", slug: "kondapur" },
    { name: "Manikonda", slug: "manikonda" },
    { name: "Gachibowli", slug: "gachibowli" },
    { name: "Charminar", slug: "charminar" },
    { name: "Musheerabad", slug: "musheerabad" },
    { name: "Miyapur", slug: "miyapur" },
    { name: "Himayatnagar", slug: "himayatnagar" },
    { name: "Kukatpally", slug: "kukatpally" },
    { name: "LB Nagar", slug: "lb-nagar" },
    { name: "Mallampet", slug: "mallampet" },
    { name: "Warangal Highway", slug: "warangal-highway" },
    { name: "Bowrampet", slug: "bowrampet" },
    { name: "Shaikpet", slug: "shaikpet" },
    { name: "Secunderabad", slug: "secunderabad" },
    { name: "Kollur", slug: "kollur" },
    { name: "Narsapur", slug: "narsapur" },
    { name: "Shahbaad", slug: "shahbaad" },
    { name: "Dhoolpet", slug: "dhoolpet" },
    { name: "Jam Bagh", slug: "jam-bagh" },
  ];

  return (
    <>
      {/* ======================================
          PREMIUM CUSTOM CSS
      ====================================== */}

      <style>{`

        /* MAIN SECTION */

        .premium-areas {
          position: relative;
          width: 100%;
          padding: 75px 20px;
          overflow: hidden;
          isolation: isolate;

          background: linear-gradient(
            180deg,
            #050505 0%,
            #0d0d0d 50%,
            #050505 100%
          );
        }

        .premium-areas *,
        .premium-areas *::before,
        .premium-areas *::after {
          box-sizing: border-box;
        }

        /* PREMIUM BACKGROUND GLOW */

        .premium-areas::before {
          content: "";
          position: absolute;
          top: -250px;
          left: -250px;
          width: 650px;
          height: 650px;
          border-radius: 50%;
          pointer-events: none;
          z-index: -1;

          background: radial-gradient(
            circle,
            rgba(212,175,55,0.09),
            transparent 70%
          );
        }

        .premium-areas::after {
          content: "";
          position: absolute;
          bottom: -250px;
          right: -250px;
          width: 650px;
          height: 650px;
          border-radius: 50%;
          pointer-events: none;
          z-index: -1;

          background: radial-gradient(
            circle,
            rgba(212,175,55,0.08),
            transparent 70%
          );
        }

        /* MAIN CONTAINER */

        .areas-container {
          position: relative;
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          z-index: 1;
        }

        /* HEADER SECTION */

        .areas-header {
          text-align: center;
          margin-bottom: 48px;
          animation: areasFadeUp 0.7s ease both;
        }

        /* GOLDEN BADGE */

        .areas-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 9px 20px;
          margin-bottom: 20px;
          color: #f5d779;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          border-radius: 50px;

          border: 1px solid rgba(212,175,55,0.3);

          background: rgba(212,175,55,0.07);

          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .areas-badge-icon {
          color: #f5d779;
          animation: areasSparkle 3s ease-in-out infinite;
        }

        @keyframes areasSparkle {
          0%, 100% {
            opacity: 0.65;
            transform: scale(1);
          }

          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }

        /* MAIN HEADING */

        .areas-heading {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 500;
          line-height: 1.25;
          letter-spacing: -1px;
        }

        .areas-heading-gold {
          display: inline-block;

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

          animation: areasGoldShine 6s linear infinite;
        }

        @keyframes areasGoldShine {
          0% {
            background-position: 0% center;
          }

          100% {
            background-position: 200% center;
          }
        }

        /* LOCATION PAGE DESCRIPTION */

        .areas-description {
          max-width: 768px;
          margin: 20px auto 0;
          padding: 0 16px;
          color: #d6d3d1;
          font-size: 18px;
          font-weight: 400;
          line-height: 32px;
          text-align: center;
          letter-spacing: 0.2px;
          overflow-wrap: anywhere;
        }

        /* GOLDEN DIVIDER */

        .areas-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 24px;
        }

        .areas-divider-left {
          width: 100px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .areas-divider-right {
          width: 100px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .areas-divider-diamond {
          width: 8px;
          height: 8px;
          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 12px rgba(212,175,55,0.65);
        }

        /* LOCATIONS GRID */

        .areas-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
        }

        .areas-card-wrapper {
          min-width: 0;
          animation: areasFadeUp 0.55s ease both;
        }

        @keyframes areasFadeUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* LOCATION CARD */

        .areas-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: 100%;
          height: 100%;
          min-height: 82px;
          padding: 18px 20px;
          border-radius: 16px;
          text-decoration: none;
          color: #eeeeee;

          background: linear-gradient(
            135deg,
            rgba(255,255,255,0.065),
            rgba(255,255,255,0.018)
          );

          border: 1px solid rgba(212,175,55,0.17);

          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);

          box-shadow:
            0 5px 18px rgba(0,0,0,0.22),
            inset 0 1px 0 rgba(255,255,255,0.03);

          transition:
            transform 0.35s ease,
            border-color 0.35s ease,
            box-shadow 0.35s ease,
            background-color 0.35s ease;
        }

        .areas-card::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: 0;
          pointer-events: none;

          background: linear-gradient(
            120deg,
            rgba(212,175,55,0.16),
            rgba(212,175,55,0.025)
          );

          transition: opacity 0.4s ease;
        }

        .areas-card::after {
          content: "";
          position: absolute;
          top: 0;
          left: -130%;
          width: 65%;
          height: 100%;
          z-index: -1;
          pointer-events: none;
          transform: skewX(-25deg);

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,224,130,0.11),
            transparent
          );

          transition: left 0.7s ease;
        }

        /* CARD HOVER EFFECT */

        .areas-card:hover {
          transform: translateY(-5px);
          border-color: rgba(212,175,55,0.65);

          box-shadow:
            0 12px 35px rgba(0,0,0,0.4),
            0 0 22px rgba(212,175,55,0.09);
        }

        .areas-card:hover::before {
          opacity: 1;
        }

        .areas-card:hover::after {
          left: 150%;
        }

        .areas-card:active {
          transform: scale(0.97);
        }

        .areas-card:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        /* CARD CONTENT */

        .areas-card-content {
          display: flex;
          align-items: center;
          gap: 14px;
          min-width: 0;
        }

        /* LOCATION ICON */

        .areas-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 44px;
          height: 44px;
          border-radius: 13px;
          color: #f5d779;

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.15),
            rgba(212,175,55,0.04)
          );

          border: 1px solid rgba(212,175,55,0.19);

          transition: all 0.35s ease;
        }

        .areas-card:hover .areas-icon {
          color: #111111;

          background: linear-gradient(
            135deg,
            #f5d779,
            #d4af37
          );

          border-color: #f5d779;
          transform: scale(1.08);

          box-shadow:
            0 4px 18px rgba(212,175,55,0.25);
        }

        /* LOCATION NAME */

        .areas-name {
          color: #e8e8e8;
          font-size: 15px;
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: 0.2px;
          overflow-wrap: anywhere;
          transition: color 0.3s ease;
        }

        .areas-card:hover .areas-name {
          color: #f5d779;
        }

        /* LOCATION ARROW */

        .areas-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #888888;

          transition:
            color 0.3s ease,
            transform 0.3s ease;
        }

        .areas-card:hover .areas-arrow {
          color: #f5d779;
          transform: translate(3px, -3px);
        }

        /* BOTTOM GOLDEN BORDER */

        .areas-bottom-border {
          width: 100%;
          height: 1px;
          margin-top: 55px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.15),
            rgba(212,175,55,0.55),
            rgba(212,175,55,0.15),
            transparent
          );
        }

        /* ====================================
           TABLET RESPONSIVE
        ==================================== */

        @media (max-width: 1023px) {

          .premium-areas {
            padding: 60px 20px;
          }

          .areas-description {
            font-size: 16px;
            line-height: 30px;
          }

          .areas-grid {
            grid-template-columns:
              repeat(3, minmax(0, 1fr));
            gap: 15px;
          }

          .areas-card {
            padding: 16px;
            min-height: 76px;
          }

          .areas-card-content {
            gap: 12px;
          }

          .areas-icon {
            width: 40px;
            height: 40px;
          }

          .areas-name {
            font-size: 14px;
          }
        }

        /* ====================================
           MOBILE RESPONSIVE
        ==================================== */

        @media (max-width: 767px) {

          .premium-areas {
            padding: 48px 15px;
          }

          .areas-header {
            margin-bottom: 32px;
          }

          .areas-heading {
            font-size: 32px;
            line-height: 1.35;
            letter-spacing: -0.5px;
          }

          .areas-description {
            margin-top: 16px;
            padding: 0 8px;
            font-size: 15px;
            line-height: 27px;
            letter-spacing: 0;
          }

          .areas-badge {
            padding: 8px 15px;
            font-size: 10px;
            letter-spacing: 2px;
            gap: 8px;
            margin-bottom: 16px;
          }

          .areas-divider {
            margin-top: 18px;
          }

          .areas-divider-left,
          .areas-divider-right {
            width: 70px;
          }

          .areas-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .areas-card {
            min-height: 70px;
            padding: 13px 12px;
            border-radius: 13px;
            gap: 5px;
          }

          .areas-card-content {
            gap: 9px;
          }

          .areas-icon {
            width: 34px;
            height: 34px;
            border-radius: 10px;
          }

          .areas-icon svg {
            width: 17px;
            height: 17px;
          }

          .areas-name {
            font-size: 13px;
            font-weight: 500;
            letter-spacing: 0;
          }

          .areas-arrow svg {
            width: 15px;
            height: 15px;
          }

          .areas-bottom-border {
            margin-top: 35px;
          }
        }

        /* ====================================
           SMALL MOBILE
        ==================================== */

        @media (max-width: 480px) {

          .premium-areas {
            padding: 40px 12px;
          }

          .areas-grid {
            gap: 10px;
          }

          .areas-heading {
            font-size: 28px;
          }

          .areas-description {
            font-size: 14px;
            line-height: 26px;
            padding: 0 5px;
          }

          .areas-card {
            padding: 12px 10px;
            min-height: 64px;
          }

          .areas-card-content {
            gap: 8px;
          }

          .areas-icon {
            width: 31px;
            height: 31px;
            border-radius: 9px;
          }

          .areas-icon svg {
            width: 16px;
            height: 16px;
          }

          .areas-name {
            font-size: 12px;
          }

          .areas-arrow {
            display: none;
          }
        }

        /* ====================================
           EXTRA SMALL MOBILE
        ==================================== */

        @media (max-width: 350px) {

          .areas-card {
            padding: 10px 8px;
          }

          .areas-heading {
            font-size: 26px;
          }

          .areas-icon {
            width: 28px;
            height: 28px;
          }

          .areas-name {
            font-size: 11px;
          }

          .areas-description {
            font-size: 13px;
            line-height: 24px;
          }
        }

        /* ====================================
           REDUCED MOTION SUPPORT
        ==================================== */

        @media (prefers-reduced-motion: reduce) {

          .premium-areas *,
          .premium-areas *::before,
          .premium-areas *::after {
            animation: none !important;
            transition: none !important;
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

          {/* ====================================
              PREMIUM HEADING SECTION
          ==================================== */}

          <div className="areas-header">

            {/* Original Golden Badge */}

            <div className="areas-badge">

              <Sparkles
                size={15}
                className="areas-badge-icon"
                aria-hidden="true"
              />

              <span>
                Explore Locations
              </span>

              <Sparkles
                size={15}
                className="areas-badge-icon"
                aria-hidden="true"
              />

            </div>

            {/* ==================================
                AUTOMATIC SEO HEADING

                HOMEPAGE = H2
                LOCATIONS PAGE = H1
            ================================== */}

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

            {/* ==================================
                LOCATION PAGE SEO DESCRIPTION
            ================================== */}

            {isLocationPage && (
              <p
                data-seo-description
                className="areas-description"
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

              <div className="areas-divider-left"></div>

              <div className="areas-divider-diamond"></div>

              <div className="areas-divider-right"></div>

            </div>

          </div>

          {/* ====================================
              HYDERABAD AREAS GRID
          ==================================== */}

          <div className="areas-grid">

            {areas.map((item, index) => (
              <div
                key={item.slug}
                className="areas-card-wrapper"
                style={{
                  animationDelay: `${index * 0.035}s`,
                }}
              >

                <Link
                  to={`/locations/${item.slug}`}
                  className="areas-card"
                >

                  {/* Location Icon and Name */}

                  <div className="areas-card-content">

                    <div className="areas-icon">

                      <MapPin
                        size={21}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />

                    </div>

                    <span className="areas-name">
                      {item.name}
                    </span>

                  </div>

                  {/* Animated Arrow */}

                  <div className="areas-arrow">

                    <ArrowUpRight
                      size={19}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />

                  </div>

                </Link>

              </div>
            ))}

          </div>

          {/* ====================================
              BOTTOM GOLDEN BORDER
          ==================================== */}

          <div
            className="areas-bottom-border"
            aria-hidden="true"
          ></div>

        </div>

      </section>
    </>
  );
};

export default Areas;