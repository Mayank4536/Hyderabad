import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  FaPhoneAlt,
  FaWhatsapp,
  FaTimes,
  FaCommentDots,
  FaCircle,
  FaLock,
  FaChevronRight,
} from "react-icons/fa";

// ==========================================
// ORIGINAL CONTACT CONFIGURATION
// ==========================================

const PHONE_NUMBER = "+919155740236";

const WHATSAPP_URL = "https://walink.me/87l1ee";

// ==========================================
// CONTACT BUTTON COMPONENT
// ==========================================

export default function Button() {
  const [isOpen, setIsOpen] = useState(false);

  const sidebarRef = useRef(null);

  const toggleRef = useRef(null);

  // ========================================
  // CLOSE CONTACT PANEL
  // ========================================

  const closePanel = () => {
    setIsOpen(false);
  };

  // ========================================
  // TOGGLE CONTACT PANEL
  // ========================================

  const togglePanel = () => {
    setIsOpen((previous) => !previous);
  };

  // ========================================
  // OUTSIDE CLICK AND ESCAPE SUPPORT
  // ========================================

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleOutsideClick = (event) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);

        toggleRef.current?.focus({
          preventScroll: true,
        });
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    document.addEventListener(
      "focusin",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );

      document.removeEventListener(
        "focusin",
        handleOutsideClick
      );
    };
  }, [isOpen]);

  // ========================================
  // CLOSE DESKTOP PANEL ON MOBILE
  // ========================================

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(max-width: 768px)"
    );

    const handleResize = (event) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    mediaQuery.addEventListener(
      "change",
      handleResize
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  return (
    <>
      <style>{`

        /* ======================================
           CONTACT DESIGN CONFIGURATION
        ====================================== */

        :root {
          --contact-gold: #e8c76a;
          --contact-light-gold: #fff0b3;
          --contact-dark-gold: #b88a25;

          --contact-black: #090909;
          --contact-green: #087c47;

          --contact-bar-height: 0px;
        }

        .premium-floating-sidebar,
        .premium-floating-sidebar *,
        .premium-floating-sidebar *::before,
        .premium-floating-sidebar *::after,
        .mobile-contact-bar,
        .mobile-contact-bar *,
        .mobile-contact-bar *::before,
        .mobile-contact-bar *::after {
          box-sizing: border-box;
        }

        /* ======================================
           DESKTOP FLOATING SIDEBAR
        ====================================== */

        .premium-floating-sidebar {
          position: fixed;

          top: 160px;
          left: 18px;

          display: flex;
          flex-direction: column;

          align-items: flex-start;

          width: max-content;

          max-width: calc(100vw - 36px);

          margin: 0;
          padding: 0;

          z-index: 40;

          isolation: isolate;

          pointer-events: none;
        }

        /* ======================================
           DESKTOP CONTACT TOGGLE
        ====================================== */

        .floating-toggle {
          position: relative;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          width: 58px;
          height: 58px;

          flex-shrink: 0;

          margin: 0;
          padding: 0;

          border: 1px solid
            rgba(255,225,145,0.65);

          border-radius: 17px;

          background: linear-gradient(
            135deg,
            #fff0b3 0%,
            #f1d27a 30%,
            #d4af37 70%,
            #bc902d 100%
          );

          color: #171208;

          cursor: pointer;

          pointer-events: auto;

          box-shadow:
            0 10px 28px rgba(0,0,0,0.45),
            0 0 18px rgba(212,175,55,0.16),
            inset 0 2px 3px
            rgba(255,255,255,0.4);

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease,
            background 0.25s ease;

          -webkit-tap-highlight-color:
            transparent;

          touch-action: manipulation;
        }

        /* Inner Golden Border */

        .floating-toggle::before {
          content: "";

          position: absolute;

          inset: 4px;

          border: 1px solid
            rgba(70,45,0,0.22);

          border-radius: 13px;

          pointer-events: none;
        }

        /* Toggle Icon */

        .floating-toggle-icon {
          position: relative;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          width: 100%;
          height: 100%;

          pointer-events: none;

          z-index: 1;
        }

        .floating-toggle-icon svg {
          display: block;

          flex-shrink: 0;
        }

        /* ======================================
           OPEN TOGGLE STATE
        ====================================== */

        .floating-toggle.toggle-open {
          color: #f5d779;

          background: linear-gradient(
            145deg,
            #252119,
            #101010
          );

          border-color:
            rgba(212,175,55,0.55);

          box-shadow:
            0 10px 30px rgba(0,0,0,0.55),
            0 0 18px rgba(212,175,55,0.12);
        }

        .floating-toggle.toggle-open::before {
          border-color:
            rgba(212,175,55,0.18);
        }

        /* ======================================
           GREEN STATUS INDICATOR
        ====================================== */

        .floating-status-dot {
          position: absolute;

          top: -3px;
          right: -3px;

          width: 14px;
          height: 14px;

          border: 3px solid #111111;

          border-radius: 50%;

          background: #25d366;

          box-shadow:
            0 0 8px rgba(37,211,102,0.35);

          pointer-events: none;

          z-index: 2;
        }

        /* ======================================
           PREMIUM DESKTOP CONTACT PANEL
        ====================================== */

        .floating-contact-panel {
          position: relative;

          width: 315px;
          max-width: calc(100vw - 36px);

          max-height:
            calc(100dvh - 255px);

          margin-top: 14px;

          padding: 0;

          overflow-x: hidden;
          overflow-y: auto;

          border: 1px solid
            rgba(212,175,55,0.32);

          border-radius: 21px;

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(212,175,55,0.1),
              transparent 65%
            ),
            linear-gradient(
              145deg,
              rgba(27,25,21,0.98),
              rgba(10,10,10,0.99)
            );

          -webkit-backdrop-filter: blur(20px);
          backdrop-filter: blur(20px);

          box-shadow:
            0 25px 70px rgba(0,0,0,0.65),
            0 5px 20px rgba(0,0,0,0.35),
            inset 0 1px 0
            rgba(255,255,255,0.05);

          opacity: 0;
          visibility: hidden;

          transform:
            translateY(-10px)
            scale(0.97);

          transform-origin: top left;

          pointer-events: none;

          transition:
            opacity 0.25s ease,
            visibility 0.25s ease,
            transform 0.25s ease;

          scrollbar-width: thin;

          scrollbar-color:
            #8b7135
            #111111;
        }

        /* Panel Open */

        .floating-contact-panel.panel-open {
          opacity: 1;
          visibility: visible;

          transform:
            translateY(0)
            scale(1);

          pointer-events: auto;
        }

        /* Golden Top Border */

        .floating-contact-panel::before {
          content: "";

          position: absolute;

          top: 0;
          left: 0;

          width: 100%;
          height: 2px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37,
            #fff0b3,
            #d4af37,
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           CONTACT PANEL HEADER
        ====================================== */

        .floating-panel-header {
          display: flex;

          flex-direction: column;

          align-items: flex-start;

          gap: 9px;

          padding: 23px 22px 20px;

          border-bottom: 1px solid
            rgba(212,175,55,0.14);
        }

        .floating-panel-title {
          margin: 0;
          padding: 0;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 28px;
          font-weight: 500;

          line-height: 1.25;

          letter-spacing: -0.4px;

          color: #f3d88d;
        }

        .floating-availability {
          display: inline-flex;

          align-items: center;

          gap: 8px;

          color: #c7c7c7;

          font-size: 12px;
          font-weight: 500;

          letter-spacing: 0.4px;

          line-height: 1.5;
        }

        .floating-availability svg {
          color: #25d366;

          flex-shrink: 0;
        }

        /* ======================================
           CONTACT ACTIONS
        ====================================== */

        .floating-actions {
          display: flex;

          flex-direction: column;

          gap: 12px;

          padding: 18px 16px;
        }

        .floating-action {
          position: relative;

          display: flex;

          align-items: center;

          gap: 13px;

          width: 100%;

          min-height: 74px;

          padding: 13px;

          border-radius: 14px;

          text-decoration: none;

          cursor: pointer;

          overflow: hidden;

          transition:
            background 0.25s ease,
            border-color 0.25s ease,
            transform 0.25s ease;

          -webkit-tap-highlight-color:
            transparent;

          touch-action: manipulation;
        }

        /* ======================================
           DESKTOP CALL BUTTON
        ====================================== */

        .floating-call {
          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.13),
            rgba(212,175,55,0.035)
          );

          border: 1px solid
            rgba(212,175,55,0.24);
        }

        .floating-call .floating-action-icon {
          color: #201705;

          background: linear-gradient(
            135deg,
            #fff0b3,
            #e8c76a,
            #c69a31
          );

          box-shadow:
            0 5px 14px
            rgba(212,175,55,0.16);
        }

        .floating-call .floating-action-title {
          color: #f5d779;
        }

        .floating-call .floating-action-arrow {
          color: #d4af37;
        }

        /* ======================================
           DESKTOP WHATSAPP BUTTON
        ====================================== */

        .floating-whatsapp {
          background: linear-gradient(
            135deg,
            rgba(37,211,102,0.12),
            rgba(37,211,102,0.03)
          );

          border: 1px solid
            rgba(37,211,102,0.23);
        }

        .floating-whatsapp .floating-action-icon {
          color: #ffffff;

          background: linear-gradient(
            135deg,
            #159953,
            #087c47
          );

          box-shadow:
            0 5px 14px
            rgba(37,211,102,0.14);
        }

        .floating-whatsapp .floating-action-title {
          color: #62e49b;
        }

        .floating-whatsapp .floating-action-arrow {
          color: #46d986;
        }

        /* ======================================
           CONTACT ACTION ICON
        ====================================== */

        .floating-action-icon {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          width: 45px;
          height: 45px;

          flex-shrink: 0;

          border-radius: 13px;

          pointer-events: none;
        }

        .floating-action-icon svg {
          display: block;

          flex-shrink: 0;
        }

        /* ======================================
           ACTION TEXT
        ====================================== */

        .floating-action-content {
          display: flex;

          flex-direction: column;

          gap: 4px;

          flex: 1;

          min-width: 0;

          pointer-events: none;
        }

        .floating-action-title {
          font-size: 16px;

          font-weight: 600;

          line-height: 1.3;

          letter-spacing: 0.1px;
        }

        .floating-action-subtitle {
          font-size: 12px;

          font-weight: 400;

          line-height: 1.5;

          color: #bdbdbd;
        }

        .floating-action-arrow {
          display: block;

          flex-shrink: 0;

          margin-right: 3px;

          pointer-events: none;

          transition:
            transform 0.25s ease;
        }

        /* ======================================
           PANEL FOOTER
        ====================================== */

        .floating-panel-footer {
          display: flex;

          align-items: center;
          justify-content: center;

          gap: 8px;

          padding: 15px 12px 17px;

          border-top: 1px solid
            rgba(212,175,55,0.13);

          color: #bcb6a7;

          font-size: 11px;

          font-weight: 500;

          letter-spacing: 0.45px;

          text-align: center;
        }

        .floating-panel-footer svg {
          color: #d4af37;

          flex-shrink: 0;
        }

        /* ======================================
           DESKTOP HOVER EFFECTS
        ====================================== */

        @media (hover: hover) and (pointer: fine) {

          .floating-toggle:hover {
            transform: translateY(-3px);

            box-shadow:
              0 14px 35px rgba(0,0,0,0.55),
              0 0 25px rgba(212,175,55,0.25);
          }

          .floating-action:hover {
            transform: translateY(-2px);
          }

          .floating-call:hover {
            border-color:
              rgba(212,175,55,0.55);

            background: linear-gradient(
              135deg,
              rgba(212,175,55,0.2),
              rgba(212,175,55,0.07)
            );
          }

          .floating-whatsapp:hover {
            border-color:
              rgba(37,211,102,0.45);

            background: linear-gradient(
              135deg,
              rgba(37,211,102,0.18),
              rgba(37,211,102,0.06)
            );
          }

          .floating-action:hover
          .floating-action-arrow {
            transform: translateX(3px);
          }

          .mobile-contact-button:hover {
            filter: brightness(1.06);
          }
        }

        /* ======================================
           BUTTON CLICK EFFECT
        ====================================== */

        .floating-toggle:active {
          transform: scale(0.95);
        }

        .floating-action:active {
          transform: scale(0.98);
        }

        /* ======================================
           KEYBOARD ACCESSIBILITY
        ====================================== */

        .floating-toggle:focus-visible,
        .floating-action:focus-visible,
        .mobile-contact-button:focus-visible {
          outline: 2px solid #f5d779;

          outline-offset: 3px;
        }

        /* ======================================
           SHORT DESKTOP SCREEN
        ====================================== */

        @media (min-width: 769px)
        and (max-height: 620px) {

          .premium-floating-sidebar {
            top: 70px;
          }

          .floating-contact-panel {
            max-height: calc(100dvh - 160px);
          }

          .floating-panel-header {
            padding: 17px 20px;
          }

          .floating-actions {
            padding: 14px;

            gap: 10px;
          }
        }

        /* ======================================
           MOBILE BAR HIDDEN ON DESKTOP
        ====================================== */

        .mobile-contact-bar {
          display: none;
        }

        .mobile-contact-space {
          display: none;
        }

        /* ======================================
           MOBILE FIXED CONTACT BAR
        ====================================== */

        @media (max-width: 768px) {

          :root {
            --contact-bar-height: 74px;
          }

          /* Hide Desktop Contact Panel */

          .premium-floating-sidebar {
            display: none;
          }

          /* Footer Content Spacing */

          .mobile-contact-space {
            display: block;

            width: 100%;

            height: calc(
              var(--contact-bar-height) +
              env(safe-area-inset-bottom, 0px)
            );

            flex-shrink: 0;

            pointer-events: none;

            background: #080808;
          }

          /* Fixed Bottom Navigation */

          .mobile-contact-bar {
            position: fixed;

            left: 0;
            right: 0;
            bottom: 0;

            display: grid;

            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            align-items: center;

            gap: 12px;

            width: 100%;

            min-height: calc(
              var(--contact-bar-height) +
              env(safe-area-inset-bottom, 0px)
            );

            margin: 0;

            padding:
              11px
              max(14px, env(safe-area-inset-right, 0px))
              calc(
                11px +
                env(safe-area-inset-bottom, 0px)
              )
              max(14px, env(safe-area-inset-left, 0px));

            background: linear-gradient(
              180deg,
              rgba(20,19,16,0.98),
              rgba(7,7,7,0.99)
            );

            border-top: 1px solid
              rgba(212,175,55,0.25);

            box-shadow:
              0 -8px 30px rgba(0,0,0,0.42);

            -webkit-backdrop-filter: blur(18px);
            backdrop-filter: blur(18px);

            z-index: 40;

            isolation: isolate;
          }

          /* Premium Top Golden Line */

          .mobile-contact-bar::before {
            content: "";

            position: absolute;

            top: 0;
            left: 0;

            width: 100%;
            height: 1px;

            background: linear-gradient(
              90deg,
              transparent,
              rgba(212,175,55,0.4),
              rgba(245,215,121,0.9),
              rgba(212,175,55,0.4),
              transparent
            );

            pointer-events: none;
          }

          /* ====================================
             MOBILE CONTACT BUTTONS
          ==================================== */

          .mobile-contact-button {
            position: relative;

            display: inline-flex;

            align-items: center;
            justify-content: center;

            gap: 10px;

            width: 100%;

            min-width: 0;

            height: 51px;

            margin: 0;
            padding: 0 12px;

            border-radius: 12px;

            text-decoration: none;

            font-size: 16px;

            font-weight: 600;

            line-height: 1.3;

            letter-spacing: 0.15px;

            white-space: nowrap;

            cursor: pointer;

            overflow: hidden;

            user-select: none;

            -webkit-user-select: none;

            -webkit-tap-highlight-color:
              transparent;

            touch-action: manipulation;

            transition:
              transform 0.2s ease,
              filter 0.2s ease,
              box-shadow 0.2s ease;
          }

          .mobile-contact-button svg {
            display: block;

            flex-shrink: 0;

            pointer-events: none;
          }

          .mobile-contact-button span {
            pointer-events: none;
          }

          /* ====================================
             MOBILE GOLDEN CALL BUTTON
          ==================================== */

          .mobile-call-button {
            color: #1b1405;

            background: linear-gradient(
              125deg,
              #fff0b3 0%,
              #f2d37b 30%,
              #e3be55 65%,
              #c99c32 100%
            );

            border: 1px solid
              rgba(255,230,160,0.65);

            box-shadow:
              0 5px 15px
              rgba(212,175,55,0.15),
              inset 0 1px 2px
              rgba(255,255,255,0.35);
          }

          .mobile-call-button svg {
            color: #211706;
          }

          /* ====================================
             MOBILE WHATSAPP BUTTON
          ==================================== */

          .mobile-whatsapp-button {
            color: #ffffff;

            background: linear-gradient(
              125deg,
              #10844b 0%,
              #087a45 55%,
              #056438 100%
            );

            border: 1px solid
              rgba(87,230,143,0.35);

            box-shadow:
              0 5px 15px
              rgba(0,145,75,0.16),
              inset 0 1px 2px
              rgba(255,255,255,0.12);
          }

          .mobile-whatsapp-button svg {
            color: #ffffff;
          }

          /* Mobile Press Effect */

          .mobile-contact-button:active {
            transform: scale(0.97);

            filter: brightness(0.95);
          }

          /* ====================================
             GO TO TOP BUTTON POSITION FIX
          ==================================== */

          .Wrapper .top-btn {
            bottom: calc(
              var(--contact-bar-height) +
              14px +
              env(safe-area-inset-bottom, 0px)
            );

            right: 14px;
          }
        }

        /* ======================================
           SMALL MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 480px) {

          :root {
            --contact-bar-height: 68px;
          }

          .mobile-contact-bar {
            gap: 10px;

            padding-top: 9px;

            padding-right:
              max(11px, env(safe-area-inset-right, 0px));

            padding-bottom: calc(
              9px +
              env(safe-area-inset-bottom, 0px)
            );

            padding-left:
              max(11px, env(safe-area-inset-left, 0px));
          }

          .mobile-contact-button {
            height: 49px;

            gap: 8px;

            padding: 0 10px;

            border-radius: 11px;

            font-size: 15px;

            font-weight: 600;
          }

          .mobile-call-button svg {
            width: 16px;
            height: 16px;
          }

          .mobile-whatsapp-button svg {
            width: 21px;
            height: 21px;
          }

          .Wrapper .top-btn {
            right: 12px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE
        ====================================== */

        @media (max-width: 380px) {

          :root {
            --contact-bar-height: 64px;
          }

          .mobile-contact-bar {
            gap: 8px;

            padding-top: 8px;

            padding-right:
              max(9px, env(safe-area-inset-right, 0px));

            padding-bottom: calc(
              8px +
              env(safe-area-inset-bottom, 0px)
            );

            padding-left:
              max(9px, env(safe-area-inset-left, 0px));
          }

          .mobile-contact-button {
            height: 47px;

            gap: 7px;

            font-size: 14px;

            border-radius: 10px;

            padding: 0 7px;
          }

          .mobile-call-button svg {
            width: 15px;
            height: 15px;
          }

          .mobile-whatsapp-button svg {
            width: 20px;
            height: 20px;
          }
        }

        /* ======================================
           VERY SMALL MOBILE
        ====================================== */

        @media (max-width: 320px) {

          .mobile-contact-button {
            font-size: 13px;

            gap: 5px;

            padding: 0 5px;
          }

          .mobile-contact-bar {
            gap: 7px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .floating-toggle,
          .floating-contact-panel,
          .floating-action,
          .floating-action-arrow,
          .mobile-contact-button {
            animation: none !important;

            transition: none !important;
          }
        }

      `}</style>

      {/* ====================================
          DESKTOP FLOATING CONTACT PANEL
      ==================================== */}

      <div
        ref={sidebarRef}
        className="premium-floating-sidebar"
      >
        {/* Contact Toggle */}

        <button
          ref={toggleRef}
          type="button"
          onClick={togglePanel}
          className={`floating-toggle ${
            isOpen ? "toggle-open" : ""
          }`}
          aria-label={
            isOpen
              ? "Close contact panel"
              : "Open contact panel"
          }
          aria-expanded={isOpen}
          aria-controls="floating-contact-panel"
        >
          <span className="floating-toggle-icon">
            {isOpen ? (
              <FaTimes
                size={21}
                aria-hidden="true"
              />
            ) : (
              <FaCommentDots
                size={25}
                aria-hidden="true"
              />
            )}
          </span>

          {!isOpen && (
            <span
              className="floating-status-dot"
              aria-hidden="true"
            />
          )}
        </button>

        {/* ==================================
            CONTACT PANEL
        ================================== */}

        <div
          id="floating-contact-panel"
          className={`floating-contact-panel ${
            isOpen ? "panel-open" : ""
          }`}
          aria-hidden={!isOpen}
        >
          {/* Original Header */}

          <div className="floating-panel-header">

            <div className="floating-panel-title">
              Contact Us
            </div>

            <div className="floating-availability">

              <FaCircle
                size={8}
                aria-hidden="true"
              />

              <span>Get in Touch</span>

            </div>

          </div>

          {/* Contact Options */}

          <div className="floating-actions">

            {/* Desktop Call Now */}

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="floating-action floating-call"
              aria-label="Call Now"
              tabIndex={isOpen ? 0 : -1}
              onClick={closePanel}
            >
              <span className="floating-action-icon">

                <FaPhoneAlt
                  size={18}
                  aria-hidden="true"
                />

              </span>

              <span className="floating-action-content">

                <span className="floating-action-title">
                  Call Now
                </span>

                <span className="floating-action-subtitle">
                  Contact us by phone
                </span>

              </span>

              <FaChevronRight
                size={12}
                className="floating-action-arrow"
                aria-hidden="true"
              />

            </a>

            {/* Desktop WhatsApp */}

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="floating-action floating-whatsapp"
              aria-label="Contact on WhatsApp"
              tabIndex={isOpen ? 0 : -1}
              onClick={closePanel}
            >
              <span className="floating-action-icon">

                <FaWhatsapp
                  size={24}
                  aria-hidden="true"
                />

              </span>

              <span className="floating-action-content">

                <span className="floating-action-title">
                  WhatsApp
                </span>

                <span className="floating-action-subtitle">
                  Send a message
                </span>

              </span>

              <FaChevronRight
                size={12}
                className="floating-action-arrow"
                aria-hidden="true"
              />

            </a>

          </div>

          {/* Original Contact Footer */}

          <div className="floating-panel-footer">

            <FaLock
              size={11}
              aria-hidden="true"
            />

            <span>Private & Confidential</span>

          </div>

        </div>

      </div>

      {/* ====================================
          MOBILE FOOTER SPACING
      ==================================== */}

      <div
        className="mobile-contact-space"
        aria-hidden="true"
      />

      {/* ====================================
          MOBILE FIXED BOTTOM CONTACT BAR
      ==================================== */}

      <nav
        className="mobile-contact-bar"
        aria-label="Contact options"
      >
        {/* Mobile Call Now */}

        <a
          href={`tel:${PHONE_NUMBER}`}
          className="mobile-contact-button mobile-call-button"
          aria-label="Call Now"
        >
          <FaPhoneAlt
            size={17}
            aria-hidden="true"
          />

          <span>Call Now</span>

        </a>

        {/* Mobile WhatsApp */}

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-contact-button mobile-whatsapp-button"
          aria-label="Contact on WhatsApp"
        >
          <FaWhatsapp
            size={22}
            aria-hidden="true"
          />

          <span>WhatsApp</span>

        </a>

      </nav>
    </>
  );
}