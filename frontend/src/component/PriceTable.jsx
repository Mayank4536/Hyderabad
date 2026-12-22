import React from "react";
import { motion } from "framer-motion";

const PriceTable = () => {
  const prices = [
    {
      item: "1Hours",
      price: "₹3500",
      features: "9155******",
    },
    {
      item: "2Hours",
      price: "₹4500",
      features: "9155******",
    },
    {
      item: "3Hours",
      price: "₹5500",
      features: "9155******",
    },
    {
      item: "Full Night",
      price: "₹7500",
      features: "9155******",
    },
    {
      item: "Full Day",
      price: "₹7500",
      features: "9155******",
    },
  ];

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-price-section {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          padding: 75px 20px;

          background: linear-gradient(
            180deg,
            #050505 0%,
            #101010 50%,
            #050505 100%
          );
        }

        .premium-price-section,
        .premium-price-section *,
        .premium-price-section *::before,
        .premium-price-section *::after {
          box-sizing: border-box;
        }

        /* Golden Ambient Background */

        .premium-price-section::before {
          content: "";
          position: absolute;
          top: -250px;
          left: -250px;

          width: 650px;
          height: 650px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.10),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        .premium-price-section::after {
          content: "";
          position: absolute;
          bottom: -250px;
          right: -250px;

          width: 650px;
          height: 650px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.08),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Main Container */

        .premium-price-container {
          position: relative;
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          z-index: 1;
        }

        /* Premium Heading */

        .premium-price-heading {
          margin: 0;

          color: #ffffff;
          text-align: center;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 500;
          line-height: 1.3;
          letter-spacing: -0.8px;
        }

        .premium-price-gold {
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

          animation: priceGoldShine 7s linear infinite;
        }

        @keyframes priceGoldShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Golden Divider */

        .premium-price-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;

          margin: 25px auto 45px;
        }

        .price-divider-left {
          width: 110px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .price-divider-right {
          width: 110px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .price-divider-diamond {
          width: 9px;
          height: 9px;

          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 15px rgba(212, 175, 55, 0.65);
        }

        /* Premium Table Container */

        .premium-price-wrapper {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          border-radius: 24px;

          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.055),
            rgba(255, 255, 255, 0.015)
          );

          border: 1px solid rgba(212, 175, 55, 0.32);

          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);

          box-shadow:
            0 20px 55px rgba(0, 0, 0, 0.45),
            0 0 30px rgba(212, 175, 55, 0.04),
            inset 0 1px 0 rgba(255, 255, 255, 0.05);

          transition:
            border-color 0.4s ease,
            box-shadow 0.4s ease;
        }

        .premium-price-wrapper:hover {
          border-color: rgba(212, 175, 55, 0.55);

          box-shadow:
            0 25px 65px rgba(0, 0, 0, 0.5),
            0 0 35px rgba(212, 175, 55, 0.08);
        }

        /* Golden Top Border */

        .premium-price-wrapper::before {
          content: "";
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);

          width: 85%;
          height: 2px;

          background: linear-gradient(
            90deg,
            transparent,
            #b8860b,
            #f5d779,
            #b8860b,
            transparent
          );

          box-shadow:
            0 0 18px rgba(212, 175, 55, 0.3);

          pointer-events: none;
          z-index: 2;
        }

        /* Responsive Table Scroll */

        .premium-price-scroll {
          width: 100%;
          overflow-x: auto;

          scrollbar-width: thin;
          scrollbar-color: #d4af37 #151515;
        }

        .premium-price-scroll::-webkit-scrollbar {
          height: 5px;
        }

        .premium-price-scroll::-webkit-scrollbar-track {
          background: #151515;
        }

        .premium-price-scroll::-webkit-scrollbar-thumb {
          background: #d4af37;
          border-radius: 20px;
        }

        /* Table */

        .premium-price-table {
          width: 100%;
          border-spacing: 0;
          border-collapse: separate;
          text-align: left;
        }

        /* Table Header */

        .premium-price-table thead {
          background: linear-gradient(
            110deg,
            #211b0e,
            #332812,
            #211b0e
          );
        }

        .premium-price-table thead th {
          width: 33.333%;
          padding: 24px 32px;

          color: #f5d779;

          font-size: 15px;
          font-weight: 600;
          letter-spacing: 1.2px;

          text-align: left;
          white-space: nowrap;

          border-bottom:
            1px solid rgba(212, 175, 55, 0.35);
        }

        /* Header Content */

        .price-header-content {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .price-header-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;

          width: 38px;
          height: 38px;
          border-radius: 11px;

          color: #f5d779;
          background: rgba(212, 175, 55, 0.10);

          border: 1px solid rgba(212, 175, 55, 0.25);
        }

        /* Table Rows */

        .premium-price-table tbody tr {
          background: rgba(255, 255, 255, 0.015);

          transition:
            background-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .premium-price-table tbody tr:nth-child(even) {
          background: rgba(255, 255, 255, 0.035);
        }

        .premium-price-table tbody tr:hover {
          background: rgba(212, 175, 55, 0.09);

          box-shadow:
            inset 3px 0 0 #d4af37;
        }

        /* Table Cells */

        .premium-price-table tbody td {
          padding: 23px 32px;

          color: #e5e5e5;

          font-size: 16px;
          font-weight: 500;
          line-height: 1.6;

          border-bottom:
            1px solid rgba(255, 255, 255, 0.075);

          transition:
            color 0.35s ease,
            background-color 0.35s ease;
        }

        .premium-price-table tbody tr:last-child td {
          border-bottom: none;
        }

        /* Plan Column */

        .price-plan-content {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .price-plan-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;

          width: 42px;
          height: 42px;
          border-radius: 12px;

          color: #f5d779;

          background: linear-gradient(
            135deg,
            rgba(212, 175, 55, 0.14),
            rgba(212, 175, 55, 0.035)
          );

          border: 1px solid rgba(212, 175, 55, 0.20);

          transition: all 0.35s ease;
        }

        .premium-price-table tbody tr:hover
        .price-plan-icon {
          color: #111111;

          background: linear-gradient(
            135deg,
            #fff0b3,
            #d4af37
          );

          border-color: #f5d779;

          transform: scale(1.06);

          box-shadow:
            0 5px 18px rgba(212, 175, 55, 0.2);
        }

        .price-plan-name {
          color: #eeeeee;
          font-size: 16px;
          font-weight: 500;
          white-space: nowrap;

          transition: color 0.3s ease;
        }

        .premium-price-table tbody tr:hover
        .price-plan-name {
          color: #f5d779;
        }

        /* Premium Price Badge */

        .price-amount {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          min-width: 110px;
          padding: 10px 18px;

          color: #f5d779;

          font-size: 20px;
          font-weight: 700;
          font-variant-numeric: tabular-nums;

          background: linear-gradient(
            135deg,
            rgba(212, 175, 55, 0.15),
            rgba(212, 175, 55, 0.04)
          );

          border: 1px solid rgba(212, 175, 55, 0.27);
          border-radius: 12px;

          white-space: nowrap;

          transition:
            transform 0.35s ease,
            color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .premium-price-table tbody tr:hover
        .price-amount {
          color: #111111;

          background: linear-gradient(
            120deg,
            #d4af37,
            #f5d779,
            #d4af37
          );

          border-color: #f5d779;

          transform: translateY(-2px);

          box-shadow:
            0 5px 18px rgba(212, 175, 55, 0.22);
        }

        /* Mobile Number Column */

        .price-mobile-content {
          display: flex;
          align-items: center;
          gap: 10px;

          color: #cccccc;

          font-size: 16px;
          font-weight: 500;
          font-variant-numeric: tabular-nums;
          letter-spacing: 1px;
          white-space: nowrap;

          transition: color 0.35s ease;
        }

        .price-mobile-content svg {
          color: #d4af37;
          flex-shrink: 0;
        }

        .premium-price-table tbody tr:hover
        .price-mobile-content {
          color: #ffffff;
        }

        /* Bottom Golden Border */

        .premium-price-bottom {
          width: 100%;
          height: 1px;
          margin-top: 50px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.2),
            rgba(212, 175, 55, 0.6),
            rgba(212, 175, 55, 0.2),
            transparent
          );
        }

        /* Tablet Responsive */

        @media (max-width: 1024px) {
          .premium-price-section {
            padding: 60px 20px;
          }

          .premium-price-heading {
            font-size: 42px;
          }

          .premium-price-table thead th {
            padding: 20px 24px;
          }

          .premium-price-table tbody td {
            padding: 20px 24px;
          }

          .price-amount {
            font-size: 18px;
            min-width: 95px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 768px) {
          .premium-price-section {
            padding: 45px 14px;
          }

          .premium-price-heading {
            font-size: 33px;
            letter-spacing: -0.5px;
          }

          .premium-price-divider {
            margin: 20px auto 32px;
          }

          .price-divider-left,
          .price-divider-right {
            width: 75px;
          }

          .premium-price-wrapper {
            border-radius: 17px;
          }

          .premium-price-table thead th {
            padding: 17px 14px;
            font-size: 13px;
            letter-spacing: 0.3px;
          }

          .premium-price-table tbody td {
            padding: 18px 14px;
            font-size: 14px;
          }

          .price-header-content {
            gap: 7px;
          }

          .price-header-icon {
            width: 30px;
            height: 30px;
            border-radius: 9px;
          }

          .price-header-icon svg {
            width: 16px;
            height: 16px;
          }

          .price-plan-icon {
            width: 34px;
            height: 34px;
            border-radius: 10px;
          }

          .price-plan-icon svg {
            width: 17px;
            height: 17px;
          }

          .price-plan-content {
            gap: 9px;
          }

          .price-plan-name {
            font-size: 14px;
          }

          .price-amount {
            min-width: 82px;
            padding: 8px 12px;
            font-size: 16px;
            border-radius: 10px;
          }

          .price-mobile-content {
            font-size: 14px;
            letter-spacing: 0.4px;
            gap: 7px;
          }

          .premium-price-bottom {
            margin-top: 35px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 520px) {
          .premium-price-section {
            padding: 38px 10px;
          }

          .premium-price-table thead th {
            padding: 16px 10px;
            font-size: 13px;
          }

          .premium-price-table tbody td {
            padding: 17px 10px;
          }

          .price-header-icon {
            display: none;
          }

          .price-plan-icon {
            display: none;
          }

          .price-mobile-content svg {
            display: none;
          }

          .price-plan-name {
            font-size: 13px;
          }

          .price-amount {
            min-width: 72px;
            padding: 8px 10px;
            font-size: 15px;
          }

          .price-mobile-content {
            font-size: 13px;
            letter-spacing: 0.2px;
          }
        }

        @media (max-width: 360px) {
          .premium-price-heading {
            font-size: 28px;
          }

          .premium-price-table thead th {
            padding: 14px 7px;
            font-size: 12px;
          }

          .premium-price-table tbody td {
            padding: 15px 7px;
          }

          .price-plan-name {
            font-size: 12px;
          }

          .price-amount {
            min-width: 65px;
            font-size: 14px;
            padding: 7px;
          }

          .price-mobile-content {
            font-size: 12px;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .premium-price-section *,
          .premium-price-section *::before,
          .premium-price-section *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Main Pricing Section */}

      <section
        className="premium-price-section"
        aria-labelledby="pricing-heading"
      >
        <div className="premium-price-container">

          {/* Original Heading */}

          <motion.h2
            id="pricing-heading"
            className="premium-price-heading"
            initial={{ opacity: 0.2, y: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Pricing{" "}
            <span className="premium-price-gold">
              Details
            </span>
          </motion.h2>

          {/* Premium Golden Divider */}

          <div
            className="premium-price-divider"
            aria-hidden="true"
          >
            <div className="price-divider-left"></div>

            <div className="price-divider-diamond"></div>

            <div className="price-divider-right"></div>
          </div>

          {/* Premium Table Container */}

          <div className="premium-price-wrapper">

            <div className="premium-price-scroll">

              <table
                className="premium-price-table"
                aria-labelledby="pricing-heading"
              >

                {/* Table Header */}

                <thead>
                  <tr>

                    {/* Plan Header */}

                    <motion.th
                      scope="col"
                      initial={{ opacity: 0.2, y: 100 }}
                      transition={{ duration: 1 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      <div className="price-header-content">

                        <span className="price-header-icon">

                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <circle cx="12" cy="12" r="10" />

                            <path d="M12 6v6l4 2" />
                          </svg>

                        </span>

                        <span>Plan</span>

                      </div>
                    </motion.th>

                    {/* Price Header */}

                    <motion.th
                      scope="col"
                      initial={{ opacity: 0.2, y: 100 }}
                      transition={{ duration: 1 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      <div className="price-header-content">

                        <span className="price-header-icon">

                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M6 3h12" />
                            <path d="M6 8h12" />

                            <path
                              d="M6 3h4a5 5 0 0 1 0 10H6l8 8"
                            />
                          </svg>

                        </span>

                        <span>Price</span>

                      </div>
                    </motion.th>

                    {/* Mobile Number Header */}

                    <motion.th
                      scope="col"
                      initial={{ opacity: 0.2, y: 100 }}
                      transition={{ duration: 1 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      <div className="price-header-content">

                        <span className="price-header-icon">

                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <rect
                              x="5"
                              y="2"
                              width="14"
                              height="20"
                              rx="2"
                            />

                            <path d="M12 18h.01" />
                          </svg>

                        </span>

                        <span>Mobile no:</span>

                      </div>
                    </motion.th>

                  </tr>
                </thead>

                {/* Original Table Body */}

                <motion.tbody
                  initial={{ opacity: 0.2, y: 100 }}
                  transition={{ duration: 1 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >

                  {prices.map((plan, index) => (
                    <tr key={index}>

                      {/* Plan Name */}

                      <td>
                        <div className="price-plan-content">

                          <span className="price-plan-icon">

                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <circle cx="12" cy="12" r="10" />

                              <path d="M12 6v6l4 2" />
                            </svg>

                          </span>

                          <span className="price-plan-name">
                            {plan.item}
                          </span>

                        </div>
                      </td>

                      {/* Original Price */}

                      <td>
                        <span className="price-amount">
                          {plan.price}
                        </span>
                      </td>

                      {/* Original Masked Mobile Number */}

                      <td>
                        <div className="price-mobile-content">

                          <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <rect
                              x="3"
                              y="11"
                              width="18"
                              height="11"
                              rx="2"
                              ry="2"
                            />

                            <path
                              d="M7 11V7a5 5 0 0 1 10 0v4"
                            />
                          </svg>

                          <span>{plan.features}</span>

                        </div>
                      </td>

                    </tr>
                  ))}

                </motion.tbody>

              </table>

            </div>
          </div>

          {/* Bottom Golden Border */}

          <div
            className="premium-price-bottom"
            aria-hidden="true"
          ></div>

        </div>
      </section>
    </>
  );
};

export default PriceTable;