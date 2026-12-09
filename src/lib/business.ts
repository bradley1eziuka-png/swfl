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
