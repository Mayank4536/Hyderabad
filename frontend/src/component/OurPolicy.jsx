import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const OurPolicy = () => {
  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-policy {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          padding: 75px 20px;

          background: linear-gradient(
            180deg,
            #050505 0%,
            #101010 50%,
            #050505 100%
          );
        }

        .premium-policy,
        .premium-policy *,
        .premium-policy *::before,
        .premium-policy *::after {
          box-sizing: border-box;
        }

        /* Golden Ambient Background */

        .premium-policy::before {
          content: "";
          position: absolute;
          top: -250px;
          left: -200px;

          width: 600px;
          height: 600px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.09),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        .premium-policy::after {
          content: "";
          position: absolute;
          bottom: -250px;
          right: -200px;

          width: 600px;
          height: 600px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.08),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Main Container */

        .policy-premium-container {
          position: relative;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          z-index: 1;
        }

        /* Golden Top Divider */

        .policy-premium-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          margin-bottom: 45px;
        }

        .policy-divider-left {
          width: 180px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .policy-divider-right {
          width: 180px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .policy-divider-diamond {
          width: 9px;
          height: 9px;

          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 15px rgba(212, 175, 55, 0.65);
        }

        /* Premium Grid */

        .policy-premium-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          width: 100%;
        }

        /* Premium Policy Cards */

        .policy-premium-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;

          min-height: 310px;
          height: 100%;
          padding: 42px 28px;

          text-align: center;
          border-radius: 24px;

          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.065),
            rgba(255, 255, 255, 0.015)
          );

          border: 1px solid rgba(212, 175, 55, 0.22);

          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);

          box-shadow:
            0 10px 35px rgba(0, 0, 0, 0.35),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);

          transition:
            transform 0.45s ease,
            border-color 0.45s ease,
            box-shadow 0.45s ease;
        }

        .policy-premium-card:hover {
          transform: translateY(-10px);

          border-color: rgba(245, 215, 121, 0.7);

          box-shadow:
            0 22px 50px rgba(0, 0, 0, 0.55),
            0 0 30px rgba(212, 175, 55, 0.12);
        }

        /* Golden Top Border */

        .policy-premium-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 10%;

          width: 80%;
          height: 2px;

          background: linear-gradient(
            90deg,
            transparent,
            #b8860b,
            #f5d779,
            #b8860b,
            transparent
          );

          opacity: 0.65;
          pointer-events: none;

          transition: opacity 0.4s ease;
        }

        .policy-premium-card:hover::before {
          opacity: 1;
        }

        /* Premium Shine Effect */

        .policy-premium-card::after {
          content: "";
          position: absolute;
          top: 0;
          left: -150%;

          width: 65%;
          height: 100%;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 230, 150, 0.09),
            transparent
          );

          transform: skewX(-25deg);

          transition: left 0.85s ease;
          pointer-events: none;
          z-index: -1;
        }

        .policy-premium-card:hover::after {
          left: 160%;
        }

        /* Icon Wrapper */

        .policy-icon-wrapper {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 110px;
          height: 110px;

          margin: 0 auto 28px;
          flex-shrink: 0;
        }

        /* Animated Golden Ring */

        .policy-icon-ring {
          position: absolute;
          inset: 0;

          border-radius: 50%;
          border: 1px dashed rgba(212, 175, 55, 0.45);

          animation: policyRingRotate 28s linear infinite;
        }

        @keyframes policyRingRotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        /* Circular Icon Background */

        .policy-icon-circle {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 90px;
          height: 90px;
          border-radius: 50%;

          background: linear-gradient(
            135deg,
            #fff0b3,
            #f5d779,
            #c99b32
          );

          border: 1px solid rgba(255, 230, 152, 0.7);

          box-shadow:
            0 8px 28px rgba(212, 175, 55, 0.18),
            inset 0 2px 5px rgba(255, 255, 255, 0.35);

          transition:
            transform 0.45s ease,
            box-shadow 0.45s ease;
        }

        .policy-premium-card:hover .policy-icon-circle {
          transform: scale(1.08);

          box-shadow:
            0 12px 35px rgba(212, 175, 55, 0.35),
            0 0 25px rgba(212, 175, 55, 0.18);
        }

        /* Original Asset Images */

        .policy-premium-image {
          display: block;

          width: 52px;
          height: 52px;

          object-fit: contain;

          transition: transform 0.45s ease;
        }

        .policy-premium-card:hover .policy-premium-image {
          transform: scale(1.08) rotate(-5deg);
        }

        /* Premium Heading */

        .policy-premium-title {
          margin: 0;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 27px;
          font-weight: 600;
          line-height: 1.4;
          letter-spacing: -0.3px;

          background: linear-gradient(
            110deg,
            #ffffff,
            #f5d779,
            #fff0b3,
            #d4af37,
            #ffffff
          );

          background-size: 200% auto;

          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          animation: policyGoldShine 7s linear infinite;
        }

        @keyframes policyGoldShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Small Golden Divider */

        .policy-card-divider {
          width: 65px;
          height: 2px;

          margin: 18px auto;

          border-radius: 20px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37,
            transparent
          );

          transition: width 0.4s ease;
        }

        .policy-premium-card:hover .policy-card-divider {
          width: 120px;
        }

        /* Description Text */

        .policy-premium-description {
          max-width: 320px;
          margin: 0 auto;

          color: #c5c5c5;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.85;
          letter-spacing: 0.15px;

          text-align: center;
          text-wrap: pretty;
          overflow-wrap: anywhere;

          transition: color 0.35s ease;
        }

        .policy-premium-card:hover
        .policy-premium-description {
          color: #eeeeee;
        }

        /* Bottom Golden Border */

        .policy-premium-bottom {
          width: 100%;
          height: 1px;

          margin-top: 50px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.2),
            rgba(212, 175, 55, 0.6),
            rgba(212, 175, 55, 0.2),
            transparent
          );
        }

        /* Tablet Responsive */

        @media (max-width: 1023px) {
          .premium-policy {
            padding: 55px 20px;
          }

          .policy-premium-grid {
            gap: 16px;
          }

          .policy-premium-card {
            padding: 32px 18px;
            min-height: 290px;
            border-radius: 20px;
          }

          .policy-icon-wrapper {
            width: 96px;
            height: 96px;
            margin-bottom: 24px;
          }

          .policy-icon-circle {
            width: 78px;
            height: 78px;
          }

          .policy-premium-image {
            width: 45px;
            height: 45px;
          }

          .policy-premium-title {
            font-size: 23px;
          }

          .policy-premium-description {
            font-size: 14px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 767px) {
          .premium-policy {
            padding: 40px 15px;
          }

          .policy-premium-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .policy-premium-card {
            padding: 32px 24px;
            min-height: auto;
            border-radius: 20px;
          }

          .policy-premium-divider {
            margin-bottom: 32px;
          }

          .policy-divider-left,
          .policy-divider-right {
            width: 100px;
          }

          .policy-icon-wrapper {
            width: 100px;
            height: 100px;
            margin-bottom: 24px;
          }

          .policy-icon-circle {
            width: 82px;
            height: 82px;
          }

          .policy-premium-image {
            width: 47px;
            height: 47px;
          }

          .policy-premium-title {
            font-size: 25px;
          }

          .policy-card-divider {
            margin: 15px auto;
          }

          .policy-premium-description {
            max-width: 350px;
            font-size: 15px;
            line-height: 1.8;
          }

          .policy-premium-bottom {
            margin-top: 35px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 380px) {
          .premium-policy {
            padding: 32px 12px;
          }

          .policy-premium-card {
            padding: 28px 18px;
            border-radius: 16px;
          }

          .policy-premium-title {
            font-size: 22px;
          }

          .policy-premium-description {
            font-size: 14px;
          }

          .policy-icon-wrapper {
            width: 90px;
            height: 90px;
          }

          .policy-icon-circle {
            width: 74px;
            height: 74px;
          }

          .policy-premium-image {
            width: 42px;
            height: 42px;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .premium-policy *,
          .premium-policy *::before,
          .premium-policy *::after {
            animation: none !important;
            transition: none !important;
          }

          .policy-premium-card:hover,
          .policy-premium-card:hover .policy-icon-circle,
          .policy-premium-card:hover .policy-premium-image {
            transform: none;
          }
        }
      `}</style>

      {/* Main Policy Section */}

      <motion.div
        className="premium-policy"
        initial={{ opacity: 0.2, y: 100 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="policy-premium-container">

          {/* Premium Golden Divider */}

          <div
            className="policy-premium-divider"
            aria-hidden="true"
          >
            <div className="policy-divider-left"></div>

            <div className="policy-divider-diamond"></div>

            <div className="policy-divider-right"></div>
          </div>

          {/* Policy Cards Grid */}

          <div className="policy-premium-grid">

            {/* First Card */}

            <div className="policy-premium-card">

              <div className="policy-icon-wrapper">

                <div className="policy-icon-ring"></div>

                <div className="policy-icon-circle">

                  <img
                    src={assets.exchange_icon}
                    className="policy-premium-image"
                    alt=""
                  />

                </div>

              </div>

              <p className="policy-premium-title">
                1000+ Happy Client's
              </p>

              <div className="policy-card-divider"></div>

              <p className="policy-premium-description">
                We Provide high profile call girls in Hyderabad.
              </p>

            </div>

            {/* Second Card */}

            <div className="policy-premium-card">

              <div className="policy-icon-wrapper">

                <div className="policy-icon-ring"></div>

                <div className="policy-icon-circle">

                  <img
                    src={assets.quality_icon}
                    className="policy-premium-image"
                    alt=""
                  />

                </div>

              </div>

              <p className="policy-premium-title">
                Genuine Profile
              </p>

              <div className="policy-card-divider"></div>

              <p className="policy-premium-description">
                We Provide 100% Genuine Profile to the client's who book our services.
              </p>

            </div>

            {/* Third Card */}

            <div className="policy-premium-card">

              <div className="policy-icon-wrapper">

                <div className="policy-icon-ring"></div>

                <div className="policy-icon-circle">

                  <img
                    src={assets.support_img}
                    className="policy-premium-image"
                    alt=""
                  />

                </div>

              </div>

              <p className="policy-premium-title">
                Best Client's Support
              </p>

              <div className="policy-card-divider"></div>

              <p className="policy-premium-description">
                We provide 24/7 Client's support until they meet the right girls.
              </p>

            </div>

          </div>

          {/* Bottom Golden Border */}

          <div
            className="policy-premium-bottom"
            aria-hidden="true"
          ></div>

        </div>
      </motion.div>
    </>
  );
};

export default OurPolicy;