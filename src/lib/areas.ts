// Service-area (city) content: single source of truth for /service-areas and
// the six city pages, the header dropdown, footer, homepage and sitemap.
//
// Content rules: no invented local projects, testimonials, offices,
// neighborhoods, travel times or city-specific guarantees. The company is
// based in Naples and serves the other cities; same-day service is subject to
// availability everywhere.
import { business } from "./business";
import type { ServiceSlug } from "./service-slugs";
import type { images } from "./images";

export type AreaSlug =
  | "naples"
  | "marco-island"
  | "bonita-springs"
  | "estero"
  | "fort-myers"
  | "cape-coral";

export interface Area {
  slug: AreaSlug;
  name: string;
  county: "Collier County" | "Lee County";
  /** Home base (Naples) vs. a community we travel to. */
  homeBase: boolean;
  /** Derived from `indexableAreaSlugs` below. Do not set per city. */
  index: boolean;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  /** Short line for cards on the overview page and homepage. */
  blurb: string;
  image: keyof typeof images;
  /** Service pages most relevant to this city, in display order. */
  featured: ServiceSlug[];
  /** Practical, non-promotional tips for customers in this city. */
  info: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  nearby: AreaSlug[];
}

const sameDay =
  "Same-day pickup depends on our schedule that day, so text us a photo and your location to check availability.";

const areaData: Omit<Area, "index">[] = [
  {
    slug: "naples",
    name: "Naples",
    county: "Collier County",
    homeBase: true,
    seoTitle: "Junk Removal Service in Naples, FL | SWFL Service Solutions",
    seoDescription:
      "Locally owned junk removal based in Naples, FL. Furniture, appliance and debris hauling plus cleanouts. Text a photo for a free quote and ask about same-day pickup.",
    h1: "Junk Removal in Naples, FL",
    intro:
      "Naples is home base for SWFL Service Solutions. We provide professional junk removal, furniture hauling, appliance removal, debris removal, and property cleanouts across Naples. Text us a photo for a free quote and ask about same-day pickup availability.",
    blurb: "Our home base. Junk removal, hauling and cleanouts in Naples.",
    image: "garageAfter",
    featured: [
      "junk-removal",
      "furniture-removal",
      "appliance-removal",
      "property-cleanouts",
    ],
    info: [
      {
        title: "Based here in Naples",
        text: "Naples is where SWFL Service Solutions is based. Text us your photos and location and we'll confirm scheduling and same-day availability for your day.",
      },
      {
        title: "Homes, garages and storage spaces",
        text: "We can help with old furniture, appliances, garage and storage clutter, and leftovers from renovations. Send a photo of the pile or space and we'll talk through it.",
      },
      {
        title: "Condos, HOAs and gated communities",
        text: "If your building or community has rules on moving items, elevator use, or contractor access, mention them when you text so we can plan the pickup around them.",
      },
    ],
    faqs: [
      {
        q: "Is SWFL Service Solutions based in Naples?",
        a: "Yes. We are a locally owned junk removal business based in Naples, FL, and we also serve nearby Southwest Florida communities.",
      },
      {
        q: "Can you remove items from a condo or gated community?",
        a: "Often, yes. Let us know about any building or community requirements, such as elevator reservations or gate access, when you text your photos so we can plan around them.",
      },
      {
        q: "How do I get a junk removal quote in Naples?",
        a: `Text photos of the items and your service location to ${business.phone}. We'll discuss what needs to go and give you a free quote.`,
      },
      {
        q: "Do you offer same-day junk removal in Naples?",
        a: `Sometimes. ${sameDay}`,
      },
    ],
    nearby: ["marco-island", "bonita-springs", "estero"],
  },
  {
    slug: "marco-island",
    name: "Marco Island",
    county: "Collier County",
    homeBase: false,
    seoTitle: "Junk Removal in Marco Island, FL | SWFL Service Solutions",
    seoDescription:
      "Need junk removal in Marco Island, FL? SWFL Service Solutions offers furniture removal, debris hauling, appliance removal and cleanouts. Text a photo for a free quote.",
    h1: "Junk Removal in Marco Island, FL",
    intro:
      "SWFL Service Solutions provides professional junk removal, furniture hauling, appliance removal, and property cleanouts in Marco Island. Text us a photo for a free quote and ask about same-day pickup availability.",
    blurb: "Furniture, appliances and cleanouts for island homes and condos.",
    image: "furniture",
    featured: [
      "furniture-removal",
      "appliance-removal",
      "property-cleanouts",
      "junk-removal",
    ],
    info: [
      {
        title: "Condo and vacation property cleanouts",
        text: "Clearing a unit at the end of a season, between guests or before a sale? Send photos of each room and tell us what needs to go.",
      },
      {
        title: "Furniture and appliance removal",
        text: "Replacing a sofa, bed, refrigerator or washer? We can haul away the old one. Text a photo of the item and where it is.",
      },
      {
        title: "Elevator, parking and building access",
        text: "Condos and managed buildings often have rules about elevators, loading areas and parking. Tell us about any reservations, door or gate codes, and where we can park so we can plan the pickup.",
      },
      {
        title: "Scheduling from Naples",
        text: "We are based in Naples and serve Marco Island. Scheduling is confirmed based on your location and availability.",
      },
    ],
    faqs: [
      {
        q: "Do you serve Marco Island?",
        a: "Yes. We are based in Naples and provide junk removal in Marco Island. Text a photo and your location to confirm availability.",
      },
      {
        q: "Can you haul away furniture from a condo?",
        a: "Usually, yes. Tell us the floor, whether there is an elevator, and any building rules about move-outs so we can plan the pickup.",
      },
      {
        q: "Do you remove old appliances in Marco Island?",
        a: "Yes. We remove refrigerators, washers, dryers and other household appliances. Appliances need to be safely disconnected before removal, so tell us when you text if yours is still connected or has any special requirements, and we'll discuss it in advance.",
      },
      {
        q: "Do you offer same-day junk removal in Marco Island?",
        a: `When our schedule allows. ${sameDay}`,
      },
    ],
    nearby: ["naples", "bonita-springs", "estero"],
  },
  {
    slug: "bonita-springs",
    name: "Bonita Springs",
    county: "Lee County",
    homeBase: false,
    seoTitle: "Junk Removal in Bonita Springs, FL | SWFL Service Solutions",
    seoDescription:
      "Junk removal in Bonita Springs, FL from SWFL Service Solutions: appliance removal, furniture hauling, debris removal and cleanouts. Text a photo for a free quote.",
    h1: "Junk Removal in Bonita Springs, FL",
    intro:
      "SWFL Service Solutions provides junk removal, appliance removal, furniture hauling, and cleanouts in Bonita Springs, just up the road from our Naples base. Text us a photo for a free quote and ask about same-day pickup availability.",
    blurb: "Appliance removal, hauling and cleanouts just north of Naples.",
    image: "appliance",
    featured: [
      "appliance-removal",
      "junk-removal",
      "debris-removal",
      "general-hauling",
    ],
    info: [
      {
        title: "Residential junk removal",
        text: "Household clutter, unwanted furniture and items left over from a move can all be hauled away. Text photos and your address for a free quote.",
      },
      {
        title: "Appliance replacement",
        text: "Replacing a refrigerator, washer or dryer? We can haul the old one away. Appliances must be safely disconnected before removal, so mention the appliance type, where it sits in the home, and any special requirements.",
      },
      {
        title: "Household clutter and project debris",
        text: "Have leftover materials from a home project or yard work? Text a photo of the pile and tell us what it is made of so we can confirm what we can remove and quote it.",
      },
      {
        title: "Close to our Naples base",
        text: "Bonita Springs is the next community north of Naples, in Lee County. Scheduling is confirmed based on your location and availability.",
      },
    ],
    faqs: [
      {
        q: "Do you offer junk removal in Bonita Springs?",
        a: "Yes. We are based in Naples and serve Bonita Springs. Text photos and your location to get a free quote.",
      },
      {
        q: "What kinds of items do you haul in Bonita Springs?",
        a: "Furniture, appliances, household clutter, yard and project debris, and full cleanouts. If you're unsure about a specific item, text us a photo.",
      },
      {
        q: "Can you pick up just one large item?",
        a: "Yes. You can request pickup of a single large item such as a couch, mattress or appliance. Send a photo and we'll give you a free quote.",
      },
      {
        q: "Is same-day pickup available in Bonita Springs?",
        a: `Sometimes. ${sameDay}`,
      },
    ],
    nearby: ["naples", "estero", "fort-myers"],
  },
  {
    slug: "estero",
    name: "Estero",
    county: "Lee County",
    homeBase: false,
    seoTitle: "Junk Removal in Estero, FL | SWFL Service Solutions",
    seoDescription:
      "Junk removal in Estero, FL: furniture, appliance and debris removal plus property cleanouts from SWFL Service Solutions. Text a photo for a free quote.",
    h1: "Junk Removal in Estero, FL",
    intro:
      "SWFL Service Solutions offers junk removal, furniture removal, property cleanouts, and general hauling in Estero. Text us a photo for a free quote and ask about same-day pickup availability.",
    blurb:
      "Property cleanouts and bulk hauling between Bonita Springs and Fort Myers.",
    image: "propertyCleanouts",
    featured: [
      "property-cleanouts",
      "junk-removal",
      "furniture-removal",
      "general-hauling",
    ],
    info: [
      {
        title: "Moving and rental property cleanouts",
        text: "Clearing out a home or rental before a sale, a new tenant or a move? Tell us which rooms or areas need to be emptied and send photos.",
      },
      {
        title: "Garage cleanouts",
        text: "Has the garage become storage for everything? Send a photo of the space and tell us what stays, and we'll discuss a cleanout.",
      },
      {
        title: "Larger removal projects",
        text: "For a full garage or multiple rooms, photos of each area help us give you an accurate free quote and plan the right amount of time.",
      },
      {
        title: "Between Bonita Springs and Fort Myers",
        text: "Estero sits in Lee County between Bonita Springs and Fort Myers. We are based in Naples, and scheduling is confirmed based on your location and availability.",
      },
    ],
    faqs: [
      {
        q: "Do you serve Estero?",
        a: "Yes. We are based in Naples and provide junk removal in Estero. Text a photo and your location to confirm availability.",
      },
      {
        q: "Can you clear out a whole house or rental before a move?",
        a: "Yes, we handle property cleanouts. Send photos of the areas to be cleared and we'll discuss the scope and a free quote.",
      },
      {
        q: "Do I need to be home during pickup?",
        a: "Not necessarily. Tell us how access will work when you text and we'll arrange it with you.",
      },
      {
        q: "Do you offer same-day junk removal in Estero?",
        a: `When schedule and availability permit. ${sameDay}`,
      },
    ],
    nearby: ["bonita-springs", "fort-myers", "naples"],
  },
  {
    slug: "fort-myers",
    name: "Fort Myers",
    county: "Lee County",
    homeBase: false,
    seoTitle: "Junk Removal in Fort Myers, FL | SWFL Service Solutions",
    seoDescription:
      "Junk removal in Fort Myers, FL from SWFL Service Solutions: debris removal, hauling, furniture and appliance pickup. Text a photo for a free quote.",
    h1: "Junk Removal in Fort Myers, FL",
    intro:
      "SWFL Service Solutions provides junk removal, debris removal, furniture and appliance pickup, and general hauling in Fort Myers. Text us a photo for a free quote and ask about same-day pickup availability.",
    blurb: "Debris removal, hauling and cleanouts in Fort Myers.",
    image: "debrisAfter",
    featured: [
      "debris-removal",
      "general-hauling",
      "junk-removal",
      "property-cleanouts",
    ],
    info: [
      {
        title: "Residential and commercial junk removal",
        text: "We remove unwanted items from homes and businesses. Tell us whether it's a home, a rental or a business space, and what needs to go.",
      },
      {
        title: "Debris hauling",
        text: "Have leftover renovation material, yard waste or storm-damaged items? Text photos and describe what it's made of so we can confirm what we can remove.",
      },
      {
        title: "Rental property cleanouts",
        text: "Clearing a rental between tenants? Send photos of each area along with any access details, and we'll discuss the cleanout.",
      },
      {
        title: "Scheduling in Fort Myers",
        text: "We are based in Naples. Scheduling is confirmed based on your location and availability, so text your address and photos early if you have a deadline.",
      },
    ],
    faqs: [
      {
        q: "Do you offer junk removal in Fort Myers?",
        a: "Yes. We are a Naples-based company that serves Fort Myers. Text photos and your location for a free quote.",
      },
      {
        q: "Can you remove construction or storm debris?",
        a: "It depends on the materials. Text us photos and a description so we can confirm what we can take, then we'll give you a free quote.",
      },
      {
        q: "Do you remove junk from businesses in Fort Myers?",
        a: "Yes. We remove unwanted items from homes and businesses. Text photos along with the location and any access requirements, and we'll discuss the job.",
      },
      {
        q: "Do you clear out rental properties?",
        a: "Yes, we provide property cleanouts for rental properties. Text photos of the areas to be cleared.",
      },
      {
        q: "Is same-day pickup available in Fort Myers?",
        a: `It depends on the day. ${sameDay}`,
      },
    ],
    nearby: ["estero", "cape-coral", "bonita-springs"],
  },
  {
    slug: "cape-coral",
    name: "Cape Coral",
    county: "Lee County",
    homeBase: false,
    seoTitle: "Junk Removal in Cape Coral, FL | SWFL Service Solutions",
    seoDescription:
      "Junk removal in Cape Coral, FL: furniture, appliance, yard and debris hauling plus cleanouts from SWFL Service Solutions. Text a photo for a free quote.",
    h1: "Junk Removal in Cape Coral, FL",
    intro:
      "SWFL Service Solutions provides junk removal, hauling, furniture and appliance removal, and cleanouts in Cape Coral. Text us a photo for a free quote and ask about same-day pickup availability.",
    blurb: "Hauling, outdoor clutter and cleanouts for Cape Coral homes.",
    image: "hotTub",
    featured: [
      "general-hauling",
      "junk-removal",
      "debris-removal",
      "furniture-removal",
    ],
    info: [
      {
        title: "Bulky outdoor items",
        text: "Have old patio furniture, a hot tub or other bulky outdoor items? Text photos so we can confirm what we can remove.",
      },
      {
        title: "Furniture removal",
        text: "Replacing patio or indoor furniture? Text photos of the pieces, how many there are, and any stairs or tight access.",
      },
      {
        title: "General hauling and property cleanouts",
        text: "For awkward items, mixed loads, or a full garage or property cleanout, text photos and we'll discuss it.",
      },
      {
        title: "Scheduling in Cape Coral",
        text: "We are based in Naples. Scheduling is confirmed based on your location and availability, so text your address and photos early if you have a deadline.",
      },
    ],
    faqs: [
      {
        q: "Do you serve Cape Coral?",
        a: "Yes. We are based in Naples and serve Cape Coral. Text a photo and your location to confirm availability.",
      },
      {
        q: "Can you remove a hot tub or large outdoor item?",
        a: "Possibly. Text us photos and details about access and how it is installed so we can confirm whether we can remove it, then we'll give you a free quote.",
      },
      {
        q: "Do you remove yard debris?",
        a: "It depends on the material. Send a photo and tell us what it is so we can confirm what we can take and quote it.",
      },
      {
        q: "Do you offer same-day junk removal in Cape Coral?",
        a: `Sometimes, depending on the day. ${sameDay}`,
      },
    ],
    nearby: ["fort-myers", "estero", "bonita-springs"],
  },
];

/**
 * INDEXING SWITCH FOR CITY PAGES.
 * Only slugs listed here may be indexed (and only once production indexing
 * is enabled in seo.ts). Pages not listed are `noindex, follow`, carry no
 * canonical tag and are left out of the sitemap.
 * Naples is intentionally excluded: the homepage is the primary Naples junk
 * removal landing page. The /service-areas overview is not controlled here
 * and stays eligible.
 */
export const indexableAreaSlugs: AreaSlug[] = [
  "marco-island",
  "bonita-springs",
  "estero",
  "fort-myers",
  "cape-coral",
];

export const areas: Area[] = areaData.map((a) => ({
  ...a,
  index: indexableAreaSlugs.includes(a.slug),
}));

export function getArea(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}

export const indexableAreaPaths = areas
  .filter((a) => a.index)
  .map((a) => `/service-areas/${a.slug}`);
