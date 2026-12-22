import fs from "node:fs";
import path from "node:path";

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
// VALIDATE REACT ROOT ELEMENT
// ==========================================

const rootPattern =
  /(<div\b[^>]*\sid\s*=\s*["']root["'][^>]*>)\s*<\/div>/i;

if (!rootPattern.test(cleanHTML)) {
  throw new Error(
    'Empty <div id="root"></div> not found in index.html.'
  );
}

if (!/<\/head>/i.test(cleanHTML)) {
  throw new Error(
    "Closing head tag not found in index.html."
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
// PROFILE PAGE FALLBACK
// ==========================================

const profileHTML = insertHead(`
  <title>${escapeHTML(SITE_NAME)} | Profile</title>
`);

saveFile(
  "profile-shell.html",
  profileHTML
);

console.log("Profile shell generated successfully");

// ==========================================
// GET ALL SEO ROUTES
// ==========================================

const routes = Object.keys(seoData);

const sitemapURLs = [];

if (routes.length === 0) {
  throw new Error(
    "No SEO routes found in seoData.js"
  );
}

console.log("--------------------------------");
console.log("Starting SEO page generation");
console.log("--------------------------------");

// ==========================================
// GENERATE INDIVIDUAL HTML PAGES
// ==========================================

for (const route of routes) {
  const page = getPageSEO(route);

  if (!page) {
    throw new Error(
      `SEO information missing for ${route}`
    );
  }

  // ========================================
  // PAGE SEO INFORMATION
  // ========================================

  const title = escapeHTML(page.title);

  const description = escapeHTML(
    page.description
  );

  const canonical = escapeHTML(
    page.canonical
  );

  const heading = escapeHTML(
    page.heading || page.title.split("|")[0].trim()
  );

  const siteName = escapeHTML(SITE_NAME);

  // ========================================
  // SEO META TAGS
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
  // INTERNAL NAVIGATION LINKS
  // ========================================

  const defaultLinks = [
    ["/", "Home"],
    ["/locations", "All Locations"],
    ["/all-profile", "Profiles"],
    ["/about", "About"],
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
  // STATIC PUBLIC HTML CONTENT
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

        <!-- Age Restriction Notice -->

        <section
          style="
            padding: 20px;
            margin: 24px auto;
            border: 1px solid #645325;
            border-radius: 16px;
            background: #141414;
          "
        >

          <h2
            style="
              color: #e8c675;
              font-size: 20px;
              margin-bottom: 10px;
            "
          >
            Age Verification Required
          </h2>

          <p
            style="
              color: #cccccc;
              font-size: 14px;
            "
          >
            This website is restricted to adults aged
            18 years and above. Age confirmation is
            required to access restricted content.
          </p>

          <noscript>
            <p>
              Please enable JavaScript to complete
              age verification.
            </p>
          </noscript>

        </section>

        <!-- Public Directory Navigation -->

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
  // INSERT STATIC HTML INTO REACT ROOT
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
  // GENERATE OUTPUT FILE NAME
  // ========================================

  const fileName =
    route === "/"
      ? "index.html"
      : `${route.slice(1)}.html`;

  // ========================================
  // SAVE INDIVIDUAL HTML PAGE
  // ========================================

  saveFile(fileName, pageHTML);

  // ========================================
  // ADD URL TO SITEMAP
  // ========================================

  sitemapURLs.push(`
  <url>
    <loc>${canonical}</loc>
  </url>`);

  console.log(`Page generated: ${route}`);
}

// ==========================================
// GENERATE XML SITEMAP
// ==========================================

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapURLs.join("\n")}
</urlset>`;

// ==========================================
// SAVE SITEMAP
// ==========================================

saveFile("sitemap.xml", sitemap);

// ==========================================
// SUCCESS MESSAGE
// ==========================================

console.log("--------------------------------");

console.log("SEO pages generated successfully");

console.log(`Total pages: ${routes.length}`);

console.log("Static HTML generated successfully");

console.log("Canonical URLs generated successfully");

console.log("Internal links generated successfully");

console.log("Sitemap generated successfully");

console.log("--------------------------------");