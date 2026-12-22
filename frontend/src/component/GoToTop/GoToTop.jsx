import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";
import "./GoToTop.css";

const GoToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll to top
  const goToBtn = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  useEffect(() => {
    const listenToScroll = () => {
      const heightToHidden = 20;

      const winScroll =
        document.body.scrollTop ||
        document.documentElement.scrollTop;

      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress =
        height > 0 ? (winScroll / height) * 100 : 0;

      setScrollProgress(Math.min(100, Math.max(0, progress)));

      setIsVisible(winScroll > heightToHidden);
    };

    window.addEventListener("scroll", listenToScroll, {
      passive: true,
    });

    window.addEventListener("resize", listenToScroll);

    listenToScroll();

    return () => {
      window.removeEventListener("scroll", listenToScroll);
      window.removeEventListener("resize", listenToScroll);
    };
  }, []);

  return (
    <div className="Wrapper">
      {isVisible && (
        <button
          type="button"
          className="top-btn"
          onClick={goToBtn}
          aria-label="Scroll back to top"
          title="Back to Top"
          style={{
            "--scroll-progress": `${scrollProgress * 3.6}deg`,
          }}
        >
          {/* Scroll Progress Ring */}
          <span className="top-btn-ring" aria-hidden="true"></span>

          {/* Button Background */}
          <span className="top-btn-inner">
            <FaArrowUp
              className="top-btn-icon"
              aria-hidden="true"
            />
          </span>

          {/* Premium Tooltip */}
          <span className="top-btn-tooltip" aria-hidden="true">
            Back to Top
          </span>
        </button>
      )}
    </div>
  );
};

export default GoToTop;