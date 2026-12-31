import React, {
  useId,
  useState,
} from "react";

import { useLocation } from "react-router-dom";

// ==========================================
// ORIGINAL FAQ CONTENT
// ==========================================

const faqs = [
  {
    question: "Hydrabad call girl service is Available at any Time?",
    answer: "4uescort call girls service in Hydrabad provides 24/7 service online with an esy booking process.",
  },
  {
    question: "How to find cheap call girls in Hydrabad?",
    answer: "At the 4uescort website, you will find multiple ads with verified badges. you choose them because they are cheap and experienced call girls.",
  },
  {
    question: "How do you get the Hydrabad call girl's contact number?",
    answer: "Click on your choosen profile: a post opens with a genuine contact number and photos.",
  },
  {
    question: "What types of Hydrabad call girls do you have?",
    answer: "At 4uescort website you have multiple call girls options like:- Russian call girls, bhabhi call girls, independent call girls, Virgin call girls, Married women,divorced ladies, web series actresses, Local girls and many more gorgeous girls available any time.",
  },
  {
    question: "What is the charge of advertisment on 4uescort classification platform?",
    answer: "4uescort is a free adult ad post platform where you can easily post your ad without any charges.",
  },
  {
    question: "Is the photos of the Hydrabad call girls are genuine?",
    answer: "Reputable call girls agencies and independent call girls ensure that the photographs displayed on profiles on the 4uescort website are genuine and accurately represent the call girls.",
  },
  {
    question: "What is the cost of a call girl in Hydrabad?",
    answer: "The cost of booking a Hyderabad call girl varies based on terms of service. Low to high-priced sex worker call girls in Hydrabad charge anywhere from 7,000 (7k) to 25,000(25k) rupees for an hour, but some charge many times more.",
  },
  {
    question: "What benefits of choosing Hydrabad Call girls at 4uescort?",
    answer: "Whether you're a local resident or visiting the city for business or leisure, the company of Hydrabad call girl provide you with a range of benefits that can enhance your experience.",
  },
  {
    question: "Are your women in good health?",
    answer: "Every one of our escorts in Hydrabad is properly screened by doctors and verified to be free of any health issues.",
  },
  {
    question: "Is it possible to find women to date casually?",
    answer: "Indeed, there are girls in Hydrabad who are prepared and available for that.",
  },
  {
    question: "Is it possible to have a girl all night?",
    answer: "Very definitely. We offer our escorts for daytime meeting as well as full nights.",
  },
  {
    question: "How should I prepare for a meeting with a girl?",
    answer: "We ask that you be at ease, be in good health, and prepare your condoms for sex.",
  },
  {
    question: "Do the model images in the gallery feature real models, or do they use stock photos?",
    answer: "Every images in the gallery featuring our ,odels is real and authentic. We never give anyone access to any phony photos.",
  },
  {
    question: "Which payment method is used? Do you let customers pay with credit cards?",
    answer: "Payment in cash or by bank transfer is also accepted. We also accepted Credits cards payments all the the time.",
  },
  {
    question: "Do you accepts any others currencies besides Indian rupees?",
    answer: "You are welcomes to pay us in any currency.",
  },
];

// ==========================================
// MAIN FAQ COMPONENT
// ==========================================

const FAQ = () => {
  const { pathname } = useLocation();

  const uniqueId = useId();

  // ========================================
  // AUTOMATIC PAGE DETECTION
  // ========================================

  const currentPath =
    pathname.replace(/\/+$/, "") || "/";

  const isFAQPage = currentPath === "/faqs";

  // Homepage = H2
  // FAQ Page = H1

  const HeadingTag = isFAQPage ? "h1" : "h2";

  const QuestionTag = isFAQPage ? "h2" : "h3";

  // ========================================
  // FAQ OPEN AND CLOSE STATE
  // ========================================

  const [openIndex, setOpenIndex] =
    useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex((previous) =>
      previous === index ? null : index
    );
  };

  return (
    <>
      <style>{`

        /* ======================================
           MAIN FAQ SECTION
        ====================================== */

        .luxury-faq {
          position: relative;

          display: block;

          width: 100%;
          max-width: 100%;

          margin: 0;
          padding: 75px 20px;

          isolation: isolate;

          box-sizing: border-box;

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(212,175,55,0.075),
              transparent 55%
            ),
            linear-gradient(
              180deg,
              #050505 0%,
              #0d0d0d 50%,
              #050505 100%
            );

          color: #ffffff;
        }

        .luxury-faq *,
        .luxury-faq *::before,
        .luxury-faq *::after {
          box-sizing: border-box;
        }

        /* ======================================
           MAIN CONTAINER
        ====================================== */

        .luxury-faq-container {
          position: relative;

          width: 100%;

          max-width: 1100px;

          margin: 0 auto;
          padding: 0;

          z-index: 1;
        }

        /* ======================================
           FAQ HEADER
        ====================================== */

        .luxury-faq-header {
          position: relative;

          display: flex;

          flex-direction: column;

          align-items: center;
          justify-content: center;

          width: 100%;

          margin: 0 auto 45px;

          text-align: center;
        }

        /* ======================================
           PREMIUM GOLDEN BADGE
        ====================================== */

        .luxury-faq-badge {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 9px;

          padding: 10px 20px;

          margin-bottom: 22px;

          border-radius: 50px;

          border: 1px solid
            rgba(212,175,55,0.28);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.13),
            rgba(212,175,55,0.035)
          );

          color: #efd17a;

          font-size: 11px;
          font-weight: 600;

          line-height: 1.5;

          letter-spacing: 2px;

          text-transform: uppercase;

          box-shadow:
            inset 0 1px 0
            rgba(255,255,255,0.04);
        }

        .luxury-faq-badge svg {
          display: block;

          flex-shrink: 0;

          color: #f5d779;

          pointer-events: none;
        }

        /* ======================================
           AUTOMATIC SEO HEADING
        ====================================== */

        .luxury-faq-heading {
          display: block;

          width: 100%;
          max-width: 900px;

          margin: 0 auto;
          padding: 0;

          color: #f6f2e9;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(32px, 4vw, 52px);

          font-weight: 500;

          line-height: 1.3;

          letter-spacing: -0.8px;

          text-align: center;

          text-wrap: balance;

          overflow-wrap: break-word;
        }

        /* ======================================
           PREMIUM GOLDEN TEXT
        ====================================== */

        .luxury-faq-gold {
          background: linear-gradient(
            120deg,
            #fff1b8 0%,
            #f5d779 30%,
            #d4af37 60%,
            #f8df91 100%
          );

          color: #e8c76a;

          -webkit-background-clip: text;
          background-clip: text;

          -webkit-text-fill-color: transparent;
        }

        /* ======================================
           GOLDEN DIVIDER
        ====================================== */

        .luxury-faq-divider {
          display: flex;

          align-items: center;
          justify-content: center;

          gap: 13px;

          margin-top: 27px;

          pointer-events: none;
        }

        .luxury-faq-line-left,
        .luxury-faq-line-right {
          width: 85px;
          height: 1px;
        }

        .luxury-faq-line-left {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.85)
          );
        }

        .luxury-faq-line-right {
          background: linear-gradient(
            90deg,
            rgba(212,175,55,0.85),
            transparent
          );
        }

        .luxury-faq-diamond {
          width: 9px;
          height: 9px;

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
           FAQ LIST
        ====================================== */

        .luxury-faq-list {
          display: flex;

          flex-direction: column;

          width: 100%;

          gap: 15px;

          margin: 0;
          padding: 0;
        }

        /* ======================================
           PREMIUM FAQ CARD
        ====================================== */

        .luxury-faq-card {
          position: relative;

          display: block;

          width: 100%;
          min-width: 0;

          margin: 0;
          padding: 0;

          border-radius: 18px;

          border: 1px solid
            rgba(212,175,55,0.16);

          background: linear-gradient(
            125deg,
            #171612 0%,
            #121212 45%,
            #0f0f0f 100%
          );

          box-shadow:
            0 5px 18px rgba(0,0,0,0.17),
            inset 0 1px 0
            rgba(255,255,255,0.025);

          transition:
            border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        /* ======================================
           ACTIVE FAQ CARD
        ====================================== */

        .luxury-faq-card.faq-active {
          border-color:
            rgba(212,175,55,0.48);

          background: linear-gradient(
            135deg,
            #201c11 0%,
            #151412 45%,
            #101010 100%
          );

          box-shadow:
            0 8px 25px rgba(0,0,0,0.3),
            0 0 18px rgba(212,175,55,0.055);
        }

        /* ======================================
           FAQ QUESTION HEADING
        ====================================== */

        .luxury-faq-question-heading {
          display: block;

          width: 100%;

          margin: 0;
          padding: 0;

          font: inherit;
        }

        /* ======================================
           FAQ BUTTON
        ====================================== */

        .luxury-faq-button {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: space-between;

          gap: 20px;

          width: 100%;

          min-height: 82px;

          margin: 0;

          padding: 20px 24px;

          border: none;

          border-radius: 18px;

          background: transparent;

          color: #ffffff;

          font-family: inherit;

          text-align: left;

          cursor: pointer;

          touch-action: manipulation;

          -webkit-tap-highlight-color:
            transparent;
        }

        /* ======================================
           QUESTION CONTENT
        ====================================== */

        .luxury-faq-question-content {
          display: flex;

          align-items: center;

          gap: 17px;

          flex: 1;

          min-width: 0;

          pointer-events: none;
        }

        /* ======================================
           AUTOMATIC QUESTION NUMBER
        ====================================== */

        .luxury-faq-number {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          width: 42px;
          height: 42px;

          border-radius: 12px;

          border: 1px solid
            rgba(212,175,55,0.18);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.14),
            rgba(212,175,55,0.04)
          );

          color: #e8c76a;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 17px;

          font-weight: 600;

          line-height: 1;

          font-variant-numeric: tabular-nums;

          user-select: none;

          transition:
            background-color 0.25s ease,
            color 0.25s ease;
        }

        .faq-active .luxury-faq-number {
          background: linear-gradient(
            135deg,
            #fff0b0,
            #e8c76a,
            #d4af37
          );

          color: #161108;

          border-color: #e8c76a;
        }

        /* ======================================
           ORIGINAL QUESTION TEXT
        ====================================== */

        .luxury-faq-question {
          display: block;

          flex: 1;

          min-width: 0;

          margin: 0;

          color: #e9e9e9;

          font-size: 16px;

          font-weight: 500;

          line-height: 1.65;

          letter-spacing: 0.1px;

          text-align: left;

          overflow-wrap: break-word;

          transition: color 0.25s ease;
        }

        .faq-active .luxury-faq-question {
          color: #f5d779;
        }

        /* ======================================
           PLUS AND MINUS BUTTON
        ====================================== */

        .luxury-faq-toggle {
          position: relative;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          width: 38px;
          height: 38px;

          flex-shrink: 0;

          border-radius: 11px;

          border: 1px solid
            rgba(212,175,55,0.2);

          background: rgba(212,175,55,0.055);

          color: #f5d779;

          pointer-events: none;

          transition:
            background-color 0.25s ease,
            border-color 0.25s ease;
        }

        /* Horizontal Line */

        .luxury-faq-toggle::before {
          content: "";

          position: absolute;

          width: 15px;
          height: 1.8px;

          border-radius: 2px;

          background: currentColor;
        }

        /* Vertical Line */

        .luxury-faq-toggle::after {
          content: "";

          position: absolute;

          width: 1.8px;
          height: 15px;

          border-radius: 2px;

          background: currentColor;
        }

        /* Open Question Minus Icon */

        .faq-active .luxury-faq-toggle {
          background: linear-gradient(
            135deg,
            #f9df94,
            #d4af37
          );

          color: #171208;

          border-color: #e8c76a;
        }

        .faq-active .luxury-faq-toggle::after {
          display: none;
        }

        /* ======================================
           FAQ ANSWER WRAPPER
        ====================================== */

        .luxury-faq-answer-wrapper {
          width: 100%;

          margin: 0;
          padding: 0;
        }

        .luxury-faq-answer-wrapper[hidden] {
          display: none !important;
        }

        /* ======================================
           FAQ ANSWER CONTENT
        ====================================== */

        .luxury-faq-answer-content {
          position: relative;

          margin: 0 24px 0 83px;

          padding: 19px 0 25px;

          border-top: 1px solid
            rgba(212,175,55,0.15);
        }

        .luxury-faq-answer {
          display: block;

          width: 100%;

          margin: 0;
          padding: 0;

          color: #cecece;

          font-size: 15px;

          font-weight: 400;

          line-height: 1.95;

          letter-spacing: 0.1px;

          text-align: left;

          overflow-wrap: break-word;
        }

        /* ======================================
           DESKTOP HOVER
        ====================================== */

        @media (hover: hover) and (pointer: fine) {

          .luxury-faq-card:hover {
            border-color:
              rgba(212,175,55,0.4);

            box-shadow:
              0 8px 25px rgba(0,0,0,0.28);
          }

          .luxury-faq-button:hover
          .luxury-faq-question {
            color: #f5d779;
          }

          .luxury-faq-button:hover
          .luxury-faq-toggle {
            border-color:
              rgba(212,175,55,0.55);
          }
        }

        /* ======================================
           KEYBOARD ACCESSIBILITY
        ====================================== */

        .luxury-faq-button:focus-visible {
          outline: 2px solid #f5d779;

          outline-offset: 4px;

          border-radius: 18px;
        }

        /* ======================================
           BOTTOM GOLDEN BORDER
        ====================================== */

        .luxury-faq-bottom {
          width: 100%;
          height: 1px;

          margin: 55px auto 0;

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

        @media (max-width: 1023px) {

          .luxury-faq {
            padding: 60px 20px;
          }

          .luxury-faq-header {
            margin-bottom: 38px;
          }

          .luxury-faq-heading {
            font-size: 39px;
          }

          .luxury-faq-button {
            padding: 18px 21px;

            min-height: 76px;
          }

          .luxury-faq-question {
            font-size: 15px;
          }

          .luxury-faq-number {
            width: 40px;
            height: 40px;

            font-size: 16px;
          }

          .luxury-faq-answer-content {
            margin: 0 21px 0 78px;
          }
        }

        /* ======================================
           MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 767px) {

          .luxury-faq {
            padding: 45px 16px;
          }

          .luxury-faq-header {
            margin-bottom: 30px;
          }

          .luxury-faq-heading {
            font-size: 32px;

            line-height: 1.35;

            letter-spacing: -0.4px;
          }

          .luxury-faq-badge {
            padding: 9px 16px;

            margin-bottom: 17px;

            font-size: 10px;

            letter-spacing: 1.6px;
          }

          .luxury-faq-badge svg {
            width: 15px;
            height: 15px;
          }

          .luxury-faq-divider {
            margin-top: 22px;

            gap: 11px;
          }

          .luxury-faq-line-left,
          .luxury-faq-line-right {
            width: 65px;
          }

          .luxury-faq-diamond {
            width: 8px;
            height: 8px;
          }

          .luxury-faq-list {
            gap: 12px;
          }

          .luxury-faq-card {
            border-radius: 15px;
          }

          .luxury-faq-button {
            min-height: 72px;

            padding: 16px;

            gap: 12px;

            border-radius: 15px;
          }

          .luxury-faq-question-content {
            gap: 12px;
          }

          .luxury-faq-number {
            width: 36px;
            height: 36px;

            border-radius: 10px;

            font-size: 15px;
          }

          .luxury-faq-question {
            font-size: 14px;

            line-height: 1.65;

            letter-spacing: 0;
          }

          .luxury-faq-toggle {
            width: 33px;
            height: 33px;

            border-radius: 9px;
          }

          .luxury-faq-toggle::before {
            width: 13px;
          }

          .luxury-faq-toggle::after {
            height: 13px;
          }

          .luxury-faq-answer-content {
            margin: 0 16px;

            padding: 16px 0 20px;
          }

          .luxury-faq-answer {
            font-size: 14px;

            line-height: 1.85;
          }

          .luxury-faq-bottom {
            margin-top: 38px;
          }
        }

        /* ======================================
           SMALL MOBILE
        ====================================== */

        @media (max-width: 480px) {

          .luxury-faq {
            padding: 38px 12px;
          }

          .luxury-faq-heading {
            font-size: 28px;
          }

          .luxury-faq-list {
            gap: 10px;
          }

          .luxury-faq-button {
            min-height: 66px;

            padding: 15px 12px;

            gap: 10px;
          }

          .luxury-faq-question-content {
            gap: 10px;
          }

          .luxury-faq-number {
            width: 32px;
            height: 32px;

            font-size: 14px;

            border-radius: 9px;
          }

          .luxury-faq-question {
            font-size: 14px;

            font-weight: 500;
          }

          .luxury-faq-toggle {
            width: 30px;
            height: 30px;

            border-radius: 8px;
          }

          .luxury-faq-answer-content {
            margin: 0 13px;

            padding: 15px 0 18px;
          }

          .luxury-faq-answer {
            font-size: 14px;

            line-height: 1.85;
          }

          .luxury-faq-bottom {
            margin-top: 32px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE
        ====================================== */

        @media (max-width: 350px) {

          .luxury-faq {
            padding: 32px 10px;
          }

          .luxury-faq-heading {
            font-size: 25px;
          }

          .luxury-faq-button {
            padding: 14px 10px;

            gap: 8px;
          }

          .luxury-faq-question-content {
            gap: 8px;
          }

          .luxury-faq-number {
            width: 29px;
            height: 29px;

            font-size: 13px;
          }

          .luxury-faq-question {
            font-size: 13px;
          }

          .luxury-faq-answer {
            font-size: 13px;
          }

          .luxury-faq-toggle {
            width: 27px;
            height: 27px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .luxury-faq *,
          .luxury-faq *::before,
          .luxury-faq *::after {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>

      {/* ======================================
          MAIN FAQ SECTION
      ====================================== */}

      <section
        className="luxury-faq"
        aria-labelledby={`${uniqueId}-faq-heading`}
      >
        <div className="luxury-faq-container">

          {/* ==================================
              PREMIUM HEADER
          ================================== */}

          <div className="luxury-faq-header">

            {/* Original Help Center Badge */}

            <div className="luxury-faq-badge">

              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                />

                <path
                  d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
                />

                <path d="M12 17h.01" />

              </svg>

              <span
                data-seo-description={
                  isFAQPage ? "true" : undefined
                }
              >
                Help Center
              </span>

            </div>

            {/* Original SEO Heading */}

            <HeadingTag
              id={`${uniqueId}-faq-heading`}
              className="luxury-faq-heading"
              data-seo-title={
                isFAQPage ? "true" : undefined
              }
            >
              Frequently Asked{" "}

              <span className="luxury-faq-gold">
                Questions
              </span>

            </HeadingTag>

            {/* Golden Divider */}

            <div
              className="luxury-faq-divider"
              aria-hidden="true"
            >
              <div className="luxury-faq-line-left" />

              <div className="luxury-faq-diamond" />

              <div className="luxury-faq-line-right" />
            </div>

          </div>

          {/* ==================================
              FAQ ACCORDION
          ================================== */}

          <div className="luxury-faq-list">

            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              const questionId =
                `${uniqueId}-faq-question-${index}`;

              const answerId =
                `${uniqueId}-faq-answer-${index}`;

              return (
                <div
                  key={faq.question}
                  className={`luxury-faq-card ${
                    isOpen ? "faq-active" : ""
                  }`}
                >

                  {/* Question Heading */}

                  <QuestionTag
                    className="luxury-faq-question-heading"
                  >

                    <button
                      type="button"
                      id={questionId}
                      className="luxury-faq-button"
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                    >

                      {/* Question Content */}

                      <span
                        className="luxury-faq-question-content"
                      >

                        {/* Automatic Number */}

                        <span
                          className="luxury-faq-number"
                          aria-hidden="true"
                        >
                          {String(index + 1).padStart(
                            2,
                            "0"
                          )}
                        </span>

                        {/* Original Question */}

                        <span className="luxury-faq-question">
                          {faq.question}
                        </span>

                      </span>

                      {/* Plus Minus Icon */}

                      <span
                        className="luxury-faq-toggle"
                        aria-hidden="true"
                      />

                    </button>

                  </QuestionTag>

                  {/* Answer Content */}

                  <div
                    id={answerId}
                    hidden={!isOpen}
                    aria-labelledby={questionId}
                    className="luxury-faq-answer-wrapper"
                  >

                    <div className="luxury-faq-answer-content">

                      <p className="luxury-faq-answer">
                        {faq.answer}
                      </p>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

          {/* Bottom Golden Border */}

          <div
            className="luxury-faq-bottom"
            aria-hidden="true"
          />

        </div>
      </section>
    </>
  );
};

export default FAQ;