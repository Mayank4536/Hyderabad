import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

import {
  seoData,
  SITE_URL,
  SITE_NAME,
  getPageSEO,
} from "./src/seo/seoData.js";

// ==========================================
// BUILD DIRECTORY
// ==========================================

const distDirectory = path.resolve("dist");

const indexPath = path.join(
  distDirectory,
  "index.html"
);

if (!fs.existsSync(indexPath)) {
  throw new Error(
    "dist/index.html not found. Run vite build first."
  );
}

// ==========================================
// ESCAPE HTML
// ==========================================

const escapeHTML = (value) => {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("'", "&#39;");
};

// ==========================================
// SAVE GENERATED FILES
// ==========================================

const saveFile = (fileName, content) => {
  const outputPath = path.join(
    distDirectory,
    fileName
  );

  fs.mkdirSync(path.dirname(outputPath), {
    recursive: true,
  });

  fs.writeFileSync(
    outputPath,
    content,
    "utf8"
  );
};

// ==========================================
// READ ORIGINAL VITE HTML
// ==========================================

const originalHTML = fs.readFileSync(
  indexPath,
  "utf8"
);

// ==========================================
// REMOVE OLD SEO METADATA
// ==========================================

const cleanHTML = originalHTML
  .replace(
    /<title\b[^>]*>[\s\S]*?<\/title>/gi,
    ""
  )
  .replace(
    /<(?:meta|link)\b[^>]*>/gi,
    (tag) => {
      const removeTag =
        /\s(?:name|property|rel)\s*=\s*["'](?:title|keywords|description|canonical|og:title|og:url|og:description|og:type|og:site_name|twitter:title|twitter:description|twitter:card)["']/i;

      return removeTag.test(tag) ? "" : tag;
    }
  )
  .replace(
    /<script\b[^>]*\bid=["']website-schema["'][^>]*>[\s\S]*?<\/script>/gi,
    ""
  );

// ==========================================
// VALIDATE REACT ROOT
// ==========================================

const rootPattern =
  /(<div\b[^>]*\sid\s*=\s*["']root["'][^>]*>)\s*<\/div>/i;

if (!rootPattern.test(cleanHTML)) {
  throw new Error(
    'Empty <div id="root"></div> not found.'
  );
}

if (!/<\/head>/i.test(cleanHTML)) {
  throw new Error(
    "Closing head tag not found."
  );
}

// ==========================================
// INSERT SEO HEAD CONTENT
// ==========================================

const insertHead = (content) => {
  return cleanHTML.replace(
    /<\/head>/i,
    () => `${content}\n</head>`
  );
};

// ==========================================
// WEBSITE STRUCTURED DATA
// ==========================================

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
};

const schemaJSON = JSON.stringify(
  websiteSchema
).replaceAll("<", "\\u003c");

// ==========================================
// GET ALL WEBSITE ROUTES
// ==========================================

const routes = Object.keys(seoData);

const sitemapURLs = [];

if (routes.length === 0) {
  throw new Error(
    "No SEO routes found in seoData.js"
  );
}

// ==========================================
// BROWSER CONFIGURATION
// WINDOWS AND VERCEL SUPPORT
// ==========================================

const launchBrowser = async () => {
  // Custom browser installation

  if (process.env.CHROME_PATH) {
    return chromium.launch({
      executablePath: process.env.CHROME_PATH,
      headless: true,
    });
  }

  // Vercel / Linux

  if (process.platform === "linux") {
    const { default: chrome } = await import(
      "@sparticuz/chromium"
    );

    return chromium.launch({
      args: chrome.args,
      executablePath: await chrome.executablePath(),
      headless: true,
    });
  }

  // Windows / macOS

  return chromium.launch({
    channel: "chrome",
    headless: true,
  });
};

// ==========================================
// AUTOMATIC REACT CONTENT EXTRACTION
// ==========================================

const extractReactPages = async () => {
  console.log("--------------------------------");
  console.log("Starting automatic SEO extraction");
  console.log("--------------------------------");

  const browser = await launchBrowser();

  const extractedPages = new Map();

  try {
    const browserPage = await browser.newPage({
      reducedMotion: "reduce",

      serviceWorkers: "block",

      viewport: {
        width: 1366,
        height: 900,
      },
    });

    // ======================================
    // BROWSER ERROR REPORT
    // ======================================

    browserPage.on("pageerror", (error) => {
      console.warn(
        "React page error:",
        error.message
      );
    });

    // ======================================
    // LOAD LOCAL VITE BUILD
    // ======================================

    await browserPage.route(
      "**/*",
      async (request) => {
        const req = request.request();

        const url = new URL(req.url());

        // Prevent external requests during build.

        if (
          url.origin !== "http://localhost:4173"
        ) {
          return request.abort();
        }

        // Serve React entry HTML.

        if (req.resourceType() === "document") {
          if (
            req.frame() !== browserPage.mainFrame()
          ) {
            return request.abort();
          }

          return request.fulfill({
            contentType: "text/html",
            body: originalHTML,
          });
        }

        // Serve built assets.

        const requestedFile = path.resolve(
          distDirectory,
          "." + decodeURIComponent(url.pathname)
        );

        if (
          !requestedFile.startsWith(
            distDirectory + path.sep
          )
        ) {
          return request.abort();
        }

        const fileInfo = fs.statSync(
          requestedFile,
          {
            throwIfNoEntry: false,
          }
        );

        if (!fileInfo?.isFile()) {
          return request.fulfill({
            status: 404,
            body: "",
          });
        }

        return request.fulfill({
          path: requestedFile,
        });
      }
    );

    // ======================================
    // READ INDIVIDUAL REACT PAGES
    // ======================================

    for (const route of routes) {
      console.log(`Reading page: ${route}`);

      await browserPage.goto(
        `http://localhost:4173${route}`,
        {
          waitUntil: "domcontentloaded",
          timeout: 15000,
        }
      );

      // ====================================
      // EXTRACT H1 AND DESCRIPTION
      // ====================================

      const result = await browserPage
        .waitForFunction(
          () => {
            const root =
              document.getElementById("root");

            if (!root) {
              return false;
            }

            // Clean unnecessary whitespace.

            const cleanText = (element) => {
              return element.textContent
                .replace(/\s+/g, " ")
                .trim();
            };

            // Check visible website content.

            const isVisible = (element) => {
              if (!element) {
                return false;
              }

              if (
                element.closest(
                  "nav, footer, aside, [hidden], [aria-hidden='true'], [role='dialog']"
                )
              ) {
                return false;
              }

              const style =
                window.getComputedStyle(element);

              return (
                style.display !== "none" &&
                style.visibility !== "hidden" &&
                element.getClientRects().length > 0
              );
            };

            // Find visible element.

            const findElement = (selector) => {
              return Array.from(
                root.querySelectorAll(selector)
              ).find(
                (element) =>
                  isVisible(element) &&
                  cleanText(element).length > 0
              );
            };

            // ==================================
            // AUTOMATIC H1 TITLE
            // ==================================

            const headingElement =
              findElement("h1[data-seo-title]") ||
              findElement("h1");

            if (!headingElement) {
              return false;
            }

            const heading =
              cleanText(headingElement);

            // ==================================
            // AUTOMATIC PAGE DESCRIPTION
            // ==================================

            let paragraph =
              findElement("[data-seo-description]");

            if (!paragraph) {
              const paragraphs = Array.from(
                root.querySelectorAll("p")
              );

              paragraph = paragraphs.find(
                (element) => {
                  if (!isVisible(element)) {
                    return false;
                  }

                  const text = cleanText(element);

                  if (text.length < 50) {
                    return false;
                  }

                  const position =
                    headingElement.compareDocumentPosition(
                      element
                    );

                  return Boolean(
                    position &
                      Node.DOCUMENT_POSITION_FOLLOWING
                  );
                }
              );
            }

            if (!paragraph) {
              return false;
            }

            // ==================================
            // FORMAT META DESCRIPTION
            // ==================================

            const fullDescription =
              cleanText(paragraph);

            let description = fullDescription;

            const maxLength = 160;

            if (
              fullDescription.length > maxLength
            ) {
              const shortened =
                fullDescription.slice(
                  0,
                  maxLength - 1
                );

              const lastSpace =
                shortened.lastIndexOf(" ");

              description =
                shortened
                  .slice(
                    0,
                    lastSpace > 0
                      ? lastSpace
                      : shortened.length
                  )
                  .replace(/[.,;:!?-]+$/, "") +
                "…";
            }

            return {
              heading,
              title: heading,
              description,
            };
          },

          undefined,

          {
            timeout: 8000,
          }
        )
        .catch((error) => {
          throw new Error(
            `SEO extraction failed for ${route}. ` +
              "Check the visible H1 and description paragraph. " +
              error.message
          );
        });

      // ====================================
      // VALIDATE CURRENT ROUTE
      // ====================================

      const currentURL = new URL(
        browserPage.url()
      );

      if (currentURL.pathname !== route) {
        throw new Error(
          `Unexpected redirect on ${route}`
        );
      }

      const extractedData =
        await result.jsonValue();

      await result.dispose();

      // ====================================
      // SAVE EXTRACTED SEO INFORMATION
      // ====================================

      extractedPages.set(
        route,
        extractedData
      );

      console.log(
        `Title extracted: ${extractedData.title}`
      );

      console.log(
        `Description extracted: ${extractedData.description}`
      );

      console.log(
        `SEO extraction successful: ${route}`
      );

      console.log("--------------------------------");
    }

    return extractedPages;

  } finally {
    await browser.close();
  }
};

// ==========================================
// START AUTOMATIC EXTRACTION
// ==========================================

const extractedPages =
  await extractReactPages();

// ==========================================
// PROFILE PAGE FALLBACK
// ==========================================

const profileHTML = insertHead(`
  <title>${escapeHTML(SITE_NAME)} | Profile</title>
`);

saveFile(
  "profile-shell.html",
  profileHTML
);

console.log(
  "Profile shell generated successfully"
);

// ==========================================
// GENERATE STATIC HTML PAGES
// ==========================================

for (const route of routes) {
  const page = getPageSEO(route);

  const extracted =
    extractedPages.get(route);

  if (!page || !extracted) {
    throw new Error(
      `Missing SEO information for ${route}`
    );
  }

  // ========================================
  // ACTUAL WEBSITE CONTENT
  // ========================================

  const title = escapeHTML(
    extracted.title
  );

  const heading = escapeHTML(
    extracted.heading
  );

  const description = escapeHTML(
    extracted.description
  );

  const canonical = escapeHTML(
    page.canonical
  );

  const siteName = escapeHTML(
    SITE_NAME
  );

  // ========================================
  // AUTOMATIC SEO META TAGS
  // ========================================

  const metaTags = `
    <!-- Primary SEO -->

    <title>${title}</title>

    <meta
      name="description"
      content="${description}"
    />

    <link
      rel="canonical"
      href="${canonical}"
    />

    <!-- Open Graph -->

    <meta
      property="og:title"
      content="${title}"
    />

    <meta
      property="og:description"
      content="${description}"
    />

    <meta
      property="og:url"
      content="${canonical}"
    />

    <meta
      property="og:type"
      content="website"
    />

    <meta
      property="og:site_name"
      content="${siteName}"
    />

    <!-- Twitter Cards -->

    <meta
      name="twitter:card"
      content="summary"
    />

    <meta
      name="twitter:title"
      content="${title}"
    />

    <meta
      name="twitter:description"
      content="${description}"
    />

    <!-- Website Structured Data -->

    ${
      route === "/"
        ? `
          <script
            id="website-schema"
            type="application/ld+json"
          >${schemaJSON}</script>
        `
        : ""
    }
  `;

  // ========================================
  // INTERNAL LINKS
  // ========================================

  const defaultLinks = [
    ["/", "Home"],
    ["/locations", "All Locations"],
    ["/all-profile", "Profiles"],
    ["/about", "About Us"],
    ["/faqs", "FAQs"],
    ["/privacy-policy", "Privacy Policy"],
  ];

  const pageLinks = Array.isArray(page.links)
    ? page.links
    : defaultLinks;

  const internalLinks = pageLinks
    .filter(([url]) => url !== route)
    .map(([url, label]) => {
      if (!Object.hasOwn(seoData, url)) {
        throw new Error(
          `Invalid internal link: ${url}`
        );
      }

      return `
        <a
          href="${escapeHTML(url)}"
          style="
            color: #e8c675;
            text-decoration: underline;
            text-underline-offset: 4px;
            padding: 6px;
          "
        >
          ${escapeHTML(label)}
        </a>
      `;
    })
    .join("\n");

  // ========================================
  // STATIC HTML CONTENT
  // ========================================

  const publicContent = `
    <main
      style="
        min-height: 100vh;
        background: #080808;
        color: #ffffff;
        padding: 40px 20px;
        font-family: Arial, sans-serif;
        box-sizing: border-box;
        line-height: 1.7;
      "
    >

      <section
        style="
          max-width: 900px;
          margin: 0 auto;
          text-align: center;
        "
      >

        <header>

          <div
            style="
              color: #d4af37;
              font-size: 24px;
              font-weight: bold;
              margin-bottom: 20px;
            "
          >
            ${siteName}
          </div>

          <h1
            style="
              color: #f5d890;
              font-size: clamp(24px, 5vw, 42px);
              font-weight: 700;
              line-height: 1.3;
              margin-bottom: 18px;
            "
          >
            ${heading}
          </h1>

          <p
            style="
              color: #dddddd;
              font-size: 16px;
              max-width: 750px;
              margin: 0 auto 24px;
            "
          >
            ${description}
          </p>

        </header>

        <nav
          aria-label="Directory navigation"
          style="
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-items: center;
            gap: 14px;
            margin-top: 30px;
          "
        >
          ${internalLinks}
        </nav>

      </section>

    </main>
  `;

  // ========================================
  // INSERT STATIC HTML INTO ROOT
  // ========================================

  const pageHTML = insertHead(metaTags)
    .replace(
      rootPattern,
      (_, openingTag) => {
        return `
          ${openingTag}
            ${publicContent}
          </div>
        `;
      }
    );

  // ========================================
  // OUTPUT FILE NAME
  // ========================================

  const fileName =
    route === "/"
      ? "index.html"
      : `${route.slice(1)}.html`;

  // ========================================
  // SAVE PAGE
  // ========================================

  saveFile(fileName, pageHTML);

  // ========================================
  // ADD SITEMAP URL
  // ========================================

  sitemapURLs.push(`
  <url>
    <loc>${canonical}</loc>
  </url>`);

  console.log(`Page generated: ${route}`);
}

// ==========================================
// GENERATE AUTOMATIC XML SITEMAP
// ==========================================

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapURLs.join("\n")}
</urlset>`;

// ==========================================
// SAVE SITEMAP
// ==========================================

saveFile(
  "sitemap.xml",
  sitemap
);

// ==========================================
// BUILD SUCCESS
// ==========================================

console.log("--------------------------------");

console.log("SEO pages generated successfully");

console.log(`Total pages: ${routes.length}`);

console.log("Automatic H1 extraction successful");

console.log("Automatic description extraction successful");

console.log("Static HTML generated successfully");

console.log("Canonical URLs generated successfully");

console.log("Internal links generated successfully");

console.log("Sitemap generated successfully");

console.log("--------------------------------");