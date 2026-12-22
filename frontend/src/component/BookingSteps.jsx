import React from "react";
import { motion } from "framer-motion";
import {
  FaUserCheck,
  FaSmile,
  FaWhatsapp,
  FaLocationArrow,
} from "react-icons/fa";

const BookingSteps = () => {
  const steps = [
    {
      icon: <FaWhatsapp />,
      title: "1. WHATSAPP US",
      description:
        "Firstly, you have to WhatsApp your requirements and we'll personalized the offer for you in a quick turn-around time 24*7",
    },
    {
      icon: <FaUserCheck />,
      title: "2. BROWSE IMAGES",
      description:
        "Next, we will share you handful of Hyderabad Escorts girls images. Handpick your favourite call girl starting at INR 15k/shot",
    },
    {
      icon: <FaLocationArrow />,
      title: "3. SHARE LOCATION",
      description:
        "Thirdly, you need to share your live location so that we can forward our call girl Hyderabad at your stay location in hotel or home.",
    },
    {
      icon: <FaSmile />,
      title: "4. BOOM ENJOY!",
      description:
        "You are all set! Now just wait for approx. 50 minutes and expect to see a goregeous escort in Hyderabad at  your place.",
    },
  ];

  return (
    <>
      <style>{`
        .premium-booking {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 75px 20px;
          background: linear-gradient(
            180deg,
            #050505,
            #101010,
            #050505
          );
        }

        .premium-booking::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;

          background: radial-gradient(
            ellipse at top,
            rgba(212,175,55,0.10),
            transparent 65%
          );
        }

        .booking-container {
          max-width: 1250px;
          margin: 0 auto;
        }

        .booking-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .booking-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 9px 20px;
          margin-bottom: 20px;

          background: rgba(212,175,55,0.08);
          border: 1px solid rgba(212,175,55,0.3);
          border-radius: 50px;

          color: #f5d779;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .booking-heading {
          margin: 0;
          font-family: Georgia, serif;
          font-size: clamp(30px, 4vw, 50px);
          font-weight: 500;
          line-height: 1.3;
          color: #ffffff;
          text-wrap: balance;
        }

        .booking-gold {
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

          animation: bookingShine 6s linear infinite;
        }

        @keyframes bookingShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        .booking-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 25px;
        }

        .booking-divider::before,
        .booking-divider::after {
          content: "";
          width: 100px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .booking-divider::after {
          transform: rotate(180deg);
        }

        .booking-diamond {
          width: 8px;
          height: 8px;
          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 14px rgba(212,175,55,0.65);
        }

        .booking-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
        }

        .booking-card-wrapper {
          height: 100%;
          min-width: 0;
        }

        .booking-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          box-sizing: border-box;

          height: 100%;
          min-height: 320px;
          padding: 40px 24px 30px;

          border-radius: 22px;
          text-align: center;

          background: linear-gradient(
            145deg,
            #1b1b1b,
            #0c0c0c
          );

          border: 1px solid rgba(212,175,55,0.22);

          box-shadow:
            0 10px 30px rgba(0,0,0,0.35),
            inset 0 1px 0 rgba(255,255,255,0.04);

          transition: all 0.4s ease;
        }

        .booking-card:hover {
          transform: translateY(-9px);
          border-color: #d4af37;

          box-shadow:
            0 20px 45px rgba(0,0,0,0.55),
            0 0 25px rgba(212,175,55,0.15);
        }

        .booking-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 10%;
          width: 80%;
          height: 2px;

          background: linear-gradient(
            90deg,
            transparent,
            #f5d779,
            transparent
          );
        }

        .booking-card::after {
          content: "";
          position: absolute;
          top: 0;
          left: -150%;
          width: 65%;
          height: 100%;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,230,150,0.09),
            transparent
          );

          transform: skewX(-25deg);
          transition: left 0.8s ease;
          pointer-events: none;
          z-index: -1;
        }

        .booking-card:hover::after {
          left: 160%;
        }

        .booking-number {
          position: absolute;
          top: 15px;
          right: 20px;

          font-family: Georgia, serif;
          font-size: 52px;
          font-weight: 600;
          line-height: 1;

          color: rgba(245,215,121,0.12);
          transition: all 0.4s ease;
        }

        .booking-card:hover .booking-number {
          color: rgba(245,215,121,0.3);
          transform: scale(1.08);
        }

        .booking-icon-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;

          width: 96px;
          height: 96px;
          margin: 0 auto 25px;
        }

        .booking-icon-ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;

          border: 1px dashed rgba(212,175,55,0.4);
          animation: bookingRotate 25s linear infinite;
        }

        @keyframes bookingRotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        .booking-icon {
          display: flex;
          align-items: center;
          justify-content: center;

          width: 78px;
          height: 78px;
          border-radius: 50%;

          color: #f5d779;
          font-size: 32px;

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.18),
            rgba(212,175,55,0.04)
          );

          border: 1px solid rgba(212,175,55,0.45);

          box-shadow:
            0 0 25px rgba(212,175,55,0.1);

          transition: all 0.4s ease;
        }

        .booking-card:hover .booking-icon {
          color: #111111;

          background: linear-gradient(
            135deg,
            #fff0b3,
            #d4af37
          );

          transform: scale(1.08);

          box-shadow:
            0 0 30px rgba(212,175,55,0.3);
        }

        .booking-title {
          margin: 0 0 15px;
          color: #ffffff;
          font-size: 17px;
          font-weight: 600;
          letter-spacing: 0.7px;
          line-height: 1.5;
          transition: color 0.3s ease;
        }

        .booking-card:hover .booking-title {
          color: #f5d779;
        }

        .booking-small-line {
          width: 45px;
          height: 2px;
          margin: 0 auto 18px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37,
            transparent
          );

          transition: width 0.4s ease;
        }

        .booking-card:hover .booking-small-line {
          width: 95px;
        }

        .booking-description {
          margin: 0;
          color: #c5c5c5;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.9;
          transition: color 0.3s ease;
        }

        .booking-card:hover .booking-description {
          color: #eeeeee;
        }

        .booking-bottom-border {
          width: 100%;
          height: 1px;
          margin-top: 55px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.6),
            transparent
          );
        }

        @media (max-width: 1023px) {
          .booking-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px;
          }

          .booking-card {
            min-height: 290px;
          }
        }

        @media (max-width: 767px) {
          .premium-booking {
            padding: 45px 15px;
          }

          .booking-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .booking-header {
            margin-bottom: 35px;
          }

          .booking-heading {
            font-size: 29px;
          }

          .booking-card {
            min-height: auto;
            padding: 30px 22px;
            border-radius: 18px;
          }

          .booking-number {
            font-size: 42px;
          }

          .booking-icon-wrapper {
            width: 86px;
            height: 86px;
          }

          .booking-icon {
            width: 68px;
            height: 68px;
            font-size: 28px;
          }

          .booking-bottom-border {
            margin-top: 35px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .premium-booking *,
          .premium-booking *::before,
          .premium-booking *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <section className="premium-booking">
        <div className="booking-container">

          {/* Premium Heading */}

          <motion.div
            className="booking-header"
            initial={{ opacity: 0.2, y: 50 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="booking-badge">
              ✦ HOW IT WORKS ✦
            </div>

            <h2 className="booking-heading">
              Four Simple Steps to{" "}
              <span className="booking-gold">
                Get Started
              </span>
            </h2>

            <div
              className="booking-divider"
              aria-hidden="true"
            >
              <div className="booking-diamond"></div>
            </div>
          </motion.div>

          {/* Steps Grid */}

          <div className="booking-grid">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="booking-card-wrapper"
                initial={{ opacity: 0.2, y: 60 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="booking-card">

                  {/* Step Number */}

                  <span
                    className="booking-number"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Premium Icon */}

                  <div
                    className="booking-icon-wrapper"
                    aria-hidden="true"
                  >
                    <div className="booking-icon-ring"></div>

                    <div className="booking-icon">
                      {step.icon}
                    </div>
                  </div>

                  {/* Step Title */}

                  <h3 className="booking-title">
                    {step.title}
                  </h3>

                  <div className="booking-small-line"></div>

                  {/* Step Description */}

                  <p className="booking-description">
                    {step.description}
                  </p>

                </div>
              </motion.div>
            ))}
          </div>

          <div className="booking-bottom-border"></div>

        </div>
      </section>
    </>
  );
};

export default BookingSteps;