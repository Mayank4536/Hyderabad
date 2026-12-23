import React, { useState } from "react";
import { Link } from "react-router-dom";

// ==========================================
// MAIN PROFILE ITEM COMPONENT
// ==========================================

const ProfileItem = ({ Id, image, name }) => {
  // ========================================
  // ORIGINAL PROFILE IMAGE SUPPORT
  // ========================================

  const profileImage = Array.isArray(image)
    ? image.find(
        (item) =>
          typeof item === "string" &&
          item.trim().length > 0
      )
    : image;

  const [failedImage, setFailedImage] =
    useState(null);

  const hasValidImage =
    typeof profileImage === "string" &&
    profileImage.trim().length > 0 &&
    failedImage !== profileImage;

  // ========================================
  // PROFILE ID VALIDATION
  // ========================================

  const hasValidId =
    Id !== undefined &&
    Id !== null &&
    String(Id).trim() !== "";

  const profileURL = hasValidId
    ? `/profile/${encodeURIComponent(String(Id))}`
    : null;

  // ========================================
  // PROFILE CARD CONTENT
  // ========================================

  const cardContent = (
    <>
      {/* Original Profile Image */}

      <div className="profile-item-image-wrapper">

        {hasValidImage ? (
          <img
            src={profileImage}
            className="profile-item-image"
            alt={name || ""}
            loading="lazy"
            decoding="async"
            draggable="false"
            onError={() => {
              setFailedImage(profileImage);
            }}
          />
        ) : (
          <div
            className="profile-item-fallback"
            aria-hidden="true"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8" r="4" />

              <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
            </svg>
          </div>
        )}

        {/* Premium Image Overlay */}

        <div
          className="profile-item-overlay"
          aria-hidden="true"
        />

      </div>

      {/* Original Profile Details */}

      <div className="profile-item-details">

        {/* Original Profile Name */}

        <p className="profile-item-name">
          {name}
        </p>

        {/* Original Arrow Icon */}

        {hasValidId && (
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
        )}

      </div>
    </>
  );

  return (
    <>
      <style>{`

        /* ======================================
           MAIN PROFILE ITEM
        ====================================== */

        .luxury-profile-item {
          position: relative;

          display: flex;

          flex-direction: column;

          width: 100%;
          max-width: 100%;

          height: 100%;

          min-width: 0;

          margin: 0;
          padding: 0;

          isolation: isolate;

          overflow: hidden;

          box-sizing: border-box;

          container-type: inline-size;

          container-name: profileItem;

          color: #ffffff;

          text-decoration: none;

          border-radius: 20px;

          background: linear-gradient(
            145deg,
            #1b1b1b 0%,
            #101010 50%,
            #080808 100%
          );

          border: 1px solid
            rgba(212,175,55,0.26);

          box-shadow:
            0 8px 25px
            rgba(0,0,0,0.32),
            inset 0 1px 0
            rgba(255,255,255,0.035);

          transition:
            transform 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;

          -webkit-tap-highlight-color:
            transparent;
        }

        .luxury-profile-item *,
        .luxury-profile-item *::before,
        .luxury-profile-item *::after {
          box-sizing: border-box;
        }

        a.luxury-profile-item {
          cursor: pointer;

          touch-action: manipulation;
        }

        /* ======================================
           PREMIUM GOLDEN TOP BORDER
        ====================================== */

        .luxury-profile-item::before {
          content: "";

          position: absolute;

          top: 0;
          left: 15%;
          right: 15%;

          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(245,215,121,0.8),
            transparent
          );

          pointer-events: none;

          z-index: 3;
        }

        /* ======================================
           PROFILE IMAGE WRAPPER
        ====================================== */

        .luxury-profile-item
        .profile-item-image-wrapper {
          position: relative;

          display: block;

          width: 100%;

          aspect-ratio: 3 / 4;

          flex-shrink: 0;

          margin: 0;
          padding: 0;

          overflow: hidden;

          background: linear-gradient(
            145deg,
            #222222,
            #111111
          );
        }

        /* ======================================
           ORIGINAL PROFILE IMAGE
        ====================================== */

        .luxury-profile-item
        .profile-item-image {
          position: absolute;

          inset: 0;

          display: block;

          width: 100%;
          height: 100%;

          max-width: 100%;

          margin: 0;
          padding: 0;

          object-fit: cover;

          object-position: center top;

          border: none;

          user-select: none;

          -webkit-user-select: none;

          transition:
            transform 0.4s ease;
        }

        /* ======================================
           MISSING IMAGE FALLBACK
        ====================================== */

        .luxury-profile-item
        .profile-item-fallback {
          position: absolute;

          inset: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          width: 100%;
          height: 100%;

          background:
            radial-gradient(
              ellipse at center,
              rgba(212,175,55,0.09),
              transparent 65%
            ),
            linear-gradient(
              145deg,
              #1b1b1b,
              #0c0c0c
            );

          color: #b99b51;
        }

        .profile-item-fallback svg {
          display: block;

          width: 48px;
          height: 48px;

          pointer-events: none;
        }

        /* ======================================
           PREMIUM IMAGE OVERLAY
        ====================================== */

        .luxury-profile-item
        .profile-item-overlay {
          position: absolute;

          inset: 0;

          width: 100%;
          height: 100%;

          background: linear-gradient(
            180deg,
            rgba(0,0,0,0.015) 0%,
            transparent 50%,
            rgba(0,0,0,0.08) 72%,
            rgba(0,0,0,0.34) 90%,
            rgba(12,12,12,0.7) 100%
          );

          pointer-events: none;

          z-index: 1;
        }

        /* ======================================
           IMAGE BOTTOM GOLDEN BORDER
        ====================================== */

        .profile-item-image-wrapper::after {
          content: "";

          position: absolute;

          bottom: 0;
          left: 0;
          right: 0;

          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.25),
            rgba(245,215,121,0.7),
            rgba(212,175,55,0.25),
            transparent
          );

          pointer-events: none;

          z-index: 2;
        }

        /* ======================================
           PROFILE DETAILS SECTION
        ====================================== */

        .luxury-profile-item
        .profile-item-details {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: space-between;

          flex: 1;

          gap: 12px;

          width: 100%;

          min-width: 0;

          min-height: 76px;

          margin: 0;

          padding: 17px 18px;

          background:
            radial-gradient(
              ellipse at top left,
              rgba(212,175,55,0.075),
              transparent 65%
            ),
            linear-gradient(
              135deg,
              #191919,
              #111111,
              #0c0c0c
            );
        }

        /* ======================================
           ORIGINAL PROFILE NAME
        ====================================== */

        .luxury-profile-item
        .profile-item-name {
          display: block;

          flex: 1;

          min-width: 0;

          margin: 0;
          padding: 0;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 23px;

          font-weight: 500;

          line-height: 1.4;

          letter-spacing: -0.2px;

          text-align: left;

          overflow-wrap: anywhere;

          color: #f5d779;

          background: linear-gradient(
            120deg,
            #fff1b8 0%,
            #f5d779 30%,
            #d4af37 65%,
            #f8df91 100%
          );

          -webkit-background-clip: text;
          background-clip: text;

          -webkit-text-fill-color: transparent;
        }

        /* ======================================
           PREMIUM ARROW BUTTON
        ====================================== */

        .luxury-profile-item
        .profile-item-arrow {
          position: relative;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          width: 38px;
          height: 38px;

          flex-shrink: 0;

          margin: 0;
          padding: 0;

          border-radius: 12px;

          border: 1px solid
            rgba(212,175,55,0.3);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.16),
            rgba(212,175,55,0.045)
          );

          color: #f5d779;

          box-shadow:
            inset 0 1px 0
            rgba(255,255,255,0.045);

          pointer-events: none;

          transition:
            transform 0.3s ease,
            background-color 0.3s ease,
            border-color 0.3s ease,
            color 0.3s ease;
        }

        .luxury-profile-item
        .profile-item-arrow svg {
          display: block;

          width: 19px;
          height: 19px;

          flex-shrink: 0;

          pointer-events: none;
        }

        /* ======================================
           BOTTOM GOLDEN ACCENT
        ====================================== */

        .luxury-profile-item::after {
          content: "";

          position: absolute;

          bottom: 0;
          left: 16%;
          right: 16%;

          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(245,215,121,0.75),
            transparent
          );

          pointer-events: none;

          z-index: 3;
        }

        /* ======================================
           DESKTOP HOVER EFFECTS
        ====================================== */

        @media (hover: hover) and (pointer: fine) {

          a.luxury-profile-item:hover {
            transform: translateY(-4px);

            border-color:
              rgba(212,175,55,0.55);

            box-shadow:
              0 15px 35px
              rgba(0,0,0,0.42),
              0 0 20px
              rgba(212,175,55,0.1);
          }

          a.luxury-profile-item:hover
          .profile-item-image {
            transform: scale(1.045);
          }

          a.luxury-profile-item:hover
          .profile-item-arrow {
            transform: translate(2px, -2px);

            background: linear-gradient(
              135deg,
              #fff0b0,
              #e8c76a,
              #d4af37
            );

            color: #171208;

            border-color:
              rgba(255,235,170,0.7);
          }
        }

        /* ======================================
           MOBILE TOUCH FEEDBACK
        ====================================== */

        a.luxury-profile-item:active {
          border-color:
            rgba(245,215,121,0.7);
        }

        /* ======================================
           KEYBOARD ACCESSIBILITY
        ====================================== */

        a.luxury-profile-item:focus-visible {
          outline: 2px solid #f5d779;

          outline-offset: -3px;
        }

        /* ======================================
           TABLET RESPONSIVE
        ====================================== */

        @media (max-width: 1024px) {

          .luxury-profile-item {
            border-radius: 18px;
          }

          .luxury-profile-item
          .profile-item-details {
            min-height: 69px;

            padding: 15px 16px;

            gap: 10px;
          }

          .luxury-profile-item
          .profile-item-name {
            font-size: 21px;
          }

          .luxury-profile-item
          .profile-item-arrow {
            width: 34px;
            height: 34px;

            border-radius: 11px;
          }

          .luxury-profile-item
          .profile-item-arrow svg {
            width: 17px;
            height: 17px;
          }
        }

        /* ======================================
           MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 768px) {

          .luxury-profile-item {
            border-radius: 16px;
          }

          .luxury-profile-item
          .profile-item-details {
            min-height: 62px;

            padding: 13px 12px;

            gap: 8px;
          }

          .luxury-profile-item
          .profile-item-name {
            font-size: 19px;

            line-height: 1.4;

            letter-spacing: 0;
          }

          .luxury-profile-item
          .profile-item-arrow {
            width: 31px;
            height: 31px;

            border-radius: 10px;
          }

          .luxury-profile-item
          .profile-item-arrow svg {
            width: 16px;
            height: 16px;
          }
        }

        /* ======================================
           SMALL MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 480px) {

          .luxury-profile-item {
            border-radius: 14px;
          }

          .luxury-profile-item
          .profile-item-details {
            min-height: 58px;

            padding: 12px 10px;

            gap: 7px;
          }

          .luxury-profile-item
          .profile-item-name {
            font-size: 17px;

            line-height: 1.4;
          }

          .luxury-profile-item
          .profile-item-arrow {
            width: 28px;
            height: 28px;

            border-radius: 9px;
          }

          .luxury-profile-item
          .profile-item-arrow svg {
            width: 15px;
            height: 15px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE
        ====================================== */

        @media (max-width: 360px) {

          .luxury-profile-item {
            border-radius: 12px;
          }

          .luxury-profile-item
          .profile-item-details {
            min-height: 54px;

            padding: 10px 8px;

            gap: 6px;
          }

          .luxury-profile-item
          .profile-item-name {
            font-size: 16px;
          }

          .luxury-profile-item
          .profile-item-arrow {
            width: 25px;
            height: 25px;

            border-radius: 8px;
          }

          .luxury-profile-item
          .profile-item-arrow svg {
            width: 13px;
            height: 13px;
          }
        }

        /* ======================================
           SMALL CARD CONTAINER SUPPORT
        ====================================== */

        @container profileItem (max-width: 190px) {

          .luxury-profile-item
          .profile-item-details {
            padding: 11px 9px;

            gap: 6px;

            min-height: 55px;
          }

          .luxury-profile-item
          .profile-item-name {
            font-size: 16px;

            line-height: 1.35;
          }

          .luxury-profile-item
          .profile-item-arrow {
            width: 26px;
            height: 26px;

            border-radius: 8px;
          }

          .luxury-profile-item
          .profile-item-arrow svg {
            width: 14px;
            height: 14px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .luxury-profile-item,
          .luxury-profile-item *,
          .luxury-profile-item *::before,
          .luxury-profile-item *::after {
            animation: none !important;

            transition: none !important;
          }

          a.luxury-profile-item:hover,
          a.luxury-profile-item:hover
          .profile-item-image,
          a.luxury-profile-item:hover
          .profile-item-arrow {
            transform: none !important;
          }
        }

      `}</style>

      {/* ======================================
          ORIGINAL PROFILE NAVIGATION
      ====================================== */}

      {hasValidId ? (
        <Link
          to={profileURL}
          className="luxury-profile-item"
          aria-label={name}
        >
          {cardContent}
        </Link>
      ) : (
        <div className="luxury-profile-item">
          {cardContent}
        </div>
      )}
    </>
  );
};

export default ProfileItem;