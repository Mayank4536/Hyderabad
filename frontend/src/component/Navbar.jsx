import { useState } from "react";
import { NavLink } from "react-router-dom";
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

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "Profiles", href: "/all-profile", icon: Users },
    { name: "About", href: "/about", icon: Info },
    { name: "Location", href: "/locations", icon: MapPin },
  ];

  const mobileNavigation = [
    ...navigation,
    { name: "FAQs", href: "/faqs", icon: CircleHelp },
    {
      name: "Privacy Policy",
      href: "/privacy-policy",
      icon: ShieldCheck,
    },
  ];

  return (
    <>
      {/* Premium Custom CSS */}
      <style>{`
        .premium-navbar {
          position: relative;
          z-index: 50;
          background-color: #080808;
          border-bottom: 1px solid rgba(212, 175, 55, 0.25);
          box-shadow: 0 8px 35px rgba(0, 0, 0, 0.45);
        }

        .premium-glass {
          background: linear-gradient(
            110deg,
            rgba(5, 5, 5, 0.97),
            rgba(16, 16, 16, 0.91),
            rgba(5, 5, 5, 0.97)
          );

          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        /* Announcement Banner */

        .premium-banner {
          position: relative;
          overflow: hidden;
          background: linear-gradient(
            90deg,
            #090909,
            #211a0c,
            #090909
          );
          border-bottom: 1px solid rgba(212, 175, 55, 0.18);
        }

        .premium-marquee {
          display: flex;
          width: max-content;
          animation: premiumScroll 26s linear infinite;
        }

        .premium-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes premiumScroll {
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
          width: 45px;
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

        /* Premium Logo */

        .premium-logo {
          display: inline-block;
          font-size: 34px;
          font-weight: 800;
          line-height: 1;
          letter-spacing: -1.5px;

          background: linear-gradient(
            110deg,
            #b8860b,
            #f5d779,
            #fff4c2,
            #d4af37,
            #f5d779
          );

          background-size: 200% auto;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          animation: premiumShine 6s linear infinite;
          transition: transform 0.3s ease;
        }

        .premium-logo:hover {
          transform: scale(1.04);
        }

        @keyframes premiumShine {
          0% {
            background-position: 0% center;
          }

          100% {
            background-position: 200% center;
          }
        }

        /* Desktop Navigation */

        .premium-nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 12px 10px;
          color: #e5e5e5;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          white-space: nowrap;
          transition: all 0.3s ease;
        }

        .premium-nav-link::after {
          content: "";
          position: absolute;
          bottom: 3px;
          left: 50%;
          width: 0;
          height: 2px;
          border-radius: 20px;
          transform: translateX(-50%);

          background: linear-gradient(
            90deg,
            transparent,
            #f5d779,
            transparent
          );

          transition: width 0.35s ease;
        }

        .premium-nav-link:hover {
          color: #f5d779;
          transform: translateY(-2px);
        }

        .premium-nav-link:hover::after {
          width: 100%;
        }

        .premium-nav-link.nav-selected {
          color: #f5d779;
        }

        .premium-nav-link.nav-selected::after {
          width: 100%;
        }

        /* Telegram Button */

        .premium-telegram {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;

          background: linear-gradient(
            115deg,
            #b98a27,
            #f5d779,
            #d4af37
          );

          color: #111111;
          padding: 12px 22px;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 700;
          white-space: nowrap;

          border: 1px solid rgba(255, 225, 145, 0.65);

          box-shadow:
            0 4px 18px rgba(212, 175, 55, 0.2);

          transition: all 0.35s ease;
        }

        .premium-telegram::before {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 70%;
          height: 100%;
          z-index: -1;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.55),
            transparent
          );

          transform: skewX(-25deg);
          transition: left 0.65s ease;
        }

        .premium-telegram:hover::before {
          left: 150%;
        }

        .premium-telegram:hover {
          transform: translateY(-3px);

          box-shadow:
            0 8px 28px rgba(212, 175, 55, 0.4);
        }

        .premium-telegram:active {
          transform: scale(0.97);
        }

        /* Mobile Menu Button */

        .premium-menu-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 12px;

          color: #f5d779;
          background: rgba(212, 175, 55, 0.08);
          border: 1px solid rgba(212, 175, 55, 0.3);

          transition: all 0.3s ease;
        }

        .premium-menu-button:hover {
          background: rgba(212, 175, 55, 0.18);
          border-color: #d4af37;
        }

        /* Mobile Dropdown */

        .premium-mobile-menu {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          visibility: hidden;

          transition:
            grid-template-rows 0.4s ease,
            opacity 0.3s ease,
            visibility 0.4s ease;
        }

        .premium-mobile-menu.menu-open {
          grid-template-rows: 1fr;
          opacity: 1;
          visibility: visible;
        }

        .premium-mobile-content {
          min-height: 0;
          overflow: hidden;
        }

        .premium-mobile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;

          padding: 15px 16px;
          margin-bottom: 7px;
          border-radius: 12px;

          color: #e5e5e5;
          background: rgba(255, 255, 255, 0.025);

          border: 1px solid rgba(255, 255, 255, 0.05);

          font-size: 14px;
          font-weight: 500;
          letter-spacing: 0.5px;

          transition: all 0.3s ease;
        }

        .premium-mobile-link:hover {
          color: #f5d779;
          background: rgba(212, 175, 55, 0.08);
          border-color: rgba(212, 175, 55, 0.25);
          padding-left: 22px;
        }

        .premium-mobile-link.mobile-selected {
          color: #f5d779;

          background: linear-gradient(
            90deg,
            rgba(212, 175, 55, 0.15),
            rgba(212, 175, 55, 0.03)
          );

          border-color: rgba(212, 175, 55, 0.35);
        }

        /* Bottom Gold Border */

        .premium-bottom-line {
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #b8860b,
            #f5d779,
            #b8860b,
            transparent
          );

          opacity: 0.7;
        }

        .premium-navbar a:focus-visible,
        .premium-navbar button:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        @media (max-width: 640px) {
          .premium-logo {
            font-size: 29px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .premium-navbar *,
          .premium-navbar *::before,
          .premium-navbar *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <nav
        className="premium-navbar"
        aria-label="Main navigation"
        style={{
          backgroundImage:
            'url("https://images.pexels.com/photos/1020016/pexels-photo-1020016.jpe")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "fit-content",
        }}
      >
        {/* Animated Announcement Banner */}

        <div className="premium-banner py-2.5">
          <div className="premium-marquee">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="flex items-center"
                aria-hidden={group === 1}
              >
                {[0, 1, 2, 3].map((item) => (
                  <div
                    key={item}
                    aria-hidden={item !== 0}
                    className="flex items-center gap-4 px-8 whitespace-nowrap"
                  >
                    <Sparkles
                      size={15}
                      className="text-[#d4af37]"
                    />

                    <span className="text-xs sm:text-sm font-medium tracking-wide text-[#f5d779]">
                      Hyderabad Call Girls | Available In Cash Payment Genuine Profiles
                    </span>

                    <Sparkles
                      size={15}
                      className="text-[#d4af37]"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Main Navbar */}

        <div className="premium-glass">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-[76px] sm:h-[84px]">

              {/* Premium Logo */}

              <div className="flex-shrink-0">
                <NavLink
                  to="/"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center"
                >
                  <span className="premium-logo">
                    4uescort
                  </span>
                </NavLink>
              </div>

              {/* Desktop Navigation */}

              <div className="hidden lg:flex items-center gap-4 xl:gap-7">
                {navigation.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      end={item.href === "/"}
                      className={({ isActive }) =>
                        `premium-nav-link ${
                          isActive ? "nav-selected" : ""
                        }`
                      }
                    >
                      <Icon
                        size={16}
                        strokeWidth={1.8}
                      />

                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>

              {/* Desktop Telegram Button */}

              <div className="hidden lg:flex items-center">
                <a
                  href=""
                  className="premium-telegram"
                >
                  <Send
                    size={17}
                    strokeWidth={2}
                  />

                  <span>Join Telegram !!</span>
                </a>
              </div>

              {/* Mobile Menu Button */}

              <div className="lg:hidden flex items-center">
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className="premium-menu-button"
                  aria-expanded={isOpen}
                  aria-controls="mobile-navigation"
                  aria-label={
                    isOpen ? "Close menu" : "Open menu"
                  }
                >
                  {isOpen ? (
                    <X size={25} />
                  ) : (
                    <Menu size={25} />
                  )}
                </button>
              </div>

            </div>
          </div>

          {/* Premium Mobile Menu */}

          <div className="lg:hidden">
            <div
              id="mobile-navigation"
              className={`premium-mobile-menu ${
                isOpen ? "menu-open" : ""
              }`}
            >
              <div className="premium-mobile-content">
                <div className="px-4 pb-6 pt-3 border-t border-white/10">

                  {/* Mobile Navigation Links */}

                  {mobileNavigation.map((item) => {
                    const Icon = item.icon;

                    return (
                      <NavLink
                        key={item.href}
                        to={item.href}
                        end={item.href === "/"}
                        onClick={() => setIsOpen(false)}
                        className={({ isActive }) =>
                          `premium-mobile-link ${
                            isActive
                              ? "mobile-selected"
                              : ""
                          }`
                        }
                      >
                        <div className="flex items-center gap-3">

                          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#d4af37]/10">
                            <Icon
                              size={19}
                              strokeWidth={1.8}
                              className="text-[#d4af37]"
                            />
                          </div>

                          <span>
                            {item.name === "Profiles"
                              ? "All Profiles"
                              : item.name}
                          </span>

                        </div>

                        <ChevronRight
                          size={17}
                          className="text-[#d4af37]"
                        />
                      </NavLink>
                    );
                  })}

                  {/* Mobile Telegram Button */}

                  <div className="mt-5 pt-5 border-t border-white/10">
                    <a
                      href="/login"
                      onClick={() => setIsOpen(false)}
                      className="premium-telegram w-full"
                    >
                      <Send size={19} />

                      <span>
                        Join Our Telegram Channel !!
                      </span>
                    </a>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Premium Bottom Border */}

        <div className="premium-bottom-line"></div>
      </nav>
    </>
  );
};

export default Navbar;