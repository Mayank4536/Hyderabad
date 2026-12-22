import fs from "node:fs";
import path from "node:path";

import {
  seoData,
  SITE_URL,
  SITE_NAME,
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
// READ ORIGINAL HTML
// ==========================================

const originalHTML = fs.readFileSync(
  indexPath,
  "utf8"
);

// Remove old SEO metadata
const cleanHTML = originalHTML
  .replace(
    /<title\b[^>]*>[\s\S]*?<\/title>/gi,
    ""
  )
  .replace(
    /<(?:meta|link)\b[^>]*>/gi,
    (tag) => {
      const removeTag =
        /\b(?:name|property|rel)\s*=\s*["'](?:title|keywords|description|canonical|og:title|og:url|og:description|og:type|og:site_name|twitter:title|twitter:description|twitter:card)["']/i;

      return removeTag.test(tag) ? "" : tag;
    }
  );

// ==========================================
// ESCAPE HTML
// ==========================================

const escapeHTML = (value) => {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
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

// ==========================================
// PROFILE PAGE FALLBACK
// ==========================================

const profileHTML = cleanHTML.replace(
  "</head>",
  `
    <title>${SITE_NAME} | Profile</title>
  </head>`
);

fs.writeFileSync(
  path.join(distDirectory, "profile-shell.html"),
  profileHTML,
  "utf8"
);

// ==========================================
// GENERATE INDIVIDUAL HTML PAGES
// ==========================================

const routes = Object.entries(seoData);

for (const [route, seo] of routes) {
  const canonical = `${SITE_URL}${route}`;

  const title = escapeHTML(seo.title);

  const description = escapeHTML(
    seo.description
  );

  const metaTags = `
    <title>${title}</title>

    <meta
      name="description"
      content="${description}"
    />

    <link
      rel="canonical"
      href="${canonical}"
    />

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
      content="${SITE_NAME}"
    />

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

    ${
      route === "/"
        ? `
          <script
            id="website-schema"
            type="application/ld+json"
          >
            ${JSON.stringify(websiteSchema)}
          </script>
        `
        : ""
    }
  `;

  const pageHTML = cleanHTML.replace(
    "</head>",
    `${metaTags}\n</head>`
  );

  const fileName =
    route === "/"
      ? "index.html"
      : `${route.slice(1)}.html`;

  const outputPath = path.join(
    distDirectory,
    fileName
  );

  fs.mkdirSync(path.dirname(outputPath), {
    recursive: true,
  });

  fs.writeFileSync(
    outputPath,
    pageHTML,
    "utf8"
  );

  console.log(`Page generated: ${route}`);
}

// ==========================================
// AUTOMATIC SITEMAP GENERATION
// ==========================================

const sitemapURLs = routes
  .map(([route]) => {
    return `
  <url>
    <loc>${escapeHTML(SITE_URL + route)}</loc>
  </url>`;
  })
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapURLs}
</urlset>`;

fs.writeFileSync(
  path.join(distDirectory, "sitemap.xml"),
  sitemap,
  "utf8"
);

// ==========================================
// SUCCESS MESSAGE
// ==========================================

console.log("--------------------------------");

console.log("SEO pages generated successfully");

console.log(`Total pages: ${routes.length}`);

console.log("Sitemap generated successfully");

console.log("--------------------------------");