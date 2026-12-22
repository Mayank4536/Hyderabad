import React from "react";
import { motion } from "framer-motion";
import "./WelcomeLoader.css";

const WelcomeLoader = () => {
  return (
    <motion.div
      className="welcome-loader"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
        transition: {
          duration: 0.65,
          ease: "easeInOut",
        },
      }}
      role="status"
      aria-label="Welcome to 4uescort"
    >
      {/* Golden Background Glow */}
      <div className="welcome-glow"></div>

      {/* Floating Golden Particles */}
      <div className="welcome-particles" aria-hidden="true">
        {Array.from({ length: 25 }, (_, index) => (
          <span
            key={index}
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 53) % 100}%`,
              animationDelay: `${(index % 7) * 0.3}s`,
              animationDuration: `${3 + (index % 5)}s`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="welcome-content">

        {/* Logo Animation */}
        <motion.div
          className="welcome-logo-container"
          initial={{
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
        >
          {/* Rotating Rings */}
          <div className="welcome-ring-one"></div>
          <div className="welcome-ring-two"></div>
          <div className="welcome-ring-three"></div>

          {/* Website Logo */}
          <div className="welcome-logo-inner">
            <img
              src="/favicon.svg"
              alt="4uescort"
              className="welcome-logo"
            />
          </div>
        </motion.div>

        {/* Welcome Text */}
        <motion.p
          className="welcome-small-text"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          WELCOME TO
        </motion.p>

        {/* Brand Name */}
        <motion.div
          className="welcome-brand"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.6,
            duration: 0.8,
          }}
        >
          4uescort
        </motion.div>

        {/* Golden Divider */}
        <motion.div
          className="welcome-divider"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{
            delay: 0.9,
            duration: 0.8,
          }}
        >
          <div className="welcome-line-left"></div>
          <div className="welcome-diamond"></div>
          <div className="welcome-line-right"></div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="welcome-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 1.1,
            duration: 0.8,
          }}
        >
          ELEGANCE • PRIVACY • EXPERIENCE
        </motion.p>

        {/* Loading Progress */}
        <div className="welcome-progress-container">
          <motion.div
            className="welcome-progress-bar"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: 2.8,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Loading Dots */}
        <div className="welcome-loading-dots" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>

      {/* Bottom Text */}
      <motion.div
        className="welcome-bottom-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        HYDERABAD • INDIA
      </motion.div>

    </motion.div>
  );
};

export default WelcomeLoader;