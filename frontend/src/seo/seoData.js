export const SITE_URL = "https://www.4uescort.in";

export const SITE_NAME = "4uescort";

// ==========================================
// HYDERABAD LOCATIONS
// ==========================================

export const locations = [
  {
    name: "Jubilee Hills",
    slug: "jubilee-hills",
  },
  {
    name: "Amberpet",
    slug: "amberpet",
  },
  {
    name: "Hitech City",
    slug: "hitech-city",
  },
  {
    name: "Begumpet",
    slug: "begumpet",
  },
  {
    name: "Hussain Sagar",
    slug: "hussain-sagar",
  },
  {
    name: "Kondapur",
    slug: "kondapur",
  },
  {
    name: "Manikonda",
    slug: "manikonda",
  },
  {
    name: "Gachibowli",
    slug: "gachibowli",
  },
  {
    name: "Charminar",
    slug: "charminar",
  },
  {
    name: "Musheerabad",
    slug: "musheerabad",
  },
  {
    name: "Miyapur",
    slug: "miyapur",
  },
  {
    name: "Himayatnagar",
    slug: "himayatnagar",
  },
  {
    name: "Kukatpally",
    slug: "kukatpally",
  },
  {
    name: "LB Nagar",
    slug: "lb-nagar",
  },
  {
    name: "Mallampet",
    slug: "mallampet",
  },
  {
    name: "Warangal Highway",
    slug: "warangal-highway",
  },
  {
    name: "Bowrampet",
    slug: "bowrampet",
  },
  {
    name: "Shaikpet",
    slug: "shaikpet",
  },
  {
    name: "Secunderabad",
    slug: "secunderabad",
  },

  // ========================================
  // NEW LOCATION PAGES
  // ========================================

  {
    name: "Kollur",
    slug: "kollur",
  },
  {
    name: "Narsapur",
    slug: "narsapur",
  },
  {
    name: "Shahbaad",
    slug: "shahbaad",
  },
  {
    name: "Dhoolpet",
    slug: "dhoolpet",
  },
  {
    name: "Jam Bagh",
    slug: "jam-bagh",
  },
];

// ==========================================
// MAIN WEBSITE SEO
// ==========================================

export const seoData = {
  "/": {
    title: "Hyderabad Directory | 4uescort",

    description:
      "Explore the 4uescort Hyderabad directory, browse location information, read profile descriptions and find answers to frequently asked questions.",
  },

  "/all-profile": {
    title: "All Profiles in Hyderabad | 4uescort",

    description:
      "Browse the Hyderabad profile directory on 4uescort. Explore available categories and individual profile information.",
  },

  "/locations": {
    title: "Hyderabad Locations & Area Directory | 4uescort",

    description:
      "Explore Hyderabad neighbourhoods including Jubilee Hills, Gachibowli, Kondapur, Kukatpally, Begumpet and other local areas.",
  },

  "/about": {
    title: "About Us | 4uescort Hyderabad",

    description:
      "Learn about 4uescort, our website, platform information and approach to user privacy.",
  },

  "/faqs": {
    title: "Frequently Asked Questions | 4uescort",

    description:
      "Find answers to frequently asked questions about the 4uescort website, profile listings, privacy and general information.",
  },

  "/privacy-policy": {
    title: "Privacy Policy | 4uescort",

    description:
      "Read the 4uescort privacy policy, including information about cookies, personal data, confidentiality and user rights.",
  },
};

// ==========================================
// AUTOMATIC LOCATION SEO
// ==========================================

locations.forEach((location) => {
  const path = `/locations/${location.slug}`;

  seoData[path] = {
    title: `${location.name}, Hyderabad | Area Directory | 4uescort`,

    description:
      `Explore the ${location.name} area page on 4uescort. ` +
      `Find local information, directory listings and related ` +
      `Hyderabad neighbourhoods.`,
  };
});

// ==========================================
// GET PAGE SEO INFORMATION
// ==========================================

export const getPageSEO = (pathname) => {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";

  const page = seoData[cleanPath];

  if (!page) {
    return null;
  }

  return {
    ...page,
    canonical: `${SITE_URL}${cleanPath}`,
  };
};

export default seoData;