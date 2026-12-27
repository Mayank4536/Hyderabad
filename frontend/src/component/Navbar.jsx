import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  NavLink,
  useLocation,
} from "react-router-dom";

import {
  Menu,
  X,
  Send,
  Home,
  Users,
  MapPin,
  Info,
  CircleHelp,
  ShieldCheck,
  Sparkles,
  ChevronRight,
} from "lucide-react";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const SITE_URL = "https://www.4uescort.in/";

const TELEGRAM_CHANNEL = "";

const TELEGRAM_URL =
  TELEGRAM_CHANNEL ||
  `https://t.me/share/url?url=${encodeURIComponent(
    SITE_URL
  )}&text=${encodeURIComponent("4uescort")}`;

const LOGO_IMAGE =
  "https://img.freepik.com/free-photo/woman-showcasing-jewelry-her-hands_1400-20.jpg";

const announcement =
  "Hyderabad Call Girls | Available In Cash Payment Genuine Profiles";

// ==========================================
// DESKTOP NAVIGATION
// ==========================================

const navigation = [
  {
    name: "Home",
    href: "/",
    icon: Home,
  },
  {
    name: "Profiles",
    href: "/all-profile",
    icon: Users,
  },
  {
    name: "About",
    href: "/about",
    icon: Info,
  },
  {
    name: "Location",
    href: "/locations",
    icon: MapPin,
  },
];

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const mobileNavigation = [
  ...navigation,
  {
    name: "FAQs",
    href: "/faqs",
    icon: CircleHelp,
  },
  {
    name: "Privacy Policy",
    href: "/privacy-policy",
    icon: ShieldCheck,
  },
];

// ==========================================
// PREMIUM MODEL LOGO
// ==========================================

const PremiumLogo = () => {
  const [imageError, setImageError] =
    useState(false);

  return (
    <div className="luxury-brand-container">

      {/* Model Image */}

      <div className="luxury-portrait-frame">
        <div className="luxury-portrait-inner">
          {!imageError ? (
            <img
              src={LOGO_IMAGE}
              alt=""
              width="58"
              height="58"
              loading="eager"
              decoding="async"
              draggable="false"
              className="luxury-model-image"
              onError={() => setImageError(true)}
            />
          ) : (
            <span className="luxury-logo-fallback">
              4U
            </span>
          )}
        </div>

        <span
          className="luxury-logo-sparkle"
          aria-hidden="true"
        >
          <Sparkles
            size={13}
            strokeWidth={2}
          />
        </span>
      </div>

      {/* Brand Name */}

      <div className="luxury-brand-text">
        <span className="luxury-brand-name">
          4uescort
        </span>

        <div className="luxury-brand-subtitle">
          <span className="luxury-brand-line" />

          <span>HYDERABAD</span>

          <span className="luxury-brand-line" />
        </div>
      </div>
    </div>
  );
};

// ==========================================
// TELEGRAM BUTTON
// ==========================================

const TelegramButton = ({
  mobile = false,
  onClick,
}) => {
  return (
    <a
      href={TELEGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="premium-telegram"
      onClick={onClick}
      aria-label={
        TELEGRAM_CHANNEL
          ? "Join Telegram channel"
          : "Share on Telegram"
      }
    >
      <Send
        size={19}
        strokeWidth={2}
        aria-hidden="true"
      />

      <span>
        {TELEGRAM_CHANNEL
          ? mobile
            ? "Join Our Telegram Channel !!"
            : "Join Telegram !!"
          : "Share on Telegram"}
      </span>
    </a>
  );
};

// ==========================================
// MAIN NAVBAR COMPONENT
// ==========================================

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navbarRef = useRef(null);
  const menuButtonRef = useRef(null);

  const { pathname } = useLocation();

  // ========================================
  // OPEN AND CLOSE MENU
  // ========================================

  const toggleMenu = () => {
    setIsOpen((previous) => !previous);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  // ========================================
  // CLOSE MENU ON ROUTE CHANGE
  // ========================================

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // ========================================
  // OUTSIDE CLICK AND ESCAPE KEY
  // ========================================

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);

        menuButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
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

    window.addEventListener(
      "resize",
      handleResize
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

      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, [isOpen]);

  // ========================================
  // NO BODY SCROLL LOCK
  // ========================================

  return (
    <>
      <style>{`

        /* ======================================
           MAIN NAVBAR
        ====================================== */

        .premium-navbar {
          position: relative;
          display: block;

          width: 100%;

          margin: 0 !important;
          padding: 0 !important;

          border: none !important;
          border-radius: 0 !important;

          background: #080808;

          box-shadow: none !important;

          overflow: visible;

          isolation: isolate;

          z-index: 1000;
        }

        .premium-navbar *,
        .premium-navbar *::before,
        .premium-navbar *::after {
          box-sizing: border-box;
        }

        /* ======================================
           REMOVE NAVBAR AND SLIDER GAP
        ====================================== */

        .premium-hero-slider {
          display: block;

          margin-top: 0 !important;
          padding-top: 0 !important;

          border-top: none !important;

          border-top-left-radius: 0 !important;
          border-top-right-radius: 0 !important;
        }

        .premium-navbar + :is(div,main,section):has(
          > .premium-hero-slider:first-child
        ) {
          margin-top: 0 !important;
          padding-top: 0 !important;
          border-top: none !important;
        }

        /* ======================================
           NAVBAR BACKGROUND
        ====================================== */

        .premium-glass {
          position: relative;

          width: 100%;

          margin: 0 !important;
          padding: 0 !important;

          border: none !important;
          border-radius: 0 !important;

          background:
            radial-gradient(
              ellipse at 15% 50%,
              rgba(212,175,55,0.055),
              transparent 42%
            ),
            linear-gradient(
              110deg,
              #080808,
              #101010,
              #070707
            );

          box-shadow: none !important;

          overflow: visible;
        }

        /* ======================================
           ANNOUNCEMENT BANNER
        ====================================== */

        .premium-banner {
          position: relative;

          width: 100%;

          overflow: hidden;

          padding: 10px 0;
          margin: 0;

          background: linear-gradient(
            90deg,
            #090909,
            #211a0c,
            #090909
          );

          border-bottom:
            1px solid rgba(212,175,55,0.18);
        }

        .premium-marquee {
          display: flex;

          align-items: center;

          width: max-content;

          animation:
            navbarMarquee 26s linear infinite;
        }

        .premium-marquee:hover {
          animation-play-state: paused;
        }

        .premium-marquee-group {
          display: flex;
          align-items: center;

          flex-shrink: 0;
        }

        .premium-marquee-item {
          display: flex;
          align-items: center;

          gap: 16px;

          padding: 0 32px;

          white-space: nowrap;

          color: #f5d779;

          font-size: 14px;
          font-weight: 500;

          letter-spacing: 0.35px;
        }

        .premium-marquee-item svg {
          color: #d4af37;

          flex-shrink: 0;
        }

        @keyframes navbarMarquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        .premium-banner::before,
        .premium-banner::after {
          content: "";

          position: absolute;

          top: 0;
          bottom: 0;

          width: 35px;

          z-index: 2;

          pointer-events: none;
        }

        .premium-banner::before {
          left: 0;

          background: linear-gradient(
            to right,
            #090909,
            transparent
          );
        }

        .premium-banner::after {
          right: 0;

          background: linear-gradient(
            to left,
            #090909,
            transparent
          );
        }

        /* ======================================
           NAVBAR CONTAINER
        ====================================== */

        .premium-navbar-container {
          position: relative;

          width: 100%;

          max-width: 1350px;

          margin: 0 auto;

          padding: 0 32px;

          z-index: 20;
        }

        .premium-navbar-row {
          position: relative;

          display: flex;

          justify-content: space-between;
          align-items: center;

          width: 100%;
          height: 88px;

          gap: 20px;

          margin: 0;
          padding: 0;

          z-index: 20;
        }

        /* ======================================
           PREMIUM LOGO
        ====================================== */

        .premium-brand {
          display: inline-flex;

          align-items: center;

          flex-shrink: 0;

          text-decoration: none;

          line-height: 1;

          -webkit-tap-highlight-color:
            transparent;
        }

        .luxury-brand-container {
          position: relative;

          display: inline-flex;

          align-items: center;

          gap: 12px;
        }

        /* ======================================
           MODEL IMAGE FRAME
        ====================================== */

        .luxury-portrait-frame {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: center;

          width: 61px;
          height: 61px;

          flex-shrink: 0;

          padding: 2px;

          border-radius: 50%;

          background: linear-gradient(
            135deg,
            #fff1b8 0%,
            #e8c76a 20%,
            #8c6419 45%,
            #f9db83 70%,
            #b88a25 100%
          );

          box-shadow:
            0 0 15px rgba(212,175,55,0.18),
            0 5px 15px rgba(0,0,0,0.55);
        }

        .luxury-portrait-inner {
          position: relative;

          display: flex;

          justify-content: center;
          align-items: center;

          width: 100%;
          height: 100%;

          border-radius: 50%;

          border: 2px solid #0c0c0c;

          overflow: hidden;

          background: #17130b;
        }

        .luxury-model-image {
          display: block;

          width: 100%;
          height: 100%;

          object-fit: cover;

          object-position: center 25%;

          border-radius: 50%;

          filter:
            brightness(1.04)
            contrast(1.04)
            saturate(0.95);

          transition: transform 0.35s ease;
        }

        .luxury-logo-fallback {
          font-size: 21px;
          font-weight: 800;

          color: #f5d779;

          letter-spacing: -1px;
        }

        .luxury-logo-sparkle {
          position: absolute;

          right: -3px;
          bottom: 1px;

          width: 20px;
          height: 20px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: linear-gradient(
            135deg,
            #fff1b8,
            #d4af37
          );

          color: #171208;

          border: 2px solid #0a0a0a;

          box-shadow:
            0 2px 8px rgba(0,0,0,0.5);

          pointer-events: none;
        }

        /* ======================================
           GOLDEN BRAND TYPOGRAPHY
        ====================================== */

        .luxury-brand-text {
          display: flex;

          flex-direction: column;

          justify-content: center;

          gap: 5px;
        }

        .luxury-brand-name {
          display: inline-block;

          font-size: 35px;
          font-weight: 900;

          letter-spacing: -1.8px;

          line-height: 1.08;

          white-space: nowrap;

          background: linear-gradient(
            120deg,
            #fff3bc 0%,
            #f7da7c 25%,
            #d4af37 52%,
            #f5d779 75%,
            #fff1b8 100%
          );

          color: #e8c76a;

          -webkit-background-clip: text;
          background-clip: text;

          -webkit-text-fill-color: transparent;
        }

        .luxury-brand-subtitle {
          display: flex;

          align-items: center;
          justify-content: space-between;

          gap: 7px;

          width: 100%;

          font-size: 9px;
          font-weight: 500;

          letter-spacing: 2.8px;

          color: #c7ad70;

          line-height: 1;

          white-space: nowrap;
        }

        .luxury-brand-line {
          height: 1px;

          flex: 1;

          background: linear-gradient(
            90deg,
            transparent,
            #b8974b
          );
        }

        .luxury-brand-line:last-child {
          transform: rotate(180deg);
        }

        @media (hover: hover) {
          .premium-brand:hover
          .luxury-model-image {
            transform: scale(1.08);
          }
        }

        /* ======================================
           DESKTOP NAVIGATION
        ====================================== */

        .premium-desktop-links {
          display: flex;

          align-items: center;

          gap: 25px;
        }

        .premium-nav-link {
          position: relative;

          display: inline-flex;

          align-items: center;

          gap: 8px;

          padding: 13px 7px;

          font-size: 14px;
          font-weight: 600;

          letter-spacing: 0.5px;

          text-transform: uppercase;
          text-decoration: none;

          color: #e5e5e5;

          white-space: nowrap;

          transition: color 0.25s ease;
        }

        .premium-nav-link::after {
          content: "";

          position: absolute;

          left: 0;
          right: 0;
          bottom: 3px;

          height: 2px;

          background: linear-gradient(
            90deg,
            transparent,
            #f5d779,
            transparent
          );

          transform: scaleX(0);

          transition: transform 0.25s ease;
        }

        .premium-nav-link:hover,
        .premium-nav-link.active {
          color: #f5d779;
        }

        .premium-nav-link:hover::after,
        .premium-nav-link.active::after {
          transform: scaleX(1);
        }

        /* ======================================
           TELEGRAM BUTTON
        ====================================== */

        .premium-telegram {
          position: relative;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 10px;

          min-height: 50px;

          padding: 13px 25px;

          border-radius: 50px;

          border: 1px solid
            rgba(255,235,170,0.65);

          background: linear-gradient(
            120deg,
            #b88a25,
            #f8dc83,
            #d4af37,
            #f8dc83
          );

          color: #171208;

          font-size: 15px;
          font-weight: 700;

          white-space: nowrap;

          text-decoration: none;

          cursor: pointer;

          pointer-events: auto;

          touch-action: manipulation;

          box-shadow:
            0 5px 18px rgba(212,175,55,0.18);

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .premium-telegram:hover {
          transform: translateY(-2px);

          box-shadow:
            0 8px 28px rgba(212,175,55,0.32);

          color: #060606;
        }

        .premium-telegram:active {
          transform: scale(0.98);
        }

        /* ======================================
           MOBILE HAMBURGER AND CROSS BUTTON
        ====================================== */

        .premium-menu-button {
          position: relative;

          display: none;

          justify-content: center;
          align-items: center;

          width: 48px;
          height: 48px;

          flex-shrink: 0;

          padding: 0;
          margin: 0;

          border-radius: 12px;

          border: 1px solid
            rgba(212,175,55,0.32);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.12),
            rgba(212,175,55,0.04)
          );

          color: #f5d779;

          cursor: pointer;

          pointer-events: auto !important;

          touch-action: manipulation;

          user-select: none;

          -webkit-user-select: none;

          -webkit-tap-highlight-color:
            transparent;

          z-index: 30;
        }

        .premium-menu-button svg {
          display: block;

          pointer-events: none;

          flex-shrink: 0;
        }

        .premium-menu-button:hover {
          background: rgba(212,175,55,0.15);
        }

        .premium-menu-button.menu-open {
          background: rgba(212,175,55,0.16);

          border-color:
            rgba(245,215,121,0.55);

          color: #ffe49a;
        }

        .premium-menu-button:active {
          background: rgba(212,175,55,0.22);
        }

        /* ======================================
           KEYBOARD ACCESSIBILITY
        ====================================== */

        .premium-menu-button:focus-visible,
        .premium-nav-link:focus-visible,
        .premium-mobile-link:focus-visible,
        .premium-telegram:focus-visible,
        .premium-brand:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        /* ======================================
           MOBILE DROPDOWN SCROLL FIX
        ====================================== */

        .premium-mobile-menu {
          position: absolute;

          display: none;

          top: 100%;
          left: 0;
          right: 0;

          width: 100%;

          margin: 0;
          padding: 0;

          background: #0b0b0b;

          border-top:
            1px solid rgba(212,175,55,0.16);

          box-shadow:
            0 18px 35px rgba(0,0,0,0.48);

          max-height: calc(100vh - 190px);

          max-height: max(
            120px,
            calc(
              100dvh - 190px -
              env(safe-area-inset-bottom, 0px)
            )
          );

          overflow-x: hidden;
          overflow-y: auto;

          overscroll-behavior-y: auto;

          touch-action: pan-y pinch-zoom;

          -webkit-overflow-scrolling: touch;

          pointer-events: auto;

          z-index: 10;
        }

        .premium-mobile-content {
          padding: 15px 16px 22px;
        }

        /* ======================================
           MOBILE NAVIGATION LINKS
        ====================================== */

        .premium-mobile-link {
          display: flex;

          justify-content: space-between;
          align-items: center;

          width: 100%;

          min-height: 55px;

          padding: 10px 14px;

          margin-bottom: 7px;

          border-radius: 12px;

          border: 1px solid transparent;

          color: #e5e5e5;

          text-decoration: none;

          font-size: 15px;
          font-weight: 500;

          cursor: pointer;

          -webkit-tap-highlight-color:
            transparent;
        }

        .premium-mobile-link:hover,
        .premium-mobile-link.active {
          background: rgba(212,175,55,0.08);

          border-color:
            rgba(212,175,55,0.2);

          color: #f5d779;
        }

        .premium-mobile-link-left {
          display: flex;

          align-items: center;

          gap: 13px;
        }

        .premium-mobile-icon {
          display: flex;

          align-items: center;
          justify-content: center;

          width: 36px;
          height: 36px;

          border-radius: 9px;

          background: rgba(212,175,55,0.1);

          color: #d4af37;
        }

        .premium-mobile-telegram {
          padding-top: 18px;

          margin-top: 18px;

          border-top:
            1px solid rgba(255,255,255,0.08);
        }

        .premium-mobile-telegram
        .premium-telegram {
          width: 100%;

          white-space: normal;
        }

        /* ======================================
           TABLET RESPONSIVE
        ====================================== */

        @media (max-width: 1150px) {
          .premium-desktop-links {
            gap: 12px;
          }

          .premium-nav-link {
            font-size: 13px;
            padding: 12px 5px;
          }

          .luxury-brand-name {
            font-size: 31px;
          }

          .luxury-portrait-frame {
            width: 54px;
            height: 54px;
          }

          .premium-telegram {
            padding: 13px 18px;
            font-size: 14px;
          }
        }

        @media (max-width: 1023px) {
          .premium-desktop-links,
          .premium-desktop-telegram {
            display: none;
          }

          .premium-menu-button {
            display: inline-flex;
          }

          .premium-mobile-menu {
            display: block;
          }

          .premium-navbar-container {
            padding: 0 22px;
          }

          .premium-navbar-row {
            height: 78px;
          }
        }

        /* ======================================
           MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 640px) {
          .premium-navbar-container {
            padding: 0 15px;
          }

          .premium-navbar-row {
            height: 72px;
          }

          .luxury-brand-container {
            gap: 9px;
          }

          .luxury-portrait-frame {
            width: 49px;
            height: 49px;
          }

          .luxury-logo-sparkle {
            width: 17px;
            height: 17px;

            right: -2px;
            bottom: 0;
          }

          .luxury-logo-sparkle svg {
            width: 10px;
            height: 10px;
          }

          .luxury-brand-name {
            font-size: 29px;
            letter-spacing: -1.5px;
          }

          .luxury-brand-subtitle {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .luxury-brand-text {
            gap: 4px;
          }

          .premium-menu-button {
            width: 44px;
            height: 44px;

            border-radius: 10px;
          }

          .premium-banner {
            padding: 8px 0;
          }

          .premium-marquee-item {
            font-size: 12px;

            gap: 12px;

            padding: 0 23px;
          }

          .premium-banner::before,
          .premium-banner::after {
            width: 18px;
          }
        }

        /* ======================================
           SMALL MOBILE
        ====================================== */

        @media (max-width: 380px) {
          .premium-navbar-container {
            padding: 0 12px;
          }

          .premium-navbar-row {
            height: 67px;

            gap: 10px;
          }

          .luxury-portrait-frame {
            width: 44px;
            height: 44px;
          }

          .luxury-brand-name {
            font-size: 26px;
          }

          .luxury-brand-subtitle {
            font-size: 7px;

            letter-spacing: 1.8px;
          }

          .premium-menu-button {
            width: 41px;
            height: 41px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {
          .premium-marquee {
            animation: none;
          }

          .premium-nav-link,
          .premium-nav-link::after,
          .premium-telegram,
          .luxury-model-image {
            transition: none;
          }
        }

        @media (prefers-reduced-motion: no-preference) {
          .luxury-brand-container .luxury-brand-name {
            background-image:
              linear-gradient(110deg, transparent 42%, #fff 50%, transparent 58%),
              linear-gradient(120deg, #fff3bc 0%, #f7da7c 25%, #d4af37 52%, #f5d779 75%, #fff1b8 100%);
            background-size: 300% 100%, 100% 100%;
            background-repeat: no-repeat;
            animation: fourUShine 5s ease-in-out infinite;
          }

          @keyframes fourUShine {
            0% { background-position: 100% 0, 0 0; }
            35%, 100% { background-position: 0% 0, 0 0; }
          }
        }

      `}</style>

      {/* ======================================
          MAIN NAVBAR
      ====================================== */}

      <nav
        ref={navbarRef}
        className="premium-navbar"
        aria-label="Main navigation"
      >
        {/* Announcement Banner */}

        <div className="premium-banner">
          <div className="premium-marquee">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="premium-marquee-group"
                aria-hidden={group === 1}
              >
                {Array.from(
                  { length: 5 },
                  (_, index) => (
                    <div
                      key={index}
                      className="premium-marquee-item"
                      aria-hidden={index !== 0}
                    >
                      <Sparkles size={16} />

                      <span>{announcement}</span>

                      <Sparkles size={16} />
                    </div>
                  )
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ====================================
            MAIN NAVIGATION
        ==================================== */}

        <div className="premium-glass">
          <div className="premium-navbar-container">
            <div className="premium-navbar-row">

              {/* Premium Model Logo */}

              <NavLink
                to="/"
                end
                className="premium-brand"
                aria-label="4uescort Hyderabad Home"
                onClick={closeMenu}
              >
                <PremiumLogo />
              </NavLink>

              {/* Desktop Navigation */}

              <div className="premium-desktop-links">
                {navigation.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      end={item.href === "/"}
                      className={({ isActive }) =>
                        `premium-nav-link ${
                          isActive ? "active" : ""
                        }`
                      }
                    >
                      <Icon
                        size={18}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />

                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>

              {/* Desktop Telegram Button */}

              <div className="premium-desktop-telegram">
                <TelegramButton />
              </div>

              {/* =================================
                  MOBILE HAMBURGER AND CROSS
              ================================= */}

              <button
                ref={menuButtonRef}
                type="button"
                className={`premium-menu-button ${
                  isOpen ? "menu-open" : ""
                }`}
                onClick={toggleMenu}
                aria-label={
                  isOpen
                    ? "Close menu"
                    : "Open menu"
                }
                aria-expanded={isOpen}
                aria-controls={
                  isOpen
                    ? "premium-mobile-navigation"
                    : undefined
                }
              >
                {isOpen ? (
                  <X
                    size={26}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                ) : (
                  <Menu
                    size={26}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>
          </div>

          {/* ====================================
              MOBILE MENU CONDITIONAL RENDERING
          ==================================== */}

          {isOpen && (
            <div
              id="premium-mobile-navigation"
              className="premium-mobile-menu"
            >
              <div className="premium-mobile-content">

                {/* Navigation Links */}

                {mobileNavigation.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      end={item.href === "/"}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `premium-mobile-link ${
                          isActive ? "active" : ""
                        }`
                      }
                    >
                      <div className="premium-mobile-link-left">
                        <div className="premium-mobile-icon">
                          <Icon
                            size={19}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </div>

                        <span>{item.name}</span>
                      </div>

                      <ChevronRight
                        size={18}
                        color="#d4af37"
                        aria-hidden="true"
                      />
                    </NavLink>
                  );
                })}

                {/* Mobile Telegram Button */}

                <div className="premium-mobile-telegram">
                  <TelegramButton
                    mobile
                    onClick={closeMenu}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;