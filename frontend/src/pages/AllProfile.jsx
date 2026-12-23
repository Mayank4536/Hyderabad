import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import ProfileItem from "../component/ProfileItem";
import { motion } from "framer-motion";

const AllProfile = () => {
  const { profiles } = useContext(AppContext);

  const [showFilter, setShowFilter] = useState(false);
  const [filterProfiles, setFilterProfiles] = useState([]);
  const [category, setCategory] = useState([]);
  const [sortType, setSortType] = useState("relevent");

  // Original Category Filter Function

  const toggleCategory = (e) => {
    const value = e.target.value;

    if (category.includes(value)) {
      setCategory((prev) => prev.filter((item) => item !== value));
    } else {
      setCategory((prev) => [...prev, value]);
    }
  };

  // Filter and Sort Profiles

  useEffect(() => {
    let profilesCopy = profiles.slice();

    if (category.length > 0) {
      profilesCopy = profilesCopy.filter((item) =>
        category.includes(item.category)
      );
    }

    switch (sortType) {
      case "low-high":
        profilesCopy.sort((a, b) => a.price - b.price);
        break;

      case "high-low":
        profilesCopy.sort((a, b) => b.price - a.price);
        break;

      default:
        break;
    }

    setFilterProfiles(profilesCopy);
  }, [category, sortType, profiles]);

  // Clear Filters

  const clearFilters = () => {
    setCategory([]);
    setSortType("relevent");
  };

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-all-profiles {
          position: relative;
          isolation: isolate;
          overflow-x: clip;

          width: 100%;
          min-height: 100vh;

          padding: 65px 24px;

          background: linear-gradient(
            180deg,
            #050505 0%,
            #101010 45%,
            #080808 100%
          );

          color: #ffffff;
        }

        .premium-all-profiles,
        .premium-all-profiles *,
        .premium-all-profiles *::before,
        .premium-all-profiles *::after {
          box-sizing: border-box;
        }

        /* Golden Ambient Background */

        .premium-all-profiles::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;

          width: 100%;
          height: 750px;

          background: radial-gradient(
            ellipse at top left,
            rgba(212, 175, 55, 0.1),
            transparent 65%
          );

          pointer-events: none;
          z-index: -1;
        }

        .premium-all-profiles::after {
          content: "";
          position: absolute;
          bottom: 0;
          right: 0;

          width: 100%;
          height: 750px;

          background: radial-gradient(
            ellipse at bottom right,
            rgba(212, 175, 55, 0.07),
            transparent 65%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Main Container */

        .all-profiles-container {
          position: relative;

          width: 100%;
          max-width: 1450px;

          margin: 0 auto;
        }

        /* Premium Page Header */

        .all-profiles-header {
          margin-bottom: 50px;
          text-align: center;
        }

        .all-profiles-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;

          padding: 10px 22px;
          margin-bottom: 22px;

          color: #f5d779;

          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;

          background: rgba(212, 175, 55, 0.075);

          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 50px;

          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
        }

        .all-profiles-badge svg {
          color: #f5d779;
          animation: allProfilesSparkle 3s ease-in-out infinite;
        }

        @keyframes allProfilesSparkle {
          0%, 100% {
            opacity: 0.65;
            transform: scale(1);
          }

          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }

        /* Main Heading */

        .all-profiles-heading {
          margin: 0;

          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(35px, 4.5vw, 58px);
          font-weight: 500;
          line-height: 1.3;
          letter-spacing: 1px;
        }

        .all-profiles-gold {
          background: linear-gradient(
            110deg,
            #b98a27,
            #f5d779,
            #fff0b3,
            #d4af37,
            #f5d779
          );

          background-size: 200% auto;

          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          animation: allProfilesGold 7s linear infinite;
        }

        @keyframes allProfilesGold {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Golden Divider */

        .all-profiles-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;

          margin-top: 25px;
        }

        .all-profiles-divider::before,
        .all-profiles-divider::after {
          content: "";
          width: 130px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .all-profiles-divider::after {
          transform: rotate(180deg);
        }

        .all-profiles-diamond {
          width: 9px;
          height: 9px;

          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 15px rgba(212, 175, 55, 0.65);
        }

        /* Main Page Layout */

        .all-profiles-layout {
          display: grid;
          grid-template-columns: 280px minmax(0, 1fr);
          align-items: start;
          gap: 32px;
        }

        /* Filter Sidebar */

        .profiles-filter-sidebar {
          position: sticky;
          top: 25px;

          width: 100%;
          min-width: 0;
        }

        /* Filter Card */

        .profiles-filter-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          border-radius: 22px;

          background: linear-gradient(
            145deg,
            #1a1a1a,
            #0c0c0c
          );

          border: 1px solid rgba(212, 175, 55, 0.3);

          box-shadow:
            0 15px 40px rgba(0, 0, 0, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);
        }

        /* Golden Top Border */

        .profiles-filter-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 10%;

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

          pointer-events: none;
          z-index: 2;
        }

        /* Filter Header */

        .profiles-filter-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;

          width: 100%;
          padding: 22px 20px;

          background: linear-gradient(
            110deg,
            rgba(212, 175, 55, 0.12),
            rgba(212, 175, 55, 0.03)
          );

          border: none;
          border-bottom: 1px solid rgba(212, 175, 55, 0.18);

          color: #f5d779;

          font-size: 16px;
          font-weight: 600;
          letter-spacing: 1.5px;

          text-align: left;
        }

        .profiles-filter-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        /* Filter Icon */

        .profiles-filter-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;

          width: 40px;
          height: 40px;
          border-radius: 12px;

          background: rgba(212, 175, 55, 0.10);

          border: 1px solid rgba(212, 175, 55, 0.28);

          color: #f5d779;
        }

        /* Mobile Filter Arrow */

        .profiles-filter-arrow {
          display: none;

          width: 16px;
          height: 16px;

          object-fit: contain;

          filter: brightness(0) invert(1);

          transition: transform 0.35s ease;
        }

        .profiles-filter-arrow.arrow-open {
          transform: rotate(90deg);
        }

        /* Category Panel */

        .profiles-category-panel {
          padding: 23px 18px;
        }

        .profiles-category-heading {
          margin: 0 0 20px;

          color: #f5d779;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2px;
        }

        .profiles-category-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        /* Category Options */

        .profiles-category-option {
          position: relative;

          display: flex;
          align-items: center;
          gap: 12px;

          width: 100%;
          min-height: 50px;

          padding: 13px 12px;

          border-radius: 12px;

          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.07);

          color: #d4d4d4;

          font-size: 12px;
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: 0.3px;

          cursor: pointer;

          transition:
            background-color 0.35s ease,
            border-color 0.35s ease,
            color 0.35s ease;
        }

        .profiles-category-option:hover {
          color: #f5d779;

          background: rgba(212, 175, 55, 0.07);

          border-color: rgba(212, 175, 55, 0.35);
        }

        .profiles-category-option.category-active {
          color: #f5d779;

          background: linear-gradient(
            90deg,
            rgba(212, 175, 55, 0.15),
            rgba(212, 175, 55, 0.035)
          );

          border-color: rgba(212, 175, 55, 0.5);
        }

        /* Custom Golden Checkbox */

        .profiles-checkbox {
          appearance: none;
          -webkit-appearance: none;

          position: relative;
          flex-shrink: 0;

          width: 19px;
          height: 19px;
          margin: 0;

          border-radius: 5px;

          border: 1.5px solid rgba(212, 175, 55, 0.5);

          background: rgba(0, 0, 0, 0.25);

          cursor: pointer;
          transition: all 0.3s ease;
        }

        .profiles-checkbox:checked {
          background: linear-gradient(
            135deg,
            #fff0b3,
            #d4af37
          );

          border-color: #f5d779;

          box-shadow:
            0 0 12px rgba(212, 175, 55, 0.22);
        }

        .profiles-checkbox:checked::after {
          content: "";
          position: absolute;

          left: 5px;
          top: 2px;

          width: 5px;
          height: 10px;

          border: solid #111111;
          border-width: 0 2px 2px 0;

          transform: rotate(45deg);
        }

        .profiles-checkbox:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        /* Clear Filters Button */

        .profiles-clear-button {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;

          width: 100%;
          margin-top: 24px;

          padding: 13px 16px;
          border-radius: 12px;

          background: linear-gradient(
            120deg,
            #c99b32,
            #f5d779,
            #d4af37
          );

          border: 1px solid rgba(255, 230, 152, 0.65);

          color: #111111;

          font-size: 14px;
          font-weight: 700;

          cursor: pointer;

          box-shadow:
            0 5px 18px rgba(212, 175, 55, 0.16);

          transition:
            transform 0.35s ease,
            box-shadow 0.35s ease;
        }

        .profiles-clear-button:hover {
          transform: translateY(-3px);

          box-shadow:
            0 8px 25px rgba(212, 175, 55, 0.3);
        }

        .profiles-clear-button::before {
          content: "";
          position: absolute;
          top: 0;
          left: -130%;

          width: 65%;
          height: 100%;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.45),
            transparent
          );

          transform: skewX(-25deg);
          transition: left 0.7s ease;

          pointer-events: none;
          z-index: -1;
        }

        .profiles-clear-button:hover::before {
          left: 150%;
        }

        /* Right Content */

        .profiles-main-content {
          width: 100%;
          min-width: 0;
        }

        /* Premium Sorting Bar */

        .profiles-sort-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;

          margin-bottom: 28px;
          padding: 16px 20px;

          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.055),
            rgba(255, 255, 255, 0.015)
          );

          border: 1px solid rgba(212, 175, 55, 0.22);
          border-radius: 17px;

          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);

          box-shadow:
            0 8px 25px rgba(0, 0, 0, 0.25);
        }

        /* Profile Count */

        .profiles-result-count {
          display: flex;
          align-items: center;
          gap: 10px;

          color: #d4d4d4;

          font-size: 14px;
          font-weight: 500;
        }

        .profiles-count-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          min-width: 38px;
          min-height: 35px;

          padding: 7px 12px;
          border-radius: 10px;

          color: #f5d779;

          background: rgba(212, 175, 55, 0.1);
          border: 1px solid rgba(212, 175, 55, 0.28);

          font-size: 16px;
          font-weight: 700;
        }

        /* Dropdown Wrapper */

        .profiles-sort-wrapper {
          position: relative;

          display: flex;
          align-items: center;

          width: 220px;
          max-width: 100%;
        }

        /* Premium Select */

        .profiles-sort-select {
          appearance: none;
          -webkit-appearance: none;
          -moz-appearance: none;

          width: 100%;
          min-height: 46px;

          padding: 12px 42px 12px 16px;

          color: #f5d779;

          background: #151515;

          border: 1px solid rgba(212, 175, 55, 0.35);
          border-radius: 12px;

          font-size: 14px;
          font-weight: 500;

          cursor: pointer;
          color-scheme: dark;

          transition:
            border-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .profiles-sort-select:hover {
          border-color: #d4af37;
        }

        .profiles-sort-select:focus {
          outline: none;
          border-color: #f5d779;

          box-shadow:
            0 0 0 3px rgba(212, 175, 55, 0.15);
        }

        .profiles-sort-select option {
          background: #151515;
          color: #ffffff;
        }

        .profiles-sort-arrow {
          position: absolute;
          right: 15px;
          top: 50%;

          transform: translateY(-50%);

          color: #f5d779;
          pointer-events: none;
        }

        /* Premium Profile Grid */

        .all-profiles-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));

          column-gap: 18px;
          row-gap: 26px;

          width: 100%;

          align-items: stretch;
        }

        /* Individual Profile Wrapper */

        .all-profile-item {
          position: relative;

          width: 100%;
          min-width: 0;
          height: 100%;
        }

        .all-profile-item:hover {
          z-index: 2;
        }

        .all-profile-item:focus-within {
          z-index: 2;
        }

        /* Existing ProfileItem Compatibility */

        .all-profile-item > a {
          display: flex;
          flex-direction: column;

          width: 100%;
          height: 100%;
          min-width: 0;

          text-decoration: none;
        }

        .all-profile-item .luxury-profile-item {
          height: 100%;
          border-radius: 18px;
        }

        .all-profile-item .profile-item-details {
          padding: 16px 14px;
          gap: 9px;
        }

        .all-profile-item .profile-item-name {
          font-size: 19px;
        }

        .all-profile-item .profile-item-arrow {
          width: 31px;
          height: 31px;
        }

        /* Empty Results */

        .profiles-empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 15px;

          min-height: 300px;
          padding: 40px 20px;

          text-align: center;

          background: rgba(255, 255, 255, 0.025);

          border: 1px dashed rgba(212, 175, 55, 0.35);
          border-radius: 20px;
        }

        .profiles-empty-state h3 {
          color: #f5d779;
          font-family: Georgia, serif;
          font-size: 26px;
          font-weight: 500;
          margin: 0;
        }

        .profiles-empty-state p {
          margin: 0;
          color: #b5b5b5;
          font-size: 14px;
        }

        .profiles-empty-state button {
          max-width: 180px;
          margin-top: 10px;
        }

        /* Golden Bottom Border */

        .all-profiles-bottom {
          width: 100%;
          height: 1px;
          margin-top: 55px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.2),
            rgba(212, 175, 55, 0.65),
            rgba(212, 175, 55, 0.2),
            transparent
          );
        }

        /* Keyboard Accessibility */

        .premium-all-profiles button:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 3px;
        }

        /* Laptop Responsive */

        @media (max-width: 1200px) {
          .all-profiles-layout {
            grid-template-columns: 250px minmax(0, 1fr);
            gap: 24px;
          }

          .all-profiles-grid {
            column-gap: 15px;
            row-gap: 22px;
          }

          .all-profile-item .profile-item-name {
            font-size: 17px;
          }

          .all-profile-item .profile-item-details {
            padding: 14px 11px;
          }
        }

        /* Tablet Responsive */

        @media (max-width: 1023px) {
          .premium-all-profiles {
            padding: 50px 18px;
          }

          .all-profiles-heading {
            font-size: 44px;
          }

          .all-profiles-layout {
            grid-template-columns: 225px minmax(0, 1fr);
            gap: 20px;
          }

          .all-profiles-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));

            column-gap: 12px;
            row-gap: 20px;
          }

          .profiles-category-panel {
            padding: 18px 13px;
          }

          .profiles-category-option {
            font-size: 11px;
            gap: 8px;
            padding: 12px 10px;
          }

          .profiles-sort-bar {
            padding: 14px;
          }

          .profiles-sort-wrapper {
            width: 190px;
          }

          .profiles-sort-select {
            font-size: 13px;
          }

          .all-profile-item .profile-item-arrow {
            width: 27px;
            height: 27px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 767px) {
          .premium-all-profiles {
            padding: 38px 14px;
          }

          .all-profiles-header {
            margin-bottom: 32px;
          }

          .all-profiles-heading {
            font-size: 34px;
          }

          .all-profiles-badge {
            padding: 9px 17px;
            margin-bottom: 18px;
            font-size: 10px;
            letter-spacing: 2px;
          }

          .all-profiles-divider {
            margin-top: 20px;
          }

          .all-profiles-divider::before,
          .all-profiles-divider::after {
            width: 80px;
          }

          .all-profiles-layout {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .profiles-filter-sidebar {
            position: relative;
            top: 0;
          }

          .profiles-filter-card {
            border-radius: 16px;
          }

          .profiles-filter-header {
            padding: 15px 17px;
            font-size: 14px;
            cursor: pointer;
          }

          .profiles-filter-icon {
            width: 36px;
            height: 36px;
          }

          .profiles-filter-arrow {
            display: block;
          }

          .profiles-category-panel {
            display: none;
            padding: 18px 16px;
          }

          .profiles-category-panel.filter-open {
            display: block;
          }

          .profiles-category-option {
            font-size: 13px;
            padding: 13px;
            gap: 12px;
          }

          .profiles-sort-bar {
            padding: 13px;
            margin-bottom: 20px;
            gap: 12px;
            border-radius: 14px;
          }

          .profiles-result-count {
            font-size: 13px;
            gap: 7px;
          }

          .profiles-count-badge {
            font-size: 14px;
            padding: 6px 10px;
          }

          .profiles-sort-wrapper {
            width: 180px;
          }

          .profiles-sort-select {
            font-size: 12px;
            min-height: 42px;
            padding: 11px 32px 11px 12px;
          }

          .all-profiles-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));

            column-gap: 14px;
            row-gap: 20px;
          }

          .all-profile-item .profile-item-name {
            font-size: 17px;
          }

          .all-profile-item .luxury-profile-item {
            border-radius: 15px;
          }

          .all-profiles-bottom {
            margin-top: 35px;
          }
        }

        /* Small Mobile */

        @media (max-width: 480px) {
          .premium-all-profiles {
            padding: 32px 10px;
          }

          .all-profiles-heading {
            font-size: 30px;
          }

          .all-profiles-grid {
            column-gap: 10px;
            row-gap: 16px;
          }

          .all-profile-item .profile-item-details {
            padding: 12px 9px;
            gap: 6px;
          }

          .all-profile-item .profile-item-name {
            font-size: 16px;
          }

          .all-profile-item .profile-item-arrow {
            width: 25px;
            height: 25px;
          }

          .all-profile-item .profile-item-arrow svg {
            width: 13px;
            height: 13px;
          }

          .profiles-sort-wrapper {
            width: 165px;
          }
        }

        /* Extra Small Mobile */

        @media (max-width: 360px) {
          .premium-all-profiles {
            padding: 28px 8px;
          }

          .all-profiles-heading {
            font-size: 26px;
          }

          .profiles-sort-bar {
            flex-direction: column;
            align-items: stretch;
          }

          .profiles-sort-wrapper {
            width: 100%;
          }

          .all-profiles-grid {
            column-gap: 8px;
            row-gap: 14px;
          }

          .all-profile-item .profile-item-name {
            font-size: 14px;
          }
        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .premium-all-profiles *,
          .premium-all-profiles *::before,
          .premium-all-profiles *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Main All Profiles Page */}

      <div className="premium-all-profiles">

        <div className="all-profiles-container">

          {/* Premium Page Header */}

          <motion.div
            className="all-profiles-header"
            initial={{ opacity: 0.2, y: 50 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            {/* Premium Crown Badge */}

            <div className="all-profiles-badge">

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M2 4l5 6 5-7 5 7 5-6-2 13H4L2 4z"
                />

                <path d="M5 21h14" />
              </svg>

              <span data-seo-description>Sexy & hot independent call girls services available in hyderabad. see our 500+ profiles in our 4uescort website.</span>

            </div>

            {/* Original Heading */}

            <h1 data-seo-title className="all-profiles-heading">
              Hyderabad Escorts call girls service{" "}
              <span className="all-profiles-gold">
                Verified Profiles
              </span>
            </h1>

            {/* Golden Divider */}

            <div
              className="all-profiles-divider"
              aria-hidden="true"
            >
              <div className="all-profiles-diamond"></div>
            </div>

          </motion.div>

          {/* Main Page Layout */}

          <div className="all-profiles-layout">

            {/* Left Sidebar Filters */}

            <motion.div
              className="profiles-filter-sidebar"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >

              <div className="profiles-filter-card">

                {/* Filter Header */}

                <button
                  type="button"
                  onClick={() => setShowFilter(!showFilter)}
                  className="profiles-filter-header"
                  aria-expanded={showFilter}
                  aria-controls="profile-category-panel"
                >

                  <span className="profiles-filter-title">

                    <span className="profiles-filter-icon">

                      <svg
                        width="21"
                        height="21"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 6h16" />
                        <path d="M4 12h16" />
                        <path d="M4 18h16" />

                        <circle cx="8" cy="6" r="2" />
                        <circle cx="16" cy="12" r="2" />
                        <circle cx="10" cy="18" r="2" />
                      </svg>

                    </span>

                    FILTERS

                  </span>

                  <img
                    className={`profiles-filter-arrow ${
                      showFilter ? "arrow-open" : ""
                    }`}
                    src={assets.dropdown_icon}
                    alt=""
                  />

                </button>

                {/* Original Category Filter */}

                <motion.div
                  id="profile-category-panel"
                  className={`profiles-category-panel ${
                    showFilter ? "filter-open" : ""
                  }`}
                  initial={{ opacity: 0.2, y: 20 }}
                  transition={{ duration: 0.5 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >

                  <p className="profiles-category-heading">
                    CATEGORIES
                  </p>

                  <div className="profiles-category-list">

                    {/* Top Profiles */}

                    <label
                      className={`profiles-category-option ${
                        category.includes("TopProfile")
                          ? "category-active"
                          : ""
                      }`}
                    >
                      <input
                        className="profiles-checkbox"
                        type="checkbox"
                        name="category"
                        value="TopProfile"
                        checked={category.includes("TopProfile")}
                        onChange={toggleCategory}
                      />

                      <span>TOP PROFILES</span>
                    </label>

                    {/* Best Profiles */}

                    <label
                      className={`profiles-category-option ${
                        category.includes("BestProfile")
                          ? "category-active"
                          : ""
                      }`}
                    >
                      <input
                        className="profiles-checkbox"
                        type="checkbox"
                        name="category"
                        value="BestProfile"
                        checked={category.includes("BestProfile")}
                        onChange={toggleCategory}
                      />

                      <span>BEST PROFILES</span>
                    </label>

                    {/* Independent Profiles */}

                    <label
                      className={`profiles-category-option ${
                        category.includes("IndependentProfile")
                          ? "category-active"
                          : ""
                      }`}
                    >
                      <input
                        className="profiles-checkbox"
                        type="checkbox"
                        name="category"
                        value="IndependentProfile"
                        checked={category.includes("IndependentProfile")}
                        onChange={toggleCategory}
                      />

                      <span>INDEPENDENT PROFILES</span>
                    </label>

                  </div>

                  {/* Clear Filters Button */}

                  <button
                    type="button"
                    className="profiles-clear-button"
                    onClick={clearFilters}
                  >
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                      <path d="M3 3v5h5" />
                    </svg>

                    Clear Filters
                  </button>

                </motion.div>

              </div>

            </motion.div>

            {/* Right Side Content */}

            <motion.div
              className="profiles-main-content"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >

              {/* Premium Sorting Bar */}

              <div className="profiles-sort-bar">

                {/* Dynamic Profile Count */}

                <div
                  className="profiles-result-count"
                  aria-live="polite"
                >
                  <span className="profiles-count-badge">
                    {filterProfiles.length}
                  </span>

                  <span>Profiles Found</span>
                </div>

                {/* Original Product Sort */}

                <div className="profiles-sort-wrapper">

                  <select
                    id="profile-sort"
                    name="profileSort"
                    aria-label="Sort profiles"
                    value={sortType}
                    onChange={(e) => setSortType(e.target.value)}
                    className="profiles-sort-select"
                  >
                    <option value="relevent">
                      Sort by: Relevant
                    </option>

                    <option value="low-high">
                      Sort by: Low to High
                    </option>

                    <option value="high-low">
                      Sort by: High to Low
                    </option>
                  </select>

                  {/* Golden Dropdown Arrow */}

                  <svg
                    className="profiles-sort-arrow"
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>

                </div>

              </div>

              {/* Original Profile Mapping */}

              {filterProfiles.length > 0 ? (

                <div
                  onClick={() => window.scrollTo(0, 0)}
                  className="all-profiles-grid"
                >
                  {filterProfiles.map((item, index) => (
                    <motion.div
                      key={item._Id ?? index}
                      className="all-profile-item"
                      initial={{
                        opacity: 0,
                        y: 35,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: 0.6,
                        delay: (index % 4) * 0.08,
                        ease: "easeOut",
                      }}
                      viewport={{
                        once: true,
                        amount: 0.1,
                      }}
                    >

                      <ProfileItem
                        Id={item._Id}
                        image={item.image}
                        name={item.name}
                      />

                    </motion.div>
                  ))}
                </div>

              ) : (

                /* Empty Results */

                <div className="profiles-empty-state">

                  <svg
                    width="50"
                    height="50"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#d4af37"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />

                    <path d="M21 21l-4.35-4.35" />

                    <path d="M8 11h6" />
                  </svg>

                  <h3>No Profiles Found</h3>

                  <p>
                    Try selecting a different category.
                  </p>

                  <button
                    type="button"
                    className="profiles-clear-button"
                    onClick={clearFilters}
                  >
                    Reset Filters
                  </button>

                </div>

              )}

            </motion.div>

          </div>

          {/* Bottom Golden Border */}

          <div
            className="all-profiles-bottom"
            aria-hidden="true"
          ></div>

        </div>

      </div>
    </>
  );
};

export default AllProfile;