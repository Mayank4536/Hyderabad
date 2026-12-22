import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const ResponsiveContent = () => {
  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-responsive-content {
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

        .premium-responsive-content,
        .premium-responsive-content *,
        .premium-responsive-content *::before,
        .premium-responsive-content *::after {
          box-sizing: border-box;
        }

        .premium-responsive-content:hover {
          border-color: rgba(212,175,55,0.38);

          box-shadow:
            0 25px 65px rgba(0,0,0,0.5),
            0 0 35px rgba(212,175,55,0.04);
        }

        /* Golden Ambient Background */

        .premium-responsive-content::before {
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

        .premium-responsive-content::after {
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

        .responsive-golden-border {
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

        .responsive-main-heading {
          position: relative;

          max-width: 1050px;
          margin: 0 auto 30px;
          padding: 0;

          text-align: center;
          text-wrap: balance;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 500;
          line-height: 1.3;
          letter-spacing: -0.8px;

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

          animation: responsiveGoldShine 7s linear infinite;
        }

        @keyframes responsiveGoldShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Premium Golden Divider */

        .responsive-premium-divider {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 12px;
          margin: 0 auto 35px;
        }

        .responsive-divider-left {
          width: 120px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .responsive-divider-right {
          width: 120px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .responsive-divider-diamond {
          width: 8px;
          height: 8px;

          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 15px rgba(212,175,55,0.6);
        }

        /* Secondary Headings */

        .responsive-section-heading {
          position: relative;

          max-width: 1050px;
          margin: 45px auto 22px;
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

        .responsive-section-heading::after {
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

        .responsive-section-heading:hover::after {
          width: 180px;
        }

        /* Paragraph Typography */

        .responsive-description {
          max-width: 1050px;
          margin: 0 auto 22px;
          padding: 0;

          color: #d4d4d4;

          font-size: 16px;
          font-weight: 400;
          line-height: 1.95;
          letter-spacing: 0.15px;

          text-align: left;
          overflow-wrap: anywhere;
          text-wrap: pretty;

          transition: color 0.3s ease;
        }

        .responsive-description:hover {
          color: #eeeeee;
        }

        /* Premium Links */

        .responsive-premium-link {
          color: #f5d779;
          font-weight: 600;

          text-decoration: underline;
          text-decoration-color: rgba(212,175,55,0.4);
          text-underline-offset: 4px;

          transition:
            color 0.3s ease,
            text-decoration-color 0.3s ease;
        }

        .responsive-premium-link:hover {
          color: #fff0b3;
          text-decoration-color: #f5d779;
        }

        .responsive-premium-link:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        /* Premium Gallery */

        .responsive-premium-gallery {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;

          width: 100%;
          margin: 45px auto;
        }

        /* Gallery Image Card */

        .responsive-image-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          min-width: 0;
          padding: 5px;

          border-radius: 20px;

          background: linear-gradient(
            145deg,
            #242424,
            #0c0c0c
          );

          border: 1px solid rgba(212,175,55,0.3);

          box-shadow:
            0 10px 30px rgba(0,0,0,0.4);

          transition:
            transform 0.45s ease,
            border-color 0.45s ease,
            box-shadow 0.45s ease;
        }

        .responsive-image-card:hover {
          transform: translateY(-8px);

          border-color: #f5d779;

          box-shadow:
            0 20px 45px rgba(0,0,0,0.55),
            0 0 25px rgba(212,175,55,0.15);
        }

        /* Gallery Shine Effect */

        .responsive-image-card::after {
          content: "";
          position: absolute;
          top: 0;
          left: -150%;

          width: 65%;
          height: 100%;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,230,150,0.13),
            transparent
          );

          transform: skewX(-25deg);

          transition: left 0.85s ease;
          pointer-events: none;
          z-index: 2;
        }

        .responsive-image-card:hover::after {
          left: 160%;
        }

        /* Image Wrapper */

        .responsive-image-wrapper {
          position: relative;
          overflow: hidden;

          width: 100%;
          border-radius: 15px;
        }

        .responsive-gallery-image {
          display: block;

          width: 100%;
          height: auto;
          object-fit: cover;

          border-radius: 15px;

          transition:
            transform 0.7s ease,
            filter 0.5s ease;
        }

        .responsive-image-card:hover
        .responsive-gallery-image {
          transform: scale(1.06);
          filter: brightness(1.06);
        }

        /* Bottom Decorative Border */

        .responsive-bottom-border {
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
          .premium-responsive-content {
            padding: 40px 30px;
            margin: 35px auto;
          }

          .responsive-main-heading {
            font-size: 38px;
          }

          .responsive-section-heading {
            font-size: 29px;
          }

          .responsive-description {
            font-size: 15px;
            line-height: 1.9;
          }

          .responsive-premium-gallery {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 767px) {
          .premium-responsive-content {
            width: calc(100% - 24px);
            margin: 25px auto;
            padding: 30px 20px;
            border-radius: 18px;
          }

          .responsive-main-heading {
            font-size: 29px;
            line-height: 1.4;
            letter-spacing: -0.5px;
            margin-bottom: 22px;
          }

          .responsive-section-heading {
            margin-top: 32px;
            margin-bottom: 18px;
            padding-bottom: 15px;

            font-size: 24px;
            line-height: 1.4;
          }

          .responsive-description {
            font-size: 15px;
            line-height: 1.85;
            margin-bottom: 18px;
            letter-spacing: 0;
          }

          .responsive-premium-divider {
            margin-bottom: 25px;
          }

          .responsive-divider-left,
          .responsive-divider-right {
            width: 75px;
          }

          .responsive-premium-gallery {
            grid-template-columns: 1fr;
            gap: 18px;
            margin: 30px auto;
          }

          .responsive-image-card {
            border-radius: 16px;
            padding: 4px;
          }

          .responsive-image-wrapper {
            border-radius: 12px;
          }

          .responsive-gallery-image {
            border-radius: 12px;
          }

          .responsive-bottom-border {
            margin-top: 30px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 400px) {
          .premium-responsive-content {
            width: calc(100% - 16px);
            padding: 24px 15px;
            border-radius: 15px;
          }

          .responsive-main-heading {
            font-size: 25px;
          }

          .responsive-section-heading {
            font-size: 22px;
          }

          .responsive-description {
            font-size: 14px;
          }

          .responsive-premium-gallery {
            gap: 15px;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .premium-responsive-content *,
          .premium-responsive-content *::before,
          .premium-responsive-content *::after {
            animation: none !important;
            transition: none !important;
          }

          .responsive-image-card:hover,
          .responsive-image-card:hover
          .responsive-gallery-image {
            transform: none;
          }
        }
      `}</style>

      {/* Main Content */}

      <div className="premium-responsive-content">

        {/* Golden Top Border */}

        <div
          className="responsive-golden-border"
          aria-hidden="true"
        ></div>

        {/* Original Main Heading */}

        <motion.h2
          className="responsive-main-heading"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Our Female Escorts in Hyderabad Will Fulfill All Your Fantasies
        </motion.h2>

        {/* Premium Golden Divider */}

        <div
          className="responsive-premium-divider"
          aria-hidden="true"
        >
          <div className="responsive-divider-left"></div>

          <div className="responsive-divider-diamond"></div>

          <div className="responsive-divider-right"></div>
        </div>

        {/* Original First Paragraph */}

        <motion.p
          className="responsive-description"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Some men have women who don't please their sensual desires due to social
          or religious inhibitions. Therefore, they have never fulfilled their
          fantasies with their women because they fear others will judge them
          wrongly if they request them to do so. Our escorts are eager to fulfill
          all your fantasies. They love having sensual fun with their clients.
          These companions are the most adventurous, understanding, and easy-going
          women. Moreover, they are open-minded and yearn to have fun as you want.
        </motion.p>

        {/* Original Second Paragraph */}

        <motion.p
          className="responsive-description"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Hiring our companions is the best way to fulfill all your fetishes or
          sensual fantasies. They will help you explore and enjoy your sexuality
          to the fullest. The temptresses you book will gladly try different
          things to ensure your satisfaction. Your encounter with them will be
          your most memorable sensual adventure, and nobody will judge you.
        </motion.p>

        {/* Original Third Paragraph */}

        <motion.p
          className="responsive-description"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Hanging out with our courtesans is the best way to explore your
          sexuality and experience sensual pleasure beyond your imagination. They
          will fulfill your manly desires and make you yearn to meet them again.
          So, stop holding back your fantasies because you're unlucky to find a
          woman in your circle ready to help you fulfill them. Instead, contact us
          to hire the best Hyderabad escorts for all your erotic needs.
        </motion.p>

        {/* Premium Image Gallery */}

        <div className="responsive-premium-gallery">

          {/* Original Image 1 */}

          <div className="responsive-image-card">
            <div className="responsive-image-wrapper">
              <img
                src={assets.image23}
                alt="Gallery 1"
                className="responsive-gallery-image"
              />
            </div>
          </div>

          {/* Original Image 2 */}

          <div className="responsive-image-card">
            <div className="responsive-image-wrapper">
              <img
                src={assets.image26}
                alt="Gallery 2"
                className="responsive-gallery-image"
              />
            </div>
          </div>

          {/* Original Image 3 */}

          <div className="responsive-image-card">
            <div className="responsive-image-wrapper">
              <img
                src={assets.image25}
                alt="Gallery 3"
                className="responsive-gallery-image"
              />
            </div>
          </div>

        </div>

        {/* Original Second Heading */}

        <motion.h2
          className="responsive-section-heading"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          WHY CHOOSE OUR Hyderabad CALL GIRLS?
        </motion.h2>

        <motion.p
          className="responsive-description"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Maybe you’ve seen many agencies purporting to have the best escort in
          Hyderabad. You may wonder what makes our courtesans the best in town.{" "}
          <a
            href="https://www.4uescort.in/"
            className="responsive-premium-link"
          >
            4uescort
          </a>
          , we prioritize client satisfaction. Therefore, we bring you the most
          qualified college girls to cater to all your needs. Besides hand-picking
          our companions based on their beauty and personality, we train them to
          ensure they provide the best services to our clients. Here's why you
          should choose our escorts.
        </motion.p>

        {/* Original Third Heading */}

        <motion.h2
          className="responsive-section-heading"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Professionalism Women Offering Escort Services
        </motion.h2>

        <motion.p
          className="responsive-description"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          You may need a beautiful call girl to accompany you to a corporate or
          family event. Maybe you're a high-profile or VIP person whose public
          appearance means a lot. Since we know this, we bring you highly
          professional{" "}
          <a
            href="https://www.4uescort.in/"
            className="responsive-premium-link"
          >
            VIP escorts in Hyderabad
          </a>
          . Our courtesans are gorgeous, presentable, and professional. They know
          how to dress and behave on every occasion to help the client make a
          fantastic impression. So, if you need a professional companion to
          accompany you to any event, book our models.
        </motion.p>

        {/* Original Fourth Heading */}

        <motion.h2
          className="responsive-section-heading"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          EMOTIONAL SUPPORT AND FRIENDSHIP- SAFE AND SECURE SERVICE AVAILABLE
        </motion.h2>

        <motion.p
          className="responsive-description"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Most men like professionals escorts for emotional support. Our models
          create an engaging and warm atmosphere. Even if you're going through a
          divorce or need a beautiful woman to encourage you after a breakup, our
          temptresses will provide all the support you desire. Moreover, they can
          be your companions when traveling or relaxing in town. Their meaningful,
          intellectual conversations will make you forget all your worries and
          indulge in your enjoyment and exploration of the city. With these
          models, you'll never endure boredom or loneliness.
        </motion.p>

        {/* Original Fifth Heading */}

        <motion.h2
          className="responsive-section-heading"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Open-Mindedness
        </motion.h2>

        <motion.p
          className="responsive-description"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Nothing is as satisfying as having fun with an open-minded, beautiful
          woman. Our models are eager to go on a sensual adventure with you. They
          can help you explore all your dirty dreams, including what your society
          considers a taboo. Moreover, they will personalize your experience to
          meet your desires. Our babes know how to make any fetish a reality. They
          will make your encounter with them unique and memorable. Whether you
          desire to make love in a particular setting, have fun with a woman in a
          specific dress code, or a role-playing scenario, our escort will make
          your dream a reality.
        </motion.p>

        <motion.p
          className="responsive-description"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Many men hold back their sensual desires because they never get a chance
          to express them. They fear their partners will judge them or share their
          confessions with other people. With our escorts, you've no reason to
          worry. These seductresses know the essence of discretion and privacy for
          men seeking sensual satisfaction. Your interactions and explorations
          with these models will remain confidential.
        </motion.p>

        <motion.p
          className="responsive-description"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Once you hire our babes, feel free to explore and fulfill even your
          wildest sexual needs. Your encounters and personal details will remain
          confidential once you choose our models. So, hire our escorts and enjoy
          the experience without fear or concern
        </motion.p>

        {/* Bottom Golden Border */}

        <div
          className="responsive-bottom-border"
          aria-hidden="true"
        ></div>

      </div>
    </>
  );
};

export default ResponsiveContent;