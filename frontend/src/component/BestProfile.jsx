import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import ProfileItem from "./ProfileItem";
import { motion } from "framer-motion";

const BestProfile = () => {
  const { profiles } = useContext(AppContext);
  const [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    const bestProfile = profiles.filter((item) => item.bestseller);
    setBestSeller(bestProfile.slice(0, 8));
  }, [profiles]);

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .best-profile-section {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          padding: 65px 20px;

          background: linear-gradient(
            180deg,
            #050505 0%,
            #0d0d0d 50%,
            #050505 100%
          );
        }

        .best-profile-section *,
        .best-profile-section *::before,
        .best-profile-section *::after {
          box-sizing: border-box;
        }

        /* Golden Ambient Background */

        .best-profile-section::before {
          content: "";
          position: absolute;
          top: -250px;
          left: -250px;

          width: 650px;
          height: 650px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.09),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        .best-profile-section::after {
          content: "";
          position: absolute;
          bottom: -250px;
          right: -250px;

          width: 650px;
          height: 650px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.07),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Main Container */

        .best-profile-container {
          position: relative;
          width: 100%;
          max-width: 1250px;
          margin: 0 auto;
          z-index: 1;
        }

        /* Premium Content Box */

        .best-profile-content {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          margin-bottom: 45px;
          padding: 45px 42px;

          border-radius: 24px;

          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.055),
            rgba(255, 255, 255, 0.015)
          );

          border: 1px solid rgba(212, 175, 55, 0.20);

          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);

          box-shadow:
            0 15px 45px rgba(0, 0, 0, 0.35),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);

          transition:
            border-color 0.4s ease,
            box-shadow 0.4s ease;
        }

        .best-profile-content:hover {
          border-color: rgba(212, 175, 55, 0.35);

          box-shadow:
            0 20px 50px rgba(0, 0, 0, 0.45),
            0 0 30px rgba(212, 175, 55, 0.04);
        }

        /* Golden Top Border */

        .best-profile-content::before {
          content: "";
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);

          width: 70%;
          height: 2px;

          background: linear-gradient(
            90deg,
            transparent,
            #b8860b,
            #f5d779,
            #b8860b,
            transparent
          );

          box-shadow:
            0 0 18px rgba(212, 175, 55, 0.25);

          pointer-events: none;
        }

        .best-profile-content::after {
          content: "";
          position: absolute;
          top: -200px;
          right: -180px;

          width: 450px;
          height: 450px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.07),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Premium Badge */

        .best-profile-badge-wrapper {
          display: flex;
          justify-content: center;
          margin-bottom: 22px;
        }

        .best-profile-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;

          padding: 9px 20px;

          color: #f5d779;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;

          background: rgba(212, 175, 55, 0.07);
          border: 1px solid rgba(212, 175, 55, 0.28);
          border-radius: 50px;
        }

        .best-profile-badge svg {
          color: #f5d779;
          animation: bestProfileSparkle 3s ease-in-out infinite;
        }

        @keyframes bestProfileSparkle {
          0%, 100% {
            opacity: 0.65;
            transform: scale(1);
          }

          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }

        /* Premium Heading */

        .best-profile-heading {
          max-width: 1050px;
          margin: 0 auto;

          text-align: center;
          text-wrap: balance;

          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(30px, 3.7vw, 48px);
          font-weight: 500;
          line-height: 1.35;
          letter-spacing: -0.8px;
        }

        .best-profile-heading-gold {
          background: linear-gradient(
            110deg,
            #c89c35,
            #f5d779,
            #fff0b3,
            #d4af37,
            #f5d779
          );

          background-size: 200% auto;

          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          animation: bestProfileGold 6s linear infinite;
        }

        @keyframes bestProfileGold {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Golden Divider */

        .best-profile-divider {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 12px;
          margin: 28px 0 32px;
        }

        .best-divider-left {
          width: 110px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .best-divider-right {
          width: 110px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .best-divider-diamond {
          width: 8px;
          height: 8px;

          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 14px rgba(212, 175, 55, 0.6);
        }

        /* Premium Description */

        .best-profile-description {
          max-width: 1080px;
          margin: 0 auto 20px;

          color: #d4d4d4;
          font-size: 16px;
          font-weight: 400;
          line-height: 1.95;
          letter-spacing: 0.15px;

          text-align: left;
          overflow-wrap: anywhere;
        }

        .best-profile-description:last-child {
          margin-bottom: 0;
        }

        /* Premium Internal Links */

        .best-profile-link {
          position: relative;

          color: #f5d779;
          font-weight: 600;
          text-decoration: underline;
          text-decoration-color: rgba(212, 175, 55, 0.4);
          text-underline-offset: 4px;

          transition:
            color 0.3s ease,
            text-decoration-color 0.3s ease;
        }

        .best-profile-link:hover {
          color: #fff0b3;
          text-decoration-color: #f5d779;
        }

        .best-profile-link:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        /* Profile Grid */

        .best-profile-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 24px;
          width: 100%;
        }

        /* Premium Profile Card */

        .best-profile-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          min-width: 0;
          height: 100%;

          padding: 5px;

          border-radius: 20px;
          border: 1px solid rgba(212, 175, 55, 0.22);

          background: linear-gradient(
            145deg,
            #1a1a1a,
            #0c0c0c
          );

          box-shadow:
            0 8px 25px rgba(0, 0, 0, 0.35),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);

          transition:
            transform 0.4s ease,
            border-color 0.4s ease,
            box-shadow 0.4s ease;
        }

        .best-profile-card:hover {
          transform: translateY(-8px);

          border-color: rgba(245, 215, 121, 0.75);

          box-shadow:
            0 20px 40px rgba(0, 0, 0, 0.55),
            0 0 25px rgba(212, 175, 55, 0.12);
        }

        .best-profile-card:focus-within {
          border-color: #f5d779;

          box-shadow:
            0 0 0 2px rgba(245, 215, 121, 0.5);
        }

        /* Golden Shine Effect */

        .best-profile-card::after {
          content: "";
          position: absolute;

          top: 0;
          left: -150%;

          width: 60%;
          height: 100%;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 236, 180, 0.12),
            transparent
          );

          transform: skewX(-20deg);

          pointer-events: none;
          z-index: 5;

          transition: left 0.8s ease;
        }

        .best-profile-card:hover::after {
          left: 160%;
        }

        /* Inner Card */

        .best-profile-card-inner {
          position: relative;
          overflow: hidden;

          width: 100%;
          height: 100%;

          border-radius: 15px;
          background: #101010;
        }

        /* Profile Image */

        .best-profile-card-inner img {
          display: block;
          width: 100%;
          object-fit: cover;

          transition:
            transform 0.65s ease,
            filter 0.5s ease;
        }

        .best-profile-card:hover
        .best-profile-card-inner img {
          transform: scale(1.05);
          filter: brightness(1.06);
        }

        /* Bottom Decorative Border */

        .best-profile-bottom-border {
          width: 100%;
          height: 1px;

          margin-top: 55px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.15),
            rgba(212, 175, 55, 0.6),
            rgba(212, 175, 55, 0.15),
            transparent
          );
        }

        /* Tablet Responsive */

        @media (max-width: 1023px) {
          .best-profile-section {
            padding: 50px 18px;
          }

          .best-profile-content {
            padding: 35px 28px;
            margin-bottom: 35px;
          }

          .best-profile-heading {
            font-size: 36px;
          }

          .best-profile-description {
            font-size: 15px;
            line-height: 1.9;
          }

          .best-profile-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 18px;
          }

          .best-profile-card {
            border-radius: 17px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 767px) {
          .best-profile-section {
            padding: 40px 14px;
          }

          .best-profile-content {
            padding: 28px 20px;
            margin-bottom: 28px;
            border-radius: 18px;
          }

          .best-profile-badge-wrapper {
            margin-bottom: 18px;
          }

          .best-profile-badge {
            gap: 8px;
            padding: 8px 16px;
            font-size: 10px;
            letter-spacing: 2px;
          }

          .best-profile-heading {
            font-size: 29px;
            line-height: 1.4;
            letter-spacing: -0.5px;
          }

          .best-profile-divider {
            margin: 22px 0 25px;
          }

          .best-divider-left,
          .best-divider-right {
            width: 70px;
          }

          .best-profile-description {
            font-size: 15px;
            line-height: 1.85;
            margin-bottom: 17px;
            letter-spacing: 0;
          }

          .best-profile-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
            row-gap: 20px;
          }

          .best-profile-card {
            padding: 4px;
            border-radius: 15px;
          }

          .best-profile-card-inner {
            border-radius: 12px;
          }

          .best-profile-bottom-border {
            margin-top: 35px;
          }
        }

        /* Small Mobile */

        @media (max-width: 480px) {
          .best-profile-section {
            padding: 32px 10px;
          }

          .best-profile-content {
            padding: 24px 16px;
            border-radius: 16px;
          }

          .best-profile-heading {
            font-size: 25px;
          }

          .best-profile-description {
            font-size: 14px;
            line-height: 1.85;
          }

          .best-profile-grid {
            gap: 10px;
            row-gap: 16px;
          }

          .best-profile-card {
            padding: 3px;
            border-radius: 13px;
          }

          .best-profile-card-inner {
            border-radius: 10px;
          }

          .best-profile-badge {
            font-size: 9px;
            letter-spacing: 1.8px;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .best-profile-section *,
          .best-profile-section *::before,
          .best-profile-section *::after {
            animation: none !important;
            transition: none !important;
          }

          .best-profile-card:hover,
          .best-profile-card:hover img {
            transform: none;
          }
        }
      `}</style>

      {/* Main Best Profile Section */}

      <section
        className="best-profile-section"
        aria-labelledby="best-profile-heading"
      >
        <div className="best-profile-container">

          {/* Premium Content Section */}

          <div className="best-profile-content">

            {/* Premium Badge */}

            <motion.div
              className="best-profile-badge-wrapper"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="best-profile-badge">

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
                  <path d="M2 4l5 6 5-7 5 7 5-6-2 13H4L2 4z" />
                  <path d="M5 21h14" />
                </svg>

                <span>Exclusive Profiles</span>

              </div>
            </motion.div>

            {/* Original Heading */}

            <motion.h2
              id="best-profile-heading"
              className="best-profile-heading"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Hire the Best{" "}
              <span className="best-profile-heading-gold">
                Hyderabad Escorts
              </span>{" "}
              ❤️ Top Exclusive Call Girls Services!
            </motion.h2>

            {/* Golden Divider */}

            <div
              className="best-profile-divider"
              aria-hidden="true"
            >
              <div className="best-divider-left"></div>

              <div className="best-divider-diamond"></div>

              <div className="best-divider-right"></div>
            </div>

            {/* Original First Paragraph */}

            <motion.p
              className="best-profile-description"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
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
            </motion.p>

            {/* Original Second Paragraph */}

            <motion.p
              className="best-profile-description"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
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
            </motion.p>

            {/* Original Third Paragraph */}

            <motion.p
              className="best-profile-description"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Hyderabad escorts services offer you a chance to enjoy the beauty and
              elegance of a woman. Whether it is a candle light dinner date or a
              wild night out, our call girls understand all your necessities and are
              willing to fulfill all your fantasies accordingly. What we offer you
              is another chance for a man who appreciates professionalism and
              discretion of our ladies to spend time in a secure and luxurious
              environment accompanied by exquisite ladies.
            </motion.p>

          </div>

          {/* Rendering Products */}

          <motion.div
            onClick={() => window.scrollTo(0, 0)}
            className="best-profile-grid"
            initial={{ opacity: 0.2, y: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {bestSeller.map((item, index) => (
              <div
                key={item._Id ?? index}
                className="best-profile-card"
              >
                <div className="best-profile-card-inner">

                  <ProfileItem
                    Id={item._Id}
                    image={item.image}
                    name={item.name}
                  />

                </div>
              </div>
            ))}
          </motion.div>

          {/* Bottom Golden Border */}

          <div
            className="best-profile-bottom-border"
            aria-hidden="true"
          ></div>

        </div>
      </section>
    </>
  );
};

export default BestProfile;