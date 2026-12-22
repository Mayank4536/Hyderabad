import React from "react";

const ProfileCard = ({ image, name, age, rating, whatsappLink, callLink }) => {
  // Rating ko stars mein convert karna (1 se 5 stars)

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} className="profile-star-filled">
          ★
        </span>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className="profile-star-half">
          ☆
        </span>
      );
    }

    const remainingStars = 5 - Math.ceil(rating);

    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className="profile-star-empty">
          ☆
        </span>
      );
    }

    return stars;
  };

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-profile-wrapper {
          position: relative;
          width: 100%;
          min-width: 0;
          height: 100%;
          padding: 8px;

          background: transparent;

          container-type: inline-size;
        }

        .premium-profile-wrapper,
        .premium-profile-wrapper *,
        .premium-profile-wrapper *::before,
        .premium-profile-wrapper *::after {
          box-sizing: border-box;
        }

        /* Premium Profile Card */

        .premium-profile-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          display: flex;
          flex-direction: column;

          width: 100%;
          height: 100%;

          border-radius: 22px;

          background: linear-gradient(
            145deg,
            #1a1a1a 0%,
            #101010 50%,
            #080808 100%
          );

          border: 1px solid rgba(212, 175, 55, 0.32);

          box-shadow:
            0 12px 35px rgba(0, 0, 0, 0.45),
            inset 0 1px 0 rgba(255, 255, 255, 0.05);

          transition:
            transform 0.45s ease,
            border-color 0.45s ease,
            box-shadow 0.45s ease;
        }

        .premium-profile-card:hover {
          transform: translateY(-8px);

          border-color: rgba(245, 215, 121, 0.8);

          box-shadow:
            0 22px 50px rgba(0, 0, 0, 0.65),
            0 0 28px rgba(212, 175, 55, 0.15);
        }

        /* Golden Top Border */

        .premium-profile-card::before {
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

          z-index: 4;
          pointer-events: none;
        }

        /* Premium Image Container */

        .premium-profile-image-wrapper {
          position: relative;
          overflow: hidden;
          width: 100%;

          background: #151515;
        }

        /* Profile Image */

        .premium-profile-image {
          display: block;

          width: 100%;
          height: 384px;

          object-fit: cover;
          object-position: center top;

          transition:
            transform 0.75s ease,
            filter 0.5s ease;
        }

        .premium-profile-card:hover
        .premium-profile-image {
          transform: scale(1.07);
          filter: brightness(1.05);
        }

        /* Cinematic Image Overlay */

        .premium-profile-overlay {
          position: absolute;
          inset: 0;

          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.08) 0%,
            transparent 45%,
            rgba(0, 0, 0, 0.12) 75%,
            rgba(10, 10, 10, 0.85) 100%
          );

          pointer-events: none;
          z-index: 1;
        }

        /* Image Shine Animation */

        .premium-profile-image-wrapper::after {
          content: "";
          position: absolute;

          top: 0;
          left: -150%;

          width: 65%;
          height: 100%;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 235, 170, 0.14),
            transparent
          );

          transform: skewX(-25deg);

          transition: left 0.9s ease;

          pointer-events: none;
          z-index: 2;
        }

        .premium-profile-card:hover
        .premium-profile-image-wrapper::after {
          left: 160%;
        }

        /* Profile Details */

        .premium-profile-details {
          position: relative;
          flex: 1;

          display: flex;
          flex-direction: column;

          padding: 22px 20px 24px;

          background: linear-gradient(
            145deg,
            rgba(25, 25, 25, 0.98),
            rgba(8, 8, 8, 0.98)
          );
        }

        /* Name And Age */

        .premium-profile-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;

          gap: 10px;
          margin-bottom: 13px;
        }

        /* Premium Name */

        .premium-profile-name {
          min-width: 0;
          margin: 0;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 25px;
          font-weight: 600;
          line-height: 1.35;
          letter-spacing: -0.4px;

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

          animation: profileGoldShine 7s linear infinite;
        }

        @keyframes profileGoldShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Premium Age Badge */

        .premium-profile-age {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;

          margin: 0;
          padding: 7px 13px;

          color: #f5d779;

          font-size: 13px;
          font-weight: 500;
          line-height: 1.4;
          white-space: nowrap;

          border-radius: 50px;

          background: rgba(212, 175, 55, 0.09);

          border: 1px solid rgba(212, 175, 55, 0.28);

          transition:
            background-color 0.35s ease,
            border-color 0.35s ease;
        }

        .premium-profile-card:hover
        .premium-profile-age {
          background: rgba(212, 175, 55, 0.16);
          border-color: rgba(212, 175, 55, 0.5);
        }

        /* Star Rating */

        .premium-profile-rating {
          display: flex;
          align-items: center;
          gap: 5px;

          margin-bottom: 18px;
          font-size: 21px;
          line-height: 1;
        }

        .profile-star-filled {
          color: #f5c842;

          text-shadow:
            0 0 10px rgba(245, 200, 66, 0.25);

          transition: transform 0.3s ease;
        }

        .profile-star-half {
          color: #f5c842;

          transition: transform 0.3s ease;
        }

        .profile-star-empty {
          color: #6b6b6b;
        }

        .premium-profile-card:hover
        .profile-star-filled {
          transform: scale(1.08);
        }

        /* Golden Divider */

        .premium-profile-divider {
          width: 100%;
          height: 1px;
          margin-bottom: 20px;

          background: linear-gradient(
            90deg,
            rgba(212, 175, 55, 0.5),
            rgba(212, 175, 55, 0.2),
            transparent
          );
        }

        /* Action Buttons */

        .premium-profile-actions {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;

          margin-top: auto;
        }

        .premium-profile-button {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;

          min-width: 0;
          min-height: 46px;
          padding: 13px 10px;

          border-radius: 13px;

          font-size: 14px;
          font-weight: 600;
          line-height: 1.4;
          text-decoration: none;
          white-space: nowrap;

          cursor: pointer;

          transition:
            transform 0.35s ease,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
        }

        .premium-profile-button svg {
          flex-shrink: 0;

          transition: transform 0.35s ease;
        }

        .premium-profile-button:hover svg {
          transform: scale(1.12);
        }

        /* Button Shine */

        .premium-profile-button::before {
          content: "";
          position: absolute;

          top: 0;
          left: -130%;

          width: 70%;
          height: 100%;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.35),
            transparent
          );

          transform: skewX(-25deg);

          transition: left 0.7s ease;

          pointer-events: none;
          z-index: -1;
        }

        .premium-profile-button:hover::before {
          left: 150%;
        }

        /* WhatsApp Button */

        .premium-profile-whatsapp {
          color: #ffffff;

          background: linear-gradient(
            120deg,
            #116b3d,
            #15803d,
            #126b38
          );

          border: 1px solid rgba(74, 222, 128, 0.4);

          box-shadow:
            0 5px 18px rgba(34, 197, 94, 0.15);
        }

        .premium-profile-whatsapp:hover {
          transform: translateY(-3px);

          border-color: #4ade80;

          box-shadow:
            0 8px 25px rgba(34, 197, 94, 0.32);
        }

        /* Golden Call Button */

        .premium-profile-call {
          color: #111111;

          background: linear-gradient(
            120deg,
            #c99b32,
            #f5d779,
            #d4af37
          );

          border: 1px solid rgba(255, 230, 152, 0.65);

          box-shadow:
            0 5px 18px rgba(212, 175, 55, 0.2);
        }

        .premium-profile-call:hover {
          transform: translateY(-3px);

          border-color: #fff0b3;

          box-shadow:
            0 8px 25px rgba(212, 175, 55, 0.35);
        }

        .premium-profile-button:active {
          transform: scale(0.96);
        }

        .premium-profile-button:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        /* Bottom Golden Border */

        .premium-profile-bottom {
          position: absolute;
          bottom: 0;
          left: 10%;

          width: 80%;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37,
            transparent
          );

          opacity: 0.55;
          pointer-events: none;
        }

        /* Tablet Responsive */

        @media (max-width: 1024px) {
          .premium-profile-wrapper {
            padding: 6px;
          }

          .premium-profile-card {
            border-radius: 19px;
          }

          .premium-profile-image {
            height: 340px;
          }

          .premium-profile-details {
            padding: 18px 16px 20px;
          }

          .premium-profile-name {
            font-size: 23px;
          }

          .premium-profile-age {
            font-size: 12px;
            padding: 6px 11px;
          }

          .premium-profile-button {
            font-size: 13px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 768px) {
          .premium-profile-wrapper {
            padding: 5px;
          }

          .premium-profile-card {
            border-radius: 17px;
          }

          .premium-profile-image {
            height: 320px;
          }

          .premium-profile-details {
            padding: 17px 14px 18px;
          }

          .premium-profile-name {
            font-size: 22px;
          }

          .premium-profile-rating {
            font-size: 19px;
            gap: 4px;
            margin-bottom: 15px;
          }

          .premium-profile-actions {
            gap: 10px;
          }

          .premium-profile-button {
            font-size: 13px;
            padding: 12px 8px;
            border-radius: 11px;
          }
        }

        /* Small Profile Cards */

        @container (max-width: 300px) {
          .premium-profile-image {
            height: auto;
            aspect-ratio: 3 / 4;
          }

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
            font-size: 18px;
          }

          .premium-profile-actions {
            gap: 8px;
          }

          .premium-profile-button {
            font-size: 12px;
            gap: 5px;
            padding: 11px 6px;
          }

          .premium-profile-button svg {
            width: 15px;
            height: 15px;
          }
        }

        /* Extra Small Profile Cards */

        @container (max-width: 240px) {
          .premium-profile-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }

          .premium-profile-details {
            padding: 13px 10px;
          }

          .premium-profile-name {
            font-size: 18px;
          }

          .premium-profile-rating {
            font-size: 17px;
            gap: 3px;
          }

          .premium-profile-actions {
            grid-template-columns: 1fr;
            gap: 9px;
          }

          .premium-profile-button {
            width: 100%;
            min-height: 42px;
            font-size: 12px;
          }

          .premium-profile-divider {
            margin-bottom: 14px;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .premium-profile-wrapper *,
          .premium-profile-wrapper *::before,
          .premium-profile-wrapper *::after {
            animation: none !important;
            transition: none !important;
          }

          .premium-profile-card:hover,
          .premium-profile-card:hover
          .premium-profile-image,
          .premium-profile-button:hover {
            transform: none;
          }
        }
      `}</style>

      {/* Main Profile Wrapper */}

      <div className="premium-profile-wrapper">

        <div className="premium-profile-card">

          {/* Original Profile Image */}

          <div className="premium-profile-image-wrapper">

            <img
              className="premium-profile-image"
              src={image}
              alt={`${name} - Call girl in Hyderabad`}
            />

            {/* Premium Image Overlay */}

            <div
              className="premium-profile-overlay"
              aria-hidden="true"
            ></div>

          </div>

          {/* Profile Details */}

          <div className="premium-profile-details">

            {/* Name and Age */}

            <div className="premium-profile-header">

              <h2 className="premium-profile-name">
                {name}
              </h2>

              <p className="premium-profile-age">
                Age: {age}
              </p>

            </div>

            {/* Original Rating */}

            <div
              className="premium-profile-rating"
              role="img"
              aria-label={`${rating} out of 5 stars`}
            >
              {renderStars(rating)}
            </div>

            {/* Golden Divider */}

            <div
              className="premium-profile-divider"
              aria-hidden="true"
            ></div>

            {/* Action Buttons */}

            <div className="premium-profile-actions">

              {/* WhatsApp Button */}

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-profile-button premium-profile-whatsapp"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M21 11.5a9 9 0 0 1-9 9
                    9.7 9.7 0 0 1-4.3-1L3 21l1.5-4.7
                    A9 9 0 1 1 21 11.5z"
                  />

                  <path
                    d="M8.5 8c.3 3.8 3.7 7.2 7.5 7.5"
                  />

                  <path d="M8.5 8l1.5 2-1 1" />

                  <path d="M16 15.5l-2-1.5-1 1" />
                </svg>

                <span>WhatsApp</span>
              </a>

              {/* Call Now Button */}

              <a
                href={callLink}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-profile-button premium-profile-call"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2
                    19.79 19.79 0 0 1-8.63-3.07
                    19.5 19.5 0 0 1-6-6
                    19.79 19.79 0 0 1-3.07-8.67
                    A2 2 0 0 1 4.11 2h3
                    a2 2 0 0 1 2 1.72
                    12.84 12.84 0 0 0 .7 2.81
                    2 2 0 0 1-.45 2.11L8.09 9.91
                    a16 16 0 0 0 6 6l1.27-1.27
                    a2 2 0 0 1 2.11-.45
                    12.84 12.84 0 0 0 2.81.7
                    A2 2 0 0 1 22 16.92z"
                  />
                </svg>

                <span>Call Now</span>
              </a>

            </div>

          </div>

          {/* Bottom Golden Border */}

          <div
            className="premium-profile-bottom"
            aria-hidden="true"
          ></div>

        </div>

      </div>
    </>
  );
};

export default ProfileCard;