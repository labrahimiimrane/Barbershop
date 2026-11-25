import type { Service } from "./types";

export const SERVICES: Service[] = [
  {
    id: "signature-cut",
    name: "Signature Cut",
    description: "Consultation, precision cut, wash, and style finished with a hot towel.",
    price: 35,
    durationMinutes: 45,
    featured: true,
  },
  {
    id: "skin-fade",
    name: "Skin Fade",
    description: "Seamless fade down to the skin, blended by hand and detailed with a razor.",
    price: 38,
    durationMinutes: 50,
    featured: true,
  },
  {
    id: "beard-sculpt",
    name: "Beard Sculpt",
    description: "Shape, trim, and line-up with hot towel prep and a nourishing beard oil.",
    price: 22,
    durationMinutes: 30,
    featured: true,
  },
  {
    id: "hot-towel-shave",
    name: "Hot Towel Shave",
    description: "Traditional straight-razor shave with hot towels, lather, and a cooling balm.",
    price: 30,
    durationMinutes: 40,
    featured: true,
  },
  {
    id: "cut-and-beard",
    name: "Cut & Beard",
    description: "Our signature cut paired with a full beard sculpt.",
    price: 52,
    durationMinutes: 75,
  },
  {
    id: "kids-cut",
    name: "Kids Cut",
    description: "A clean, classic cut for under-12s.",
    price: 20,
    durationMinutes: 30,
  },
];

export const FEATURED_SERVICES = SERVICES.filter((service) => service.featured);
