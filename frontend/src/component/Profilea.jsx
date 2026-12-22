import React, { useState } from "react";
import {
  FaHome,
  FaMapMarkerAlt,
  FaChevronDown,
  FaChevronRight,
} from "react-icons/fa";

const LocationSelector = () => {
  // List of cities with their corresponding URLs
  const cities = [
    { name: "Bangalore", url: "https://bangalore.4uescort.in/" },
    { name: "Chennai", url: "https://chennai.4uescort.in/" },
    { name: "Delhi", url: "https://delhi.4uescort.in/" },
    { name: "Bhubaneshwar", url: "https://bhubaneshwar.4uescort.in/" },
    { name: "Kolkata", url: "https://kolkata.4uescort.in/" },
    { name: "Gurgaon", url: "https://gurgaon.4uescort.in/" },
    { name: "Ranchi", url: "https://ranchi.4uescort.in/" },
    { name: "Bhopal", url: "https://bhopal.4uescort.in/" },
    { name: "Raipur", url: "https://raipur.4uescort.in/" },
    { name: "Noida", url: "https://noida.4uescort.in/" },
    { name: "Greater Noida", url: "https://greater-noida.4uescort.in/" },
    { name: "Lucknow", url: "https://lucknow.4uescort.in/" },
    { name: "patna", url: "https://patna.4uescort.in/" },
    { name: "Jaipur", url: "https://jaipur.4uescort.in/" },
    { name: "Chandigarh", url: "https://chandigarh.4uescort.in/" },
    { name: "Vapi", url: "https://vapi.4uescort.in/" },
    { name: "Vadodara", url: "https://vadodara.4uescort.in/" },
    { name: "Mumbai", url: "https://mumbai.4uescort.in/" },
    { name: "Andheri", url: "https://andheri.4uescort.in/" },
    { name: "Dadar", url: "https://dadar.4uescort.in/" },
    { name: "Dheradun", url: "https://dheradun.4uescort.in/" },
    { name: "Gandhinagar", url: "https://gandhinagar.4uescort.in/" },
    { name: "Surat", url: "https://surat.4uescort.in/" },
    { name: "Jaislamer", url: "https://jaislamer.4uescort.in/" },
    { name: "Rajkot", url: "https://rajkot.4uescort.in/" },
    { name: "Kota", url: "https://kota.4uescort.in/" },
    { name: "Mayasore", url: "https://mayasore.4uescort.in/" },
    {
      name: "Thiruvnathampuram",
      url: "https://thiruvnathampuram.4uescort.in/",
    },
    { name: "Sikkim", url: "https://sikkim.4uescort.in/" },
    { name: "Guwahati", url: "https://guwahati.4uescort.in/" },
    { name: "Shimla", url: "https://shimla.4uescort.in/" },
    { name: "Amravati", url: "https://amravati.4uescort.in/" },
    { name: "Assam", url: "https://assam.4uescort.in/" },
    { name: "Varanasi", url: "https://varanasi.4uescort.in/" },
  ];

  // State to manage the selected location name

  const [selectedLocation, setSelectedLocation] = useState("Hyderabad");

  // Function to handle location click

  const handleLocationClick = (url, locationName) => {
    setSelectedLocation(locationName);
    window.location.href = url;
  };

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-location-bar {
          position: relative;
          isolation: isolate;
          width: 100%;
          margin-bottom: 8px;
          padding: 17px 24px;

          background: linear-gradient(
            110deg,
            #080808 0%,
            #171717 50%,
            #080808 100%
          );

          border-top: 1px solid rgba(212, 175, 55, 0.18);
          border-bottom: 1px solid rgba(212, 175, 55, 0.22);

          box-shadow:
            0 8px 30px rgba(0, 0, 0, 0.35),
            inset 0 1px 0 rgba(255, 255, 255, 0.025);
        }

        .premium-location-bar,
        .premium-location-bar *,
        .premium-location-bar *::before,
        .premium-location-bar *::after {
          box-sizing: border-box;
        }

        /* Golden Background Glow */

        .premium-location-bar::before {
          content: "";
          position: absolute;
          inset: 0;

          background: radial-gradient(
            ellipse at left center,
            rgba(212, 175, 55, 0.07),
            transparent 55%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Golden Bottom Border */

        .premium-location-bar::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);

          width: 85%;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.25),
            #d4af37,
            rgba(212, 175, 55, 0.25),
            transparent
          );

          pointer-events: none;
        }

        /* Main Container */

        .location-premium-container {
          position: relative;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
        }

        .location-premium-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        /* Breadcrumb */

        .location-breadcrumb {
          display: flex;
          align-items: center;
          gap: 14px;
          min-width: 0;
        }

        /* Premium Home Icon */

        .location-home-icon {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;

          width: 48px;
          height: 48px;
          border-radius: 14px;

          color: #f5d779;

          background: linear-gradient(
            135deg,
            rgba(212, 175, 55, 0.18),
            rgba(212, 175, 55, 0.04)
          );

          border: 1px solid rgba(212, 175, 55, 0.3);

          box-shadow:
            0 4px 15px rgba(212, 175, 55, 0.06),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);

          transition: all 0.35s ease;
        }

        .location-home-icon svg {
          width: 23px;
          height: 23px;
          transition: transform 0.35s ease;
        }

        .location-home-icon:hover {
          color: #111111;

          background: linear-gradient(
            135deg,
            #fff0b3,
            #d4af37
          );

          border-color: #f5d779;

          transform: translateY(-3px);

          box-shadow:
            0 6px 22px rgba(212, 175, 55, 0.25);
        }

        .location-home-icon:hover svg {
          transform: scale(1.08);
        }

        /* Breadcrumb Text */

        .location-breadcrumb-text {
          display: flex;
          align-items: center;
          gap: 13px;
          min-width: 0;
        }

        .location-home-text {
          color: #e5e5e5;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: 0.3px;

          transition: color 0.3s ease;
        }

        .location-home-text:hover {
          color: #f5d779;
        }

        /* Breadcrumb Arrow */

        .location-breadcrumb-arrow {
          display: flex;
          align-items: center;
          justify-content: center;

          color: #888888;
          font-size: 10px;
          flex-shrink: 0;
        }

        /* Selected Location */

        .location-current-city {
          display: inline-flex;
          align-items: center;
          gap: 8px;

          padding: 8px 16px;
          border-radius: 50px;

          color: #f5d779;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.4px;

          background: rgba(212, 175, 55, 0.08);

          border: 1px solid rgba(212, 175, 55, 0.24);

          transition:
            background-color 0.35s ease,
            border-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .location-current-city:hover {
          background: rgba(212, 175, 55, 0.15);
          border-color: rgba(212, 175, 55, 0.5);

          box-shadow:
            0 4px 18px rgba(212, 175, 55, 0.08);
        }

        .location-current-city svg {
          color: #d4af37;
          font-size: 13px;
          flex-shrink: 0;
        }

        .location-current-name {
          overflow-wrap: anywhere;
        }

        /* Premium Dropdown Wrapper */

        .location-select-wrapper {
          position: relative;

          display: flex;
          align-items: center;

          width: 255px;
          max-width: 100%;
          flex-shrink: 0;

          border-radius: 14px;

          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.07),
            rgba(255, 255, 255, 0.025)
          );

          border: 1px solid rgba(212, 175, 55, 0.38);

          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);

          box-shadow:
            0 5px 20px rgba(0, 0, 0, 0.25),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);

          transition:
            border-color 0.35s ease,
            box-shadow 0.35s ease,
            background-color 0.35s ease;
        }

        .location-select-wrapper:hover {
          border-color: #d4af37;

          box-shadow:
            0 8px 25px rgba(0, 0, 0, 0.35),
            0 0 18px rgba(212, 175, 55, 0.1);
        }

        .location-select-wrapper:focus-within {
          border-color: #f5d779;

          box-shadow:
            0 0 0 3px rgba(212, 175, 55, 0.15),
            0 8px 25px rgba(0, 0, 0, 0.35);
        }

        /* Dropdown Location Icon */

        .location-select-pin {
          position: absolute;
          left: 17px;
          top: 50%;
          transform: translateY(-50%);

          display: flex;
          align-items: center;
          justify-content: center;

          color: #f5d779;
          font-size: 17px;

          pointer-events: none;

          transition: color 0.3s ease;
        }

        /* Native Select */

        .location-premium-select {
          appearance: none;
          -webkit-appearance: none;
          -moz-appearance: none;

          display: block;

          width: 100%;
          min-width: 0;
          min-height: 50px;

          padding: 14px 45px 14px 45px;

          color: #f5d779;
          background: transparent;

          border: none;
          border-radius: 14px;
          outline: none;

          font-family: inherit;
          font-size: 14px;
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: 0.3px;

          cursor: pointer;

          text-overflow: ellipsis;
          white-space: nowrap;

          color-scheme: dark;

          transition: color 0.3s ease;
        }

        .location-premium-select:hover {
          color: #fff0b3;
        }

        /* Dropdown Options */

        .location-premium-select option {
          background-color: #151515;
          color: #eeeeee;

          font-size: 14px;
          font-weight: 500;

          padding: 12px;
        }

        .location-premium-select option:checked {
          background-color: #d4af37;
          color: #111111;
        }

        /* Dropdown Arrow */

        .location-select-arrow {
          position: absolute;
          top: 50%;
          right: 16px;

          transform: translateY(-50%);

          display: flex;
          align-items: center;
          justify-content: center;

          color: #f5d779;
          font-size: 13px;

          pointer-events: none;
        }

        .location-select-arrow svg {
          transition: transform 0.35s ease;
        }

        .location-select-wrapper:hover
        .location-select-arrow svg {
          transform: translateY(2px);
        }

        /* Tablet Responsive */

        @media (max-width: 1024px) {
          .premium-location-bar {
            padding: 15px 20px;
          }

          .location-home-icon {
            width: 44px;
            height: 44px;
            border-radius: 12px;
          }

          .location-home-icon svg {
            width: 21px;
            height: 21px;
          }

          .location-select-wrapper {
            width: 230px;
          }

          .location-premium-select {
            min-height: 47px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 768px) {
          .premium-location-bar {
            padding: 14px 15px;
          }

          .location-premium-content {
            gap: 14px;
          }

          .location-breadcrumb {
            gap: 10px;
          }

          .location-breadcrumb-text {
            gap: 9px;
          }

          .location-home-icon {
            width: 40px;
            height: 40px;
            border-radius: 11px;
          }

          .location-home-icon svg {
            width: 20px;
            height: 20px;
          }

          .location-home-text {
            font-size: 13px;
          }

          .location-breadcrumb-arrow {
            font-size: 9px;
          }

          .location-current-city {
            padding: 7px 11px;
            font-size: 13px;
            gap: 6px;
          }

          .location-current-city svg {
            font-size: 11px;
          }

          .location-select-wrapper {
            width: 190px;
            border-radius: 12px;
          }

          .location-premium-select {
            min-height: 44px;
            padding: 12px 33px 12px 36px;

            font-size: 13px;
            border-radius: 12px;
            letter-spacing: 0;
          }

          .location-select-pin {
            left: 12px;
            font-size: 14px;
          }

          .location-select-arrow {
            right: 12px;
            font-size: 11px;
          }
        }

        /* Small Mobile Responsive */

        @media (max-width: 500px) {
          .premium-location-bar {
            padding: 12px;
          }

          .location-premium-content {
            gap: 10px;
          }

          .location-breadcrumb {
            gap: 8px;
          }

          .location-home-icon {
            width: 36px;
            height: 36px;
            border-radius: 10px;
          }

          .location-home-icon svg {
            width: 18px;
            height: 18px;
          }

          .location-breadcrumb-text {
            gap: 7px;
          }

          .location-home-text {
            font-size: 12px;
          }

          .location-current-city {
            padding: 6px 9px;
            font-size: 12px;
            letter-spacing: 0;
          }

          .location-current-city svg {
            display: none;
          }

          .location-select-wrapper {
            width: 155px;
            border-radius: 11px;
          }

          .location-premium-select {
            padding: 11px 27px 11px 28px;
            font-size: 12px;
            min-height: 42px;
          }

          .location-select-pin {
            left: 10px;
            font-size: 12px;
          }

          .location-select-arrow {
            right: 10px;
            font-size: 10px;
          }
        }

        /* Extra Small Mobile */

        @media (max-width: 370px) {
          .location-premium-content {
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
          }

          .location-breadcrumb {
            justify-content: flex-start;
          }

          .location-select-wrapper {
            width: 100%;
          }

          .location-premium-select {
            font-size: 14px;
            padding: 12px 38px;
          }

          .location-select-pin {
            left: 14px;
            font-size: 15px;
          }

          .location-select-arrow {
            right: 14px;
            font-size: 12px;
          }

          .location-current-city svg {
            display: block;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .premium-location-bar *,
          .premium-location-bar *::before,
          .premium-location-bar *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Main Premium Location Bar */}

      <div className="premium-location-bar">

        <div className="location-premium-container">

          <div className="location-premium-content">

            {/* Left Side Breadcrumb */}

            <div className="location-breadcrumb">

              {/* Premium Home Logo */}

              <div className="location-home-icon">
                <FaHome aria-hidden="true" />
              </div>

              {/* Home and Current City */}

              <div className="location-breadcrumb-text">

                <span className="location-home-text">
                  Home
                </span>

                <span
                  className="location-breadcrumb-arrow"
                  aria-hidden="true"
                >
                  <FaChevronRight />
                </span>

                <span className="location-current-city">

                  <FaMapMarkerAlt aria-hidden="true" />

                  <span className="location-current-name">
                    {selectedLocation}
                  </span>

                </span>

              </div>

            </div>

            {/* Right Side Location Dropdown */}

            <div className="location-select-wrapper">

              {/* Location Pin Icon */}

              <div
                className="location-select-pin"
                aria-hidden="true"
              >
                <FaMapMarkerAlt />
              </div>

              {/* Original Select Location Functionality */}

              <select
                id="location-selector"
                name="location"
                aria-label="Select Location"
                className="location-premium-select"
                defaultValue=""
                onChange={(e) => {
                  const selectedCity = cities.find(
                    (city) => city.name === e.target.value
                  );

                  if (selectedCity) {
                    handleLocationClick(
                      selectedCity.url,
                      selectedCity.name
                    );
                  }
                }}
              >
                <option value="">
                  Select Location
                </option>

                {cities.map((city, index) => (
                  <option
                    key={index}
                    value={city.name}
                  >
                    {city.name}
                  </option>
                ))}
              </select>

              {/* Premium Dropdown Arrow */}

              <div
                className="location-select-arrow"
                aria-hidden="true"
              >
                <FaChevronDown />
              </div>

            </div>

          </div>

        </div>
      </div>
    </>
  );
};

export default LocationSelector;