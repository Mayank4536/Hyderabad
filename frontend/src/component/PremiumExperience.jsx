import React from "react";
import { motion } from "framer-motion";
import { FaStar, FaShieldAlt, FaHeart } from "react-icons/fa";

const PremiumExperience = () => {
  const features = [
    {
      icon: <FaStar className="w-8 h-8 mb-4 text-orange-500" />,
      title: "Premium Selection",
      description: "Curated collection of high-class companions",
    },
    {
      icon: <FaShieldAlt className="w-8 h-8 mb-4 text-blue-500" />,
      title: "Verified Profiles",
      description: "100% genuine & discreet service guaranteed",
    },
    {
      icon: <FaHeart className="w-8 h-8 mb-4 text-pink-500" />,
      title: "Luxurious Experience",
      description: "Unforgettable moments with elite companions",
    },
  ];

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-experience {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 100%;
          min-height: 100vh;
          min-height: 100svh;

          padding: 85px 20px;

          background: linear-gradient(
            180deg,
            #050505 0%,
            #101010 50%,
            #050505 100%
          );
        }

        .premium-experience,
        .premium-experience *,
        .premium-experience *::before,
        .premium-experience *::after {
          box-sizing: border-box;
        }

        /* Golden Ambient Background */

        .premium-experience::before {
          content: "";
          position: absolute;
          top: -300px;
          left: -250px;

          width: 750px;
          height: 750px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.12),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        .premium-experience::after {
          content: "";
          position: absolute;
          bottom: -300px;
          right: -250px;

          width: 750px;
          height: 750px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.10),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Center Golden Glow */

        .experience-center-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);

          width: 900px;
          max-width: 100%;
          height: 500px;

          background: radial-gradient(
            ellipse,
            rgba(212, 175, 55, 0.055),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Premium Top Border */

        .experience-top-border {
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
        }

        /* Main Container */

        .experience-container {
          position: relative;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          z-index: 1;
        }

        /* Premium Badge */

        .experience-badge-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 25px;
        }

        .experience-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;

          padding: 11px 24px;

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
            0 5px 18px rgba(212, 175, 55, 0.05);
        }

        .experience-badge svg {
          color: #f5d779;
          flex-shrink: 0;

          animation: experienceSparkle 3s ease-in-out infinite;
        }

        @keyframes experienceSparkle {
          0%, 100% {
            opacity: 0.7;
            transform: scale(1);
          }

          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }

        /* Main Heading */

        .experience-main-heading {
          position: relative;

          max-width: 1050px;
          margin: 0 auto;

          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(34px, 4.5vw, 62px);
          font-weight: 500;

          line-height: 1.3;
          letter-spacing: -1px;

          text-align: center;
          text-wrap: balance;
        }

        /* Premium Gradient Heading */

        .experience-gold-heading {
          display: block;
          margin-top: 18px;

          font-size: clamp(22px, 2.8vw, 38px);
          font-weight: 500;
          line-height: 1.4;
          letter-spacing: 2px;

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

          animation: experienceGoldShine 7s linear infinite;
        }

        @keyframes experienceGoldShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Golden Decorative Divider */

        .experience-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;

          margin: 30px auto;
        }

        .experience-divider-left {
          width: 130px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .experience-divider-right {
          width: 130px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .experience-divider-diamond {
          width: 9px;
          height: 9px;

          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 15px rgba(212, 175, 55, 0.65);
        }

        /* Main Description */

        .experience-main-description {
          max-width: 780px;
          margin: 0 auto 60px;

          color: #d1d1d1;

          font-size: 18px;
          font-weight: 400;
          line-height: 1.9;
          letter-spacing: 0.2px;

          text-align: center;
          text-wrap: pretty;
        }

        /* Premium Features Grid */

        .experience-features-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 26px;

          width: 100%;
          margin: 0 auto;
        }

        .experience-feature-wrapper {
          min-width: 0;
          height: 100%;
        }

        /* Premium Feature Cards */

        .experience-feature-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;

          width: 100%;
          height: 100%;
          min-height: 325px;

          padding: 45px 28px 35px;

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
            0 12px 35px rgba(0, 0, 0, 0.35),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);

          transition:
            transform 0.45s ease,
            border-color 0.45s ease,
            box-shadow 0.45s ease;
        }

        .experience-feature-card:hover {
          transform: translateY(-10px);

          border-color: rgba(245, 215, 121, 0.7);

          box-shadow:
            0 25px 50px rgba(0, 0, 0, 0.55),
            0 0 30px rgba(212, 175, 55, 0.12);
        }

        /* Card Golden Top Border */

        .experience-feature-card::before {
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

          opacity: 0.6;
          pointer-events: none;

          transition: opacity 0.4s ease;
        }

        .experience-feature-card:hover::before {
          opacity: 1;
        }

        /* Card Shine Effect */

        .experience-feature-card::after {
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

        .experience-feature-card:hover::after {
          left: 160%;
        }

        /* Feature Content */

        .experience-feature-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }

        /* Premium Icon Wrapper */

        .experience-icon-wrapper {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 110px;
          height: 110px;

          margin: 0 auto 28px;
          flex-shrink: 0;
        }

        /* Animated Outer Ring */

        .experience-icon-ring {
          position: absolute;
          inset: 0;

          border-radius: 50%;
          border: 1px dashed rgba(212, 175, 55, 0.45);

          animation: experienceRingRotate 28s linear infinite;
          pointer-events: none;
        }

        @keyframes experienceRingRotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        /* Circular Icon */

        .experience-icon-circle {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 90px;
          height: 90px;
          border-radius: 50%;

          background: linear-gradient(
            135deg,
            rgba(212, 175, 55, 0.18),
            rgba(212, 175, 55, 0.035)
          );

          border: 1px solid rgba(212, 175, 55, 0.45);

          box-shadow:
            0 0 28px rgba(212, 175, 55, 0.1),
            inset 0 0 20px rgba(212, 175, 55, 0.05);

          transition:
            transform 0.45s ease,
            box-shadow 0.45s ease,
            border-color 0.45s ease;
        }

        .experience-icon-circle svg {
          width: 35px;
          height: 35px;
          margin: 0;

          color: #f5d779;

          transition:
            transform 0.4s ease,
            color 0.4s ease;
        }

        .experience-feature-card:hover
        .experience-icon-circle {
          background: linear-gradient(
            135deg,
            #fff0b3,
            #f5d779,
            #d4af37
          );

          border-color: #f5d779;

          transform: scale(1.08);

          box-shadow:
            0 12px 35px rgba(212, 175, 55, 0.3),
            0 0 25px rgba(212, 175, 55, 0.15);
        }

        .experience-feature-card:hover
        .experience-icon-circle svg {
          color: #111111;
          transform: scale(1.08) rotate(-5deg);
        }

        /* Feature Title */

        .experience-feature-title {
          margin: 0;

          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 26px;
          font-weight: 500;
          line-height: 1.4;
          letter-spacing: -0.2px;

          transition: color 0.35s ease;
        }

        .experience-feature-card:hover
        .experience-feature-title {
          color: #f5d779;
        }

        /* Small Golden Divider */

        .experience-card-divider {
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

        .experience-feature-card:hover
        .experience-card-divider {
          width: 125px;
        }

        /* Feature Description */

        .experience-feature-description {
          max-width: 300px;
          margin: 0 auto;

          color: #bfbfbf;

          font-size: 15px;
          font-weight: 400;
          line-height: 1.85;
          letter-spacing: 0.15px;

          text-align: center;
          text-wrap: pretty;
          overflow-wrap: anywhere;

          transition: color 0.35s ease;
        }

        .experience-feature-card:hover
        .experience-feature-description {
          color: #eeeeee;
        }

        /* Bottom Golden Border */

        .experience-bottom-border {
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

        /* Tablet Responsive */

        @media (max-width: 1023px) {
          .premium-experience {
            padding: 65px 20px;
          }

          .experience-main-heading {
            font-size: 45px;
          }

          .experience-gold-heading {
            font-size: 30px;
          }

          .experience-main-description {
            font-size: 17px;
            margin-bottom: 45px;
          }

          .experience-features-grid {
            gap: 16px;
          }

          .experience-feature-card {
            padding: 35px 18px;
            min-height: 300px;
            border-radius: 20px;
          }

          .experience-icon-wrapper {
            width: 96px;
            height: 96px;
            margin-bottom: 24px;
          }

          .experience-icon-circle {
            width: 78px;
            height: 78px;
          }

          .experience-icon-circle svg {
            width: 30px;
            height: 30px;
          }

          .experience-feature-title {
            font-size: 22px;
          }

          .experience-feature-description {
            font-size: 14px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 767px) {
          .premium-experience {
            padding: 50px 15px;
          }

          .experience-badge {
            padding: 9px 17px;
            gap: 8px;
            font-size: 10px;
            letter-spacing: 2px;
          }

          .experience-badge-wrapper {
            margin-bottom: 20px;
          }

          .experience-main-heading {
            font-size: 32px;
            line-height: 1.4;
            letter-spacing: -0.5px;
          }

          .experience-gold-heading {
            font-size: 23px;
            letter-spacing: 1px;
            margin-top: 12px;
          }

          .experience-divider {
            margin: 24px auto;
          }

          .experience-divider-left,
          .experience-divider-right {
            width: 80px;
          }

          .experience-main-description {
            font-size: 16px;
            line-height: 1.8;
            margin-bottom: 35px;
          }

          .experience-features-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .experience-feature-card {
            padding: 35px 24px;
            min-height: auto;
            border-radius: 20px;
          }

          .experience-icon-wrapper {
            width: 100px;
            height: 100px;
            margin-bottom: 24px;
          }

          .experience-icon-circle {
            width: 82px;
            height: 82px;
          }

          .experience-icon-circle svg {
            width: 32px;
            height: 32px;
          }

          .experience-feature-title {
            font-size: 25px;
          }

          .experience-card-divider {
            margin: 15px auto;
          }

          .experience-feature-description {
            font-size: 15px;
            line-height: 1.8;
          }

          .experience-bottom-border {
            margin-top: 40px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 380px) {
          .premium-experience {
            padding: 40px 12px;
          }

          .experience-main-heading {
            font-size: 27px;
          }

          .experience-gold-heading {
            font-size: 20px;
          }

          .experience-main-description {
            font-size: 14px;
          }

          .experience-feature-card {
            padding: 28px 18px;
            border-radius: 16px;
          }

          .experience-feature-title {
            font-size: 22px;
          }

          .experience-feature-description {
            font-size: 14px;
          }
        }

        /* Reduced Motion Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .premium-experience *,
          .premium-experience *::before,
          .premium-experience *::after {
            animation: none !important;
            transition: none !important;
          }

          .experience-feature-card:hover,
          .experience-feature-card:hover
          .experience-icon-circle,
          .experience-feature-card:hover
          .experience-icon-circle svg {
            transform: none;
          }
        }
      `}</style>

      {/* Main Premium Section */}

      <motion.section
        className="premium-experience"
        initial={{ opacity: 0.2, y: 100 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >

        {/* Golden Top Border */}

        <div
          className="experience-top-border"
          aria-hidden="true"
        ></div>

        {/* Golden Background Glow */}

        <div
          className="experience-center-glow"
          aria-hidden="true"
        ></div>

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

        {/* Main Content */}

        <div className="experience-container">

          {/* Premium Badge */}

          <motion.div
            className="experience-badge-wrapper"
            initial={{ opacity: 0, y: 25 }}
            transition={{ duration: 0.7 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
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
          </motion.div>

          {/* Original Main Heading */}

          <motion.h2
            className="experience-main-heading"
            initial={{ opacity: 0.2, y: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            ENJOY THE FINEST ESCORTS EXPERIENCE WITH

            <span className="experience-gold-heading">
              OUR HIGH PROFILE CALL GIRLS
            </span>
          </motion.h2>

          {/* Golden Divider */}

          <div
            className="experience-divider"
            aria-hidden="true"
          >
            <div className="experience-divider-left"></div>

            <div className="experience-divider-diamond"></div>

            <div className="experience-divider-right"></div>
          </div>

          {/* Original Description */}

          <motion.p
            className="experience-main-description"
            initial={{ opacity: 0.2, y: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Discover Hyderabad's most exclusive companionship service with
            sophisticated ladies offering premium entertainment and unforgettable
            moments.
          </motion.p>

          {/* Features Grid */}

          <motion.div
            className="experience-features-grid"
            initial={{ opacity: 0.2, y: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="experience-feature-wrapper"
                initial={{ opacity: 0.2, y: 100 }}
                transition={{ duration: 1 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >

                {/* Premium Card */}

                <div className="experience-feature-card">

                  <motion.div
                    className="experience-feature-content"
                    initial={{ opacity: 0.2, y: 100 }}
                    transition={{ duration: 1 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >

                    {/* Original Feature Icon */}

                    <div
                      className="experience-icon-wrapper"
                      aria-hidden="true"
                    >
                      <div className="experience-icon-ring"></div>

                      <div className="experience-icon-circle">
                        {feature.icon}
                      </div>
                    </div>

                    {/* Original Feature Title */}

                    <motion.h3
                      className="experience-feature-title"
                      initial={{ opacity: 0.2, y: 100 }}
                      transition={{ duration: 1 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      {feature.title}
                    </motion.h3>

                    {/* Small Golden Divider */}

                    <div
                      className="experience-card-divider"
                      aria-hidden="true"
                    ></div>

                    {/* Original Feature Description */}

                    <motion.p
                      className="experience-feature-description"
                      initial={{ opacity: 0.2, y: 100 }}
                      transition={{ duration: 1 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      {feature.description}
                    </motion.p>

                  </motion.div>

                </div>

              </motion.div>
            ))}
          </motion.div>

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
          ></div>

        </div>
      </motion.section>
    </>
  );
};

export default PremiumExperience;