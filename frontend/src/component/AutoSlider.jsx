import React, { useEffect, useRef, useState } from "react";

import { Phone, MessageCircle, Sparkles, Pause, Play } from "lucide-react";

// ==========================================
// SLIDER CONFIGURATION
// ==========================================

const SLIDE_DURATION = 3000;

const PHONE_NUMBER = "+919155740236";

const WHATSAPP_URL = "https://walink.me/87l1ee";

// ==========================================
// ORIGINAL SLIDER DATA
// ==========================================

const slides = [
  {
    image:
      "https://img.freepik.com/free-photo/female-beige-jacket-black-underwear-posing-studio_1328-4375.jpg",
    heading: "Mahira Sharma",
    age: "22 Years",
  },

  {
    image:
      "https://img.freepik.com/free-photo/woman-showcasing-jewelry-her-hands_1400-20.jpg",
    heading: "Neha Agarwal",
    age: "21 Years",
  },

  {
    image:
      "https://img.freepik.com/free-photo/studio-shot-brunette-girl-tunic-bed_627829-9595.jpg",
    heading: "Apporva Dev",
    age: "20 Years",
  },

  {
    image:
      "https://img.freepik.com/premium-photo/woman-corset-interior_427771-472.jpg",
    heading: "Sakshi Rai",
    age: "23 Years",
  },

  {
    image:
      "https://img.freepik.com/free-photo/elegance-lady-stands-near-window_8353-7936.jpg",
    heading: "Zoya Khan",
    age: "22 Years",
  },
];

// ==========================================
// PREMIUM AUTO SLIDER
// ==========================================

const AutoSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [isPaused, setIsPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const [isTabHidden, setIsTabHidden] = useState(() => document.hidden);

  const [isInView, setIsInView] = useState(true);

  const sliderRef = useRef(null);

  const touchStart = useRef(null);

  const progressRef = useRef(null);

  const elapsedRef = useRef(0);

  // ========================================
  // CURRENT SLIDE
  // ========================================

  const currentSlide = slides[currentIndex];

  const shouldPause = isPaused || isTabHidden || !isInView;

  // ========================================
  // RESET PROGRESS
  // ========================================

  const resetProgress = () => {
    elapsedRef.current = 0;

    if (progressRef.current) {
      progressRef.current.style.transform = "scaleX(0)";
    }
  };

  // ========================================
  // GO TO SELECTED SLIDE
  // ========================================

  const goToSlide = (index) => {
    resetProgress();

    setCurrentIndex(index);
  };

  // ========================================
  // PREVIOUS SLIDE
  // ========================================

  const previousSlide = () => {
    resetProgress();

    setCurrentIndex(
      (previous) => (previous - 1 + slides.length) % slides.length,
    );
  };

  // ========================================
  // NEXT SLIDE
  // ========================================

  const nextSlide = () => {
    resetProgress();

    setCurrentIndex((previous) => (previous + 1) % slides.length);
  };

  // ========================================
  // AUTOMATIC SLIDESHOW
  // ========================================

  useEffect(() => {
    if (shouldPause) return;

    let animationFrame;

    let previousTime = performance.now();

    const updateProgress = (currentTime) => {
      const elapsed = currentTime - previousTime;

      previousTime = currentTime;

      elapsedRef.current += elapsed;

      const progress = Math.min(elapsedRef.current / SLIDE_DURATION, 1);

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      if (progress >= 1) {
        elapsedRef.current = 0;

        setCurrentIndex((previous) => (previous + 1) % slides.length);
      }

      animationFrame = window.requestAnimationFrame(updateProgress);
    };

    animationFrame = window.requestAnimationFrame(updateProgress);

    return () => {
      window.cancelAnimationFrame(animationFrame);
    };
  }, [shouldPause]);

  // ========================================
  // PAUSE WHEN BROWSER TAB IS HIDDEN
  // ========================================

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // ========================================
  // PAUSE WHEN SLIDER IS OUT OF VIEW
  // ========================================

  useEffect(() => {
    const slider = sliderRef.current;

    if (!slider || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        threshold: 0,
      },
    );

    observer.observe(slider);

    return () => {
      observer.disconnect();
    };
  }, []);

  // ========================================
  // MOBILE FINGER SWIPE SUPPORT
  // ========================================

  const handleTouchStart = (event) => {
    if (event.touches.length !== 1 || event.target.closest("button, a")) {
      touchStart.current = null;
      return;
    }

    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;

    const endX = event.changedTouches[0].clientX;

    const endY = event.changedTouches[0].clientY;

    const differenceX = touchStart.current.x - endX;

    const differenceY = touchStart.current.y - endY;

    touchStart.current = null;

    // Ignore small touches and vertical scrolling

    if (
      Math.abs(differenceX) < 50 ||
      Math.abs(differenceY) > Math.abs(differenceX)
    ) {
      return;
    }

    // Swipe Left = Next Image

    if (differenceX > 0) {
      nextSlide();
    }

    // Swipe Right = Previous Image
    else {
      previousSlide();
    }
  };

  // ========================================
  // KEYBOARD NAVIGATION AND PAUSE
  // ========================================

  const handleKeyDown = (event) => {
    // Spacebar = Play / Pause

    if (event.key === " " && event.target === event.currentTarget) {
      event.preventDefault();

      if (!event.repeat) {
        setIsPaused((previous) => !previous);
      }

      return;
    }

    // Right Arrow Key

    if (event.key === "ArrowRight") {
      event.preventDefault();

      nextSlide();
    }

    // Left Arrow Key

    if (event.key === "ArrowLeft") {
      event.preventDefault();

      previousSlide();
    }
  };

  return (
    <>
      {/* ====================================
          PREMIUM CUSTOM CSS
      ==================================== */}

      <style>{`

        /* MAIN SLIDER */

        .premium-hero-slider {
          position: relative;
          width: 100%;
          height: 600px;
          overflow: hidden;
          background: #090909;
          isolation: isolate;
          touch-action: pan-y;
          color: #ffffff;
        }

        .premium-hero-slider *,
        .premium-hero-slider *::before,
        .premium-hero-slider *::after {
          box-sizing: border-box;
        }

        /* BACKGROUND IMAGES */

        .hero-slide-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0;
          transition: opacity 0.7s ease-in-out;
          pointer-events: none;
          user-select: none;
          z-index: 0;
        }

        .hero-slide-image.hero-image-active {
          opacity: 1;
        }

        /* PREMIUM DARK OVERLAY */

        .hero-dark-overlay {
          position: absolute;
          inset: 0;

          background:
            linear-gradient(
              90deg,
              rgba(0,0,0,0.85) 0%,
              rgba(0,0,0,0.55) 38%,
              rgba(0,0,0,0.15) 75%
            ),
            linear-gradient(
              0deg,
              rgba(0,0,0,0.92) 0%,
              transparent 55%
            );

          pointer-events: none;
          z-index: 1;
        }

        /* GOLDEN AMBIENT LIGHT */

        .hero-golden-ambient {
          position: absolute;
          inset: 0;

          background:
            radial-gradient(
              ellipse at 15% 65%,
              rgba(212,175,55,0.08),
              transparent 55%
            );

          pointer-events: none;
          z-index: 2;
        }

        /* MAIN CONTENT */

        .hero-main-content {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 0 10% 35px;
          z-index: 3;
          pointer-events: none;
        }

        .hero-content-inner {
          width: 100%;
          max-width: 850px;
        }

        /* FEATURED PROFILE BADGE */

        .hero-profile-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 11px 21px;
          border-radius: 50px;

          background: rgba(212,175,55,0.12);

          border:
            1px solid rgba(238,202,115,0.35);

          color: #f6d987;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2.8px;
          text-transform: uppercase;

          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);

          margin-bottom: 24px;
        }

        .hero-profile-badge svg {
          flex-shrink: 0;
        }

        /* PROFILE NAME */

        .hero-profile-heading {
          margin: 0;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(52px, 6vw, 100px);
          font-weight: 500;
          line-height: 1.12;
          letter-spacing: -2px;
          color: #fff3ce;

          background: linear-gradient(
            110deg,
            #ffffff 5%,
            #fff6dd 35%,
            #f4d58a 75%,
            #d4af37 100%
          );

          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          overflow-wrap: anywhere;

          filter:
            drop-shadow(
              0 5px 20px rgba(0,0,0,0.25)
            );
        }

        /* GOLDEN DIVIDER */

        .hero-profile-divider {
          display: flex;
          align-items: center;
          gap: 14px;
          margin: 24px 0;
        }

        .hero-profile-diamond {
          width: 9px;
          height: 9px;

          transform: rotate(45deg);

          background: #e6c264;

          box-shadow:
            0 0 13px rgba(212,175,55,0.65);
        }

        .hero-profile-line {
          width: 150px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #e3bd5e,
            transparent
          );
        }

        /* PROFILE AGE */

        .hero-profile-age {
          margin: 0;
          color: #f2eee4;
          font-size: 24px;
          font-weight: 400;
          letter-spacing: 3px;
          line-height: 1.5;
        }

        /* DESKTOP CONTACT ACTIONS */

        .hero-contact-actions {
          position: absolute;
          right: 7%;
          bottom: 95px;
          display: flex;
          align-items: center;
          gap: 15px;
          z-index: 5;
        }

        .hero-contact-button {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-width: 165px;
          padding: 17px 26px;
          min-height: 56px;
          border-radius: 50px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 600;
          white-space: nowrap;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;

          -webkit-tap-highlight-color: transparent;
        }

        .hero-contact-button svg {
          flex-shrink: 0;
        }

        /* WHATSAPP */

        .hero-whatsapp-button {
          background: linear-gradient(
            135deg,
            #0a914d,
            #08773e
          );

          color: #ffffff;

          border:
            1px solid rgba(255,255,255,0.25);

          box-shadow:
            0 8px 30px rgba(16,185,95,0.28);
        }

        /* CONTACT US */

        .hero-call-button {
          color: #1b1405;

          background: linear-gradient(
            120deg,
            #bd8e2b,
            #fff0b5,
            #e3bd5a,
            #d4af37
          );

          border:
            1px solid rgba(255,240,177,0.65);

          box-shadow:
            0 8px 30px rgba(212,175,55,0.20);
        }

        @media (hover: hover) and (pointer: fine) {

          .hero-contact-button:hover {
            transform: translateY(-4px);
          }

          .hero-whatsapp-button:hover {
            box-shadow:
              0 12px 35px rgba(16,185,95,0.42);
          }

          .hero-call-button:hover {
            box-shadow:
              0 12px 35px rgba(212,175,55,0.38);
          }
        }

        .hero-contact-button:active {
          transform: scale(0.96);
        }

        /* BOTTOM SLIDER CONTROLS */

        .hero-slider-controls {
          position: absolute;
          bottom: 26px;
          left: 7%;
          right: 7%;

          display: grid;
          grid-template-columns: 1fr auto 1fr;

          align-items: center;
          gap: 12px;
          z-index: 7;
        }

        /* SLIDE COUNTER */

        .hero-slide-counter {
          display: flex;
          align-items: center;
          gap: 10px;
          justify-self: start;

          font-family:
            Georgia,
            "Times New Roman",
            serif;
        }

        .hero-current-number {
          color: #f4d47b;
          font-size: 24px;
          font-weight: 600;
          line-height: 1;
        }

        .hero-counter-line {
          width: 44px;
          height: 1px;

          background:
            rgba(255,255,255,0.4);
        }

        .hero-total-number {
          color: #dedede;
          font-size: 16px;
          line-height: 1;
        }

        /* NAVIGATION DOTS */

        .hero-navigation-dots {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2px;
        }

        .hero-navigation-dot {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 38px;
          padding: 0;
          border: none;
          background: transparent;
          cursor: pointer;

          -webkit-tap-highlight-color: transparent;
        }

        .hero-navigation-dot span {
          display: block;
          width: 7px;
          height: 7px;
          border-radius: 20px;

          background:
            rgba(255,255,255,0.45);

          transition:
            width 0.35s ease,
            background 0.35s ease;
        }

        .hero-navigation-dot.hero-dot-active span {
          width: 25px;

          background: linear-gradient(
            90deg,
            #d4af37,
            #fff0b3
          );

          box-shadow:
            0 0 12px rgba(212,175,55,0.5);
        }

        /* PLAY AND PAUSE BUTTON */

        .hero-play-pause {
          display: flex;
          align-items: center;
          justify-content: center;
          justify-self: end;

          width: 44px;
          height: 44px;
          padding: 0;
          border-radius: 50%;

          background: rgba(20,20,20,0.65);

          border:
            1px solid rgba(212,175,55,0.45);

          color: #f5d779;
          cursor: pointer;

          transition:
            background 0.3s ease,
            color 0.3s ease;

          -webkit-tap-highlight-color: transparent;
        }

        .hero-play-pause:hover {
          background: #d4af37;
          color: #111111;
        }

        /* GOLDEN PROGRESS BAR */

        .hero-slider-progress-track {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;

          width: 100%;
          height: 3px;

          background:
            rgba(255,255,255,0.12);

          overflow: hidden;
          z-index: 8;
        }

        .hero-slider-progress-fill {
          width: 100%;
          height: 100%;

          background: linear-gradient(
            90deg,
            #b68a2b,
            #e6c263,
            #fff1b7,
            #d4af37
          );

          transform: scaleX(0);
          transform-origin: left center;
        }

        /* ACCESSIBILITY */

        .premium-hero-slider:focus-visible,
        .premium-hero-slider button:focus-visible,
        .premium-hero-slider a:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        /* TABLET RESPONSIVE */

        @media (max-width: 1024px) {

          .premium-hero-slider {
            height: 540px;
          }

          .hero-main-content {
            padding: 0 10% 70px;
          }

          .hero-profile-heading {
            font-size: clamp(46px, 7vw, 75px);
          }

          .hero-profile-age {
            font-size: 21px;
          }

          .hero-contact-actions {
            right: 7%;
            bottom: 90px;
          }

          .hero-contact-button {
            min-width: 145px;
            padding: 14px 20px;
            min-height: 50px;
            font-size: 14px;
          }
        }

        /* MOBILE RESPONSIVE */

        @media (max-width: 768px) {

          .premium-hero-slider {
            height: 540px;

            height: clamp(
              420px,
              65svh,
              560px
            );
          }

          .hero-slide-image {
            object-position: center top;
          }

          .hero-dark-overlay {
            background: linear-gradient(
              0deg,
              rgba(0,0,0,0.97) 0%,
              rgba(0,0,0,0.78) 22%,
              rgba(0,0,0,0.30) 60%,
              rgba(0,0,0,0.06) 100%
            );
          }

          .hero-main-content {
            align-items: flex-end;
            justify-content: center;
            padding: 0 20px 100px;
            text-align: center;
          }

          .hero-content-inner {
            width: 100%;
          }

          .hero-profile-heading {
            font-size: clamp(36px, 9vw, 56px);
            line-height: 1.15;
            letter-spacing: -1px;
          }

          .hero-profile-badge {
            padding: 9px 17px;
            font-size: 10px;
            letter-spacing: 2px;
            margin-bottom: 18px;
          }

          .hero-profile-divider {
            justify-content: center;
            margin: 17px 0;
            gap: 10px;
          }

          .hero-profile-line {
            width: 52px;
          }

          .hero-profile-divider::before {
            content: "";
            display: block;
            width: 52px;
            height: 1px;

            background: linear-gradient(
              90deg,
              transparent,
              #e3bd5e
            );
          }

          .hero-profile-diamond {
            width: 7px;
            height: 7px;
          }

          .hero-profile-age {
            font-size: 18px;
            letter-spacing: 2.5px;
          }

          /* Mobile Fixed Contact Bar Exists */

          .hero-contact-actions {
            display: none;
          }

          .hero-slider-controls {
            left: 20px;
            right: 20px;
            bottom: 20px;
            gap: 6px;
          }

          .hero-current-number {
            font-size: 19px;
          }

          .hero-total-number {
            font-size: 14px;
          }

          .hero-counter-line {
            width: 24px;
          }

          .hero-slide-counter {
            gap: 6px;
          }

          .hero-navigation-dot {
            width: 25px;
            height: 38px;
          }

          .hero-navigation-dot span {
            width: 6px;
            height: 6px;
          }

          .hero-navigation-dot.hero-dot-active span {
            width: 21px;
          }

          .hero-play-pause {
            width: 42px;
            height: 42px;
          }

          .hero-slider-progress-track {
            height: 3px;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 380px) {

          .premium-hero-slider {
            height: 450px;

            height: clamp(
              390px,
              62svh,
              480px
            );
          }

          .hero-main-content {
            padding: 0 15px 90px;
          }

          .hero-profile-heading {
            font-size: 34px;
          }

          .hero-profile-badge {
            font-size: 9px;
            padding: 8px 14px;
          }

          .hero-profile-age {
            font-size: 16px;
          }

          .hero-slider-controls {
            left: 12px;
            right: 12px;
          }

          .hero-counter-line {
            width: 15px;
          }

          .hero-current-number {
            font-size: 17px;
          }

          .hero-total-number {
            font-size: 12px;
          }

          .hero-navigation-dots {
            gap: 0;
          }

          .hero-navigation-dot {
            width: 24px;
          }
        }

        /* REDUCED MOTION SUPPORT */

        /* Replay only the featured profile details on a slide change. */
        @keyframes featuredBadgeEnter {
          from { opacity: 0; transform: translateY(-7px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes featuredTextEnter {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes featuredDiamondEnter {
          from { opacity: 0; transform: rotate(-45deg) scale(.3); }
          to { opacity: 1; transform: rotate(45deg) scale(1); }
        }

        @keyframes featuredRuleEnter {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        @media (prefers-reduced-motion: no-preference) {
          .hero-content-inner > .hero-profile-badge {
            animation: featuredBadgeEnter 440ms ease-out backwards;
          }

          .hero-content-inner > .hero-profile-heading {
            animation: featuredTextEnter 620ms cubic-bezier(.2,.75,.25,1) 90ms backwards;
          }

          .hero-content-inner .hero-profile-diamond {
            animation: featuredDiamondEnter 440ms ease-out 290ms backwards;
          }

          .hero-content-inner .hero-profile-line,
          .hero-content-inner .hero-profile-divider::before {
            transform-origin: left center;
            animation: featuredRuleEnter 480ms cubic-bezier(.2,.75,.25,1) 380ms backwards;
          }

          .hero-content-inner .hero-profile-divider::before {
            transform-origin: right center;
          }

          .hero-content-inner > .hero-profile-age {
            animation: featuredTextEnter 480ms ease-out 480ms backwards;
          }
        }

        @media (prefers-reduced-motion: reduce) {

          .premium-hero-slider *,
          .premium-hero-slider *::before,
          .premium-hero-slider *::after {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>

      {/* ====================================
          MAIN FEATURED SLIDER
      ==================================== */}

      <section
        ref={sliderRef}
        tabIndex={0}
        className="premium-hero-slider"
        aria-label="Featured profiles"
        aria-roledescription="carousel"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
        onKeyDown={handleKeyDown}
      >
        {/* ==================================
            ORIGINAL PROFILE IMAGES
        ================================== */}

        {slides.map((slide, index) => (
          <img
            key={slide.image}
            src={slide.image}
            alt=""
            aria-hidden="true"
            className={`hero-slide-image ${
              index === currentIndex ? "hero-image-active" : ""
            }`}
            fetchPriority={index === 0 ? "high" : "low"}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
          />
        ))}

        {/* Dark Background Overlay */}

        <div className="hero-dark-overlay" aria-hidden="true" />

        {/* Golden Ambient Light */}

        <div className="hero-golden-ambient" aria-hidden="true" />

        {/* ==================================
            PROFILE CONTENT
        ================================== */}

        <div className="hero-main-content">
          <div
            className="hero-content-inner"
            role="group"
            aria-roledescription="slide"
            aria-label={`${currentIndex + 1} of ${slides.length}`}
            aria-live={shouldPause ? "polite" : "off"}
          >
            <React.Fragment key={currentIndex}>
              {/* Featured Badge */}

              <div className="hero-profile-badge">
                <Sparkles size={15} aria-hidden="true" />

                <span>Featured Profile</span>
              </div>

              {/* Original Profile Name */}

              <h2 className="hero-profile-heading">{currentSlide.heading}</h2>

              {/* Golden Divider */}

              <div className="hero-profile-divider" aria-hidden="true">
                <div className="hero-profile-diamond" />

                <div className="hero-profile-line" />
              </div>

              {/* Original Profile Age */}

              <p className="hero-profile-age">{currentSlide.age}</p>
            </React.Fragment>
          </div>
        </div>

        {/* ==================================
            DESKTOP CONTACT BUTTONS
        ================================== */}

        <div className="hero-contact-actions">
          {/* WhatsApp Button */}

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-contact-button hero-whatsapp-button"
            aria-label="Contact on WhatsApp"
          >
            <MessageCircle size={20} aria-hidden="true" />

            <span>WhatsApp</span>
          </a>

          {/* Contact Us Button */}

          <a
            href={`tel:${PHONE_NUMBER}`}
            className="hero-contact-button hero-call-button"
            aria-label="Contact Us"
          >
            <Phone size={18} aria-hidden="true" />

            <span>Contact Us</span>
          </a>
        </div>

        {/* ==================================
            BOTTOM NAVIGATION CONTROLS
        ================================== */}

        <div className="hero-slider-controls">
          {/* Slide Counter */}

          <div className="hero-slide-counter" aria-hidden="true">
            <span className="hero-current-number">
              {String(currentIndex + 1).padStart(2, "0")}
            </span>

            <div className="hero-counter-line" />

            <span className="hero-total-number">
              {String(slides.length).padStart(2, "0")}
            </span>
          </div>

          {/* Navigation Dots */}

          <div className="hero-navigation-dots">
            {slides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentIndex ? "true" : undefined}
                className={`hero-navigation-dot ${
                  index === currentIndex ? "hero-dot-active" : ""
                }`}
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </div>

          {/* Visible Play Pause Button */}

          <button
            type="button"
            className="hero-play-pause"
            onClick={() => {
              setIsPaused((previous) => !previous);
            }}
            aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
          >
            {isPaused ? (
              <Play size={16} fill="currentColor" aria-hidden="true" />
            ) : (
              <Pause size={16} fill="currentColor" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* ==================================
            GOLDEN PROGRESS BAR
        ================================== */}

        <div className="hero-slider-progress-track" aria-hidden="true">
          <div ref={progressRef} className="hero-slider-progress-fill" />
        </div>
      </section>
    </>
  );
};

export default AutoSlider;
