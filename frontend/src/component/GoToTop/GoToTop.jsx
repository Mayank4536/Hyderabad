import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import { ArrowUp } from "lucide-react";

import "./GoToTop.css";

const GoToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  const buttonRef = useRef(null);

  // ==========================================
  // SCROLL TO TOP
  // ==========================================

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  // ==========================================
  // SCROLL VISIBILITY AND PROGRESS
  // ==========================================

  useEffect(() => {
    let frameId = null;

    const updateProgress = () => {
      const scrollTop = window.scrollY;

      const pageHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress =
        pageHeight > 0
          ? Math.min(
              100,
              Math.max(0, (scrollTop / pageHeight) * 100)
            )
          : 0;

      if (buttonRef.current) {
        buttonRef.current.style.setProperty(
          "--top-progress",
          `${progress}%`
        );
      }

      setIsVisible(scrollTop > 250);
    };

    const handleScroll = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        updateProgress();
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    updateProgress();

    return () => {
      window.removeEventListener("scroll", handleScroll);

      window.removeEventListener("resize", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  // ==========================================
  // MOBILE CONTACT BAR AUTO DETECTION
  // ==========================================

  useEffect(() => {
    const button = buttonRef.current;

    if (!button) return;

    const contactBar = document.querySelector(
      ".mobile-contact-bar, .contact-bar"
    );

    const updatePosition = () => {
      if (window.innerWidth > 768) {
        button.style.removeProperty(
          "--contact-bar-height"
        );

        return;
      }

      const height =
        contactBar?.getBoundingClientRect().height || 0;

      if (height > 0) {
        button.style.setProperty(
          "--contact-bar-height",
          `${Math.ceil(height)}px`
        );
      } else {
        button.style.removeProperty(
          "--contact-bar-height"
        );
      }
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);

    let observer = null;

    if (
      contactBar &&
      typeof ResizeObserver !== "undefined"
    ) {
      observer = new ResizeObserver(updatePosition);

      observer.observe(contactBar);
    }

    return () => {
      window.removeEventListener(
        "resize",
        updatePosition
      );

      observer?.disconnect();
    };
  }, []);

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`luxury-top-button ${
        isVisible ? "luxury-top-visible" : ""
      }`}
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to Top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
    >
      {/* Premium Background */}

      <span
        className="luxury-top-background"
        aria-hidden="true"
      />

      {/* Golden Shine */}

      <span
        className="luxury-top-shine"
        aria-hidden="true"
      />

      {/* Arrow Icon */}

      <span
        className="luxury-top-icon"
        aria-hidden="true"
      >
        <ArrowUp
          size={22}
          strokeWidth={1.6}
        />
      </span>

      {/* Premium Text */}

      <span
        className="luxury-top-text"
        aria-hidden="true"
      >
        TOP
      </span>

      {/* Scroll Progress */}

      <span
        className="luxury-progress-track"
        aria-hidden="true"
      >
        <span className="luxury-progress-fill" />
      </span>

    </button>
  );
};

export default GoToTop;