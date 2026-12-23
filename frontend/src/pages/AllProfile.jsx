import React, {
  useContext,
  useMemo,
  useState,
} from "react";

import { AppContext } from "../context/AppContext";

import { locations } from "../seo/seoData.js";
import ProfileItem from "../component/ProfileItem";

import {
  FaCrown,
  FaSlidersH,
  FaChevronDown,
  FaUndoAlt,
  FaSearch,
} from "react-icons/fa";

// ==========================================
// ORIGINAL PROFILE CATEGORIES
// ==========================================

// Repeat selected area labels in the original list order.
const areaLabels = locations.flatMap(({ name }, i) =>
  i % 5 === 0 || i % 5 === 3 ? [name, name] : [name]
);

const categories = [
  {
    value: "TopProfile",
    label: "TOP PROFILES",
  },
  {
    value: "BestProfile",
    label: "BEST PROFILES",
  },
  {
    value: "IndependentProfile",
    label: "INDEPENDENT PROFILES",
  },
];

// ==========================================
// ALL PROFILE COMPONENT
// ==========================================

const AllProfile = () => {
  const { profiles } = useContext(AppContext);

  const [showFilter, setShowFilter] = useState(false);

  const [category, setCategory] = useState([]);

  const [sortType, setSortType] = useState("relevent");

  // ========================================
  // CATEGORY FILTER FUNCTION
  // ========================================

  const toggleCategory = (event) => {
    const { value } = event.target;

    setCategory((previous) =>
      previous.includes(value)
        ? previous.filter((item) => item !== value)
        : [...previous, value]
    );
  };

  // ========================================
  // FILTER AND SORT PROFILES
  // ========================================

  const filterProfiles = useMemo(() => {
    if (!Array.isArray(profiles)) {
      return [];
    }

    // Assign display labels before filtering or sorting.
    let profilesCopy = profiles.filter(Boolean).map((item, index) => ({
      ...item,
      displayArea: areaLabels[index % areaLabels.length] ?? "Hyderabad",
    }));

    // Category Filter

    if (category.length > 0) {
      profilesCopy = profilesCopy.filter((item) =>
        category.includes(item.category)
      );
    }

    // Price Sorting

    if (
      sortType === "low-high" ||
      sortType === "high-low"
    ) {
      profilesCopy.sort((a, b) => {
        const priceA = Number(a.price);
        const priceB = Number(b.price);

        const validA =
          a.price != null &&
          a.price !== "" &&
          Number.isFinite(priceA);

        const validB =
          b.price != null &&
          b.price !== "" &&
          Number.isFinite(priceB);

        if (!validA && !validB) return 0;

        if (!validA) return 1;

        if (!validB) return -1;

        return sortType === "low-high"
          ? priceA - priceB
          : priceB - priceA;
      });
    }

    return profilesCopy;
  }, [profiles, category, sortType]);

  // ========================================
  // CLEAR ALL FILTERS
  // ========================================

  const clearFilters = () => {
    setCategory([]);
    setSortType("relevent");
  };

  return (
    <>
      <style>{`

        /* ======================================
           MAIN ALL PROFILES PAGE
        ====================================== */

        .premium-all-profiles {
          position: relative;

          width: 100%;
          max-width: 100%;

          min-height: 100vh;

          margin: 0;
          padding: 65px 20px;

          isolation: isolate;

          color: #ffffff;

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(212,175,55,0.075),
              transparent 48%
            ),
            radial-gradient(
              ellipse at 50% 100%,
              rgba(212,175,55,0.035),
              transparent 45%
            ),
            linear-gradient(
              180deg,
              #050505 0%,
              #101010 45%,
              #080808 100%
            );
        }

        .premium-all-profiles,
        .premium-all-profiles *,
        .premium-all-profiles *::before,
        .premium-all-profiles *::after {
          box-sizing: border-box;
        }

        /* ======================================
           MAIN CONTAINER
        ====================================== */

        .all-profiles-container {
          position: relative;

          width: 100%;
          max-width: 1450px;

          margin: 0 auto;
          padding: 0;
        }

        /* ======================================
           PREMIUM PAGE HEADER
        ====================================== */

        .all-profiles-header {
          display: flex;

          flex-direction: column;

          align-items: center;
          justify-content: center;

          width: 100%;

          margin: 0 auto 48px;

          text-align: center;
        }

        /* ======================================
           PREMIUM CROWN
        ====================================== */

        .all-profiles-crown {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          width: 54px;
          height: 54px;

          margin-bottom: 22px;

          border-radius: 16px;

          border: 1px solid
            rgba(212,175,55,0.32);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.17),
            rgba(212,175,55,0.035)
          );

          color: #f5d779;

          box-shadow:
            0 8px 24px rgba(0,0,0,0.3),
            inset 0 1px 0
            rgba(255,255,255,0.06);
        }

        .all-profiles-crown svg {
          display: block;

          width: 24px;
          height: 24px;
        }

        /* ======================================
           ORIGINAL MAIN HEADING
        ====================================== */

        .all-profiles-heading {
          display: block;

          width: 100%;
          max-width: 1050px;

          margin: 0 auto;
          padding: 0;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(34px, 4vw, 54px);

          font-weight: 500;

          line-height: 1.3;

          letter-spacing: -0.8px;

          text-align: center;

          text-wrap: balance;

          overflow-wrap: break-word;

          color: #f6f2e9;
        }

        .all-profiles-gold {
          color: #efd17a;

          background: linear-gradient(
            120deg,
            #fff1b8 0%,
            #f5d779 28%,
            #d4af37 55%,
            #f8df91 85%,
            #fff0ad 100%
          );

          -webkit-background-clip: text;
          background-clip: text;

          -webkit-text-fill-color: transparent;
        }

        /* ======================================
           SEO DESCRIPTION
        ====================================== */

        .all-profiles-description {
          width: 100%;
          max-width: 800px;

          margin: 20px auto 0;
          padding: 0;

          font-size: 17px;
          font-weight: 400;

          line-height: 1.85;

          letter-spacing: 0.1px;

          color: #d0d0d0;

          text-align: center;

          overflow-wrap: break-word;
        }

        /* ======================================
           PREMIUM GOLDEN DIVIDER
        ====================================== */

        .all-profiles-divider {
          display: flex;

          align-items: center;
          justify-content: center;

          width: 100%;

          gap: 14px;

          margin: 25px auto 0;

          pointer-events: none;
        }

        .all-profiles-divider::before,
        .all-profiles-divider::after {
          content: "";

          width: 110px;
          max-width: 35%;

          height: 1px;
        }

        .all-profiles-divider::before {
          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .all-profiles-divider::after {
          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .all-profiles-diamond {
          width: 9px;
          height: 9px;

          flex-shrink: 0;

          transform: rotate(45deg);

          background: #f5d779;

          box-shadow:
            0 0 14px rgba(212,175,55,0.45);
        }

        /* ======================================
           MAIN PAGE LAYOUT
        ====================================== */

        .all-profiles-layout {
          display: grid;

          grid-template-columns:
            280px minmax(0, 1fr);

          gap: 28px;

          align-items: start;

          width: 100%;

          margin: 0;
          padding: 0;
        }

        /* ======================================
           FILTER SIDEBAR
        ====================================== */

        .all-profiles-sidebar {
          position: sticky;

          top: 110px;

          width: 100%;
          min-width: 0;

          border: 1px solid
            rgba(212,175,55,0.23);

          border-radius: 19px;

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(212,175,55,0.07),
              transparent 65%
            ),
            linear-gradient(
              145deg,
              #181818,
              #0d0d0d
            );

          box-shadow:
            0 15px 35px rgba(0,0,0,0.35);

          overflow: hidden;
        }

        /* ======================================
           FILTER HEADER
        ====================================== */

        .profiles-filter-heading,
        .profiles-filter-toggle {
          display: flex;

          align-items: center;
          justify-content: space-between;

          width: 100%;

          margin: 0;
          padding: 21px 20px;

          border: none;

          border-bottom: 1px solid
            rgba(212,175,55,0.17);

          background: transparent;

          color: #efd17a;

          font-size: 14px;
          font-weight: 600;

          letter-spacing: 1.6px;
        }

        .profiles-filter-toggle {
          display: none;

          cursor: pointer;

          -webkit-tap-highlight-color:
            transparent;

          touch-action: manipulation;
        }

        .profiles-filter-title {
          display: inline-flex;

          align-items: center;

          gap: 12px;
        }

        .profiles-filter-title svg {
          width: 18px;
          height: 18px;

          flex-shrink: 0;
        }

        .profiles-filter-arrow {
          width: 14px;
          height: 14px;

          flex-shrink: 0;

          transition: transform 0.25s ease;
        }

        .profiles-filter-arrow.arrow-open {
          transform: rotate(180deg);
        }

        /* ======================================
           FILTER CONTENT
        ====================================== */

        .profiles-filter-panel {
          display: block;

          width: 100%;

          padding: 22px 16px;
        }

        .profiles-category-heading {
          margin: 0 0 16px;

          padding: 0 4px;

          font-size: 12px;
          font-weight: 600;

          letter-spacing: 1.6px;

          color: #bababa;
        }

        .profiles-category-list {
          display: flex;

          flex-direction: column;

          gap: 10px;

          width: 100%;
        }

        /* ======================================
           CATEGORY CHECKBOX
        ====================================== */

        .profiles-category-item {
          display: flex;

          align-items: center;

          gap: 11px;

          width: 100%;

          min-height: 49px;

          margin: 0;

          padding: 13px 12px;

          border: 1px solid
            rgba(255,255,255,0.09);

          border-radius: 11px;

          background: rgba(255,255,255,0.025);

          color: #d5d5d5;

          font-size: 12px;
          font-weight: 500;

          line-height: 1.5;

          letter-spacing: 0.25px;

          cursor: pointer;

          user-select: none;

          -webkit-tap-highlight-color:
            transparent;

          transition:
            background 0.25s ease,
            border-color 0.25s ease,
            color 0.25s ease;
        }

        .profiles-category-item input {
          width: 17px;
          height: 17px;

          margin: 0;

          flex-shrink: 0;

          accent-color: #d4af37;

          cursor: pointer;
        }

        .profiles-category-item span {
          min-width: 0;

          overflow-wrap: anywhere;
        }

        .profiles-category-item.category-active {
          color: #f5d779;

          border-color:
            rgba(212,175,55,0.5);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.15),
            rgba(212,175,55,0.045)
          );
        }

        /* ======================================
           CLEAR FILTER BUTTON
        ====================================== */

        .profiles-clear-button {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 9px;

          width: 100%;

          min-height: 46px;

          margin: 20px 0 0;

          padding: 12px 16px;

          border: 1px solid
            rgba(212,175,55,0.35);

          border-radius: 11px;

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.12),
            rgba(212,175,55,0.035)
          );

          color: #efd17a;

          font-size: 14px;
          font-weight: 600;

          cursor: pointer;

          touch-action: manipulation;

          transition:
            color 0.25s ease,
            background 0.25s ease,
            border-color 0.25s ease;
        }

        .profiles-clear-button svg {
          flex-shrink: 0;
        }

        /* ======================================
           PROFILE RESULTS CONTAINER
        ====================================== */

        .all-profiles-results {
          width: 100%;
          min-width: 0;
        }

        /* ======================================
           RESULT COUNT AND SORTING
        ====================================== */

        .all-profiles-toolbar {
          display: flex;

          align-items: center;
          justify-content: space-between;

          gap: 16px;

          width: 100%;

          margin-bottom: 22px;

          padding: 14px 17px;

          border: 1px solid
            rgba(212,175,55,0.18);

          border-radius: 15px;

          background: linear-gradient(
            135deg,
            #171717,
            #101010
          );
        }

        .all-profiles-count {
          display: flex;

          align-items: center;

          gap: 8px;

          color: #d5d5d5;

          font-size: 15px;

          font-weight: 500;

          line-height: 1.5;
        }

        .all-profiles-count-number {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          min-width: 36px;
          min-height: 32px;

          padding: 5px 10px;

          border-radius: 9px;

          border: 1px solid
            rgba(212,175,55,0.25);

          background:
            rgba(212,175,55,0.11);

          color: #f5d779;

          font-size: 15px;

          font-weight: 600;
        }

        /* ======================================
           SORT DROPDOWN
        ====================================== */

        .profiles-sort-wrapper {
          position: relative;

          width: 205px;
          max-width: 100%;

          min-width: 0;
        }

        .profiles-sort-select {
          display: block;

          width: 100%;

          min-height: 44px;

          padding: 11px 40px 11px 14px;

          border: 1px solid
            rgba(212,175,55,0.28);

          border-radius: 10px;

          background: #0c0c0c;

          color: #efd17a;

          font-size: 14px;

          font-weight: 500;

          line-height: 1.5;

          cursor: pointer;

          appearance: none;
          -webkit-appearance: none;

          color-scheme: dark;
        }

        .profiles-sort-select option {
          background: #121212;

          color: #ffffff;
        }

        .profiles-sort-arrow {
          position: absolute;

          top: 50%;
          right: 14px;

          transform: translateY(-50%);

          width: 13px;
          height: 13px;

          color: #d4af37;

          pointer-events: none;
        }

        /* ======================================
           DESKTOP FOUR COLUMN PROFILE GRID
        ====================================== */

        .all-profiles-grid {
          display: grid;

          grid-template-columns:
            repeat(4, minmax(0, 1fr));

          column-gap: 17px;
          row-gap: 24px;

          align-items: stretch;

          width: 100%;

          margin: 0;
          padding: 0;

          list-style: none;
        }

        /* ======================================
           PROFILE CARD WRAPPER
        ====================================== */

        .all-profile-item {
          position: relative;

          display: flex;

          flex-direction: column;

          width: 100%;

          min-width: 0;

          height: 100%;

          margin: 0;
          padding: 0;
        }

        .all-profile-item > a {
          display: flex;

          flex-direction: column;

          width: 100%;
          min-width: 0;

          height: 100%;

          flex: 1;

          text-decoration: none;
        }

        .all-profile-item .luxury-profile-item {
          width: 100%;

          height: 100%;

          min-width: 0;

          flex: 1;

          border-radius: 17px;
        }

        .all-profile-item img {
          display: block;

          max-width: 100%;

          object-fit: cover;
          object-position: center top;
        }

        .all-profile-item .profile-item-details {
          min-width: 0;

          padding: 15px 12px;

          gap: 8px;
        }

        .all-profile-item .profile-item-name {
          min-width: 0;

          font-size: 18px;

          line-height: 1.4;

          overflow-wrap: anywhere;
        }

        .all-profile-item .profile-item-arrow {
          width: 29px;
          height: 29px;

          flex-shrink: 0;
        }

        /* ======================================
           EMPTY RESULTS
        ====================================== */

        .profiles-empty {
          display: flex;

          flex-direction: column;

          align-items: center;
          justify-content: center;

          width: 100%;

          min-height: 340px;

          padding: 45px 20px;

          border: 1px solid
            rgba(212,175,55,0.2);

          border-radius: 20px;

          background: linear-gradient(
            145deg,
            #161616,
            #0c0c0c
          );

          text-align: center;
        }

        .profiles-empty > svg {
          color: #d4af37;

          margin-bottom: 22px;
        }

        .profiles-empty h3 {
          margin: 0 0 12px;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 29px;

          font-weight: 500;

          color: #efd17a;
        }

        .profiles-empty p {
          margin: 0;

          color: #bdbdbd;

          font-size: 15px;

          line-height: 1.75;
        }

        .profiles-empty .profiles-clear-button {
          max-width: 200px;
        }

        /* ======================================
           BOTTOM GOLDEN BORDER
        ====================================== */

        .all-profiles-bottom {
          width: 100%;
          height: 1px;

          margin: 48px auto 0;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.15),
            rgba(245,215,121,0.65),
            rgba(212,175,55,0.15),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           HOVER EFFECTS
        ====================================== */

        @media (hover: hover) and (pointer: fine) {

          .profiles-category-item:hover {
            border-color:
              rgba(212,175,55,0.4);

            color: #efd17a;

            background:
              rgba(212,175,55,0.075);
          }

          .profiles-clear-button:hover {
            background: linear-gradient(
              135deg,
              #fff0b3,
              #e8c76a,
              #d4af37
            );

            color: #171208;

            border-color: #efd17a;
          }

          .all-profile-item:hover {
            z-index: 2;
          }
        }

        /* ======================================
           KEYBOARD ACCESSIBILITY
        ====================================== */

        .profiles-filter-toggle:focus-visible,
        .profiles-clear-button:focus-visible,
        .profiles-sort-select:focus-visible,
        .profiles-category-item:focus-within {
          outline: 2px solid #f5d779;

          outline-offset: 3px;
        }

        .all-profile-item:focus-within {
          z-index: 2;
        }

        /* ======================================
           LAPTOP RESPONSIVE
        ====================================== */

        @media (max-width: 1200px) {

          .premium-all-profiles {
            padding: 55px 18px;
          }

          .all-profiles-layout {
            grid-template-columns:
              250px minmax(0, 1fr);

            gap: 20px;
          }

          .all-profiles-grid {
            column-gap: 13px;
            row-gap: 20px;
          }

          .all-profile-item .profile-item-name {
            font-size: 16px;
          }

          .all-profile-item .profile-item-details {
            padding: 13px 10px;
          }

          .all-profiles-heading {
            font-size: 43px;
          }

          .all-profiles-header {
            margin-bottom: 40px;
          }
        }

        /* ======================================
           TABLET THREE COLUMN LAYOUT
        ====================================== */

        @media (max-width: 1023px) {

          .premium-all-profiles {
            padding: 48px 15px;
          }

          .all-profiles-layout {
            grid-template-columns:
              225px minmax(0, 1fr);

            gap: 16px;
          }

          .all-profiles-grid {
            grid-template-columns:
              repeat(3, minmax(0, 1fr));

            column-gap: 12px;
            row-gap: 18px;
          }

          .all-profiles-heading {
            font-size: 38px;
          }

          .all-profiles-description {
            font-size: 16px;
          }

          .profiles-filter-panel {
            padding: 17px 12px;
          }

          .profiles-category-item {
            font-size: 11px;

            padding: 12px 9px;
          }

          .all-profiles-toolbar {
            padding: 12px;
          }

          .profiles-sort-wrapper {
            width: 185px;
          }

          .all-profiles-count {
            font-size: 14px;
          }

          .all-profile-item .profile-item-arrow {
            width: 26px;
            height: 26px;
          }
        }

        /* ======================================
           MOBILE TWO COLUMN LAYOUT
        ====================================== */

        @media (max-width: 767px) {

          .premium-all-profiles {
            padding: 36px 12px;
          }

          .all-profiles-header {
            margin-bottom: 28px;
          }

          .all-profiles-crown {
            width: 46px;
            height: 46px;

            margin-bottom: 17px;

            border-radius: 14px;
          }

          .all-profiles-crown svg {
            width: 21px;
            height: 21px;
          }

          .all-profiles-heading {
            font-size: 32px;

            line-height: 1.4;

            letter-spacing: -0.4px;
          }

          .all-profiles-description {
            margin-top: 16px;

            font-size: 15px;

            line-height: 1.8;
          }

          .all-profiles-divider {
            margin-top: 20px;

            gap: 11px;
          }

          .all-profiles-divider::before,
          .all-profiles-divider::after {
            width: 75px;
          }

          .all-profiles-diamond {
            width: 8px;
            height: 8px;
          }

          .all-profiles-layout {
            grid-template-columns: 1fr;

            gap: 15px;
          }

          .all-profiles-sidebar {
            position: relative;

            top: auto;

            border-radius: 14px;
          }

          .profiles-filter-heading {
            display: none;
          }

          .profiles-filter-toggle {
            display: flex;

            padding: 16px;

            font-size: 13px;

            border-bottom: none;
          }

          .profiles-filter-panel {
            display: none;

            padding: 17px 14px;

            border-top: 1px solid
              rgba(212,175,55,0.16);
          }

          .profiles-filter-panel.filter-open {
            display: block;
          }

          .profiles-category-item {
            min-height: 48px;

            font-size: 13px;

            padding: 13px;
          }

          .profiles-clear-button {
            margin-top: 16px;
          }

          .all-profiles-toolbar {
            margin-bottom: 16px;

            padding: 12px;

            gap: 10px;

            border-radius: 13px;
          }

          .all-profiles-count {
            font-size: 13px;

            gap: 6px;
          }

          .all-profiles-count-number {
            min-width: 30px;
            min-height: 29px;

            padding: 5px 8px;

            font-size: 13px;
          }

          .profiles-sort-wrapper {
            width: 180px;
          }

          .profiles-sort-select {
            font-size: 13px;

            min-height: 42px;

            padding: 10px 31px 10px 11px;
          }

          .profiles-sort-arrow {
            right: 10px;

            width: 12px;
            height: 12px;
          }

          .all-profiles-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            column-gap: 12px;
            row-gap: 18px;
          }

          .all-profile-item .luxury-profile-item {
            border-radius: 15px;
          }

          .all-profile-item .profile-item-name {
            font-size: 17px;
          }

          .all-profile-item .profile-item-details {
            padding: 14px 11px;

            gap: 7px;
          }

          .all-profiles-bottom {
            margin-top: 32px;
          }
        }

        /* ======================================
           SMALL MOBILE
        ====================================== */

        @media (max-width: 480px) {

          .premium-all-profiles {
            padding: 30px 10px;
          }

          .all-profiles-heading {
            font-size: 28px;
          }

          .all-profiles-header {
            margin-bottom: 24px;
          }

          .all-profiles-description {
            font-size: 15px;

            padding: 0 4px;
          }

          .all-profiles-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            column-gap: 10px;
            row-gap: 15px;
          }

          .all-profiles-toolbar {
            padding: 10px;

            gap: 8px;
          }

          .profiles-sort-wrapper {
            width: 166px;
          }

          .profiles-sort-select {
            font-size: 12px;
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

          .all-profile-item .luxury-profile-item {
            border-radius: 13px;
          }

          .profiles-empty {
            min-height: 270px;

            padding: 35px 15px;
          }

          .profiles-empty h3 {
            font-size: 25px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE
        ====================================== */

        @media (max-width: 380px) {

          .premium-all-profiles {
            padding: 26px 8px;
          }

          .all-profiles-heading {
            font-size: 25px;
          }

          .all-profiles-description {
            font-size: 14px;
          }

          .all-profiles-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            column-gap: 8px;
            row-gap: 13px;
          }

          .all-profiles-toolbar {
            flex-wrap: wrap;

            padding: 11px;
          }

          .profiles-sort-wrapper {
            width: 100%;
          }

          .profiles-sort-select {
            font-size: 14px;
          }

          .all-profile-item .profile-item-name {
            font-size: 15px;
          }

          .all-profile-item .profile-item-details {
            padding: 10px 8px;

            gap: 5px;
          }

          .all-profile-item .profile-item-arrow {
            width: 23px;
            height: 23px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .premium-all-profiles *,
          .premium-all-profiles *::before,
          .premium-all-profiles *::after {
            animation: none !important;
            transition: none !important;
          }
        }

        .premium-all-profiles .all-profile-item .profile-item-name {
          display: flex;
          align-items: center;
          gap: 5px;
          min-width: 0;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.35;
          letter-spacing: 0;
          white-space: normal;
          overflow-wrap: anywhere;
        }

        .premium-all-profiles .all-profile-item .profile-item-name::before {
          content: "";
          flex: 0 0 0.9em;
          height: 1.1em;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23edc969' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z'/%3E%3Ccircle cx='12' cy='10' r='2.6'/%3E%3C/svg%3E") center / contain no-repeat;
        }

        @media (max-width: 1023px) {
          .premium-all-profiles .all-profile-item .profile-item-name { font-size: 14px; }
        }
        @media (max-width: 480px) {
          .premium-all-profiles .all-profile-item .profile-item-name { font-size: 13px; }
        }
        @media (max-width: 380px) {
          .premium-all-profiles .all-profile-item .profile-item-name { font-size: 12px; }
        }
      `}</style>

      {/* ====================================
          MAIN PROFILES PAGE
      ==================================== */}

      <div className="premium-all-profiles">

        <div className="all-profiles-container">

          {/* Premium Header */}

          <header className="all-profiles-header">

            <div
              className="all-profiles-crown"
              aria-hidden="true"
            >
              <FaCrown />
            </div>

            {/* Original SEO Heading */}

            <h1
              data-seo-title
              className="all-profiles-heading"
            >
              Hyderabad Escorts call girls service{" "}

              <span className="all-profiles-gold">
                Verified Profiles
              </span>
            </h1>

            {/* Original SEO Description */}

            <p
              data-seo-description
              className="all-profiles-description"
            >
              Sexy & hot independent call girls services available in
              hyderabad. see our 500+ profiles in our 4uescort website.
            </p>

            {/* Golden Divider */}

            <div
              className="all-profiles-divider"
              aria-hidden="true"
            >
              <span className="all-profiles-diamond" />
            </div>

          </header>

          {/* ==================================
              MAIN LAYOUT
          ================================== */}

          <div className="all-profiles-layout">

            {/* Filter Sidebar */}

            <aside className="all-profiles-sidebar">

              {/* Desktop Filter Header */}

              <div className="profiles-filter-heading">

                <span className="profiles-filter-title">

                  <FaSlidersH aria-hidden="true" />

                  FILTERS

                </span>

              </div>

              {/* Mobile Filter Toggle */}

              <button
                type="button"
                className="profiles-filter-toggle"
                onClick={() =>
                  setShowFilter((previous) => !previous)
                }
                aria-expanded={showFilter}
                aria-controls="profile-category-panel"
              >
                <span className="profiles-filter-title">

                  <FaSlidersH aria-hidden="true" />

                  FILTERS

                </span>

                <FaChevronDown
                  className={`profiles-filter-arrow ${
                    showFilter ? "arrow-open" : ""
                  }`}
                  aria-hidden="true"
                />

              </button>

              {/* Category Panel */}

              <div
                id="profile-category-panel"
                className={`profiles-filter-panel ${
                  showFilter ? "filter-open" : ""
                }`}
              >
                <p className="profiles-category-heading">
                  CATEGORIES
                </p>

                <div className="profiles-category-list">

                  {categories.map((item) => (
                    <label
                      key={item.value}
                      className={`profiles-category-item ${
                        category.includes(item.value)
                          ? "category-active"
                          : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        name="category"
                        value={item.value}
                        checked={category.includes(
                          item.value
                        )}
                        onChange={toggleCategory}
                      />

                      <span>{item.label}</span>

                    </label>
                  ))}

                </div>

                {/* Clear Filters */}

                <button
                  type="button"
                  className="profiles-clear-button"
                  onClick={clearFilters}
                >
                  <FaUndoAlt
                    size={14}
                    aria-hidden="true"
                  />

                  Clear Filters

                </button>

              </div>

            </aside>

            {/* ==================================
                PROFILE RESULTS
            ================================== */}

            <div className="all-profiles-results">

              {/* Toolbar */}

              <div className="all-profiles-toolbar">

                {/* Automatic Profile Count */}

                <div
                  className="all-profiles-count"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <span className="all-profiles-count-number">
                    {filterProfiles.length}
                  </span>

                  <span>Profiles Found</span>

                </div>

                {/* Original Sorting Options */}

                <div className="profiles-sort-wrapper">

                  <select
                    id="profile-sort"
                    name="profileSort"
                    className="profiles-sort-select"
                    aria-label="Sort profiles"
                    value={sortType}
                    onChange={(event) =>
                      setSortType(event.target.value)
                    }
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

                  <FaChevronDown
                    className="profiles-sort-arrow"
                    aria-hidden="true"
                  />

                </div>

              </div>

              {/* ==================================
                  ORIGINAL PROFILE CARDS
              ================================== */}

              {filterProfiles.length > 0 ? (

                <ul className="all-profiles-grid">

                  {filterProfiles.map((item, index) => (
                    <li
                      key={
                        item._Id ??
                        item._id ??
                        item.id ??
                        index
                      }
                      className="all-profile-item"
                    >
                      <ProfileItem
                        Id={
                          item._Id ??
                          item._id ??
                          item.id
                        }
                        image={item.image}
                        name={item.displayArea}
                      />

                    </li>
                  ))}

                </ul>

              ) : (

                /* Original Empty Results */

                <div className="profiles-empty">

                  <FaSearch
                    size={44}
                    aria-hidden="true"
                  />

                  <h3>No Profiles Found</h3>

                  <p>
                    Try selecting a different category.
                  </p>

                  <button
                    type="button"
                    className="profiles-clear-button"
                    onClick={clearFilters}
                  >
                    <FaUndoAlt
                      size={14}
                      aria-hidden="true"
                    />

                    Reset Filters

                  </button>

                </div>

              )}

            </div>

          </div>

          {/* Bottom Golden Border */}

          <div
            className="all-profiles-bottom"
            aria-hidden="true"
          />

        </div>

      </div>
    </>
  );
};

export default AllProfile;