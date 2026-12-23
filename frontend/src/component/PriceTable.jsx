import React from "react";

import {
  Clock,
  IndianRupee,
  Smartphone,
  LockKeyhole,
  Layers,
} from "lucide-react";

// ==========================================
// ORIGINAL PRICING DATA
// ==========================================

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

// ==========================================
// MAIN PRICE TABLE COMPONENT
// ==========================================

const PriceTable = () => {
  return (
    <>
      <style>{`

        /* ======================================
           MAIN PRICING SECTION
        ====================================== */

        .premium-price-section {
          position: relative;

          display: block;

          width: 100%;
          max-width: 100%;

          margin: 0;
          padding: 70px 20px;

          isolation: isolate;

          box-sizing: border-box;

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(212,175,55,0.075),
              transparent 60%
            ),
            linear-gradient(
              180deg,
              #050505 0%,
              #101010 50%,
              #050505 100%
            );

          color: #ffffff;
        }

        .premium-price-section *,
        .premium-price-section *::before,
        .premium-price-section *::after {
          box-sizing: border-box;
        }

        /* ======================================
           MAIN CONTAINER
        ====================================== */

        .premium-price-container {
          position: relative;

          width: 100%;
          max-width: 1050px;

          margin: 0 auto;
          padding: 0;

          z-index: 1;
        }

        /* ======================================
           PREMIUM HEADING
        ====================================== */

        .premium-price-heading {
          display: block;

          width: 100%;

          margin: 0 auto;
          padding: 0;

          color: #f6f2e9;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(34px, 4vw, 52px);

          font-weight: 500;

          line-height: 1.3;

          letter-spacing: -0.8px;

          text-align: center;

          text-wrap: balance;
        }

        /* Golden Heading Text */

        .premium-price-gold {
          background: linear-gradient(
            120deg,
            #fff1b8 0%,
            #f5d779 28%,
            #d4af37 55%,
            #f8df91 85%,
            #fff0ad 100%
          );

          color: #e8c76a;

          -webkit-background-clip: text;
          background-clip: text;

          -webkit-text-fill-color: transparent;
        }

        /* ======================================
           GOLDEN DIVIDER
        ====================================== */

        .premium-price-divider {
          display: flex;

          align-items: center;
          justify-content: center;

          gap: 14px;

          width: 100%;

          margin: 25px auto 42px;

          pointer-events: none;
        }

        .premium-price-divider-left,
        .premium-price-divider-right {
          width: 95px;
          height: 1px;
        }

        .premium-price-divider-left {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.85)
          );
        }

        .premium-price-divider-right {
          background: linear-gradient(
            90deg,
            rgba(212,175,55,0.85),
            transparent
          );
        }

        .premium-price-diamond {
          width: 10px;
          height: 10px;

          flex-shrink: 0;

          transform: rotate(45deg);

          background: linear-gradient(
            135deg,
            #fff0b0,
            #d4af37
          );

          box-shadow:
            0 0 12px rgba(212,175,55,0.4);
        }

        /* ======================================
           PREMIUM TABLE OUTER BORDER
        ====================================== */

        .premium-price-table-wrapper {
          position: relative;

          width: 100%;

          margin: 0;
          padding: 1px;

          border-radius: 23px;

          background: linear-gradient(
            135deg,
            rgba(245,215,121,0.5),
            rgba(212,175,55,0.12),
            rgba(212,175,55,0.3),
            rgba(245,215,121,0.4)
          );

          box-shadow:
            0 15px 45px
            rgba(0,0,0,0.35),
            0 0 25px
            rgba(212,175,55,0.035);
        }

        /* ======================================
           TABLE INNER CONTAINER
        ====================================== */

        .premium-price-table-inner {
          position: relative;

          width: 100%;

          overflow-x: auto;

          border-radius: 22px;

          background: #101010;

          -webkit-overflow-scrolling: touch;
        }

        /* ======================================
           MAIN TABLE
        ====================================== */

        .premium-price-table {
          width: 100%;

          margin: 0;
          padding: 0;

          border: none;

          border-collapse: separate;

          border-spacing: 0;

          table-layout: fixed;

          color: #ffffff;
        }

        .premium-price-table .plan-column {
          width: 35%;
        }

        .premium-price-table .price-column {
          width: 28%;
        }

        .premium-price-table .mobile-column {
          width: 37%;
        }

        /* ======================================
           PREMIUM TABLE HEADER
        ====================================== */

        .premium-price-table thead {
          background: linear-gradient(
            110deg,
            #211c10,
            #302713,
            #211c10
          );
        }

        .premium-price-table thead th {
          position: relative;

          padding: 23px 24px;

          border: none;

          border-bottom: 1px solid
            rgba(212,175,55,0.3);

          color: #f5d779;

          font-size: 16px;

          font-weight: 600;

          line-height: 1.5;

          letter-spacing: 0.4px;

          text-align: center;

          vertical-align: middle;
        }

        .premium-price-table thead th + th {
          border-left: 1px solid
            rgba(212,175,55,0.13);
        }

        /* ======================================
           HEADER CONTENT
        ====================================== */

        .price-header-content {
          display: flex;

          align-items: center;
          justify-content: center;

          gap: 10px;

          width: 100%;

          margin: 0;
          padding: 0;
        }

        .price-header-icon {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          color: #efd17a;

          pointer-events: none;
        }

        .price-header-icon svg {
          display: block;

          width: 21px;
          height: 21px;
        }

        /* ======================================
           TABLE BODY
        ====================================== */

        .premium-price-table tbody tr {
          background: #111111;

          transition: background-color 0.25s ease;
        }

        .premium-price-table tbody tr:nth-child(even) {
          background: #151515;
        }

        .premium-price-table tbody td,
        .premium-price-table tbody th {
          position: relative;

          padding: 23px 24px;

          border: none;

          border-bottom: 1px solid
            rgba(212,175,55,0.11);

          color: #e5e5e5;

          font-size: 16px;

          font-weight: 400;

          line-height: 1.6;

          text-align: center;

          vertical-align: middle;
        }

        .premium-price-table tbody td {
          border-left: 1px solid
            rgba(212,175,55,0.08);
        }

        .premium-price-table tbody tr:last-child td,
        .premium-price-table tbody tr:last-child th {
          border-bottom: none;
        }

        /* ======================================
           PLAN CONTENT
        ====================================== */

        .price-plan-content {
          display: flex;

          align-items: center;
          justify-content: center;

          gap: 13px;

          width: 100%;

          min-width: 0;
        }

        /* Golden Clock Icon */

        .price-plan-icon {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          width: 42px;
          height: 42px;

          flex-shrink: 0;

          border-radius: 12px;

          border: 1px solid
            rgba(212,175,55,0.2);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.14),
            rgba(212,175,55,0.04)
          );

          color: #e8c76a;

          pointer-events: none;
        }

        .price-plan-icon svg {
          display: block;

          width: 20px;
          height: 20px;
        }

        /* Original Plan Name */

        .price-plan-name {
          display: inline-block;

          color: #ededed;

          font-size: 16px;

          font-weight: 500;

          line-height: 1.5;

          letter-spacing: 0.15px;

          overflow-wrap: break-word;
        }

        /* ======================================
           ORIGINAL PRICE
        ====================================== */

        .price-amount {
          display: inline-block;

          color: #f5d779;

          font-size: 23px;

          font-weight: 700;

          line-height: 1.4;

          letter-spacing: 0.3px;

          font-variant-numeric: tabular-nums;

          white-space: nowrap;
        }

        /* ======================================
           MASKED MOBILE NUMBER
        ====================================== */

        .price-mobile-content {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 10px;

          max-width: 100%;

          padding: 10px 17px;

          border-radius: 10px;

          border: 1px solid
            rgba(212,175,55,0.16);

          background: rgba(212,175,55,0.045);

          color: #d9d9d9;

          font-size: 15px;

          font-weight: 500;

          line-height: 1.5;

          letter-spacing: 1px;

          font-variant-numeric: tabular-nums;

          white-space: nowrap;
        }

        .price-mobile-content svg {
          display: block;

          flex-shrink: 0;

          width: 17px;
          height: 17px;

          color: #d4af37;

          pointer-events: none;
        }

        /* ======================================
           DESKTOP HOVER EFFECTS
        ====================================== */

        @media (hover: hover) and (pointer: fine) {

          .premium-price-table tbody tr:hover {
            background: #211d13;
          }

          .premium-price-table tbody tr:hover
          .price-plan-name {
            color: #f5d779;
          }

          .premium-price-table tbody tr:hover
          .price-plan-icon {
            border-color:
              rgba(212,175,55,0.45);

            background: rgba(212,175,55,0.15);
          }

          .premium-price-table tbody tr:hover
          .price-amount {
            color: #fff0b0;
          }
        }

        /* ======================================
           BOTTOM GOLDEN BORDER
        ====================================== */

        .premium-price-bottom {
          position: relative;

          width: 100%;
          height: 1px;

          margin: 48px auto 0;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.12),
            rgba(212,175,55,0.65),
            rgba(212,175,55,0.12),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           TABLET RESPONSIVE
        ====================================== */

        @media (max-width: 1024px) {

          .premium-price-section {
            padding: 55px 20px;
          }

          .premium-price-heading {
            font-size: 40px;
          }

          .premium-price-divider {
            margin: 23px auto 35px;
          }

          .premium-price-table thead th {
            padding: 20px 16px;

            font-size: 15px;
          }

          .premium-price-table tbody td,
          .premium-price-table tbody th {
            padding: 20px 16px;
          }

          .price-plan-name {
            font-size: 15px;
          }

          .price-amount {
            font-size: 21px;
          }

          .price-mobile-content {
            padding: 9px 14px;

            font-size: 14px;
          }

          .premium-price-bottom {
            margin-top: 38px;
          }
        }

        /* ======================================
           MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 768px) {

          .premium-price-section {
            padding: 45px 15px;
          }

          .premium-price-heading {
            font-size: 34px;
          }

          .premium-price-divider {
            gap: 11px;

            margin: 22px auto 30px;
          }

          .premium-price-divider-left,
          .premium-price-divider-right {
            width: 65px;
          }

          .premium-price-diamond {
            width: 8px;
            height: 8px;
          }

          .premium-price-table-wrapper {
            border-radius: 18px;
          }

          .premium-price-table-inner {
            border-radius: 17px;
          }

          .premium-price-table thead th {
            padding: 18px 10px;

            font-size: 14px;

            letter-spacing: 0;
          }

          .premium-price-table tbody td,
          .premium-price-table tbody th {
            padding: 18px 10px;
          }

          .price-header-content {
            gap: 7px;
          }

          .price-header-icon svg {
            width: 18px;
            height: 18px;
          }

          .price-plan-content {
            gap: 9px;
          }

          .price-plan-icon {
            width: 35px;
            height: 35px;

            border-radius: 10px;
          }

          .price-plan-icon svg {
            width: 17px;
            height: 17px;
          }

          .price-plan-name {
            font-size: 14px;
          }

          .price-amount {
            font-size: 19px;
          }

          .price-mobile-content {
            gap: 7px;

            padding: 8px 10px;

            font-size: 13px;

            letter-spacing: 0.5px;
          }

          .price-mobile-content svg {
            width: 15px;
            height: 15px;
          }

          .premium-price-bottom {
            margin-top: 32px;
          }
        }

        /* ======================================
           SMALL MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 520px) {

          .premium-price-section {
            padding: 38px 12px;
          }

          .premium-price-heading {
            font-size: 30px;
          }

          .premium-price-table-wrapper {
            border-radius: 15px;
          }

          .premium-price-table-inner {
            border-radius: 14px;
          }

          .premium-price-table .plan-column {
            width: 32%;
          }

          .premium-price-table .price-column {
            width: 27%;
          }

          .premium-price-table .mobile-column {
            width: 41%;
          }

          .premium-price-table thead th {
            padding: 16px 5px;

            font-size: 13px;
          }

          .premium-price-table tbody td,
          .premium-price-table tbody th {
            padding: 17px 5px;
          }

          .price-header-content {
            gap: 5px;
          }

          .price-header-icon svg {
            width: 15px;
            height: 15px;
          }

          .price-plan-icon {
            display: none;
          }

          .price-plan-content {
            gap: 0;
          }

          .price-plan-name {
            font-size: 13px;

            letter-spacing: 0;
          }

          .price-amount {
            font-size: 17px;

            letter-spacing: 0;
          }

          .price-mobile-content {
            gap: 5px;

            padding: 7px 8px;

            font-size: 12px;

            letter-spacing: 0.3px;

            border-radius: 8px;
          }

          .price-mobile-content svg {
            width: 13px;
            height: 13px;
          }

          .premium-price-bottom {
            margin-top: 28px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE
        ====================================== */

        @media (max-width: 380px) {

          .premium-price-section {
            padding: 32px 9px;
          }

          .premium-price-heading {
            font-size: 27px;
          }

          .premium-price-table thead th {
            padding: 15px 4px;

            font-size: 12px;
          }

          .premium-price-table tbody td,
          .premium-price-table tbody th {
            padding: 16px 4px;
          }

          .price-header-icon {
            display: none;
          }

          .price-plan-name {
            font-size: 12px;
          }

          .price-amount {
            font-size: 16px;
          }

          .price-mobile-content {
            padding: 6px 7px;

            font-size: 12px;

            letter-spacing: 0;
          }

          .price-mobile-content svg {
            display: none;
          }
        }

        /* ======================================
           VERY SMALL MOBILE
        ====================================== */

        @media (max-width: 320px) {

          .premium-price-table {
            min-width: 285px;
          }

          .price-mobile-content {
            padding: 5px;

            font-size: 11px;
          }

          .price-amount {
            font-size: 15px;
          }

          .price-plan-name {
            font-size: 11px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .premium-price-table tbody tr {
            transition: none;
          }
        }

      `}</style>

      {/* ======================================
          MAIN PRICING SECTION
      ====================================== */}

      <section
        className="premium-price-section"
        aria-labelledby="pricing-heading"
      >
        <div className="premium-price-container">

          {/* Original Heading */}

          <h2
            id="pricing-heading"
            className="premium-price-heading"
          >
            Pricing{" "}

            <span className="premium-price-gold">
              Details
            </span>
          </h2>

          {/* Premium Golden Divider */}

          <div
            className="premium-price-divider"
            aria-hidden="true"
          >
            <div className="premium-price-divider-left" />

            <div className="premium-price-diamond" />

            <div className="premium-price-divider-right" />
          </div>

          {/* ==================================
              PREMIUM TABLE
          ================================== */}

          <div className="premium-price-table-wrapper">

            <div className="premium-price-table-inner">

              <table
                className="premium-price-table"
                aria-labelledby="pricing-heading"
              >

                {/* Column Widths */}

                <colgroup>
                  <col className="plan-column" />
                  <col className="price-column" />
                  <col className="mobile-column" />
                </colgroup>

                {/* ==============================
                    ORIGINAL TABLE HEADER
                ============================== */}

                <thead>
                  <tr>

                    {/* Plan Header */}

                    <th scope="col">
                      <div className="price-header-content">

                        <span className="price-header-icon">
                          <Layers
                            size={20}
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                        </span>

                        <span>Plan</span>

                      </div>
                    </th>

                    {/* Price Header */}

                    <th scope="col">
                      <div className="price-header-content">

                        <span className="price-header-icon">
                          <IndianRupee
                            size={20}
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                        </span>

                        <span>Price</span>

                      </div>
                    </th>

                    {/* Mobile Number Header */}

                    <th scope="col">
                      <div className="price-header-content">

                        <span className="price-header-icon">
                          <Smartphone
                            size={20}
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                        </span>

                        <span>Mobile no:</span>

                      </div>
                    </th>

                  </tr>
                </thead>

                {/* ==============================
                    ORIGINAL TABLE BODY
                ============================== */}

                <tbody>

                  {prices.map((plan) => (
                    <tr key={plan.item}>

                      {/* Original Plan Name */}

                      <th scope="row">

                        <div className="price-plan-content">

                          <span className="price-plan-icon">

                            <Clock
                              size={20}
                              strokeWidth={1.7}
                              aria-hidden="true"
                            />

                          </span>

                          <span className="price-plan-name">
                            {plan.item}
                          </span>

                        </div>

                      </th>

                      {/* Original Price */}

                      <td>

                        <span className="price-amount">
                          {plan.price}
                        </span>

                      </td>

                      {/* Original Masked Mobile Number */}

                      <td>

                        <div className="price-mobile-content">

                          <LockKeyhole
                            size={17}
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />

                          <span>{plan.features}</span>

                        </div>

                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>
          </div>

          {/* Bottom Golden Border */}

          <div
            className="premium-price-bottom"
            aria-hidden="true"
          />

        </div>
      </section>
    </>
  );
};

export default PriceTable;