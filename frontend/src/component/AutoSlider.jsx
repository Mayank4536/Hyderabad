import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Phone,
  MessageCircle,
  Sparkles,
  Pause,
  Play,
} from "lucide-react";

const AutoSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = [
    {
      image:
        'url("https://img.freepik.com/free-photo/female-beige-jacket-black-underwear-posing-studio_1328-4375.jpg")',
      heading: "Mahira Sharma",
      age: "22 Years",
    },
    {
      image:
        'url("https://img.freepik.com/free-photo/woman-showcasing-jewelry-her-hands_1400-20.jpg")',
      heading: "Neha Agarwal",
      age: "21 Years",
    },
    {
      image:
        'url("https://img.freepik.com/free-photo/studio-shot-brunette-girl-tunic-bed_627829-9595.jpg")',
      heading: "Apporva Dev",
      age: "20 Years",
    },
    {
      image:
        'url("https://img.freepik.com/premium-photo/woman-corset-interior_427771-472.jpg")',
      heading: "Sakshi Rai",
      age: "23 Years",
    },
    {
      image:
        'url("https://img.freepik.com/free-photo/elegance-lady-stands-near-window_8353-7936.jpg")',
      heading: "Zoya Khan",
      age: "22 Years",
    },
  ];

  // Automatic Slider

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [slides.length, isPaused, currentIndex]);

  // Go To Selected Slide

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Previous Slide

  const previousSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Next Slide

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .luxury-slider {
          position: relative;
          width: 100%;
          height: 600px;
          overflow: hidden;
          background: #090909;
          isolation: isolate;
        }

        /* Background Images */

        .luxury-slide-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          opacity: 0;
          transform: scale(1);
          transition:
            opacity 1s ease-in-out,
            transform 6s ease-out;
        }

        .luxury-slide-image.slide-active {
          opacity: 1;
          transform: scale(1.09);
        }

        /* Cinematic Overlay */

        .luxury-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;

          background:
            linear-gradient(
              90deg,
              rgba(0, 0, 0, 0.86) 0%,
              rgba(0, 0, 0, 0.52) 35%,
              rgba(0, 0, 0, 0.08) 75%,
              rgba(0, 0, 0, 0.20) 100%
            ),
            linear-gradient(
              0deg,
              rgba(0, 0, 0, 0.90) 0%,
              transparent 45%,
              rgba(0, 0, 0, 0.15) 100%
            );
        }

        /* Golden Ambient Effect */

        .luxury-ambient {
          position: absolute;
          bottom: -180px;
          left: -150px;
          width: 550px;
          height: 550px;
          border-radius: 50%;
          pointer-events: none;
          z-index: 2;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.13),
            transparent 70%
          );
        }

        /* Main Content */

        .luxury-content {
          position: absolute;
          inset: 0;
          z-index: 5;
          display: flex;
          align-items: center;
          padding: 0 10%;
          pointer-events: none;
        }

        .luxury-content-inner {
          max-width: 750px;
          color: white;
        }

        /* Featured Profile Badge */

        .luxury-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 18px;
          margin-bottom: 22px;

          color: #f5d779;
          background: rgba(212, 175, 55, 0.09);

          border: 1px solid rgba(212, 175, 55, 0.35);
          border-radius: 50px;

          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);

          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        /* Profile Name */

        .luxury-heading {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(48px, 6.5vw, 96px);
          font-weight: 500;
          line-height: 1.08;
          letter-spacing: -2px;

          background: linear-gradient(
            110deg,
            #ffffff 15%,
            #fff8df 45%,
            #f5d779 85%
          );

          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          filter: drop-shadow(
            0 5px 18px rgba(0, 0, 0, 0.35)
          );
        }

        /* Golden Divider */

        .luxury-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 25px 0;
        }

        .luxury-divider-line {
          width: 85px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            rgba(212, 175, 55, 0.15)
          );
        }

        .luxury-diamond {
          width: 7px;
          height: 7px;
          background: #d4af37;
          transform: rotate(45deg);

          box-shadow:
            0 0 12px rgba(212, 175, 55, 0.7);
        }

        /* Age */

        .luxury-age {
          color: #f5f5f5;
          font-size: 25px;
          font-weight: 300;
          letter-spacing: 3px;
          line-height: 1.5;
        }

        /* Action Buttons */

        .luxury-actions {
          position: absolute;
          right: 7%;
          bottom: 85px;
          z-index: 10;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .luxury-action-button {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;

          padding: 15px 30px;
          border-radius: 50px;

          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.4px;
          white-space: nowrap;
          text-decoration: none;

          transition: all 0.35s ease;
        }

        .luxury-action-button::before {
          content: "";
          position: absolute;
          top: 0;
          left: -130%;
          width: 75%;
          height: 100%;
          z-index: -1;

          transform: skewX(-25deg);

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.4),
            transparent
          );

          transition: left 0.7s ease;
        }

        .luxury-action-button:hover::before {
          left: 150%;
        }

        /* WhatsApp Button */

        .luxury-whatsapp {
          background: linear-gradient(
            120deg,
            #128c4b,
            #20b95c,
            #15964b
          );

          color: #ffffff;

          border: 1px solid rgba(110, 255, 161, 0.35);

          box-shadow:
            0 6px 25px rgba(37, 211, 102, 0.23);
        }

        .luxury-whatsapp:hover {
          transform: translateY(-4px);

          box-shadow:
            0 10px 32px rgba(37, 211, 102, 0.4);
        }

        /* Contact Button */

        .luxury-contact {
          color: #111111;

          background: linear-gradient(
            120deg,
            #b98a27,
            #f5d779,
            #d4af37
          );

          border: 1px solid rgba(255, 230, 152, 0.65);

          box-shadow:
            0 6px 25px rgba(212, 175, 55, 0.23);
        }

        .luxury-contact:hover {
          transform: translateY(-4px);

          box-shadow:
            0 10px 32px rgba(212, 175, 55, 0.4);
        }

        .luxury-action-button:active {
          transform: scale(0.96);
        }

        /* Navigation Arrows */

        .luxury-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;

          width: 52px;
          height: 52px;
          border-radius: 50%;

          display: flex;
          align-items: center;
          justify-content: center;

          color: #ffffff;

          background: rgba(255, 255, 255, 0.09);
          border: 1px solid rgba(255, 255, 255, 0.22);

          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);

          cursor: pointer;
          transition: all 0.35s ease;
        }

        .luxury-arrow:hover {
          color: #111111;
          background: #f5d779;
          border-color: #f5d779;

          transform: translateY(-50%) scale(1.1);

          box-shadow:
            0 0 25px rgba(212, 175, 55, 0.35);
        }

        .luxury-arrow-left {
          left: 25px;
        }

        .luxury-arrow-right {
          right: 25px;
        }

        /* Bottom Controls */

        .luxury-bottom-controls {
          position: absolute;
          bottom: 25px;
          left: 7%;
          right: 7%;
          z-index: 10;

          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* Slide Counter */

        .luxury-counter {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .luxury-current-number {
          color: #f5d779;
          font-size: 24px;
          font-weight: 600;
          font-family: Georgia, serif;
        }

        .luxury-counter-line {
          width: 38px;
          height: 1px;
          background: rgba(255, 255, 255, 0.4);
        }

        .luxury-total-number {
          color: #cccccc;
          font-size: 14px;
          font-weight: 400;
        }

        /* Navigation Dots */

        .luxury-dots {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .luxury-dot {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 24px;
          height: 32px;
          cursor: pointer;
          background: transparent;
          border: none;
          padding: 0;
        }

        .luxury-dot span {
          display: block;
          width: 9px;
          height: 9px;
          border-radius: 30px;
          background: rgba(255, 255, 255, 0.45);
          transition: all 0.4s ease;
        }

        .luxury-dot:hover span {
          background: #f5d779;
        }

        .luxury-dot.dot-active span {
          width: 38px;

          background: linear-gradient(
            90deg,
            #b98a27,
            #f5d779
          );

          box-shadow:
            0 0 12px rgba(212, 175, 55, 0.4);
        }

        /* Pause Play Button */

        .luxury-pause {
          display: flex;
          align-items: center;
          justify-content: center;

          width: 38px;
          height: 38px;
          border-radius: 50%;

          color: #f5d779;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(212, 175, 55, 0.35);

          backdrop-filter: blur(10px);
          cursor: pointer;

          transition: all 0.3s ease;
        }

        .luxury-pause:hover {
          color: #111111;
          background: #f5d779;
        }

        /* Progress Bar */

        .luxury-progress-track {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 3px;
          z-index: 12;

          background: rgba(255, 255, 255, 0.12);
        }

        .luxury-progress {
          width: 100%;
          height: 100%;
          transform-origin: left;

          background: linear-gradient(
            90deg,
            #b8860b,
            #f5d779,
            #fff0b3
          );

          box-shadow:
            0 0 10px rgba(212, 175, 55, 0.7);

          animation: luxuryProgress 3s linear forwards;
        }

        @keyframes luxuryProgress {
          from {
            transform: scaleX(0);
          }

          to {
            transform: scaleX(1);
          }
        }

        .luxury-slider button:focus-visible,
        .luxury-slider a:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 5px;
        }

        /* Tablet Responsive */

        @media (max-width: 1024px) {
          .luxury-slider {
            height: 550px;
          }

          .luxury-content {
            padding: 0 11%;
          }

          .luxury-heading {
            font-size: 65px;
          }

          .luxury-arrow {
            width: 45px;
            height: 45px;
          }

          .luxury-arrow-left {
            left: 15px;
          }

          .luxury-arrow-right {
            right: 15px;
          }

          .luxury-action-button {
            padding: 14px 24px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 768px) {
          .luxury-slider {
            height: 560px;
          }

          .luxury-slide-image {
            background-position: center top;
          }

          .luxury-overlay {
            background: linear-gradient(
              0deg,
              rgba(0, 0, 0, 0.97) 0%,
              rgba(0, 0, 0, 0.75) 25%,
              rgba(0, 0, 0, 0.35) 58%,
              rgba(0, 0, 0, 0.08) 100%
            );
          }

          .luxury-content {
            align-items: flex-end;
            justify-content: center;
            padding: 0 20px 165px;
            text-align: center;
          }

          .luxury-content-inner {
            width: 100%;
          }

          .luxury-heading {
            font-size: clamp(36px, 9vw, 56px);
            letter-spacing: -1px;
          }

          .luxury-badge {
            font-size: 9px;
            padding: 8px 14px;
            letter-spacing: 2px;
            margin-bottom: 15px;
          }

          .luxury-age {
            font-size: 19px;
            letter-spacing: 2px;
          }

          .luxury-divider {
            justify-content: center;
            margin: 16px 0;
          }

          .luxury-divider-line {
            width: 55px;
          }

          .luxury-actions {
            left: 50%;
            right: auto;
            bottom: 85px;
            width: calc(100% - 32px);
            max-width: 400px;
            justify-content: center;
            transform: translateX(-50%);
            gap: 12px;
          }

          .luxury-action-button {
            flex: 1;
            padding: 14px 12px;
            font-size: 13px;
            gap: 7px;
          }

          .luxury-arrow {
            width: 40px;
            height: 40px;
            top: 30%;
          }

          .luxury-arrow-left {
            left: 12px;
          }

          .luxury-arrow-right {
            right: 12px;
          }

          .luxury-bottom-controls {
            left: 5%;
            right: 5%;
            bottom: 22px;
          }

          .luxury-current-number {
            font-size: 19px;
          }

          .luxury-counter-line {
            width: 18px;
          }

          .luxury-counter {
            gap: 6px;
          }

          .luxury-total-number {
            font-size: 12px;
          }

          .luxury-dot span {
            width: 7px;
            height: 7px;
          }

          .luxury-dot.dot-active span {
            width: 28px;
          }

          .luxury-pause {
            width: 35px;
            height: 35px;
          }
        }

        /* Small Mobile */

        @media (max-width: 380px) {
          .luxury-slider {
            height: 520px;
          }

          .luxury-heading {
            font-size: 34px;
          }

          .luxury-action-button {
            font-size: 12px;
            padding: 13px 8px;
          }

          .luxury-counter-line {
            display: none;
          }

          .luxury-dots {
            gap: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .luxury-slide-image,
          .luxury-action-button,
          .luxury-arrow,
          .luxury-dot span {
            transition: none;
          }

          .luxury-slide-image.slide-active {
            transform: none;
          }

          .luxury-progress {
            animation: none;
          }
        }
      `}</style>

      <motion.div
        className="luxury-slider"
        role="region"
        aria-label="Featured profiles"
        aria-roledescription="carousel"
        initial={{ opacity: 0.2, y: 60 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {/* Background Images */}

        {slides.map((slide, index) => (
          <div
            key={index}
            aria-hidden="true"
            className={`luxury-slide-image ${
              index === currentIndex ? "slide-active" : ""
            }`}
            style={{
              backgroundImage: slide.image,
            }}
          />
        ))}

        {/* Premium Dark Overlay */}

        <div className="luxury-overlay"></div>

        {/* Golden Ambient Light */}

        <div className="luxury-ambient"></div>

        {/* Animated Profile Content */}

        <div className="luxury-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className="luxury-content-inner"
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -20,
              }}
              transition={{
                duration: 0.45,
                ease: "easeOut",
              }}
            >
              {/* Premium Badge */}

              <motion.div
                className="luxury-badge"
                initial={{
                  opacity: 0,
                  x: -20,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.5,
                }}
              >
                <Sparkles size={15} />

                <span>Featured Profile</span>
              </motion.div>

              {/* Profile Name */}

              <motion.h1
                className="luxury-heading"
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.1,
                }}
              >
                {slides[currentIndex].heading}
              </motion.h1>

              {/* Premium Golden Divider */}

              <motion.div
                className="luxury-divider"
                initial={{
                  opacity: 0,
                  scaleX: 0,
                }}
                animate={{
                  opacity: 1,
                  scaleX: 1,
                }}
                transition={{
                  duration: 0.5,
                  delay: 0.2,
                }}
              >
                <div className="luxury-diamond"></div>

                <div className="luxury-divider-line"></div>
              </motion.div>

              {/* Profile Age */}

              <motion.p
                className="luxury-age"
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: 0.3,
                }}
              >
                {slides[currentIndex].age}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Fixed Action Buttons */}

        <div className="luxury-actions">
          {/* WhatsApp Button */}

          <a
            href="https://walink.me/87l1ee"
            target="_blank"
            className="luxury-action-button luxury-whatsapp"
            aria-label="Contact on WhatsApp"
          >
            <MessageCircle size={20} />

            <span>WhatsApp</span>
          </a>

          {/* Contact Button */}

          <a
            href="tel:+91 9155740236"
            className="luxury-action-button luxury-contact"
            aria-label="Contact Us"
          >
            <Phone size={18} />

            <span>Contact Us</span>
          </a>
        </div>

        {/* Previous Slide Arrow */}

        <button
          type="button"
          onClick={previousSlide}
          className="luxury-arrow luxury-arrow-left"
          aria-label="Previous slide"
        >
          <ChevronLeft size={27} strokeWidth={1.8} />
        </button>

        {/* Next Slide Arrow */}

        <button
          type="button"
          onClick={nextSlide}
          className="luxury-arrow luxury-arrow-right"
          aria-label="Next slide"
        >
          <ChevronRight size={27} strokeWidth={1.8} />
        </button>

        {/* Bottom Navigation Controls */}

        <div className="luxury-bottom-controls">
          {/* Slide Counter */}

          <div className="luxury-counter">
            <span className="luxury-current-number">
              {String(currentIndex + 1).padStart(2, "0")}
            </span>

            <div className="luxury-counter-line"></div>

            <span className="luxury-total-number">
              {String(slides.length).padStart(2, "0")}
            </span>
          </div>

          {/* Navigation Dots */}

          <div className="luxury-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentIndex ? "true" : undefined}
                className={`luxury-dot ${
                  index === currentIndex ? "dot-active" : ""
                }`}
              >
                <span></span>
              </button>
            ))}
          </div>

          {/* Play Pause Button */}

          <button
            type="button"
            className="luxury-pause"
            onClick={() => setIsPaused(!isPaused)}
            aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
          >
            {isPaused ? (
              <Play size={16} fill="currentColor" />
            ) : (
              <Pause size={16} fill="currentColor" />
            )}
          </button>
        </div>

        {/* Animated Golden Progress Bar */}

        <div className="luxury-progress-track">
          <div
            key={`${currentIndex}-${isPaused}`}
            className="luxury-progress"
            style={{
              animationPlayState: isPaused ? "paused" : "running",
            }}
          ></div>
        </div>
      </motion.div>
    </>
  );
};

export default AutoSlider;
