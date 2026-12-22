import React from "react";
import "./Map.css";
import Title from "../Title";
import { motion, useReducedMotion } from "framer-motion";

const Map = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="premium-map-section">
      {/* Background Glow */}
      <div className="map-background-glow" aria-hidden="true"></div>

      <motion.div
        className="premium-map-container"
        initial={reduceMotion ? false : { opacity: 0, y: 40 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
      >
        {/* Heading Section */}
        <div className="premium-map-header">
          {/* Location Badge */}
          <motion.div
            className="map-location-badge"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>

            <span>Explore Location</span>
          </motion.div>

          {/* Original Title */}
          <motion.div
            className="premium-map-title"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <Title text1={"Hyderabad"} text2={"Call Girls"} />
          </motion.div>

          {/* Golden Divider */}
          <div className="map-heading-divider" aria-hidden="true">
            <span className="map-line-left"></span>
            <span className="map-diamond"></span>
            <span className="map-line-right"></span>
          </div>
        </div>

        {/* Premium Map Frame */}
        <motion.div
          className="premium-map-frame"
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Map Header */}
          <div className="map-frame-header">
            <div className="map-header-left">
              <div className="map-pin-icon">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>

              <div className="map-location-details">
                <h3>Hyderabad</h3>
                <p>Telangana, India</p>
              </div>
            </div>

            {/* Open Google Maps */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Hyderabad%2C%20Telangana%2C%20India"
              target="_blank"
              rel="noopener noreferrer"
              className="map-open-button"
              aria-label="Open Hyderabad in Google Maps"
            >
              <span>Open Maps</span>

              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>

          {/* Original Google Map */}
          <div className="responsive-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d486025.5074344694!2d78.40804554999998!3d17.412348700000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e1!3m2!1sen!2sin!4v1740295509311!5m2!1sen!2sin"
              width="600"
              height="450"
              title="Hyderabad Telangana Google Map"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Map Bottom Section */}
          <div className="map-frame-footer">
            <div className="map-footer-location">
              <span className="map-gold-dot"></span>
              <span>Hyderabad, Telangana, India</span>
            </div>

            <span className="map-footer-text">
              Interactive Map
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Map;