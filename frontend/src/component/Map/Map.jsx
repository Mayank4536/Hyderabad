import React from "react";

import "./Map.css";

import Title from "../Title";

import { MapPin, ArrowUpRight, Navigation } from "lucide-react";

// ==========================================
// ORIGINAL GOOGLE MAP CONFIGURATION
// ==========================================

const GOOGLE_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Hyderabad%2C%20Telangana%2C%20India";

const GOOGLE_MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d486025.5074344694!2d78.40804554999998!3d17.412348700000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e1!3m2!1sen!2sin!4v1740295509311!5m2!1sen!2sin";

// ==========================================
// MAIN MAP COMPONENT
// ==========================================

const Map = () => {
  return (
    <section
      className="premium-map-section"
      aria-labelledby="hyderabad-map-title"
    >
      {/* Background Golden Glow */}

      <div className="map-background-glow" aria-hidden="true" />

      {/* Premium Top Border */}

      <div className="map-section-top-border" aria-hidden="true" />

      {/* Main Container */}

      <div className="premium-map-container">
        {/* ==================================
            PREMIUM MAP HEADER
        ================================== */}

        <div className="premium-map-header">
          {/* Location Badge */}

          <div className="map-location-badge">
            <MapPin size={16} strokeWidth={1.8} aria-hidden="true" />

            <span>Explore Location</span>
          </div>

          {/* Original Heading */}

          <div id="hyderabad-map-title" className="premium-map-title">
            <Title text1={"Hyderabad"} text2={"Call Girls"} />
          </div>

          {/* Golden Heading Divider */}

          <div className="map-heading-divider" aria-hidden="true">
            <span className="map-line-left" />

            <span className="map-diamond" />

            <span className="map-line-right" />
          </div>
        </div>

        {/* ==================================
            PREMIUM GOOGLE MAP FRAME
        ================================== */}

        <div className="premium-map-frame">
          {/* Frame Golden Border */}

          <div className="map-frame-top-border" aria-hidden="true" />

          {/* ==================================
              MAP HEADER
          ================================== */}

          <div className="map-frame-header">
            <div className="map-header-left">
              {/* Location Icon */}

              <div className="map-pin-icon" aria-hidden="true">
                <MapPin size={24} strokeWidth={1.7} />
              </div>

              {/* Original Location Details */}

              <div className="map-location-details">
                <h3>Hyderabad</h3>

                <p>Telangana, India</p>
              </div>
            </div>

            {/* Open Google Maps */}

            <a
              href={GOOGLE_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="map-open-button"
              aria-label="Open Hyderabad in Google Maps"
            >
              <span>Open Maps</span>

              <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          {/* ==================================
              ORIGINAL GOOGLE MAP
          ================================== */}

          <div className="map-iframe-container">
            <div className="responsive-map">
              <iframe
                src={GOOGLE_MAP_EMBED}
                width="600"
                height="450"
                title="Hyderabad Telangana Google Map"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* ==================================
              MAP FOOTER
          ================================== */}

          <div className="map-frame-footer">
            {/* Original Location Text */}

            <div className="map-footer-location">
              <span className="map-gold-dot" aria-hidden="true" />

              <span>Hyderabad, Telangana, India</span>
            </div>

            {/* Interactive Map */}

            <div className="map-footer-interactive">
              <Navigation size={15} strokeWidth={1.8} aria-hidden="true" />

              <span className="map-footer-text">Interactive Map</span>
            </div>
          </div>
        </div>

        {/* Bottom Golden Divider */}

        <div className="map-section-bottom-border" aria-hidden="true" />
      </div>
    </section>
  );
};

export default Map;
