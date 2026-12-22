import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import ProfileItem from "./ProfileItem";
import { motion } from "framer-motion";

const TopProfile = () => {
  const { profiles } = useContext(AppContext);

  const [latestProfiles, setLatestProfiles] = useState([]);

  useEffect(() => {
    setLatestProfiles(profiles.slice(0, 14));
  }, [profiles]);

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-top-profile {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          margin: 0 auto;
          padding: 75px 20px;

          background: linear-gradient(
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

        /* Golden Ambient Background */

        .premium-top-profile::before {
          content: "";
          position: absolute;
          top: -300px;
          left: -250px;

          width: 750px;
          height: 750px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.11),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        .premium-top-profile::after {
          content: "";
          position: absolute;
          bottom: -300px;
          right: -250px;

          width: 750px;
          height: 750px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.09),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Golden Top Border */

        .top-profile-border {
          position: absolute;
          top: 0;
          left: 50%;

          transform: translateX(-50%);

          width: 85%;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.25),
            #d4af37,
            rgba(212, 175, 55, 0.25),
            transparent
          );

          box-shadow:
            0 0 18px rgba(212, 175, 55, 0.12);
        }

        /* Center Background Glow */

        .top-profile-center-glow {
          position: absolute;
          top: 50%;
          left: 50%;

          transform: translate(-50%, -50%);

          width: 100%;
          max-width: 1000px;
          height: 650px;

          background: radial-gradient(
            ellipse,
            rgba(212, 175, 55, 0.045),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Main Container */

        .top-profile-container {
          position: relative;

          width: 100%;
          max-width: 1320px;

          margin: 0 auto;
          z-index: 1;
        }

        /* Premium Header */

        .top-profile-header {
          position: relative;
          text-align: center;
          margin-bottom: 50px;
        }

        /* Premium Crown Badge */

        .top-profile-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;

          padding: 10px 23px;
          margin-bottom: 22px;

          color: #f5d779;

          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;

          background: rgba(212, 175, 55, 0.075);

          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 50px;

          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);

          box-shadow:
            0 5px 18px rgba(212, 175, 55, 0.05),
            inset 0 1px 0 rgba(255, 255, 255, 0.03);
        }

        .top-profile-badge svg {
          color: #f5d779;
          flex-shrink: 0;

          animation: topProfileSparkle 3s ease-in-out infinite;
        }

        @keyframes topProfileSparkle {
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

        .top-profile-heading {
          position: relative;
          margin: 0;

          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(34px, 4.5vw, 56px);
          font-weight: 500;
          line-height: 1.3;
          letter-spacing: -0.8px;

          text-align: center;
          text-wrap: balance;
        }

        /* Golden Gradient Heading */

        .top-profile-gold-text {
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

          animation: topProfileGoldShine 7s linear infinite;
        }

        @keyframes topProfileGoldShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Premium Golden Divider */

        .top-profile-divider {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 14px;
          margin-top: 25px;
        }

        .top-profile-divider-left {
          width: 130px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .top-profile-divider-right {
          width: 130px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .top-profile-diamond {
          width: 9px;
          height: 9px;

          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 15px rgba(212, 175, 55, 0.65);
        }

        /* Profile Grid */

        .top-profile-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));

          column-gap: 20px;
          row-gap: 28px;

          width: 100%;
          margin: 0 auto;

          align-items: stretch;
        }

        /* Individual Profile Wrapper */

        .top-profile-item-wrapper {
          position: relative;

          width: 100%;
          min-width: 0;
          height: 100%;
        }

        .top-profile-item-wrapper:hover {
          z-index: 2;
        }

        .top-profile-item-wrapper:focus-within {
          z-index: 2;
        }

        /* Existing ProfileItem Compatibility */

        .top-profile-item-wrapper > a {
          display: flex;
          flex-direction: column;

          width: 100%;
          height: 100%;
          min-width: 0;

          text-decoration: none;
        }

        .top-profile-item-wrapper .luxury-profile-item {
          height: 100%;
          border-radius: 19px;
        }

        .top-profile-item-wrapper .profile-item-details {
          padding: 17px 15px;
          gap: 10px;
        }

        .top-profile-item-wrapper .profile-item-name {
          font-size: 20px;
          line-height: 1.4;
        }

        .top-profile-item-wrapper .profile-item-arrow {
          width: 33px;
          height: 33px;
        }

        .top-profile-item-wrapper .profile-item-arrow svg {
          width: 16px;
          height: 16px;
        }

        /* Bottom Golden Border */

        .top-profile-bottom-border {
          width: 100%;
          height: 1px;

          margin-top: 60px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.2),
            rgba(212, 175, 55, 0.65),
            rgba(212, 175, 55, 0.2),
            transparent
          );
        }

        /* Large Desktop */

        @media (min-width: 1440px) {
          .top-profile-container {
            max-width: 1400px;
          }

          .top-profile-grid {
            column-gap: 24px;
            row-gap: 32px;
          }
        }

        /* Laptop Responsive */

        @media (max-width: 1200px) {
          .top-profile-grid {
            column-gap: 16px;
            row-gap: 24px;
          }

          .top-profile-item-wrapper .profile-item-name {
            font-size: 18px;
          }

          .top-profile-item-wrapper .profile-item-details {
            padding: 15px 12px;
          }
        }

        /* Tablet Responsive */

        @media (max-width: 1023px) {
          .premium-top-profile {
            padding: 60px 18px;
          }

          .top-profile-header {
            margin-bottom: 40px;
          }

          .top-profile-heading {
            font-size: 44px;
          }

          .top-profile-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));

            column-gap: 16px;
            row-gap: 22px;
          }

          .top-profile-item-wrapper .luxury-profile-item {
            border-radius: 17px;
          }

          .top-profile-item-wrapper .profile-item-name {
            font-size: 18px;
          }

          .top-profile-item-wrapper .profile-item-arrow {
            width: 30px;
            height: 30px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 767px) {
          .premium-top-profile {
            padding: 45px 14px;
          }

          .top-profile-header {
            margin-bottom: 32px;
          }

          .top-profile-badge {
            padding: 9px 17px;
            margin-bottom: 18px;

            gap: 8px;

            font-size: 10px;
            letter-spacing: 2px;
          }

          .top-profile-heading {
            font-size: 34px;
            line-height: 1.35;
            letter-spacing: -0.5px;
          }

          .top-profile-divider {
            margin-top: 20px;
          }

          .top-profile-divider-left,
          .top-profile-divider-right {
            width: 85px;
          }

          .top-profile-diamond {
            width: 7px;
            height: 7px;
          }

          .top-profile-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));

            column-gap: 13px;
            row-gap: 20px;
          }

          .top-profile-item-wrapper .luxury-profile-item {
            border-radius: 15px;
          }

          .top-profile-item-wrapper .profile-item-details {
            padding: 13px 11px;
            gap: 7px;
          }

          .top-profile-item-wrapper .profile-item-name {
            font-size: 17px;
          }

          .top-profile-item-wrapper .profile-item-arrow {
            width: 28px;
            height: 28px;
          }

          .top-profile-bottom-border {
            margin-top: 38px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 639px) {
          .premium-top-profile {
            padding: 38px 12px;
          }

          .top-profile-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));

            column-gap: 12px;
            row-gap: 18px;
          }

          .top-profile-heading {
            font-size: 31px;
          }

          .top-profile-item-wrapper .profile-item-name {
            font-size: 17px;
          }
        }

        @media (max-width: 480px) {
          .premium-top-profile {
            padding: 35px 10px;
          }

          .top-profile-grid {
            column-gap: 10px;
            row-gap: 16px;
          }

          .top-profile-item-wrapper .luxury-profile-item {
            border-radius: 13px;
          }

          .top-profile-item-wrapper .profile-item-details {
            padding: 12px 9px;
            gap: 6px;
          }

          .top-profile-item-wrapper .profile-item-name {
            font-size: 16px;
          }

          .top-profile-item-wrapper .profile-item-arrow {
            width: 26px;
            height: 26px;
          }

          .top-profile-item-wrapper .profile-item-arrow svg {
            width: 13px;
            height: 13px;
          }
        }

        /* Extra Small Mobile */

        @media (max-width: 360px) {
          .premium-top-profile {
            padding: 30px 8px;
          }

          .top-profile-heading {
            font-size: 26px;
          }

          .top-profile-badge {
            font-size: 9px;
            letter-spacing: 1.5px;
          }

          .top-profile-grid {
            column-gap: 8px;
            row-gap: 14px;
          }

          .top-profile-item-wrapper .profile-item-name {
            font-size: 14px;
          }

          .top-profile-item-wrapper .profile-item-arrow {
            width: 23px;
            height: 23px;
          }
        }

        /* Reduced Motion Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .premium-top-profile *,
          .premium-top-profile *::before,
          .premium-top-profile *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Main Premium Section */}

      <motion.div
        className="premium-top-profile"
        initial={{ opacity: 0.2, y: 100 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >

        {/* Premium Golden Top Border */}

        <div
          className="top-profile-border"
          aria-hidden="true"
        ></div>

        {/* Golden Ambient Background */}

        <div
          className="top-profile-center-glow"
          aria-hidden="true"
        ></div>

        {/* Main Container */}

        <div className="top-profile-container">

          {/* Premium Header */}

          <div className="top-profile-header">

            {/* Premium Crown Badge */}

            <motion.div
              className="top-profile-badge"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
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

            </motion.div>

            {/* Premium Heading */}

            <motion.h2
              className="top-profile-heading"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.1,
              }}
              viewport={{ once: true }}
            >
              Top{" "}
              <span className="top-profile-gold-text">
                Profiles
              </span>
            </motion.h2>

            {/* Premium Golden Divider */}

            <div
              className="top-profile-divider"
              aria-hidden="true"
            >
              <div className="top-profile-divider-left"></div>

              <div className="top-profile-diamond"></div>

              <div className="top-profile-divider-right"></div>
            </div>

          </div>

          {/* Original Rendering Products */}

          <div
            onClick={() => window.scrollTo(0, 0)}
            className="top-profile-grid"
          >
            {latestProfiles.map((item, index) => (
              <motion.div
                key={item._Id ?? index}
                className="top-profile-item-wrapper"
                initial={{
                  opacity: 0,
                  y: 35,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: (index % 5) * 0.08,
                  ease: "easeOut",
                }}
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
              >

                {/* Original ProfileItem Component */}

                <ProfileItem
                  Id={item._Id}
                  image={item.image}
                  name={item.name}
                />

              </motion.div>
            ))}
          </div>

          {/* Bottom Golden Border */}

          <div
            className="top-profile-bottom-border"
            aria-hidden="true"
          ></div>

        </div>

      </motion.div>
    </>
  );
};

export default TopProfile;