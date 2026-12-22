const FooterDisclaimer = () => {
  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-disclaimer {
          --gold: #e6c88c;
          --rule: rgba(230,200,140,.19);
          background: radial-gradient(ellipse at 50% 0%, #211d16 0%, transparent 62%), #0c0c0d;
          color: #f7f2e9;
          width: 100%;
          text-align: left;
          font-family: system-ui, sans-serif;
        }
        .premium-disclaimer * { box-sizing: border-box; }
        .premium-disclaimer .disclaimer-top-border {
          height: 1px;
          background: linear-gradient(90deg,transparent,#ae9059,transparent);
        }
        .premium-disclaimer .disclaimer-container {
          max-width: 1280px;
          margin: auto;
          padding: clamp(32px,5vw,68px) clamp(20px,4vw,52px) 26px;
          display: grid;
          grid-template-columns: minmax(0,1fr) auto;
          align-items: center;
          column-gap: 28px;
        }
        .premium-disclaimer .disclaimer-grid {
          grid-column: 1/-1;
          display: grid;
          grid-template-columns: 1fr 1.25fr 1fr;
        }
        .premium-disclaimer .disclaimer-card {
          min-width: 0;
          padding-inline: clamp(22px,3vw,44px);
        }
        .premium-disclaimer .disclaimer-card:first-child { padding-left: 0; }
        .premium-disclaimer .disclaimer-card:last-child { padding-right: 0; }
        .premium-disclaimer .disclaimer-card + .disclaimer-card { border-left: 1px solid var(--rule); }
        .premium-disclaimer .disclaimer-card-header,
        .premium-disclaimer .disclaimer-warning-badge,
        .premium-disclaimer .disclaimer-bottom-bar {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .premium-disclaimer .disclaimer-icon {
          color: var(--gold);
          width: 40px;
          height: 40px;
          flex: none;
          display: grid;
          place-items: center;
          background: #e6c88c0a;
          border: 1px solid #e6c88c45;
          border-radius: 50%;
          font: 600 14px system-ui,sans-serif;
        }
        .premium-disclaimer .disclaimer-icon svg { width: 21px; height: 21px; }
        .premium-disclaimer .disclaimer-heading {
          margin: 0;
          font: 500 clamp(20px,1.8vw,25px)/1.25 Georgia,serif;
          color: #fff7e7;
          letter-spacing: -.02em;
        }
        .premium-disclaimer .disclaimer-card-line { height: 17px; }
        .premium-disclaimer .disclaimer-description {
          margin: 0;
          color: #c7c4be;
          font-size: 14px;
          line-height: 1.8;
          text-wrap: pretty;
        }
        .premium-disclaimer .disclaimer-description + p { margin-top: 12px; }
        .premium-disclaimer .disclaimer-age-highlight,
        .premium-disclaimer .disclaimer-brand { color: var(--gold); font-weight: 600; }
        .premium-disclaimer .disclaimer-age-warning {
          border-left: 2px solid #bc9561;
          padding-left: 13px;
          color: #eadcca;
        }
        .premium-disclaimer .disclaimer-divider {
          grid-column: 1/-1;
          display: flex;
          align-items: center;
          gap: 15px;
          margin: 36px 0 22px;
        }
        .premium-disclaimer .disclaimer-divider-left,
        .premium-disclaimer .disclaimer-divider-right { height: 1px; background: var(--rule); flex: 1; }
        .premium-disclaimer .disclaimer-diamond {
          width: 7px;
          height: 7px;
          border: 1px solid var(--gold);
          transform: rotate(45deg);
        }
        .premium-disclaimer .disclaimer-dmca { grid-column: 2; grid-row: 3; }
        .premium-disclaimer .disclaimer-dmca-link { display: block; border-radius: 4px; }
        .premium-disclaimer .disclaimer-dmca-link:focus-visible { outline: 2px solid var(--gold); outline-offset: 5px; }
        .premium-disclaimer .disclaimer-dmca-image { display: block; width: 94px; height: auto; }
        .premium-disclaimer .disclaimer-bottom-bar { grid-column: 1; grid-row: 3; justify-content: space-between; flex-wrap: wrap; }
        .premium-disclaimer .disclaimer-copyright { margin: 0; font-size: 13px; color: #b2afa9; }
        .premium-disclaimer .disclaimer-warning-badge {
          gap: 8px;
          margin: 0;
          font-size: 12px;
          font-weight: 500;
          color: #f1c2ad;
          padding: 8px 13px;
          border-radius: 18px;
          border: 1px solid #efa47d36;
          background: #efa47d0a;
        }
        @media (max-width: 960px) {
          .premium-disclaimer .disclaimer-container { max-width: 740px; }
          .premium-disclaimer .disclaimer-grid { grid-template-columns: 1fr; gap: 24px; }
          .premium-disclaimer .disclaimer-card { padding: 0; }
          .premium-disclaimer .disclaimer-card + .disclaimer-card {
            border-left: 0;
            border-top: 1px solid var(--rule);
            padding-top: 24px;
          }
          .premium-disclaimer .disclaimer-card-line { height: 12px; }
        }
        @media (max-width: 680px) {
          .premium-disclaimer .disclaimer-container { grid-template-columns: 1fr; }
          .premium-disclaimer .disclaimer-dmca { grid-column: 1; justify-self: center; }
          .premium-disclaimer .disclaimer-bottom-bar {
            grid-row: 4;
            flex-direction: column;
            text-align: center;
            margin-top: 18px;
          }
          .premium-disclaimer .disclaimer-divider { margin: 26px 0 20px; }
        }
      `}</style>

      {/* Main Footer Disclaimer */}

      <footer className="premium-disclaimer">

        {/* Golden Top Border */}

        <div
          className="disclaimer-top-border"
          aria-hidden="true"
        ></div>

        <div className="disclaimer-container">

          {/* Main Content */}

          <div className="disclaimer-grid">

            {/* About Section */}

            <div className="disclaimer-card">

              <div className="disclaimer-card-header">

                <div className="disclaimer-icon">

                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />

                    <path d="M12 16v-4" />

                    <path d="M12 8h.01" />
                  </svg>

                </div>

                <h4 className="disclaimer-heading">
                  About This Website
                </h4>

              </div>

              <div className="disclaimer-card-line"></div>

              <p className="disclaimer-description">
                This platform is an independent online advertising and
                informational service. We do not own, manage, or control any
                individuals or services advertised on this website.
              </p>

            </div>

            {/* 18+ Disclaimer */}

            <div className="disclaimer-card disclaimer-age-card">

              <div className="disclaimer-card-header">

                <div
                  className="disclaimer-icon disclaimer-age-icon"
                  aria-hidden="true"
                >
                  18+
                </div>

                <h4 className="disclaimer-heading disclaimer-age-heading">
                  🔞 Adults Only (18+)
                </h4>

              </div>

              <div className="disclaimer-card-line"></div>

              <p className="disclaimer-description">
                This website is strictly intended for users who are
                <span className="disclaimer-age-highlight">
                  {" "}
                  18 years of age or older
                </span>
                . By accessing this site, you confirm that viewing adult-oriented
                content is legal in your location.
              </p>

              <p className="disclaimer-description disclaimer-age-warning">
                If you are under 18 or if such content is restricted in your area,
                please exit this website immediately.
              </p>

            </div>

            {/* Legal Notice */}

            <div className="disclaimer-card">

              <div className="disclaimer-card-header">

                <div className="disclaimer-icon">

                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3v18" />

                    <path d="M5 21h14" />

                    <path d="M5 6h14" />

                    <path d="M5 6l-3 7h6L5 6z" />

                    <path d="M19 6l-3 7h6L19 6z" />

                    <path d="M2 13a3 3 0 0 0 6 0" />

                    <path d="M16 13a3 3 0 0 0 6 0" />
                  </svg>

                </div>

                <h4 className="disclaimer-heading">
                  Legal Notice
                </h4>

              </div>

              <div className="disclaimer-card-line"></div>

              <p className="disclaimer-description">
                All content is provided for informational and advertising purposes
                only. Users are solely responsible for complying with applicable
                local laws and regulations.
              </p>

              <p className="disclaimer-description">
                By continuing to use this site, you acknowledge and agree to this
                disclaimer.
              </p>

            </div>

          </div>

          {/* Premium Golden Divider */}

          <div
            className="disclaimer-divider"
            aria-hidden="true"
          >
            <div className="disclaimer-divider-left"></div>

            <div className="disclaimer-diamond"></div>

            <div className="disclaimer-divider-right"></div>
          </div>

          {/* DMCA Protected Logo */}

          <div className="disclaimer-dmca">

            <a
              href="//www.dmca.com/Protection/Status.aspx?ID=d5ee5d9e-f815-4123-9d24-215a836aa535"
              title="DMCA.com Protection Status"
              target="_blank"
              rel="noopener noreferrer"
              className="disclaimer-dmca-link"
            >
              <img
                src="https://images.dmca.com/Badges/dmca-badge-w150-2x1-02.png?ID=d5ee5d9e-f815-4123-9d24-215a836aa535"
                alt="DMCA.com Protection Status"
                className="disclaimer-dmca-image"
              />
            </a>

            <script src="https://images.dmca.com/Badges/DMCABadgeHelper.min.js">
              {" "}
            </script>

          </div>

          {/* Bottom Bar */}

          <div className="disclaimer-bottom-bar">

            {/* Copyright */}

            <p className="disclaimer-copyright">
              © {new Date().getFullYear()}{" "}
              <span className="disclaimer-brand">
                4uescort
              </span>
              . All rights reserved.
            </p>

            {/* Adult Content Warning */}

            <p className="disclaimer-warning-badge">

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
                <path
                  d="M10.29 3.86L1.82 18a2 2 0 0 0
                  1.71 3h16.94a2 2 0 0 0
                  1.71-3L13.71 3.86a2 2 0 0
                  0-3.42 0z"
                />

                <path d="M12 9v4" />

                <path d="M12 17h.01" />
              </svg>

              <span>
                18+ Only • Adult Content Warning
              </span>

            </p>

          </div>

        </div>
      </footer>
    </>
  );
};

export default FooterDisclaimer;
