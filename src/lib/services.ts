// Service catalog — single source of truth used by the homepage services
// grid, the header dropdown, the footer, and the six service pages.
// Junk removal is the primary service and always comes first.
import type { ServiceSlug } from "./service-slugs";

export interface Service {
  slug: ServiceSlug;
  title: string;
  short: string;
  /** Short card copy used on the homepage services grid only. */
  card: string;
  description: string;
  items: string[];
  benefits: string[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: "junk-removal",
    title: "Junk Removal",
    card: "Remove unwanted household items, bulky junk, and general clutter from your home or business.",
    short:
      "Reliable junk removal for homes and businesses throughout Southwest Florida. We handle unwanted items and clutter so you can reclaim your space without the hassle.",
    description:
      "Junk removal is what we do best. Whether it's a single unwanted item or a space full of clutter, we do the heavy lifting, loading, and haul-away so you can reclaim your space without the hassle.",
    items: [
      "Household clutter",
      "Unwanted items",
      "Garage & storage items",
      "Homes & businesses",
    ],
    benefits: ["No heavy lifting", "Free quotes", "Locally owned & operated"],
    faqs: [
      {
        q: "What kinds of junk can you remove?",
        a: "We remove unwanted household items, furniture, appliances, debris, and general clutter from homes and businesses. If you're unsure about a specific item, just ask — especially for anything hazardous or regulated.",
      },
      {
        q: "Do I need to move the items outside first?",
        a: "No. We handle the heavy lifting and carry items out from wherever they are on the property.",
      },
    ],
  },
  {
    slug: "debris-removal",
    title: "Debris Removal",
    card: "Clear away unwanted debris, wood, discarded materials, and other property clutter.",
    short:
      "Professional removal of unwanted debris and leftover materials, helping keep your property clean, clear, and organized.",
    description:
      "Leftover materials and debris pile up fast. We haul away unwanted debris so your property stays clean, clear, and organized, and you can get back to using your space.",
    items: [
      "Leftover materials",
      "Wood & boards",
      "Doors & cabinets",
      "Piles & loose debris",
    ],
    benefits: ["Cleaner property", "We do the loading", "Free quotes"],
    faqs: [
      {
        q: "What kind of debris can you haul away?",
        a: "We remove common leftover materials and unwanted debris from around homes and businesses. Tell us what you have and we'll confirm what we can take before the job.",
      },
      {
        q: "Can you remove debris from a renovation?",
        a: "It depends on the materials. Describe them and the location when you text us for your free quote, and we'll confirm what we can remove.",
      },
    ],
  },
  {
    slug: "appliance-removal",
    title: "Appliance Removal",
    card: "Get rid of old refrigerators, washers, dryers, and other unwanted household appliances.",
    short:
      "Convenient removal of unwanted refrigerators, washers, dryers, and other household appliances. Let us handle the heavy lifting.",
    description:
      "Replacing an old appliance or clearing out a property? We remove unwanted refrigerators, washers, dryers, and other household appliances, handling the heavy lifting and loading for you.",
    items: [
      "Refrigerators",
      "Washers & dryers",
      "Other household appliances",
      "Heavy lifting included",
    ],
    benefits: ["No heavy lifting", "Convenient haul-away", "Free quotes"],
    faqs: [
      {
        q: "Can you remove large appliances like refrigerators?",
        a: "Yes. We remove unwanted refrigerators, washers, dryers, and other household appliances.",
      },
      {
        q: "Do I need to disconnect the appliance first?",
        a: "Appliances need to be safely disconnected before removal. Tell us when you text if yours is still connected or has any special requirements, and we'll discuss it in advance.",
      },
    ],
  },
  {
    slug: "property-cleanouts",
    title: "Property Cleanouts",
    card: "Clear out garages, homes, rental properties, and other spaces filled with unwanted belongings.",
    short:
      "From cluttered garages to full property cleanouts, we help clear unwanted belongings and restore usable space.",
    description:
      "From a cluttered garage to a full property cleanout, we help clear unwanted belongings and restore usable space. Tell us what needs to go and we'll handle the rest.",
    items: [
      "Garages",
      "Storage areas",
      "Full property cleanouts",
      "Unwanted belongings",
    ],
    benefits: [
      "Restore usable space",
      "We do the heavy lifting",
      "Free quotes",
    ],
    faqs: [
      {
        q: "Can you clear out an entire property?",
        a: "Yes. We can clear a single room, a garage, or a full property. Text us details or photos for your free quote.",
      },
      {
        q: "Do I need to sort everything first?",
        a: "You can point out what stays and what goes, and we'll take care of the lifting, loading, and haul-away.",
      },
    ],
  },
  {
    slug: "furniture-removal",
    title: "Furniture Removal",
    card: "We haul away unwanted couches, mattresses, tables, chairs, and other bulky furniture.",
    short:
      "Removal of unwanted couches, mattresses, tables, chairs, and other bulky furniture without the stress of moving it yourself.",
    description:
      "Bulky furniture is hard to move and harder to get rid of. We remove unwanted couches, mattresses, tables, chairs, and other furniture so you don't have to carry a thing.",
    items: [
      "Couches & sofas",
      "Mattresses",
      "Tables & chairs",
      "Other bulky furniture",
    ],
    benefits: ["No lifting or carrying", "One piece or many", "Free quotes"],
    faqs: [
      {
        q: "Can you remove just one piece of furniture?",
        a: "Yes. Whether it's a single couch or several rooms of furniture, tell us what you have and we'll help.",
      },
      {
        q: "Will you carry the furniture out for me?",
        a: "Yes. We handle the lifting and carrying so you don't have to move it yourself.",
      },
    ],
  },
  {
    slug: "general-hauling",
    title: "General Hauling",
    card: "Need something large or difficult to move? Contact us for professional hauling and removal services.",
    short:
      "Flexible hauling and removal solutions for a wide range of unwanted items. Contact us to discuss your specific removal needs.",
    description:
      "Have something that doesn't fit neatly into another category? We offer flexible hauling and removal for a wide range of unwanted items. Contact us to discuss your specific removal needs.",
    items: [
      "Bulky items",
      "One-off removals",
      "Mixed loads",
      "Custom requests",
    ],
    benefits: ["Flexible solutions", "Talk through your needs", "Free quotes"],
    faqs: [
      {
        q: "What if my item isn't listed on your website?",
        a: "Call or send us a message. We'll talk through what you need removed and let you know if we can help.",
      },
      {
        q: "Can you haul large or awkward items?",
        a: "It depends on the item. Text us a photo for your free quote and we'll confirm whether we can remove it.",
      },
    ],
  },
];
