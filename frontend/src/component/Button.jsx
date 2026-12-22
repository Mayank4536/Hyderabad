import { useState, useRef, useEffect } from "react";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaTimes,
  FaCommentDots,
  FaCircle,
  FaLock,
  FaChevronRight,
} from "react-icons/fa";

export default function FloatingSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-floating-sidebar {
          position: fixed;
          top: 160px;
          left: 16px;
          z-index: 40;
          pointer-events: none;
        }

        .premium-floating-sidebar *,
        .premium-floating-sidebar *::before,
        .premium-floating-sidebar *::after {
          box-sizing: border-box;
        }

        /* Floating Toggle Button */

        .floating-toggle {
          position: relative;
          isolation: isolate;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 58px;
          height: 58px;
          border-radius: 50%;

          color: #111111;

          background: linear-gradient(
            135deg,
            #fff0b3,
            #f5d779,
            #c89628
          );

          border: 1px solid rgba(255, 236, 180, 0.85);

          box-shadow:
            0 8px 25px rgba(212, 175, 55, 0.3),
            0 4px 15px rgba(0, 0, 0, 0.4),
            inset 0 2px 3px rgba(255, 255, 255, 0.3);

          cursor: pointer;
          pointer-events: auto;

          transition:
            transform 0.35s ease,
            box-shadow 0.35s ease,
            background 0.35s ease;
        }

        .floating-toggle:hover {
          transform: translateY(-4px) scale(1.06);

          box-shadow:
            0 12px 35px rgba(212, 175, 55, 0.45),
            0 0 25px rgba(212, 175, 55, 0.2);
        }

        .floating-toggle:active {
          transform: scale(0.94);
        }

        /* Golden Pulse Animation */

        .floating-toggle::before,
        .floating-toggle::after {
          content: "";
          position: absolute;
          inset: 0;

          border-radius: 50%;
          border: 1.5px solid rgba(245, 215, 121, 0.6);

          z-index: -1;
          pointer-events: none;

          animation: floatingPulse 2.8s ease-out infinite;
        }

        .floating-toggle::after {
          animation-delay: 1.4s;
        }

        @keyframes floatingPulse {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }

          100% {
            transform: scale(1.55);
            opacity: 0;
          }
        }

        /* Open Button State */

        .floating-toggle.toggle-open {
          background: linear-gradient(
            135deg,
            #242424,
            #0b0b0b
          );

          color: #f5d779;

          border-color: rgba(212, 175, 55, 0.7);

          box-shadow:
            0 8px 25px rgba(0, 0, 0, 0.5),
            0 0 18px rgba(212, 175, 55, 0.15);
        }

        .floating-toggle.toggle-open::before,
        .floating-toggle.toggle-open::after {
          animation: none;
          opacity: 0;
        }

        /* Toggle Icon */

        .floating-toggle-icon {
          display: flex;
          align-items: center;
          justify-content: center;

          transition: transform 0.4s ease;
        }

        .floating-toggle:hover .floating-toggle-icon {
          transform: rotate(-10deg);
        }

        .floating-toggle.toggle-open .floating-toggle-icon {
          transform: rotate(90deg);
        }

        /* Small Online Indicator */

        .floating-status-dot {
          position: absolute;
          top: 1px;
          right: 1px;

          width: 14px;
          height: 14px;

          background: #22c55e;
          border: 2.5px solid #101010;
          border-radius: 50%;

          box-shadow:
            0 0 10px rgba(34, 197, 94, 0.6);
        }

        /* Main Contact Panel */

        .floating-contact-panel {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 295px;
          max-width: calc(100vw - 32px);
          margin-top: 16px;

          color: #ffffff;

          border-radius: 22px;

          background: linear-gradient(
            145deg,
            rgba(29, 29, 29, 0.98),
            rgba(10, 10, 10, 0.98)
          );

          border: 1px solid rgba(212, 175, 55, 0.35);

          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);

          box-shadow:
            0 25px 65px rgba(0, 0, 0, 0.65),
            0 0 35px rgba(212, 175, 55, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.05);

          transform-origin: top left;

          opacity: 0;
          visibility: hidden;
          pointer-events: none;

          transform: translateX(-25px)
            translateY(-12px) scale(0.93);

          transition:
            transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.3s ease,
            visibility 0.3s ease;
        }

        .floating-contact-panel.panel-open {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;

          transform: translateX(0)
            translateY(0) scale(1);
        }

        /* Golden Top Border */

        .floating-contact-panel::before {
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
            0 0 18px rgba(212, 175, 55, 0.4);

          pointer-events: none;
        }

        /* Background Golden Glow */

        .floating-contact-panel::after {
          content: "";
          position: absolute;
          top: -150px;
          right: -100px;

          width: 300px;
          height: 300px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.12),
            transparent 70%
          );

          z-index: -1;
          pointer-events: none;
        }

        /* Panel Header */

        .floating-panel-header {
          padding: 22px 20px 18px;

          border-bottom:
            1px solid rgba(212, 175, 55, 0.15);
        }

        .floating-online {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .floating-online-icon {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 15px;
          height: 15px;

          color: #22c55e;
          font-size: 9px;
        }

        .floating-online-icon::before {
          content: "";
          position: absolute;
          inset: 0;

          background: rgba(34, 197, 94, 0.25);
          border-radius: 50%;

          animation: floatingOnline 2s ease-in-out infinite;
        }

        @keyframes floatingOnline {
          0%, 100% {
            opacity: 0.5;
            transform: scale(1);
          }

          50% {
            opacity: 1;
            transform: scale(1.35);
          }
        }

        .floating-online-text {
          color: #4ade80;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.4px;
        }

        .floating-availability {
          margin: 7px 0 0;

          color: #b5b5b5;
          font-size: 12px;
          font-weight: 400;
          line-height: 1.6;
          letter-spacing: 0.2px;
        }

        /* Action Container */

        .floating-actions {
          display: flex;
          flex-direction: column;
          gap: 13px;

          padding: 18px;
        }

        /* Common Action Button */

        .floating-action {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          display: flex;
          align-items: center;
          gap: 13px;

          width: 100%;
          padding: 14px;

          border-radius: 15px;
          text-decoration: none;

          transition:
            transform 0.35s ease,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
        }

        /* Button Shine Effect */

        .floating-action::before {
          content: "";
          position: absolute;
          top: 0;
          left: -130%;

          width: 70%;
          height: 100%;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.22),
            transparent
          );

          transform: skewX(-25deg);

          transition: left 0.7s ease;
          pointer-events: none;
          z-index: -1;
        }

        .floating-action:hover::before {
          left: 150%;
        }

        .floating-action:hover {
          transform: translateY(-3px);
        }

        .floating-action:active {
          transform: scale(0.97);
        }

        /* Premium Call Button */

        .floating-call {
          color: #111111;

          background: linear-gradient(
            120deg,
            #d4af37,
            #f5d779,
            #c99b32
          );

          border: 1px solid rgba(255, 230, 152, 0.6);

          box-shadow:
            0 5px 18px rgba(212, 175, 55, 0.15);
        }

        .floating-call:hover {
          box-shadow:
            0 8px 25px rgba(212, 175, 55, 0.32);
        }

        /* Premium WhatsApp Button */

        .floating-whatsapp {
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

        .floating-whatsapp:hover {
          box-shadow:
            0 8px 25px rgba(34, 197, 94, 0.3);
        }

        /* Action Icon */

        .floating-action-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;

          width: 42px;
          height: 42px;
          border-radius: 12px;

          transition: transform 0.35s ease;
        }

        .floating-call .floating-action-icon {
          background: rgba(0, 0, 0, 0.1);
          border: 1px solid rgba(0, 0, 0, 0.08);
        }

        .floating-whatsapp .floating-action-icon {
          background: rgba(255, 255, 255, 0.13);
          border: 1px solid rgba(255, 255, 255, 0.18);
        }

        .floating-action:hover .floating-action-icon {
          transform: scale(1.08) rotate(-6deg);
        }

        /* Action Text */

        .floating-action-content {
          flex: 1;
          min-width: 0;
        }

        .floating-action-title {
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          line-height: 1.4;
          letter-spacing: 0.2px;
        }

        .floating-action-subtitle {
          margin: 3px 0 0;
          font-size: 11px;
          font-weight: 500;
          line-height: 1.4;
        }

        .floating-call .floating-action-subtitle {
          color: #433510;
        }

        .floating-whatsapp .floating-action-subtitle {
          color: #dcfce7;
        }

        /* Arrow Icon */

        .floating-action-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;

          font-size: 12px;
          opacity: 0.7;

          transition:
            transform 0.3s ease,
            opacity 0.3s ease;
        }

        .floating-action:hover .floating-action-arrow {
          transform: translateX(3px);
          opacity: 1;
        }

        /* Panel Footer */

        .floating-panel-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;

          padding: 15px 12px;

          border-top:
            1px solid rgba(212, 175, 55, 0.15);

          background: rgba(0, 0, 0, 0.15);

          color: #b5b5b5;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.5px;
        }

        .floating-panel-footer svg {
          color: #d4af37;
          font-size: 12px;
        }

        /* Keyboard Accessibility */

        .floating-toggle:focus-visible,
        .floating-action:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        /* Mobile Responsive */

        @media (max-width: 768px) {
          .premium-floating-sidebar {
            left: 12px;
            top: 160px;
          }

          .floating-toggle {
            width: 52px;
            height: 52px;
          }

          .floating-toggle-icon svg {
            width: 21px;
            height: 21px;
          }

          .floating-contact-panel {
            width: 275px;
            max-width: calc(100vw - 24px);
            margin-top: 14px;
            border-radius: 19px;
          }

          .floating-panel-header {
            padding: 18px 17px 15px;
          }

          .floating-actions {
            padding: 15px;
            gap: 12px;
          }

          .floating-action {
            padding: 13px;
            gap: 12px;
          }

          .floating-action-icon {
            width: 39px;
            height: 39px;
          }

          .floating-status-dot {
            width: 13px;
            height: 13px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 380px) {
          .premium-floating-sidebar {
            left: 10px;
          }

          .floating-toggle {
            width: 48px;
            height: 48px;
          }

          .floating-contact-panel {
            width: 260px;
            max-width: calc(100vw - 20px);
          }

          .floating-action-title {
            font-size: 13px;
          }

          .floating-action-subtitle {
            font-size: 11px;
          }

          .floating-availability {
            font-size: 11px;
          }
        }

        /* Small Height Screens */

        @media (max-height: 600px) {
          .premium-floating-sidebar {
            top: 70px;
          }

          .floating-contact-panel {
            max-height: calc(100dvh - 155px);
            overflow-y: auto;
          }
        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .premium-floating-sidebar *,
          .premium-floating-sidebar *::before,
          .premium-floating-sidebar *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Main Floating Sidebar */}

      <div
        ref={sidebarRef}
        className="premium-floating-sidebar"
      >
        {/* Toggle Button */}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
          className={`floating-toggle ${
            isOpen ? "toggle-open" : ""
          }`}
          aria-label={
            isOpen ? "Close contact panel" : "Open contact panel"
          }
          aria-expanded={isOpen}
          aria-controls="floating-contact-panel"
        >
          <span className="floating-toggle-icon">
            {isOpen ? (
              <FaTimes size={22} />
            ) : (
              <FaCommentDots size={24} />
            )}
          </span>

          {/* Online Indicator */}

          {!isOpen && (
            <span
              className="floating-status-dot"
              aria-hidden="true"
            ></span>
          )}
        </button>

        {/* Sidebar Panel */}

        <div
          id="floating-contact-panel"
          onClick={(e) => e.stopPropagation()}
          className={`floating-contact-panel ${
            isOpen ? "panel-open" : ""
          }`}
          aria-hidden={!isOpen}
        >
          {/* Header */}

          <div className="floating-panel-header">

            <div className="floating-online">

              <span className="floating-online-icon">
                <FaCircle />
              </span>

              <span className="floating-online-text">
                Online Now
              </span>

            </div>

            <p className="floating-availability">
              Available 24/7 • Instant Response
            </p>

          </div>

          {/* Actions */}

          <div className="floating-actions">

            {/* Call Now Button */}

            <a
              href="tel:+919155740236"
              className="floating-action floating-call"
            >
              <div className="floating-action-icon">
                <FaPhoneAlt size={18} />
              </div>

              <div className="floating-action-content">

                <p className="floating-action-title">
                  Call Now
                </p>

                <p className="floating-action-subtitle">
                  Direct Support
                </p>

              </div>

              <div className="floating-action-arrow">
                <FaChevronRight />
              </div>
            </a>

            {/* WhatsApp Button */}

            <a
              href="https://walink.me/87l1ee"
              rel="noopener noreferrer"
              target="_blank"
              className="floating-action floating-whatsapp"
            >
              <div className="floating-action-icon">
                <FaWhatsapp size={23} />
              </div>

              <div className="floating-action-content">

                <p className="floating-action-title">
                  WhatsApp Chat
                </p>

                <p className="floating-action-subtitle">
                  Fast Reply
                </p>

              </div>

              <div className="floating-action-arrow">
                <FaChevronRight />
              </div>
            </a>

          </div>

          {/* Footer */}

          <div className="floating-panel-footer">

            <FaLock />

            <span>Private & Confidential</span>

          </div>
        </div>
      </div>
    </>
  );
}