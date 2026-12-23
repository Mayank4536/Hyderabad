// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

export const SITE_URL = "https://www.4uescort.in";

export const SITE_NAME = "4uescort";

// ==========================================
// HYDERABAD LOCATIONS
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
// ALL WEBSITE ROUTES
// ==========================================

export const allRoutes = [
  ...mainRoutes,
  ...locationRoutes,
];

// ==========================================
// AUTOMATIC PAGE DATA
// ==========================================

export const seoData = Object.fromEntries(
  allRoutes.map(({ name, path }) => [
    path,
    {
      name,

      path,

      // Static HTML fallback
      heading: name,

      title:
        path === "/"
          ? SITE_NAME
          : `${name} | ${SITE_NAME}`,

      // Actual description handled by SEOManager
      description: "",

      canonical: `${SITE_URL}${path}`,
    },
  ])
);

// ==========================================
// CLEAN PAGE PATH
// ==========================================

export const normalizePath = (pathname = "/") => {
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

export const getCanonicalURL = (pathname) => {
  const cleanPath = normalizePath(pathname);

  return `${SITE_URL}${cleanPath}`;
};

// ==========================================
// AUTOMATIC INTERNAL LINKS
// ==========================================

export const getInternalLinks = (pathname) => {
  const route = normalizePath(pathname);

  const links = [];

  // Homepage location links

  if (route === "/") {
    links.push(
      ["/locations/jubilee-hills", "Jubilee Hills"],
      ["/locations/kukatpally", "Kukatpally"],
      ["/locations/gachibowli", "Gachibowli"],
      ["/locations/hitech-city", "Hitech City"],
      ["/locations/kondapur", "Kondapur"],
      ["/locations/begumpet", "Begumpet"]
    );
  }

  // All location links

  if (route === "/locations") {
    const sortedLocations = [...locations].sort(
      (a, b) => a.name.localeCompare(b.name, "en")
    );

    sortedLocations.forEach(({ name, slug }) => {
      links.push([
        `/locations/${slug}`,
        name,
      ]);
    });
  }

  // Main navigation links

  links.push(
    ["/", "Home"],
    ["/locations", "All Areas"],
    ["/all-profile", "Profiles"],
    ["/about", "About Us"],
    ["/faqs", "FAQs"],
    ["/privacy-policy", "Privacy Policy"]
  );

  // Remove current page link

  const filteredLinks = links.filter(
    ([url]) => url !== route
  );

  // Remove duplicate links

  return Array.from(
    new Map(filteredLinks).entries()
  );
};

// ==========================================
// GET PAGE SEO
// ==========================================

export function getPageSEO(pathname) {
  const route = normalizePath(pathname);

  if (!Object.hasOwn(seoData, route)) {
    return null;
  }

  const page = seoData[route];

  return {
    ...page,

    canonical: getCanonicalURL(route),

    links: getInternalLinks(route),
  };
}

// ==========================================
// GET ALL SITEMAP URLS
// ==========================================

export const getSitemapURLs = () => {
  return allRoutes.map(({ path }) => {
    return getCanonicalURL(path);
  });
};

// ==========================================
// CHECK VALID PAGE
// ==========================================

export const isValidPage = (pathname) => {
  const route = normalizePath(pathname);

  return Object.hasOwn(seoData, route);
};

// ==========================================
// TOTAL SEO PAGES
// ==========================================

export const TOTAL_PAGES = allRoutes.length;

// ==========================================
// DEFAULT EXPORT
// ==========================================

export default seoData;