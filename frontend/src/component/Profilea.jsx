import React, { useState } from "react";

import { Link } from "react-router-dom";

import {
  FaHome,
  FaMapMarkerAlt,
  FaChevronDown,
  FaChevronRight,
} from "react-icons/fa";

// ==========================================
// ORIGINAL CITIES AND WEBSITE URLS
// ==========================================

const cities = [
  {
    name: "Bangalore",
    url: "https://bangalore.4uescort.in/",
  },
  {
    name: "Chennai",
    url: "https://chennai.4uescort.in/",
  },
  {
    name: "Delhi",
    url: "https://delhi.4uescort.in/",
  },
  {
    name: "Bhubaneshwar",
    url: "https://bhubaneshwar.4uescort.in/",
  },
  {
    name: "Kolkata",
    url: "https://kolkata.4uescort.in/",
  },
  {
    name: "Gurgaon",
    url: "https://gurgaon.4uescort.in/",
  },
  {
    name: "Ranchi",
    url: "https://ranchi.4uescort.in/",
  },
  {
    name: "Bhopal",
    url: "https://bhopal.4uescort.in/",
  },
  {
    name: "Raipur",
    url: "https://raipur.4uescort.in/",
  },
  {
    name: "Noida",
    url: "https://noida.4uescort.in/",
  },
  {
    name: "Greater Noida",
    url: "https://greater-noida.4uescort.in/",
  },
  {
    name: "Lucknow",
    url: "https://lucknow.4uescort.in/",
  },
  {
    name: "patna",
    url: "https://patna.4uescort.in/",
  },
  {
    name: "Jaipur",
    url: "https://jaipur.4uescort.in/",
  },
  {
    name: "Chandigarh",
    url: "https://chandigarh.4uescort.in/",
  },
  {
    name: "Vapi",
    url: "https://vapi.4uescort.in/",
  },
  {
    name: "Vadodara",
    url: "https://vadodara.4uescort.in/",
  },
  {
    name: "Mumbai",
    url: "https://mumbai.4uescort.in/",
  },
  {
    name: "Andheri",
    url: "https://andheri.4uescort.in/",
  },
  {
    name: "Dadar",
    url: "https://dadar.4uescort.in/",
  },
  {
    name: "Dheradun",
    url: "https://dheradun.4uescort.in/",
  },
  {
    name: "Gandhinagar",
    url: "https://gandhinagar.4uescort.in/",
  },
  {
    name: "Surat",
    url: "https://surat.4uescort.in/",
  },
  {
    name: "Jaislamer",
    url: "https://jaislamer.4uescort.in/",
  },
  {
    name: "Rajkot",
    url: "https://rajkot.4uescort.in/",
  },
  {
    name: "Kota",
    url: "https://kota.4uescort.in/",
  },
  {
    name: "Mayasore",
    url: "https://mayasore.4uescort.in/",
  },
  {
    name: "Thiruvnathampuram",
    url: "https://thiruvnathampuram.4uescort.in/",
  },
  {
    name: "Sikkim",
    url: "https://sikkim.4uescort.in/",
  },
  {
    name: "Guwahati",
    url: "https://guwahati.4uescort.in/",
  },
  {
    name: "Shimla",
    url: "https://shimla.4uescort.in/",
  },
  {
    name: "Amravati",
    url: "https://amravati.4uescort.in/",
  },
  {
    name: "Assam",
    url: "https://assam.4uescort.in/",
  },
  {
    name: "Varanasi",
    url: "https://varanasi.4uescort.in/",
  },
];

// ==========================================
// MAIN LOCATION SELECTOR
// ==========================================

const LocationSelector = () => {
  const [selectedLocation, setSelectedLocation] =
    useState("");

  // ========================================
  // LOCATION CHANGE FUNCTION
  // ========================================

  const handleLocationChange = (event) => {
    const locationName = event.target.value;

    if (!locationName) {
      setSelectedLocation("");
      return;
    }

    const selectedCity = cities.find(
      (city) => city.name === locationName
    );

    if (!selectedCity) {
      return;
    }

    setSelectedLocation(selectedCity.name);

    window.location.assign(selectedCity.url);
  };

  // ========================================
  // HOME CLICK
  // ========================================

  const handleHomeClick = (event) => {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    setSelectedLocation("");

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  };

  return (
    <>
      <style>{`

        /* ======================================
           MAIN PREMIUM LOCATION BAR
        ====================================== */

        .premium-location-bar {
          position: relative;

          display: block;

          width: 100%;
          max-width: 100%;

          margin: 0;

          padding: 17px 24px;

          isolation: isolate;

          box-sizing: border-box;

          background:
            radial-gradient(
              ellipse at 15% 50%,
              rgba(212,175,55,0.055),
              transparent 50%
            ),
            linear-gradient(
              110deg,
              #080808 0%,
              #171717 50%,
              #080808 100%
            );

          border-top: 1px solid
            rgba(212,175,55,0.18);

          border-bottom: 1px solid
            rgba(212,175,55,0.22);

          box-shadow:
            0 5px 20px
            rgba(0,0,0,0.22),
            inset 0 1px 0
            rgba(255,255,255,0.025);

          color: #ffffff;
        }

        .premium-location-bar *,
        .premium-location-bar *::before,
        .premium-location-bar *::after {
          box-sizing: border-box;
        }

        /* ======================================
           PREMIUM TOP GOLDEN LINE
        ====================================== */

        .premium-location-bar::before {
          content: "";

          position: absolute;

          top: 0;
          left: 15%;
          right: 15%;

          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(245,215,121,0.4),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           MAIN CONTAINER
        ====================================== */

        .location-premium-container {
          position: relative;

          width: 100%;
          max-width: 1280px;

          margin: 0 auto;
          padding: 0;

          z-index: 1;
        }

        .location-premium-content {
          display: flex;

          align-items: center;
          justify-content: space-between;

          width: 100%;

          gap: 20px;

          margin: 0;
          padding: 0;
        }

        /* ======================================
           LEFT BREADCRUMB
        ====================================== */

        .location-breadcrumb {
          display: flex;

          align-items: center;

          gap: 14px;

          min-width: 0;

          margin: 0;
          padding: 0;
        }

        /* ======================================
           CLICKABLE HOME LINK
        ====================================== */

        .location-home-link {
          display: inline-flex;

          align-items: center;

          gap: 13px;

          flex-shrink: 0;

          margin: 0;
          padding: 0;

          color: #e5e5e5;

          text-decoration: none;

          cursor: pointer;

          touch-action: manipulation;

          -webkit-tap-highlight-color:
            transparent;
        }

        /* ======================================
           GOLDEN HOME ICON
        ====================================== */

        .location-home-icon {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: center;

          width: 48px;
          height: 48px;

          flex-shrink: 0;

          border-radius: 14px;

          border: 1px solid
            rgba(212,175,55,0.28);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.17),
            rgba(212,175,55,0.045)
          );

          color: #f5d779;

          box-shadow:
            inset 0 1px 0
            rgba(255,255,255,0.05),
            0 4px 12px
            rgba(0,0,0,0.2);

          transition:
            background-color 0.25s ease,
            border-color 0.25s ease,
            color 0.25s ease;
        }

        .location-home-icon svg {
          display: block;

          width: 22px;
          height: 22px;

          flex-shrink: 0;

          pointer-events: none;
        }

        /* ======================================
           ORIGINAL HOME TEXT
        ====================================== */

        .location-home-text {
          display: inline-block;

          color: #e5e5e5;

          font-size: 15px;

          font-weight: 500;

          line-height: 1.5;

          letter-spacing: 0.15px;

          white-space: nowrap;

          transition: color 0.25s ease;
        }

        /* ======================================
           BREADCRUMB ARROW
        ====================================== */

        .location-breadcrumb-arrow {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          color: #8d805d;

          pointer-events: none;
        }

        .location-breadcrumb-arrow svg {
          display: block;

          width: 11px;
          height: 11px;
        }

        /* ======================================
           CURRENT LOCATION BADGE
        ====================================== */

        .location-current-city {
          position: relative;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 8px;

          min-width: 0;

          padding: 10px 16px;

          border-radius: 50px;

          border: 1px solid
            rgba(212,175,55,0.22);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.13),
            rgba(212,175,55,0.035)
          );

          color: #f5d779;

          box-shadow:
            inset 0 1px 0
            rgba(255,255,255,0.025);
        }

        .location-current-city svg {
          display: block;

          width: 15px;
          height: 15px;

          flex-shrink: 0;

          color: #e8c76a;

          pointer-events: none;
        }

        .location-current-name {
          display: block;

          min-width: 0;

          color: #f5d779;

          font-size: 15px;

          font-weight: 600;

          line-height: 1.5;

          letter-spacing: 0.2px;

          white-space: nowrap;
        }

        /* ======================================
           LOCATION SELECT WRAPPER
        ====================================== */

        .location-select-wrapper {
          position: relative;

          display: flex;

          align-items: center;

          width: 245px;

          max-width: 100%;

          min-width: 0;

          flex-shrink: 0;

          margin: 0;
          padding: 0;

          border-radius: 14px;

          border: 1px solid
            rgba(212,175,55,0.36);

          background: linear-gradient(
            135deg,
            #201c12,
            #161510,
            #111111
          );

          box-shadow:
            0 5px 18px
            rgba(0,0,0,0.25),
            inset 0 1px 0
            rgba(255,255,255,0.045);

          transition:
            border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        /* ======================================
           DROPDOWN LOCATION PIN
        ====================================== */

        .location-select-pin {
          position: absolute;

          top: 50%;
          left: 17px;

          transform: translateY(-50%);

          display: flex;

          align-items: center;
          justify-content: center;

          color: #e8c76a;

          pointer-events: none;

          z-index: 2;
        }

        .location-select-pin svg {
          display: block;

          width: 17px;
          height: 17px;
        }

        /* ======================================
           NATIVE LOCATION DROPDOWN
        ====================================== */

        .location-premium-select {
          position: relative;

          display: block;

          width: 100%;

          min-width: 0;

          height: 52px;

          margin: 0;

          padding: 0 44px 0 45px;

          appearance: none;

          -webkit-appearance: none;
          -moz-appearance: none;

          border: none;

          border-radius: 14px;

          outline: none;

          background: transparent;

          color: #f5d779;

          font-family: inherit;

          font-size: 15px;

          font-weight: 600;

          line-height: normal;

          letter-spacing: 0.1px;

          cursor: pointer;

          touch-action: manipulation;

          color-scheme: dark;

          text-overflow: ellipsis;

          -webkit-tap-highlight-color:
            transparent;
        }

        /* ======================================
           DROPDOWN OPTIONS
        ====================================== */

        .location-premium-select option {
          background: #111111;

          color: #eeeeee;

          font-family: inherit;

          font-size: 15px;

          font-weight: 400;

          padding: 12px;
        }

        .location-premium-select option:checked {
          background: #302713;

          color: #f5d779;
        }

        /* ======================================
           PREMIUM DROPDOWN ARROW
        ====================================== */

        .location-select-arrow {
          position: absolute;

          top: 50%;
          right: 16px;

          transform: translateY(-50%);

          display: flex;

          align-items: center;
          justify-content: center;

          color: #e8c76a;

          pointer-events: none;

          z-index: 2;
        }

        .location-select-arrow svg {
          display: block;

          width: 13px;
          height: 13px;
        }

        /* ======================================
           DROPDOWN FOCUS
        ====================================== */

        .location-select-wrapper:focus-within {
          border-color:
            rgba(245,215,121,0.8);

          box-shadow:
            0 0 0 3px
            rgba(212,175,55,0.1),
            0 5px 20px
            rgba(0,0,0,0.3);
        }

        /* ======================================
           KEYBOARD ACCESSIBILITY
        ====================================== */

        .location-home-link:focus-visible {
          outline: 2px solid #f5d779;

          outline-offset: 5px;

          border-radius: 12px;
        }

        /* ======================================
           DESKTOP HOVER EFFECT
        ====================================== */

        @media (hover: hover) and (pointer: fine) {

          .location-home-link:hover
          .location-home-icon {
            background: rgba(212,175,55,0.2);

            border-color:
              rgba(212,175,55,0.5);

            color: #fff0b5;
          }

          .location-home-link:hover
          .location-home-text {
            color: #f5d779;
          }

          .location-select-wrapper:hover {
            border-color:
              rgba(245,215,121,0.65);

            box-shadow:
              0 6px 22px
              rgba(0,0,0,0.32),
              0 0 15px
              rgba(212,175,55,0.06);
          }
        }

        /* ======================================
           TABLET RESPONSIVE
        ====================================== */

        @media (max-width: 1024px) {

          .premium-location-bar {
            padding: 15px 20px;
          }

          .location-premium-content {
            gap: 16px;
          }

          .location-breadcrumb {
            gap: 12px;
          }

          .location-home-link {
            gap: 11px;
          }

          .location-home-icon {
            width: 44px;
            height: 44px;

            border-radius: 12px;
          }

          .location-home-icon svg {
            width: 20px;
            height: 20px;
          }

          .location-home-text {
            font-size: 14px;
          }

          .location-current-name {
            font-size: 14px;
          }

          .location-current-city {
            padding: 9px 14px;
          }

          .location-select-wrapper {
            width: 220px;
          }

          .location-premium-select {
            height: 48px;

            font-size: 14px;
          }
        }

        /* ======================================
           MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 768px) {

          .premium-location-bar {
            padding: 13px 15px;
          }

          .location-premium-content {
            gap: 12px;
          }

          .location-breadcrumb {
            gap: 9px;
          }

          .location-home-link {
            gap: 8px;
          }

          .location-home-icon {
            width: 39px;
            height: 39px;

            border-radius: 11px;
          }

          .location-home-icon svg {
            width: 18px;
            height: 18px;
          }

          .location-home-text {
            font-size: 13px;
          }

          .location-breadcrumb-arrow svg {
            width: 9px;
            height: 9px;
          }

          .location-current-city {
            gap: 6px;

            padding: 8px 11px;
          }

          .location-current-city svg {
            width: 13px;
            height: 13px;
          }

          .location-current-name {
            font-size: 13px;
          }

          .location-select-wrapper {
            width: 190px;

            border-radius: 12px;
          }

          .location-premium-select {
            height: 45px;

            padding: 0 33px 0 36px;

            font-size: 13px;

            border-radius: 12px;
          }

          .location-select-pin {
            left: 13px;
          }

          .location-select-pin svg {
            width: 15px;
            height: 15px;
          }

          .location-select-arrow {
            right: 12px;
          }

          .location-select-arrow svg {
            width: 11px;
            height: 11px;
          }
        }

        /* ======================================
           SMALL MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 500px) {

          .premium-location-bar {
            padding: 12px 10px;
          }

          .location-premium-content {
            gap: 8px;
          }

          .location-breadcrumb {
            gap: 7px;
          }

          .location-home-link {
            gap: 6px;
          }

          .location-home-icon {
            width: 35px;
            height: 35px;

            border-radius: 10px;
          }

          .location-home-icon svg {
            width: 16px;
            height: 16px;
          }

          .location-home-text {
            font-size: 12px;
          }

          .location-breadcrumb-arrow svg {
            width: 8px;
            height: 8px;
          }

          .location-current-city {
            gap: 5px;

            padding: 7px 9px;
          }

          .location-current-city svg {
            width: 11px;
            height: 11px;
          }

          .location-current-name {
            font-size: 12px;
          }

          .location-select-wrapper {
            width: 155px;

            border-radius: 11px;
          }

          .location-premium-select {
            height: 42px;

            padding: 0 26px 0 29px;

            font-size: 12px;

            letter-spacing: 0;

            border-radius: 11px;
          }

          .location-select-pin {
            left: 10px;
          }

          .location-select-pin svg {
            width: 13px;
            height: 13px;
          }

          .location-select-arrow {
            right: 10px;
          }

          .location-select-arrow svg {
            width: 10px;
            height: 10px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE
        ====================================== */

        @media (max-width: 390px) {

          .premium-location-bar {
            padding: 11px 9px;
          }

          .location-premium-content {
            flex-wrap: wrap;

            gap: 12px;
          }

          .location-breadcrumb {
            width: 100%;

            justify-content: flex-start;
          }

          .location-select-wrapper {
            width: 100%;
          }

          .location-premium-select {
            height: 45px;

            font-size: 14px;

            padding: 0 38px;
          }

          .location-select-pin {
            left: 14px;
          }

          .location-select-pin svg {
            width: 15px;
            height: 15px;
          }

          .location-select-arrow {
            right: 15px;
          }

          .location-select-arrow svg {
            width: 12px;
            height: 12px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .premium-location-bar *,
          .premium-location-bar *::before,
          .premium-location-bar *::after {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>

      {/* ======================================
          MAIN LOCATION BAR
      ====================================== */}

      <div className="premium-location-bar">

        <div className="location-premium-container">

          <div className="location-premium-content">

            {/* ==================================
                LEFT SIDE BREADCRUMB
            ================================== */}

            <nav
              className="location-breadcrumb"
              aria-label="Breadcrumb"
            >

              {/* Clickable Home Button */}

              <Link
                to="/"
                className="location-home-link"
                onClick={handleHomeClick}
              >
                <span className="location-home-icon">
                  <FaHome aria-hidden="true" />
                </span>

                <span className="location-home-text">
                  Home
                </span>
              </Link>

              {/* Breadcrumb Arrow */}

              <span
                className="location-breadcrumb-arrow"
                aria-hidden="true"
              >
                <FaChevronRight />
              </span>

              {/* Current Location */}

              <span
                className="location-current-city"
                aria-current="page"
              >
                <FaMapMarkerAlt aria-hidden="true" />

                <span className="location-current-name">
                  Hyderabad
                </span>
              </span>

            </nav>

            {/* ==================================
                RIGHT SIDE LOCATION DROPDOWN
            ================================== */}

            <div className="location-select-wrapper">

              {/* Location Pin Icon */}

              <span
                className="location-select-pin"
                aria-hidden="true"
              >
                <FaMapMarkerAlt />
              </span>

              {/* Original Location Dropdown */}

              <select
                id="location-selector"
                name="location"
                aria-label="Select Location"
                className="location-premium-select"
                value={selectedLocation}
                onChange={handleLocationChange}
              >
                <option value="">
                  Select Location
                </option>

                {cities.map((city) => (
                  <option
                    key={city.url}
                    value={city.name}
                  >
                    {city.name}
                  </option>
                ))}
              </select>

              {/* Dropdown Arrow */}

              <span
                className="location-select-arrow"
                aria-hidden="true"
              >
                <FaChevronDown />
              </span>

            </div>

          </div>

        </div>

      </div>
    </>
  );
};

export default LocationSelector;