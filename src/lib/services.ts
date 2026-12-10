// Service catalog — single source of truth used by the homepage services
// grid, the header dropdown, the footer, and the six service pages.
// Junk removal is the primary service and always comes first.
import type { ServiceSlug } from "./service-slugs";

export interface Service {
  slug: ServiceSlug;
  title: string;
  /** Page H1 and search-snippet fields for the service page. */
  h1: string;
  seoTitle: string;
  seoDescription: string;
  /** Intro paragraph under the H1. */
  heroIntro: string;
  /** Short summary used in navigation and listings. */
  short: string;
  /** Short card copy used on the homepage services grid only. */
  card: string;
  /** Two short paragraphs explaining the service. */
  overview: string[];
  items: string[];
  /** Note shown under the item list (photo confirmation, exclusions). */
  confirm: string;
  /** Customer scenarios (not claims about completed jobs). */
  situations: string[];
  pricing: { intro: string; factors: string[] };
  prep: string[];
  related: ServiceSlug[];
  benefits: string[];
  faqs: { q: string; a: string }[];
}

const hazard =
  "Hazardous or regulated materials are not part of our standard service.";

export const services: Service[] = [
  {
    slug: "junk-removal",
    title: "Junk Removal",
    h1: "Residential & Commercial Junk Removal in Naples, FL",
    seoTitle: "Home & Business Junk Removal in Naples | SWFL Service Solutions",
    seoDescription:
      "Junk removal for Naples homes and businesses: household clutter, furniture, appliances and unwanted items hauled away. Text a photo for a free quote.",
    heroIntro:
      "SWFL Service Solutions removes unwanted items from homes and businesses in Naples and across Southwest Florida. Text us a photo for a free quote, and we'll handle the lifting, loading and haul-away.",
    card: "Full-service junk removal for homes and businesses. We haul away unwanted household items, bulky junk and accumulated clutter.",
    short:
      "Junk removal for homes and businesses throughout Southwest Florida. We handle the lifting, loading and haul-away.",
    overview: [
      "Junk removal means we come to you, carry the unwanted items out, load them and haul them away. You don't need to rent a truck, make trips or lift anything. It works for a single bulky item as well as a space that has filled up over time.",
      "This page covers everyday residential and commercial removal. If your project is mostly renovation leftovers, appliances, furniture or a full cleanout, the related services below go into more detail on each.",
    ],
    items: [
      "Household clutter and unwanted belongings",
      "Old furniture and mattresses",
      "Household appliances",
      "Garage and storage items",
      "Boxes and bulky items that are hard to carry",
      "Unwanted office furniture and fixtures",
    ],
    confirm: `Not sure whether something qualifies? Text us a photo and we'll confirm before the job. ${hazard}`,
    situations: [
      "Clearing a garage, closet or spare room",
      "Replacing furniture or appliances",
      "Cleaning out a home before or after a move",
      "Preparing a rental property between tenants",
      "Removing leftover items after a project",
      "Clearing unwanted items from a small business or office",
    ],
    pricing: {
      intro:
        "Every job is quoted individually from your photos, so you know the price before we start. We don't publish set prices because no two jobs are the same. What affects the quote:",
      factors: [
        "The amount and type of items",
        "How much lifting and labor is involved",
        "How easy the items are to reach, including stairs and long carries",
        "Your location and the pickup date you need",
      ],
    },
    prep: [
      "Take clear photos of everything you want removed, including hard-to-reach areas.",
      "Tell us which items stay and which go.",
      "Share access details: stairs, elevators, gate codes, HOA or building rules, and where we can park.",
      "You don't need to move items outside. If you've already staged them, let us know.",
    ],
    related: ["furniture-removal", "appliance-removal", "property-cleanouts"],
    benefits: ["No heavy lifting", "Free quotes", "Locally owned & operated"],
    faqs: [
      {
        q: "What kinds of junk can you remove?",
        a: "We remove unwanted household items, furniture, appliances, debris and general clutter from homes and businesses. If you're unsure about a specific item, text us a photo. Hazardous or regulated materials are not part of our standard service.",
      },
      {
        q: "Do you remove junk from businesses as well as homes?",
        a: "Yes. We remove unwanted items from homes and businesses. Text photos along with the location and any access requirements, and we'll discuss the job.",
      },
      {
        q: "How much does junk removal cost in Naples?",
        a: "Pricing depends on the amount and type of items, the labor involved, access and location. Text us photos and your service location for a free quote.",
      },
      {
        q: "Do I need to move the items outside first?",
        a: "No. We handle the heavy lifting and carry items out from wherever they are on the property. Let us know about stairs, elevators or tight access when you text.",
      },
      {
        q: "Can you pick up today?",
        a: "Sometimes. Same-day pickup depends on our schedule that day, so text a photo and your location to check availability.",
      },
    ],
  },
  {
    slug: "debris-removal",
    title: "Debris Removal",
    h1: "Debris Removal & Hauling in Naples, FL",
    seoTitle: "Debris Removal & Hauling in Naples, FL | SWFL Service Solutions",
    seoDescription:
      "Debris removal in Naples, FL: leftover wood, cabinets, doors and renovation debris hauled away. Text photos to confirm what we can take and get a free quote.",
    heroIntro:
      "Leftover wood, cabinets, doors and other debris pile up quickly. We haul away unwanted debris around homes, rentals and businesses in Naples and Southwest Florida. Text us photos to confirm what we can take.",
    card: "Get rid of unwanted wood, cabinets, renovation leftovers and other debris. Text us photos to confirm what we can haul away.",
    short:
      "Removal of unwanted debris and leftover materials. Text us photos to confirm what we can haul away.",
    overview: [
      "Debris is the loose, bulky material left behind after a project or cleanup: leftover boards, old cabinets and doors, broken fixtures and piles that are hard to move and awkward to dispose of yourself. We load it up and haul it away.",
      "Because debris varies so much, we confirm each job from photos. Tell us what the material is and where it is, and we'll let you know whether we can take it and give you a free quote.",
    ],
    items: [
      "Wood and boards",
      "Old cabinets and doors",
      "Renovation leftovers",
      "Piles of loose debris",
    ],
    confirm: `Yard waste, construction materials and unusual items vary widely, so please send photos to confirm before we schedule. ${hazard}`,
    situations: [
      "Leftover material after a home improvement project",
      "Replacing cabinets, doors or fixtures",
      "Clearing a pile from a garage, shed or the side of the house",
      "Preparing a rental property for new tenants",
      "Tidying a property before a sale or after a move-out",
    ],
    pricing: {
      intro:
        "We quote debris jobs individually from photos. Heavy or dense material takes more labor than light material, so the quote reflects:",
      factors: [
        "The type of material and how much of it there is",
        "How much lifting, sorting and loading is involved",
        "How accessible the pile is",
        "Your location and the pickup date you need",
      ],
    },
    prep: [
      "Photograph the whole pile from a couple of angles.",
      "Describe the material: wood, drywall, cabinets, mixed, wet or heavy.",
      "Keep the pile reachable and tell us about gates, stairs or tight access.",
      "Keep any hazardous or regulated materials separate and tell us about them in advance.",
    ],
    related: ["property-cleanouts", "general-hauling", "junk-removal"],
    benefits: ["Cleaner property", "We do the loading", "Free quotes"],
    faqs: [
      {
        q: "What kind of debris can you haul away?",
        a: "We haul many kinds of leftover materials, such as wood, boards, cabinets and doors. Since materials vary, text us photos and a description so we can confirm what we can take.",
      },
      {
        q: "Can you remove debris from a renovation?",
        a: "It depends on the materials. Text us photos and the location, and we'll confirm what we can remove and give you a free quote.",
      },
      {
        q: "Do you take yard waste or construction materials?",
        a: "Please send photos first. These materials vary, and we'll confirm whether we can take them before scheduling.",
      },
      {
        q: "Do I need to bag or sort the debris?",
        a: "Tell us what you have and how it's arranged. If sorting is needed, we'll let you know when we discuss the job.",
      },
    ],
  },
  {
    slug: "appliance-removal",
    title: "Appliance Removal",
    h1: "Appliance Removal & Pickup in Naples, FL",
    seoTitle: "Appliance Removal in Naples, FL | SWFL Service Solutions",
    seoDescription:
      "Appliance removal in Naples, FL: refrigerators, washers, dryers and other household appliances hauled away. Text a photo for a free quote.",
    heroIntro:
      "Replacing an old refrigerator, washer or dryer, or clearing out a property? We remove unwanted household appliances in Naples and Southwest Florida so you don't have to move them yourself.",
    card: "Refrigerator, washer, dryer and household appliance haul-away without the hassle of moving heavy items yourself.",
    short:
      "Removal of unwanted refrigerators, washers, dryers and other household appliances.",
    overview: [
      "Appliances are heavy, awkward and hard to carry through doorways and down stairs. We lift, load and haul away unwanted household appliances so you can skip the heavy lifting.",
      "Appliance removal often goes along with a replacement, a remodel or a property cleanout. Tell us what you have, where it is in the home and whether it's still connected, and we'll plan the pickup.",
    ],
    items: [
      "Refrigerators and freezers",
      "Washers",
      "Dryers",
      "Other household appliances",
    ],
    confirm:
      "Appliances must be safely disconnected before removal. Tell us in advance if yours is still connected or has any special requirements, and send a photo if it's an unusual item so we can confirm.",
    situations: [
      "Replacing an old refrigerator, washer or dryer",
      "Remodeling a kitchen or laundry area",
      "Turning over a rental property",
      "Clearing out a home before a sale",
      "Moving out and leaving appliances behind",
    ],
    pricing: {
      intro: "We quote appliance removal from photos. The price depends on:",
      factors: [
        "How many appliances need to go",
        "Their size and weight",
        "Stairs, tight doorways or other access challenges",
        "Your location and the pickup date you need",
      ],
    },
    prep: [
      "Tell us what the appliances are and where they are located.",
      "Let us know whether they are still connected, and mention any special requirements.",
      "Empty refrigerators and freezers of food.",
      "Clear a path to the appliance and tell us about stairs or narrow access.",
    ],
    related: ["furniture-removal", "property-cleanouts", "junk-removal"],
    benefits: ["No heavy lifting", "Convenient haul-away", "Free quotes"],
    faqs: [
      {
        q: "Can you remove large appliances like refrigerators?",
        a: "Yes. We remove unwanted refrigerators, washers, dryers and other household appliances. Text us a photo for a free quote.",
      },
      {
        q: "Do I need to disconnect the appliance first?",
        a: "Appliances need to be safely disconnected before removal. Tell us when you text if yours is still connected or has any special requirements, and we'll discuss it in advance.",
      },
      {
        q: "Can you remove more than one appliance at a time?",
        a: "Yes. Send photos of everything you'd like removed and we'll quote the job together.",
      },
      {
        q: "How much does appliance removal cost?",
        a: "It depends on how many appliances there are, their size, and access to them. Text us photos and your location for a free quote.",
      },
    ],
  },
  {
    slug: "property-cleanouts",
    title: "Property Cleanouts",
    h1: "Property & Garage Cleanouts in Naples, FL",
    seoTitle:
      "Property & Garage Cleanouts in Naples, FL | SWFL Service Solutions",
    seoDescription:
      "Garage, storage, home and rental property cleanouts in Naples, FL. We lift, load and haul away unwanted belongings. Text photos for a free quote.",
    heroIntro:
      "From a cluttered garage to a full home or rental property, we clear unwanted belongings in Naples and Southwest Florida and restore usable space. Text us photos of the areas to be cleared.",
    card: "Clear unwanted belongings from garages, homes, rental properties and storage spaces with professional cleanout services.",
    short:
      "Cleanouts for garages, homes, rental properties and storage spaces.",
    overview: [
      "A cleanout is a bigger project than a single pickup: a garage, a storage space, several rooms or a whole property that needs to be emptied. We do the lifting, loading and hauling so you aren't carrying it all yourself.",
      "The best way to start is by sending photos of each area. You tell us what stays and what goes, and we'll discuss the scope, pricing and scheduling.",
    ],
    items: [
      "Garages",
      "Storage areas",
      "Spare rooms and closets",
      "Rental properties",
      "Entire homes",
      "Unwanted belongings of all kinds",
    ],
    confirm: `For unusual items or large quantities of one material, text us photos so we can confirm. ${hazard}`,
    situations: [
      "Clearing a garage that's become hard to use",
      "Moving or downsizing",
      "Preparing a home for sale",
      "Turning over a rental property between tenants",
      "Clearing out a seasonal or vacation property",
      "Emptying a property that has been left with items behind",
    ],
    pricing: {
      intro:
        "We quote cleanouts from photos of each area. The price depends on:",
      factors: [
        "How much needs to be removed",
        "The labor and time involved",
        "Access, including stairs and how far items must be carried",
        "Whether the area has mixed or unusual items",
        "Your location and scheduling needs",
      ],
    },
    prep: [
      "Photograph every area to be cleared.",
      "Decide what stays, and point it out or tell us before the job.",
      "Set aside valuables, documents and personal items beforehand.",
      "Share access details such as stairs, gate codes, building rules and parking.",
    ],
    related: ["junk-removal", "debris-removal", "furniture-removal"],
    benefits: [
      "Restore usable space",
      "We do the heavy lifting",
      "Free quotes",
    ],
    faqs: [
      {
        q: "Can you clear out an entire property?",
        a: "Yes. We can clear a single room, a garage or a full property. Text us photos of each area for a free quote.",
      },
      {
        q: "Do I need to sort everything first?",
        a: "No need to sort everything. Point out what stays and what goes, and we'll take care of the lifting, loading and haul-away.",
      },
      {
        q: "Can you clear out a garage?",
        a: "Yes. Garage cleanouts are one of the situations we help with. Send a photo of the space and tell us what needs to stay.",
      },
      {
        q: "How do I get a quote for a larger cleanout?",
        a: "Text photos of each area and your service location, plus any access or timing needs. We'll discuss the scope and give you a free quote.",
      },
      {
        q: "Can you start a cleanout the same day?",
        a: "It depends on our schedule. Same-day service is subject to availability, so text photos early to discuss timing.",
      },
    ],
  },
  {
    slug: "furniture-removal",
    title: "Furniture Removal",
    h1: "Furniture & Mattress Removal in Naples, FL",
    seoTitle:
      "Furniture & Mattress Removal in Naples, FL | SWFL Service Solutions",
    seoDescription:
      "Furniture and mattress removal in Naples, FL: couches, dressers, tables and more hauled away. We do the lifting. Text a photo for a free quote.",
    heroIntro:
      "We lift, load and haul away old couches, mattresses, dressers, tables and other unwanted furniture in Naples and Southwest Florida. Text us a photo for a free quote.",
    card: "We lift, load and haul away old couches, mattresses, dressers, tables and other unwanted furniture.",
    short:
      "Removal of unwanted couches, mattresses, dressers, tables and other bulky furniture.",
    overview: [
      "Large furniture is hard to move and harder to get rid of. We carry it out, load it and haul it away, whether it's one couch or furniture from several rooms.",
      "Tell us what you have, how many pieces there are and where they are in the home or building. If there are stairs, an elevator or building rules, mention them so we can plan the pickup.",
    ],
    items: [
      "Couches and sectionals",
      "Mattresses and box springs",
      "Dressers and cabinets",
      "Tables and chairs",
      "Desks and office furniture",
    ],
    confirm:
      "Text us a photo if a piece is unusually large, built in or hard to move, and we'll confirm.",
    situations: [
      "Replacing a couch, bed or dining set",
      "Moving out of a condo or apartment",
      "Downsizing or redecorating",
      "Turning over a rental property",
      "Clearing a spare room or storage space",
    ],
    pricing: {
      intro: "We quote furniture removal from photos. The price depends on:",
      factors: [
        "How many pieces there are",
        "Their size and weight",
        "Stairs, elevators and how far we need to carry them",
        "Parking and loading access",
        "Your location and the pickup date you need",
      ],
    },
    prep: [
      "Photograph the furniture and tell us how many pieces there are.",
      "Let us know if anything is too large for doorways or needs to be taken apart.",
      "If you live in a condo or managed building, tell us about elevator reservations and move-out rules.",
      "Tell us where we can park near the entrance.",
    ],
    related: ["appliance-removal", "junk-removal", "property-cleanouts"],
    benefits: ["No lifting or carrying", "One piece or many", "Free quotes"],
    faqs: [
      {
        q: "Can you remove just one piece of furniture?",
        a: "Yes. Whether it's a single couch or furniture from several rooms, text us a photo and we'll give you a free quote.",
      },
      {
        q: "Do you remove mattresses?",
        a: "Yes. We remove unwanted mattresses and box springs. Send a photo with your location and any access details.",
      },
      {
        q: "Will you carry the furniture out for me?",
        a: "Yes. We handle the lifting and carrying so you don't have to move it yourself.",
      },
      {
        q: "Can you remove furniture from an upstairs unit or condo?",
        a: "Often that's possible. Tell us the floor, whether there's an elevator and any building rules when you text, and we'll plan around them.",
      },
    ],
  },
  {
    slug: "general-hauling",
    title: "General Hauling",
    h1: "Bulky Item Hauling Services in Naples, FL",
    seoTitle: "Bulky Item Hauling in Naples, FL | SWFL Service Solutions",
    seoDescription:
      "Bulky item hauling in Naples, FL for large, awkward or hard-to-categorize items. Text a photo to discuss hauling, pricing and pickup availability.",
    heroIntro:
      "Have something large, awkward or hard to categorize? Text us a photo and we'll discuss hauling options, pricing and pickup availability in Naples and Southwest Florida.",
    card: "Need a large or awkward item removed? Send us a photo to discuss hauling options, pricing and pickup availability.",
    short:
      "Hauling for large, awkward or hard-to-categorize items. Text a photo to discuss it.",
    overview: [
      "General hauling is for the items that don't fit neatly into another service: bulky objects, one-off removals and mixed loads. Rather than guessing, send us photos and we'll tell you whether we can help.",
      "Photos show us the size, weight and access, which is what determines how a job is handled and quoted. Add your location and any timing needs and we'll take it from there.",
    ],
    items: [
      "Large or awkward items",
      "One-off removals",
      "Mixed loads",
      "Bulky outdoor items such as patio furniture",
    ],
    confirm: `Hot tubs, yard waste, construction materials and other unusual items vary widely, so please send photos so we can confirm before scheduling. ${hazard}`,
    situations: [
      "An item too big or heavy to move yourself",
      "Bulky outdoor items such as patio furniture or a hot tub",
      "A mixed pile that doesn't fit one category",
      "A one-time removal that needs a quick answer",
    ],
    pricing: {
      intro:
        "Hauling jobs differ a lot, so we quote them individually from photos. The price depends on:",
      factors: [
        "The size, weight and number of items",
        "How the item is installed or attached, if it is",
        "The path out: gates, stairs, tight spaces",
        "Your location and the pickup date you need",
      ],
    },
    prep: [
      "Send photos that show the whole item and the area around it.",
      "Tell us the approximate size and whether it is attached or installed.",
      "Describe the path we'd carry it along, including gates, stairs and tight spots.",
      "Share your location and when you'd like it gone.",
    ],
    related: ["junk-removal", "debris-removal", "furniture-removal"],
    benefits: ["Flexible solutions", "Talk through your needs", "Free quotes"],
    faqs: [
      {
        q: "What if my item isn't listed on your website?",
        a: "Text us a photo. We'll talk through what you need removed and let you know whether we can help.",
      },
      {
        q: "Can you remove a hot tub?",
        a: "Possibly. Text us photos and details about access and how it is installed so we can confirm whether we can remove it.",
      },
      {
        q: "Can you haul a mixed load?",
        a: "Often that's workable. Send photos of everything and we'll discuss it and quote the job together.",
      },
      {
        q: "Do you take hazardous materials?",
        a: "Hazardous or regulated materials are not part of our standard service. If you're unsure about an item, text us a photo.",
      },
    ],
  },
];
