import React, { useState } from "react";

import { useLocation } from "react-router-dom";

const FAQ = () => {
  const { pathname } = useLocation();
  const isFAQPage = pathname.replace(/\/+$/, "") === "/faqs";
  const HeadingTag = isFAQPage ? "h1" : "h2";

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
      answer: "The cost of booking a Bangalore call girl varies based on terms of service. Low to high-priced sex worker call girls in Hydrabad charge anywhere from 7,000 (7k) to 25,000(25k) rupees for an hour, but some charge many times more.",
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
      answer: "Indeed, there are girls in Hydrabad who are prepared and availablefor that.",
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

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .luxury-faq {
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

        .luxury-faq *,
        .luxury-faq *::before,
        .luxury-faq *::after {
          box-sizing: border-box;
        }

        /* Golden Background Glow */

        .luxury-faq::before {
          content: "";
          position: absolute;
          top: -250px;
          left: -250px;
          width: 650px;
          height: 650px;
          border-radius: 50%;
          pointer-events: none;
          z-index: -1;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.09),
            transparent 70%
          );
        }

        .luxury-faq::after {
          content: "";
          position: absolute;
          bottom: -250px;
          right: -250px;
          width: 650px;
          height: 650px;
          border-radius: 50%;
          pointer-events: none;
          z-index: -1;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.08),
            transparent 70%
          );
        }

        /* Main Container */

        .luxury-faq-container {
          position: relative;
          max-width: 1050px;
          width: 100%;
          margin: 0 auto;
          z-index: 1;
        }

        /* Premium Header */

        .luxury-faq-header {
          text-align: center;
          margin-bottom: 50px;
          animation: faqFadeUp 0.7s ease both;
        }

        @keyframes faqFadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Premium Badge */

        .luxury-faq-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;

          padding: 10px 22px;
          margin-bottom: 20px;

          color: #f5d779;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;

          background: rgba(212, 175, 55, 0.07);
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 50px;

          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
        }

        /* Premium Heading */

        .luxury-faq-heading {
          margin: 0;
          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 500;
          line-height: 1.3;
          letter-spacing: -1px;
          text-wrap: balance;
        }

        .luxury-faq-gold {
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

          animation: faqGoldShine 6s linear infinite;
        }

        @keyframes faqGoldShine {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Golden Divider */

        .luxury-faq-divider {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          margin-top: 25px;
        }

        .luxury-faq-line-left {
          width: 110px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .luxury-faq-line-right {
          width: 110px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .luxury-faq-diamond {
          width: 8px;
          height: 8px;
          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 15px rgba(212, 175, 55, 0.65);
        }

        /* FAQ List */

        .luxury-faq-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        /* FAQ Card */

        .luxury-faq-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          border-radius: 18px;

          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.06),
            rgba(255, 255, 255, 0.018)
          );

          border: 1px solid rgba(212, 175, 55, 0.18);

          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);

          box-shadow:
            0 5px 20px rgba(0, 0, 0, 0.25),
            inset 0 1px 0 rgba(255, 255, 255, 0.035);

          transition:
            border-color 0.35s ease,
            box-shadow 0.35s ease,
            background-color 0.35s ease;

          animation: faqFadeUp 0.5s ease both;
        }

        .luxury-faq-card:hover {
          border-color: rgba(212, 175, 55, 0.55);

          box-shadow:
            0 8px 25px rgba(0, 0, 0, 0.4),
            0 0 20px rgba(212, 175, 55, 0.06);
        }

        /* Active Card */

        .luxury-faq-card.faq-active {
          border-color: rgba(212, 175, 55, 0.7);

          background: linear-gradient(
            135deg,
            rgba(212, 175, 55, 0.10),
            rgba(255, 255, 255, 0.02)
          );

          box-shadow:
            0 15px 40px rgba(0, 0, 0, 0.4),
            0 0 25px rgba(212, 175, 55, 0.08);
        }

        /* Golden Active Border */

        .luxury-faq-card::before {
          content: "";
          position: absolute;
          left: 0;
          top: 10%;

          width: 3px;
          height: 80%;
          border-radius: 0 10px 10px 0;

          background: linear-gradient(
            180deg,
            transparent,
            #f5d779,
            transparent
          );

          opacity: 0;
          pointer-events: none;
          transition: opacity 0.35s ease;
        }

        .luxury-faq-card.faq-active::before {
          opacity: 1;
        }

        /* Question Button */

        .luxury-faq-button {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;

          width: 100%;
          padding: 22px 25px;

          background: transparent;
          border: none;
          text-align: left;

          color: #eeeeee;
          cursor: pointer;

          transition: color 0.3s ease;
        }

        .luxury-faq-button:hover {
          color: #f5d779;
        }

        .faq-active .luxury-faq-button {
          color: #f5d779;
        }

        .luxury-faq-button:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: -4px;
          border-radius: 16px;
        }

        /* Question Content */

        .luxury-faq-question-content {
          display: flex;
          align-items: center;
          gap: 18px;
          flex: 1;
          min-width: 0;
        }

        /* Premium Number */

        .luxury-faq-number {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;

          width: 44px;
          height: 44px;
          border-radius: 13px;

          color: #f5d779;
          font-family: Georgia, serif;
          font-size: 17px;
          font-weight: 600;

          background: linear-gradient(
            135deg,
            rgba(212, 175, 55, 0.15),
            rgba(212, 175, 55, 0.04)
          );

          border: 1px solid rgba(212, 175, 55, 0.22);

          transition: all 0.35s ease;
        }

        .faq-active .luxury-faq-number {
          color: #111111;

          background: linear-gradient(
            135deg,
            #fff0b3,
            #d4af37
          );

          border-color: #f5d779;

          box-shadow:
            0 4px 18px rgba(212, 175, 55, 0.25);
        }

        /* Question Text */

        .luxury-faq-question {
          font-size: 17px;
          font-weight: 500;
          line-height: 1.6;
          letter-spacing: 0.1px;
          overflow-wrap: anywhere;
        }

        /* Plus Minus Button */

        .luxury-faq-toggle {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;

          width: 38px;
          height: 38px;
          border-radius: 50%;

          background: rgba(212, 175, 55, 0.08);
          border: 1px solid rgba(212, 175, 55, 0.3);

          transition: all 0.4s ease;
        }

        .luxury-faq-toggle::before,
        .luxury-faq-toggle::after {
          content: "";
          position: absolute;

          width: 16px;
          height: 2px;
          border-radius: 10px;

          background: #f5d779;

          transition:
            transform 0.35s ease,
            background-color 0.35s ease;
        }

        .luxury-faq-toggle::after {
          transform: rotate(90deg);
        }

        .faq-active .luxury-faq-toggle {
          background: linear-gradient(
            135deg,
            #f5d779,
            #d4af37
          );

          border-color: #f5d779;
          transform: rotate(180deg);

          box-shadow:
            0 0 18px rgba(212, 175, 55, 0.25);
        }

        .faq-active .luxury-faq-toggle::before,
        .faq-active .luxury-faq-toggle::after {
          background: #111111;
        }

        .faq-active .luxury-faq-toggle::after {
          transform: rotate(0deg);
        }

        /* Smooth Accordion Animation */

        .luxury-faq-answer-wrapper {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          visibility: hidden;

          transition:
            grid-template-rows 0.4s ease,
            opacity 0.35s ease,
            visibility 0.4s ease;
        }

        .luxury-faq-answer-wrapper.answer-open {
          grid-template-rows: 1fr;
          opacity: 1;
          visibility: visible;
        }

        .luxury-faq-answer-inner {
          min-height: 0;
          overflow: hidden;
        }

        /* Answer Content */

        .luxury-faq-answer-content {
          margin: 0 25px 25px 87px;
          padding-top: 18px;

          border-top:
            1px solid rgba(212, 175, 55, 0.18);
        }

        .luxury-faq-answer {
          margin: 0;

          color: #d4d4d4;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.95;
          letter-spacing: 0.15px;

          overflow-wrap: anywhere;
        }

        /* Bottom Golden Border */

        .luxury-faq-bottom {
          width: 100%;
          height: 1px;
          margin-top: 55px;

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
          .luxury-faq {
            padding: 60px 20px;
          }

          .luxury-faq-heading {
            font-size: 40px;
          }

          .luxury-faq-button {
            padding: 20px;
          }

          .luxury-faq-question {
            font-size: 16px;
          }

          .luxury-faq-answer-content {
            margin-left: 82px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 768px) {
          .luxury-faq {
            padding: 45px 14px;
          }

          .luxury-faq-header {
            margin-bottom: 35px;
          }

          .luxury-faq-heading {
            font-size: 31px;
            line-height: 1.35;
            letter-spacing: -0.5px;
          }

          .luxury-faq-badge {
            font-size: 10px;
            padding: 8px 16px;
            letter-spacing: 2px;
          }

          .luxury-faq-divider {
            margin-top: 20px;
          }

          .luxury-faq-line-left,
          .luxury-faq-line-right {
            width: 70px;
          }

          .luxury-faq-list {
            gap: 12px;
          }

          .luxury-faq-card {
            border-radius: 14px;
          }

          .luxury-faq-button {
            padding: 17px 15px;
            gap: 12px;
          }

          .luxury-faq-question-content {
            gap: 12px;
          }

          .luxury-faq-number {
            width: 35px;
            height: 35px;
            border-radius: 10px;
            font-size: 14px;
          }

          .luxury-faq-question {
            font-size: 15px;
            line-height: 1.55;
          }

          .luxury-faq-toggle {
            width: 31px;
            height: 31px;
          }

          .luxury-faq-toggle::before,
          .luxury-faq-toggle::after {
            width: 13px;
          }

          .luxury-faq-answer-content {
            margin: 0 16px 20px;
            padding-top: 15px;
          }

          .luxury-faq-answer {
            font-size: 14px;
            line-height: 1.85;
          }

          .luxury-faq-bottom {
            margin-top: 35px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 400px) {
          .luxury-faq {
            padding: 35px 10px;
          }

          .luxury-faq-heading {
            font-size: 27px;
          }

          .luxury-faq-button {
            padding: 15px 12px;
            gap: 9px;
          }

          .luxury-faq-question-content {
            gap: 9px;
          }

          .luxury-faq-number {
            width: 30px;
            height: 30px;
            font-size: 12px;
          }

          .luxury-faq-question {
            font-size: 14px;
          }

          .luxury-faq-toggle {
            width: 28px;
            height: 28px;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .luxury-faq *,
          .luxury-faq *::before,
          .luxury-faq *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Main FAQ Section */}

      <section
        className="luxury-faq"
        aria-labelledby="faq-main-heading"
      >
        <div className="luxury-faq-container">

          {/* Premium Heading */}

          <div className="luxury-faq-header">

            {/* Premium Badge */}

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
                <circle cx="12" cy="12" r="10" />

                <path
                  d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
                />

                <path d="M12 17h.01" />
              </svg>

              <span data-seo-description={isFAQPage ? "true" : undefined}>Help Center</span>

            </div>

            {/* Original Heading */}

            <HeadingTag
              data-seo-title={isFAQPage ? "true" : undefined}
              id="faq-main-heading"
              className="luxury-faq-heading"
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
              <div className="luxury-faq-line-left"></div>

              <div className="luxury-faq-diamond"></div>

              <div className="luxury-faq-line-right"></div>
            </div>

          </div>

          {/* FAQ Accordion */}

          <div className="luxury-faq-list">

            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`luxury-faq-card ${
                  openIndex === index ? "faq-active" : ""
                }`}
                style={{
                  animationDelay: `${index * 0.04}s`,
                }}
              >

                {/* Question Button */}

                <button
                  type="button"
                  className="luxury-faq-button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                >

                  <span className="luxury-faq-question-content">

                    {/* Automatic Numbering */}

                    <span
                      className="luxury-faq-number"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Original Question */}

                    <span className="luxury-faq-question">
                      {faq.question}
                    </span>

                  </span>

                  {/* Animated Plus Minus Icon */}

                  <span
                    className="luxury-faq-toggle"
                    aria-hidden="true"
                  ></span>

                </button>

                {/* Answer Section */}

                <div
                  id={`faq-answer-${index}`}
                  aria-hidden={openIndex !== index}
                  className={`luxury-faq-answer-wrapper ${
                    openIndex === index ? "answer-open" : ""
                  }`}
                >
                  <div className="luxury-faq-answer-inner">

                    <div className="luxury-faq-answer-content">

                      <p className="luxury-faq-answer">
                        {faq.answer}
                      </p>

                    </div>

                  </div>
                </div>

              </div>
            ))}

          </div>

          {/* Bottom Golden Border */}

          <div className="luxury-faq-bottom"></div>

        </div>
      </section>
    </>
  );
};

export default FAQ;