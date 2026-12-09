// Centralized business configuration.
// Change the business name, phone, email or service areas here once and the
// entire website (header, footer, hero, services, contact, SEO metadata,
// structured data, CTAs) updates automatically.

export const business = {
  name: "SWFL Service Solutions",
  legalName: "SWFL Service Solutions LLC",
  owner: "Jovanie Hall",
  ownerFirstName: "Jovanie",
  tagline: "Reliable Junk Removal in Naples & Southwest Florida",
  phone: "(239) 289-5947",
  phoneHref: "tel:+12392895947",
  phoneE164: "+12392895947",
  email: "swflssllc@gmail.com",
  emailHref: "mailto:swflssllc@gmail.com",
  // Service-area business: no street address is shown publicly.
  primaryCity: "Naples",
  region: "Southwest Florida",
  state: "FL",
  serviceArea: "Naples & Southwest Florida",
  serviceAreas: [
    "Naples",
    "Marco Island",
    "Bonita Springs",
    "Estero",
    "Fort Myers",
    "Cape Coral",
  ],
  scheduling: "Flexible scheduling",
};

/**
 * Text-message quotes. Customers text photos from their own messaging app;
 * nothing is sent or attached automatically and no SMS service is involved.
 *
 * SMS URI quirks: Android reads `sms:NUMBER?body=...`, iOS reads
 * `sms:NUMBER&body=...`. The server-rendered (and fallback) link is the plain
 * `sms:+1...` with no body, which opens a new message on every platform. After
 * hydration, `smsHrefFor` adds the prefilled body in the form the visitor's
 * platform understands.
 */
export const smsHref = `sms:${business.phoneE164}`;
export const smsBody =
  "Hi! I'd like a free junk removal quote. My service location is: ";

export function smsHrefFor(platform: "ios" | "other"): string {
  const body = encodeURIComponent(smsBody);
  return platform === "ios"
    ? `${smsHref}&body=${body}`
    : `${smsHref}?body=${body}`;
}

/**
 * Customer reviews. Intentionally empty: no verified reviews have been
 * provided. While this list is empty, the reviews section, the /reviews page
 * and the "Reviews" navigation links are hidden. Add real reviews here
 * ({ quote, author }) once they exist and everything re-enables itself.
 */
export interface Review {
  quote: string;
  author: string;
}
export const reviews: Review[] = [];

/**
 * Quote form delivery.
 * No endpoint is configured yet. Set VITE_FORM_ENDPOINT (build-time env var)
 * to a form-backend URL (e.g. a new Formspree form) that accepts a JSON POST.
 * While it is empty the form does NOT claim success: it shows the customer
 * the phone/email fallback instead (see components/estimate-form.tsx).
 */
export const formEndpoint: string =
  (import.meta.env["VITE_FORM_ENDPOINT"] as string | undefined) ?? "";

// Helper: human phone for display (same as business.phone)
export function phoneDisplay() {
  return business.phone;
}

/**
 * Google reviews shown on the homepage (rating badge in the hero and the
 * "What Our Customers Say" section). Add new reviews to `items` and the
 * average and count update everywhere. `text` is optional: a star-only
 * review is displayed with name and stars only.
 *
 * Do not add Review/AggregateRating structured data for these (self-serving
 * markup is not eligible for rich results). `profileUrl` is left empty until
 * the correct Google Business Profile URL is supplied; the section only links
 * to it when it is set.
 */
export interface GoogleReview {
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text?: string;
}
export const googleReviews = {
  profileUrl: "",
  items: [
    {
      author: "Tanya Capello",
      rating: 5,
      text: "Yes, Giovani and his crew are exceptional! They were very careful with fragile pieces and strong for heavy lifting. They were polite and incredibly conscientious, which is hard to find these days.",
    },
    { author: "Andrew Louis", rating: 5 },
  ] as GoogleReview[],
};
export const googleRating = {
  count: googleReviews.items.length,
  average:
    googleReviews.items.reduce((sum, r) => sum + r.rating, 0) /
    googleReviews.items.length,
};
