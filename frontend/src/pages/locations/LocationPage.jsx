import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaHome,
  FaMapMarkerAlt,
  FaChevronRight,
  FaArrowRight,
  FaCompass,
} from "react-icons/fa";

const LocationPage = ({ city, description, content }) => {
  const reduceMotion = useReducedMotion();

  // ==========================================
  // ANIMATION SETTINGS
  // ==========================================

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080808] text-white selection:bg-amber-200 selection:text-black">

      {/* ======================================
          PREMIUM BACKGROUND GLOW
      ====================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-48 -right-40 h-[550px] w-[550px] rounded-full bg-amber-500/[0.07] blur-[130px]" />

        <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-yellow-600/[0.05] blur-[120px]" />

        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-amber-300/40 to-transparent" />
      </div>

      {/* ======================================
          MAIN CONTAINER
      ====================================== */}

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-8 sm:px-8 md:py-14 lg:px-12">

        {/* ====================================
            BREADCRUMB NAVIGATION
        ==================================== */}

        <motion.nav
          aria-label="Breadcrumb"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-wrap items-center gap-3 text-xs text-stone-400 sm:mb-14 sm:text-sm"
        >
          <Link
            to="/"
            className="flex items-center gap-2 transition-colors duration-300 hover:text-[#e8c77b]"
          >
            <FaHome
              className="text-sm text-[#d4af37]"
              aria-hidden="true"
            />

            Home
          </Link>

          <FaChevronRight
            className="text-[9px] text-amber-200/40"
            aria-hidden="true"
          />

          <Link
            to="/locations"
            className="transition-colors duration-300 hover:text-[#e8c77b]"
          >
            Locations
          </Link>

          <FaChevronRight
            className="text-[9px] text-amber-200/40"
            aria-hidden="true"
          />

          <span
            aria-current="page"
            className="font-medium text-[#efd398]"
          >
            {city}
          </span>
        </motion.nav>

        {/* ====================================
            HERO SECTION
        ==================================== */}

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{
            duration: 0.7,
            delay: 0.1,
            ease: "easeOut",
          }}
          className="relative mb-12 max-w-4xl md:mb-16"
        >

          {/* Location Badge */}

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/25 bg-[#d4af37]/[0.07] px-4 py-2">

            <FaMapMarkerAlt
              className="text-xs text-[#e8c77b]"
              aria-hidden="true"
            />

            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e8c77b] sm:text-xs">
              Explore Location
            </span>

          </div>

          {/* ==================================
              AUTOMATIC SEO H1 TITLE
          ================================== */}

          <h1
            data-seo-title
            className="mb-6 break-words bg-gradient-to-r from-[#fff5d6] via-[#e8c77b] to-[#bb913a] bg-clip-text font-serif text-4xl font-medium leading-tight tracking-tight text-transparent sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {city}
          </h1>

          {/* Golden Divider */}

          <div
            className="mb-7 flex items-center gap-3"
            aria-hidden="true"
          >
            <div className="h-px w-20 bg-gradient-to-r from-[#d4af37] to-[#d4af37]/30" />

            <div className="h-2 w-2 rotate-45 bg-[#e8c77b] shadow-[0_0_12px_rgba(212,175,55,0.4)]" />

            <div className="h-px w-12 bg-gradient-to-r from-[#d4af37]/30 to-transparent" />
          </div>

          {/* ==================================
              AUTOMATIC SEO DESCRIPTION
          ================================== */}

          <p
            data-seo-description
            className="max-w-3xl text-[15px] leading-8 text-stone-300 sm:text-base md:text-lg md:leading-9"
          >
            {description}
          </p>

        </motion.div>

        {/* ====================================
            PREMIUM ABOUT SECTION
        ==================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className="group relative overflow-hidden rounded-3xl border border-[#d4af37]/20 bg-gradient-to-br from-[#1b1914] via-[#111111] to-[#0c0c0c] p-6 shadow-[0_15px_50px_rgba(0,0,0,0.35)] transition-colors duration-500 hover:border-[#d4af37]/50 sm:p-8 md:p-12"
        >

          {/* Top Golden Border */}

          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e8c77b]/70 to-transparent"
          />

          {/* Decorative Background Icon */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 text-[180px] text-[#d4af37]/[0.035] transition-transform duration-700 motion-safe:group-hover:rotate-12 sm:text-[240px]"
          >
            <FaCompass />
          </div>

          {/* Card Content */}

          <div className="relative z-10">

            {/* Card Header */}

            <div className="mb-7 flex items-center gap-4">

              {/* Premium Icon */}

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#d4af37]/25 bg-gradient-to-br from-[#d4af37]/20 to-[#d4af37]/5 shadow-inner transition-transform duration-300 motion-safe:group-hover:scale-105 sm:h-14 sm:w-14">

                <FaMapMarkerAlt
                  className="text-xl text-[#e8c77b] sm:text-2xl"
                  aria-hidden="true"
                />

              </div>

              {/* About Heading */}

              <div className="min-w-0">

                <h2 className="break-words font-serif text-2xl font-medium leading-tight text-[#fff3d6] sm:text-3xl md:text-4xl">
                  About {city}
                </h2>

                <div
                  aria-hidden="true"
                  className="mt-3 h-[2px] w-14 rounded-full bg-gradient-to-r from-[#d4af37] to-transparent"
                />

              </div>

            </div>

            {/* Divider */}

            <div className="mb-6 h-px w-full bg-gradient-to-r from-[#d4af37]/25 via-white/10 to-transparent" />

            {/* Original Content */}

            <p className="whitespace-pre-line break-words text-[15px] leading-8 text-stone-300 sm:text-base md:leading-9">
              {content}
            </p>

          </div>

          {/* Bottom Golden Glow */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-amber-500/[0.04] blur-3xl"
          />

        </motion.div>

        {/* ====================================
            BOTTOM NAVIGATION SECTION
        ==================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          viewport={{
            once: true,
          }}
          className="mt-12 flex flex-col items-center justify-center gap-6 sm:mt-16"
        >

          {/* Decorative Divider */}

          <div
            className="flex items-center justify-center gap-3"
            aria-hidden="true"
          >

            <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#d4af37]/60" />

            <div className="h-2 w-2 rotate-45 border border-[#d4af37]" />

            <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#d4af37]/60" />

          </div>

          {/* Explore All Locations Button */}

          <Link
            to="/locations"
            className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full border border-[#f5db94]/50 bg-gradient-to-r from-[#e8c77b] via-[#f7df9f] to-[#d4af37] px-8 py-4 text-sm font-semibold tracking-wide text-[#171208] shadow-[0_6px_24px_rgba(212,175,55,0.15)] transition-all duration-300 hover:shadow-[0_10px_35px_rgba(212,175,55,0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200 motion-safe:hover:-translate-y-1 motion-safe:active:scale-95 sm:w-auto sm:px-10 sm:text-base"
          >

            {/* Shine Animation */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-all duration-700 motion-safe:group-hover:left-[150%]"
            />

            <FaCompass
              className="relative z-10 text-lg transition-transform duration-500 motion-safe:group-hover:rotate-45"
              aria-hidden="true"
            />

            <span className="relative z-10">
              Explore All Locations
            </span>

            <FaArrowRight
              className="relative z-10 text-sm transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />

          </Link>

        </motion.div>

        {/* Bottom Decorative Line */}

        <div
          aria-hidden="true"
          className="mt-14 h-px w-full bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent"
        />

      </div>

    </div>
  );
};

export default LocationPage;