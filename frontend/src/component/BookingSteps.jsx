import React from "react";

import {
  FaUserCheck,
  FaSmile,
  FaWhatsapp,
  FaLocationArrow,
} from "react-icons/fa";

// ==========================================
// ORIGINAL STEPS DATA
// ==========================================

const steps = [
  {
    icon: <FaWhatsapp />,
    title: "1. WHATSAPP US",
    description:
      "Firstly, you have to WhatsApp your requirements and we'll personalized the offer for you in a quick turn-around time 24*7",
  },
  {
    icon: <FaUserCheck />,
    title: "2. BROWSE IMAGES",
    description:
      "Next, we will share you handful of Hyderabad Escorts girls images. Handpick your favourite call girl starting at INR 15k/shot",
  },
  {
    icon: <FaLocationArrow />,
    title: "3. SHARE LOCATION",
    description:
      "Thirdly, you need to share your live location so that we can forward our call girl Hyderabad at your stay location in hotel or home.",
  },
  {
    icon: <FaSmile />,
    title: "4. BOOM ENJOY!",
    description:
      "You are all set! Now just wait for approx. 50 minutes and expect to see a goregeous escort in Hyderabad at  your place.",
  },
];

// ==========================================
// BOOKING STEPS COMPONENT
// ==========================================

const BookingSteps = () => {
  return (
    <>
      <style>{`

        /* ======================================
           MAIN SECTION
        ====================================== */

        .premium-booking {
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
              ellipse at top,
              rgba(212,175,55,0.075),
              transparent 65%
            ),
            linear-gradient(
              180deg,
              #050505,
              #101010,
              #050505
            );

          color: #ffffff;
        }

        .premium-booking *,
        .premium-booking *::before,
        .premium-booking *::after {
          box-sizing: border-box;
        }

        /* ======================================
           MAIN CONTAINER
        ====================================== */

        .booking-container {
          position: relative;

          width: 100%;
          max-width: 1280px;

          margin: 0 auto;
          padding: 0;

          z-index: 1;
        }

        /* ======================================
           HEADING SECTION
        ====================================== */

        .booking-header {
          position: relative;

          display: flex;

          flex-direction: column;

          align-items: center;
          justify-content: center;

          width: 100%;

          margin: 0 auto 48px;

          text-align: center;
        }

        /* ======================================
           PREMIUM GOLDEN BADGE
        ====================================== */

        .booking-badge {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          padding: 10px 21px;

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

          letter-spacing: 2.2px;

          line-height: 1.5;

          text-transform: uppercase;

          box-shadow:
            inset 0 1px 0
            rgba(255,255,255,0.04);
        }

        /* ======================================
           ORIGINAL H2 HEADING
        ====================================== */

        .booking-heading {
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

          line-height: 1.3;

          letter-spacing: -0.7px;

          text-align: center;

          text-wrap: balance;

          overflow-wrap: break-word;
        }

        /* ======================================
           GOLDEN TEXT
        ====================================== */

        .booking-gold {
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
           GOLDEN DIVIDER
        ====================================== */

        .booking-divider {
          display: flex;

          align-items: center;
          justify-content: center;

          gap: 13px;

          margin-top: 27px;

          pointer-events: none;
        }

        .booking-divider::before,
        .booking-divider::after {
          content: "";

          width: 85px;
          height: 1px;
        }

        .booking-divider::before {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.85)
          );
        }

        .booking-divider::after {
          background: linear-gradient(
            90deg,
            rgba(212,175,55,0.85),
            transparent
          );
        }

        .booking-diamond {
          width: 9px;
          height: 9px;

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
           RESPONSIVE STEPS GRID
        ====================================== */

        .booking-grid {
          display: grid;

          grid-template-columns:
            repeat(4, minmax(0, 1fr));

          align-items: stretch;

          gap: 22px;

          width: 100%;

          margin: 0;
          padding: 0;

          list-style: none;
        }

        .booking-card-wrapper {
          position: relative;

          display: block;

          width: 100%;
          min-width: 0;

          margin: 0;
          padding: 0;
        }

        /* ======================================
           PREMIUM BOOKING CARD
        ====================================== */

        .booking-card {
          position: relative;

          display: flex;

          flex-direction: column;

          align-items: center;

          width: 100%;
          height: 100%;

          min-height: 320px;

          margin: 0;

          padding: 38px 24px 32px;

          border-radius: 22px;

          border: 1px solid
            rgba(212,175,55,0.19);

          background:
            radial-gradient(
              ellipse at top,
              rgba(212,175,55,0.065),
              transparent 60%
            ),
            linear-gradient(
              145deg,
              #171717,
              #101010,
              #0c0c0c
            );

          text-align: center;

          box-shadow:
            0 10px 30px
            rgba(0,0,0,0.2),
            inset 0 1px 0
            rgba(255,255,255,0.035);

          transition:
            transform 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        /* ======================================
           CARD TOP GOLDEN LINE
        ====================================== */

        .booking-card::before {
          content: "";

          position: absolute;

          top: 0;
          left: 20%;
          right: 20%;

          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(245,215,121,0.65),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           STEP NUMBER
        ====================================== */

        .booking-number {
          position: absolute;

          top: 18px;
          right: 20px;

          color: rgba(245,215,121,0.2);

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 36px;
          font-weight: 500;

          line-height: 1;

          letter-spacing: -1px;

          user-select: none;

          pointer-events: none;
        }

        /* ======================================
           ICON WRAPPER
        ====================================== */

        .booking-icon-wrapper {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          width: 82px;
          height: 82px;

          margin: 0 auto 24px;

          pointer-events: none;
        }

        /* Golden Outer Ring */

        .booking-icon-ring {
          position: absolute;

          inset: 0;

          border-radius: 50%;

          border: 1px solid
            rgba(212,175,55,0.28);

          background: rgba(212,175,55,0.025);

          pointer-events: none;
        }

        /* Premium Inner Icon */

        .booking-icon {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: center;

          width: 64px;
          height: 64px;

          border-radius: 50%;

          border: 1px solid
            rgba(212,175,55,0.35);

          background: linear-gradient(
            135deg,
            rgba(245,215,121,0.2),
            rgba(212,175,55,0.05)
          );

          color: #f5d779;

          font-size: 27px;

          box-shadow:
            inset 0 1px 3px
            rgba(255,255,255,0.05),
            0 0 18px
            rgba(212,175,55,0.09);

          transition:
            color 0.25s ease,
            border-color 0.25s ease;
        }

        .booking-icon svg {
          display: block;

          width: 27px;
          height: 27px;

          flex-shrink: 0;
        }

        /* ======================================
           ORIGINAL STEP TITLE
        ====================================== */

        .booking-title {
          display: block;

          width: 100%;

          margin: 0;
          padding: 0;

          color: #f2e5bd;

          font-size: 16px;
          font-weight: 600;

          line-height: 1.5;

          letter-spacing: 0.6px;

          text-align: center;

          overflow-wrap: break-word;
        }

        /* ======================================
           SMALL GOLDEN DIVIDER
        ====================================== */

        .booking-small-line {
          width: 48px;
          height: 1px;

          margin: 16px auto;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37,
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           ORIGINAL STEP DESCRIPTION
        ====================================== */

        .booking-description {
          display: block;

          width: 100%;

          margin: 0;
          padding: 0;

          color: #cecece;

          font-size: 14px;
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

          .booking-card:hover {
            transform: translateY(-4px);

            border-color:
              rgba(212,175,55,0.48);

            box-shadow:
              0 15px 35px
              rgba(0,0,0,0.38),
              0 0 20px
              rgba(212,175,55,0.08);
          }

          .booking-card:hover .booking-icon {
            color: #fff0b5;

            border-color:
              rgba(245,215,121,0.55);
          }

          .booking-card:hover .booking-title {
            color: #f8dc83;
          }
        }

        /* ======================================
           BOTTOM GOLDEN BORDER
        ====================================== */

        .booking-bottom-border {
          width: 100%;
          height: 1px;

          margin: 55px auto 0;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.12),
            rgba(212,175,55,0.6),
            rgba(212,175,55,0.12),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           LAPTOP RESPONSIVE
        ====================================== */

        @media (max-width: 1150px) {

          .booking-grid {
            gap: 17px;
          }

          .booking-card {
            padding: 35px 18px 28px;
          }

          .booking-title {
            font-size: 15px;
          }

          .booking-description {
            font-size: 14px;
          }
        }

        /* ======================================
           TABLET RESPONSIVE
        ====================================== */

        @media (max-width: 1023px) {

          .premium-booking {
            padding: 60px 20px;
          }

          .booking-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            gap: 18px;
          }

          .booking-heading {
            font-size: 39px;
          }

          .booking-card {
            min-height: 280px;

            padding: 32px 24px;
          }

          .booking-header {
            margin-bottom: 38px;
          }

          .booking-title {
            font-size: 16px;
          }
        }

        /* ======================================
           MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 767px) {

          .premium-booking {
            padding: 45px 16px;
          }

          .booking-header {
            margin-bottom: 30px;
          }

          .booking-heading {
            font-size: 32px;

            line-height: 1.35;

            letter-spacing: -0.4px;
          }

          .booking-badge {
            padding: 9px 16px;

            margin-bottom: 17px;

            font-size: 10px;

            letter-spacing: 1.6px;
          }

          .booking-divider {
            margin-top: 22px;
          }

          .booking-divider::before,
          .booking-divider::after {
            width: 65px;
          }

          .booking-grid {
            grid-template-columns: 1fr;

            gap: 16px;
          }

          .booking-card {
            min-height: auto;

            padding: 28px 22px;

            border-radius: 18px;
          }

          .booking-number {
            top: 17px;
            right: 18px;

            font-size: 32px;
          }

          .booking-icon-wrapper {
            width: 72px;
            height: 72px;

            margin-bottom: 20px;
          }

          .booking-icon {
            width: 56px;
            height: 56px;
          }

          .booking-icon svg {
            width: 23px;
            height: 23px;
          }

          .booking-title {
            font-size: 16px;
          }

          .booking-description {
            font-size: 14px;

            line-height: 1.85;
          }

          .booking-bottom-border {
            margin-top: 38px;
          }
        }

        /* ======================================
           SMALL MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 480px) {

          .premium-booking {
            padding: 38px 12px;
          }

          .booking-heading {
            font-size: 28px;
          }

          .booking-card {
            padding: 25px 18px;

            border-radius: 16px;
          }

          .booking-title {
            font-size: 15px;
          }

          .booking-number {
            font-size: 29px;
          }

          .booking-small-line {
            margin: 13px auto;
          }

          .booking-bottom-border {
            margin-top: 32px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE
        ====================================== */

        @media (max-width: 350px) {

          .premium-booking {
            padding: 32px 10px;
          }

          .booking-heading {
            font-size: 25px;
          }

          .booking-description {
            font-size: 13px;
          }

          .booking-card {
            padding: 23px 15px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .booking-card,
          .booking-icon {
            transition: none;
          }

          .booking-card:hover {
            transform: none;
          }
        }

      `}</style>

      {/* ======================================
          MAIN BOOKING SECTION
      ====================================== */}

      <section
        className="premium-booking"
        aria-labelledby="booking-heading"
      >
        <div className="booking-container">

          {/* Premium Heading */}

          <div className="booking-header">

            <div className="booking-badge">
              ✦ HOW IT WORKS ✦
            </div>

            <h2
              id="booking-heading"
              className="booking-heading"
            >
              Four Simple Steps to{" "}

              <span className="booking-gold">
                Get Started
              </span>
            </h2>

            {/* Golden Divider */}

            <div
              className="booking-divider"
              aria-hidden="true"
            >
              <div className="booking-diamond" />
            </div>

          </div>

          {/* ==================================
              ORIGINAL FOUR STEPS
          ================================== */}

          <ol className="booking-grid">

            {steps.map((step, index) => (
              <li
                key={step.title}
                className="booking-card-wrapper"
              >
                <div className="booking-card">

                  {/* Step Number */}

                  <span
                    className="booking-number"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Premium Icon */}

                  <div
                    className="booking-icon-wrapper"
                    aria-hidden="true"
                  >
                    <div className="booking-icon-ring" />

                    <div className="booking-icon">
                      {step.icon}
                    </div>
                  </div>

                  {/* Original Step Title */}

                  <h3 className="booking-title">
                    {step.title}
                  </h3>

                  <div
                    className="booking-small-line"
                    aria-hidden="true"
                  />

                  {/* Original Step Description */}

                  <p className="booking-description">
                    {step.description}
                  </p>

                </div>
              </li>
            ))}

          </ol>

          {/* Bottom Golden Border */}

          <div
            className="booking-bottom-border"
            aria-hidden="true"
          />

        </div>
      </section>
    </>
  );
};

export default BookingSteps;