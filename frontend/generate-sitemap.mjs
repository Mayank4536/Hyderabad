import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

import {
  seoData,
  SITE_NAME,
} from "./src/seo/seoData.js";

// ==========================================
// BUILD DIRECTORY
// ==========================================

const dist = path.resolve("dist");

const origin = "http://localhost:4173";

const routes = Object.keys(seoData);

const indexPath = path.join(
  dist,
  "index.html"
);

// ==========================================
// CHECK BUILD FILE
// ==========================================

if (!fs.existsSync(indexPath)) {
  throw new Error(
    "dist/index.html not found. Please run npm run build."
  );
}

// ==========================================
// ORIGINAL REACT ROOT
// ==========================================

const root =
  /(<div\b[^>]*\sid=["']root["'][^>]*>)\s*<\/div>/i;

// ==========================================
// READ ORIGINAL VITE HTML
// ==========================================

const originalHTML = fs.readFileSync(
  indexPath,
  "utf8"
);

// ==========================================
// CLEAN EXISTING SEO META TAGS
// ==========================================

const template = originalHTML

  // Remove existing title

  .replace(
    /<title\b[^>]*>[\s\S]*?<\/title>/gi,
    ""
  )

  // Remove existing SEO meta tags

  .replace(
    /<(?:meta|link)\b[^>]*>/gi,
    (tag) => {
      const removeTag =
        /\s(?:name|property|rel)\s*=\s*["'](?:title|keywords|description|canonical|og:title|og:url|og:description|og:type|og:site_name|twitter:title|twitter:description|twitter:card)["']/i;

      return removeTag.test(tag)
        ? ""
        : tag;
    }
  )

  // Remove old website schema

  .replace(
    /<script\b[^>]*\bid=["']website-schema["'][^>]*>[\s\S]*?<\/script>/gi,
    ""
  );

// ==========================================
// CHECK REACT ROOT
// ==========================================

if (!root.test(template)) {
  throw new Error(
    "Empty React root not found. Run a fresh npm run build."
  );
}

// ==========================================
// SAVE GENERATED FILE
// ==========================================

function save(file, html) {
  const destination = path.resolve(
    dist,
    file
  );

  if (!destination.startsWith(dist + path.sep)) {
    throw new Error(
      `Invalid output path: ${file}`
    );
  }

  fs.mkdirSync(
    path.dirname(destination),
    {
      recursive: true,
    }
  );

  fs.writeFileSync(
    destination,
    html,
    "utf8"
  );
}

// ==========================================
// CHROMIUM BROWSER
// WINDOWS + VERCEL + LINUX
// ==========================================

async function launchBrowser() {

  // Custom Chrome path

  if (process.env.CHROME_PATH) {
    return chromium.launch({
      executablePath: process.env.CHROME_PATH,
      headless: true,
    });
  }

  // Windows / macOS

  if (process.platform !== "linux") {
    return chromium.launch({
      channel: "chrome",
      headless: true,
    });
  }

  // Vercel / Linux

  const {
    default: chrome,
  } = await import("@sparticuz/chromium");

  return chromium.launch({
    args: chrome.args,

    executablePath:
      await chrome.executablePath(),

    headless: true,
  });
}

// ==========================================
// START AUTOMATIC WEBSITE PRERENDERING
// ==========================================

console.log("--------------------------------");

console.log(
  "Starting automatic React prerendering"
);

console.log(
  `Total registered pages: ${routes.length}`
);

console.log("--------------------------------");

// ==========================================
// LAUNCH BROWSER
// ==========================================

const browser = await launchBrowser();

const sitemapURLs = [];

// ==========================================
// GENERATE ORIGINAL WEBSITE HTML
// ==========================================

try {
  const page = await browser.newPage({

    serviceWorkers: "block",

    reducedMotion: "reduce",

    viewport: {
      width: 1366,
      height: 900,
    },

  });

  // ========================================
  // REPORT REACT ERRORS
  // ========================================

  page.on("pageerror", (error) => {
    console.warn(
      "React page error:",
      error.message
    );
  });

  // ========================================
  // LOAD LOCAL BUILD ASSETS
  // ========================================

  await page.route(
    "**/*",
    (request) => {

      const req = request.request();

      const url = new URL(req.url());

      // Block external requests during build

      if (url.origin !== origin) {
        return request.abort();
      }

      // Serve original React entry HTML

      if (req.resourceType() === "document") {

        if (req.frame() !== page.mainFrame()) {
          return request.abort();
        }

        return request.fulfill({
          contentType: "text/html",

          body: template,
        });
      }

      // ====================================
      // LOAD VITE ASSETS
      // ====================================

      const requestedFile = path.resolve(
        dist,
        "." + decodeURIComponent(url.pathname)
      );

      // Prevent invalid file paths

      if (
        !requestedFile.startsWith(
          dist + path.sep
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

      // Missing asset

      if (!fileInfo?.isFile()) {
        return request.fulfill({
          status: 404,
          body: "",
        });
      }

      // Serve CSS, JS, SVG and images

      return request.fulfill({
        path: requestedFile,
      });
    }
  );

  // ========================================
  // GENERATE EVERY WEBSITE PAGE
  // ========================================

  for (const route of routes) {

    console.log("--------------------------------");

    console.log(
      `Rendering page: ${route}`
    );

    const canonical =
      seoData[route].canonical;

    // ======================================
    // OPEN ORIGINAL REACT PAGE
    // ======================================

    await page.goto(
      origin + route,
      {
        waitUntil: "domcontentloaded",
        timeout: 30000,
      }
    );

    // ======================================
    // WAIT FOR REACT AND SEO MANAGER
    // ======================================

    await page.waitForFunction(

      (expectedCanonical) => {

        const heading =
          document.querySelector("#root h1");

        const description =
          document.querySelector(
            'meta[name="description"]'
          );

        const canonicalTag =
          document.querySelector(
            'link[rel="canonical"]'
          );

        return (

          heading?.textContent.trim() &&

          canonicalTag?.href ===
            expectedCanonical &&

          description?.content.trim() &&

          document.title.trim()

        );
      },

      canonical,

      {
        timeout: 15000,
      }
    );

    // ======================================
    // EXTRACT ACTUAL WEBSITE DESIGN
    // ======================================

    const renderedData = await page.evaluate(
      () => {

        const rootElement =
          document.getElementById("root");

        if (!rootElement) {
          throw new Error(
            "React root element not found."
          );
        }

        // ==================================
        // CLONE ORIGINAL REACT HTML
        // ==================================

        const copy =
          rootElement.cloneNode(true);

        // Remove scripts inside React content.
        // Original Vite scripts remain untouched.

        copy
          .querySelectorAll("script")
          .forEach((element) => {
            element.remove();
          });

        // ==================================
        // REMOVE IDENTICAL DUPLICATE CSS
        // ==================================

        const seenStyles = new Set();

        const styleElements = [
          ...copy.querySelectorAll("style"),
        ].reverse();

        for (const style of styleElements) {

          const styleHTML = style.outerHTML;

          if (seenStyles.has(styleHTML)) {
            style.remove();
          } else {
            seenStyles.add(styleHTML);
          }
        }

        // ==================================
        // COLLECT AUTOMATIC SEO TAGS
        // ==================================

        const seoTags =
          document.head.querySelectorAll(

            [
              "title",

              'meta[name="description"]',

              'link[rel="canonical"]',

              'meta[property^="og:"]',

              'meta[name^="twitter:"]',

              "script#website-schema",

            ].join(",")

          );

        // ==================================
        // RETURN ACTUAL WEBSITE HTML
        // ==================================

        return {

          body: copy.innerHTML,

          head: Array.from(
            seoTags,
            (tag) => tag.outerHTML
          ).join("\n"),

          title: document.title,

          description:
            document.querySelector(
              'meta[name="description"]'
            )?.content || "",

          canonical:
            document.querySelector(
              'link[rel="canonical"]'
            )?.href || "",

        };
      }
    );

    // ======================================
    // CHECK GENERATED HTML
    // ======================================

    if (!renderedData.body.trim()) {
      throw new Error(
        `Empty React HTML generated for ${route}`
      );
    }

    // ======================================
    // INSERT SEO TAGS INTO HEAD
    // ======================================

    const htmlWithSEO = template.replace(
      "</head>",

      () =>
        renderedData.head +
        "\n</head>"
    );

    // ======================================
    // INSERT ORIGINAL WEBSITE INTO ROOT
    // ======================================

    const finalHTML = htmlWithSEO.replace(
      root,

      (_, openingTag) => {

        return (

          openingTag +

          renderedData.body +

          "</div>"

        );
      }
    );

    // ======================================
    // AUTOMATIC OUTPUT FILE NAME
    // ======================================

    const fileName =
      route === "/"
        ? "index.html"
        : route.slice(1) + ".html";

    // ======================================
    // SAVE FULL WEBSITE PAGE
    // ======================================

    save(
      fileName,
      finalHTML
    );

    // ======================================
    // ADD CANONICAL TO SITEMAP
    // ======================================

    sitemapURLs.push(
      canonical.replaceAll("&", "&amp;")
    );

    // ======================================
    // SUCCESS REPORT
    // ======================================

    console.log(
      `Title extracted: ${renderedData.title}`
    );

    console.log(
      `Description extracted: ${renderedData.description}`
    );

    console.log(
      `Canonical URL: ${renderedData.canonical}`
    );

    console.log(
      `Original website HTML generated: ${route}`
    );

  }

} finally {

  // ========================================
  // CLOSE BROWSER
  // ========================================

  await browser.close();

}

// ==========================================
// DYNAMIC PROFILE PAGE SUPPORT
// ==========================================

const profileHTML = template.replace(
  "</head>",

  () => `
    <title>${SITE_NAME} | Profile</title>
  </head>
  `
);

save(
  "profile-shell.html",
  profileHTML
);

console.log("--------------------------------");

console.log(
  "Profile shell generated successfully"
);

// ==========================================
// AUTOMATIC XML SITEMAP GENERATION
// ==========================================

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>

<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

${sitemapURLs
  .map(
    (url) => `  <url>
    <loc>${url}</loc>
  </url>`
  )
  .join("\n\n")}

</urlset>
`;

// ==========================================
// SAVE SITEMAP
// ==========================================

save(
  "sitemap.xml",
  sitemap
);

// ==========================================
// FINAL BUILD REPORT
// ==========================================

console.log("--------------------------------");

console.log(
  "Website prerendering completed successfully"
);

console.log(
  `Total pages: ${routes.length}`
);

console.log(
  "Original React HTML generated successfully"
);

console.log(
  "Automatic H1 detection successful"
);

console.log(
  "Automatic description extraction successful"
);

console.log(
  "Canonical URLs generated successfully"
);

console.log(
  "Original website design preserved"
);

console.log(
  "Sitemap generated successfully"
);

console.log("--------------------------------");