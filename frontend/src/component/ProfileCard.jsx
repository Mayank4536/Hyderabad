import React from "react";

import {
  FaWhatsapp,
  FaPhoneAlt,
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
} from "react-icons/fa";

// ==========================================
// PROFILE CARD COMPONENT
// ==========================================

const ProfileCard = ({
  image,
  name,
  age,
  rating,
  whatsappLink,
  callLink,
}) => {
  // ========================================
  // SAFE RATING CALCULATION
  // ========================================

  const numericRating = Number(rating);

  const safeRating = Number.isFinite(numericRating)
    ? Math.min(5, Math.max(0, numericRating))
    : 0;

  const displayRating =
    Math.round(safeRating * 2) / 2;

  // ========================================
  // ORIGINAL PROFILE IMAGE
  // ========================================

  const profileImage = Array.isArray(image)
    ? image[0]
    : image;

  // ========================================
  // RENDER FIVE RATING STARS
  // ========================================

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => {
      if (displayRating >= index + 1) {
        return (
          <FaStar
            key={index}
            className="profile-star-filled"
            aria-hidden="true"
          />
        );
      }

      if (displayRating >= index + 0.5) {
        return (
          <FaStarHalfAlt
            key={index}
            className="profile-star-half"
            aria-hidden="true"
          />
        );
      }

      return (
        <FaRegStar
          key={index}
          className="profile-star-empty"
          aria-hidden="true"
        />
      );
    });
  };

  return (
    <>
      <style>{`

        /* ======================================
           MAIN PROFILE WRAPPER
        ====================================== */

        .premium-profile-wrapper {
          position: relative;

          display: block;

          width: 100%;
          max-width: 100%;

          min-width: 0;

          height: 100%;

          margin: 0;
          padding: 7px;

          background: transparent;

          box-sizing: border-box;

          container-type: inline-size;
          container-name: profileCard;
        }

        .premium-profile-wrapper *,
        .premium-profile-wrapper *::before,
        .premium-profile-wrapper *::after {
          box-sizing: border-box;
        }

        /* ======================================
           PREMIUM PROFILE CARD
        ====================================== */

        .premium-profile-card {
          position: relative;

          display: flex;

          flex-direction: column;

          width: 100%;
          min-width: 0;

          height: 100%;

          margin: 0;
          padding: 0;

          overflow: hidden;

          isolation: isolate;

          border-radius: 22px;

          border: 1px solid
            rgba(212,175,55,0.24);

          background: linear-gradient(
            145deg,
            #181818 0%,
            #111111 50%,
            #090909 100%
          );

          box-shadow:
            0 10px 30px
            rgba(0,0,0,0.32),
            inset 0 1px 0
            rgba(255,255,255,0.035);

          transition:
            transform 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }

        /* ======================================
           PROFILE IMAGE WRAPPER
        ====================================== */

        .premium-profile-image-wrapper {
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
            #1e1e1e,
            #101010
          );
        }

        /* ======================================
           ORIGINAL PROFILE IMAGE
        ====================================== */

        .premium-profile-image {
          display: block;

          width: 100%;
          height: 100%;

          max-width: 100%;

          margin: 0;
          padding: 0;

          object-fit: cover;

          object-position: center top;

          border: none;

          transition:
            transform 0.4s ease;
        }

        /* ======================================
           PREMIUM IMAGE OVERLAY
        ====================================== */

        .premium-profile-overlay {
          position: absolute;

          inset: 0;

          background: linear-gradient(
            180deg,
            rgba(0,0,0,0.015) 0%,
            transparent 50%,
            rgba(0,0,0,0.12) 78%,
            rgba(12,12,12,0.75) 100%
          );

          pointer-events: none;

          z-index: 1;
        }

        /* ======================================
           IMAGE BOTTOM GOLDEN LINE
        ====================================== */

        .premium-profile-image-wrapper::after {
          content: "";

          position: absolute;

          left: 0;
          right: 0;
          bottom: 0;

          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.3),
            rgba(245,215,121,0.7),
            rgba(212,175,55,0.3),
            transparent
          );

          pointer-events: none;

          z-index: 2;
        }

        /* ======================================
           PROFILE DETAILS
        ====================================== */

        .premium-profile-details {
          position: relative;

          display: flex;

          flex-direction: column;

          flex: 1;

          width: 100%;
          min-width: 0;

          margin: 0;

          padding: 22px 20px 21px;

          background:
            radial-gradient(
              ellipse at top left,
              rgba(212,175,55,0.065),
              transparent 65%
            ),
            linear-gradient(
              145deg,
              #171717,
              #101010,
              #0b0b0b
            );
        }

        /* ======================================
           PROFILE NAME AND AGE
        ====================================== */

        .premium-profile-header {
          display: flex;

          align-items: center;
          justify-content: space-between;

          flex-wrap: wrap;

          gap: 10px;

          width: 100%;
          min-width: 0;

          margin: 0;
          padding: 0;
        }

        /* ======================================
           ORIGINAL PROFILE NAME
        ====================================== */

        .premium-profile-name {
          display: block;

          flex: 1 1 130px;

          min-width: 0;

          margin: 0;
          padding: 0;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 26px;

          font-weight: 500;

          line-height: 1.35;

          letter-spacing: -0.35px;

          text-align: left;

          overflow-wrap: break-word;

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
           PREMIUM AGE BADGE
        ====================================== */

        .premium-profile-age {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          margin: 0;

          padding: 7px 12px;

          border-radius: 50px;

          border: 1px solid
            rgba(212,175,55,0.25);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.14),
            rgba(212,175,55,0.04)
          );

          color: #f1d17a;

          font-size: 12px;

          font-weight: 600;

          line-height: 1.4;

          letter-spacing: 0.15px;

          white-space: nowrap;
        }

        /* ======================================
           PROFILE STAR RATING
        ====================================== */

        .premium-profile-rating {
          display: flex;

          align-items: center;
          justify-content: flex-start;

          gap: 5px;

          width: 100%;

          margin: 15px 0 0;

          font-size: 18px;

          line-height: 1;

          user-select: none;
        }

        .premium-profile-rating svg {
          display: block;

          width: 1em;
          height: 1em;

          flex-shrink: 0;

          pointer-events: none;
        }

        .profile-star-filled,
        .profile-star-half {
          color: #f5c84c;
        }

        .profile-star-empty {
          color: #776b4c;
        }

        /* ======================================
           PREMIUM GOLDEN DIVIDER
        ====================================== */

        .premium-profile-divider {
          position: relative;

          width: 100%;
          height: 1px;

          flex-shrink: 0;

          margin: 20px 0;

          background: linear-gradient(
            90deg,
            rgba(212,175,55,0.45),
            rgba(212,175,55,0.18),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           CONTACT BUTTONS GRID
        ====================================== */

        .premium-profile-actions {
          display: grid;

          grid-template-columns:
            repeat(2, minmax(0, 1fr));

          align-items: stretch;

          gap: 11px;

          width: 100%;
          min-width: 0;

          margin-top: auto;
          padding: 0;
        }

        /* ======================================
           COMMON BUTTON DESIGN
        ====================================== */

        .premium-profile-button {
          position: relative;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 8px;

          width: 100%;
          min-width: 0;

          min-height: 48px;

          margin: 0;

          padding: 13px 10px;

          border-radius: 13px;

          border: 1px solid transparent;

          font-family: inherit;

          font-size: 14px;

          font-weight: 600;

          line-height: 1.4;

          letter-spacing: 0.1px;

          text-align: center;
          text-decoration: none;

          white-space: nowrap;

          cursor: pointer;

          touch-action: manipulation;

          -webkit-tap-highlight-color:
            transparent;

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease,
            background-color 0.25s ease;
        }

        .premium-profile-button svg {
          display: block;

          width: 18px;
          height: 18px;

          flex-shrink: 0;

          pointer-events: none;
        }

        .premium-profile-button span {
          pointer-events: none;
        }

        /* ======================================
           WHATSAPP BUTTON
        ====================================== */

        .premium-profile-whatsapp {
          background: linear-gradient(
            135deg,
            #08783f 0%,
            #10974d 50%,
            #08783f 100%
          );

          color: #ffffff;

          border-color:
            rgba(75,255,155,0.28);

          box-shadow:
            0 5px 16px
            rgba(16,185,91,0.14),
            inset 0 1px 0
            rgba(255,255,255,0.12);
        }

        .premium-profile-whatsapp svg {
          width: 20px;
          height: 20px;
        }

        /* ======================================
           CALL NOW BUTTON
        ====================================== */

        .premium-profile-call {
          background: linear-gradient(
            120deg,
            #c39a32 0%,
            #f5d779 35%,
            #f8df91 60%,
            #d4af37 100%
          );

          color: #171208;

          border-color:
            rgba(255,235,170,0.55);

          box-shadow:
            0 5px 16px
            rgba(212,175,55,0.16),
            inset 0 1px 0
            rgba(255,255,255,0.27);
        }

        .premium-profile-call svg {
          width: 16px;
          height: 16px;
        }

        /* ======================================
           DESKTOP HOVER EFFECTS
        ====================================== */

        @media (hover: hover) and (pointer: fine) {

          .premium-profile-card:hover {
            transform: translateY(-4px);

            border-color:
              rgba(212,175,55,0.55);

            box-shadow:
              0 15px 35px
              rgba(0,0,0,0.45),
              0 0 20px
              rgba(212,175,55,0.09);
          }

          .premium-profile-card:hover
          .premium-profile-image {
            transform: scale(1.035);
          }

          .premium-profile-whatsapp:hover {
            transform: translateY(-2px);

            color: #ffffff;

            background: linear-gradient(
              135deg,
              #086e39,
              #0b8544,
              #086e39
            );

            box-shadow:
              0 8px 22px
              rgba(16,185,91,0.25);
          }

          .premium-profile-call:hover {
            transform: translateY(-2px);

            color: #080808;

            background: linear-gradient(
              120deg,
              #d4af37,
              #fff0b0,
              #f5d779
            );

            box-shadow:
              0 8px 22px
              rgba(212,175,55,0.28);
          }
        }

        /* ======================================
           BUTTON CLICK EFFECT
        ====================================== */

        .premium-profile-button:active {
          transform: scale(0.97);
        }

        /* ======================================
           KEYBOARD ACCESSIBILITY
        ====================================== */

        .premium-profile-button:focus-visible {
          outline: 2px solid #f5d779;

          outline-offset: 3px;
        }

        /* ======================================
           BOTTOM GOLDEN BORDER
        ====================================== */

        .premium-profile-bottom {
          position: absolute;

          bottom: 0;
          left: 15%;
          right: 15%;

          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(245,215,121,0.7),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           TABLET RESPONSIVE
        ====================================== */

        @media (max-width: 1024px) {

          .premium-profile-wrapper {
            padding: 5px;
          }

          .premium-profile-card {
            border-radius: 19px;
          }

          .premium-profile-details {
            padding: 19px 16px;
          }

          .premium-profile-name {
            font-size: 23px;
          }

          .premium-profile-age {
            font-size: 12px;

            padding: 6px 10px;
          }

          .premium-profile-rating {
            font-size: 17px;
          }

          .premium-profile-actions {
            gap: 9px;
          }

          .premium-profile-button {
            min-height: 46px;

            padding: 12px 8px;

            font-size: 13px;

            border-radius: 12px;
          }
        }

        /* ======================================
           MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 768px) {

          .premium-profile-wrapper {
            padding: 4px;
          }

          .premium-profile-card {
            border-radius: 17px;
          }

          .premium-profile-details {
            padding: 17px 14px;
          }

          .premium-profile-header {
            gap: 8px;
          }

          .premium-profile-name {
            font-size: 22px;
          }

          .premium-profile-age {
            padding: 6px 10px;

            font-size: 11px;
          }

          .premium-profile-rating {
            margin-top: 13px;

            font-size: 17px;

            gap: 4px;
          }

          .premium-profile-divider {
            margin: 17px 0;
          }

          .premium-profile-button {
            min-height: 45px;

            padding: 12px 8px;

            font-size: 13px;

            border-radius: 11px;
          }
        }

        /* ======================================
           SMALL PROFILE CARDS
        ====================================== */

        @container profileCard (max-width: 300px) {

          .premium-profile-details {
            padding: 15px 12px;
          }

          .premium-profile-name {
            font-size: 20px;
          }

          .premium-profile-age {
            padding: 5px 9px;

            font-size: 11px;
          }

          .premium-profile-rating {
            font-size: 16px;

            gap: 4px;
          }

          .premium-profile-actions {
            gap: 8px;
          }

          .premium-profile-button {
            min-height: 44px;

            font-size: 12px;

            gap: 5px;

            padding: 11px 6px;
          }

          .premium-profile-button svg {
            width: 15px;
            height: 15px;
          }
        }

        /* ======================================
           EXTRA SMALL PROFILE CARDS
        ====================================== */

        @container profileCard (max-width: 250px) {

          .premium-profile-header {
            flex-direction: column;

            align-items: flex-start;

            gap: 8px;
          }

          .premium-profile-name {
            flex: none;

            width: 100%;

            font-size: 19px;

            line-height: 1.4;
          }

          .premium-profile-details {
            padding: 13px 11px;
          }

          .premium-profile-age {
            padding: 5px 9px;

            font-size: 11px;
          }

          .premium-profile-rating {
            font-size: 16px;

            gap: 3px;

            margin-top: 12px;
          }

          .premium-profile-divider {
            margin: 15px 0;
          }

          .premium-profile-actions {
            grid-template-columns: 1fr;

            gap: 9px;
          }

          .premium-profile-button {
            width: 100%;

            min-height: 44px;

            font-size: 13px;

            border-radius: 10px;
          }

          .premium-profile-button svg {
            width: 16px;
            height: 16px;
          }
        }

        /* ======================================
           VERY SMALL PROFILE CARDS
        ====================================== */

        @container profileCard (max-width: 180px) {

          .premium-profile-card {
            border-radius: 14px;
          }

          .premium-profile-details {
            padding: 12px 9px;
          }

          .premium-profile-name {
            font-size: 17px;
          }

          .premium-profile-age {
            font-size: 11px;

            padding: 5px 8px;
          }

          .premium-profile-rating {
            font-size: 14px;

            gap: 3px;
          }

          .premium-profile-actions {
            gap: 8px;
          }

          .premium-profile-button {
            font-size: 12px;

            padding: 10px 5px;
          }

          .premium-profile-button svg {
            width: 14px;
            height: 14px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .premium-profile-wrapper *,
          .premium-profile-wrapper *::before,
          .premium-profile-wrapper *::after {
            animation: none !important;

            transition: none !important;
          }

          .premium-profile-card:hover,
          .premium-profile-button:hover,
          .premium-profile-button:active,
          .premium-profile-card:hover
          .premium-profile-image {
            transform: none !important;
          }
        }

      `}</style>

      {/* ======================================
          MAIN PROFILE WRAPPER
      ====================================== */}

      <div className="premium-profile-wrapper">

        <article className="premium-profile-card">

          {/* ==================================
              ORIGINAL PROFILE IMAGE
          ================================== */}

          <div className="premium-profile-image-wrapper">

            {profileImage && (
              <img
                src={profileImage}
                alt={`${name} - Call girl in Hyderabad`}
                className="premium-profile-image"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            )}

            {/* Premium Image Overlay */}

            <div
              className="premium-profile-overlay"
              aria-hidden="true"
            />

          </div>

          {/* ==================================
              ORIGINAL PROFILE DETAILS
          ================================== */}

          <div className="premium-profile-details">

            {/* Profile Name and Age */}

            <div className="premium-profile-header">

              <h2 className="premium-profile-name">
                {name}
              </h2>

              <p className="premium-profile-age">
                Age: {age}
              </p>

            </div>

            {/* =================================
                PROFILE RATING
            ================================= */}

            <div
              className="premium-profile-rating"
              role="img"
              aria-label={`${safeRating} out of 5 stars`}
            >
              {renderStars()}
            </div>

            {/* Golden Divider */}

            <div
              className="premium-profile-divider"
              aria-hidden="true"
            />

            {/* =================================
                ORIGINAL ACTION BUTTONS
            ================================= */}

            <div className="premium-profile-actions">

              {/* WhatsApp Button */}

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-profile-button premium-profile-whatsapp"
                aria-label={`WhatsApp ${name}`}
              >
                <FaWhatsapp
                  size={20}
                  aria-hidden="true"
                />

                <span>WhatsApp</span>
              </a>

              {/* Call Now Button */}

              <a
                href={callLink}
                className="premium-profile-button premium-profile-call"
                aria-label={`Call ${name}`}
              >
                <FaPhoneAlt
                  size={16}
                  aria-hidden="true"
                />

                <span>Call Now</span>
              </a>

            </div>

          </div>

          {/* Bottom Golden Border */}

          <div
            className="premium-profile-bottom"
            aria-hidden="true"
          />

        </article>

      </div>
    </>
  );
};

export default ProfileCard;