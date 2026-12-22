import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const ImageGalleryaa = () => {
  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-gallery-aa {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: calc(100% - 32px);
          max-width: 1200px;
          margin: 45px auto;
          padding: 55px 50px;

          color: #ffffff;

          background: linear-gradient(
            145deg,
            #171717 0%,
            #0e0e0e 45%,
            #080808 100%
          );

          border: 1px solid rgba(212,175,55,0.23);
          border-radius: 25px;

          box-shadow:
            0 20px 60px rgba(0,0,0,0.45),
            inset 0 1px 0 rgba(255,255,255,0.04);

          transition:
            border-color 0.4s ease,
            box-shadow 0.4s ease;
        }

        .premium-gallery-aa,
        .premium-gallery-aa *,
        .premium-gallery-aa *::before,
        .premium-gallery-aa *::after {
          box-sizing: border-box;
        }

        .premium-gallery-aa:hover {
          border-color: rgba(212,175,55,0.4);

          box-shadow:
            0 25px 65px rgba(0,0,0,0.5),
            0 0 35px rgba(212,175,55,0.05);
        }

        /* Golden Ambient Background */

        .premium-gallery-aa::before {
          content: "";
          position: absolute;
          top: -300px;
          left: -250px;

          width: 700px;
          height: 700px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212,175,55,0.12),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        .premium-gallery-aa::after {
          content: "";
          position: absolute;
          bottom: -250px;
          right: -250px;

          width: 650px;
          height: 650px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212,175,55,0.09),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Golden Top Border */

        .gallery-aa-top-border {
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
            0 0 18px rgba(212,175,55,0.3);
        }

        /* Main Heading */

        .gallery-aa-main-heading {
          position: relative;

          max-width: 1050px;
          margin: 0 auto 25px;
          padding: 0;

          text-align: center;
          text-wrap: balance;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 500;
          line-height: 1.35;
          letter-spacing: -0.8px;

          color: #ffffff;
        }

        .gallery-aa-gold-text {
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

          animation: galleryAAGoldShine 6s linear infinite;
        }

        @keyframes galleryAAGoldShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Premium Golden Divider */

        .gallery-aa-divider {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 12px;
          margin: 0 auto 35px;
        }

        .gallery-aa-divider-left {
          width: 120px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .gallery-aa-divider-right {
          width: 120px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .gallery-aa-diamond {
          width: 8px;
          height: 8px;

          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 15px rgba(212,175,55,0.65);
        }

        /* Secondary Heading */

        .gallery-aa-secondary-heading {
          position: relative;

          max-width: 1050px;
          margin: 45px auto 24px;
          padding: 0 0 18px;

          color: #f5d779;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(25px, 2.8vw, 36px);
          font-weight: 500;
          line-height: 1.4;
          letter-spacing: -0.4px;

          text-wrap: balance;
          overflow-wrap: anywhere;
        }

        .gallery-aa-secondary-heading::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;

          width: 110px;
          height: 2px;

          border-radius: 10px;

          background: linear-gradient(
            90deg,
            #f5d779,
            #d4af37,
            transparent
          );

          transition: width 0.4s ease;
        }

        .gallery-aa-secondary-heading:hover::after {
          width: 190px;
        }

        /* Paragraph Typography */

        .gallery-aa-description {
          max-width: 1050px;
          margin: 0 auto 22px;
          padding: 0;

          color: #d4d4d4;

          font-size: 16px;
          font-weight: 400;
          line-height: 1.95;
          letter-spacing: 0.15px;

          text-align: left;
          text-wrap: pretty;
          overflow-wrap: anywhere;

          transition: color 0.3s ease;
        }

        .gallery-aa-description:hover {
          color: #eeeeee;
        }

        /* Premium Internal Link */

        .gallery-aa-link {
          color: #f5d779;
          font-weight: 600;

          text-decoration: underline;
          text-decoration-color: rgba(212,175,55,0.4);
          text-underline-offset: 4px;

          transition:
            color 0.3s ease,
            text-decoration-color 0.3s ease;
        }

        .gallery-aa-link:hover {
          color: #fff0b3;
          text-decoration-color: #f5d779;
        }

        .gallery-aa-link:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        /* Premium Image Gallery */

        .gallery-aa-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          align-items: start;
          gap: 24px;

          width: 100%;
          margin: 45px auto 0;
        }

        /* Image Card */

        .gallery-aa-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          min-width: 0;
          padding: 5px;

          border-radius: 22px;

          background: linear-gradient(
            145deg,
            #292929,
            #0c0c0c
          );

          border: 1px solid rgba(212,175,55,0.32);

          box-shadow:
            0 10px 30px rgba(0,0,0,0.4),
            inset 0 1px 0 rgba(255,255,255,0.04);

          transition:
            transform 0.45s ease,
            border-color 0.45s ease,
            box-shadow 0.45s ease;
        }

        .gallery-aa-card:hover {
          transform: translateY(-8px);

          border-color: #f5d779;

          box-shadow:
            0 20px 45px rgba(0,0,0,0.55),
            0 0 25px rgba(212,175,55,0.18);
        }

        /* Golden Image Shine */

        .gallery-aa-card::after {
          content: "";
          position: absolute;
          top: 0;
          left: -150%;

          width: 65%;
          height: 100%;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,230,150,0.14),
            transparent
          );

          transform: skewX(-25deg);

          transition: left 0.85s ease;
          pointer-events: none;
          z-index: 2;
        }

        .gallery-aa-card:hover::after {
          left: 160%;
        }

        /* Image Wrapper */

        .gallery-aa-image-wrapper {
          position: relative;
          overflow: hidden;

          width: 100%;
          border-radius: 16px;
        }

        .gallery-aa-image {
          display: block;
          width: 100%;
          height: auto;

          object-fit: cover;
          border-radius: 16px;

          transition:
            transform 0.7s ease,
            filter 0.5s ease;
        }

        .gallery-aa-card:hover .gallery-aa-image {
          transform: scale(1.06);
          filter: brightness(1.06);
        }

        /* Bottom Golden Border */

        .gallery-aa-bottom-border {
          width: 100%;
          height: 1px;
          margin-top: 45px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.2),
            rgba(212,175,55,0.6),
            rgba(212,175,55,0.2),
            transparent
          );
        }

        /* Tablet Responsive */

        @media (max-width: 1023px) {
          .premium-gallery-aa {
            padding: 40px 30px;
            margin: 35px auto;
          }

          .gallery-aa-main-heading {
            font-size: 38px;
          }

          .gallery-aa-secondary-heading {
            font-size: 29px;
          }

          .gallery-aa-description {
            font-size: 15px;
            line-height: 1.9;
          }

          .gallery-aa-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 767px) {
          .premium-gallery-aa {
            width: calc(100% - 24px);
            margin: 25px auto;
            padding: 30px 20px;
            border-radius: 18px;
          }

          .gallery-aa-main-heading {
            font-size: 29px;
            line-height: 1.4;
            letter-spacing: -0.5px;
            margin-bottom: 22px;
          }

          .gallery-aa-secondary-heading {
            margin-top: 32px;
            margin-bottom: 18px;
            padding-bottom: 15px;

            font-size: 24px;
            line-height: 1.4;
          }

          .gallery-aa-description {
            font-size: 15px;
            line-height: 1.85;
            margin-bottom: 18px;
            letter-spacing: 0;
          }

          .gallery-aa-divider {
            margin-bottom: 25px;
          }

          .gallery-aa-divider-left,
          .gallery-aa-divider-right {
            width: 75px;
          }

          .gallery-aa-grid {
            grid-template-columns: 1fr;
            gap: 18px;
            margin-top: 30px;
          }

          .gallery-aa-card {
            border-radius: 17px;
            padding: 4px;
          }

          .gallery-aa-image-wrapper {
            border-radius: 13px;
          }

          .gallery-aa-image {
            border-radius: 13px;
          }

          .gallery-aa-bottom-border {
            margin-top: 30px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 400px) {
          .premium-gallery-aa {
            width: calc(100% - 16px);
            padding: 24px 15px;
            border-radius: 15px;
          }

          .gallery-aa-main-heading {
            font-size: 25px;
          }

          .gallery-aa-secondary-heading {
            font-size: 22px;
          }

          .gallery-aa-description {
            font-size: 14px;
          }

          .gallery-aa-grid {
            gap: 15px;
          }
        }

        /* Reduced Motion Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .premium-gallery-aa *,
          .premium-gallery-aa *::before,
          .premium-gallery-aa *::after {
            animation: none !important;
            transition: none !important;
          }

          .gallery-aa-card:hover,
          .gallery-aa-card:hover .gallery-aa-image {
            transform: none;
          }
        }
      `}</style>

      {/* Main Premium Container */}

      <div className="premium-gallery-aa">

        {/* Golden Top Border */}

        <div
          className="gallery-aa-top-border"
          aria-hidden="true"
        ></div>

        {/* Original Main Heading */}

        <motion.h2
          className="gallery-aa-main-heading"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Hire the Best{" "}
          <span className="gallery-aa-gold-text">
            Hyderabad Escorts
          </span>{" "}
          💞 Exclusive Call Girls Services!
        </motion.h2>

        {/* Premium Golden Divider */}

        <div
          className="gallery-aa-divider"
          aria-hidden="true"
        >
          <div className="gallery-aa-divider-left"></div>

          <div className="gallery-aa-diamond"></div>

          <div className="gallery-aa-divider-right"></div>
        </div>

        {/* Original First Paragraph */}

        <motion.p
          className="gallery-aa-description"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Hiring{" "}
          <a
            href="https://www.4uescort.in/"
            className="gallery-aa-link"
          >
            Hyderabad escorts
          </a>{" "}
          is the surest way to enjoy your stay in this terrific area. While
          Hyderabad has many things to see and do, your visit will only be
          complete when you have the companionship of our hotties. These models
          are eager to help you escape boredom and enjoy unmatched fun. They bring
          you endless happiness and sexual pleasure, making your experience in
          this area the most memorable.
        </motion.p>

        {/* Original Second Paragraph */}

        <motion.p
          className="gallery-aa-description"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Once you hire our escorts in Hyderabad, they guarantee you a more
          exciting, energetic, and satisfying life. Our sexy ladies will make you
          feel rejuvenated, allowing you the freedom to explore your sexuality
          without limitations. You have no reason to spend time in this beautiful
          place bored when our babes are eager to go on an excellent romantic
          getaway with you.
        </motion.p>

        {/* Original Second Heading */}

        <motion.h2
          className="gallery-aa-secondary-heading"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          DREAM YOUR GIRLS AT Hyderabad ESCORTS SERVICE
        </motion.h2>

        {/* Original Third Paragraph */}

        <motion.p
          className="gallery-aa-description"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          These seductresses have the personalities, skills, and experience to
          help you forget your unpleasant life and frustrating routines. They can
          be your submissive listeners or loving conversationalists. Moreover,
          they can help you relax and boost your physical, sexual, and mental
          wellness. If you've been holding your sensual fantasies back, our female
          entertainers will let you get wild without fearing being judged.
        </motion.p>

        {/* Original Fourth Paragraph */}

        <motion.p
          className="gallery-aa-description"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          We bring you the best independent escort girls with all the traits you
          needs from your dream woman. They know how to seduce, impress, please,
          and satisfy gentlemen. They are fun, romantic, and experienced in
          providing long-lasting romantic fun. Their sensual services will fulfill
          your desires and make you yearn for more. Please book our companions to
          enjoy sensual pleasure like never before.
        </motion.p>

        {/* Premium Image Gallery */}

        <motion.div
          className="gallery-aa-grid"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          {/* Original Gallery Image 1 */}

          <div className="gallery-aa-card">
            <div className="gallery-aa-image-wrapper">
              <img
                src={assets.image20}
                alt="Gallery 1"
                className="gallery-aa-image"
              />
            </div>
          </div>

          {/* Original Gallery Image 2 */}

          <div className="gallery-aa-card">
            <div className="gallery-aa-image-wrapper">
              <img
                src={assets.image21}
                alt="Gallery 2"
                className="gallery-aa-image"
              />
            </div>
          </div>

          {/* Original Gallery Image 3 */}

          <div className="gallery-aa-card">
            <div className="gallery-aa-image-wrapper">
              <img
                src={assets.image22}
                alt="Gallery 3"
                className="gallery-aa-image"
              />
            </div>
          </div>

        </motion.div>

        {/* Bottom Golden Border */}

        <div
          className="gallery-aa-bottom-border"
          aria-hidden="true"
        ></div>

      </div>
    </>
  );
};

export default ImageGalleryaa;