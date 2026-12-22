import React from "react";
import { Link } from "react-router-dom";

const ProfileItem = ({ Id, image, name, price }) => {
  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .luxury-profile-item {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          display: flex;
          flex-direction: column;

          width: 100%;
          height: 100%;
          min-width: 0;

          color: #ffffff;
          text-decoration: none;
          cursor: pointer;

          border-radius: 20px;

          background: linear-gradient(
            145deg,
            #1b1b1b 0%,
            #101010 50%,
            #080808 100%
          );

          border: 1px solid rgba(212, 175, 55, 0.28);

          box-shadow:
            0 10px 30px rgba(0, 0, 0, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);

          transition:
            transform 0.45s ease,
            border-color 0.45s ease,
            box-shadow 0.45s ease;
        }

        .luxury-profile-item,
        .luxury-profile-item * {
          box-sizing: border-box;
        }

        /* Premium Card Hover */

        .luxury-profile-item:hover {
          transform: translateY(-7px);

          border-color: rgba(245, 215, 121, 0.85);

          box-shadow:
            0 20px 45px rgba(0, 0, 0, 0.55),
            0 0 25px rgba(212, 175, 55, 0.18);
        }

        .luxury-profile-item:active {
          transform: scale(0.98);
        }

        .luxury-profile-item:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        /* Golden Top Border */

        .luxury-profile-item::before {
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

          opacity: 0.7;
          pointer-events: none;
          z-index: 4;

          transition: opacity 0.4s ease;
        }

        .luxury-profile-item:hover::before {
          opacity: 1;
        }

        /* Premium Image Container */

        .profile-item-image-wrapper {
          position: relative;
          overflow: hidden;

          width: 100%;
          aspect-ratio: 3 / 4;

          background: #151515;
        }

        /* Original Profile Image */

        .profile-item-image {
          display: block;

          width: 100%;
          height: 100%;

          object-fit: cover;
          object-position: center top;

          transition:
            transform 0.75s cubic-bezier(0.22, 1, 0.36, 1),
            filter 0.5s ease;
        }

        .luxury-profile-item:hover
        .profile-item-image {
          transform: scale(1.08);
          filter: brightness(1.06);
        }

        /* Cinematic Image Overlay */

        .profile-item-overlay {
          position: absolute;
          inset: 0;

          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.05) 0%,
            transparent 45%,
            rgba(0, 0, 0, 0.08) 70%,
            rgba(8, 8, 8, 0.75) 100%
          );

          pointer-events: none;
          z-index: 1;

          transition: opacity 0.4s ease;
        }

        .luxury-profile-item:hover
        .profile-item-overlay {
          opacity: 0.75;
        }

        /* Premium Shine Effect */

        .profile-item-image-wrapper::after {
          content: "";
          position: absolute;

          top: 0;
          left: -150%;

          width: 65%;
          height: 100%;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 235, 170, 0.15),
            transparent
          );

          transform: skewX(-25deg);

          transition: left 0.85s ease;

          pointer-events: none;
          z-index: 2;
        }

        .luxury-profile-item:hover
        .profile-item-image-wrapper::after {
          left: 160%;
        }

        /* Premium Profile Details */

        .profile-item-details {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: space-between;

          flex: 1;
          gap: 12px;

          padding: 18px 17px;

          background: linear-gradient(
            135deg,
            #191919,
            #0b0b0b
          );
        }

        /* Golden Divider */

        .profile-item-details::before {
          content: "";
          position: absolute;

          top: 0;
          left: 0;

          width: 100%;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.55),
            transparent
          );

          pointer-events: none;
        }

        /* Premium Profile Name */

        .profile-item-name {
          min-width: 0;
          margin: 0;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 21px;
          font-weight: 500;
          line-height: 1.4;
          letter-spacing: -0.2px;

          overflow-wrap: anywhere;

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

          animation: profileItemGoldShine 7s linear infinite;
        }

        @keyframes profileItemGoldShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Premium Arrow Icon */

        .profile-item-arrow {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          width: 36px;
          height: 36px;
          border-radius: 50%;

          color: #f5d779;

          background: rgba(212, 175, 55, 0.08);

          border: 1px solid rgba(212, 175, 55, 0.3);

          transition:
            transform 0.35s ease,
            color 0.35s ease,
            background-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .profile-item-arrow svg {
          width: 18px;
          height: 18px;

          transition: transform 0.35s ease;
        }

        .luxury-profile-item:hover
        .profile-item-arrow {
          color: #111111;

          background: linear-gradient(
            135deg,
            #fff0b3,
            #d4af37
          );

          border-color: #f5d779;

          transform: scale(1.08);

          box-shadow:
            0 4px 18px rgba(212, 175, 55, 0.28);
        }

        .luxury-profile-item:hover
        .profile-item-arrow svg {
          transform: translate(2px, -2px);
        }

        /* Bottom Golden Border */

        .luxury-profile-item::after {
          content: "";
          position: absolute;

          bottom: 0;
          left: 50%;

          transform: translateX(-50%);

          width: 35%;
          height: 2px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37,
            transparent
          );

          transition: width 0.45s ease;
          pointer-events: none;
        }

        .luxury-profile-item:hover::after {
          width: 90%;
        }

        /* Avoid Double Border In BestProfile */

        .best-profile-card-inner
        .luxury-profile-item {
          border: none;
          border-radius: inherit;
          box-shadow: none;
        }

        .best-profile-card-inner
        .luxury-profile-item:hover {
          transform: none;
          box-shadow: none;
        }

        /* Tablet Responsive */

        @media (max-width: 1024px) {
          .luxury-profile-item {
            border-radius: 17px;
          }

          .profile-item-details {
            padding: 16px 14px;
            gap: 10px;
          }

          .profile-item-name {
            font-size: 19px;
          }

          .profile-item-arrow {
            width: 33px;
            height: 33px;
          }

          .profile-item-arrow svg {
            width: 17px;
            height: 17px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 768px) {
          .luxury-profile-item {
            border-radius: 15px;
          }

          .profile-item-details {
            padding: 14px 12px;
            gap: 8px;
          }

          .profile-item-name {
            font-size: 17px;
            letter-spacing: 0;
          }

          .profile-item-arrow {
            width: 30px;
            height: 30px;
          }

          .profile-item-arrow svg {
            width: 15px;
            height: 15px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 480px) {
          .luxury-profile-item {
            border-radius: 13px;
          }

          .profile-item-details {
            padding: 12px 10px;
            gap: 6px;
          }

          .profile-item-name {
            font-size: 16px;
          }

          .profile-item-arrow {
            width: 27px;
            height: 27px;
          }

          .profile-item-arrow svg {
            width: 14px;
            height: 14px;
          }
        }

        /* Extra Small Mobile */

        @media (max-width: 360px) {
          .profile-item-name {
            font-size: 14px;
          }

          .profile-item-details {
            padding: 10px 8px;
          }

          .profile-item-arrow {
            width: 24px;
            height: 24px;
          }

          .profile-item-arrow svg {
            width: 13px;
            height: 13px;
          }
        }

        /* Reduced Motion Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .luxury-profile-item,
          .luxury-profile-item *,
          .luxury-profile-item *::before,
          .luxury-profile-item *::after {
            animation: none !important;
            transition: none !important;
          }

          .luxury-profile-item:hover,
          .luxury-profile-item:hover .profile-item-image,
          .luxury-profile-item:hover .profile-item-arrow {
            transform: none;
          }
        }
      `}</style>

      {/* Original Profile Link */}

      <Link
        to={`/profile/${Id}`}
        className="luxury-profile-item"
      >

        {/* Original Profile Image */}

        <div className="profile-item-image-wrapper">

          <img
            src={image[0]}
            className="profile-item-image"
            alt=""
          />

          {/* Premium Image Overlay */}

          <div
            className="profile-item-overlay"
            aria-hidden="true"
          ></div>

        </div>

        {/* Profile Details */}

        <div className="profile-item-details">

          {/* Original Profile Name */}

          <p className="profile-item-name">
            {name}
          </p>

          {/* Premium Arrow Icon */}

          <span
            className="profile-item-arrow"
            aria-hidden="true"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17L17 7" />

              <path d="M7 7h10v10" />
            </svg>
          </span>

        </div>

      </Link>
    </>
  );
};

export default ProfileItem;