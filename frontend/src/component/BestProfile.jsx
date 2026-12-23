import React, {
  useContext,
  useMemo,
} from "react";

import { AppContext } from "../context/AppContext";

import { locations } from "../seo/seoData.js";
import ProfileItem from "./ProfileItem";

import { Crown } from "lucide-react";

// ==========================================
// BEST PROFILE COMPONENT
// ==========================================

// Use the same display sequence as AllProfile, before bestseller filtering.
const areaLabels = locations.flatMap(({ name }, index) =>
  index % 5 === 0 || index % 5 === 3 ? [name, name] : [name]
);

const BestProfile = () => {
  const { profiles } = useContext(AppContext);

  // ========================================
  // AUTOMATIC BESTSELLER PROFILES
  // ========================================

  const bestSeller = useMemo(() => {
    if (!Array.isArray(profiles)) {
      return [];
    }

    return profiles
      .filter(Boolean)
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => item.bestseller)
      .slice(0, 8);
  }, [profiles]);

  return (
    <>
      <style>{`

        /* ======================================
           MAIN PROFILE SECTION
        ====================================== */

        .best-profile-section {
          position: relative;

          display: block;

          width: 100%;
          max-width: 100%;

          margin: 0;

          padding: 65px 20px;

          isolation: isolate;

          box-sizing: border-box;

          background:
            radial-gradient(
              ellipse at 10% 10%,
              rgba(212,175,55,0.065),
              transparent 45%
            ),
            radial-gradient(
              ellipse at 95% 90%,
              rgba(212,175,55,0.045),
              transparent 45%
            ),
            linear-gradient(
              180deg,
              #050505 0%,
              #0d0d0d 50%,
              #050505 100%
            );

          color: #ffffff;
        }

        .best-profile-section *,
        .best-profile-section *::before,
        .best-profile-section *::after {
          box-sizing: border-box;
        }

        /* ======================================
           MAIN CONTAINER
        ====================================== */

        .best-profile-container {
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

        .best-profile-header {
          position: relative;

          width: 100%;

          max-width: 1100px;

          margin: 0 auto 45px;

          padding: 0;

          text-align: center;
        }

        /* ======================================
           PREMIUM EXCLUSIVE BADGE
        ====================================== */

        .best-profile-badge-wrapper {
          display: flex;

          justify-content: center;
          align-items: center;

          width: 100%;

          margin-bottom: 23px;
        }

        .best-profile-badge {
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

          line-height: 1.4;

          letter-spacing: 2.3px;

          text-transform: uppercase;

          box-shadow:
            inset 0 1px 0
            rgba(255,255,255,0.04),
            0 5px 20px
            rgba(0,0,0,0.12);
        }

        .best-profile-badge svg {
          display: block;

          flex-shrink: 0;

          color: #f5d779;

          pointer-events: none;
        }

        /* ======================================
           ORIGINAL H2 HEADING
        ====================================== */

        .best-profile-heading {
          display: block;

          width: 100%;

          max-width: 1000px;

          margin: 0 auto;

          padding: 0;

          color: #f6f2e9;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(32px, 4vw, 52px);

          font-weight: 500;

          line-height: 1.3;

          letter-spacing: -0.8px;

          text-align: center;

          text-wrap: balance;

          overflow-wrap: break-word;
        }

        .best-profile-heading-gold {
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
           GOLDEN DIVIDER
        ====================================== */

        .best-profile-divider {
          display: flex;

          align-items: center;
          justify-content: center;

          gap: 14px;

          width: 100%;

          margin: 28px auto 32px;

          pointer-events: none;
        }

        .best-divider-left,
        .best-divider-right {
          width: 90px;
          height: 1px;
        }

        .best-divider-left {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.85)
          );
        }

        .best-divider-right {
          background: linear-gradient(
            90deg,
            rgba(212,175,55,0.85),
            transparent
          );
        }

        .best-divider-diamond {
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
           ORIGINAL DESCRIPTION CONTENT
        ====================================== */

        .best-profile-content {
          position: relative;

          width: 100%;

          max-width: 1100px;

          margin: 0 auto;

          padding: 30px 35px;

          border-radius: 20px;

          border: 1px solid
            rgba(212,175,55,0.14);

          background: linear-gradient(
            135deg,
            rgba(255,255,255,0.035),
            rgba(255,255,255,0.012)
          );

          box-shadow:
            inset 0 1px 0
            rgba(255,255,255,0.025);
        }

        .best-profile-description {
          display: block;

          width: 100%;

          margin: 0;

          padding: 0;

          color: #d5d5d5;

          font-size: 17px;

          font-weight: 400;

          line-height: 1.95;

          letter-spacing: 0.1px;

          text-align: left;

          overflow-wrap: break-word;
        }

        .best-profile-description
        + .best-profile-description {
          margin-top: 20px;
        }

        /* ======================================
           ORIGINAL INTERNAL LINKS
        ====================================== */

        .best-profile-link {
          position: relative;

          color: #f1d17a;

          font-weight: 600;

          text-decoration-line: underline;

          text-decoration-color:
            rgba(212,175,55,0.5);

          text-decoration-thickness: 1px;

          text-underline-offset: 5px;

          transition:
            color 0.25s ease,
            text-decoration-color 0.25s ease;
        }

        .best-profile-link:hover {
          color: #fff0b5;

          text-decoration-color: #f5d779;
        }

        .best-profile-link:focus-visible {
          outline: 2px solid #f5d779;

          outline-offset: 4px;

          border-radius: 3px;
        }

        /* ======================================
           PROFILE GRID
        ====================================== */

        .best-profile-grid {
          position: relative;

          display: grid;

          grid-template-columns:
            repeat(4, minmax(0, 1fr));

          align-items: stretch;

          gap: 24px;

          width: 100%;

          margin: 0;

          padding: 0;

          list-style: none;
        }

        /* ======================================
           PREMIUM PROFILE CARD
        ====================================== */

        .best-profile-card {
          position: relative;

          display: block;

          width: 100%;

          min-width: 0;

          height: 100%;

          margin: 0;

          padding: 1px;

          border-radius: 21px;

          background: linear-gradient(
            145deg,
            rgba(245,215,121,0.43),
            rgba(212,175,55,0.09),
            rgba(212,175,55,0.24)
          );

          box-shadow:
            0 8px 25px rgba(0,0,0,0.24);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        /* ======================================
           PROFILE CARD INNER
        ====================================== */

        .best-profile-card-inner {
          position: relative;

          width: 100%;

          height: 100%;

          min-width: 0;

          margin: 0;

          padding: 0;

          border-radius: 20px;

          overflow: hidden;

          background: linear-gradient(
            145deg,
            #151515,
            #0b0b0b
          );
        }

        .best-profile-card-inner > a {
          display: block;

          width: 100%;

          height: 100%;

          text-decoration: none;
        }

        .best-profile-card-inner img {
          max-width: 100%;

          display: block;
        }

        /* ======================================
           DESKTOP HOVER EFFECT
        ====================================== */

        @media (hover: hover) and (pointer: fine) {

          .best-profile-card:hover {
            transform: translateY(-5px);

            background: linear-gradient(
              145deg,
              #f5d779,
              rgba(212,175,55,0.25),
              #d4af37
            );

            box-shadow:
              0 15px 35px
              rgba(0,0,0,0.45),
              0 0 22px
              rgba(212,175,55,0.12);
          }
        }

        /* ======================================
           KEYBOARD ACCESSIBILITY
        ====================================== */

        .best-profile-card:focus-within {
          outline: 2px solid #f5d779;

          outline-offset: 4px;
        }

        /* ======================================
           BOTTOM GOLDEN BORDER
        ====================================== */

        .best-profile-bottom-border {
          position: relative;

          width: 100%;
          height: 1px;

          margin: 55px auto 0;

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

          .best-profile-grid {
            gap: 20px;
          }

          .best-profile-content {
            padding: 28px 30px;
          }

          .best-profile-description {
            font-size: 16px;
          }
        }

        /* ======================================
           TABLET RESPONSIVE
        ====================================== */

        @media (max-width: 1023px) {

          .best-profile-section {
            padding: 55px 20px;
          }

          .best-profile-header {
            margin-bottom: 38px;
          }

          .best-profile-heading {
            font-size: 39px;

            line-height: 1.32;
          }

          .best-profile-description {
            font-size: 16px;

            line-height: 1.9;
          }

          .best-profile-content {
            padding: 25px;

            border-radius: 18px;
          }

          .best-profile-grid {
            grid-template-columns:
              repeat(3, minmax(0, 1fr));

            gap: 18px;
          }

          .best-profile-card {
            border-radius: 18px;
          }

          .best-profile-card-inner {
            border-radius: 17px;
          }
        }

        /* ======================================
           MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 767px) {

          .best-profile-section {
            padding: 45px 15px;
          }

          .best-profile-header {
            margin-bottom: 30px;
          }

          .best-profile-badge-wrapper {
            margin-bottom: 18px;
          }

          .best-profile-badge {
            padding: 9px 16px;

            gap: 8px;

            font-size: 10px;

            letter-spacing: 1.7px;
          }

          .best-profile-badge svg {
            width: 16px;
            height: 16px;
          }

          .best-profile-heading {
            font-size: 32px;

            font-weight: 500;

            line-height: 1.35;

            letter-spacing: -0.4px;
          }

          .best-profile-divider {
            margin: 23px auto 26px;

            gap: 11px;
          }

          .best-divider-left,
          .best-divider-right {
            width: 65px;
          }

          .best-divider-diamond {
            width: 8px;
            height: 8px;
          }

          .best-profile-content {
            padding: 22px 19px;

            border-radius: 16px;
          }

          .best-profile-description {
            font-size: 15px;

            line-height: 1.9;

            letter-spacing: 0;

            text-align: left;
          }

          .best-profile-description
          + .best-profile-description {
            margin-top: 17px;
          }

          .best-profile-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            gap: 14px;
          }

          .best-profile-card {
            border-radius: 16px;
          }

          .best-profile-card-inner {
            border-radius: 15px;
          }

          .best-profile-bottom-border {
            margin-top: 38px;
          }
        }

        /* ======================================
           SMALL MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 480px) {

          .best-profile-section {
            padding: 38px 12px;
          }

          .best-profile-header {
            margin-bottom: 26px;
          }

          .best-profile-heading {
            font-size: 28px;

            line-height: 1.38;

            letter-spacing: -0.3px;
          }

          .best-profile-content {
            padding: 19px 16px;

            border-radius: 14px;
          }

          .best-profile-description {
            font-size: 14px;

            line-height: 1.9;
          }

          .best-profile-description
          + .best-profile-description {
            margin-top: 16px;
          }

          .best-profile-grid {
            gap: 11px;
          }

          .best-profile-card {
            border-radius: 14px;
          }

          .best-profile-card-inner {
            border-radius: 13px;
          }

          .best-profile-link {
            text-underline-offset: 4px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE
        ====================================== */

        @media (max-width: 350px) {

          .best-profile-section {
            padding: 32px 10px;
          }

          .best-profile-heading {
            font-size: 25px;
          }

          .best-profile-badge {
            font-size: 9px;

            padding: 8px 13px;

            letter-spacing: 1.5px;
          }

          .best-profile-content {
            padding: 17px 13px;
          }

          .best-profile-description {
            font-size: 13px;

            line-height: 1.85;
          }

          .best-profile-grid {
            gap: 9px;
          }

          .best-profile-card {
            border-radius: 12px;
          }

          .best-profile-card-inner {
            border-radius: 11px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .best-profile-card,
          .best-profile-link {
            transition: none !important;
          }

          .best-profile-card:hover {
            transform: none !important;
          }
        }

        .best-profile-section .best-profile-card-inner .profile-item-name {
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

        .best-profile-section .best-profile-card-inner .profile-item-name::before {
          content: "";
          flex: 0 0 0.9em;
          height: 1.1em;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23edc969' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z'/%3E%3Ccircle cx='12' cy='10' r='2.6'/%3E%3C/svg%3E") center / contain no-repeat;
        }

        @media (max-width: 1023px) {
          .best-profile-section .best-profile-card-inner .profile-item-name { font-size: 14px; }
        }
        @media (max-width: 480px) {
          .best-profile-section .best-profile-card-inner .profile-item-name { font-size: 13px; }
        }
        @media (max-width: 380px) {
          .best-profile-section .best-profile-card-inner .profile-item-name { font-size: 12px; }
        }
      `}</style>

      {/* ======================================
          MAIN PROFILE SECTION
      ====================================== */}

      <section
        className="best-profile-section"
        aria-labelledby="best-profile-heading"
      >
        <div className="best-profile-container">

          {/* ==================================
              HEADER SECTION
          ================================== */}

          <div className="best-profile-header">

            {/* Exclusive Badge */}

            <div className="best-profile-badge-wrapper">
              <div className="best-profile-badge">

                <Crown
                  size={18}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

                <span>Exclusive Profiles</span>

              </div>
            </div>

            {/* Original Heading */}

            <h2
              id="best-profile-heading"
              className="best-profile-heading"
            >
              Hire the Best{" "}

              <span className="best-profile-heading-gold">
                Hyderabad Escorts
              </span>{" "}

              ❤️ Top Exclusive Call Girls Services!
            </h2>

            {/* Golden Divider */}

            <div
              className="best-profile-divider"
              aria-hidden="true"
            >
              <div className="best-divider-left" />

              <div className="best-divider-diamond" />

              <div className="best-divider-right" />
            </div>

            {/* =================================
                ORIGINAL WEBSITE CONTENT
            ================================= */}

            <div className="best-profile-content">

              {/* Original First Paragraph */}

              <p className="best-profile-description">
                If you are in search of a glamorous and a sensual service, then our{" "}

                <a
                  href="https://www.4uescort.in/"
                  className="best-profile-link"
                >
                  Hyderabad Call Girls
                </a>{" "}

                are the way to go. Our unique call girls services
                are designed for people that want something beyond the usual. The list
                of beauties is chosen with great care as we only select charming and
                graceful ladies to ensure you get more than mere satisfaction.
              </p>

              {/* Original Second Paragraph */}

              <p className="best-profile-description">
                <a
                  href="https://www.4uescort.in/"
                  className="best-profile-link"
                >
                  Independent Call Girls
                </a>{" "}

                are not mere beautiful girls, who will
                accompany you; they are fascinating girls, who will fascinate you.
                Need lively conversation or hot passion? Our escorts are aware of all
                the”mysteries’ to induce you the experience you dream of. Every time
                you meet our call girls, you get into a world of sensual delight and
                luxury where dreams are realized and restraint is unknown.
              </p>

              {/* Original Third Paragraph */}

              <p className="best-profile-description">
                Hyderabad escorts services offer you a chance to enjoy the beauty and
                elegance of a woman. Whether it is a candle light dinner date or a
                wild night out, our call girls understand all your necessities and are
                willing to fulfill all your fantasies accordingly. What we offer you
                is another chance for a man who appreciates professionalism and
                discretion of our ladies to spend time in a secure and luxurious
                environment accompanied by exquisite ladies.
              </p>

            </div>
          </div>

          {/* ==================================
              BESTSELLER PROFILE GRID
          ================================== */}

          {bestSeller.length > 0 && (
            <ul className="best-profile-grid">

              {bestSeller.map(({ item, index }) => (
                <li
                  key={
                    item._Id ??
                    item._id ??
                    item.id ??
                    index
                  }
                  className="best-profile-card"
                >
                  <div className="best-profile-card-inner">

                    <ProfileItem
                      Id={
                        item._Id ??
                        item._id ??
                        item.id
                      }
                      image={item.image}
                      name={areaLabels[index % areaLabels.length] ?? item.name}
                    />

                  </div>
                </li>
              ))}

            </ul>
          )}

          {/* ==================================
              BOTTOM GOLDEN BORDER
          ================================== */}

          <div
            className="best-profile-bottom-border"
            aria-hidden="true"
          />

        </div>
      </section>
    </>
  );
};

export default BestProfile;