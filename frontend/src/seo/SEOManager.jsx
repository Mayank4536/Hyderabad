import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

import {
  getPageSEO,
  SITE_NAME,
  SITE_URL,
} from "./seoData.js";

const SEOManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getPageSEO(pathname);

    // Update or remove meta tags
    const updateMeta = (attribute, name, content) => {
      let element = document.head.querySelector(
        `meta[${attribute}="${name}"]`
      );

      if (!content) {
        element?.remove();
        return;
      }

      if (!element) {
        element = document.createElement("meta");

        element.setAttribute(attribute, name);

        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    // Update Page Title
    document.title = seo?.title || SITE_NAME;

    // Meta Description
    updateMeta(
      "name",
      "description",
      seo?.description
    );

    // Open Graph Tags
    updateMeta(
      "property",
      "og:title",
      seo?.title
    );

    updateMeta(
      "property",
      "og:description",
      seo?.description
    );

    updateMeta(
      "property",
      "og:url",
      seo?.canonical
    );

    updateMeta(
      "property",
      "og:type",
      "website"
    );

    updateMeta(
      "property",
      "og:site_name",
      SITE_NAME
    );

    // Twitter Meta Tags
    updateMeta(
      "name",
      "twitter:card",
      "summary"
    );

    updateMeta(
      "name",
      "twitter:title",
      seo?.title
    );

    updateMeta(
      "name",
      "twitter:description",
      seo?.description
    );

    // Canonical URL
    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (seo) {
      if (!canonical) {
        canonical = document.createElement("link");

        canonical.setAttribute("rel", "canonical");

        document.head.appendChild(canonical);
      }

      canonical.setAttribute("href", seo.canonical);
    } else {
      canonical?.remove();
    }

    // Website Structured Data
    let schema = document.getElementById(
      "website-schema"
    );

    if (pathname === "/") {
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
    } else {
      schema?.remove();
    }
  }, [pathname]);

  return null;
};

export default SEOManager;