import React from "react";

const PrivacyPolicy = () => {
  const indexRef = React.useRef(null);

  React.useEffect(() => {
    const desktop = window.matchMedia("(min-width: 901px)");
    const syncIndex = () => {
      if (indexRef.current) indexRef.current.open = desktop.matches;
    };
    syncIndex();
    desktop.addEventListener("change", syncIndex);
    return () => desktop.removeEventListener("change", syncIndex);
  }, []);

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-privacy {
          --ink: #f9f4e9;
          --gold: #eac984;
          --edge: #393229;
          --offset: var(--navbar-height, 132px);
          color: var(--ink);
          background: #0b0b0c;
          padding-bottom: clamp(44px, 6vw, 84px);
          overflow-wrap: anywhere;
        }
        .premium-privacy, .premium-privacy * { box-sizing: border-box; }
        .premium-privacy .privacy-premium-header {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(38px, 5vw, 74px) 18px;
          text-align: center;
          border-bottom: 1px solid var(--edge);
          background: radial-gradient(ellipse at 50% 0%, #342917, transparent 72%), #10100f;
        }
        .privacy-premium-header::before, .privacy-premium-header::after {
          content: "";
          position: absolute;
          z-index: -1;
          width: 63%;
          height: 190%;
          top: -38%;
          border-radius: 50%;
          border: 1px solid #eac98438;
          box-shadow: 0 0 0 16px #100f0c, 0 0 0 17px #eac98420,
                      0 0 0 34px #100f0c, 0 0 0 35px #eac98412;
        }
        .privacy-premium-header::before { right: 84%; }
        .privacy-premium-header::after { left: 84%; }
        .privacy-shield-wrapper {
          position: relative;
          margin: 0 auto 22px;
          width: 54px;
          height: 54px;
          color: var(--gold);
        }
        .privacy-shield-ring {
          position: absolute;
          inset: 2px;
          transform: rotate(45deg);
          border: 1px solid #a38751;
          border-radius: 12px;
          background: linear-gradient(145deg,#413321,#171612);
          box-shadow: inset 0 0 0 4px #231f17, 0 8px 28px #0005;
        }
        .privacy-shield-icon { position: absolute; inset: 0; display: grid; place-items: center; }
        .privacy-shield-icon svg { width: 28px; height: 28px; }
        .premium-privacy .privacy-main-heading {
          margin: 0;
          color: var(--ink);
          font: 400 clamp(40px, 6vw, 76px)/1.12 Georgia, serif;
          letter-spacing: -.04em;
        }
        .privacy-gold-heading { color: var(--gold); font-style: italic; }
        .privacy-premium-divider {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          margin: 20px auto;
        }
        .privacy-divider-left, .privacy-divider-right {
          width: min(22vw, 95px);
          height: 1px;
          background: linear-gradient(90deg,transparent,var(--gold));
        }
        .privacy-divider-right { transform: rotate(180deg); }
        .privacy-divider-diamond { width: 7px; height: 7px; background: var(--gold); transform: rotate(45deg); }
        .premium-privacy p, .premium-privacy li {
          margin: 0;
          font-size: clamp(15px, 1.2vw, 17px);
          line-height: 1.8;
          color: #d3d1cc;
        }
        .premium-privacy .privacy-header-description {
          color: #d6ccba;
          max-width: 65%;
          margin: auto;
          text-wrap: balance;
        }
        .privacy-main-container {
          display: grid;
          grid-template-columns: 284px minmax(0, 1fr);
          align-items: start;
          gap: clamp(24px, 4vw, 64px);
          width: min(1160px, 92%);
          margin: clamp(24px, 4vw, 56px) auto 0;
        }
        .pp-index {
          position: sticky;
          top: var(--offset);
          max-height: calc(100dvh - var(--offset) - 20px);
          overflow: auto;
          border: 1px solid var(--edge);
          border-radius: 16px;
          background: #141413;
          scrollbar-width: thin;
          scrollbar-color: #927744 transparent;
        }
        .pp-index summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 20px;
          list-style: none;
          color: var(--gold);
          font: 600 12px/1.5 system-ui,sans-serif;
          letter-spacing: .15em;
          text-transform: uppercase;
          cursor: pointer;
        }
        .pp-index summary::-webkit-details-marker { display: none; }
        .pp-index summary::after { content: "+"; font-size: 18px; line-height: 1; }
        .pp-index details[open] summary::after { content: "−"; }
        .pp-links { border-top: 1px solid var(--edge); padding: 8px; }
        .pp-links a {
          display: flex;
          align-items: baseline;
          gap: 12px;
          padding: 12px;
          border-radius: 8px;
          text-decoration: none;
          font: 500 14px/1.5 system-ui,sans-serif;
          color: #ddd9d0;
        }
        .pp-links a span { color: var(--gold); font: 12px monospace; }
        .pp-links a:hover, .pp-links a:focus-visible { background: #29241a; color: #ffe6ae; }
        .pp-index :focus-visible { outline: 2px solid var(--gold); outline-offset: -3px; }
        .privacy-content-box { min-width: 0; }
        .premium-privacy strong { color: var(--gold); font-weight: 600; }
        .premium-privacy .privacy-intro {
          padding: clamp(18px, 3vw, 30px);
          border: 1px solid var(--edge);
          border-left: 3px solid var(--gold);
          border-radius: 4px 16px 16px 4px;
          background: linear-gradient(115deg,#241f16,#131312);
        }
        .privacy-intro p { color: #eee5d5; font-size: clamp(16px,1.4vw,18px); }
        .privacy-policy-card {
          scroll-margin-top: var(--offset);
          padding: clamp(26px,3vw,40px) 0;
          border-bottom: 1px solid var(--edge);
        }
        .privacy-policy-card:target .privacy-section-number { background: var(--gold); color: #171307; }
        .privacy-policy-card:focus-visible { outline: 1px solid var(--gold); outline-offset: 5px; }
        .premium-privacy .privacy-section-heading {
          display: flex;
          align-items: center;
          gap: 14px;
          margin: 0 0 16px;
          color: var(--ink);
          font: 400 clamp(22px,2.45vw,31px)/1.3 Georgia,serif;
          letter-spacing: -.015em;
        }
        .privacy-section-number {
          flex: 0 0 40px;
          text-align: center;
          color: var(--gold);
          border: 1px solid #534630;
          border-radius: 10px;
          background: #201c15;
          font: 500 14px/38px system-ui,sans-serif;
        }
        .privacy-policy-card > p, .privacy-policy-card > ul { margin-left: 54px; }
        .privacy-policy-list { padding-left: 1.2em; list-style: disc; margin-block: 0; }
        .privacy-policy-list li::marker { color: var(--gold); }
        .privacy-policy-list li + li, .privacy-policy-card p + ul { margin-top: 9px; }
        .privacy-contact-card { border-bottom-color: #896e39; }
        @media (max-width: 900px) {
          .privacy-main-container { grid-template-columns: minmax(0,1fr); gap: 16px; }
          .pp-index { position: static; max-height: none; }
          .premium-privacy .privacy-header-description { max-width: 90%; }
          .privacy-premium-header::before, .privacy-premium-header::after { opacity: .3; }
        }
        @media (max-width: 600px) {
          .privacy-main-container { width: calc(100% - 32px); }
          .privacy-policy-card > p, .privacy-policy-card > ul { margin-left: 0; }
          .premium-privacy .privacy-section-heading { gap: 10px; margin-bottom: 13px; }
          .privacy-section-number { flex-basis: 34px; font-size: 12px; line-height: 32px; }
          .privacy-premium-header::before, .privacy-premium-header::after { display: none; }
        }
      `}</style>

      {/* Main Privacy Policy Page */}

      <main className="premium-privacy">
        {/* Premium Header */}

        <header className="privacy-premium-header">
          <div className="privacy-header-container">
            {/* Premium Shield Icon */}

            <div className="privacy-shield-wrapper" aria-hidden="true">
              <div className="privacy-shield-ring"></div>

              <div className="privacy-shield-icon">
                <svg
                  width="44"
                  height="44"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />

                  <rect x="9" y="10" width="6" height="5" rx="1" />

                  <path d="M10 10V8a2 2 0 0 1 4 0v2" />
                </svg>
              </div>
            </div>

            {/* Original H1 Heading */}

            <h1 data-seo-title className="privacy-main-heading">
              Privacy <span className="privacy-gold-heading">Policy</span>
            </h1>

            {/* Golden Divider */}

            <div className="privacy-premium-divider" aria-hidden="true">
              <div className="privacy-divider-left"></div>

              <div className="privacy-divider-diamond"></div>

              <div className="privacy-divider-right"></div>
            </div>

            {/* Original Header Description */}

            <p data-seo-description className="privacy-header-description">
              Your privacy and confidentiality are our top priority
            </p>
          </div>
        </header>

        {/* Main Content */}

        <div className="privacy-main-container">
          <nav className="pp-index" aria-label="Policy sections">
            <details ref={indexRef}>
              <summary>On this page</summary>
              <div className="pp-links">
                <a href="#privacy-1"><span>01</span>Information We Collect</a>
                <a href="#privacy-2"><span>02</span>What We Do NOT Do</a>
                <a href="#privacy-3"><span>03</span>How Your Information Is Used</a>
                <a href="#privacy-4"><span>04</span>Confidentiality & Anonymity</a>
                <a href="#privacy-5"><span>05</span>Cookies & Tracking</a>
                <a href="#privacy-6"><span>06</span>Your Rights as a User</a>
                <a href="#privacy-7"><span>07</span>Data Security</a>
                <a href="#privacy-8"><span>08</span>Age Restriction</a>
                <a href="#privacy-9"><span>09</span>Policy Updates</a>
                <a href="#privacy-10"><span>10</span>Support & Contact</a>
              </div>
            </details>
          </nav>
          <div className="privacy-content-box">
            {/* Intro */}

            <section className="privacy-intro">
              <p>
                At <strong>4uescort.in</strong>, we are fully committed to
                protecting your privacy. We understand the importance of
                discretion and ensure that all user information remains strictly
                confidential.
              </p>
            </section>

            {/* Information We Collect */}

            <section id="privacy-1" tabIndex={-1} className="privacy-policy-card">
              <h2 className="privacy-section-heading">
                <span className="privacy-section-number" aria-hidden="true">
                  01
                </span>
                Information We Collect
              </h2>

              <p>
                We collect only the minimum information required to provide our
                services:
              </p>

              <ul className="privacy-policy-list">
                <li>Contact details provided voluntarily (phone or email).</li>

                <li>No sensitive personal identity documents are collected.</li>
              </ul>
            </section>

            {/* What We DO NOT Do */}

            <section id="privacy-2" tabIndex={-1} className="privacy-policy-card">
              <h2 className="privacy-section-heading">
                <span className="privacy-section-number" aria-hidden="true">
                  02
                </span>
                What We Do NOT Do
              </h2>

              <ul className="privacy-policy-list">
                <li>We do NOT sell or rent user data to third parties.</li>

                <li>We do NOT share user details with advertisers.</li>

                <li>We do NOT store payment or financial information.</li>

                <li>We do NOT track users outside our website.</li>
              </ul>
            </section>

            {/* Usage */}

            <section id="privacy-3" tabIndex={-1} className="privacy-policy-card">
              <h2 className="privacy-section-heading">
                <span className="privacy-section-number" aria-hidden="true">
                  03
                </span>
                How Your Information Is Used
              </h2>

              <ul className="privacy-policy-list">
                <li>To connect users with relevant service listings.</li>

                <li>To improve website performance and user experience.</li>

                <li>To respond to support or inquiry messages.</li>
              </ul>
            </section>

            {/* Confidentiality */}

            <section id="privacy-4" tabIndex={-1} className="privacy-policy-card">
              <h2 className="privacy-section-heading">
                <span className="privacy-section-number" aria-hidden="true">
                  04
                </span>
                Confidentiality & Anonymity
              </h2>

              <p>
                Your identity and browsing activity remain private. We never
                publicly display user data. All communication is treated as
                confidential.
              </p>
            </section>

            {/* Cookies */}

            <section id="privacy-5" tabIndex={-1} className="privacy-policy-card">
              <h2 className="privacy-section-heading">
                <span className="privacy-section-number" aria-hidden="true">
                  05
                </span>
                Cookies & Tracking
              </h2>

              <p>
                We use basic cookies only to ensure smooth website
                functionality. Cookies do not contain personal information and
                can be disabled through your browser settings.
              </p>
            </section>

            {/* User Rights */}

            <section id="privacy-6" tabIndex={-1} className="privacy-policy-card">
              <h2 className="privacy-section-heading">
                <span className="privacy-section-number" aria-hidden="true">
                  06
                </span>
                Your Rights as a User
              </h2>

              <ul className="privacy-policy-list">
                <li>You can request deletion of your data at any time.</li>

                <li>You can opt out of communication instantly.</li>

                <li>
                  You can browse most of the site without sharing personal
                  details.
                </li>
              </ul>
            </section>

            {/* Data Security */}

            <section id="privacy-7" tabIndex={-1} className="privacy-policy-card">
              <h2 className="privacy-section-heading">
                <span className="privacy-section-number" aria-hidden="true">
                  07
                </span>
                Data Security
              </h2>

              <p>
                We use secure servers and industry-standard protections to
                safeguard user information. Access to data is strictly limited.
              </p>
            </section>

            {/* Age Restriction */}

            <section id="privacy-8" tabIndex={-1} className="privacy-policy-card privacy-age-card">
              <h2 className="privacy-section-heading">
                <span className="privacy-section-number">18+</span>
                Age Restriction
              </h2>

              <p>
                This website is strictly for individuals aged 18 and above. We
                do not knowingly collect data from users.
              </p>
            </section>

            {/* Policy Updates */}

            <section id="privacy-9" tabIndex={-1} className="privacy-policy-card">
              <h2 className="privacy-section-heading">
                <span className="privacy-section-number" aria-hidden="true">
                  09
                </span>
                Policy Updates
              </h2>

              <p>
                Any updates to this Privacy Policy will be reflected on this
                page. Continued use of the website indicates acceptance of
                changes.
              </p>
            </section>

            {/* Support And Contact */}

            <section id="privacy-10" tabIndex={-1} className="privacy-policy-card privacy-contact-card">
              <h2 className="privacy-section-heading">
                <span className="privacy-section-number" aria-hidden="true">
                  10
                </span>
                Support & Contact
              </h2>

              <p>
                If you have any concerns about privacy or data protection,
                please contact us through <strong>info.4uescort.in</strong>. We
                respond promptly and respectfully.
              </p>
            </section>
          </div>



          
        </div>
      </main>
    </>
  );
};

export default PrivacyPolicy;
