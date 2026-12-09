// Central SEO helpers: canonical URLs, robots policy, per-page head tags and
// LocalBusiness structured data.
//
// No production domain exists yet. Until one is connected:
//   - every page is `noindex, nofollow`
//   - robots.txt disallows everything and the sitemap is empty (404)
//   - no canonical / og:url tags are emitted
//
// To go live, set these BUILD-TIME environment variables on the production
// deployment ONLY (not on preview deployments):
//   VITE_SITE_URL=https://your-final-domain.com
//   VITE_ENABLE_INDEXING=true
import { business } from "./business";
import { services } from "./services";
import { indexableAreaPaths } from "./areas";

const rawSiteUrl =
  (import.meta.env["VITE_SITE_URL"] as string | undefined) ?? "";
export const siteUrl = rawSiteUrl.trim().replace(/\/+$/, "");
export const indexingEnabled =
  (import.meta.env["VITE_ENABLE_INDEXING"] as string | undefined) === "true" &&
  siteUrl !== "";

export const OG_IMAGE_PATH = "/images/og-share.jpg";

export function absoluteUrl(path: string): string {
  return siteUrl ? `${siteUrl}${path}` : path;
}

// Static routes included in the sitemap (reviews is excluded while hidden).
export const sitemapPaths = [
  "/",
  "/services",
  ...services.map((s) => `/services/${s.slug}`),
  "/service-areas",
  ...indexableAreaPaths,
  "/how-it-works",
  "/about",
  "/gallery",
  "/contact",
  "/privacy",
  "/terms",
];

interface PageHeadInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Keep out of search results (`noindex, follow`) even in production. */
  noindex?: boolean;
}

/** Title, description, Open Graph, Twitter and canonical tags for one page. */
export function pageHead({
  title,
  description,
  path,
  image = OG_IMAGE_PATH,
  noindex = false,
}: PageHeadInput) {
  const img = absoluteUrl(image);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: img },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: img },
      ...(siteUrl && !noindex
        ? [{ property: "og:url", content: absoluteUrl(path) }]
        : []),
      // Overrides the site-wide robots tag from the root route. Previews stay
      // fully blocked (`noindex, nofollow`) because indexing is off there.
      ...(noindex && indexingEnabled
        ? [{ name: "robots", content: "noindex, follow" }]
        : []),
    ],
    // Pages held back from indexing also omit their canonical tag.
    links:
      siteUrl && !noindex
        ? [{ rel: "canonical", href: absoluteUrl(path) }]
        : [],
  };
}

export const robotsContent = indexingEnabled
  ? "index, follow, max-image-preview:large"
  : "noindex, nofollow";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    legalName: business.legalName,
    description:
      "Locally owned, licensed and insured junk removal company in Naples, Florida serving Southwest Florida: junk removal, debris removal, appliance removal, property cleanouts, furniture removal and general hauling.",
    telephone: business.phoneE164,
    email: business.email,
    // City-level only. No street address, coordinates, hours or ratings.
    address: {
      "@type": "PostalAddress",
      addressLocality: business.primaryCity,
      addressRegion: business.state,
      addressCountry: "US",
    },
    founder: { "@type": "Person", name: business.owner },
    areaServed: business.serviceAreas.map((city) => ({
      "@type": "City",
      name: `${city}, ${business.state}`,
    })),
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.short },
    })),
    ...(siteUrl
      ? {
          url: siteUrl,
          "@id": `${siteUrl}/#business`,
          logo: `${siteUrl}/images/swfl-service-solutions-logo.png`,
          image: `${siteUrl}${OG_IMAGE_PATH}`,
        }
      : {}),
  };
}
