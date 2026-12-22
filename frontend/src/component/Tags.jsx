import React from "react";

const TagsSection = () => {
  const tags = [
    { text: "hyderabad escort service", href: "https://www.4uescort.in/" },
    { text: "hyderabad escorts service", href: "https://www.4uescort.in/" },
    { text: "hyderabad escorts", href: "https://www.4uescort.in/" },
    { text: "hyderabad escort", href: "https://www.4uescort.in/" },
    { text: "sex service hyd", href: "https://www.4uescort.in/" },
    { text: "hyd escort", href: "https://www.4uescort.in/" },
    { text: "escorts in hyderabad", href: "https://www.4uescort.in/" },
    { text: "escorts service in hyderabad", href: "https://www.4uescort.in/" },
    { text: "escort service hyderabad", href: "https://www.4uescort.in/" },
    { text: "escort services in hyderabad", href: "https://www.4uescort.in/" },
    { text: "hyderabad sex services", href: "https://www.4uescort.in/" },
    { text: "escort girls in hyderabad", href: "https://www.4uescort.in/" },
    { text: "hyd escorts", href: "https://www.4uescort.in/" },
    { text: "female escorts in hyderabad", href: "https://www.4uescort.in/" },
    { text: "hyderabad escorts agency", href: "https://www.4uescort.in/" },
    { text: "hyderabad sex girl number", href: "https://www.4uescort.in/" },
    { text: "college girl escorts hyderabad", href: "https://www.4uescort.in/" },
    { text: "housewife Call Girls in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "paid sex in hyderabad", href: "https://www.4uescort.in/" },
    { text: "call girls and escorts services in hyderabad", href: "https://www.4uescort.in/" },
    { text: "sex workers in hyd", href: "https://www.4uescort.in/" },
    { text: "model Call Girls in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "Hyderabad call Girls services", href: "https://www.4uescort.in/" },
    { text: "sex service hyderabad", href: "https://www.4uescort.in/" },
    { text: "Russian Call Girls in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "call girls near me", href: "https://www.4uescort.in/" },
    { text: "Hyderabad Call Girls", href: "https://www.4uescort.in/" },
    { text: "royal Call Girls in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "Hyderabadindependent Call Girls", href: "https://www.4uescort.in/" },
    { text: "cheap Hyderabad Call Girls", href: "https://www.4uescort.in/" },
    { text: "independent Hyderabad Call Girls", href: "https://www.4uescort.in/" },
    { text: "foreign Call Girls in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "cheap female Call Girls in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "royal call Girls Hyderabad", href: "https://www.4uescort.in/" },
    { text: "hotel Call girls in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "female Call girl Hyderabad", href: "https://www.4uescort.in/" },
    { text: "sex Call girls in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "Call Girl service near me", href: "https://www.4uescort.in/" },
    { text: "call girls", href: "https://www.4uescort.in/" },
    { text: "russian call girls in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "independednt Call girls in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "cheap Call Girls in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "model Call Girls Hyderabad", href: "https://www.4uescort.in/" },
    { text: "Call Girls service in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "Call Girls Hyderabad", href: "https://www.4uescort.in/" },
    { text: "female Call Girls Hyderabad", href: "https://www.4uescort.in/" },
    { text: "Call Girls services in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "hyderabadVIP Call Girls", href: "https://www.4uescort.in/" },
    { text: "call girl near me", href: "https://www.4uescort.in/" },
    { text: "Hyderabadsex", href: "https://www.4uescort.in/" },
    { text: "Hyderabadcall girl number", href: "https://www.4uescort.in/" },
    { text: "independent Call Girls Hyderabad", href: "https://www.4uescort.in/" },
    { text: "cheap Call Girls Hyderabad", href: "https://www.4uescort.in/" },
    { text: "girls Call Girl Hyderabad", href: "https://www.4uescort.in/" },
    { text: "call girls Call Girls service in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "Call Girls service in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "independent call girls", href: "https://www.4uescort.in/" },
    { text: "call girls service in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "VIP Call girls in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "Hyderabadmodel Call Girls", href: "https://www.4uescort.in/" },
    { text: "female Call Girls of Hyderabad", href: "https://www.4uescort.in/" },
    { text: "Hyderabad Call Girl agency", href: "https://www.4uescort.in/" },
    { text: "Hyderabad Call Girl service", href: "https://www.4uescort.in/" },
    { text: "call girls Call Girl service in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "HyderabadRussian Call Girls", href: "https://www.4uescort.in/" },
    { text: "Hyderabadi sex video", href: "https://www.4uescort.in/" },
    { text: "call girl number", href: "https://www.4uescort.in/" },
    { text: "call girls Hyderabad", href: "https://www.4uescort.in/" },
    { text: "Hyderabad Call Girls agency", href: "https://www.4uescort.in/" },
    { text: "call girls Call Girl service in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "Hyderabad sex", href: "https://www.4uescort.in/" },
    { text: "call girl contact number", href: "https://www.4uescort.in/" },
    { text: "sexy Call girls call girls in Hyderabad", href: "https://www.4uescort.in/" },
    { text: "hyderabad Call girls", href: "https://www.4uescort.in/" },
    { text: "Call girl list Hyderabad", href: "https://www.4uescort.in/" },
    { text: "best Call girls in Hyderabad", href: "https://www.4uescort.in/" },
  ];

  // Original Slug Function

  const createSlug = (text) => {
    return text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "");
  };

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-tags-section {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          padding: 65px 20px;

          background: linear-gradient(
            180deg,
            #050505 0%,
            #0e0e0e 50%,
            #050505 100%
          );
        }

        .premium-tags-section,
        .premium-tags-section *,
        .premium-tags-section *::before,
        .premium-tags-section *::after {
          box-sizing: border-box;
        }

        /* Golden Background Glow */

        .premium-tags-section::before {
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

        .premium-tags-section::after {
          content: "";
          position: absolute;
          bottom: -250px;
          right: -250px;

          width: 650px;
          height: 650px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.08),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Main Premium Container */

        .premium-tags-container {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          max-width: 1250px;

          margin: 0 auto;
          padding: 45px 40px;

          border-radius: 24px;

          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.055),
            rgba(255, 255, 255, 0.015)
          );

          border: 1px solid rgba(212, 175, 55, 0.22);

          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);

          box-shadow:
            0 18px 50px rgba(0, 0, 0, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);
        }

        /* Golden Top Border */

        .premium-tags-container::before {
          content: "";
          position: absolute;
          top: 0;
          left: 50%;

          transform: translateX(-50%);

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

          box-shadow:
            0 0 20px rgba(212, 175, 55, 0.25);

          pointer-events: none;
        }

        /* Premium Heading */

        .premium-tags-header {
          display: flex;
          align-items: center;
          gap: 20px;

          margin-bottom: 35px;
        }

        .premium-tags-heading {
          display: inline-flex;
          align-items: center;
          gap: 14px;

          margin: 0;
          flex-shrink: 0;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 38px;
          font-weight: 500;
          line-height: 1.3;

          color: #ffffff;
        }

        /* Golden Heading Icon */

        .premium-tags-icon {
          display: flex;
          align-items: center;
          justify-content: center;

          width: 48px;
          height: 48px;

          border-radius: 14px;

          color: #f5d779;
          font-size: 25px;

          background: linear-gradient(
            135deg,
            rgba(212, 175, 55, 0.18),
            rgba(212, 175, 55, 0.04)
          );

          border: 1px solid rgba(212, 175, 55, 0.3);

          box-shadow:
            0 4px 15px rgba(212, 175, 55, 0.08);
        }

        /* Gradient Heading Text */

        .premium-tags-title {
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

          animation: premiumTagsShine 7s linear infinite;
        }

        @keyframes premiumTagsShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Decorative Heading Divider */

        .premium-tags-heading-line {
          flex: 1;
          height: 1px;

          background: linear-gradient(
            90deg,
            rgba(212, 175, 55, 0.65),
            rgba(212, 175, 55, 0.2),
            transparent
          );
        }

        /* Tags Layout */

        .premium-tags-list {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          flex-wrap: wrap;

          gap: 12px;
          width: 100%;
        }

        /* Individual Premium Tag */

        .premium-tag-item {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;

          max-width: 100%;
          min-height: 44px;

          padding: 11px 18px;
          border-radius: 50px;

          color: #e5d5ae;

          font-size: 14px;
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: 0.15px;

          text-decoration: none;
          overflow-wrap: anywhere;

          background: linear-gradient(
            135deg,
            rgba(212, 175, 55, 0.09),
            rgba(255, 255, 255, 0.025)
          );

          border: 1px solid rgba(212, 175, 55, 0.25);

          box-shadow:
            0 4px 12px rgba(0, 0, 0, 0.15),
            inset 0 1px 0 rgba(255, 255, 255, 0.025);

          transition:
            transform 0.35s ease,
            color 0.35s ease,
            border-color 0.35s ease,
            box-shadow 0.35s ease,
            background-color 0.35s ease;
        }

        /* Premium Tag Hover */

        .premium-tag-item:hover {
          transform: translateY(-3px);

          color: #111111;

          background: linear-gradient(
            120deg,
            #d4af37,
            #f5d779,
            #c99b32
          );

          border-color: #f5d779;

          box-shadow:
            0 8px 22px rgba(212, 175, 55, 0.22),
            0 0 15px rgba(212, 175, 55, 0.09);
        }

        .premium-tag-item:active {
          transform: scale(0.97);
        }

        .premium-tag-item:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        /* Golden Shine Animation */

        .premium-tag-item::before {
          content: "";
          position: absolute;

          top: 0;
          left: -140%;

          width: 65%;
          height: 100%;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.35),
            transparent
          );

          transform: skewX(-25deg);

          transition: left 0.75s ease;

          pointer-events: none;
          z-index: -1;
        }

        .premium-tag-item:hover::before {
          left: 150%;
        }

        /* Hashtag Icon */

        .premium-tag-hash {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          color: #d4af37;
          font-size: 16px;
          font-weight: 600;

          transition:
            color 0.3s ease,
            transform 0.3s ease;
        }

        .premium-tag-item:hover .premium-tag-hash {
          color: #111111;
          transform: scale(1.12);
        }

        /* Tag Text */

        .premium-tag-text {
          min-width: 0;
          overflow-wrap: anywhere;
        }

        /* Bottom Decorative Border */

        .premium-tags-bottom {
          width: 100%;
          height: 1px;

          margin-top: 40px;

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

        @media (max-width: 1024px) {
          .premium-tags-section {
            padding: 50px 18px;
          }

          .premium-tags-container {
            padding: 35px 28px;
          }

          .premium-tags-heading {
            font-size: 34px;
          }

          .premium-tags-list {
            gap: 11px;
          }

          .premium-tag-item {
            padding: 10px 16px;
            font-size: 14px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 767px) {
          .premium-tags-section {
            padding: 38px 12px;
          }

          .premium-tags-container {
            padding: 26px 16px;
            border-radius: 18px;
          }

          .premium-tags-header {
            justify-content: center;
            margin-bottom: 28px;
          }

          .premium-tags-heading {
            font-size: 30px;
            gap: 12px;
          }

          .premium-tags-icon {
            width: 42px;
            height: 42px;
            border-radius: 12px;
            font-size: 22px;
          }

          .premium-tags-heading-line {
            display: none;
          }

          .premium-tags-list {
            justify-content: center;
            gap: 10px;
          }

          .premium-tag-item {
            padding: 10px 14px;

            font-size: 13px;
            line-height: 1.5;
            letter-spacing: 0;

            gap: 7px;
            text-align: center;
          }

          .premium-tag-hash {
            font-size: 14px;
          }

          .premium-tags-bottom {
            margin-top: 30px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 400px) {
          .premium-tags-section {
            padding: 30px 8px;
          }

          .premium-tags-container {
            padding: 22px 12px;
            border-radius: 15px;
          }

          .premium-tags-heading {
            font-size: 27px;
          }

          .premium-tags-list {
            gap: 8px;
          }

          .premium-tag-item {
            padding: 9px 12px;
            font-size: 12px;
            gap: 6px;
          }
        }

        /* Reduced Motion Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .premium-tags-section *,
          .premium-tags-section *::before,
          .premium-tags-section *::after {
            animation: none !important;
            transition: none !important;
          }

          .premium-tag-item:hover,
          .premium-tag-item:active {
            transform: none;
          }
        }
      `}</style>

      {/* Main Tags Section */}

      <section
        className="premium-tags-section"
        aria-labelledby="premium-tags-heading"
      >
        <div className="premium-tags-container">

          {/* Original Heading */}

          <div className="premium-tags-header">

            <h3
              id="premium-tags-heading"
              className="premium-tags-heading"
            >
              <span
                className="premium-tags-icon"
                aria-hidden="true"
              >
                ⇛
              </span>

              <span className="premium-tags-title">
                Tags
              </span>
            </h3>

            <div
              className="premium-tags-heading-line"
              aria-hidden="true"
            ></div>

          </div>

          {/* Original Tags Mapping */}

          <div className="premium-tags-list">

            {tags.map((tag, index) => (
              <a
                key={index}
                href={tag.href || `/${createSlug(tag.text)}`}
                className="premium-tag-item"
                rel="nofollow"
              >
                {/* Decorative Hashtag */}

                <span
                  className="premium-tag-hash"
                  aria-hidden="true"
                >
                  #
                </span>

                {/* Original Tag Text */}

                <span className="premium-tag-text">
                  {tag.text.charAt(0).toUpperCase() + tag.text.slice(1)}
                </span>
              </a>
            ))}

          </div>

          {/* Premium Bottom Border */}

          <div
            className="premium-tags-bottom"
            aria-hidden="true"
          ></div>

        </div>
      </section>
    </>
  );
};

export default TagsSection;