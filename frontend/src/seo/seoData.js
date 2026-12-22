export const SITE_URL = "https://www.4uescort.in";
export const SITE_NAME = "4uescort";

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
].map((name) => ({ name, slug: name.toLowerCase().replaceAll(" ", "-") }));

const page = (heading, description, title = heading + " | " + SITE_NAME) => ({
  heading,
  description,
  title,
});

export const seoData = {
  "/": page(
    "Hyderabad Escorts Service",
    "Browse the 4uescort directory by area or explore all profiles after age verification. The area index covers 24 locations, including Jubilee Hills and Kukatpally.",
  ),
  "/locations": page(
    "Hyderabad Escorts Service Locations & Area Directory",
    "Choose an area from the Hyderabad Call girls directory. Each link opens the corresponding area page. Profiles require age confirmation.",
  ),
  "/all-profile": page(
    "All Escorts Service Profiles in Hyderabad",
    "This is the citywide profile directory. To narrow your search to one area, use the Hyderabad locations index.",
  ),
  "/about": page(
    "About 4uescort",
    "Learn how the Hyderabad call girls directory is organised and where to find information about listings and privacy.",
    "About Us | 4uescort Hyderabad",
  ),
  "/faqs": page(
    "Frequently Asked Questions",
    "Find answers about the Escorts services directory, profile listings and privacy. For information about data handling, see the privacy policy.",
  ),
  "/privacy-policy": page(
    "Privacy Policy",
    "Read how 4uescort handles cookies and personal data. The age check stores today's date in your browser session when storage is available.",
  ),
};

for (const { name, slug } of locations) {
  seoData["/locations/" + slug] = page(
    name + " · Hyderabad Escorts Service",
    "You’re viewing the " +
      name +
      " section of the Hyderabad call girls escorts directory. Confirm your age to open this section or choose another area from the locations index.",
    name + ", Hyderabad | Area Directory | " + SITE_NAME,
  );
}

export function getPageSEO(pathname) {
  const route = pathname.replace(/\/+$/, "") || "/";
  if (!Object.hasOwn(seoData, route)) return null;
  const links =
    route === "/locations"
      ? [...locations]
          .sort((a, b) => a.name.localeCompare(b.name, "en"))
          .map(({ name, slug }) => ["/locations/" + slug, name])
      : route === "/"
        ? [
            ["/locations/jubilee-hills", "Jubilee Hills"],
            ["/locations/kukatpally", "Kukatpally"],
          ]
        : [];
  links.push(
    ["/", "Home"],
    ["/locations", "All areas"],
    ["/all-profile", "Profiles"],
    ["/about", "About"],
    ["/faqs", "FAQs"],
    ["/privacy-policy", "Privacy"],
  );
  return {
    ...seoData[route],
    canonical: SITE_URL + route,
    links: links.filter(([url]) => url !== route),
  };
}
export default seoData;
