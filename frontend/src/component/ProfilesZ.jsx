import React from "react";
import ProfileCard from "./ProfileCard";
import { assets } from "../assets/assets";

import image1 from "../assets/image1.jpg";
import image2 from "../assets/image2.jpg";
import image3 from "../assets/image3.jpg";
import image4 from "../assets/image4.jpg";
import image5 from "../assets/image5.jpg";
import image6 from "../assets/image6.jpg";
import image7 from "../assets/image7.jpg";

const profilesData = [
  {
    image: image1,
    name: "Priya Sharma",
    age: 22,
    rating: 4.5,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
  {
    image: image2,
    name: "Anjali Reddy",
    age: 25,
    rating: 4.8,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
  {
    image: image3,
    name: "Sneha Kapoor",
    age: 23,
    rating: 4.3,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
  {
    image: image4,
    name: "Kavya Singh",
    age: 24,
    rating: 4.6,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
  {
    image: image5,
    name: "Riya Patel",
    age: 21,
    rating: 4.4,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
  {
    image: image6,
    name: "Neha Gupta",
    age: 26,
    rating: 4.7,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
  {
    image: image7,
    name: "Aisha Khan",
    age: 23,
    rating: 4.2,
    whatsappLink: "https://wa.me/919155740236",
    callLink: "tel:+919155740236",
  },
];

const ProfileZ = () => {
  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-profilez {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          min-height: 100vh;

          padding: 75px 20px;

          background: linear-gradient(
            180deg,
            #050505 0%,
            #101010 45%,
            #080808 75%,
            #050505 100%
          );
        }

        .premium-profilez,
        .premium-profilez *,
        .premium-profilez *::before,
        .premium-profilez *::after {
          box-sizing: border-box;
        }

        /* Golden Background Glow */

        .premium-profilez::before {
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

        .premium-profilez::after {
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

        .profilez-center-glow {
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

        /* Golden Top Border */

        .profilez-top-border {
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

        .profilez-container {
          position: relative;
          width: 100%;
          max-width: 1280px;

          margin: 0 auto;
          z-index: 1;
        }

        /* Premium Header */

        .profilez-header {
          text-align: center;
          margin-bottom: 50px;

          animation: profilezFadeUp 0.8s ease both;
        }

        @keyframes profilezFadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Premium Crown Badge */

        .profilez-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;

          padding: 11px 24px;
          margin-bottom: 24px;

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

        .profilez-badge svg {
          color: #f5d779;
          flex-shrink: 0;

          animation: profilezSparkle 3s ease-in-out infinite;
        }

        @keyframes profilezSparkle {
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

        .profilez-heading {
          position: relative;

          margin: 0;

          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(35px, 4.5vw, 60px);
          font-weight: 500;
          line-height: 1.3;
          letter-spacing: -1px;

          text-align: center;
          text-wrap: balance;
        }

        /* Golden Gradient Text */

        .profilez-gold-text {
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

          animation: profilezGoldShine 7s linear infinite;
        }

        @keyframes profilezGoldShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Heading Emoji */

        .profilez-emoji {
          display: inline-block;
          margin-right: 10px;
          font-size: 0.8em;

          filter: drop-shadow(
            0 0 12px rgba(212, 175, 55, 0.25)
          );
        }

        /* Premium Golden Divider */

        .profilez-divider {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 14px;
          margin-top: 25px;
        }

        .profilez-divider-left {
          width: 130px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .profilez-divider-right {
          width: 130px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .profilez-divider-diamond {
          width: 9px;
          height: 9px;

          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 15px rgba(212, 175, 55, 0.65);
        }

        /* Premium Profile Grid */

        .profilez-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));

          column-gap: 16px;
          row-gap: 28px;

          width: 100%;
          margin: 0 auto;

          align-items: stretch;
        }

        /* Individual Profile Wrapper */

        .profilez-item {
          position: relative;

          width: 100%;
          min-width: 0;
          height: 100%;

          animation: profilezCardEntry 0.65s
            cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes profilezCardEntry {
          from {
            opacity: 0;
            transform: translateY(35px) scale(0.97);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* Profile Hover Layer */

        .profilez-item:hover {
          z-index: 2;
        }

        .profilez-item:focus-within {
          z-index: 2;
        }

        /* Equal Height Profile Cards */

        .profilez-item > .premium-profile-wrapper {
          width: 100%;
          height: 100%;
        }

        .profilez-item .premium-profile-card {
          height: 100%;
        }

        /* Bottom Golden Border */

        .profilez-bottom-border {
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
          .profilez-container {
            max-width: 1350px;
          }

          .profilez-grid {
            column-gap: 22px;
            row-gap: 32px;
          }
        }

        /* Tablet Responsive */

        @media (max-width: 1023px) {
          .premium-profilez {
            padding: 60px 18px;
          }

          .profilez-header {
            margin-bottom: 40px;
          }

          .profilez-heading {
            font-size: 46px;
          }

          .profilez-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));

            column-gap: 12px;
            row-gap: 22px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 767px) {
          .premium-profilez {
            padding: 45px 12px;
          }

          .profilez-header {
            margin-bottom: 32px;
          }

          .profilez-badge {
            padding: 9px 17px;
            margin-bottom: 18px;

            gap: 8px;

            font-size: 10px;
            letter-spacing: 2px;
          }

          .profilez-heading {
            font-size: 36px;
            line-height: 1.35;
            letter-spacing: -0.5px;
          }

          .profilez-emoji {
            margin-right: 6px;
          }

          .profilez-divider {
            margin-top: 20px;
          }

          .profilez-divider-left,
          .profilez-divider-right {
            width: 85px;
          }

          .profilez-divider-diamond {
            width: 7px;
            height: 7px;
          }

          .profilez-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));

            column-gap: 8px;
            row-gap: 18px;
          }

          .profilez-bottom-border {
            margin-top: 38px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 639px) {
          .premium-profilez {
            padding: 38px 14px;
          }

          .profilez-grid {
            grid-template-columns: 1fr;
            gap: 22px;

            max-width: 430px;
            margin: 0 auto;
          }

          .profilez-heading {
            font-size: 34px;
          }

          .profilez-badge {
            font-size: 10px;
          }
        }

        /* Extra Small Mobile */

        @media (max-width: 380px) {
          .premium-profilez {
            padding: 32px 10px;
          }

          .profilez-heading {
            font-size: 29px;
          }

          .profilez-badge {
            font-size: 9px;
            letter-spacing: 1.8px;
            padding: 8px 15px;
          }

          .profilez-grid {
            gap: 16px;
          }

          .profilez-divider-left,
          .profilez-divider-right {
            width: 65px;
          }
        }

        /* Reduced Motion Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .premium-profilez *,
          .premium-profilez *::before,
          .premium-profilez *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Main Featured Profiles Section */}

      <section
        className="premium-profilez"
        aria-labelledby="featured-profiles-heading"
      >

        {/* Premium Golden Top Border */}

        <div
          className="profilez-top-border"
          aria-hidden="true"
        ></div>

        {/* Golden Ambient Glow */}

        <div
          className="profilez-center-glow"
          aria-hidden="true"
        ></div>

        {/* Main Container */}

        <div className="profilez-container">

          {/* Premium Header */}

          <div className="profilez-header">

            {/* Premium Crown Badge */}

            <div className="profilez-badge">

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

              <span>Featured Collection</span>

            </div>

            {/* Original Heading */}

            <h1
              id="featured-profiles-heading"
              className="profilez-heading"
            >
              <span className="profilez-emoji">
                💫
              </span>

              Featured{" "}

              <span className="profilez-gold-text">
                Profiles
              </span>
            </h1>

            {/* Premium Golden Divider */}

            <div
              className="profilez-divider"
              aria-hidden="true"
            >
              <div className="profilez-divider-left"></div>

              <div className="profilez-divider-diamond"></div>

              <div className="profilez-divider-right"></div>
            </div>

          </div>

          {/* Original Profile Grid */}

          <div className="profilez-grid">

            {profilesData.map((profile, index) => (
              <div
                key={index}
                className="profilez-item"
                style={{
                  animationDelay: `${index * 0.09}s`,
                }}
              >
                <ProfileCard
                  image={profile.image}
                  name={profile.name}
                  age={profile.age}
                  rating={profile.rating}
                  whatsappLink={profile.whatsappLink}
                  callLink={profile.callLink}
                />
              </div>
            ))}

          </div>

          {/* Bottom Golden Border */}

          <div
            className="profilez-bottom-border"
            aria-hidden="true"
          ></div>

        </div>
      </section>
    </>
  );
};

export default ProfileZ;