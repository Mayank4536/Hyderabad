// ==========================================
// IMPORT KEYWORD DATA
// ==========================================

import { topics } from "./keywordData.js";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

export const SITE_URL =
  "https://www.4uescort.in";

export const SITE_NAME =
  "4uescort";

// ==========================================
// EXISTING HYDERABAD LOCATIONS
// NO LOCATIONS CHANGED
// ==========================================

export const locations = [
  "Jubilee Hills",
  "Amberpet",
  "Hitech City",
  "Begumpet",
  "Hussain Sagar",
  "Kondapur",
  "Manikonda",
  "Gachibowli",
  "Charminar",
  "Musheerabad",
  "Miyapur",
  "Himayatnagar",
  "Kukatpally",
  "LB Nagar",
  "Mallampet",
  "Warangal Highway",
  "Bowrampet",
  "Shaikpet",
  "Secunderabad",
  "Kollur",
  "Narsapur",
  "Shahbaad",
  "Dhoolpet",
  "Jam Bagh",
].map((name) => ({

  name,

  slug: name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-"),

}));

// ==========================================
// MAIN WEBSITE ROUTES
// ==========================================

export const mainRoutes = [
  {
    name: "Home",
    path: "/",
  },

  {
    name: "All Profiles",
    path: "/all-profile",
  },

  {
    name: "Locations",
    path: "/locations",
  },

  {
    name: "About Us",
    path: "/about",
  },

  {
    name: "Frequently Asked Questions",
    path: "/faqs",
  },

  {
    name: "Privacy Policy",
    path: "/privacy-policy",
  },
];

// ==========================================
// AUTOMATIC LOCATION ROUTES
// ==========================================

export const locationRoutes = locations.map(
  ({ name, slug }) => ({

    name,

    path: `/locations/${slug}`,

  })
);

// ==========================================
// AUTOMATIC KEYWORD ROUTES
// ==========================================

export const keywordRoutes = topics.map(
  (topic) => ({

    name: topic.name,

    path: topic.path,

    description: topic.description,

  })
);

// ==========================================
// ALL WEBSITE ROUTES
// ==========================================

export const allRoutes = [
  ...mainRoutes,
  ...locationRoutes,
  ...keywordRoutes,
];

// ==========================================
// AUTOMATIC PAGE SEO DATA
// ==========================================

export const seoData = Object.fromEntries(

  allRoutes.map(
    ({ name, path, description }) => [

      path,

      {
        name,

        path,

        // Static HTML fallback

        heading: name,

        // Website title fallback

        title:
          path === "/"
            ? SITE_NAME
            : `${name} | ${SITE_NAME}`,

        // Keyword page description

        description: description || "",

        // Canonical URL

        canonical: `${SITE_URL}${path}`,
      },

    ]
  )
);

// ==========================================
// CLEAN PAGE PATH
// ==========================================

export const normalizePath = (
  pathname = "/"
) => {

  return (
    pathname
      .split("?")[0]
      .split("#")[0]
      .replace(/\/+$/, "") || "/"
  );

};

// ==========================================
// AUTOMATIC CANONICAL URL
// ==========================================

export const getCanonicalURL = (
  pathname
) => {

  const cleanPath =
    normalizePath(pathname);

  return `${SITE_URL}${cleanPath}`;

};

// ==========================================
// AUTOMATIC INTERNAL LINKS
// ==========================================

export const getInternalLinks = (
  pathname
) => {

  const route =
    normalizePath(pathname);

  const links = [];

  // ========================================
  // HOMEPAGE INTERNAL LINKS
  // ========================================

  if (route === "/") {

    // New keyword pages

    links.push(
      ...keywordRoutes.map(
        (topic) => [

          topic.path,

          topic.name,

        ]
      )
    );

    // Existing homepage location links

    links.push(

      [
        "/locations/jubilee-hills",
        "Jubilee Hills",
      ],

      [
        "/locations/kukatpally",
        "Kukatpally",
      ],

      [
        "/locations/gachibowli",
        "Gachibowli",
      ],

      [
        "/locations/hitech-city",
        "Hitech City",
      ],

      [
        "/locations/kondapur",
        "Kondapur",
      ],

      [
        "/locations/begumpet",
        "Begumpet",
      ]

    );
  }

  // ========================================
  // EXISTING ALL LOCATION LINKS
  // ========================================

  if (route === "/locations") {

    const sortedLocations =
      [...locations].sort(
        (a, b) =>
          a.name.localeCompare(
            b.name,
            "en"
          )
      );

    sortedLocations.forEach(
      ({ name, slug }) => {

        links.push([

          `/locations/${slug}`,

          name,

        ]);

      }
    );
  }

  // ========================================
  // RELATED KEYWORD INTERNAL LINKS
  // ========================================

  const isKeywordPage =
    keywordRoutes.some(
      (topic) => topic.path === route
    );

  if (isKeywordPage) {

    keywordRoutes.forEach(
      (topic) => {

        if (topic.path !== route) {

          links.push([
            topic.path,
            topic.name,
          ]);

        }

      }
    );

  }

  // ========================================
  // MAIN NAVIGATION LINKS
  // ========================================

  links.push(

    ["/", "Home"],

    ["/locations", "All Areas"],

    ["/all-profile", "Profiles"],

    ["/about", "About Us"],

    ["/faqs", "FAQs"],

    ["/privacy-policy", "Privacy Policy"]

  );

  // ========================================
  // REMOVE CURRENT PAGE LINK
  // ========================================

  const filteredLinks = links.filter(
    ([url]) => url !== route
  );

  // ========================================
  // REMOVE DUPLICATE LINKS
  // ========================================

  return Array.from(
    new Map(filteredLinks).entries()
  );

};

// ==========================================
// GET PAGE SEO INFORMATION
// ==========================================

export function getPageSEO(pathname) {

  const route =
    normalizePath(pathname);

  if (!Object.hasOwn(seoData, route)) {
    return null;
  }

  const page = seoData[route];

  return {

    ...page,

    canonical:
      getCanonicalURL(route),

    links:
      getInternalLinks(route),

  };

}

// ==========================================
// GET ALL SITEMAP URLS
// ==========================================

export const getSitemapURLs = () => {

  return allRoutes.map(
    ({ path }) => {

      return getCanonicalURL(path);

    }
  );

};

// ==========================================
// CHECK VALID PAGE
// ==========================================

export const isValidPage = (
  pathname
) => {

  const route =
    normalizePath(pathname);

  return Object.hasOwn(
    seoData,
    route
  );

};

// ==========================================
// TOTAL WEBSITE PAGES
// ==========================================

export const TOTAL_PAGES =
  allRoutes.length;

// ==========================================
// TOTAL KEYWORD PAGES
// ==========================================

export const TOTAL_KEYWORD_PAGES =
  keywordRoutes.length;

// ==========================================
// TOTAL LOCATION PAGES
// ==========================================

export const TOTAL_LOCATION_PAGES =
  locationRoutes.length;

// ==========================================
// DEFAULT EXPORT
// ==========================================

export default seoData;