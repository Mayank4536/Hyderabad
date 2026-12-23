import React from "react";
import { assets } from "../assets/assets";

// ==========================================
// ORIGINAL POLICY CONTENT
// ==========================================

const policies = [
  {
    id: 1,
    image: assets.exchange_icon,
    title: "1000+ Happy Client's",
    description:
      "We Provide high profile call girls in Hyderabad.",
  },
  {
    id: 2,
    image: assets.quality_icon,
    title: "Genuine Profile",
    description:
      "We Provide 100% Genuine Profile to the client's who book our services.",
  },
  {
    id: 3,
    image: assets.support_img,
    title: "Best Client's Support",
    description:
      "We provide 24/7 Client's support until they meet the right girls.",
  },
];

// ==========================================
// MAIN POLICY COMPONENT
// ==========================================

const OurPolicy = () => {
  return (
    <>
      <style>{`

        /* ======================================
           MAIN POLICY SECTION
        ====================================== */

        .premium-policy {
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
              ellipse at 50% 0%,
              rgba(212,175,55,0.065),
              transparent 60%
            ),
            linear-gradient(
              180deg,
              #050505 0%,
              #101010 50%,
              #050505 100%
            );

          color: #ffffff;
        }

        .premium-policy *,
        .premium-policy *::before,
        .premium-policy *::after {
          box-sizing: border-box;
        }

        /* ======================================
           MAIN CONTAINER
        ====================================== */

        .policy-premium-container {
          position: relative;

          width: 100%;
          max-width: 1250px;

          margin: 0 auto;
          padding: 0;

          z-index: 1;
        }

        /* ======================================
           PREMIUM GOLDEN DIVIDER
        ====================================== */

        .policy-premium-divider {
          display: flex;

          align-items: center;
          justify-content: center;

          width: 100%;

          gap: 15px;

          margin: 0 auto 45px;

          pointer-events: none;
        }

        .policy-divider-left,
        .policy-divider-right {
          width: 140px;
          height: 1px;

          max-width: 35%;
        }

        .policy-divider-left {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.25),
            rgba(245,215,121,0.85)
          );
        }

        .policy-divider-right {
          background: linear-gradient(
            90deg,
            rgba(245,215,121,0.85),
            rgba(212,175,55,0.25),
            transparent
          );
        }

        .policy-divider-diamond {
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
           PREMIUM POLICY GRID
        ====================================== */

        .policy-premium-grid {
          display: grid;

          grid-template-columns:
            repeat(3, minmax(0, 1fr));

          align-items: stretch;

          gap: 24px;

          width: 100%;

          margin: 0;
          padding: 0;

          list-style: none;
        }

        /* ======================================
           PREMIUM POLICY CARD
        ====================================== */

        .policy-premium-card {
          position: relative;

          display: flex;

          flex-direction: column;

          align-items: center;
          justify-content: flex-start;

          width: 100%;
          min-width: 0;

          height: 100%;

          min-height: 310px;

          margin: 0;

          padding: 40px 28px 35px;

          border-radius: 22px;

          border: 1px solid
            rgba(212,175,55,0.2);

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(212,175,55,0.085),
              transparent 60%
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

        .policy-premium-card::before {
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
           CARD BOTTOM ACCENT
        ====================================== */

        .policy-premium-card::after {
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
           PREMIUM ICON WRAPPER
        ====================================== */

        .policy-icon-wrapper {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: center;

          width: 112px;
          height: 112px;

          flex-shrink: 0;

          margin: 0 auto 25px;

          pointer-events: none;
        }

        /* ======================================
           GOLDEN OUTER RING
        ====================================== */

        .policy-icon-ring {
          position: absolute;

          inset: 0;

          border-radius: 50%;

          border: 1px solid
            rgba(212,175,55,0.32);

          background: rgba(212,175,55,0.025);

          pointer-events: none;
        }

        /* Decorative Outer Ring */

        .policy-icon-ring::before {
          content: "";

          position: absolute;

          inset: 5px;

          border-radius: 50%;

          border: 1px dashed
            rgba(212,175,55,0.24);

          pointer-events: none;
        }

        /* Decorative Golden Diamond */

        .policy-icon-ring::after {
          content: "";

          position: absolute;

          width: 7px;
          height: 7px;

          top: -4px;
          left: 50%;

          transform:
            translateX(-50%)
            rotate(45deg);

          background: #f5d779;

          box-shadow:
            0 0 8px rgba(212,175,55,0.45);

          pointer-events: none;
        }

        /* ======================================
           GOLDEN ICON BACKGROUND
        ====================================== */

        .policy-icon-circle {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: center;

          width: 88px;
          height: 88px;

          flex-shrink: 0;

          border-radius: 50%;

          background: linear-gradient(
            135deg,
            #fff0b3 0%,
            #f5d779 30%,
            #d4af37 65%,
            #b88a25 100%
          );

          border: 1px solid
            rgba(255,230,152,0.7);

          box-shadow:
            0 8px 25px
            rgba(212,175,55,0.18),
            inset 0 2px 5px
            rgba(255,255,255,0.35),
            inset 0 -3px 6px
            rgba(100,65,0,0.15);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        /* ======================================
           ORIGINAL ASSET IMAGES
        ====================================== */

        .policy-premium-image {
          display: block;

          width: 49px;
          height: 49px;

          max-width: 100%;

          margin: 0;
          padding: 0;

          object-fit: contain;

          object-position: center;

          pointer-events: none;

          user-select: none;

          -webkit-user-select: none;
        }

        /* ======================================
           ORIGINAL POLICY TITLE
        ====================================== */

        .policy-premium-title {
          display: block;

          width: 100%;

          margin: 0;

          padding: 0;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 27px;

          font-weight: 500;

          line-height: 1.4;

          letter-spacing: -0.3px;

          text-align: center;

          overflow-wrap: break-word;

          color: #e8c76a;

          background: linear-gradient(
            120deg,
            #fff1b8 0%,
            #f5d779 30%,
            #d4af37 60%,
            #f8df91 100%
          );

          -webkit-background-clip: text;
          background-clip: text;

          -webkit-text-fill-color: transparent;
        }

        /* ======================================
           SMALL GOLDEN CARD DIVIDER
        ====================================== */

        .policy-card-divider {
          position: relative;

          width: 70px;
          height: 1px;

          flex-shrink: 0;

          margin: 19px auto;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37,
            transparent
          );

          pointer-events: none;
        }

        .policy-card-divider::before {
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
           ORIGINAL POLICY DESCRIPTION
        ====================================== */

        .policy-premium-description {
          display: block;

          width: 100%;

          max-width: 330px;

          margin: 0 auto;

          padding: 0;

          color: #d0d0d0;

          font-size: 15px;

          font-weight: 400;

          line-height: 1.85;

          letter-spacing: 0.1px;

          text-align: center;

          overflow-wrap: break-word;
        }

        /* ======================================
           DESKTOP HOVER EFFECT
        ====================================== */

        @media (hover: hover) and (pointer: fine) {

          .policy-premium-card:hover {
            transform: translateY(-5px);

            border-color:
              rgba(212,175,55,0.5);

            box-shadow:
              0 15px 35px
              rgba(0,0,0,0.38),
              0 0 22px
              rgba(212,175,55,0.08);
          }

          .policy-premium-card:hover
          .policy-icon-circle {
            transform: scale(1.04);

            box-shadow:
              0 10px 30px
              rgba(212,175,55,0.28),
              inset 0 2px 5px
              rgba(255,255,255,0.35);
          }

          .policy-premium-card:hover
          .policy-icon-ring {
            border-color:
              rgba(212,175,55,0.55);
          }
        }

        /* ======================================
           BOTTOM GOLDEN BORDER
        ====================================== */

        .policy-premium-bottom {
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

          .premium-policy {
            padding: 55px 20px;
          }

          .policy-premium-grid {
            gap: 20px;
          }

          .policy-premium-card {
            padding: 35px 22px 30px;

            min-height: 290px;
          }

          .policy-premium-title {
            font-size: 25px;
          }

          .policy-premium-description {
            font-size: 15px;
          }
        }

        /* ======================================
           TABLET RESPONSIVE
        ====================================== */

        @media (max-width: 1023px) {

          .premium-policy {
            padding: 50px 18px;
          }

          .policy-premium-grid {
            gap: 16px;
          }

          .policy-premium-card {
            padding: 30px 17px;

            min-height: 280px;

            border-radius: 19px;
          }

          .policy-icon-wrapper {
            width: 98px;
            height: 98px;

            margin-bottom: 22px;
          }

          .policy-icon-circle {
            width: 77px;
            height: 77px;
          }

          .policy-premium-image {
            width: 43px;
            height: 43px;
          }

          .policy-premium-title {
            font-size: 23px;
          }

          .policy-premium-description {
            font-size: 14px;

            line-height: 1.8;
          }

          .policy-card-divider {
            margin: 17px auto;
          }

          .policy-premium-divider {
            margin-bottom: 36px;
          }

          .policy-premium-bottom {
            margin-top: 38px;
          }
        }

        /* ======================================
           MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 767px) {

          .premium-policy {
            padding: 40px 16px;
          }

          .policy-premium-grid {
            grid-template-columns: 1fr;

            gap: 18px;
          }

          .policy-premium-card {
            min-height: auto;

            padding: 30px 25px;

            border-radius: 18px;
          }

          .policy-icon-wrapper {
            width: 94px;
            height: 94px;

            margin-bottom: 20px;
          }

          .policy-icon-circle {
            width: 74px;
            height: 74px;
          }

          .policy-premium-image {
            width: 41px;
            height: 41px;
          }

          .policy-premium-title {
            font-size: 25px;

            line-height: 1.4;
          }

          .policy-premium-description {
            max-width: 400px;

            font-size: 15px;

            line-height: 1.85;
          }

          .policy-card-divider {
            margin: 16px auto;
          }

          .policy-premium-divider {
            gap: 12px;

            margin-bottom: 30px;
          }

          .policy-divider-left,
          .policy-divider-right {
            width: 95px;
          }

          .policy-divider-diamond {
            width: 8px;
            height: 8px;
          }

          .policy-premium-bottom {
            margin-top: 32px;
          }
        }

        /* ======================================
           SMALL MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 480px) {

          .premium-policy {
            padding: 35px 12px;
          }

          .policy-premium-grid {
            gap: 15px;
          }

          .policy-premium-card {
            padding: 26px 19px;

            border-radius: 16px;
          }

          .policy-icon-wrapper {
            width: 85px;
            height: 85px;

            margin-bottom: 18px;
          }

          .policy-icon-circle {
            width: 67px;
            height: 67px;
          }

          .policy-premium-image {
            width: 38px;
            height: 38px;
          }

          .policy-premium-title {
            font-size: 23px;
          }

          .policy-premium-description {
            font-size: 14px;

            line-height: 1.85;
          }

          .policy-card-divider {
            width: 60px;

            margin: 15px auto;
          }

          .policy-premium-bottom {
            margin-top: 28px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE
        ====================================== */

        @media (max-width: 380px) {

          .premium-policy {
            padding: 30px 10px;
          }

          .policy-premium-card {
            padding: 24px 16px;

            border-radius: 15px;
          }

          .policy-premium-title {
            font-size: 22px;
          }

          .policy-premium-description {
            font-size: 14px;
          }

          .policy-icon-wrapper {
            width: 80px;
            height: 80px;
          }

          .policy-icon-circle {
            width: 62px;
            height: 62px;
          }

          .policy-premium-image {
            width: 35px;
            height: 35px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .policy-premium-card,
          .policy-icon-circle {
            transition: none !important;
          }

          .policy-premium-card:hover,
          .policy-premium-card:hover
          .policy-icon-circle {
            transform: none !important;
          }
        }

      `}</style>

      {/* ======================================
          MAIN POLICY SECTION
      ====================================== */}

      <section
        className="premium-policy"
        aria-label="Our policies"
      >
        <div className="policy-premium-container">

          {/* Premium Golden Divider */}

          <div
            className="policy-premium-divider"
            aria-hidden="true"
          >
            <div className="policy-divider-left" />

            <div className="policy-divider-diamond" />

            <div className="policy-divider-right" />
          </div>

          {/* ==================================
              ORIGINAL POLICY CARDS
          ================================== */}

          <ul className="policy-premium-grid">

            {policies.map((policy) => (
              <li
                key={policy.id}
                className="policy-premium-card"
              >

                {/* Original Icon */}

                <div
                  className="policy-icon-wrapper"
                  aria-hidden="true"
                >

                  <div className="policy-icon-ring" />

                  <div className="policy-icon-circle">

                    <img
                      src={policy.image}
                      className="policy-premium-image"
                      alt=""
                      width="49"
                      height="49"
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />

                  </div>

                </div>

                {/* Original Title */}

                <p className="policy-premium-title">
                  {policy.title}
                </p>

                {/* Golden Divider */}

                <div
                  className="policy-card-divider"
                  aria-hidden="true"
                />

                {/* Original Description */}

                <p className="policy-premium-description">
                  {policy.description}
                </p>

              </li>
            ))}

          </ul>

          {/* Bottom Golden Border */}

          <div
            className="policy-premium-bottom"
            aria-hidden="true"
          />

        </div>
      </section>
    </>
  );
};

export default OurPolicy;