// Centralized image map. All photos are authentic project photos supplied by
// the owner, optimized to WebP in /public/images (originals stay untouched in
// the project-root Images/ folder). width/height are the intrinsic pixel
// dimensions so the browser can reserve space and avoid layout shift.

import type { ServiceSlug } from "./service-slugs";

export interface Photo {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position used when the photo is cropped by object-cover. */
  position?: string;
}

const P = "/images";

export const images = {
  // Homepage hero: enhanced garage cleanout image supplied as Hero.png
  hero: {
    src: `${P}/garage-cleanout-hero.webp`,
    width: 1448,
    height: 1086,
    alt: "Worker sweeping a mostly cleared garage during final cleanup",
    position: "50% 42%",
  },
  // Garage cleanout (same garage, IMG_3884 -> IMG_3890)
  garageBefore: {
    src: `${P}/garage-junk-pile-before-removal.webp`,
    width: 1200,
    height: 1600,
    alt: "Garage filled with unwanted junk before a property cleanout",
    position: "50% 55%",
  },
  garageAfter: {
    src: `${P}/garage-cleanout-final-sweep.webp`,
    width: 1920,
    height: 1440,
    alt: "Mostly cleared garage during final cleanup of a junk removal project",
  },
  // Debris removal (IMG_7817 -> IMG_7820)
  debrisBefore: {
    src: `${P}/debris-pile-wood-doors-before-removal.webp`,
    width: 1012,
    height: 1298,
    alt: "Pile of wood boards, cabinet doors and bagged debris before removal",
    position: "50% 60%",
  },
  debrisAfter: {
    src: `${P}/debris-removed-area-cleared.webp`,
    width: 1005,
    height: 722,
    alt: "Outdoor area after debris removal",
  },
  appliance: {
    src: `${P}/appliance-removal-fridge-washer-pile.webp`,
    width: 889,
    height: 1271,
    alt: "Washer, refrigerator panels and other discarded appliances stacked beside a dumpster",
    position: "50% 55%",
  },
  dumpster: {
    src: `${P}/dumpster-area-property-cleanup.webp`,
    width: 928,
    height: 1142,
    alt: "Dumpster area beside a commercial building",
    position: "50% 60%",
  },
  hotTub: {
    src: `${P}/hot-tub-removal-screened-lanai.webp`,
    width: 1200,
    height: 1398,
    alt: "Hot tub before removal",
    position: "50% 55%",
  },
  hotTubPit: {
    src: `${P}/hot-tub-removed-empty-pit.webp`,
    width: 1440,
    height: 1074,
    alt: "Empty hot tub recess on a screened lanai after the hot tub was removed",
  },
  // Illustrative service images (not completed client projects).
  furniture: {
    src: `${P}/furniture-removal.webp`,
    width: 983,
    height: 655,
    alt: "Illustrative image of a couch, armchair, refrigerator, dresser, and framed panels set out on a curb for pickup",
    position: "50% 55%",
  },
  propertyCleanouts: {
    src: `${P}/property-cleanouts.webp`,
    width: 1200,
    height: 800,
    alt: "Illustrative image of a garage filled with boxes, furniture, a television, and scattered debris",
    position: "50% 60%",
  },
  videoPoster: {
    src: `${P}/cleanout-video-poster.webp`,
    width: 720,
    height: 1280,
    alt: "Interior property during a cleanout",
    position: "50% 55%",
  },
} satisfies Record<string, Photo>;

export const serviceImages: Record<ServiceSlug, Photo> = {
  "junk-removal": images.garageBefore,
  "debris-removal": images.debrisBefore,
  "appliance-removal": images.appliance,
  "property-cleanouts": images.propertyCleanouts,
  "furniture-removal": images.furniture,
  "general-hauling": images.hotTub,
};

export const video = {
  src: "/video/swfl-junk-removal-cleanout-work.mp4",
  poster: images.videoPoster,
  width: 720,
  height: 1280,
};
