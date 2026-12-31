import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

import { SITE_URL, SITE_NAME } from "../seo/seoData.js";
// ==========================================
// CLEAN TEXT
// ==========================================

const cleanText = (text = "") => {
  return text.replace(/\s+/g, " ").trim();
};

// ==========================================
// FORMAT DESCRIPTION
// ==========================================

const formatDescription = (text, maxLength = 160) => {
  const cleanedText = cleanText(text);

  if (cleanedText.length <= maxLength) {
    return cleanedText;
  }

  const shortened = cleanedText.slice(0, maxLength - 1);

  const lastSpace = shortened.lastIndexOf(" ");

  return (
    shortened
      .slice(0, lastSpace > 0 ? lastSpace : shortened.length)
      .replace(/[.,;:!?-]+$/, "") + "…"
  );
};

// ==========================================
// CHECK PUBLIC CONTENT ELEMENT
// ==========================================

const isPageContent = (element) => {
  if (!element) return false;

  if (
    element.closest(
      "nav, footer, aside, [hidden], [aria-hidden='true'], [role='dialog']",
    )
  ) {
    return false;
  }

  const style = window.getComputedStyle(element);

  return (
    style.display !== "none" &&
    style.visibility !== "hidden" &&
    element.getClientRects().length > 0
  );
};

// ==========================================
// GET ACTUAL PAGE H1
// ==========================================

const getPageHeading = (root) => {
  const headings = Array.from(root.querySelectorAll("h1"));

  const selectedHeading =
    headings.find(
      (element) =>
        element.hasAttribute("data-seo-title") && isPageContent(element),
    ) ||
    headings.find(
      (element) =>
        isPageContent(element) && cleanText(element.textContent).length > 0,
    );

  return selectedHeading || null;
};

// ==========================================
// GET ACTUAL PAGE DESCRIPTION
// ==========================================

const getPageDescription = (root, heading) => {
  // Prefer an explicitly marked paragraph.

  const selectedParagraph = Array.from(
    root.querySelectorAll("[data-seo-description]"),
  ).find(
    (element) =>
      isPageContent(element) && cleanText(element.textContent).length > 0,
  );

  if (selectedParagraph) {
    return formatDescription(selectedParagraph.textContent);
  }

  // Find a meaningful paragraph after H1.

  const paragraphs = Array.from(root.querySelectorAll("p"));

  const paragraph = paragraphs.find((element) => {
    if (!isPageContent(element)) {
      return false;
    }

    const text = cleanText(element.textContent);

    if (text.length < 50) {
      return false;
    }

    if (heading) {
      const position = heading.compareDocumentPosition(element);

      return Boolean(position & Node.DOCUMENT_POSITION_FOLLOWING);
    }

    return true;
  });

  if (!paragraph) {
    return "";
  }

  return formatDescription(paragraph.textContent);
};

// ==========================================
// UPDATE META TAGS
// ==========================================

const updateMetaTag = (attribute, key, content) => {
  const selector = `meta[${attribute}="${key}"]`;

  const existingTags = Array.from(document.head.querySelectorAll(selector));

  let metaTag = existingTags.shift();

  // Remove duplicate tags.

  existingTags.forEach((tag) => {
    tag.remove();
  });

  if (!content) {
    metaTag?.remove();
    return;
  }

  if (!metaTag) {
    metaTag = document.createElement("meta");

    metaTag.setAttribute(attribute, key);

    document.head.appendChild(metaTag);
  }

  if (metaTag.getAttribute("content") !== content) {
    metaTag.setAttribute("content", content);
  }
};

// ==========================================
// UPDATE CANONICAL URL
// ==========================================

const updateCanonical = (url) => {
  const canonicalTags = Array.from(
    document.head.querySelectorAll('link[rel="canonical"]'),
  );

  let canonical = canonicalTags.shift();

  canonicalTags.forEach((tag) => {
    tag.remove();
  });

  if (!canonical) {
    canonical = document.createElement("link");

    canonical.setAttribute("rel", "canonical");

    document.head.appendChild(canonical);
  }

  canonical.setAttribute("href", url);
};

// ==========================================
// UPDATE PAGE TITLE
// ==========================================

const updatePageTitle = (title) => {
  const titleTags = Array.from(document.head.querySelectorAll("title"));

  titleTags.slice(1).forEach((tag) => {
    tag.remove();
  });

  if (document.title !== title) {
    document.title = title;
  }
};

// ==========================================
// AUTOMATIC WEBSITE SEO MANAGER
// ==========================================

const SEOManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const root = document.getElementById("root");

    if (!root) {
      return;
    }

    // ======================================
    // CLEAN CURRENT URL
    // ======================================

    const cleanPath = pathname.replace(/\/+$/, "") || "/";

    const canonicalURL = `${SITE_URL}${cleanPath}`;

    // ======================================
    // GENERATE AUTOMATIC SEO
    // ======================================

    const updateSEO = () => {
      const headingElement = getPageHeading(root);

      const heading = headingElement
        ? cleanText(headingElement.textContent)
        : "";

      const isHomepage = cleanPath === "/";

      const title = isHomepage
        ? `Hyderabad Call Girls & Escort Service | ${SITE_NAME}`
        : heading || SITE_NAME;

      const description = isHomepage
        ? "Explore 4uescort Hyderabad profiles, browse local areas, view profile information, and read our privacy and safety guidelines."
        : getPageDescription(root, headingElement);

      // ====================================
      // WEBSITE TITLE FROM H1
      // ====================================

      updatePageTitle(title);

      // ====================================
      // META DESCRIPTION FROM PAGE CONTENT
      // ====================================

      updateMetaTag("name", "description", description);

      // ====================================
      // CANONICAL URL
      // ====================================

      updateCanonical(canonicalURL);

      // ====================================
      // OPEN GRAPH SEO
      // ====================================

      updateMetaTag("property", "og:title", title);

      updateMetaTag("property", "og:description", description);

      updateMetaTag("property", "og:url", canonicalURL);

      updateMetaTag("property", "og:type", "website");

      updateMetaTag("property", "og:site_name", SITE_NAME);

      // ====================================
      // TWITTER SEO
      // ====================================

      updateMetaTag("name", "twitter:card", "summary");

      updateMetaTag("name", "twitter:title", title);

      updateMetaTag("name", "twitter:description", description);

      // ====================================
      // REMOVE STALE HOMEPAGE SCHEMA
      // ====================================

      if (cleanPath !== "/") {
        document.getElementById("website-schema")?.remove();
      }

      // ====================================
      // HOMEPAGE WEBSITE SCHEMA
      // ====================================

      if (cleanPath === "/") {
        let schema = document.getElementById("website-schema");

        if (!schema) {
          schema = document.createElement("script");

          schema.id = "website-schema";
          schema.type = "application/ld+json";

          document.head.appendChild(schema);
        }

        schema.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: `${SITE_URL}/`,
        });
      }
    };

    // ======================================
    // INITIAL SEO UPDATE
    // ======================================

    updateSEO();

    // ======================================
    // HANDLE DELAYED REACT CONTENT
    // ======================================

    let frameId = null;

    const observer = new MutationObserver(() => {
      if (frameId !== null) {
        return;
      }

      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        updateSEO();
      });
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    // Stop observing after initial rendering.

    const observerTimer = window.setTimeout(() => {
      observer.disconnect();
    }, 5000);

    // ======================================
    // CLEANUP
    // ======================================

    return () => {
      observer.disconnect();

      window.clearTimeout(observerTimer);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [pathname]);

  return null;
};

export default SEOManager;
